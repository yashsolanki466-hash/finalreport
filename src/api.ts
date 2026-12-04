import fs from 'fs-extra';
import path from 'path';
import pako from 'pako';
import XLSX from 'xlsx';
import { optimizeImageForWeb } from './imageOptimizer.js';
import { execSync } from 'child_process';
import { ReportGenerator } from './reportGenerator.js';
import { getTemplateDir, getInterimTemplateDir, getWetLabNotesDocx, PACKAGE_ROOT } from './paths.js';
import { pickColumn } from './columnUtils.js';
import { parseWetLabNotes } from './dataParser.js';
import { resolvePathCaseInsensitive } from './statsDiscovery.js';
import { parseQubitCsv, parseSampleListPaste, mergeSamplesWithQubit } from './qcIntakeParser.js';

function getIstTimestamp(): string {
  const date = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istTime = new Date(date.getTime() + istOffset);
  return istTime.toISOString().replace('Z', '+05:30');
}
async function readBody(req: any): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk: any) => { body += chunk; });
    req.on('end', () => resolve(body));
    req.on('error', (err: any) => reject(err));
  });
}

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.svg') return 'image/svg+xml';
  if (ext === '.gif') return 'image/gif';
  if (ext === '.pdf') return 'application/pdf';
  if (ext === '.docx') return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  if (ext === '.html' || ext === '.htm') return 'text/html';
  return 'application/octet-stream';
}

async function scanProjectDirectory(projectPath: string) {
  // Check for existing configurations case-insensitively
  const metadataPathResolved = await resolvePathCaseInsensitive(projectPath, 'metadata.json');

  // Look for project-specific wet lab json e.g. 260297_wet_lab_data.json or wet_lab_data.json
  const dirFiles = await fs.readdir(projectPath).catch(() => []);
  const wetLabJsonFile = dirFiles.find((f: string) => /^\d+.*wet_lab_data\.json$/i.test(f)) || 'wet_lab_data.json';
  const wetLabPathResolved = await resolvePathCaseInsensitive(projectPath, wetLabJsonFile) || await resolvePathCaseInsensitive(projectPath, 'wet_lab_data.json');

  const metadataPath = metadataPathResolved || path.join(projectPath, 'metadata.json');
  const wetLabPath = wetLabPathResolved || path.join(projectPath, 'wet_lab_data.json');

  let metadata: any = {};
  let wetLabData: any = {};

  if (await fs.pathExists(metadataPath)) {
    try { metadata = await fs.readJson(metadataPath); } catch { }
  }
  if (await fs.pathExists(wetLabPath)) {
    try { wetLabData = await fs.readJson(wetLabPath); } catch { }
  }

  async function embedAsBase64(filePath: string, projPath: string): Promise<string> {
    if (!filePath) return '';
    // Already embedded - keep as-is
    if (filePath.startsWith('data:') || filePath.startsWith('blob:') || filePath.startsWith('http')) {
      return filePath;
    }
    // Resolve to absolute path
    const resolved = path.isAbsolute(filePath) ? filePath : path.join(projPath, filePath);
    try {
      if (fs.existsSync(resolved)) {
        const ext = path.extname(resolved).toLowerCase().substring(1) || 'png';
        const buffer = await fs.readFile(resolved);
        let finalBuf = buffer;
        let finalExt = ext;

        if (['png', 'jpg', 'jpeg'].includes(ext)) {
          const optimized = await optimizeImageForWeb(buffer, ext);
          finalBuf = optimized.buffer;
          finalExt = optimized.ext;
        }

        const base64 = finalBuf.toString('base64');
        return `data:image/${finalExt};base64,${base64}`;
      }
    } catch { }
    // Fallback: keep relative path (conversion will be attempted later)
    return path.isAbsolute(filePath) ? path.relative(projPath, filePath).replace(/\\/g, '/') : filePath.replace(/\\/g, '/');
  }

  if (wetLabData.gel_image_src) {
    wetLabData.gel_image_src = await embedAsBase64(wetLabData.gel_image_src, projectPath);
  }
  if (Array.isArray(wetLabData.tapestation_images)) {
    wetLabData.tapestation_images = await Promise.all(wetLabData.tapestation_images.map(async (img: any) => ({
      ...img,
      src: await embedAsBase64(img.src, projectPath)
    })));
  }

  // Load wet lab notes — try project-local .docx first, then interim_app/, then root
  const notesDocxPath = getWetLabNotesDocx(projectPath);
  // parseWetLabNotes accepts .docx or .txt path; it strips extension to try .docx
  const parsedNotes = await parseWetLabNotes(notesDocxPath);

  if (!wetLabData.conclusions || wetLabData.conclusions.length === 0) {
    wetLabData.conclusions = wetLabData.inferences || wetLabData.wet_lab_inferences || wetLabData.conclusion || parsedNotes.conclusions;
  }

  // Inject notes if not present in wetLabData
  if (!wetLabData.rna_isolation_qc) wetLabData.rna_isolation_qc = parsedNotes.rna_isolation_qc;
  if (!wetLabData.library_preparation) wetLabData.library_preparation = parsedNotes.library_preparation;
  if (!wetLabData.cluster_generation) wetLabData.cluster_generation = parsedNotes.cluster_generation;

  // Search recursively up to 2 levels
  const excelFiles: string[] = [];
  const imageFiles: string[] = [];

  async function scanDir(dir: string, depth = 0) {
    if (depth > 2) return;
    try {
      const entries = await fs.readdir(dir);
      for (const entry of entries) {
        if (entry.startsWith('.') || entry === 'node_modules' || entry === '.venv') continue;
        const fullPath = path.join(dir, entry);
        const stat = await fs.stat(fullPath);
        if (stat.isDirectory()) {
          await scanDir(fullPath, depth + 1);
        } else if (stat.isFile()) {
          if (/\.(xlsx|xls|csv)$/i.test(entry)) {
            excelFiles.push(fullPath);
          } else if (/\.(png|jpg|jpeg)$/i.test(entry)) {
            const relPath = path.relative(projectPath, fullPath).replace(/\\/g, '/');
            imageFiles.push(relPath);
          }
        }
      }
    } catch { }
  }

  await scanDir(projectPath);

  // ── Excel classification ──────────────────────────────────────────────────
  // Priority 1: exact filename match (case-insensitive): "qubit.csv", "qubit.xlsx" etc.
  // Priority 2: filename contains 'qubit' or 'quant'
  const isQubitFile = (f: string) => {
    const base = path.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, '');
    return base === 'qubit' || base.startsWith('qubit') || base.includes('qubit') || base.includes('quant');
  };
  const isLaneFile = (f: string) => {
    const base = path.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, '');
    return base === 'lane' || base.startsWith('lane') || base.includes('lane');
  };

  // Exact matches first, then fuzzy matches — deduplicated
  const qubitExact = excelFiles.filter(f => {
    const base = path.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, '');
    return base === 'qubit';
  });
  const qubitFiles = qubitExact.length > 0 ? qubitExact : excelFiles.filter(isQubitFile);

  const laneExact = excelFiles.filter(f => {
    const base = path.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, '');
    return base === 'lane';
  });
  const laneMapFiles = laneExact.length > 0 ? laneExact : excelFiles.filter(isLaneFile);

  // ── Image classification ───────────────────────────────────────────────────
  // Sort all images alphabetically (A to Z). First is agarose gel, remaining are tapestation profiles.
  const sortedImages = [...imageFiles].sort((a, b) => path.basename(a).localeCompare(path.basename(b)));
  const gelImages = sortedImages.length > 0 ? [sortedImages[0]] : [];
  const tapestationImages = sortedImages.length > 1 ? sortedImages.slice(1) : [];
  const orderedImageFiles = sortedImages;


  const assetsDir = path.join(PACKAGE_ROOT, 'assets');
  const logoPath = path.join(assetsDir, 'logo.png');
  const unipathLogoPath = path.join(assetsDir, 'unipath.png');

  return {
    metadata,
    wetLabData,
    excelFiles,
    imageFiles: orderedImageFiles,   // gel-first, A-Z sorted within each category
    qubitFiles,
    laneMapFiles,
    gelImages,
    tapestationImages,
    logoPath: (await fs.pathExists(logoPath)) ? logoPath : '',
    unipathLogoPath: (await fs.pathExists(unipathLogoPath)) ? unipathLogoPath : ''
  };
}

export async function handleApi(req: any, res: any, next: any) {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname;

  try {

    // File serving endpoint
    if (pathname === '/api/file') {
      const filePath = url.searchParams.get('path');
      const projectPathQuery = url.searchParams.get('projectPath');
      if (!filePath) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing path parameter' }));
        return;
      }

      let decodedPath = decodeURIComponent(filePath);
      if (!path.isAbsolute(decodedPath) && projectPathQuery) {
        decodedPath = path.resolve(decodeURIComponent(projectPathQuery), decodedPath);
      }

      if (!(await fs.pathExists(decodedPath))) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'File not found' }));
        return;
      }

      res.writeHead(200, { 'Content-Type': getMimeType(decodedPath) });
      fs.createReadStream(decodedPath).pipe(res);
      return;
    }

    if (pathname === '/api/list-dirs') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      const parentPath = url.searchParams.get('path') || process.cwd();
      try {
        const entries = await fs.readdir(parentPath, { withFileTypes: true });
        const dirs = entries
          .filter(e => e.isDirectory() && !e.name.startsWith('.'))
          .map(e => e.name)
          .sort();

        // Resolve parent path
        let parent = path.dirname(parentPath);
        if (parent === parentPath) {
          parent = ''; // at root
        }

        res.end(JSON.stringify({
          success: true,
          currentPath: parentPath,
          parentPath: parent,
          dirs
        }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/download-report') {
      // Streams a previously generated report file back to the browser for download.
      // Expects: GET /api/download-report?path=<absolute-file-path>
      const filePath = url.searchParams.get('path');
      if (!filePath) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing path parameter' }));
        return;
      }

      const decodedPath = decodeURIComponent(filePath);

      // Security: only allow files inside scratch/uploaded_project OR safe generated report formats OR interim archive
      const allowedBase = path.join(PACKAGE_ROOT, 'scratch', 'uploaded_project');
      const archiveBase = path.join(PACKAGE_ROOT, 'storage', 'interim_reports');
      const isReportFormat = /\.(pdf|docx|html)$/i.test(decodedPath);
      if (!decodedPath.startsWith(allowedBase) && !decodedPath.startsWith(archiveBase) && !isReportFormat) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Access denied' }));
        return;
      }

      if (!(await fs.pathExists(decodedPath))) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'File not found' }));
        return;
      }

      const mimeType = getMimeType(decodedPath);
      const fileName = path.basename(decodedPath);
      const isInline = url.searchParams.get('inline') === '1' || url.searchParams.get('inline') === 'true';
      console.log(`[${getIstTimestamp()}] [IP: ${ip}] 📥 Report ${isInline ? 'Viewed' : 'Downloaded'}: ${fileName} (${mimeType})`);
      res.writeHead(200, {
        'Content-Type': mimeType,
        'Content-Disposition': isInline ? 'inline' : `attachment; filename="${fileName}"`
      });
      fs.createReadStream(decodedPath).pipe(res);
      return;
    }

    if (pathname === '/api/archive/interim') {
      const storageDirs = [
        path.join(PACKAGE_ROOT, 'storage', 'interim_reports'),
        path.join(PACKAGE_ROOT, 'storage', 'qc_reports')
      ];
      try {
        const archiveMap = new Map<string, any>();

        for (const storageDir of storageDirs) {
          if (!(await fs.pathExists(storageDir))) continue;
          const services = await fs.readdir(storageDir, { withFileTypes: true });

          for (const svc of services) {
            if (!svc.isDirectory()) continue;
            const serviceName = svc.name;
            const ngsDirs = await fs.readdir(path.join(storageDir, serviceName), { withFileTypes: true });

            for (const ngs of ngsDirs) {
              if (!ngs.isDirectory()) continue;
              const ngsId = ngs.name;
              const isQc = storageDir.includes('qc_reports');
              const currentReportType: 'interim' | 'qc' = isQc ? 'qc' : 'interim';
              const projectKey = `${serviceName}___${ngsId}`;
              const files = await fs.readdir(path.join(storageDir, serviceName, ngsId));

              const fileList: any[] = [];
              let latestMtimeMs = 0;
              let totalSizeBytes = 0;

              for (const f of files) {
                const fullFilePath = path.join(storageDir, serviceName, ngsId, f);
                const isFileQc = f.toLowerCase().includes('_qc_') || f.toLowerCase().includes('qc_report') || isQc;
                const fileReportType: 'interim' | 'qc' = isFileQc ? 'qc' : 'interim';

                try {
                  const fStat = await fs.stat(fullFilePath);
                  if (fStat.isDirectory()) continue;

                  let sizeStr = '';
                  if (fStat.size > 1024 * 1024) {
                    sizeStr = (fStat.size / (1024 * 1024)).toFixed(1) + ' MB';
                  } else if (fStat.size > 1024) {
                    sizeStr = Math.round(fStat.size / 1024) + ' KB';
                  } else {
                    sizeStr = fStat.size + ' B';
                  }

                  const d = fStat.mtime;
                  const mtimeMs = d.getTime();
                  if (mtimeMs > latestMtimeMs) latestMtimeMs = mtimeMs;
                  totalSizeBytes += fStat.size;

                  const pad = (n: number) => n.toString().padStart(2, '0');
                  const dateStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
                  const ext = path.extname(f).replace('.', '').toUpperCase() || 'FILE';

                  fileList.push({
                    name: f,
                    ext,
                    path: fullFilePath.replace(/\\/g, '/'),
                    size: sizeStr,
                    sizeBytes: fStat.size,
                    date: dateStr,
                    mtimeMs,
                    reportType: fileReportType,
                    downloadUrl: `/api/download-report?path=${encodeURIComponent(fullFilePath)}`,
                    previewUrl: `/api/download-report?inline=1&path=${encodeURIComponent(fullFilePath)}`
                  });
                } catch {
                  fileList.push({
                    name: f,
                    ext: path.extname(f).replace('.', '').toUpperCase() || 'FILE',
                    path: fullFilePath.replace(/\\/g, '/'),
                    size: 'N/A',
                    sizeBytes: 0,
                    date: 'N/A',
                    mtimeMs: 0,
                    reportType: fileReportType,
                    downloadUrl: `/api/download-report?path=${encodeURIComponent(fullFilePath)}`,
                    previewUrl: `/api/download-report?inline=1&path=${encodeURIComponent(fullFilePath)}`
                  });
                }
              }

              if (archiveMap.has(projectKey)) {
                const existing = archiveMap.get(projectKey);
                existing.files.push(...fileList);
                existing.fileCount = existing.files.length;
                existing.formats = Array.from(new Set(existing.files.map((f: any) => f.ext)));
                if (existing.reportType && existing.reportType !== currentReportType) {
                  existing.reportType = 'both';
                }
                if (latestMtimeMs > existing.latestMtimeMs) {
                  existing.latestMtimeMs = latestMtimeMs;
                  const d = new Date(latestMtimeMs);
                  const pad = (n: number) => n.toString().padStart(2, '0');
                  existing.latestDate = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
                }
                existing.totalSizeBytes += totalSizeBytes;
                if (existing.totalSizeBytes > 1024 * 1024) {
                  existing.totalSize = (existing.totalSizeBytes / (1024 * 1024)).toFixed(1) + ' MB';
                } else if (existing.totalSizeBytes > 1024) {
                  existing.totalSize = Math.round(existing.totalSizeBytes / 1024) + ' KB';
                } else {
                  existing.totalSize = existing.totalSizeBytes + ' B';
                }
              } else {
                const pad = (n: number) => n.toString().padStart(2, '0');
                const latestDate = latestMtimeMs > 0
                  ? (() => {
                    const d = new Date(latestMtimeMs);
                    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
                  })()
                  : 'N/A';

                let totalSizeStr = '';
                if (totalSizeBytes > 1024 * 1024) {
                  totalSizeStr = (totalSizeBytes / (1024 * 1024)).toFixed(1) + ' MB';
                } else if (totalSizeBytes > 1024) {
                  totalSizeStr = Math.round(totalSizeBytes / 1024) + ' KB';
                } else {
                  totalSizeStr = totalSizeBytes + ' B';
                }

                archiveMap.set(projectKey, {
                  id: projectKey,
                  service: serviceName,
                  ngsId: ngsId,
                  files: fileList,
                  fileCount: fileList.length,
                  formats: Array.from(new Set(fileList.map(f => f.ext))),
                  reportType: currentReportType,
                  latestDate,
                  latestMtimeMs,
                  totalSizeBytes,
                  totalSize: totalSizeStr
                });
              }
            }
          }
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, archive: Array.from(archiveMap.values()) }));
      } catch (err: any) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/interim-requests' && req.method === 'GET') {
      const requestsFile = path.join(PACKAGE_ROOT, 'storage', 'interim_requests.json');
      try {
        await fs.ensureDir(path.dirname(requestsFile));
        const list = (await fs.pathExists(requestsFile)) ? await fs.readJson(requestsFile) : [];
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, requests: Array.isArray(list) ? list : [] }));
      } catch (err: any) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: err.message, requests: [] }));
      }
      return;
    }

    if (req.method !== 'POST') {
      next();
      return;
    }

    const bodyStr = await readBody(req);
    let body: any = {};
    if (bodyStr) {
      try {
        body = JSON.parse(bodyStr);
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON body' }));
        return;
      }
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });

    if (pathname === '/api/select-folder') {
      try {
        const command = `powershell -NoProfile -STA -Command "Add-Type -AssemblyName System.Windows.Forms; $f = New-Object System.Windows.Forms.FolderBrowserDialog; if($f.ShowDialog() -eq 'OK'){$f.SelectedPath}"`;
        const selectedPath = execSync(command).toString().trim();
        res.end(JSON.stringify({ success: true, path: selectedPath }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: 'Failed to open folder picker' }));
      }
      return;
    }

    if (pathname === '/api/scan-project') {
      const projectPath = body.projectPath;
      if (!projectPath || !(await fs.pathExists(projectPath))) {
        res.end(JSON.stringify({ success: false, error: 'Invalid or missing project path' }));
        return;
      }

      try {
        const result = await scanProjectDirectory(projectPath);
        res.end(JSON.stringify({ success: true, ...result }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/upload-project') {
      try {
        const { files } = body;
        if (!files || !Array.isArray(files)) {
          res.end(JSON.stringify({ success: false, error: 'Invalid files payload' }));
          return;
        }

        const tempDir = path.join(PACKAGE_ROOT, 'scratch', 'uploaded_project');
        await fs.emptyDir(tempDir);

        for (const file of files) {
          const fileFullPath = path.join(tempDir, file.path);
          await fs.ensureDir(path.dirname(fileFullPath));
          await fs.writeFile(fileFullPath, Buffer.from(file.content, 'base64'));
        }

        const scanResult = await scanProjectDirectory(tempDir);
        res.end(JSON.stringify({ success: true, projectPath: tempDir, scanResult }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/parse-qubit') {
      const filePath = body.filePath;
      if (!filePath || !(await fs.pathExists(filePath))) {
        res.end(JSON.stringify({ success: false, error: 'File not found' }));
        return;
      }

      try {
        const buf = await fs.readFile(filePath);
        const workbook = XLSX.read(buf, { type: 'buffer' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rawRows = XLSX.utils.sheet_to_json(sheet) as Record<string, unknown>[];

        const qubitData = rawRows.map((row) => {
          const sample = pickColumn(row, ['Sample', 'Sample ID', 'Sample Name', 'sample', 'SampleID']) ?? '';
          const conc = pickColumn(row, ['Concentration', 'Qubit', 'ng/ul', 'ng/uL', 'Value', 'conc']) ?? 'N/A';
          const vol = pickColumn(row, ['Volume', 'vol', 'Vol']) ?? 'N/A';
          const yieldVal = pickColumn(row, ['Yield', 'yield']) ?? 'N/A';
          const remarks = pickColumn(row, ['Remarks', 'remarks', 'Note']) ?? '';

          return {
            sample_id: String(sample),
            conc: String(conc),
            vol: String(vol),
            yield: String(yieldVal),
            remarks: String(remarks)
          };
        }).filter(r => r.sample_id);

        res.end(JSON.stringify({ success: true, qubitData }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/qc/parse-qubit-csv') {
      try {
        const { csvContent, filePath, defaultVolume } = body;
        let content = csvContent;
        if (!content && filePath && (await fs.pathExists(filePath))) {
          content = await fs.readFile(filePath, 'utf-8');
        }
        if (!content) {
          res.end(JSON.stringify({ success: false, error: 'No CSV content or file path provided.' }));
          return;
        }
        const parsed = parseQubitCsv(content, defaultVolume || 50);
        res.end(JSON.stringify({ success: true, ...parsed }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/qc/parse-sample-list') {
      try {
        const { text } = body;
        const sampleNames = parseSampleListPaste(text || '');
        res.end(JSON.stringify({ success: true, sampleNames }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/parse-lane-map') {
      const filePath = body.filePath;
      if (!filePath || !(await fs.pathExists(filePath))) {
        res.end(JSON.stringify({ success: false, error: 'File not found' }));
        return;
      }

      try {
        const buf = await fs.readFile(filePath);
        const workbook = XLSX.read(buf, { type: 'buffer' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rawRows = XLSX.utils.sheet_to_json(sheet) as Record<string, unknown>[];

        const lanes: any[] = [];

        for (const row of rawRows) {
          const keys = Object.keys(row);
          const laneKeys = keys.filter(k => k.toLowerCase().includes('lane')).sort();
          const sampleKeys = keys.filter(k => k.toLowerCase().includes('sample') || k.toLowerCase().includes('name')).sort();

          const pairsCount = Math.min(laneKeys.length, sampleKeys.length);
          for (let i = 0; i < pairsCount; i++) {
            const laneVal = row[laneKeys[i]];
            const sampleVal = row[sampleKeys[i]];
            if (laneVal !== undefined && laneVal !== null && laneVal !== '') {
              lanes.push({
                lane: String(laneVal).trim(),
                sample: sampleVal ? String(sampleVal).trim() : ''
              });
            }
          }
        }

        // Sort lanes numerically if possible
        lanes.sort((a, b) => {
          const na = parseInt(a.lane, 10);
          const nb = parseInt(b.lane, 10);
          if (!isNaN(na) && !isNaN(nb)) return na - nb;
          return a.lane.localeCompare(b.lane);
        });

        res.end(JSON.stringify({ success: true, lanes }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/generate-report') {
      const { projectPath, wetLabData: rawWetLab, reportType, formats, template: reqTemplate } = body; // reportType: 'interim' | 'qc' | 'comprehensive'
      const wetLabData = rawWetLab || body.qc_data || (reportType === 'qc' ? { qc_data: body } : body) || {};
      if (wetLabData.qc_data && !wetLabData.project_id) {
        wetLabData.project_id = wetLabData.qc_data.projectInfo?.ngsId;
      }
      if (wetLabData.qc_data && !wetLabData.client_name) {
        wetLabData.client_name = wetLabData.qc_data.projectInfo?.piName;
      }
      if (wetLabData.qc_data && !wetLabData.service_type) {
        wetLabData.service_type = wetLabData.qc_data.projectInfo?.projectTitle;
      }
      const defaultTemplate = reportType === 'qc' ? 'report_qc' : (reportType === 'interim' ? 'report_interim' : 'report-comprehensive-refactored');
      console.log(`[${getIstTimestamp()}] [IP: ${ip}] 📝 Report Generation request:
  - Project ID: ${wetLabData?.project_id || 'N/A'}
  - Client Name: ${wetLabData?.client_name || 'N/A'}
  - Report Type: ${reportType || 'N/A'}
  - Template: ${reqTemplate || defaultTemplate}
  - Formats: ${JSON.stringify(formats || ['html', 'pdf', 'docx'])}
  - Target Path: ${projectPath}`);

      let effectiveProjectPath = projectPath;
      if (!effectiveProjectPath || !(await fs.pathExists(effectiveProjectPath))) {
        const id = (wetLabData?.project_id || (reportType === 'qc' ? 'qc_run' : 'interim_run')).replace(/[^a-zA-Z0-9_-]/g, '_');
        effectiveProjectPath = path.join(PACKAGE_ROOT, 'scratch', 'uploaded_project', id);
        await fs.ensureDir(effectiveProjectPath);
      }

      try {
        // Save wet_lab_data.json to the directory
        const wetLabPath = path.join(effectiveProjectPath, 'wet_lab_data.json');
        await fs.writeJson(wetLabPath, wetLabData, { spaces: 2 });

        // If reportType is qc and report.json doesn't exist yet, save report.json as well
        if (reportType === 'qc') {
          const qcJsonPath = path.join(effectiveProjectPath, 'report.json');
          await fs.writeJson(qcJsonPath, wetLabData, { spaces: 2 });
        }

        // Use interim_app/templates for interim, shared templates/ for everything else
        const templateDir = reportType === 'interim' ? getInterimTemplateDir() : getTemplateDir();
        const generator = new ReportGenerator({
          templateDir,
          headless: true
        });

        const template = reqTemplate || defaultTemplate;
        const outputName = reportType === 'qc'
          ? `${wetLabData.project_id || 'NGS'}_qc_report`
          : (reportType === 'interim' ? `${wetLabData.project_id || 'NGS'}_interim_report` : `${wetLabData.project_id || 'NGS'}_report`);

        const result = await generator.generate({
          inputDir: effectiveProjectPath,
          outputName,
          formats: formats || ['html', 'pdf', 'docx'],
          template,
          embedImages: true
        });

        await generator.close();

        // Archive QC Reports to Permanent Storage
        if (reportType === 'qc') {
          const serviceType = (wetLabData.service_type || 'QC_Reports').replace(/[^a-zA-Z0-9_-]/g, '_');
          const ngsId = (wetLabData.project_id || 'Unknown_NGS_ID').replace(/[^a-zA-Z0-9_-]/g, '_');
          const storageDir = path.join(PACKAGE_ROOT, 'storage', 'qc_reports', serviceType, ngsId);
          await fs.ensureDir(storageDir);

          for (const f of result.files) {
            const dest = path.join(storageDir, path.basename(f.path));
            await fs.copy(f.path, dest, { overwrite: true });
          }
        }

        // Archive Interim Reports to Permanent Storage
        if (reportType === 'interim') {
          const serviceType = (wetLabData.service_type || 'Unknown_Service').replace(/[^a-zA-Z0-9_-]/g, '_');
          const ngsId = (wetLabData.project_id || 'Unknown_NGS_ID').replace(/[^a-zA-Z0-9_-]/g, '_');
          const storageDir = path.join(PACKAGE_ROOT, 'storage', 'interim_reports', serviceType, ngsId);
          await fs.ensureDir(storageDir);

          for (const f of result.files) {
            const dest = path.join(storageDir, path.basename(f.path));
            await fs.copy(f.path, dest, { overwrite: true });
          }
        }

        // Detect if this was a web-uploaded project
        const uploadedBase = path.join(PACKAGE_ROOT, 'scratch', 'uploaded_project');
        const isWebUpload = effectiveProjectPath.startsWith(uploadedBase);

        // Always generate download URLs so users can retrieve report files via browser in all modes
        const filesWithDownload = result.files.map((f: { path: string; size: number }) => ({
          ...f,
          downloadUrl: `/api/download-report?path=${encodeURIComponent(f.path)}`
        }));

        res.end(JSON.stringify({ success: true, files: filesWithDownload, isWebUpload }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    // Wet Lab Interim Report Request Notifications (POST routes)
    const requestsFile = path.join(PACKAGE_ROOT, 'storage', 'interim_requests.json');

    if (pathname === '/api/interim-requests' && req.method === 'POST') {
      try {
        await fs.ensureDir(path.dirname(requestsFile));
        const existing = (await fs.pathExists(requestsFile)) ? await fs.readJson(requestsFile) : [];
        const list = Array.isArray(existing) ? existing : [];
        const ngsId = String(body.ngsId || '').trim();
        if (!ngsId) {
          res.end(JSON.stringify({ success: false, error: 'NGS ID is required' }));
          return;
        }
        const newReq = {
          id: `req_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          ngsId,
          serviceType: String(body.serviceType || 'Transcriptome Sequencing').trim(),
          requestedBy: String(body.requestedBy || 'Bioinfo / PM Team').trim(),
          priority: body.priority === 'urgent' ? 'urgent' : 'normal',
          notes: String(body.notes || '').trim(),
          status: 'pending',
          createdAt: getIstTimestamp()
        };
        list.unshift(newReq);
        await fs.writeJson(requestsFile, list, { spaces: 2 });
        console.log(`[${getIstTimestamp()}] [IP: ${ip}] 🔔 New Interim Request: ${ngsId} (${newReq.priority}) by ${newReq.requestedBy}`);
        res.end(JSON.stringify({ success: true, request: newReq, requests: list }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/interim-requests/update' && req.method === 'POST') {
      try {
        await fs.ensureDir(path.dirname(requestsFile));
        const existing = (await fs.pathExists(requestsFile)) ? await fs.readJson(requestsFile) : [];
        let list = Array.isArray(existing) ? existing : [];
        const { id, status, action } = body;
        if (action === 'delete') {
          list = list.filter((r: any) => r.id !== id);
        } else {
          list = list.map((r: any) => r.id === id ? { ...r, status: status || r.status, updatedAt: getIstTimestamp() } : r);
        }
        await fs.writeJson(requestsFile, list, { spaces: 2 });
        res.end(JSON.stringify({ success: true, requests: list }));
      } catch (err: any) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }


    res.writeHead(404, { 'Content-Type': 'application/json' });
  } catch (err: any) {
    console.error('API Error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
}
