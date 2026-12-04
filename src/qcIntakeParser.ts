import { QCConcentrationFlag, QCSampleRow, QCVerdict } from './types/qcReport.js';

export interface ParsedQubitSample {
  sn: number;
  sampleId: string;
  concentration: number | null;
  concentrationFlag?: QCConcentrationFlag;
  volume: number;
  poolId?: string | null;
  remarks?: string;
  verdict?: QCVerdict;
}

export interface QubitParseResult {
  samples: ParsedQubitSample[];
  errors: string[];
  warnings: string[];
  detectedDelimiter: string;
  headerRowIndex: number;
}

/**
 * Parses Qubit CSV or tab-delimited text into structured sample records.
 * Supports standard Qubit 4 instrument exports, manual CSVs, and Excel paste buffers.
 */
export function parseQubitCsv(csvContent: string, defaultVolume: number = 50): QubitParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const samples: ParsedQubitSample[] = [];

  if (!csvContent || csvContent.trim() === '') {
    return { samples: [], errors: ['Input text is empty.'], warnings: [], detectedDelimiter: ',', headerRowIndex: -1 };
  }

  // Detect delimiter: check first non-empty lines for tabs, commas, or semicolons
  const lines = csvContent.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length === 0) {
    return { samples: [], errors: ['No data rows found.'], warnings: [], detectedDelimiter: ',', headerRowIndex: -1 };
  }

  let delimiter = ',';
  const firstLine = lines[0];
  const tabCount = (firstLine.match(/\t/g) || []).length;
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;

  if (tabCount > commaCount && tabCount >= semiCount) {
    delimiter = '\t';
  } else if (semiCount > commaCount) {
    delimiter = ';';
  }

  // Helper to split a line safely handling quotes
  const parseLine = (line: string, delim: string): string[] => {
    if (delim === '\t') {
      return line.split('\t').map(c => c.trim().replace(/^["']|["']$/g, ''));
    }
    const pattern = new RegExp(
      `(?:^|${delim})(?:"([^"]*(?:""[^"]*)*)"|([^"${delim}]*))`,
      'g'
    );
    const matches: string[] = [];
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(line)) !== null) {
      const val = match[1] !== undefined ? match[1].replace(/""/g, '"') : match[2];
      matches.push((val || '').trim());
    }
    return matches;
  };

  // Find header row (skip preamble metadata lines)
  let headerIndex = -1;
  let headers: string[] = [];

  for (let i = 0; i < Math.min(lines.length, 25); i++) {
    const cols = parseLine(lines[i], delimiter);
    const normalized = cols.map(c => c.toLowerCase().trim());
    const hasSample = normalized.some(c => c.includes('sample') || c === 'test name' || c === 'sample id' || c === 'sample name');
    const hasConc = normalized.some(c => c.includes('conc') || c.includes('ng/µl') || c.includes('ng/ul') || c.includes('qubit conc') || c === 'qubit');
    if (hasSample && hasConc) {
      headerIndex = i;
      headers = cols;
      break;
    }
  }

  // Fallback: if hasSample or hasConc with multiple columns
  if (headerIndex === -1) {
    for (let i = 0; i < Math.min(lines.length, 25); i++) {
      const cols = parseLine(lines[i], delimiter);
      const normalized = cols.map(c => c.toLowerCase().trim());
      const hasSample = normalized.some(c => c.includes('sample') || c === 'test name' || c === 'name' || c === 'id');
      const hasConc = normalized.some(c => c.includes('conc') || c.includes('qubit') || c.includes('ng/'));
      if ((hasSample || hasConc) && cols.length >= 2) {
        headerIndex = i;
        headers = cols;
        break;
      }
    }
  }

  // If no header found, assume row 0 is header or direct data
  if (headerIndex === -1) {
    headerIndex = 0;
    headers = parseLine(lines[0], delimiter);
  }

  // Map column indices
  let sampleIdIdx = -1;
  let concIdx = -1;
  let volIdx = -1;
  let poolIdx = -1;
  let remarksIdx = -1;

  headers.forEach((h, idx) => {
    const col = h.toLowerCase();
    if (sampleIdIdx === -1 && (col.includes('sample id') || col.includes('sample name') || col === 'sample' || col === 'name' || col === 'test name')) {
      sampleIdIdx = idx;
    } else if (concIdx === -1 && (col.includes('original') || col.includes('conc') || col.includes('qubit') || col.includes('ng/'))) {
      concIdx = idx;
    } else if (volIdx === -1 && (col.includes('vol') || col.includes('volume') || col.includes('µl') || col.includes('ul'))) {
      volIdx = idx;
    } else if (poolIdx === -1 && (col.includes('pool') || col.includes('group'))) {
      poolIdx = idx;
    } else if (remarksIdx === -1 && (col.includes('remark') || col.includes('status') || col.includes('verdict'))) {
      remarksIdx = idx;
    }
  });

  // Fallbacks if not uniquely identified
  if (sampleIdIdx === -1) sampleIdIdx = 0;
  if (concIdx === -1 && headers.length > 1) concIdx = 1;
  if (volIdx === -1 && headers.length > 2) volIdx = 2;

  // Parse data rows
  let snCounter = 1;
  for (let i = headerIndex + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    const cols = parseLine(line, delimiter);
    if (cols.length <= sampleIdIdx) continue;

    const rawId = cols[sampleIdIdx]?.trim();
    if (!rawId || rawId.toLowerCase().startsWith('standard') || rawId.toLowerCase().startsWith('std')) {
      continue; // Skip Qubit calibration standards if present
    }

    // Concentration parsing
    const rawConc = concIdx >= 0 && cols[concIdx] !== undefined ? cols[concIdx].trim() : '';
    let conc: number | null = null;
    let concFlag: QCConcentrationFlag = 'NORMAL';

    if (
      !rawConc ||
      rawConc === '-' ||
      rawConc.toLowerCase().includes('low') ||
      rawConc.toLowerCase().includes('out of range') ||
      rawConc.startsWith('<') ||
      rawConc.toLowerCase() === 'nd'
    ) {
      conc = null;
      concFlag = 'TOO_LOW';
    } else {
      // Strip units like "ng/µl", "ng/ul", commas
      const cleanNum = rawConc.replace(/[^\d.-]/g, '');
      const parsed = parseFloat(cleanNum);
      if (!isNaN(parsed) && parsed > 0) {
        conc = parsed;
      } else {
        conc = null;
        concFlag = 'TOO_LOW';
      }
    }

    // Volume parsing
    let vol = defaultVolume;
    if (volIdx >= 0 && cols[volIdx] !== undefined) {
      const parsedVol = parseFloat(cols[volIdx].replace(/[^\d.-]/g, ''));
      if (!isNaN(parsedVol) && parsedVol > 0) {
        vol = parsedVol;
      }
    }

    // Pool ID
    const poolId = poolIdx >= 0 && cols[poolIdx] ? cols[poolIdx].trim() : null;

    // Remarks & Verdict
    const rawRemark = remarksIdx >= 0 && cols[remarksIdx] ? cols[remarksIdx].trim() : '';
    let verdict: QCVerdict = 'PASS';
    if (concFlag === 'TOO_LOW' || rawRemark.toUpperCase().includes('FAIL')) {
      verdict = 'FAIL';
    } else if (rawRemark.toLowerCase().includes('degraded') || rawRemark.toLowerCase().includes('partial')) {
      verdict = 'Partially Degraded';
    }

    samples.push({
      sn: snCounter++,
      sampleId: rawId,
      concentration: conc,
      concentrationFlag: concFlag,
      volume: vol,
      poolId: poolId && poolId !== '-' ? poolId : null,
      remarks: rawRemark || (verdict === 'FAIL' ? 'QC FAIL' : verdict === 'Partially Degraded' ? 'Partially Degraded' : 'QC PASS'),
      verdict
    });
  }

  if (samples.length === 0) {
    warnings.push('No valid sample rows were parsed from the input text.');
  }

  return {
    samples,
    errors,
    warnings,
    detectedDelimiter: delimiter,
    headerRowIndex: headerIndex
  };
}

/**
 * Parses a simple pasted list of sample names from Excel, email, or text.
 */
export function parseSampleListPaste(text: string): string[] {
  if (!text || text.trim() === '') return [];
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);

  const sampleNames: string[] = [];
  lines.forEach(line => {
    // If user pasted a row with tabs or commas, extract first non-empty column
    const cols = line.split(/[\t,]/).map(c => c.trim().replace(/^["']|["']$/g, '')).filter(c => c.length > 0);
    if (cols.length > 0) {
      const name = cols[0];
      // Skip common header words
      if (!/^(sample\s*id|sample\s*name|name|id|samples|s\.?n\.?)$/i.test(name)) {
        sampleNames.push(name);
      }
    }
  });

  return sampleNames;
}

/**
 * Merges a list of sample names with Qubit parsed results to form complete QCSampleRows.
 */
export function mergeSamplesWithQubit(sampleNames: string[], qubitSamples: ParsedQubitSample[], defaultVolume: number = 50): QCSampleRow[] {
  if (sampleNames.length === 0) {
    return qubitSamples.map((q, idx) => ({
      sn: q.sn || idx + 1,
      laneId: String(q.sn || idx + 1),
      sampleId: q.sampleId,
      poolId: q.poolId,
      concentration: q.concentration,
      concentrationFlag: q.concentrationFlag,
      volume: q.volume || defaultVolume,
      verdict: q.verdict || (q.concentrationFlag === 'TOO_LOW' ? 'FAIL' : 'PASS'),
      remarks: q.remarks || (q.verdict === 'FAIL' ? 'QC FAIL' : 'QC PASS')
    }));
  }

  // Create lookup map by lowercase trimmed ID
  const qubitMap = new Map<string, ParsedQubitSample>();
  qubitSamples.forEach(q => {
    qubitMap.set(q.sampleId.toLowerCase().trim(), q);
  });

  return sampleNames.map((name, idx) => {
    const sn = idx + 1;
    const matched = qubitMap.get(name.toLowerCase().trim()) || (idx < qubitSamples.length ? qubitSamples[idx] : null);

    const conc = matched ? matched.concentration : null;
    const concFlag = matched?.concentrationFlag || (conc === null ? 'TOO_LOW' : 'NORMAL');
    const vol = matched?.volume || defaultVolume;
    const verdict = matched?.verdict || (concFlag === 'TOO_LOW' ? 'FAIL' : 'PASS');
    const remarks = matched?.remarks || (verdict === 'FAIL' ? 'QC FAIL' : 'QC PASS');

    return {
      sn,
      laneId: String(sn),
      sampleId: name,
      poolId: matched?.poolId || null,
      concentration: conc,
      concentrationFlag: concFlag,
      volume: vol,
      verdict,
      remarks
    };
  });
}
