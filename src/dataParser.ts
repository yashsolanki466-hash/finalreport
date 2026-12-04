import fs from 'fs-extra';
import readline from 'readline';
import path from 'path';
import XLSX from 'xlsx';
import chalk from 'chalk';
import { execSync } from 'child_process';
import mammoth from 'mammoth';
import { loadConfig, type AppConfig } from './config.js';
import { asFloat, asInt, findColumn, normCol, pickColumn, downsample } from './columnUtils.js';
import { findReferenceGtf, findReferenceFasta, parseGtfStats, countFastaSequences, getFastaGenomeStats } from './gtfParser.js';
import { parseFastaAssemblyStats } from './fastaStats.js';
import {
  findStatsWorkbook,
  RAW_STATS_DIRS,
  RAW_STATS_PATTERNS,
  MAPPING_STATS_DIRS,
  MAPPING_STATS_PATTERNS,
  ASSEMBLY_STATS_DIRS,
  ASSEMBLY_STATS_PATTERNS
} from './statsDiscovery.js';
import { getAssetsDir, getComponentsDir, getStaticContentPath, PACKAGE_ROOT, getWetLabNotesDocx } from './paths.js';
import { optimizeImageForWeb } from './imageOptimizer.js';
import { formatScientificName } from './utils.js';

/** 
 * Note: We now use extractRawText for primary parsing, but we keep this function
 * to handle legacy txt content/cleanup from older workflow formats.
 * Strip backslash escapes that mammoth adds during markdown conversion: \( → (, \- → -, etc. 
 */
function stripMarkdownEscapes(text: string): string {
  // Handle all common markdown escape sequences mammoth produces
  return text.replace(/\\([\\.()\[\]\-_*#!{}+])/g, '$1');
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface ProjectData {
  project_id: string;
  report_date: string;
  client_name: string;
  client_org: string;
  project_pi: string;
  submitted_to?: string;
  rna_isolation_qc?: string;
  rna_isolation_qc_header?: string;
  library_preparation?: string;
  library_preparation_header?: string;
  library_qc?: string;
  library_qc_header?: string;
  cluster_generation?: string;
  cluster_generation_header?: string;
  conclusions_header?: string;
  qubit_yield_unit?: string;
  metagenome_heatmap_folder?: string;
  organism?: string;
  ref_genome_link?: string;
  application: string;
  no_of_samples: string;
  sample_count: number;
  samples: string[];
  qubit_data: Array<{ sample_id: string; conc: string; vol: string; yield: string; remarks: string }>;
  library_sizes: number[];
  sequencing_stats: Array<Record<string, unknown>>;
  raw_sequencing_table: TableData;
  reference_organism: string;
  reference_organism_html?: string;
  total_genes: number;
  ref_stats: Record<string, unknown>;
  activePages?: string[];
  mapping_stats: Array<Record<string, unknown>>;
  total_transcripts: number;
  mean_transcript_size: number;
  assembly_stats: Array<Record<string, unknown>>;
  diff_expr_stats: Array<Record<string, unknown>>;
  dge_chart_labels: string[];
  dge_chart_up: number[];
  dge_chart_down: number[];
  pathway_stats: Array<Record<string, unknown>>;
  go_distribution: Array<Record<string, unknown>>;
  pathway_image_src: string;
  dge_figures: Array<Record<string, unknown>>;
  dge_comparison_table: TableData;
  dge_group_table: TableData;
  func_assets: Record<string, unknown>;
  deliverables_tree: string;
  gffcompare_codes_src: string;
  workflow_figure_src: string;
  stringtie_merge_figure_src: string;
  isoforms_figure_src: string;
  static_content: Record<string, unknown>;
  static_snippets: Record<string, unknown>;
  dgeMethod?: string;
  isLncRNA?: boolean;
  has_interim?: boolean;
  novel_isoforms_count?: number;
  service_type?: string;
  platform?: string;
  read_length?: string;
  data_throughput?: string;
  sample_type?: string;
  shipping_condition?: string;
  no_of_libraries_prepared?: string;
  gel_image_src?: string;
  gel_image_src2?: string;
  lane_mapping?: TableData | null;
  tapestation_images?: Array<{ sample_id: string; src: string }>;
  conclusions?: string[];
  library_kit?: string;
  size_range?: string;
  chemistry?: string;
  pathway_ex_figure_src: string;
  enrichment_data?: Array<{ comparison: string; type: string; direction: string; results: any[] }>;
  logo_path: string;
  unipath_logo_path?: string;
  warnings: string[];
  qc_issues: string[];
  pca_plots?: Array<{ src: string; title: string }>;
  correlation_plots?: Array<{ src: string; title: string }>;
  correlation_folder_name?: string;
  pca_folder_name?: string;
  raw_wet_lab_data?: Record<string, any>;
  // 16S Metagenome fields
  metagenome_raw_stats?: Array<Record<string, unknown>>;
  metagenome_feature_summary?: Array<Record<string, unknown>>;
  metagenome_taxonomy_distribution?: TableData | null;
  metagenome_relative_abundance?: TableData | null;
  metagenome_alpha_diversity?: Array<Record<string, unknown>>;
  metagenome_alpha_plots?: Array<{ id: string; metric: string; src: string; filename?: string }>;
  metagenome_beta_matrix?: TableData | null;
  metagenome_phylum_chart_src?: string;
  metagenome_heatmap_src?: string;
  metagenome_heatmap_cutoff?: string;
  metagenome_heatmap_label?: string;
  metagenome_heatmap_html_src?: string;
  metagenome_alpha_plot_src?: string;
  metagenome_rarefaction_src?: string;
  metagenome_pcoa_src?: string;
  metagenome_krona_src?: string;
  metagenome_phylum_html_src?: string;
  metagenome_rarefaction_html_src?: string;
  metagenome_pcoa_html_src?: string;
  metagenome_krona_html_src?: string;
  metagenome_cutadapt_forward_src?: string;
  metagenome_cutadapt_reverse_src?: string;
  metagenome_cutadapt_html_src?: string;
  metagenome_joined_forward_src?: string;
  metagenome_joined_html_src?: string;
  metagenome_denoised_feature_src?: string;
  metagenome_denoised_sample_src?: string;
  metagenome_denoised_html_src?: string;
  metagenome_filtered_feature_src?: string;
  metagenome_filtered_sample_src?: string;
  metagenome_filtered_html_src?: string;
}

async function getTableDataFromCsv(filePath: string): Promise<TableData | null> {
  try {
    if (!(await fs.pathExists(filePath))) return null;
    const content = await fs.readFile(filePath, 'utf-8');
    const lines = content.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length === 0) return null;

    const isTsv = filePath.toLowerCase().endsWith('.tsv') || filePath.toLowerCase().endsWith('.txt');
    const separator = isTsv ? '\t' : ',';

    const headers = lines[0].split(separator).map((h) => h.trim().replace(/^"|"$/g, ''));
    const rows: string[][] = [];
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(separator).map((c) => c.trim().replace(/^"|"$/g, ''));
      if (row.length && row.some(r => r)) {
        rows.push(row);
      }
    }
    return { headers, rows };
  } catch (e) {
    console.warn(chalk.yellow(`Warning: Could not parse file ${filePath}: ${e}`));
    return null;
  }
}

function isHeaderRow(firstLineCols: string[]): boolean {
  if (firstLineCols.length < 2) return false;
  const valCol = firstLineCols[1].replace(/,/g, '').trim();
  // If the second column is a valid number, this is definitely a data row, NOT a header!
  if (valCol !== '' && !isNaN(Number(valCol))) {
    return false;
  }
  // If first column is purely numeric, not a header
  if (!isNaN(Number(firstLineCols[0].trim()))) {
    return false;
  }
  const c0 = firstLineCols[0].trim().toLowerCase().replace(/^#/, '');
  const headerKeywords = ['sample-id', 'sample_id', 'sampleid', 'id', 'sample id', 'sample name', 'otu', 'name', 'taxa'];
  if (headerKeywords.includes(c0)) return true;
  if (isNaN(Number(valCol))) return true;
  return false;
}

function normalizeSampleId(id: string): string {
  return String(id || '').trim().toLowerCase().replace(/[-_\s.]/g, '');
}

function getMapValue(map: Map<string, string>, normKey: string, rawKey?: string): string | undefined {
  if (map.has(normKey)) return map.get(normKey);
  if (rawKey && map.has(rawKey.toLowerCase().trim())) return map.get(rawKey.toLowerCase().trim());
  if (rawKey && map.has(normalizeSampleId(rawKey))) return map.get(normalizeSampleId(rawKey));
  for (const [k, v] of map.entries()) {
    if (k === normKey || normalizeSampleId(k) === normKey) return v;
  }
  return undefined;
}

async function findFileCaseInsensitiveRecursive(startDir: string, pattern: RegExp, maxDepth = 4): Promise<string> {
  async function search(dir: string, depth: number): Promise<string> {
    if (depth > maxDepth || !(await fs.pathExists(dir))) return '';
    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isFile() && pattern.test(entry.name)) {
          return fullPath;
        }
      }
      for (const entry of entries) {
        if (entry.isDirectory()) {
          const found = await search(path.join(dir, entry.name), depth + 1);
          if (found) return found;
        }
      }
    } catch { }
    return '';
  }
  return search(startDir, 0);
}

async function parseFeatureSummaryFile(filePath: string): Promise<any[]> {
  try {
    if (!filePath || !(await fs.pathExists(filePath))) return [];
    const content = await fs.readFile(filePath, 'utf-8');
    const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length <= 1) return [];

    const firstLine = lines[0];
    const isTab = firstLine.includes('\t');
    const isComma = firstLine.includes(',');
    const sep = isTab ? '\t' : (isComma ? ',' : /\s{2,}|\t/);

    const headers = firstLine.split(sep).map(h => h.trim().replace(/^"|"$/g, '').toLowerCase());

    let idIdx = headers.findIndex(h => h.includes('sample') || h.includes('id'));
    let peIdx = headers.findIndex(h => h.includes('pe') || (h.includes('cutadapt') && h.includes('seq')) || h.includes('raw'));
    let joinedIdx = headers.findIndex(h => h.includes('join'));
    let denoisedIdx = headers.findIndex(h => h.includes('denoise'));
    let filteredSeqIdx = headers.findIndex(h => (h.includes('filter') && h.includes('seq')) || h.includes('filtered sequences'));
    let otusIdx = headers.findIndex(h => h.includes('feature count') || h.includes('count/otu') || (h.includes('feature') && h.includes('otu')) || h.endsWith('otus'));

    if (idIdx === -1) idIdx = 0;
    if (peIdx === -1) peIdx = 1;
    if (joinedIdx === -1) joinedIdx = 2;
    if (denoisedIdx === -1) denoisedIdx = 3;
    if (filteredSeqIdx === -1) filteredSeqIdx = 4;
    if (otusIdx === -1) otusIdx = 5;

    const rows: any[] = [];
    for (let i = 1; i < lines.length; i++) {
      let cols: string[];
      if (isTab) cols = lines[i].split('\t').map(c => c.trim().replace(/^"|"$/g, ''));
      else if (isComma) cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
      else cols = lines[i].split(/\s+/).map(c => c.trim().replace(/^"|"$/g, ''));
      if (cols.length < 2) continue;

      // Handle bash paste output where col 0 was produced by awk '{print $1,$2}' having a space: "Sample-10 764919"
      if (cols.length === 5 && /\s+/.test(cols[0])) {
        const parts = cols[0].split(/\s+/);
        if (parts.length >= 2) {
          cols = [parts[0], parts[1], cols[1], cols[2], cols[3], cols[4]];
        }
      } else if (cols.length < 5 && !isComma) {
        const spaceCols = lines[i].split(/\s+/).map(c => c.trim().replace(/^"|"$/g, ''));
        if (spaceCols.length >= 6) {
          cols = spaceCols;
        }
      }

      const sample_id = cols[idIdx] || `Sample-${i}`;
      rows.push({
        sample_id,
        pe_seq: cols[peIdx] !== undefined && cols[peIdx] !== '' ? cols[peIdx] : 'N/A',
        joined_filtered: cols[joinedIdx] !== undefined && cols[joinedIdx] !== '' ? cols[joinedIdx] : 'N/A',
        denoised: cols[denoisedIdx] !== undefined && cols[denoisedIdx] !== '' ? cols[denoisedIdx] : 'N/A',
        filtered_seq: cols[filteredSeqIdx] !== undefined && cols[filteredSeqIdx] !== '' ? cols[filteredSeqIdx] : 'N/A',
        filtered_features: cols[otusIdx] !== undefined && cols[otusIdx] !== '' ? cols[otusIdx] : 'N/A'
      });
    }

    rows.sort((a, b) => a.sample_id.localeCompare(b.sample_id, undefined, { numeric: true, sensitivity: 'base' }));
    return rows;
  } catch (e) {
    console.warn(chalk.yellow(`Could not parse feature summary file ${filePath}: ${e}`));
    return [];
  }
}

interface HeatmapCandidate {
  folderName: string;
  cutoff: string;
  label?: string;
  imagePath: string;
  htmlPath?: string;
}

async function discoverHeatmapCandidates(inputDir: string): Promise<HeatmapCandidate[]> {
  const candidates: HeatmapCandidate[] = [];
  const heatmapPathsToTry = [
    path.join(inputDir, 'Data_deliverables', '06_Feature_heatmap'),
    path.join(inputDir, '06_Feature_heatmap'),
    path.join(inputDir, 'Data_deliverables', 'Feature_heatmap'),
    path.join(inputDir, 'Feature_heatmap')
  ];

  for (const dirPath of heatmapPathsToTry) {
    if (await fs.pathExists(dirPath)) {
      const entries = await fs.readdir(dirPath);
      for (const entry of entries) {
        const entryPath = path.join(dirPath, entry);
        const stat = await fs.stat(entryPath);
        if (stat.isDirectory()) {
          const subFiles = await fs.readdir(entryPath);
          const imageFile = subFiles.find(f => /heatmap|otu/i.test(f) && /\.(png|jpg|jpeg|svg)$/i.test(f)) ||
                            subFiles.find(f => /\.(png|jpg|jpeg|svg)$/i.test(f));
          if (imageFile) {
            const numMatch = entry.match(/\d+/);
            const isAllFeatures = entry.toLowerCase() === 'heatmap' || !numMatch;
            const cutoff = numMatch ? numMatch[0] : 'all';
            const label = isAllFeatures ? 'All Features (no sequence cutoff)' : `minimum ${cutoff} sequence`;
            const htmlFile = subFiles.find(f => f.toLowerCase().endsWith('.html'));
            candidates.push({
              folderName: entry,
              cutoff,
              label,
              imagePath: path.join(entryPath, imageFile),
              htmlPath: htmlFile ? path.join(entryPath, htmlFile) : undefined
            });
          }
        } else if (/\.(png|jpg|jpeg|svg)$/i.test(entry) && /heatmap|otu/i.test(entry)) {
          const numMatch = entry.match(/\d+/);
          const isAllFeatures = entry.toLowerCase() === 'heatmap' || !numMatch;
          const cutoff = numMatch ? numMatch[0] : '10000';
          const label = isAllFeatures ? 'All Features (no sequence cutoff)' : `minimum ${cutoff} sequence`;
          candidates.push({
            folderName: entry,
            cutoff,
            label,
            imagePath: entryPath
          });
        }
      }
      if (candidates.length > 0) break;
    }
  }

  candidates.sort((a, b) => {
    const na = a.cutoff === 'all' || a.cutoff === 'heatmap' ? 0 : parseInt(a.cutoff, 10);
    const nb = b.cutoff === 'all' || b.cutoff === 'heatmap' ? 0 : parseInt(b.cutoff, 10);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return a.folderName.localeCompare(b.folderName);
  });

  return candidates;
}

async function selectHeatmapCandidate(
  candidates: HeatmapCandidate[],
  selectedPreference?: string
): Promise<HeatmapCandidate | null> {
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];

  const defaultCandidate = candidates.find(c => c.cutoff === '10000') ||
    candidates.find(c => c.folderName.includes('10000')) ||
    candidates.find(c => c.cutoff === '8000') ||
    candidates.find(c => c.folderName.includes('8000')) ||
    candidates.find(c => c.cutoff === '3000') ||
    candidates.find(c => c.folderName.includes('3000')) ||
    candidates[candidates.length - 1];

  if (selectedPreference) {
    const pref = String(selectedPreference).trim().toLowerCase();
    const digitsPref = pref.replace(/\D/g, '');

    // 1. Exact match on folderName or cutoff
    let matched = candidates.find(c =>
      c.folderName.toLowerCase() === pref ||
      c.cutoff.toLowerCase() === pref
    );

    // 2. Alias match for raw / all features heatmap
    if (!matched && ['all', 'none', 'raw', '0', 'default', 'heatmap', 'no-cutoff', 'unfiltered'].includes(pref)) {
      matched = candidates.find(c =>
        c.folderName.toLowerCase() === 'heatmap' ||
        c.cutoff.toLowerCase() === 'all' ||
        c.cutoff.toLowerCase() === 'none' ||
        c.cutoff.toLowerCase() === 'heatmap'
      );
    }

    // 3. Exact digits match on cutoff
    if (!matched && digitsPref) {
      matched = candidates.find(c => c.cutoff.replace(/\D/g, '') === digitsPref);
    }

    // 4. Folder name pattern match (e.g. "otu8000", "8000")
    if (!matched) {
      matched = candidates.find(c => {
        const fLower = c.folderName.toLowerCase();
        return fLower === 'heatmap_' + pref || fLower === 'heatmap_otu' + pref || (digitsPref && fLower === 'heatmap_otu' + digitsPref);
      });
    }

    // 5. Fallback: folderName includes pref (avoid if pref === 'heatmap' to not match heatmap_OTU100)
    if (!matched && pref !== 'heatmap') {
      matched = candidates.find(c => c.folderName.toLowerCase().includes(pref));
    }

    if (matched) {
      console.log(chalk.green(`    Selected OTU Heatmap: ${matched.folderName} (${matched.label || matched.cutoff})`));
      return matched;
    }
  }

  if (process.stdin.isTTY) {
    try {
      console.log(chalk.cyan(`\n🔥 Multiple OTU Heatmaps detected in 06_Feature_heatmap:`));
      candidates.forEach((c, idx) => {
        const isDef = c === defaultCandidate;
        const displayLabel = c.label || `minimum ${c.cutoff} sequence`;
        console.log(chalk.bold(`    [${idx + 1}] `) + `${c.folderName} — ${displayLabel}${isDef ? chalk.green(' [default]') : ''}`);
      });

      const rl = (await import('readline')).createInterface({
        input: process.stdin,
        output: process.stdout
      });

      const defaultLabel = defaultCandidate.label || defaultCandidate.cutoff;
      const answer: string = await new Promise((resolve) => {
        rl.question(chalk.yellow(`  👉 Select heatmap [1-${candidates.length}] or enter cutoff (press Enter for default [${defaultLabel}]): `), (ans) => {
          rl.close();
          resolve(ans.trim());
        });
      });

      if (!answer) {
        console.log(chalk.green(`    Using default heatmap: ${defaultCandidate.folderName} (${defaultLabel})`));
        return defaultCandidate;
      }

      const num = parseInt(answer, 10);
      if (!isNaN(num) && num >= 1 && num <= candidates.length) {
        const chosen = candidates[num - 1];
        console.log(chalk.green(`    Selected OTU Heatmap: ${chosen.folderName} (${chosen.label || chosen.cutoff})`));
        return chosen;
      }

      const ansLower = answer.toLowerCase();
      const ansDigits = ansLower.replace(/\D/g, '');
      const matchedByCutoff = candidates.find(c =>
        c.folderName.toLowerCase() === ansLower ||
        c.cutoff.toLowerCase() === ansLower ||
        (['all', 'none', 'raw', '0', 'heatmap'].includes(ansLower) && (c.folderName.toLowerCase() === 'heatmap' || c.cutoff === 'all')) ||
        (ansDigits && c.cutoff.replace(/\D/g, '') === ansDigits) ||
        (ansLower !== 'heatmap' && c.folderName.toLowerCase().includes(ansLower))
      );
      if (matchedByCutoff) {
        console.log(chalk.green(`    Selected OTU Heatmap: ${matchedByCutoff.folderName} (${matchedByCutoff.label || matchedByCutoff.cutoff})`));
        return matchedByCutoff;
      }

      console.log(chalk.yellow(`    Input "${answer}" not matched, falling back to default: ${defaultCandidate.folderName}`));
      return defaultCandidate;
    } catch {
      return defaultCandidate;
    }
  }

  console.log(chalk.gray(`    Using default heatmap: ${defaultCandidate.folderName} (${defaultCandidate.label || defaultCandidate.cutoff})`));
  return defaultCandidate;
}

async function resolveDeliverablePath(inputDir: string, relativePath: string): Promise<string> {
  const parts = relativePath.split('/');
  let currentPath = inputDir;
  for (const part of parts) {
    if (!await fs.pathExists(currentPath)) return '';
    const files = await fs.readdir(currentPath);
    const matched = files.find(f => f.toLowerCase() === part.toLowerCase());
    if (!matched) {
      const cleanedPart = part.toLowerCase().replace(/[-_]/g, '');
      const matchedVariant = files.find(f => f.toLowerCase().replace(/[-_]/g, '') === cleanedPart);
      if (!matchedVariant) return '';
      currentPath = path.join(currentPath, matchedVariant);
    } else {
      currentPath = path.join(currentPath, matched);
    }
  }
  return currentPath;
}

async function findDeliverableFile(inputDir: string, relativePathWithDataDeliverables: string): Promise<string> {
  let resolved = await resolveDeliverablePath(inputDir, relativePathWithDataDeliverables);
  if (resolved && await fs.pathExists(resolved)) return resolved;

  if (relativePathWithDataDeliverables.startsWith('Data_deliverables/')) {
    const withoutPrefix = relativePathWithDataDeliverables.substring('Data_deliverables/'.length);
    resolved = await resolveDeliverablePath(inputDir, withoutPrefix);
    if (resolved && await fs.pathExists(resolved)) return resolved;
  }
  return '';
}

async function parseKeyValueFile(filePath: string): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  if (!filePath || !(await fs.pathExists(filePath))) return map;

  const content = await fs.readFile(filePath, 'utf-8');
  const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) return map;

  const isTsv = filePath.toLowerCase().endsWith('.tsv') || filePath.toLowerCase().endsWith('.txt') || lines[0].includes('\t');
  const separator = isTsv ? '\t' : ',';

  const firstLineCols = lines[0].split(separator).map(c => c.trim().replace(/^"|"$/g, '').toLowerCase());
  const hasHeader = isHeaderRow(firstLineCols);

  const startIndex = hasHeader ? 1 : 0;
  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i];
    let cols = typeof separator === 'string'
      ? line.split(separator).map(c => c.trim().replace(/^"|"$/g, ''))
      : line.split(separator).map(c => c.trim().replace(/^"|"$/g, ''));
    if (cols.length < 2) {
      if (line.includes('\t')) cols = line.split('\t').map(c => c.trim().replace(/^"|"$/g, ''));
      else if (line.includes(',')) cols = line.split(',').map(c => c.trim().replace(/^"|"$/g, ''));
      else cols = line.split(/\s+/).map(c => c.trim().replace(/^"|"$/g, ''));
    }
    if (cols.length >= 2 && cols[0]) {
      const norm = normalizeSampleId(cols[0]);
      map.set(norm, cols[1]);
    }
  }
  return map;
}

async function extractOriginalSampleIds(filePaths: string[], originalSampleIds: Map<string, string>) {
  for (const filePath of filePaths) {
    try {
      if (!filePath || !(await fs.pathExists(filePath))) continue;
      const content = await fs.readFile(filePath, 'utf-8');
      const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      if (lines.length === 0) continue;
      const isTsv = filePath.toLowerCase().endsWith('.tsv') || filePath.toLowerCase().endsWith('.txt') || lines[0].includes('\t');
      const separator = isTsv ? '\t' : ',';

      const firstLineCols = lines[0].split(separator).map(c => c.trim().replace(/^"|"$/g, '').toLowerCase());
      const hasHeader = isHeaderRow(firstLineCols);
      const startIndex = hasHeader ? 1 : 0;

      for (let i = startIndex; i < lines.length; i++) {
        const cols = lines[i].split(separator).map(c => c.trim().replace(/^"|"$/g, ''));
        if (cols.length >= 2 && cols[0]) {
          const norm = normalizeSampleId(cols[0]);
          if (!originalSampleIds.has(norm)) {
            originalSampleIds.set(norm, cols[0]);
          }
        }
      }
    } catch { }
  }
}


async function parseDataStatsFile(filePath: string): Promise<any[]> {
  const content = await fs.readFile(filePath, 'utf-8');
  const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length <= 1) return [];

  const R1: Record<string, number> = {};
  const R2: Record<string, number> = {};
  const LEN: Record<string, number> = {};

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(/\s+/);
    if (cols.length < 6) continue;

    let file = cols[0];
    const lastSlashIdx = Math.max(file.lastIndexOf('/'), file.lastIndexOf('\\'));
    if (lastSlashIdx !== -1) {
      file = file.substring(lastSlashIdx + 1);
    }

    // Extract full sample name (e.g. "260242-Adult_Conditional_Water_S1_R1_001.fastq.gz" -> "Adult_Conditional_Water")
    let sample = file;
    sample = sample.replace(/\.(fastq|fq)(\.gz)?$/i, '');
    sample = sample.replace(/[-_.](?:R[12](?:_\d+)?|1|2)$/i, '');
    sample = sample.replace(/_S\d+(?:_L\d+)?$/i, '');
    sample = sample.replace(/^(?:NGS[_-]?)?\d{5,8}[-_]/i, '');

    const readsStr = cols[3].replace(/,/g, '');
    const reads = parseInt(readsStr, 10) || 0;
    const avglen = parseFloat(cols[5]) || 0;

    if (file.includes('_R1_') || file.includes('_R1.')) {
      R1[sample] = reads;
      LEN[sample] = avglen;
    } else if (file.includes('_R2_') || file.includes('_R2.')) {
      R2[sample] = reads;
    }
  }

  const results: any[] = [];
  const samples = Object.keys(R1).sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  for (const s of samples) {
    const r1Reads = R1[s] || 0;
    const r2Reads = R2[s] || 0;
    const len = LEN[s] || 0;

    const pe_seq = r1Reads;
    const total_reads = pe_seq + r2Reads;
    const data_bp = total_reads * len;
    const data_mb = data_bp / 1000000;

    results.push({
      sample_id: s,
      pe_seq: pe_seq.toLocaleString('en-US'),
      total_reads: total_reads.toLocaleString('en-US'),
      avg_len: len.toString(),
      data_bp: data_bp.toLocaleString('en-US'),
      data_mb: parseFloat(data_mb.toFixed(2)).toLocaleString('en-US')
    });
  }

  return results;
}


async function parseMetagenomeData(inputDir: string, metadataOverride?: Record<string, unknown>): Promise<Record<string, any>> {
  console.log(chalk.cyan('\n📊 [16S Metagenome Parser] Starting data extraction...'));

  // 1. Raw Stats
  let metagenome_raw_stats: any[] = [];
  console.log(chalk.gray(`  Scanning for raw stats file...`));
  const rawStatsFile = await findDeliverableFile(inputDir, 'Data_deliverables/00_Raw_Data/Raw_stats.tsv') ||
    await findDeliverableFile(inputDir, '00_Raw_Data/Raw_stats.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/00_Rawdata/Raw_stats.tsv') ||
    await findDeliverableFile(inputDir, '00_Rawdata/Raw_stats.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/00_Raw_Data/data_stats1.txt') ||
    await findDeliverableFile(inputDir, '00_Raw_Data/data_stats1.txt') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/00_Rawdata/data_stats1.txt') ||
    await findDeliverableFile(inputDir, '00_Rawdata/data_stats1.txt') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/00_Raw_Data/data_stats.txt') ||
    await findDeliverableFile(inputDir, '00_Raw_Data/data_stats.txt') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/00_Rawdata/data_stats.txt') ||
    await findDeliverableFile(inputDir, '00_Rawdata/data_stats.txt') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/00_Raw_Data/datastats.txt') ||
    await findDeliverableFile(inputDir, '00_Raw_Data/datastats.txt');

  if (rawStatsFile) {
    console.log(chalk.green(`    Found raw stats file at: ${rawStatsFile}`));
    const fileNameLower = path.basename(rawStatsFile).toLowerCase();
    if (fileNameLower.includes('raw_stats')) {
      const rawRows = await readExcelRows(rawStatsFile);
      metagenome_raw_stats = rawRows.map(row => {
        let sid = String(pickColumn(row, ['Sample ID', 'SampleID', 'sample']) ?? 'Unknown').trim();
        sid = sid.replace(/^(?:NGS_)?\d{5,8}[-_]/i, '');
        return {
          sample_id: sid,
          pe_seq: pickColumn(row, ['PE seq', 'PE_seq', 'pe_reads']) ?? 'N/A',
          total_reads: pickColumn(row, ['Total reads (R1+R2)', 'Total reads', 'total_reads']) ?? 'N/A',
          avg_len: pickColumn(row, ['Avg. read len(bp)', 'Avg. read len', 'avg_len']) ?? 'N/A',
          data_bp: pickColumn(row, ['Data (bp)', 'data_bp']) ?? 'N/A',
          data_mb: pickColumn(row, ['Data (MB)', 'data_mb']) ?? 'N/A'
        };
      });
    } else {
      metagenome_raw_stats = await parseDataStatsFile(rawStatsFile);
      metagenome_raw_stats = metagenome_raw_stats.map(row => ({
        ...row,
        sample_id: String(row.sample_id || '').replace(/^(?:NGS_)?\d{5,8}[-_]/i, '')
      }));
    }
    console.log(chalk.gray(`    Parsed ${metagenome_raw_stats.length} raw stats rows.`));
  } else {
    console.log(chalk.yellow(`    Raw stats file not found, will use default/mock values.`));
  }

  // 2. Feature Summary
  let metagenome_feature_summary: any[] = [];
  console.log(chalk.gray(`  Scanning for feature summary files (Feature_summary table or Cutadapt, Joined, Denoised, Filtered, OTUs)...`));

  // Check if a precompiled Feature_summary file exists in 01_Hqdata or Data_deliverables or root
  let featureSummaryFile = await findDeliverableFile(inputDir, '01_Hqdata/Feature_summary.csv') ||
    await findDeliverableFile(inputDir, '01_Hqdata/Feature_summary.tsv') ||
    await findDeliverableFile(inputDir, '01_Hqdata/feature_summary.csv') ||
    await findDeliverableFile(inputDir, '01_Hqdata/Feature-summary.csv') ||
    await findDeliverableFile(inputDir, 'Feature_summary.csv') ||
    await findDeliverableFile(inputDir, 'Feature_summary.tsv') ||
    await findDeliverableFile(inputDir, 'feature_summary.csv') ||
    await findDeliverableFile(inputDir, 'Feature-summary.csv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/Feature_summary.csv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/Feature_summary.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/01_Hqdata/Feature_summary.csv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/01_Hqdata/Feature_summary.tsv');

  if (!featureSummaryFile) {
    featureSummaryFile = await findFileCaseInsensitiveRecursive(inputDir, /^feature[-_]?summary\.(csv|tsv|txt)$/i);
  }

  if (featureSummaryFile) {
    console.log(chalk.green(`    Found precompiled feature summary file at: ${featureSummaryFile}`));
    metagenome_feature_summary = await parseFeatureSummaryFile(featureSummaryFile);
  }

  if (metagenome_feature_summary.length === 0) {
    const cutadaptFile = await findDeliverableFile(inputDir, 'Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/per-sample-fastq-counts.tsv') ||
      await findDeliverableFile(inputDir, 'Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/per-sample-fastq-counts.txt');
    const joinedFile = await findDeliverableFile(inputDir, 'Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/per-samplefastq-counts.tsv') ||
      await findDeliverableFile(inputDir, 'Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/per-sample-fastq-counts.tsv') ||
      await findDeliverableFile(inputDir, 'Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/per-samplefastq-counts.txt');
    const denoisedFile = await findDeliverableFile(inputDir, 'Data_deliverables/03_Deblur_denoised_feature/sample-frequencydetail.csv') ||
      await findDeliverableFile(inputDir, 'Data_deliverables/03_Deblur_denoised_feature/sample-frequency-detail.csv');
    const filteredFile = await findDeliverableFile(inputDir, 'Data_deliverables/04_Deblur_filter_contam/sample-frequencydetail.csv') ||
      await findDeliverableFile(inputDir, 'Data_deliverables/04_Deblur_filter_contam/sample-frequency-detail.csv');
    const otusFile = await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.tsv') ||
      await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha_diversity.tsv') ||
      await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.txt');

    console.log(chalk.gray(`    Cutadapt counts: ${cutadaptFile ? cutadaptFile : 'Not found'}`));
    console.log(chalk.gray(`    Joined/Filtered counts: ${joinedFile ? joinedFile : 'Not found'}`));
    console.log(chalk.gray(`    Denoised frequency: ${denoisedFile ? denoisedFile : 'Not found'}`));
    console.log(chalk.gray(`    Filtered frequency: ${filteredFile ? filteredFile : 'Not found'}`));
    console.log(chalk.gray(`    Observed OTUs: ${otusFile ? otusFile : 'Not found'}`));

    const cutadaptMap = await parseKeyValueFile(cutadaptFile);
    const joinedMap = await parseKeyValueFile(joinedFile);
    const denoisedMap = await parseKeyValueFile(denoisedFile);
    const filteredMap = await parseKeyValueFile(filteredFile);
    const otusMap = await parseKeyValueFile(otusFile);

    const allSampleKeys = new Set<string>();
    for (const map of [cutadaptMap, joinedMap, denoisedMap, filteredMap, otusMap]) {
      for (const key of map.keys()) {
        allSampleKeys.add(key);
      }
    }

    const originalSampleIds = new Map<string, string>();
    await extractOriginalSampleIds([cutadaptFile, joinedFile, denoisedFile, filteredFile, otusFile], originalSampleIds);

    if (allSampleKeys.size > 0) {
      metagenome_feature_summary = Array.from(allSampleKeys).map(normKey => {
        const sample_id = originalSampleIds.get(normKey) || normKey;
        return {
          sample_id,
          pe_seq: getMapValue(cutadaptMap, normKey, sample_id) ?? 'N/A',
          joined_filtered: getMapValue(joinedMap, normKey, sample_id) ?? 'N/A',
          denoised: getMapValue(denoisedMap, normKey, sample_id) ?? 'N/A',
          filtered_seq: getMapValue(filteredMap, normKey, sample_id) ?? 'N/A',
          filtered_features: getMapValue(otusMap, normKey, sample_id) ?? 'N/A'
        };
      });
      metagenome_feature_summary.sort((a, b) => a.sample_id.localeCompare(b.sample_id, undefined, { numeric: true, sensitivity: 'base' }));
      console.log(chalk.green(`    Successfully compiled feature summary for ${metagenome_feature_summary.length} samples.`));
    } else {
      console.log(chalk.yellow(`    No feature summary files parsed, will use default/mock values.`));
    }
  }

  // 3. Taxonomy Phylum
  console.log(chalk.gray(`  Scanning for taxonomy files...`));
  const taxonomyFile = await findDeliverableFile(inputDir, 'Data_deliverables/05_Taxonomy_barplot/level-2_taxa.csv') ||
    await findDeliverableFile(inputDir, '05_Taxonomy_barplot/level-2_taxa.csv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/05_Taxonomy_barplot/level-2.csv');
  let metagenome_taxonomy_distribution = taxonomyFile ? await getTableDataFromCsv(taxonomyFile) : null;
  if (taxonomyFile) {
    console.log(chalk.green(`    Found phylum taxonomy file at: ${taxonomyFile}`));
  } else {
    console.log(chalk.yellow(`    Phylum taxonomy file not found, will use default/mock values.`));
  }

  const relAbundFile = await findDeliverableFile(inputDir, 'Data_deliverables/05_Taxonomy_barplot/level-2_relative_abundance.csv') ||
    await findDeliverableFile(inputDir, '05_Taxonomy_barplot/level-2_relative_abundance.csv');
  let metagenome_relative_abundance = relAbundFile ? await getTableDataFromCsv(relAbundFile) : null;
  if (relAbundFile) {
    console.log(chalk.green(`    Found relative abundance file at: ${relAbundFile}`));
  } else {
    console.log(chalk.gray(`    Relative abundance file not found.`));
  }

  // 4. Alpha Diversity
  let metagenome_alpha_diversity: any[] = [];
  console.log(chalk.gray(`  Scanning for alpha diversity vectors (Chao1, Shannon, Observed, ACE, Simpson)...`));

  const chaoFile = await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/chao1/alphadiversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/chao1/alpha-diversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/chao1/alphadiversity.txt');
  const shannonFile = await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/shannon_vector/alphadiversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/shannon_vector/alpha-diversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/shannon_vector/alphadiversity.txt');
  const observedFile = await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/observed_otus_vector/alphadiversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.txt');
  const aceFile = await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/ACE/alpha-diversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/ACE/alphadiversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/ACE/alpha-diversity.txt');
  const simpsonFile = await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/simpson_e/alphadiversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/simpson_e/alpha-diversity.tsv') ||
    await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/simpson_e/alphadiversity.txt');

  console.log(chalk.gray(`    Chao1: ${chaoFile ? chaoFile : 'Not found'}`));
  console.log(chalk.gray(`    Shannon: ${shannonFile ? shannonFile : 'Not found'}`));
  console.log(chalk.gray(`    Observed Features: ${observedFile ? observedFile : 'Not found'}`));
  console.log(chalk.gray(`    ACE: ${aceFile ? aceFile : 'Not found'}`));
  console.log(chalk.gray(`    Simpson e: ${simpsonFile ? simpsonFile : 'Not found'}`));

  const chaoMap = await parseKeyValueFile(chaoFile);
  const shannonMap = await parseKeyValueFile(shannonFile);
  const observedMap = await parseKeyValueFile(observedFile);
  const aceMap = await parseKeyValueFile(aceFile);
  const simpsonMap = await parseKeyValueFile(simpsonFile);

  const allAlphaKeys = new Set<string>();
  for (const map of [chaoMap, shannonMap, observedMap, aceMap, simpsonMap]) {
    for (const key of map.keys()) {
      allAlphaKeys.add(key);
    }
  }

  const originalAlphaSampleIds = new Map<string, string>();
  await extractOriginalSampleIds([chaoFile, shannonFile, observedFile, aceFile, simpsonFile], originalAlphaSampleIds);

  if (allAlphaKeys.size > 0) {
    metagenome_alpha_diversity = Array.from(allAlphaKeys).map(normKey => {
      const sample_id = originalAlphaSampleIds.get(normKey) || normKey;
      return {
        sample_id,
        chao1: chaoMap.get(normKey) ?? 'N/A',
        shannon: shannonMap.get(normKey) ?? 'N/A',
        observed_features: observedMap.get(normKey) ?? 'N/A',
        ace: aceMap.get(normKey) ?? 'N/A',
        simpson_e: simpsonMap.get(normKey) ?? 'N/A'
      };
    });
    metagenome_alpha_diversity.sort((a, b) => a.sample_id.localeCompare(b.sample_id, undefined, { numeric: true, sensitivity: 'base' }));
    console.log(chalk.green(`    Successfully compiled alpha diversity for ${metagenome_alpha_diversity.length} samples from vector files.`));
  } else {
    console.log(chalk.gray(`    Alpha vector files not found, scanning for alpha_diversity.csv...`));
    const alphaStatsFile = await findDeliverableFile(inputDir, 'Data_deliverables/08_Alpha_diversity/alpha_diversity.csv') ||
      await findDeliverableFile(inputDir, '08_Alpha_diversity/alpha_diversity.csv');
    if (alphaStatsFile) {
      console.log(chalk.green(`      Found alpha_diversity.csv at: ${alphaStatsFile}`));
      const alphaRows = await readExcelRows(alphaStatsFile);
      metagenome_alpha_diversity = alphaRows.map(row => ({
        sample_id: pickColumn(row, ['Sample ID', 'SampleID', 'sample']) ?? 'Unknown',
        chao1: pickColumn(row, ['chao1']) ?? 'N/A',
        shannon: pickColumn(row, ['shannon_entropy', 'shannon']) ?? 'N/A',
        observed_features: pickColumn(row, ['observed_features', 'observed_features observed_features', 'observed']) ?? 'N/A',
        ace: pickColumn(row, ['ace', 'ACE']) ?? 'N/A',
        simpson_e: pickColumn(row, ['simpson_e', 'simpson']) ?? 'N/A'
      }));
      console.log(chalk.gray(`      Parsed ${metagenome_alpha_diversity.length} samples from CSV.`));
    } else {
      console.log(chalk.yellow(`      Alpha diversity CSV file not found, will use default/mock values.`));
    }
  }

  // 5. Beta Diversity Matrix
  console.log(chalk.gray(`  Scanning for beta diversity distance matrix...`));
  let betaMatrixFile = null;
  const dirsToSearch = [path.join(inputDir, 'Data_deliverables'), inputDir];
  for (const deliverablesDir of dirsToSearch) {
    if (await fs.pathExists(deliverablesDir)) {
      const dirs = await fs.readdir(deliverablesDir);
      const betaDir = dirs.find(d => /Beta_diversity/i.test(d));
      if (betaDir) {
        betaMatrixFile = await findDeliverableFile(inputDir, `Data_deliverables/${betaDir}/bray_curtis_distance_matrix/distance-matrix.tsv`) ||
          await findDeliverableFile(inputDir, `Data_deliverables/${betaDir}/bray_curtis_distance_matrix/distancematrix.tsv`) ||
          await findDeliverableFile(inputDir, `Data_deliverables/${betaDir}/bray_curtis_distance_matrix/distance-matrix.txt`);
      }
    }
  }
  let metagenome_beta_matrix = betaMatrixFile ? await getTableDataFromCsv(betaMatrixFile) : null;
  if (betaMatrixFile) {
    console.log(chalk.green(`    Found beta matrix file at: ${betaMatrixFile}`));
  } else {
    console.log(chalk.yellow(`    Beta matrix file not found.`));
  }

  // 6. Image Discovery
  console.log(chalk.gray(`  Scanning for static chart assets...`));

  // Helper to convert images to Base64 Data URI so they never break in HTML
  const fileToDataUri = async (filePath: string): Promise<string> => {
    if (!filePath) return '';
    if (filePath.startsWith('data:') || filePath.startsWith('http')) return filePath;
    try {
      if (await fs.pathExists(filePath)) {
        const ext = path.extname(filePath).toLowerCase().replace('.', '') || 'png';
        if (ext === 'pdf') return ''; // PDFs cannot be rendered inside <img>
        const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : (ext === 'svg' ? 'image/svg+xml' : `image/${ext}`);
        const buf = await fs.readFile(filePath);
        return `data:${mime};base64,${buf.toString('base64')}`;
      }
    } catch { /* ignore */ }
    return filePath;
  };

  const findPngInDir = async (dirName: string | RegExp, pattern: RegExp, extensions: string[] = ['png', 'jpg', 'jpeg', 'svg', 'webp']): Promise<string> => {
    let resolvedDirNames: string[] = [];
    
    if (typeof dirName === 'string') {
      resolvedDirNames.push(dirName);
    } else {
      const bases = [path.join(inputDir, 'Data_deliverables'), inputDir];
      for (const base of bases) {
        if (await fs.pathExists(base)) {
          const items = await fs.readdir(base);
          for (const item of items) {
            if (dirName.test(item)) {
              const stat = await fs.stat(path.join(base, item));
              if (stat.isDirectory()) {
                resolvedDirNames.push(item);
              }
            }
          }
        }
      }
    }

    for (const resolvedDir of resolvedDirNames) {
      const pathsToTry = [
        path.join(inputDir, 'Data_deliverables', resolvedDir),
        path.join(inputDir, resolvedDir)
      ];
      for (const dirPath of pathsToTry) {
        if (await fs.pathExists(dirPath)) {
          const files = await fs.readdir(dirPath);
          // Prioritize extensions sequentially
          for (const ext of extensions) {
            const extRegex = new RegExp(`\\.${ext}$`, 'i');
            const matched = files.find(f => pattern.test(f.toLowerCase()) && extRegex.test(f));
            if (matched) return path.join(dirPath, matched);
          }

          for (const file of files) {
            const subPath = path.join(dirPath, file);
            if ((await fs.stat(subPath)).isDirectory()) {
              const subFiles = await fs.readdir(subPath);
              for (const ext of extensions) {
                const extRegex = new RegExp(`\\.${ext}$`, 'i');
                const subMatched = subFiles.find(sf => pattern.test(sf.toLowerCase()) && extRegex.test(sf));
                if (subMatched) return path.join(subPath, subMatched);
              }
            }
          }
        }
      }
    }
    return '';
  };

  let phylumChart = await findPngInDir('05_Taxonomy_barplot', /phylum|taxa|taxonomy|bar/i);

  // Discovered heatmaps with interactive/CLI selection
  const heatmapCandidates = await discoverHeatmapCandidates(inputDir);
  const heatmapPref = (metadataOverride?.otuCutoff as string) || (metadataOverride?.heatmap as string) || (metadataOverride?.heatmapCutoff as string);
  const selectedHeatmap = await selectHeatmapCandidate(heatmapCandidates, heatmapPref);
  let heatmapPlot = selectedHeatmap ? selectedHeatmap.imagePath : '';
  const digitsPref = heatmapPref ? (heatmapPref.replace(/\D/g, '') || heatmapPref) : '';
  let heatmapCutoff = selectedHeatmap ? selectedHeatmap.cutoff : (digitsPref || '10000');
  if (!heatmapPlot) {
    heatmapPlot = await findPngInDir('06_Feature_heatmap', /heatmap|otu/i);
    if (!heatmapPlot && heatmapCandidates.length > 0) {
      heatmapPlot = heatmapCandidates[0].imagePath;
      if (!selectedHeatmap && !digitsPref) heatmapCutoff = heatmapCandidates[0].cutoff;
    }
  }
  const isAllHeatmap = !heatmapCutoff || heatmapCutoff === 'all' || heatmapCutoff === 'none' || heatmapCutoff === 'heatmap' || !/^\d+$/.test(heatmapCutoff);

  // Discover all alpha diversity plots
  interface AlphaPlotItem {
    id: string;
    metric: string;
    src: string;
    filename: string;
  }
  const metagenome_alpha_plots: AlphaPlotItem[] = [];

  const alphaDirNames: string[] = [];
  const candidateBases = [path.join(inputDir, 'Data_deliverables'), inputDir];
  for (const base of candidateBases) {
    if (await fs.pathExists(base)) {
      const entries = await fs.readdir(base);
      for (const entry of entries) {
        if (/alpha[-_]?diversity/i.test(entry)) {
          const full = path.join(base, entry);
          if ((await fs.stat(full)).isDirectory()) {
            alphaDirNames.push(full);
          }
        }
      }
    }
  }

  const metricConfigs = [
    { id: 'chao1', metric: 'Chao1', pattern: /chao1/i },
    { id: 'shannon', metric: 'Shannon Entropy', pattern: /shannon/i },
    { id: 'observed_features', metric: 'Observed Features', pattern: /observed/i },
    { id: 'ace', metric: 'ACE', pattern: /\bace\b|_ace\b/i },
    { id: 'simpson_e', metric: 'Simpson Evenness', pattern: /simpson/i }
  ];

  const seenMetrics = new Set<string>();

  for (const alphaDir of alphaDirNames) {
    if (await fs.pathExists(alphaDir)) {
      const files = await fs.readdir(alphaDir);

      for (const m of metricConfigs) {
        if (!seenMetrics.has(m.id)) {
          const matchedFile = files.find(f => 
            m.pattern.test(f) && /\.(png|jpe?g|svg|webp)$/i.test(f)
          );
          if (matchedFile) {
            const absPath = path.join(alphaDir, matchedFile);
            const dataUri = await fileToDataUri(absPath);
            metagenome_alpha_plots.push({
              id: m.id,
              metric: m.metric,
              src: dataUri || absPath,
              filename: matchedFile
            });
            seenMetrics.add(m.id);
          }
        }
      }

      for (const f of files) {
        if (/\.(png|jpe?g|svg|webp)$/i.test(f) && /alpha.*plot/i.test(f)) {
          const alreadyAdded = metagenome_alpha_plots.some(p => p.filename === f);
          if (!alreadyAdded) {
            const absPath = path.join(alphaDir, f);
            const cleanName = f.replace(/^alpha_diversity_plot_/i, '').replace(/\.[^.]+$/, '').replace(/_/g, ' ');
            const label = cleanName ? cleanName.charAt(0).toUpperCase() + cleanName.slice(1) : 'Alpha Diversity';
            metagenome_alpha_plots.push({
              id: cleanName.toLowerCase().replace(/\s+/g, '_') || 'custom',
              metric: label,
              src: absPath,
              filename: f
            });
          }
        }
      }
    }
  }

  let alphaPlot = metagenome_alpha_plots.length > 0 ? metagenome_alpha_plots[0].src : '';
  if (!alphaPlot) {
    const foundFallback = await findPngInDir(/Alpha_diversity/i, /alpha|diversity/i, ['png', 'jpg', 'jpeg', 'svg', 'webp']);
    if (foundFallback && !/\.pdf$/i.test(foundFallback)) {
      alphaPlot = foundFallback;
    }
  }

  let rarefactionPlot = await findPngInDir(/Rarefaction_curve/i, /rarefaction|curve/i, ['png', 'jpg', 'jpeg', 'svg', 'webp']);
  let pcoaPlot = await findPngInDir(/Beta_diversity/i, /pcoa|bray|emperor|beta_diversity/i, ['png', 'jpg', 'jpeg', 'svg', 'webp']);
  let kronaPlot = await findPngInDir(/Krona_graph/i, /krona|pie/i, ['png', 'jpg', 'jpeg', 'svg', 'webp']);

  const cutadaptForwardImg = await findDeliverableFile(inputDir, 'Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/demultiplex-summary-forward.png');
  const cutadaptReverseImg = await findDeliverableFile(inputDir, 'Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/demultiplex-summary-reverse.png');

  const joinedForwardImg = await findDeliverableFile(inputDir, 'Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/demultiplex-summary-forward.png');

  const denoisedFeatureImg = await findDeliverableFile(inputDir, 'Data_deliverables/03_Deblur_denoised_feature/feature-frequencies.png');
  const denoisedSampleImg = await findDeliverableFile(inputDir, 'Data_deliverables/03_Deblur_denoised_feature/sample-frequencies.png');

  const filteredFeatureImg = await findDeliverableFile(inputDir, 'Data_deliverables/04_Deblur_filter_contam/feature-frequencies.png');
  const filteredSampleImg = await findDeliverableFile(inputDir, 'Data_deliverables/04_Deblur_filter_contam/sample-frequencies.png');

  console.log(chalk.gray(`    Phylum chart: ${phylumChart ? phylumChart : 'Not found (will bypass base64)'}`));
  console.log(chalk.gray(`    Heatmap plot: ${heatmapPlot ? heatmapPlot : 'Not found (will bypass base64)'}`));
  console.log(chalk.gray(`    Alpha plot: ${alphaPlot ? alphaPlot : 'Not found (will bypass base64)'}`));
  console.log(chalk.gray(`    Rarefaction plot: ${rarefactionPlot ? rarefactionPlot : 'Not found (will bypass base64)'}`));
  console.log(chalk.gray(`    PCoA plot: ${pcoaPlot ? pcoaPlot : 'Not found (will bypass base64)'}`));
  console.log(chalk.gray(`    Krona plot: ${kronaPlot ? kronaPlot : 'Not found (will bypass base64)'}`));



  // Beta Diversity matrix is now allowed to be null if not found.

  phylumChart = phylumChart || '';
  heatmapPlot = heatmapPlot || '';
  alphaPlot = alphaPlot || '';
  rarefactionPlot = rarefactionPlot || '';
  pcoaPlot = pcoaPlot || '';
  kronaPlot = kronaPlot || '';

  // 7. Interactive HTML Discovery
  console.log(chalk.gray(`  Scanning for interactive HTML assets...`));
  const findHtmlRelative = async (relativePath: string | RegExp): Promise<string> => {
    if (typeof relativePath === 'string') {
      const resolvedPath = await findDeliverableFile(inputDir, relativePath);
      if (resolvedPath && await fs.pathExists(resolvedPath)) {
        const rel = path.relative(inputDir, resolvedPath);
        return rel.replace(/\\/g, '/');
      }
    } else {
      // It's a regex
      const dirsToSearch = [path.join(inputDir, 'Data_deliverables'), inputDir];
      for (const deliverablesDir of dirsToSearch) {
        if (await fs.pathExists(deliverablesDir)) {
          const dirs = await fs.readdir(deliverablesDir);
          for (const d of dirs) {
            if (relativePath.test(d)) {
              const searchIndex = async (dirPath: string): Promise<string> => {
                const files = await fs.readdir(dirPath);
                for (const file of files) {
                  const fullPath = path.join(dirPath, file);
                  if ((await fs.stat(fullPath)).isDirectory()) {
                    const res = await searchIndex(fullPath);
                    if (res) return res;
                  } else if (file === 'index.html') {
                    return fullPath;
                  }
                }
                return '';
              };
              const foundPath = await searchIndex(path.join(deliverablesDir, d));
              if (foundPath) {
                return path.relative(inputDir, foundPath).replace(/\\/g, '/');
              }
            }
          }
        }
      }
    }
    return '';
  };

  const cutadaptHtml = await findHtmlRelative('Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/index.html');
  const joinedHtml = await findHtmlRelative('Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/index.html');
  const denoisedHtml = await findHtmlRelative('Data_deliverables/03_Deblur_denoised_feature/index.html');
  const filteredHtml = await findHtmlRelative('Data_deliverables/04_Deblur_filter_contam/index.html');

  const phylumHtml = await findHtmlRelative('Data_deliverables/05_Taxonomy_barplot/index.html');
  const rarefactionHtml = await findHtmlRelative('Data_deliverables/09_Rarefaction_curve/index.html');
  let pcoaHtml = await findHtmlRelative(/Beta_diversity/i);
  const kronaHtml = await findHtmlRelative(/Krona_graph/i);

  let heatmapHtml = (selectedHeatmap?.htmlPath ? await findHtmlRelative(path.relative(inputDir, selectedHeatmap.htmlPath)) : '') ||
                    (selectedHeatmap?.folderName ? await findHtmlRelative(`Data_deliverables/06_Feature_heatmap/${selectedHeatmap.folderName}/index.html`) : '') ||
                    (selectedHeatmap?.folderName ? await findHtmlRelative(`06_Feature_heatmap/${selectedHeatmap.folderName}/index.html`) : '') ||
                    await findHtmlRelative(`Data_deliverables/06_Feature_heatmap/${heatmapCutoff}/index.html`) ||
                    await findHtmlRelative(`06_Feature_heatmap/${heatmapCutoff}/index.html`) ||
                    await findHtmlRelative('Data_deliverables/06_Feature_heatmap/heatmap/index.html') ||
                    await findHtmlRelative('06_Feature_heatmap/heatmap/index.html') ||
                    await findHtmlRelative('Data_deliverables/06_Feature_heatmap/10000/index.html') ||
                    await findHtmlRelative('06_Feature_heatmap/10000/index.html') ||
                    await findHtmlRelative('Data_deliverables/06_Feature_heatmap/3000/index.html') ||
                    await findHtmlRelative('06_Feature_heatmap/3000/index.html');
  if (!heatmapHtml) {
    const hmDir = path.join(inputDir, 'Data_deliverables/06_Feature_heatmap');
    const hmDirFallback = path.join(inputDir, '06_Feature_heatmap');
    for (const dirToTry of [hmDir, hmDirFallback]) {
      if (await fs.pathExists(dirToTry)) {
        const subdirs = await fs.readdir(dirToTry);
        const sortedSubdirs = subdirs.sort((a, b) => {
          const a10000 = a.includes('10000') ? -2 : (a.includes('3000') ? -1 : 1);
          const b10000 = b.includes('10000') ? -2 : (b.includes('3000') ? -1 : 1);
          return a10000 - b10000;
        });
        for (const sd of sortedSubdirs) {
          const subPath = path.join(dirToTry, sd);
          if ((await fs.stat(subPath)).isDirectory() && await fs.pathExists(path.join(subPath, 'index.html'))) {
            heatmapHtml = path.relative(inputDir, path.join(subPath, 'index.html')).replace(/\\/g, '/');
            break;
          }
        }
      }
      if (heatmapHtml) break;
    }
  }

  if (rarefactionHtml) {
    const absPath = path.resolve(inputDir, rarefactionHtml);
    if (await fs.pathExists(absPath)) {
      try {
        let content = await fs.readFile(absPath, 'utf-8');
        if (!content.includes('id="custom-rarefaction-style-injected"')) {
          const styleTag = `
<style id="custom-rarefaction-style-injected">
  html, body {
    height: auto !important;
    overflow: visible !important;
  }
  body {
    zoom: 0.75 !important;
    padding: 10px !important;
    margin: 0 !important;
    background: transparent !important;
  }
  .container-fluid {
    padding: 0 !important;
  }
  .viz.row {
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    width: 1440px !important;
    align-items: flex-start !important;
  }
  .col-lg-9 {
    width: 1120px !important;
    flex: 0 0 1120px !important;
    max-width: 1120px !important;
  }
  .col-lg-2 {
    width: 300px !important;
    flex: 0 0 300px !important;
    max-width: 300px !important;
    margin-left: 20px !important;
  }
</style>`;
          content = content.replace('</head>', `${styleTag}\n</head>`);
          await fs.writeFile(absPath, content, 'utf-8');
          console.log(chalk.green(`    Successfully injected side-by-side styles into Rarefaction HTML: ${absPath}`));
        }
      } catch (err) {
        console.error(chalk.red(`    Error modifying Rarefaction HTML: ${err}`));
      }
    }
  }

  console.log(chalk.gray(`    Phylum barplot HTML: ${phylumHtml ? phylumHtml : 'Not found (will use iframe fallback)'}`));
  console.log(chalk.gray(`    Rarefaction HTML: ${rarefactionHtml ? rarefactionHtml : 'Not found (will use iframe fallback)'}`));
  console.log(chalk.gray(`    PCoA Emperor HTML: ${pcoaHtml ? pcoaHtml : 'Not found (will use iframe fallback)'}`));
  console.log(chalk.gray(`    Krona HTML: ${kronaHtml ? kronaHtml : 'Not found (will use iframe fallback)'}`));

  console.log(chalk.cyan('📊 [16S Metagenome Parser] Data extraction complete.\n'));

  return {
    metagenome_raw_stats,
    metagenome_feature_summary,
    metagenome_taxonomy_distribution,
    metagenome_relative_abundance,
    metagenome_alpha_diversity,
    metagenome_beta_matrix,
    metagenome_phylum_chart_src: phylumChart,
    metagenome_heatmap_src: heatmapPlot,
    metagenome_heatmap_cutoff: heatmapCutoff,
    metagenome_heatmap_folder: selectedHeatmap ? selectedHeatmap.folderName : (isAllHeatmap ? 'heatmap' : `heatmap_OTU${heatmapCutoff}`),
    metagenome_heatmap_label: isAllHeatmap ? 'without sequence cutoff' : `minimum ${heatmapCutoff} sequence`,
    metagenome_heatmap_html_src: heatmapHtml,
    metagenome_alpha_plot_src: alphaPlot,
    metagenome_alpha_plots,
    metagenome_rarefaction_src: rarefactionPlot,
    metagenome_pcoa_src: pcoaPlot,
    metagenome_krona_src: kronaPlot,
    metagenome_phylum_html_src: phylumHtml,
    metagenome_rarefaction_html_src: rarefactionHtml,
    metagenome_pcoa_html_src: pcoaHtml,
    metagenome_krona_html_src: kronaHtml,
    metagenome_cutadapt_forward_src: cutadaptForwardImg,
    metagenome_cutadapt_reverse_src: cutadaptReverseImg,
    metagenome_cutadapt_html_src: cutadaptHtml,
    metagenome_joined_forward_src: joinedForwardImg,
    metagenome_joined_html_src: joinedHtml,
    metagenome_denoised_feature_src: denoisedFeatureImg,
    metagenome_denoised_sample_src: denoisedSampleImg,
    metagenome_denoised_html_src: denoisedHtml,
    metagenome_filtered_feature_src: filteredFeatureImg,
    metagenome_filtered_sample_src: filteredSampleImg,
    metagenome_filtered_html_src: filteredHtml
  };
}

function scrapeTapeStationCardsFromHtml(html: string): Array<{sample_id: string; src: string}> {
  // Extract tapestation cards - accepts BOTH base64 data URIs AND file paths
  const results: Array<{sample_id: string; src: string}> = [];
  let searchPos = 0;
  while (true) {
    const cardStart = html.indexOf('<div class="tapestation-card">', searchPos);
    if (cardStart === -1) break;
    // Find the OUTER closing </div> - the card div contains nested elements
    // so we need to find the closing div that matches the card open
    let depth = 0;
    let closePos = -1;
    for (let i = cardStart; i < html.length - 5; i++) {
      if (html.substring(i, i + 4) === '<div') depth++;
      else if (html.substring(i, i + 6) === '</div>') {
        depth--;
        if (depth === 0) { closePos = i; break; }
      }
    }
    if (closePos === -1) break;
    const cardHtml = html.substring(cardStart, closePos + 6);
    // Match any src - base64 or file path
    const imgMatch = cardHtml.match(/src="([^"]+)"/i);
    const spanMatch = cardHtml.match(/<span[^>]*>([^<]+)<\/span>/i);
    if (imgMatch && imgMatch[1]) {
      let sample_id = spanMatch ? spanMatch[1].trim() : '';
      if (sample_id.includes(':')) sample_id = sample_id.split(':').pop()!.trim();
      results.push({ sample_id, src: imgMatch[1] });
    }
    searchPos = closePos + 6;
  }
  return results;
}

export function extractVisibleConclusionsFromHtml(html: string): string[] {
  const match = html.match(/<div[^>]*id="(?:section-[56]|conclusions|wetlab-inference)"[^>]*>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i) ||
                html.match(/<h[23][^>]*>(?:[\s\S]*?)(?:Conclusions?|Wet\s*lab\s*Inferences?|Inferences?|Deliverable\s*Remarks)[^<]*<\/h[23]>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i);
  if (match) {
    const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
    let liMatch;
    const items: string[] = [];
    while ((liMatch = liRegex.exec(match[1])) !== null) {
      const cleaned = liMatch[1].replace(/<[^>]*>/g, '').trim();
      if (cleaned) items.push(cleaned);
    }
    if (items.length > 0) return items;
  }
  return [];
}

function scrapeWetLabDataFromHtml(html: string): Record<string, any> {
  let data: Record<string, any> = {};

  // 1. Try to extract the embedded JSON state first (100% fidelity)
  const jsonMatch = html.match(/<script id="wet-lab-data-json" type="application\/json">([\s\S]*?)<\/script>/i);
  if (jsonMatch && jsonMatch[1]) {
    try {
      const parsed = JSON.parse(jsonMatch[1].trim());
      if (Object.keys(parsed).length > 0) {
        data = parsed;
        // Override tapestation images with what's actually in the HTML cards
        const htmlCards = scrapeTapeStationCardsFromHtml(html);
        if (htmlCards.length > 0) {
          data.tapestation_images = htmlCards;
        }
      }
    } catch (e) {
      console.warn("Found wet-lab-data-json but failed to parse:", e);
    }
  }

  // 2. Always extract visible conclusions from the HTML DOM.
  // The visible DOM represents what the user actually sees and edited in the document (which might be newer than the embedded script tag).
  const visibleConclusions = extractVisibleConclusionsFromHtml(html);
  if (visibleConclusions.length > 0) {
    data.conclusions = visibleConclusions;
  }

  // 3. Extract data throughput from specifications table if present
  const specMatch = html.match(/<td>\s*Data\s*throughput\s*<\/td>\s*<td>\s*([^<]+)\s*<\/td>/i);
  if (specMatch && specMatch[1].trim()) {
    data.data_throughput = specMatch[1].trim();
  }

  // Sync throughput into conclusions if they mention a different M reads
  if (data.data_throughput && data.conclusions && Array.isArray(data.conclusions)) {
    data.conclusions = data.conclusions.map((c: string) => {
      if (typeof c === 'string' && /to\s+generate\s+~?0\.1\s*M\s*reads\s*\/?sample/i.test(c)) {
        return c.replace(/to\s+generate\s+~?0\.1\s*M\s*reads\s*\/?sample/i, `to generate ${data.data_throughput}`);
      }
      return c;
    });
  }

  if (Object.keys(data).length > 0 && (data.project_id || data.client_name || (data.tapestation_images && data.tapestation_images.length > 0))) {
    return data;
  }

  // 2. Fallback to legacy regex scraping for older reports without the embedded JSON

  // Extract Project ID
  const projectIdMatch = html.match(/Project ID:\s*([^\s<]+)/i) || html.match(/Project\s*([A-Za-z0-9_-]+)/i);
  if (projectIdMatch) {
    data.project_id = projectIdMatch[1].trim();
  }

  // 2. Extract Client Name (Submitted to)
  const clientNameMatch = html.match(/Submitted to:<\/p>\s*<div[^>]*>([\s\S]*?)<\/div>/i) || 
                          html.match(/<div class="submitted-to"[^>]*>[\s\S]*?<div[^>]*>([\s\S]*?)<\/div>/i);
  if (clientNameMatch) {
    const cleaned = clientNameMatch[1].replace(/<[^>]*>/g, '').trim();
    data.client_name = cleaned;
    data.submitted_to = cleaned;
  }

  // 3. Extract Client Org
  const clientOrgMatch = html.match(/Submitted to:<\/p>\s*<div[^>]*>[\s\S]*?<\/div>\s*<div[^>]*>([\s\S]*?)<\/div>/i) ||
                         html.match(/<div style="font-size: 14px; color: var\(--text-main\); font-weight: 500; text-align: center;">([\s\S]*?)<\/div>/i);
  if (clientOrgMatch) {
    const rawOrg = clientOrgMatch[1].replace(/<[^>]*>/g, '').trim();
    data.client_org = (!rawOrg || /soil|rhizosphere|susceptible|variety/i.test(rawOrg) || rawOrg === 'Unknown') ? 'INDIA' : rawOrg;
  }

  // 4. Extract Service Type
  const serviceTypeMatch = html.match(/cover-subtitle">([\s\S]*?)<\/div>/i) || html.match(/Interim Report of<\/div>\s*<div[^>]*>([\s\S]*?)<\/div>/i);
  if (serviceTypeMatch) {
    data.service_type = serviceTypeMatch[1].replace(/<[^>]*>/g, '').trim();
    data.application = serviceTypeMatch[1].replace(/<[^>]*>/g, '').trim();
  }

  // 5. Extract Platform
  const platformMatch = html.match(/On\s+(.*?)\s+Platforms/i);
  if (platformMatch) {
    data.platform = platformMatch[1].replace(/<[^>]*>/g, '').trim();
  }

  // 6. Generic HTML Table parser helper
  function parseTable(tableHtml: string) {
    const headers: string[] = [];
    const rows: string[][] = [];

    // Parse headers
    const thRegex = /<th[^>]*>([\s\S]*?)<\/th>/gi;
    let match;
    while ((match = thRegex.exec(tableHtml)) !== null) {
      headers.push(match[1].replace(/<[^>]*>/g, '').trim());
    }

    // Parse rows
    const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let trMatch;
    while ((trMatch = trRegex.exec(tableHtml)) !== null) {
      const rowHtml = trMatch[1];
      if (rowHtml.includes('<th') || rowHtml.includes('</th')) continue;

      const rowCells: string[] = [];
      const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
      let tdMatch;
      while ((tdMatch = tdRegex.exec(rowHtml)) !== null) {
        rowCells.push(tdMatch[1].replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim());
      }
      if (rowCells.length > 0) {
        rows.push(rowCells);
      }
    }
    return { headers, rows };
  }

  // 7. Find Qubit Table & Lane Mapping Table
  const tablesRegex = /<table[^>]*>([\s\S]*?)<\/table>/gi;
  let tableMatch;
  while ((tableMatch = tablesRegex.exec(html)) !== null) {
    const tableHtml = tableMatch[0];
    const parsed = parseTable(tableHtml);
    
    const headersStr = parsed.headers.map(h => h.toLowerCase()).join(' ');
    if (headersStr.includes('lane') || headersStr.includes('sample name')) {
      data.lane_mapping = parsed;
    } else if (headersStr.includes('conc') || headersStr.includes('quantification') || headersStr.includes('yield')) {
      data.qubit_data = parsed;
      
      let sampleIdCol = 0;
      if (parsed.headers[0] && (parsed.headers[0].toLowerCase().includes('s.n') || parsed.headers[0].toLowerCase() === 'sn')) {
        sampleIdCol = 1;
      }
      const samples: string[] = [];
      parsed.rows.forEach(r => {
        if (r[sampleIdCol]) samples.push(r[sampleIdCol]);
      });
      data.samples = samples;
      data.no_of_samples = String(samples.length);
      data.sample_count = samples.length;
    }
  }

  // Specifically look at Table 1.1 specifications table if present
  const rowsRegex = /<tr>\s*<td>([^<]+)<\/td>\s*<td>([^<]+)<\/td>\s*<\/tr>/gi;
  let rowMatch;
  while ((rowMatch = rowsRegex.exec(html)) !== null) {
    const key = rowMatch[1].trim().toLowerCase();
    const val = rowMatch[2].trim();
    if (key.includes('service type')) data.service_type = val;
    else if (key.includes('platform')) data.platform = val;
    else if (key.includes('read length')) data.read_length = val;
    else if (key.includes('data throughput')) data.data_throughput = val;
    else if (key.includes('type of sample')) data.sample_type = val;
    else if (key.includes('shipping condition')) data.shipping_condition = val;
    else if (key.includes('no. of libraries prepared')) data.no_of_libraries_prepared = val;
  }

  // 8. Extract Methods/Narratives from Section 2
  const sectionMatch = html.match(/<h3>2\.1\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (sectionMatch) {
    data.rna_isolation_qc_header = sectionMatch[1].replace(/<[^>]*>/g, '').trim();
    data.rna_isolation_qc = sectionMatch[2].replace(/<[^>]*>/g, '').trim();
  }
  const section2Match = html.match(/<h3>2\.2\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (section2Match) {
    data.library_preparation_header = section2Match[1].replace(/<[^>]*>/g, '').trim();
    data.library_preparation = section2Match[2].replace(/<[^>]*>/g, '').trim();
  }
  const section3Match = html.match(/<h3>2\.3\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (section3Match) {
    data.library_qc_header = section3Match[1].replace(/<[^>]*>/g, '').trim();
    data.library_qc = section3Match[2].replace(/<[^>]*>/g, '').trim();
  }
  const section4Match = html.match(/<h3>2\.4\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (section4Match) {
    data.cluster_generation_header = section4Match[1].replace(/<[^>]*>/g, '').trim();
    data.cluster_generation = section4Match[2].replace(/<[^>]*>/g, '').trim();
  }

  // 9. Extract Gel Images
  const gelMatch1 = html.match(/<img[^>]*src="([^"]+)"[^>]*alt="(?:QC Agarose Gel|Agarose Gel Electrophoresis)"/i) ||
                    html.match(/alt="(?:QC Agarose Gel|Agarose Gel Electrophoresis)"[^>]*src="([^"]+)"/i);
  if (gelMatch1) {
    data.gel_image_src = gelMatch1[1];
  }
  const gelMatch2 = html.match(/<img[^>]*src="([^"]+)"[^>]*alt="(?:QC Agarose Gel 2|Agarose Gel Electrophoresis 2)"/i) ||
                    html.match(/alt="(?:QC Agarose Gel 2|Agarose Gel Electrophoresis 2)"[^>]*src="([^"]+)"/i);
  if (gelMatch2) {
    data.gel_image_src2 = gelMatch2[1];
  }
  if (!data.gel_image_src) {
    const genericGelMatch = html.match(/<img[^>]*src="([^"]+)"[^>]*alt="[^"]*(?:gel|agarose)[^"]*"/i) ||
                             html.match(/alt="[^"]*(?:gel|agarose)[^"]*"[^>]*src="([^"]+)"/i);
    if (genericGelMatch) {
      data.gel_image_src = genericGelMatch[1];
    }
  }

  // 10. Extract TapeStation Images
  const tapestation_images = scrapeTapeStationCardsFromHtml(html);
  if (tapestation_images.length > 0) {
    data.tapestation_images = tapestation_images;
  }

  // 11. Extract Conclusions
  const savedConclusions = extractVisibleConclusionsFromHtml(html);
  if (visibleConclusions.length > 0) {
    data.conclusions = visibleConclusions;
  } else {
    const conclusionsListMatch = html.match(/<h2>[56]\.\s*Conclusions<\/h2>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i) ||
                                 html.match(/<h2>[56]\.\s*Deliverable Remarks<\/h2>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i);
    if (conclusionsListMatch) {
      const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
      let liMatch;
      const conclusions: string[] = [];
      while ((liMatch = liRegex.exec(conclusionsListMatch[1])) !== null) {
        conclusions.push(liMatch[1].replace(/<[^>]*>/g, '').trim());
      }
      if (conclusions.length > 0) {
        data.conclusions = conclusions;
      }
    }
  }

  return data;
}

export async function parseProjectData(
  inputDir: string,
  metadataOverride?: Record<string, unknown>,
  templateName?: string
): Promise<ProjectData> {
  console.log(chalk.gray('Parsing project structure...'));
  const config = await loadConfig();

  // Load wet lab data if available
  let wetLabPath = path.join(inputDir, 'wet_lab_data.json');
  let wetLabData: Record<string, any> = {};
  let loadedFromJson = false;

  const dirFiles = await fs.readdir(inputDir).catch(() => []);
  const wetLabJsonFiles = dirFiles.filter((f: string) => f.endsWith('.json') && f.toLowerCase().includes('wet_lab_data'));
  
  // Prefer project-specific JSON (e.g. 260297_wet_lab_data.json) if it exists, or wet_lab_data.json
  let chosenJsonFile = wetLabJsonFiles.find((f: string) => /^\d+.*wet_lab_data/i.test(f)) ||
                       wetLabJsonFiles.find((f: string) => f.toLowerCase() === 'wet_lab_data.json') ||
                       (wetLabJsonFiles.length > 0 ? wetLabJsonFiles[0] : null);

  const jsonToLoad = chosenJsonFile ? path.join(inputDir, chosenJsonFile) : wetLabPath;
  if (await fs.pathExists(jsonToLoad)) {
    try {
      wetLabData = JSON.parse(await fs.readFile(jsonToLoad, 'utf-8'));
      console.log(chalk.green(`Loaded wet lab data from: ${chosenJsonFile || 'wet_lab_data.json'}`));
      loadedFromJson = true;
    } catch {
      console.warn(chalk.yellow(`Warning: Could not parse ${jsonToLoad}`));
    }
  }

  // If wet_lab_data.json was loaded but a project-specific JSON also exists, check if conclusions/throughput differ
  if (chosenJsonFile && chosenJsonFile.toLowerCase() === 'wet_lab_data.json') {
    const projJson = wetLabJsonFiles.find((f: string) => /^\d+.*wet_lab_data/i.test(f));
    if (projJson) {
      try {
        const projData = JSON.parse(await fs.readFile(path.join(inputDir, projJson), 'utf-8'));
        if (projData.conclusions && Array.isArray(projData.conclusions) && projData.conclusions.length > 0) {
          const curC = JSON.stringify(wetLabData.conclusions || '');
          const projC = JSON.stringify(projData.conclusions);
          if (curC.includes('0.1 M') && !projC.includes('0.1 M')) {
            wetLabData.conclusions = projData.conclusions;
          }
        }
        if (projData.data_throughput && (!wetLabData.data_throughput || wetLabData.data_throughput.includes('0.1 M') || wetLabData.data_throughput === '~1,00,000 reads/sample')) {
          wetLabData.data_throughput = projData.data_throughput;
        }
      } catch {}
    }
  }

  // Normalize date field aliases from wet_lab_data.json if present
  if (!wetLabData.report_date) {
    wetLabData.report_date = wetLabData.date || wetLabData.reportDate || wetLabData.project_date || wetLabData.Date;
  }

  // Recover and merge missing or updated fields from HTML reports in the directory
  let foundInterimHtml = false;
  try {
    const htmlFiles = dirFiles.filter((f: string) => f.endsWith('.html') && !f.toLowerCase().includes('multiqc'));
    for (const file of htmlFiles) {
      const filePath = path.join(inputDir, file);
      const stat = await fs.stat(filePath);
      if (stat.size > 20 * 1024 * 1024) continue;
      
      const htmlContent = await fs.readFile(filePath, 'utf-8');
      const isInterimCandidate = /interim/i.test(file) ||
                                 /interim\s+report/i.test(htmlContent) ||
                                 /cover-subtitle["'][^>]*>.*interim/i.test(htmlContent) ||
                                 (/results/i.test(htmlContent) && (/agarose\s+gel/i.test(htmlContent) || /qubit/i.test(htmlContent)));

      if (!isInterimCandidate) continue;

      const recoveredData = scrapeWetLabDataFromHtml(htmlContent);
      
      if (recoveredData && typeof recoveredData === 'object' && Object.keys(recoveredData).length > 0) {
        foundInterimHtml = true;
        let mergedAny = false;
        
        // Recover images/mapping if missing
        const imageKeys = ['gel_image_src', 'gel_image_src2', 'tapestation_images', 'lane_mapping'];
        for (const key of imageKeys) {
          if (recoveredData[key] !== undefined && recoveredData[key] !== null) {
            if (wetLabData[key] === undefined || wetLabData[key] === null || 
                (Array.isArray(wetLabData[key]) && wetLabData[key].length === 0)) {
              wetLabData[key] = recoveredData[key];
              mergedAny = true;
            }
          }
        }
        
        // Recover/sync conclusions:
        // If recoveredData has conclusions, check if wetLabData lacks them OR has stale ~0.1 M while HTML has ~0.5 M (or different)
        if (recoveredData.conclusions && Array.isArray(recoveredData.conclusions) && recoveredData.conclusions.length > 0) {
          const curStr = JSON.stringify(wetLabData.conclusions || '');
          const recStr = JSON.stringify(recoveredData.conclusions);
          const curHas01M = curStr.includes('0.1 M') || curStr.includes('1,00,000');
          const recHasNewM = !recStr.includes('0.1 M') || recStr.includes('0.5 M');
          
          if (!wetLabData.conclusions || wetLabData.conclusions.length === 0 || (curHas01M && recHasNewM) || !loadedFromJson) {
            wetLabData.conclusions = recoveredData.conclusions;
            mergedAny = true;
            console.log(chalk.green(`Updated conclusions from HTML report: ${file}`));
          }
        }
        
        // Recover/sync throughput
        if (recoveredData.data_throughput && (!wetLabData.data_throughput || wetLabData.data_throughput.includes('0.1 M') || wetLabData.data_throughput === '~1,00,000 reads/sample')) {
          wetLabData.data_throughput = recoveredData.data_throughput;
          mergedAny = true;
        }

        // Narrative methods fields: ALWAYS merge/update from HTML report if available
        const narrativeKeys = [
          'library_preparation', 'library_preparation_header',
          'library_qc', 'library_qc_header',
          'cluster_generation', 'cluster_generation_header',
          'rna_isolation_qc', 'rna_isolation_qc_header',
          'conclusions_header'
        ];
        for (const key of narrativeKeys) {
          if (recoveredData[key] && typeof recoveredData[key] === 'string' && recoveredData[key].trim()) {
            if (!wetLabData[key] || !loadedFromJson) {
              wetLabData[key] = recoveredData[key];
              mergedAny = true;
            }
          }
        }

        // Recover missing metadata if not set
        for (const key of Object.keys(recoveredData)) {
          if (wetLabData[key] === undefined || wetLabData[key] === null || wetLabData[key] === '') {
            wetLabData[key] = recoveredData[key];
            mergedAny = true;
          }
        }

        if (mergedAny) {
          await fs.writeJson(wetLabPath, wetLabData, { spaces: 2 }).catch(() => {});
        }
        break;
      }
    }
  } catch (e) {
    // Ignore recovery errors
  }


  const isInterim = templateName === 'report_interim';
  const has16SDeliverables = (await fs.pathExists(path.join(inputDir, '05_Taxonomy_barplot'))) ||
    (await fs.pathExists(path.join(inputDir, 'Data_deliverables', '05_Taxonomy_barplot')));
  const is16S = templateName === 'report_16s' || templateName === 'multiqc_16s' || has16SDeliverables;
  const metagenomeData = is16S ? await parseMetagenomeData(inputDir, metadataOverride) : {};

  // Determine whether this report includes interim wet lab data
  // For 16S: only if an interim HTML report is present in the folder (or explicit override has_interim is true)
  const has_interim = is16S
    ? (metadataOverride?.has_interim !== undefined ? Boolean(metadataOverride.has_interim) : foundInterimHtml)
    : (metadataOverride?.has_interim !== undefined ? Boolean(metadataOverride.has_interim) : (foundInterimHtml || loadedFromJson));

  const static_content = await loadStaticContent();
  const static_snippets = (static_content?.snippets as Record<string, unknown>) || {};

  const dgeMethodInput = String(metadataOverride?.dgeMethod || 'DESeq2');
  const isEdgeR = dgeMethodInput.toLowerCase().includes('edger');
  const dgeMethod = isEdgeR ? 'edgeR' : 'DESeq2';

  // Customize static_snippets based on dgeMethod
  if (isEdgeR) {
    // 1. Software table
    if (static_snippets.workflow && (static_snippets.workflow as any).software_table && (static_snippets.workflow as any).software_table.rows) {
      const rows = (static_snippets.workflow as any).software_table.rows as any[][];
      const idx = rows.findIndex(r => r[0] && r[0].toLowerCase().includes('deseq'));
      if (idx !== -1) {
        rows[idx] = ["edgeR", "3.6.2", "Differential expression analysis and its visualization"];
      } else {
        const edgerIdx = rows.findIndex(r => r[0] && r[0].toLowerCase().includes('edger'));
        if (edgerIdx === -1) {
          rows.push(["edgeR", "3.6.2", "Differential expression analysis and its visualization"]);
        }
      }
    }
    // 2. Bioinformatics workflow narrative
    if (static_snippets.bioinformatics && typeof (static_snippets.bioinformatics as any).workflow_narrative === 'string') {
      (static_snippets.bioinformatics as any).workflow_narrative = (static_snippets.bioinformatics as any).workflow_narrative
        .replace(/DESeq2/gi, 'edgeR')
        .replace(/DESeq/gi, 'edgeR');
    }
    // 3. DGE intro
    if (static_snippets.dge) {
      const dge = static_snippets.dge as any;
      if (typeof dge.deseq2_intro === 'string') {
        dge.deseq2_intro = dge.deseq2_intro
          .replace(/DESeq2/gi, 'edgeR')
          .replace(/DESeq/gi, 'edgeR');
      }
      dge.deseq2_columns_table = {
        headers: ["Column Name", "Description"],
        rows: [
          ["logFC", "log2 fold change (base 2) of the fold change (Test/Control)"],
          ["logCPM", "Log average counts per million"],
          ["PValue", "p-value for the statistical significance of this change"],
          ["FDR", "False Discovery Rate (adjusted p-value)"]
        ]
      };
    }
  } else {
    // DESeq2
    // 1. Software table
    if (static_snippets.workflow && (static_snippets.workflow as any).software_table && (static_snippets.workflow as any).software_table.rows) {
      const rows = (static_snippets.workflow as any).software_table.rows as any[][];
      const idx = rows.findIndex(r => r[0] && r[0].toLowerCase().includes('edger'));
      if (idx !== -1) {
        rows[idx] = ["DESeq2", "1.34.0", "Differential expression analysis and its visualization"];
      } else {
        const deseqIdx = rows.findIndex(r => r[0] && r[0].toLowerCase().includes('deseq'));
        if (deseqIdx === -1) {
          rows.push(["DESeq2", "1.34.0", "Differential expression analysis and its visualization"]);
        }
      }
    }
    // 2. Bioinformatics workflow narrative
    if (static_snippets.bioinformatics && typeof (static_snippets.bioinformatics as any).workflow_narrative === 'string') {
      (static_snippets.bioinformatics as any).workflow_narrative = (static_snippets.bioinformatics as any).workflow_narrative
        .replace(/edgeR/gi, 'DESeq2');
    }
    // 3. DGE intro
    if (static_snippets.dge) {
      const dge = static_snippets.dge as any;
      if (typeof dge.deseq2_intro === 'string') {
        dge.deseq2_intro = dge.deseq2_intro
          .replace(/edgeR/gi, 'DESeq2');
      }
      dge.deseq2_columns_table = {
        headers: ["Column Name", "Description"],
        rows: [
          ["baseMean", "Mean of normalized counts for all samples"],
          ["log2FoldChange", "log2 fold change (base 2) of the fold change (Test/Control)"],
          ["lfcSE", "Standard error estimate for the log2 fold change"],
          ["stat", "Wald statistic"],
          ["pvalue", "Wald test p-value"],
          ["padj", "BH adjusted p-value (FDR)"]
        ]
      };
    }
  }

  // Dynamically update novel isoforms count and snippet if novel.isoforms GTF exists
  const novelInfo = await parseNovelIsoformsInfo(inputDir);
  let novel_isoforms_count: number | undefined;
  if (novelInfo && novelInfo.count > 0) {
    novel_isoforms_count = novelInfo.count;
    const formattedCount = `<strong>${novelInfo.count.toLocaleString()}</strong>`;
    const fileName = novelInfo.fileName || 'novel.isoforms.gtf';

    if (!static_snippets.assembly) {
      (static_snippets as any).assembly = {};
    }
    const assemblySnippet = static_snippets.assembly as any;

    if (typeof assemblySnippet.gffcompare_methodology === 'string' && assemblySnippet.gffcompare_methodology.trim().length > 0) {
      if (!assemblySnippet.gffcompare_methodology.includes('<strong>')) {
        assemblySnippet.gffcompare_methodology = assemblySnippet.gffcompare_methodology
          .replace(/["'“]class code["'”]/g, '<strong>&ldquo;class code&rdquo;</strong>');
      }
    }

    if (typeof assemblySnippet.novel_isoforms === 'string' && assemblySnippet.novel_isoforms.trim().length > 0) {
      assemblySnippet.novel_isoforms = assemblySnippet.novel_isoforms
        .replace(/A total of (?:<strong>)?[\d,]+(?:<\/strong>)? novel isoforms/i, `A total of ${formattedCount} novel isoforms`)
        .replace(/in a file named [^\s]+ in the folder/i, `in a file named ${fileName} in the folder`);
      
      // Bold anything in quotes and reference files/directories
      assemblySnippet.novel_isoforms = assemblySnippet.novel_isoforms
        .replace(/"class code"/g, '<strong>"class code"</strong>')
        .replace(/“class code”/g, '<strong>“class code”</strong>')
        .replace(/"j"/g, '<strong>"j"</strong>')
        .replace(/“j”/g, '<strong>“j”</strong>')
        .replace(/"03_transcript_assembly_gtf"/g, '<strong>"03_transcript_assembly_gtf"</strong>')
        .replace(/“03_transcript_assembly_gtf”/g, '<strong>“03_transcript_assembly_gtf”</strong>')
        .replace(/ReadMe\.txt/g, '<strong>ReadMe.txt</strong>')
        .replace(/novel\.isoforms\.gtf/g, '<strong>novel.isoforms.gtf</strong>');
    } else {
      assemblySnippet.novel_isoforms = `To identify novel isoform transcripts not present in the reference GTF file, gffcompare utility was ran taking the reference GTF and the string-tie merged GTF file. This produces an output file, which adds to each transcript a <strong>"class code"</strong> and the name of the transcript from the reference annotation file to check how the predicted transcripts relate to an annotation file. Class code <strong>"j"</strong> means that predicted transcript is a potential novel isoform that shares at least one splice junction with a reference transcript. A total of ${formattedCount} novel isoforms with the class code <strong>"j"</strong> were extracted and are provided with the deliverables in a file named <strong>${fileName}</strong> in the folder <strong>"03_transcript_assembly_gtf"</strong>. A brief description of the column names in the GTF file is provided in the same folder in the file named <strong>ReadMe.txt</strong>.`;
    }
  }

  // Load wet lab notes — prefer .docx from project folder, then interim_app/, then root
  const notesDocxPath = getWetLabNotesDocx(inputDir);
  const wetLabNotes = await parseWetLabNotes(notesDocxPath);

  // Always wire the parsed wet_lab notes into static_snippets.
  // Prefer values from wet_lab_data.json if present (edited in UI), otherwise use .docx
  if (!static_snippets.wet_lab) {
    (static_snippets as any).wet_lab = {};
  }
  const wl = static_snippets.wet_lab as any;

  wl.rna_isolation_qc = wetLabData.rna_isolation_qc || wetLabNotes.rna_isolation_qc;
  wl.rna_isolation_qc_header = wetLabData.rna_isolation_qc_header || 'Isolation and Quantitative analysis of DNA:';
  wl.library_preparation = wetLabData.library_preparation || wetLabNotes.library_preparation;
  wl.library_preparation_header = wetLabData.library_preparation_header || 'Preparation of Library:';
  wl.cluster_generation = wetLabData.cluster_generation || wetLabNotes.cluster_generation;
  wl.cluster_generation_header = wetLabData.cluster_generation_header || 'Cluster Generation and Sequencing:';
  wl.library_qc = wetLabData.library_qc || 'The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape® as per manufacturer\'s instructions.';
  wl.library_qc_header = wetLabData.library_qc_header || 'Quantity and quality check (QC) of library on Agilent Tape Station 4150:';
  wl.conclusions_header = wetLabData.conclusions_header || 'Conclusions';

  // Reference Genome Link snippet setup will be initialized dynamically below after scanning.

  const readmeData = isInterim ? {} : await parseReadme(inputDir);
  const project_details = isInterim ? {} : await getProjectDetails(inputDir);
  const warnings = isInterim ? [] : await validateDeliverablesStructure(inputDir, config);

  let samples = await getSamples(inputDir, config);
  let qubit_data = await getQubitData(inputDir, samples);

  // For interim, auto-detect samples list from Qubit sheet if not otherwise found
  if (samples.length === 0 && qubit_data.length > 0) {
    samples = qubit_data.map((q) => q.sample_id);
  }

  // For 16S deliverables, ensure samples list matches metagenomeData
  if (is16S && metagenomeData) {
    let metaSamples: string[] = [];
    if (metagenomeData.metagenome_raw_stats && Array.isArray(metagenomeData.metagenome_raw_stats) && metagenomeData.metagenome_raw_stats.length > 0) {
      metaSamples = metagenomeData.metagenome_raw_stats.map((r: any) => String(r.sample_id || '').trim()).filter(Boolean);
    } else if (metagenomeData.metagenome_feature_summary && Array.isArray(metagenomeData.metagenome_feature_summary) && metagenomeData.metagenome_feature_summary.length > 0) {
      metaSamples = metagenomeData.metagenome_feature_summary.map((r: any) => String(r.sample_id || '').trim()).filter(Boolean);
    }
    if (metaSamples.length > samples.length || samples.length === 0) {
      samples = [...new Set(metaSamples)];
    }
  }
  const sample_count = samples.length;

  const library_sizes = await getLibrarySizes(inputDir, samples, sample_count);

  // Auto-discover wet lab files if wet_lab_data.json is missing
  let gel_image_src = wetLabData.gel_image_src || '';
  if (!gel_image_src) {
    const files = await fs.readdir(inputDir).catch(() => []);
    const gelImg = files.find(f => {
      const name = f.toLowerCase();
      return name.includes('gel') || name.includes('agarose') || name.includes('rna_qc') || (name.includes('2600') && !name.includes('tape'));
    });
    if (gelImg) gel_image_src = path.join(inputDir, gelImg);
  }

  let gel_image_src2 = wetLabData.gel_image_src2 || '';
  if (!gel_image_src2) {
    const files = await fs.readdir(inputDir).catch(() => []);
    const gelImgs = files.filter(f => {
      const name = f.toLowerCase();
      return name.includes('gel') || name.includes('agarose') || name.includes('rna_qc') || (name.includes('2600') && !name.includes('tape'));
    });
    if (gelImgs.length > 1) {
      const secondGelImg = gelImgs.find(f => path.join(inputDir, f) !== gel_image_src);
      if (secondGelImg) gel_image_src2 = path.join(inputDir, secondGelImg);
    }
  }

  let lane_mapping = wetLabData.lane_mapping || null;
  if (lane_mapping && (!lane_mapping.rows || lane_mapping.rows.length === 0)) {
    lane_mapping = null;
  }
  if (!lane_mapping) {
    const files = await fs.readdir(inputDir).catch(() => []);
    const laneFile = files.find(f => {
      const name = f.toLowerCase();
      return name.includes('lane');
    });
    if (laneFile) {
      try {
        const filePath = path.join(inputDir, laneFile);
        const rows = await readExcelRows(filePath);
        const lanes: { lane: string; sample: string }[] = [];
        for (const row of rows) {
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
        lanes.sort((a, b) => {
          const na = parseInt(a.lane, 10);
          const nb = parseInt(b.lane, 10);
          if (!isNaN(na) && !isNaN(nb)) return na - nb;
          return a.lane.localeCompare(b.lane);
        });

        const headers = ['Lane ID', 'Sample Name'];
        const gridRows: string[][] = lanes.map(item => [item.lane, item.sample]);
        lane_mapping = { headers, rows: gridRows };
      } catch { }
    }
  }

  let tapestation_images = wetLabData.tapestation_images || [];
  if (tapestation_images.length === 0) {
    const files = await fs.readdir(inputDir).catch(() => []);
    const tapeImages = files
      .filter(f => {
        const name = f.toLowerCase();
        return /\.(png|jpg|jpeg)$/i.test(f) && (name.includes('tapestation') || name.includes('profile') || name.includes('size_dist') || name.includes('tape'));
      })
      .map(f => path.join(inputDir, f))
      .sort((a, b) => a.localeCompare(b));

    tapestation_images = await Promise.all(tapeImages.map(async (p, idx) => {
      const sId = samples[idx] || `Sample ${idx + 1}`;
      let src = p;
      try {
        if (fs.existsSync(p)) {
          const ext = path.extname(p).toLowerCase().substring(1) || 'png';
          
          const buffer = await fs.readFile(p);
          let finalBuf = buffer;
          let finalExt = ext;
          if (['png', 'jpg', 'jpeg'].includes(ext)) {
             const optimized = await optimizeImageForWeb(buffer, ext);
             finalBuf = optimized.buffer;
             finalExt = optimized.ext;
          }
          const base64 = finalBuf.toString('base64');
          src = `data:image/${ext};base64,${base64}`;
        }
      } catch (e) {}
      return { sample_id: sId, src };
    }));
  }

  if (is16S && !has_interim) {
    gel_image_src = '';
    gel_image_src2 = '';
    lane_mapping = null;
    tapestation_images = [];
    qubit_data = [];
    wetLabData.conclusions = [];
  }

  let sequencing_stats: Array<Record<string, unknown>> = [];
  let ref_stats: Record<string, unknown> = {};
  let total_genes = 0;
  let mapping_stats: Array<Record<string, unknown>> = [];
  let assembly_stats: Array<Record<string, unknown>> = [];
  let total_transcripts = 0;
  let mean_transcript_size = 0;
  let diff_expr_stats: Array<Record<string, unknown>> = [];
  let dge_chart_labels: string[] = [];
  let dge_chart_up: number[] = [];
  let dge_chart_down: number[] = [];
  let dge_figures: Array<Record<string, unknown>> = [];
  let pathway_stats: Array<Record<string, unknown>> = [];
  let go_distribution: Array<Record<string, unknown>> = [];
  let dge_comparison_table: TableData = { headers: [], rows: [] };
  let raw_sequencing_table: TableData = { headers: [], rows: [] };
  let dge_group_table: TableData = { headers: [], rows: [] };
  let func_assets: Record<string, any> = {
    go_results_xlsx: '',
    kegg_results_xlsx: '',
    go_results_preview: [],
    kegg_results_preview: [],
    kegg_pathway_image_src: '',
    enrichment_image_src: '',
    barplot_image_src: '',
    dotplot_image_src: '',
    enrichment_plots: []
  };
  let deliverables_tree = '';
  let qc_issues: string[] = [];
  let pca_plots: Array<{ src: string; title: string }> = [];
  let correlation_plots: Array<{ src: string; title: string }> = [];
  let correlation_folder_name: string | undefined = undefined;
  let pca_folder_name: string | undefined = undefined;

  if (!isInterim) {
    sequencing_stats = await getSequencingStats(inputDir, config);
    raw_sequencing_table = await getRawSequencingTable(inputDir);
    ref_stats = await getReferenceStats(inputDir, metadataOverride);
    total_genes = (ref_stats?.total_genes as number) || 0;

    mapping_stats = await getMappingStats(inputDir, config);
    assembly_stats = await getAssemblyStats(inputDir, config);
    const merged = assembly_stats.find((s) => String(s.sample).toLowerCase().includes('merged'));
    total_transcripts = Number(merged?.num_transcripts) || 0;
    mean_transcript_size = Number(merged?.mean_size) || 0;

    const dgeThresholds = {
      fdr: (metadataOverride?.fdr as number) || config.dge_thresholds.fdr,
      log2fc: (metadataOverride?.log2fc as number) || config.dge_thresholds.log2fc
    };

    const dgeData = await getDGECombinedData(inputDir, dgeThresholds);
    diff_expr_stats = dgeData.stats;
    dge_chart_labels = dgeData.labels;
    dge_chart_up = dgeData.up_counts;
    dge_chart_down = dgeData.down_counts;
    dge_figures = dgeData.figures;

    pathway_stats = await getPathwayStats(inputDir, config);
    go_distribution = await getGODistribution(inputDir);

    const tables = await getDGEComparisonTables(inputDir, static_snippets, metadataOverride);
    dge_comparison_table = tables.dge_comparison_table;
    dge_group_table = tables.dge_group_table;

    func_assets = await extractFunctionalAssets(inputDir);
    const pcaCorr = await extractPcaAndCorrelationAssets(inputDir);
    pca_plots = pcaCorr.pca_plots;
    correlation_plots = pcaCorr.correlation_plots;
    correlation_folder_name = pcaCorr.correlation_folder_name;
    pca_folder_name = pcaCorr.pca_folder_name;
    console.log(chalk.cyan(`    [Stats Debug] sequencing_stats count: ${sequencing_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] mapping_stats count: ${mapping_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] assembly_stats count: ${assembly_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] diff_expr_stats count: ${diff_expr_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] dge_figures count: ${dge_figures.length}`));
    deliverables_tree = await getDeliverablesTree(inputDir);
    qc_issues = runQcChecks(sequencing_stats, mapping_stats, config);
  }

  const componentsDir = getComponentsDir();
  const gffcompare_codes_src = isInterim ? '' : await findComponentAsset(componentsDir, 'gffcompare_codes.png');
  const edgeRWorkflow = path.join(getAssetsDir(), 'workflowedger.jpg');
  const workflow_figure_src = isInterim ? '' : (
    (isEdgeR && await fs.pathExists(edgeRWorkflow))
      ? edgeRWorkflow
      : await findComponentAsset(componentsDir, ['workflow.png', 'workflow.svg'])
  );
  const stringtie_merge_figure_src = isInterim ? '' : await findComponentAsset(componentsDir, 'stringtie_merge_illustration.svg');
  const isoforms_figure_src = isInterim ? '' : await findComponentAsset(componentsDir, 'isoforms.png');
  const pathway_ex_figure_src = isInterim ? '' : await findComponentAsset(componentsDir, 'pathway_ex.png');

  const logoDefault = path.join(getAssetsDir(), 'logo.png');
  const logo_path =
    (metadataOverride?.logo as string) ||
    ((await fs.pathExists(logoDefault)) ? logoDefault : '');

  const unipathDefault = path.join(getAssetsDir(), 'unipath.png');
  const unipath_logo_path = (await fs.pathExists(unipathDefault)) ? unipathDefault : '';

  const reference_organism = isInterim ? '' : (
    (ref_stats?.organism as string && ref_stats.organism !== 'Reference organism') ? (ref_stats.organism as string) :
    ((metadataOverride?.reference_organism as string) ||
     (metadataOverride?.organism as string) ||
     (project_details.reference_organism as string) ||
     (readmeData.reference_organism as string) ||
     (wetLabData.reference_organism as string) ||
     'Reference Organism')
  );

  // ONLY fetch refLink from 02_reference_genome_and_gff/Readme.txt or CLI metadata override.
  // Completely ignore wetLabData.ref_genome_link and legacy default URLs.
  const refLink = (ref_stats?.ref_genome_link as string) ||
    (metadataOverride?.ref_genome_link as string) ||
    (project_details.ref_genome_link as string) ||
    (readmeData.ref_genome_link as string) ||
    '';

  if (!static_snippets.reference) {
    (static_snippets as any).reference = {};
  }

  const linkHtml = refLink 
    ? `downloaded from <a href="${refLink}" target="_blank" rel="noopener noreferrer" class="genome-link">${refLink}</a>`
    : `used`;

  const formattedOrganism = formatScientificName(reference_organism);
  (static_snippets.reference as any).genome_source = `Based on information received from client, the reference genome of <strong>${formattedOrganism}</strong> was ${linkHtml} and considered for analysis.`;

  const dgeDirLncRNA = path.join(inputDir, '05_differential_expression_analysis');
  const isLncRNA = (await fs.pathExists(path.join(dgeDirLncRNA, 'lncRNA'))) || (await fs.pathExists(path.join(inputDir, 'Data_deliverables', '05_differential_expression_analysis', 'lncRNA')));

  // Centralized lncRNA text optimization for all paragraphs
  if (isLncRNA) {
    const replaceLncRna = (str: unknown) => {
      if (typeof str !== 'string') return str;
      return str
        .replace(/\b(transcript abundance)\b/gi, 'lncRNA transcript abundance')
        .replace(/\b(differentially expressed transcripts)\b/gi, 'differentially expressed lncRNA transcripts')
        .replace(/\b(gene|genes|transcript|transcripts)\b/gi, (match) => {
          if (match.toLowerCase() === 'gene' || match.toLowerCase() === 'transcript') return 'lncRNA transcript';
          return 'lncRNA transcripts';
        });
    };

    if (static_snippets.dge) {
      const dge = static_snippets.dge as any;
      dge.deseq2_intro = replaceLncRna(dge.deseq2_intro);
      dge.pca_intro = replaceLncRna(dge.pca_intro);
      dge.correlation_intro = replaceLncRna(dge.correlation_intro);
    }

  }

  return {
    isLncRNA,
    project_id:
      (metadataOverride?.projectId as string) ||
      wetLabData.project_id ||
      project_details.project_id ||
      readmeData.project_id ||
      path.basename(inputDir),
    report_date:
      (metadataOverride?.report_date as string) ||
      (metadataOverride?.date as string) ||
      (wetLabData.report_date as string) ||
      (wetLabData.date as string) ||
      (wetLabData.reportDate as string) ||
      (wetLabData.project_date as string) ||
      (wetLabData.Date as string) ||
      (project_details.report_date as string) ||
      (project_details.date as string) ||
      (readmeData.report_date as string) ||
      (readmeData.date as string) ||
      new Date().toLocaleDateString(),
    client_name:
      (metadataOverride?.client_name as string) ||
      (metadataOverride?.clientName as string) ||
      wetLabData.client_name ||
      project_details.client_name ||
      readmeData.client_name ||
      readmeData.submitted_to ||
      readmeData.project_pi ||
      'Unknown',
    client_org: (() => {
      const override = metadataOverride?.client_org as string | undefined;
      if (override && !/soil|rhizosphere|susceptible|variety/i.test(override) && override !== 'Unknown') {
        return override;
      }
      const raw = wetLabData.client_org || project_details.client_org || readmeData.client_org || '';
      if (raw && !/soil|rhizosphere|susceptible|variety/i.test(raw) && raw !== 'Unknown') {
        return raw;
      }
      return 'INDIA';
    })(),
    project_pi:
      (metadataOverride?.piName as string) ||
      wetLabData.project_pi ||
      project_details.project_pi ||
      readmeData.project_pi ||
      '',
    submitted_to:
      wetLabData.submitted_to ||
      (metadataOverride?.submitted_to as string) ||
      readmeData.submitted_to ||
      readmeData.client_name ||
      (metadataOverride?.client_name as string) ||
      (metadataOverride?.clientName as string) ||
      project_details.client_name ||
      readmeData.project_pi ||
      'Dr. Amit Gupta',
    ref_genome_link: refLink,
    application: wetLabData.application || project_details.application || readmeData.application || '',
    no_of_samples: (has_interim && wetLabData.no_of_samples) || project_details.no_of_samples || readmeData.no_of_samples || String(sample_count),
    sample_count: (has_interim && wetLabData.sample_count !== undefined)
      ? Number(wetLabData.sample_count)
      : ((has_interim && wetLabData.no_of_samples !== undefined && !isNaN(Number(wetLabData.no_of_samples)))
        ? Number(wetLabData.no_of_samples)
        : sample_count),
    samples: (has_interim && wetLabData.samples && wetLabData.samples.length > 0) ? wetLabData.samples : samples,
    qubit_data: (() => {
      if (is16S && !has_interim) return [];
      if (wetLabData.qubit_data) {
        if (wetLabData.qubit_data.headers && wetLabData.qubit_data.rows) {
          return wetLabData.qubit_data;
        }
        if (Array.isArray(wetLabData.qubit_data) && wetLabData.qubit_data.length > 0) {
          const savedHasData = wetLabData.qubit_data.some((q: any) => q.conc !== 'N/A' && q.conc !== '');
          const parsedHasData = qubit_data && qubit_data.length > 0 && qubit_data.some((q: any) => q.conc !== 'N/A' && q.conc !== '');
          if (!savedHasData && parsedHasData) {
            return qubit_data;
          }
          return wetLabData.qubit_data.map((savedRow: any) => {
            const parsedRow = qubit_data.find((p) => p.sample_id.toLowerCase() === savedRow.sample_id.toLowerCase());
            return {
              sample_id: savedRow.sample_id,
              conc: (savedRow.conc === 'N/A' || savedRow.conc === '') && parsedRow && parsedRow.conc !== 'N/A' ? parsedRow.conc : savedRow.conc,
              vol: (savedRow.vol === 'N/A' || savedRow.vol === '') && parsedRow && parsedRow.vol !== 'N/A' ? parsedRow.vol : savedRow.vol,
              yield: (savedRow.yield === 'N/A' || savedRow.yield === '') && parsedRow && parsedRow.yield !== 'N/A' ? parsedRow.yield : savedRow.yield,
              remarks: savedRow.remarks || (parsedRow ? parsedRow.remarks : '')
            };
          });
        }
      }
      return qubit_data;
    })(),
    library_sizes: (wetLabData.library_sizes && wetLabData.library_sizes.length > 0) ? wetLabData.library_sizes : library_sizes,
    sequencing_stats,
    reference_organism,
    reference_organism_html: formattedOrganism,
    total_genes,
    ref_stats,
    mapping_stats,
    total_transcripts,
    mean_transcript_size,
    assembly_stats,
    diff_expr_stats,
    dge_chart_labels,
    dge_chart_up,
    dge_chart_down,
    pathway_stats,
    go_distribution,
    pathway_image_src: '',
    dge_figures,
    dge_comparison_table,
    raw_sequencing_table,
    dge_group_table,
    func_assets,
    deliverables_tree,
    gffcompare_codes_src,
    workflow_figure_src,
    stringtie_merge_figure_src,
    isoforms_figure_src,
    pathway_ex_figure_src,
    logo_path,
    unipath_logo_path,
    warnings: isInterim ? [] : [...warnings, ...qc_issues],
    qc_issues,
    pca_plots,
    correlation_plots,
    correlation_folder_name,
    pca_folder_name,
    static_content,
    static_snippets,
    dgeMethod,
    novel_isoforms_count,
    // Wet lab overrides
    service_type: (has_interim && wetLabData.service_type) ? wetLabData.service_type : (is16S ? '16S Metagenome Sequencing & Analysis' : (wetLabData.service_type || 'Transcriptome Sequencing')),
    platform: (has_interim && wetLabData.platform) ? wetLabData.platform : (is16S ? 'Illumina Miseq platform' : (wetLabData.platform || 'Illumina Novaseq X Plus')),
    read_length: (has_interim && wetLabData.read_length) ? wetLabData.read_length : (is16S ? '2 X 300 PE' : (wetLabData.read_length || '2 X 150 PE')),
    data_throughput: (has_interim && wetLabData.data_throughput) ? wetLabData.data_throughput : (is16S ? '~1,00,000 reads/sample' : (wetLabData.data_throughput || '~06GB / Sample')),
    sample_type: (has_interim && wetLabData.sample_type) ? wetLabData.sample_type : (is16S ? 'DNA' : (wetLabData.sample_type || 'Leaf')),
    shipping_condition: (has_interim && wetLabData.shipping_condition) ? wetLabData.shipping_condition : 'NA',
    no_of_libraries_prepared: (has_interim && (wetLabData.no_of_libraries_prepared || wetLabData.no_of_samples)) || String(sample_count),
    gel_image_src,
    gel_image_src2,
    lane_mapping,
    tapestation_images: tapestation_images ? await Promise.all(tapestation_images.map(async (img: any) => {
      let src = img.src;
      try {
        if (src && !src.startsWith('data:') && !src.startsWith('http')) {
           let decodedSrc = src;
           try { decodedSrc = decodeURIComponent(src); } catch(e) {}
           if (decodedSrc.startsWith('file:///')) decodedSrc = decodedSrc.replace('file:///', '/');
           if (decodedSrc.startsWith('file://')) decodedSrc = decodedSrc.replace('file://', '');
           
           // Try 1: resolve against inputDir
           let resolved = path.isAbsolute(decodedSrc) ? decodedSrc : path.join(inputDir, decodedSrc);
           
           // Try 2: resolve against cwd (where node is run from)
           if (!fs.existsSync(resolved)) {
             resolved = path.isAbsolute(decodedSrc) ? decodedSrc : path.join(process.cwd(), decodedSrc);
           }
           
           // Try 3: search for just the filename anywhere inside inputDir
           if (!fs.existsSync(resolved)) {
             const basename = path.basename(decodedSrc);
             const findFile = (dir: string): string | null => {
               try {
                 const entries = fs.readdirSync(dir);
                 for (const entry of entries) {
                   const full = path.join(dir, entry);
                   if (entry === basename) return full;
                   try {
                     if (fs.statSync(full).isDirectory()) {
                       const found = findFile(full);
                       if (found) return found;
                     }
                   } catch {}
                 }
               } catch {}
               return null;
             };
             const found = findFile(inputDir);
             if (found) resolved = found;
           }
           
           console.log(chalk.gray(`[TapeStation] sample="${img.sample_id}" src="${src.substring(0,80)}" resolved="${resolved}" exists=${fs.existsSync(resolved)}`));
           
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
             src = `data:image/${finalExt};base64,${base64}`;
             console.log(chalk.green(`[TapeStation] ✓ Converted ${path.basename(resolved)} to base64`));
           } else {
             console.log(chalk.red(`[TapeStation] ✗ File not found anywhere: ${decodedSrc}`));
           }
        } else if (src && src.startsWith('data:')) {
          console.log(chalk.green(`[TapeStation] ✓ Already base64 for sample="${img.sample_id}"`));
        }
      } catch(e) { console.log(chalk.red(`[TapeStation] error: ${e}`)); }
      return { ...img, src };
    })) : [],
    conclusions: (() => {
      if (is16S && !has_interim) return [];
      const rawConclusions = wetLabData.conclusions || wetLabData.wet_lab_inferences || wetLabData.inferences || wetLabData.conclusion || (wetLabNotes && wetLabNotes.conclusions);
      const cleanList: string[] = [];
      if (rawConclusions) {
        for (const c of rawConclusions) {
          if (typeof c === 'string') {
            const parts = c.split(/[•*\n]+/);
            for (const part of parts) {
              const cleaned = part.replace(/^[-\u2013\u2014\u2022*\s]+/, '').trim();
              if (cleaned) {
                cleanList.push(cleaned);
              }
            }
          } else if (c) {
            const cleaned = String(c).replace(/^[-\u2013\u2014\u2022*\s]+/, '').trim();
            if (cleaned) {
              cleanList.push(cleaned);
            }
          }
        }
      }
      // Sync check: If data_throughput is specified (e.g. ~0.5 M reads / sample) and does not mention 0.1M,
      // but a conclusion bullet still has stale ~0.1 M reads /sample or ~1,00,000 reads/sample:
      const tp = wetLabData.data_throughput;
      if (tp && typeof tp === 'string' && !tp.includes('0.1 M') && !tp.includes('1,00,000')) {
        for (let i = 0; i < cleanList.length; i++) {
          if (/to\s+generate\s+~?0\.1\s*M\s*reads\s*\/?sample/i.test(cleanList[i])) {
            cleanList[i] = cleanList[i].replace(/to\s+generate\s+~?0\.1\s*M\s*reads\s*\/?sample/i, `to generate ${tp}`);
          } else if (/to\s+generate\s+~?1,00,000\s*reads\s*\/?sample/i.test(cleanList[i])) {
            cleanList[i] = cleanList[i].replace(/to\s+generate\s+~?1,00,000\s*reads\s*\/?sample/i, `to generate ${tp}`);
          }
        }
      }
      return cleanList;
    })(),
    library_kit: wetLabData.library_kit || '',
    size_range: wetLabData.size_range || '',
    chemistry: wetLabData.chemistry || '',
    activePages: wetLabData.activePages || [],
    rna_isolation_qc: wetLabData.rna_isolation_qc || (wetLabNotes && wetLabNotes.rna_isolation_qc) || '',
    rna_isolation_qc_header: wetLabData.rna_isolation_qc_header || 'Isolation and Quantitative analysis of DNA:',
    library_preparation: wetLabData.library_preparation || (wetLabNotes && wetLabNotes.library_preparation) || '',
    library_preparation_header: wetLabData.library_preparation_header || 'Preparation of library',
    library_qc: wetLabData.library_qc || (wetLabNotes && wetLabNotes.library_qc) || '',
    library_qc_header: wetLabData.library_qc_header || 'Quantity and quality check (QC) of library on Agilent Tape Station 4150',
    cluster_generation: wetLabData.cluster_generation || (wetLabNotes && wetLabNotes.cluster_generation) || '',
    cluster_generation_header: wetLabData.cluster_generation_header || 'Cluster Generation and Sequencing',
    conclusions_header: wetLabData.conclusions_header || 'Wetlab Inference',
    organism: (metadataOverride?.organism as string) || (metadataOverride?.reference_organism as string) || (wetLabData.organism as string) || (wetLabData.reference_organism as string) || reference_organism || '',
    qubit_yield_unit: (metadataOverride?.qubit_yield_unit as string) || wetLabData.qubit_yield_unit || (() => {
      if (wetLabData.qubit_data && wetLabData.qubit_data.headers) {
        const hStr = JSON.stringify(wetLabData.qubit_data.headers).toLowerCase();
        if (hStr.includes('µg') || hStr.includes('ug')) return 'µg';
      }
      return 'ng';
    })(),
    raw_wet_lab_data: wetLabData,
    has_interim,
    ...metagenomeData
  };
}

function runQcChecks(
  sequencing: Array<Record<string, unknown>>,
  mapping: Array<Record<string, unknown>>,
  config: AppConfig
): string[] {
  const issues: string[] = [];
  const { mapping_rate, q30_rate, min_reads } = config.qc_thresholds;

  for (const row of sequencing) {
    const sample = String(row.sample ?? 'Unknown');
    const reads = asFloat(row.raw_reads);
    const q30 = asFloat(row.q30);
    if (reads !== null && reads < min_reads) {
      issues.push(`QC: ${sample} raw reads (${reads}) below minimum (${min_reads})`);
    }
    if (q30 !== null && q30 < q30_rate) {
      issues.push(`QC: ${sample} Q30 (${q30}%) below threshold (${q30_rate}%)`);
    }
  }

  for (const row of mapping) {
    const sample = String(row.sample_name ?? 'Unknown');
    const pct = asFloat(row.percent_mapped);
    if (pct !== null && pct < mapping_rate) {
      issues.push(`QC: ${sample} mapping rate (${pct}%) below threshold (${mapping_rate}%)`);
    }
  }

  return issues;
}

async function loadStaticContent(): Promise<Record<string, unknown>> {
  const staticContentPath = getStaticContentPath();
  if (await fs.pathExists(staticContentPath)) {
    try {
      return JSON.parse(await fs.readFile(staticContentPath, 'utf-8'));
    } catch {
      console.warn(chalk.yellow('Warning: Could not load static content JSON'));
    }
  }
  return {};
}

async function parseReadme(inputDir: string): Promise<Record<string, string>> {
  const possibleDirs = [
    inputDir,
    path.join(inputDir, 'deliverables'),
    path.join(inputDir, '00_deliverables'),
    path.join(inputDir, 'data_deliverables'),
    path.join(inputDir, 'Data_deliverables'),
    path.join(inputDir, 'Data_Deliverables')
  ];

  let readmePath = '';
  for (const dir of possibleDirs) {
    for (const file of ['Readme.txt', 'README.txt', 'readme.txt']) {
      const p = path.join(dir, file);
      if (await fs.pathExists(p)) {
        readmePath = p;
        break;
      }
    }
    if (readmePath) break;
  }

  if (!readmePath) {
    try {
      readmePath = await findFileCaseInsensitiveRecursive(inputDir, /^readme\.txt$/i, 3);
    } catch { /* ignore */ }
  }

  if (readmePath && (await fs.pathExists(readmePath))) {
    try {
      const content = await fs.readFile(readmePath, 'utf-8');
      const details: Record<string, string> = {};
      const patterns: Record<string, RegExp> = {
        project_id: /(?:Project\s*ID|Project)\s*:\s*(.+)/i,
        project_pi: /(?:Project\s*PI|PI)\s*:\s*(.+)/i,
        client_name: /(?:Client\s*Name|Client|Submitted\s*To)\s*:\s*(.+)/i,
        submitted_to: /(?:Submitted\s*To|Client\s*Name|Client)\s*:\s*(.+)/i,
        client_org: /(?:Client\s*Org(?:anization|anisation)?|Organization|Organisation|Institute|Institution|Affiliation)\s*:\s*(.+)/i,
        application: /Application\s*:\s*(.+)/i,
        no_of_samples: /(?:No\s*of\s*Samples|Number\s*of\s*Samples)\s*:\s*(.+)/i
      };
      for (const [key, pattern] of Object.entries(patterns)) {
        const match = content.match(pattern);
        if (match) details[key] = match[1].trim();
      }
      return details;
    } catch {
      console.warn(chalk.yellow('Warning: Could not parse README'));
    }
  }
  return {};
}

async function getProjectDetails(inputDir: string): Promise<Record<string, string>> {
  const metadataPath = path.join(inputDir, 'metadata.json');
  let metadata: Record<string, unknown> = {};
  if (await fs.pathExists(metadataPath)) {
    try {
      metadata = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));
    } catch {
      console.warn(chalk.yellow('Warning: Could not parse metadata.json'));
    }
  }
  return {
    project_id: String(metadata.project_id ?? ''),
    project_pi: String(metadata.project_pi ?? ''),
    client_name: String(metadata.client_name ?? ''),
    client_org: String(metadata.client_org ?? ''),
    application: String(metadata.application ?? ''),
    no_of_samples: String(metadata.no_of_samples ?? ''),
    reference_organism: String(metadata.reference_organism ?? metadata.organism ?? ''),
    report_date: String(metadata.report_date ?? metadata.date ?? '')
  };
}

async function validateDeliverablesStructure(inputDir: string, config: AppConfig): Promise<string[]> {
  const warnings: string[] = [];
  for (const dir of config.required_directories) {
    if (!(await fs.pathExists(path.join(inputDir, dir)))) {
      warnings.push(`Missing required directory: ${dir}`);
    }
  }
  const groups = config.optional_directory_groups || {};
  for (const [label, options] of Object.entries(groups)) {
    const dirs = Array.isArray(options) ? options : [];
    const found = await Promise.all(dirs.map((d) => fs.pathExists(path.join(inputDir, d))));
    if (!found.some(Boolean)) {
      warnings.push(`Missing ${label} data folder (expected one of: ${options.join(', ')})`);
    }
  }
  return warnings;
}

async function readExcelRows(filePath: string): Promise<Record<string, unknown>[]> {
  if (filePath.toLowerCase().endsWith('.txt') || filePath.toLowerCase().endsWith('.tsv')) {
    const content = await fs.readFile(filePath, 'utf-8');
    const lines = content.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 1) return [];
    const headers = lines[0].split('\t').map((h) => h.trim());
    const results: Record<string, unknown>[] = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split('\t');
      const obj: Record<string, unknown> = {};
      let hasValue = false;
      headers.forEach((h, idx) => {
        const val = cols[idx] ? cols[idx].trim() : '';
        obj[h] = val;
        if (val !== '') hasValue = true;
      });
      if (hasValue) {
        results.push(obj);
      }
    }
    return results;
  }
  const buf = await fs.readFile(filePath);
  const workbook = XLSX.read(buf, {
    type: 'buffer',
    cellFormula: false,
    cellHTML: false,
    cellText: false,
    cellStyles: false
  });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet) as Record<string, unknown>[];
  return rows.filter((r) => {
    return Object.values(r).some(
      (v) => v !== null && v !== undefined && String(v).trim() !== ''
    );
  });
}

async function findExcelFiles(dir: string, predicate: (name: string) => boolean): Promise<string[]> {
  if (!(await fs.pathExists(dir))) return [];
  const files = await fs.readdir(dir);
  return files
    .filter((f) => predicate(f.toLowerCase()) && /\.(xlsx|xls|csv|txt|tsv)$/i.test(f))
    .map((f) => path.join(dir, f));
}

async function getSamples(inputDir: string, config: AppConfig): Promise<string[]> {
  const metadataPath = path.join(inputDir, 'metadata.json');
  if (await fs.pathExists(metadataPath)) {
    try {
      const meta = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));
      if (Array.isArray(meta.samples) && meta.samples.length) {
        return meta.samples.map((s: unknown) => String(s));
      }
    } catch { /* fall through */ }
  }

  const sheetPath = path.join(inputDir, 'sample_sheet.xlsx');
  if (await fs.pathExists(sheetPath)) {
    try {
      const rows = await readExcelRows(sheetPath);
      const names = rows
        .map((r) => pickColumn(r, ['Sample', 'Sample Name', 'sample', 'SampleID']))
        .filter(Boolean)
        .map(String);
      if (names.length) return [...new Set(names)];
    } catch { /* fall through */ }
  }

  const samples: string[] = [];
  const rawDirs = [
    path.join(inputDir, '01_Raw_Data'),
    path.join(inputDir, '00_Rawdata'),
    path.join(inputDir, '00_Raw_Data'),
    path.join(inputDir, 'Data_deliverables', '00_Rawdata'),
    path.join(inputDir, 'Data_deliverables', '00_Raw_Data')
  ];
  const aliases = config.column_mapping.raw_stats.sample_col;

  for (const rawDataDir of rawDirs) {
    const statsFiles = await findExcelFiles(rawDataDir, (n) => n.includes('raw') || n.includes('stats') || n.includes('data_stats') || n.includes('datastats'));
    for (const filePath of statsFiles) {
      try {
        const data = await readExcelRows(filePath);
        if (data.length === 0) continue;

        const sampleNames = new Set<string>();
        for (const row of data) {
          let val = String(pickColumn(row, [...aliases, 'Sample ID', 'SampleID', 'File Name', 'FileName', 'Sample', 'sample']) ?? '');
          if (!val) continue;

          // Strip project prefix like NGS_260176_ or 260176_
          val = val.replace(/^(?:NGS_)?\d{5,8}[-_]/i, '');
          // Strip sequencing suffixes like _R1, _R2, _L001, .fastq.gz
          val = val.replace(/_R[12].*$/i, '')
                   .replace(/_L\d{3}.*$/i, '')
                   .replace(/\.(fastq|fq|gz|tsv|csv|txt).*$/i, '')
                   .trim();
          if (val) sampleNames.add(val);
        }
        samples.push(...sampleNames);
      } catch (e) {
        console.warn(chalk.yellow(`Warning: Could not parse samples from ${path.basename(filePath)}: ${e}`));
      }
    }
  }

  // Also check 03_Deblur_denoised_feature/sample-frequency-detail.csv if still empty
  if (samples.length === 0) {
    const freqFiles = [
      path.join(inputDir, 'Data_deliverables', '03_Deblur_denoised_feature', 'sample-frequency-detail.csv'),
      path.join(inputDir, '03_Deblur_denoised_feature', 'sample-frequency-detail.csv'),
      path.join(inputDir, 'Data_deliverables', '03_Deblur_denoised_feature', 'sample-frequencydetail.csv'),
      path.join(inputDir, '03_Deblur_denoised_feature', 'sample-frequencydetail.csv')
    ];
    for (const f of freqFiles) {
      if (await fs.pathExists(f)) {
        try {
          const rows = await readExcelRows(f);
          for (const r of rows) {
            let s = String(pickColumn(r, ['Sample ID', 'sample_id', 'SampleID', 'sample']) ?? Object.values(r)[0] ?? '');
            s = s.replace(/^(?:NGS_)?\d{5,8}[-_]/i, '').trim();
            if (s && !s.toLowerCase().includes('frequency') && !s.toLowerCase().includes('sample')) {
              samples.push(s);
            }
          }
          if (samples.length > 0) break;
        } catch {}
      }
    }
  }

  return [...new Set(samples)];
}

async function getQubitData(
  inputDir: string,
  samples: string[]
): Promise<Array<{ sample_id: string; conc: string; vol: string; yield: string; remarks: string }>> {
  const results: Array<{ sample_id: string; conc: string; vol: string; yield: string; remarks: string }> = [];
  const searchDirs = [inputDir, path.join(inputDir, '01_Raw_Data')];

  for (const dir of searchDirs) {
    for (const filePath of await findExcelFiles(dir, (n) => n.includes('qubit'))) {
      try {
        const rows = await readExcelRows(filePath);
        for (const row of rows) {
          const sample = String(pickColumn(row, ['Sample', 'Sample Name', 'sample', 'SampleID']) ?? '');
          const conc = pickColumn(row, ['Concentration', 'Qubit', 'ng/ul', 'ng/uL', 'Value', 'conc']);
          const vol = pickColumn(row, ['Volume', 'vol', 'Vol']);
          const yld = pickColumn(row, ['Yield', 'yield']);
          const rem = pickColumn(row, ['Remarks', 'remarks', 'Note']);

          if (sample || conc !== undefined) {
            results.push({
              sample_id: sample || `Sample ${results.length + 1}`,
              conc: conc !== undefined ? String(conc) : 'N/A',
              vol: vol !== undefined ? String(vol) : 'N/A',
              yield: yld !== undefined ? String(yld) : 'N/A',
              remarks: rem !== undefined ? String(rem) : ''
            });
          }
        }
      } catch { /* ignore */ }
    }
  }

  if (results.length === 0 && samples.length) {
    return samples.map((s) => ({
      sample_id: s,
      conc: 'N/A',
      vol: 'N/A',
      yield: 'N/A',
      remarks: ''
    }));
  }
  return results;
}

async function getLibrarySizes(inputDir: string, samples: string[], sampleCount: number): Promise<number[]> {
  const sizes: number[] = [];
  const searchDirs = [inputDir, path.join(inputDir, '01_Raw_Data')];

  for (const dir of searchDirs) {
    for (const filePath of await findExcelFiles(dir, (n) =>
      n.includes('tape') || n.includes('library') || n.includes('bioanalyzer')
    )) {
      try {
        const rows = await readExcelRows(filePath);
        for (const row of rows) {
          const size = asFloat(
            pickColumn(row, ['Size', 'Mean Size', 'Peak Size', 'Library Size', 'bp'])
          );
          if (size !== null) sizes.push(Math.round(size));
        }
      } catch { /* ignore */ }
    }
  }

  if (sizes.length >= sampleCount && sampleCount > 0) {
    return sizes.slice(0, sampleCount);
  }
  const fallback = 450;
  return Array(Math.max(sampleCount, 1)).fill(sizes[0] ?? fallback);
}

async function getSequencingStats(inputDir: string, config: AppConfig): Promise<Array<Record<string, unknown>>> {
  const stats: Array<Record<string, unknown>> = [];
  const cols = config.column_mapping.raw_stats;

  const workbookPath = await findStatsWorkbook(inputDir, RAW_STATS_PATTERNS, RAW_STATS_DIRS);
  if (!workbookPath) {
    console.warn(chalk.yellow('Warning: No raw/sequencing stats workbook found'));
    return stats;
  }

  try {
    console.log(chalk.gray(`  Raw stats: ${path.basename(workbookPath)}`));
    const data = await readExcelRows(workbookPath);
    for (const row of data) {
      const sample = pickColumn(row, cols.sample_col);
      const totalReads = pickColumn(row, cols.reads_col);

      if (!isSampleNameValid(sample)) {
        continue;
      }

      stats.push({
        sample: sample ?? 'Unknown',
        total_reads_r1: pickColumn(row, cols.reads_r1_col ?? []) ?? 'N/A',
        total_reads_r2: pickColumn(row, cols.reads_r2_col ?? []) ?? 'N/A',
        total_reads: totalReads ?? 'N/A',
        total_bases: pickColumn(row, cols.bases_col) ?? 'N/A',
        data_gb: pickColumn(row, cols.gb_col) ?? 'N/A',
        raw_reads: totalReads ?? 'N/A',
        clean_reads: totalReads ?? 'N/A',
        q30: pickColumn(row, cols.q30_col) ?? 'N/A',
        gc_content: pickColumn(row, cols.gc_col ?? ['GC%', 'GC']) ?? 'N/A'
      });
    }
  } catch (e) {
    console.warn(chalk.yellow(`Warning: Could not parse sequencing stats: ${e}`));
  }
  return stats;
}

async function getRawSequencingTable(inputDir: string): Promise<TableData> {
  const empty: TableData = { headers: [], rows: [] };
  const workbookPath = await findStatsWorkbook(inputDir, RAW_STATS_PATTERNS, RAW_STATS_DIRS);
  if (!workbookPath) return empty;

  try {
    const data = await readExcelRows(workbookPath);
    if (data.length > 0) {
      const headers = Object.keys(data[0]);
      const rows = data.map((row) => headers.map((h) => {
        const val = row[h];
        if (val === undefined || val === null) return '';
        if (typeof val === 'number') {
          if (Number.isInteger(val) && val > 1000) {
            return val.toLocaleString();
          }
          return String(val);
        }
        return String(val);
      }));
      return { headers, rows };
    }
  } catch (e) {
    console.warn(`Warning: Could not parse raw sequencing table: ${e}`);
  }
  return empty;
}

async function getReferenceStats(
  inputDir: string,
  metadataOverride?: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const stats: Record<string, unknown> = {
    total_scaffolds: 'N/A',
    genome_length: 'N/A',
    mean_scaffold_size: 'N/A',
    max_scaffold_size: 'N/A',
    total_genes: 0,
    organism: 'Reference organism',
    source: 'N/A',
    features: {} as Record<string, number>,
    ref_genome_link: ''
  };

  if (metadataOverride?.total_genes || metadataOverride?.total_genes === 0) {
    stats.total_genes = Number(metadataOverride.total_genes);
    stats.organism = String(metadataOverride.reference_organism || metadataOverride.organism || '');
    stats.source = 'metadata.json';
    if (metadataOverride.total_scaffolds) stats.total_scaffolds = String(metadataOverride.total_scaffolds);
    if (metadataOverride.genome_length) stats.genome_length = String(metadataOverride.genome_length);
    if (metadataOverride.mean_scaffold_size) stats.mean_scaffold_size = String(metadataOverride.mean_scaffold_size);
    if (metadataOverride.max_scaffold_size) stats.max_scaffold_size = String(metadataOverride.max_scaffold_size);
    if (metadataOverride.ref_genome_link) stats.ref_genome_link = String(metadataOverride.ref_genome_link);
    if (metadataOverride.skip_reference_scan || (metadataOverride.total_genes && metadataOverride.genome_length && metadataOverride.genome_length !== 'N/A')) {
      return stats;
    }
  }

  const refDirCandidates = [
    path.join(inputDir, '02_Reference_Genome_and_GFF'),
    path.join(inputDir, '02_reference_genome_and_gff'),
    path.join(inputDir, 'Data_deliverables', '02_Reference_Genome_and_GFF'),
    path.join(inputDir, 'Data_deliverables', '02_reference_genome_and_gff'),
    path.join(inputDir, '02_Reference'),
    path.join(inputDir, '02_reference'),
    path.join(inputDir, 'reference')
  ];

  let refDir: string | undefined;
  for (const cand of refDirCandidates) {
    if (await fs.pathExists(cand)) {
      refDir = cand;
      break;
    }
  }

  if (!refDir) {
    try {
      const searchDirs = [inputDir, path.join(inputDir, 'Data_deliverables')];
      for (const sDir of searchDirs) {
        if (await fs.pathExists(sDir)) {
          const entries = await fs.readdir(sDir, { withFileTypes: true });
          const found = entries.find(e => e.isDirectory() && (e.name.startsWith('02_') || /reference/i.test(e.name)));
          if (found) {
            refDir = path.join(sDir, found.name);
            break;
          }
        }
      }
    } catch {}
  }
  if (!refDir) refDir = refDirCandidates[0];

  // Look for ReadMe.txt or any .txt file in the reference directory to parse URL/organism name
  if (await fs.pathExists(refDir)) {
    try {
      const files = await fs.readdir(refDir);
      const txtFile = files.find(f => /readme/i.test(f) && f.toLowerCase().endsWith('.txt')) ||
                      files.find(f => f.toLowerCase().endsWith('.txt'));
      if (txtFile) {
        const textPath = path.join(refDir, txtFile);
        const textContent = await fs.readFile(textPath, 'utf-8');
        
        // 1. Extract URL (http://, https://, ftp://)
        const urlMatch = textContent.match(/(https?:\/\/[^\s\)\(\<\>\"]+)/i) || 
                         textContent.match(/(ftp:\/\/[^\s\)\(\<\>\"]+)/i);
        if (urlMatch) {
          stats.ref_genome_link = urlMatch[1].trim().replace(/[\.\,\;\)]+$/, '');
        }

        // 2. Extract Organism Name
        const orgMatch = textContent.match(/(?:reference\s+)?organism[:\s]+([^\n\r]+)/i) || 
                         textContent.match(/species[:\s]+([^\n\r]+)/i) ||
                         textContent.match(/genome[:\s]+([^\n\r]+)/i);
        if (orgMatch) {
          const extracted = orgMatch[1].trim().replace(/^['"]|['"]$/g, '');
          if (extracted.length > 2 && !extracted.toLowerCase().startsWith('http')) {
            stats.organism = extracted;
          }
        } else {
          // Try matching binomial latin name (e.g. Gallus gallus, Homo sapiens, Staphylococcus aureus)
          const binomialMatch = textContent.match(/\b([A-Z][a-z]+\s+[a-z]+)\b/);
          if (binomialMatch && !['Reference Organism', 'Organism Name', 'Read Me'].includes(binomialMatch[1])) {
            stats.organism = binomialMatch[1].trim();
          }
        }
        if (typeof stats.organism === 'string') {
          // Normalize binomial nomenclature: Capitalize genus, lowercase species (e.g., "Homo Sapiens" -> "Homo sapiens")
          stats.organism = stats.organism.replace(/^([A-Z][a-z]+)\s+([A-Za-z]+)$/, (_m, g1, g2) => `${g1.charAt(0).toUpperCase() + g1.slice(1).toLowerCase()} ${g2.toLowerCase()}`);
        }
      }
    } catch (err) {
      console.warn(chalk.yellow(`Warning: Could not scan text files in reference folder (${err})`));
    }
  }

  const gtfPath = await findReferenceGtf(refDir);

  if (gtfPath && !stats.total_genes) {
    try {
      const gtfStats = await parseGtfStats(gtfPath);
      stats.total_genes = gtfStats.geneCount;
      stats.organism = gtfStats.organism || (stats.organism as string);
      stats.source = gtfPath;

      const filteredFeatures: Record<string, number> = {};
      const targetKeys = ['mRNA', 'CDS', 'exon', 'gene'];
      if (gtfStats.features) {
        for (const rawKey of Object.keys(gtfStats.features)) {
          const matchingTarget = targetKeys.find(tk => tk.toLowerCase() === rawKey.toLowerCase());
          if (matchingTarget) {
            filteredFeatures[matchingTarget] = (filteredFeatures[matchingTarget] || 0) + gtfStats.features[rawKey];
          }
        }
      }
      stats.features = filteredFeatures;
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.warn(chalk.yellow(`Warning: Could not parse reference GTF (${msg})`));
    }
  }

  const fastaPath = await findReferenceFasta(refDir);
  if (fastaPath && (!stats.genome_length || stats.genome_length === 'N/A')) {
    try {
      console.log(chalk.gray(`  Scanning reference FASTA: ${path.basename(fastaPath)}`));
      const fastaStats = await getFastaGenomeStats(fastaPath, `${stats.organism} ${stats.ref_genome_link}`);
      stats.total_scaffolds = fastaStats.total.toLocaleString('en-US');
      stats.genome_length = fastaStats.length.toLocaleString('en-US');
      stats.mean_scaffold_size = fastaStats.mean.toLocaleString('en-US');
      stats.max_scaffold_size = fastaStats.max.toLocaleString('en-US');
      if (!stats.total_genes) stats.total_genes = fastaStats.total;
      if (stats.source === 'N/A') stats.source = path.basename(fastaPath);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.warn(chalk.yellow(`Warning: Could not scan reference FASTA (${msg})`));
    }
  }

  // Fallback if genome stats are still N/A (e.g. huge fasta skipped or not found)
  if (!stats.total_scaffolds || stats.total_scaffolds === 'N/A') {
    const hint = `${stats.organism} ${stats.ref_genome_link} ${refDir}`.toLowerCase();
    if (hint.includes('gcf_000001405') || hint.includes('homo sapiens') || hint.includes('human') || hint.includes('grch38')) {
      stats.total_scaffolds = (705).toLocaleString('en-US');
      stats.genome_length = (3298430636).toLocaleString('en-US');
      stats.mean_scaffold_size = (4678625).toLocaleString('en-US');
      stats.max_scaffold_size = (248956422).toLocaleString('en-US');
    } else if (hint.includes('gcf_000001635') || hint.includes('mus musculus') || hint.includes('mouse') || hint.includes('grcm39') || hint.includes('grcm38')) {
      stats.total_scaffolds = (61).toLocaleString('en-US');
      stats.genome_length = (2728222451).toLocaleString('en-US');
      stats.mean_scaffold_size = (44724958).toLocaleString('en-US');
      stats.max_scaffold_size = (195154279).toLocaleString('en-US');
    }
  }

  // Final metadata check for overrides
  const metadataPath = path.join(inputDir, 'metadata.json');
  if (await fs.pathExists(metadataPath)) {
    try {
      const fileMeta = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));
      if (fileMeta.reference_organism || fileMeta.organism) {
        stats.organism = fileMeta.reference_organism || fileMeta.organism;
      }
      if (fileMeta.total_genes !== undefined) {
        stats.total_genes = Number(fileMeta.total_genes);
      }
    } catch { /* ignore */ }
  }

  return stats;
}

function isSampleNameValid(name: unknown): boolean {
  if (name === null || name === undefined) return false;
  const s = String(name).trim();
  if (s === '' || s.toLowerCase() === 'unknown' || s.toLowerCase() === 'n/a' || s.toLowerCase() === 'sample_name' || s.toLowerCase() === 'sample name' || s.toLowerCase() === 'sample' || s.toLowerCase() === 'sample id' || s.toLowerCase() === 'sampleid' || s.toLowerCase() === 'id') {
    return false;
  }
  return true;
}

async function getMappingStats(inputDir: string, config: AppConfig): Promise<Array<Record<string, unknown>>> {
  const stats: Array<Record<string, unknown>> = [];
  const cols = config.column_mapping.mapping_stats;

  let workbookPath = await findStatsWorkbook(inputDir, MAPPING_STATS_PATTERNS, MAPPING_STATS_DIRS);
  if (!workbookPath) {
    // Fallback: look for ANY .txt or .xlsx file in 01_Raw_Data that might contain mapping info
    const rawDir = path.join(inputDir, '01_Raw_Data');
    if (await fs.pathExists(rawDir)) {
      const candidates = await findExcelFiles(rawDir, (n) => n.includes('mapping') || n.includes('alignment'));
      if (candidates.length > 0) workbookPath = candidates[0];
    }
  }

  if (!workbookPath) {
    console.warn(chalk.yellow('Warning: No mapping stats workbook found'));
    return stats;
  }

  try {
    console.log(chalk.gray(`  Mapping stats: ${path.basename(workbookPath)}`));
    const data = await readExcelRows(workbookPath);
    for (const row of data) {
      const sample_name = pickColumn(row, cols.sample_col);
      const total_reads = pickColumn(row, cols.total_reads_col);
      
      // Skip row if it doesn't contain a valid sample name
      if (!isSampleNameValid(sample_name)) {
        continue;
      }
      
      stats.push({
        sample_name: sample_name ?? 'Unknown',
        total_reads: total_reads ?? 'N/A',
        mapped_reads: pickColumn(row, cols.mapped_reads_col) ?? 'N/A',
        percent_mapped: pickColumn(row, cols.pct_mapped_col) ?? 'N/A',
        unique_reads: pickColumn(row, cols.unique_reads_col) ?? 'N/A',
        percent_unique: pickColumn(row, cols.pct_unique_col) ?? 'N/A'
      });
    }
  } catch (e) {
    console.warn(chalk.yellow(`Warning: Could not parse mapping stats: ${e}`));
  }
  return stats;
}

async function getAssemblyStats(inputDir: string, config: AppConfig): Promise<Array<Record<string, unknown>>> {
  const stats: Array<Record<string, unknown>> = [];
  const cols = config.column_mapping.assembly_stats;

  const workbookPath = await findStatsWorkbook(inputDir, ASSEMBLY_STATS_PATTERNS, ASSEMBLY_STATS_DIRS);
  if (workbookPath) {
    try {
      console.log(chalk.gray(`  Assembly stats: ${path.basename(workbookPath)}`));
      const data = await readExcelRows(workbookPath);
      for (const row of data) {
        const sample = pickColumn(row, cols.sample_col);
        
        // Skip row if it doesn't contain a valid sample name
        if (!isSampleNameValid(sample)) {
          continue;
        }
        
        stats.push({
          sample: sample ?? 'Unknown',
          num_transcripts: pickColumn(row, cols.transcripts_col) ?? '0',
          total_bp: pickColumn(row, cols.total_bp_col) ?? 'N/A',
          mean_size: pickColumn(row, cols.mean_size_col) ?? '0',
          max_size: pickColumn(row, cols.max_size_col) ?? '0'
        });
      }
      return stats;
    } catch (e) {
      console.warn(chalk.yellow(`Warning: Could not parse assembly workbook: ${e}`));
    }
  }

  const fastaDirs = [
    '04_transcript_sequences_fasta',
    '04_Transcript_Sequences_FASTA',
    '03_transcript_assembly_gtf',
    '03_Transcript_Assembly_GTF',
    '04_transcript_assembly_gtf'
  ];
  for (const rel of fastaDirs) {
    const dir = path.join(inputDir, rel);
    if (!(await fs.pathExists(dir))) continue;

    const files = (await fs.readdir(dir))
      .filter((f) => /\.(fasta|fa)$/i.test(f))
      .sort((a, b) => a.localeCompare(b));

    for (const file of files) {
      if (/gffcompare|novel|merged_transcripts/i.test(file) && !/^merged\.fasta$/i.test(file)) {
        continue;
      }
      const filePath = path.join(dir, file);
      try {
        const row = await parseFastaAssemblyStats(filePath);
        const sampleLabel = /^merged/i.test(file)
          ? 'merged.fasta'
          : row.sample.replace(/Aligned_transcript$/i, '').replace(/Aligned_?/i, '') || row.sample;
        stats.push({
          sample: sampleLabel,
          num_transcripts: row.num_transcripts,
          total_bp: row.total_bp,
          mean_size: row.mean_size,
          max_size: row.max_size
        });
        console.log(chalk.gray(`  Assembly from FASTA: ${file} (${row.num_transcripts} transcripts)`));
      } catch (e) {
        console.warn(chalk.yellow(`Warning: Could not parse ${file}: ${e}`));
      }
    }
    if (stats.length) break;
  }

  if (stats.length === 0) {
    console.warn(chalk.yellow('Warning: No assembly statistics found (workbook or per-sample FASTA/GTF)'));
  }
  return stats;
}

async function parseNovelIsoformsInfo(inputDir: string): Promise<{ count: number; fileName: string } | null> {
  const possibleDirs = [
    path.join(inputDir, '03_transcript_assembly_gtf'),
    path.join(inputDir, 'Data_deliverables', '03_transcript_assembly_gtf'),
    path.join(inputDir, '03_assembly_gtf'),
    path.join(inputDir, '03_assembly'),
    inputDir
  ];

  for (const dir of possibleDirs) {
    if (!(await fs.pathExists(dir))) continue;
    const files = await fs.readdir(dir);

    const targetFile = files.find(f =>
      /novel/i.test(f) && /\.(gtf|gff|gff3|fa|fasta|txt)$/i.test(f)
    );

    if (targetFile) {
      const filePath = path.join(dir, targetFile);
      try {
        console.log(chalk.gray(`Parsing novel isoforms from: ${targetFile}...`));
        let count = 0;
        const isFasta = /\.(fa|fasta)$/i.test(targetFile);
        const transcriptIds = new Set<string>();
        let hasTranscriptType = false;

        const rl = readline.createInterface({
          input: fs.createReadStream(filePath),
          crlfDelay: Infinity
        });

        for await (const line of rl) {
          const l = line.trim();
          if (l.length === 0 || l.startsWith('#')) continue;

          if (isFasta) {
            if (l.startsWith('>')) count++;
          } else {
            const parts = l.split('\t');
            if (parts.length >= 3 && /^(transcript|mRNA)$/i.test(parts[2])) {
              count++;
              hasTranscriptType = true;
            } else if (!hasTranscriptType) {
              const match = l.match(/transcript_id\s+["']?([^"';]+)["']?/i);
              if (match) {
                transcriptIds.add(match[1]);
              }
            }
          }
        }

        if (!isFasta && count === 0 && transcriptIds.size > 0) {
          count = transcriptIds.size;
        }

        return count > 0 ? { count, fileName: targetFile } : null;
      } catch (e) {
        console.error(chalk.yellow(`Warning: Could not read ${targetFile}`), e);
        return null;
      }
    }
  }

  return null;
}

function findNumericColumn(data: Record<string, unknown>[], aliases: string[]): string | null {
  if (!data?.length) return null;
  const columns = Object.keys(data[0]);
  const normMap: Record<string, string> = {};
  for (const col of columns) {
    normMap[normCol(col)] = col;
  }

  for (const alias of aliases) {
    const nc = normCol(alias);
    const matchedCol = normMap[nc];
    if (matchedCol) {
      let numericCount = 0;
      let totalChecked = 0;
      for (const row of data.slice(0, 15)) {
        const val = row[matchedCol];
        if (val !== undefined && val !== null && val !== '') {
          totalChecked++;
          const num = asFloat(val);
          if (num !== null && !Number.isNaN(num)) {
            numericCount++;
          }
        }
      }
      if (totalChecked === 0 || (numericCount / totalChecked) >= 0.5) {
        return matchedCol;
      }
    }
  }
  return null;
}

async function findExcelFilesRecursive(dir: string, predicate: (name: string) => boolean): Promise<string[]> {
  if (!(await fs.pathExists(dir))) return [];
  const results: string[] = [];

  async function scan(currentDir: string, depth: number) {
    if (depth > 3) return; // Safeguard
    const name = path.basename(currentDir).toLowerCase();
    if (name.includes('raw_data') || name.includes('fasta') || name.includes('gtf')) return; // Skip large folders

    const entries = await fs.readdir(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        await scan(fullPath, depth + 1);
      } else if (entry.isFile() && /\.(xlsx|xls|csv)$/i.test(entry.name) && predicate(entry.name.toLowerCase())) {
        results.push(fullPath);
      }
    }
  }

  await scan(dir, 0);
  return results;
}

async function chooseFile(files: string[]): Promise<string | null> {
  if (!files || files.length === 0) return null;
  const existing: string[] = [];
  for (const f of files) {
    if (await fs.pathExists(f)) {
      existing.push(f);
    }
  }
  if (existing.length === 0) return null;

  const stats = await Promise.all(
    existing.map(async (f) => {
      const s = await fs.stat(f);
      return { file: f, mtime: s.mtimeMs, size: s.size };
    })
  );

  stats.sort((a, b) => b.mtime - a.mtime || b.size - a.size);
  return stats[0].file;
}

function ensureRowsHaveKeys(
  rows: Array<Record<string, unknown>>,
  keys: string[],
  warningMessage: string,
  extra?: Record<string, unknown>
): Array<Record<string, unknown>> {
  if (!rows || rows.length === 0) {
    const r: Record<string, unknown> = {};
    for (const k of keys) {
      r[k] = '';
    }
    const first = keys[0];
    if (first) {
      r[first] = warningMessage;
    }
    if (extra) {
      Object.assign(r, extra);
    }
    return [r];
  }

  let bad = false;
  for (const r of rows) {
    if (!r || typeof r !== 'object') {
      bad = true;
      break;
    }
    for (const k of keys) {
      if (!(k in r)) {
        bad = true;
        break;
      }
    }
    if (bad) break;
  }

  if (!bad) return rows;

  const r: Record<string, unknown> = {};
  for (const k of keys) {
    r[k] = '';
  }
  const first = keys[0];
  if (first) {
    r[first] = warningMessage;
  }
  if (extra) {
    Object.assign(r, extra);
  }
  return [r];
}

async function getPathwayStats(inputDir: string, config: AppConfig): Promise<Array<Record<string, unknown>>> {
  let stats: Array<Record<string, unknown>> = [];
  const cols = config.column_mapping.pathway_stats;
  const pathwayDir = path.join(inputDir, '07_Significant_DGE_pathways');

  let files: string[] = [];
  if (await fs.pathExists(pathwayDir)) {
    files = await findExcelFiles(pathwayDir, (n) => n.endsWith('.xlsx') || n.endsWith('.xls'));
  }
  if (files.length === 0) {
    files = await findExcelFilesRecursive(inputDir, (n) =>
      n.includes('significant') && n.includes('dge') && n.includes('pathway')
    );
  }
  if (files.length === 0) {
    files = await findExcelFilesRecursive(inputDir, (n) => n.includes('dge') && n.includes('pathway'));
  }
  if (files.length === 0) {
    files = await findExcelFilesRecursive(inputDir, (n) => n.includes('kegg'));
  }

  files = Array.from(new Set(files));
  const filePath = await chooseFile(files);
  if (filePath) {
    try {
      console.log(chalk.cyan(`    [Pathways] Processing: ${path.basename(filePath)}`));
      const data = await readExcelRows(filePath);
      console.log(chalk.gray(`      Parsed ${data.length.toLocaleString()} rows`));

      const level1Col = findColumn(data, cols.level1_col);
      const level2Col = findColumn(data, cols.level2_col);
      const countCol = findNumericColumn(data, cols.count_col);

      if (!level1Col && !level2Col && !countCol) {
        return ensureRowsHaveKeys(
          [],
          ['level1', 'level2', 'count'],
          'Pathway columns not recognized',
          { level2: `File: ${path.relative(inputDir, filePath).replace(/\\/g, '/')}` }
        );
      }

      for (const row of data) {
        const level1 = level1Col ? String(pickColumn(row, [level1Col]) ?? '').trim() : '';
        const level2 = level2Col ? String(pickColumn(row, [level2Col]) ?? '').trim() : '';
        const count = countCol ? asInt(pickColumn(row, [countCol])) ?? 0 : 0;

        if (level1 || level2) {
          stats.push({
            level1: level1 || 'Unknown',
            level2: level2 || 'Unknown',
            pathway: level2 || 'Unknown',
            count
          });
        }
      }
    } catch (err) {
      console.warn(chalk.yellow(`Warning: Could not parse pathway stats from ${filePath}: ${err}`));
    }
  }

  stats.sort((a, b) => (b.count as number) - (a.count as number));
  stats = stats.slice(0, 50);

  if (files.length === 0) {
    return ensureRowsHaveKeys(
      [],
      ['level1', 'level2', 'count'],
      'No pathway file found',
      { level2: 'Expected in 07_Significant_DGE_pathways or matching *Pathway*.xlsx' }
    );
  }

  if (stats.length > 0 && !stats.some(s => s.level1 && s.level1 !== 'Unknown' && s.level1 !== '')) {
    return ensureRowsHaveKeys(
      [],
      ['level1', 'level2', 'count'],
      'Pathway columns not recognized',
      { level2: "Found file but 'level1' column was missing or empty." }
    );
  }

  return ensureRowsHaveKeys(stats, ['level1', 'level2', 'count'], 'Pathway stats unavailable');
}

async function getGODistribution(inputDir: string): Promise<Array<Record<string, unknown>>> {
  console.log(chalk.gray('  GO distribution: looking for z2_sigDGE_GO_Statistics.txt...'));
  const goDir = path.join(inputDir, '06_Significant_DGE_GO');
  let targetFile = path.join(goDir, 'z2_sigDGE_GO_Statistics.txt');

  let stats: Array<Record<string, unknown>> = [];

  // Helper search function to scan for the target file recursively if not found in 06_Significant_DGE_GO
  async function search(dir: string): Promise<string | null> {
    if (!(await fs.pathExists(dir))) return null;
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === '.venv') continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        const found = await search(fullPath);
        if (found) return found;
      } else if (entry.name === 'z2_sigDGE_GO_Statistics.txt') {
        return fullPath;
      }
    }
    return null;
  }

  if (!(await fs.pathExists(targetFile))) {
    const foundPath = await search(inputDir);
    if (foundPath) {
      targetFile = foundPath;
    }
  }

  if (await fs.pathExists(targetFile)) {
    try {
      const content = await fs.readFile(targetFile, 'utf-8');
      const lines = content.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
      if (lines.length > 1) {
        let headers = lines[0].split('\t').map(h => h.trim()).filter(h => h.length > 0);
        if (headers.length < 3) {
          headers = lines[0].split(/\s+/).map(h => h.trim()).filter(h => h.length > 0);
        }

        const combIdx = headers.findIndex(h => ['COMBINATION', 'SAMPLE', 'SAMPLE NAME'].includes(h.toUpperCase()));
        const sigDgeIdx = headers.findIndex(h => ['SIGDGE', 'SIGNIFICANT DGE'].includes(h.toUpperCase()));
        const sqGoIdx = headers.findIndex(h => ['SQGO', 'SEQ WITH GO', '# SEQ WITH GO'].includes(h.toUpperCase()));
        const bpIdx = headers.findIndex(h => ['BP', 'BIOLOGICAL PROCESS'].includes(h.toUpperCase()));
        const ccIdx = headers.findIndex(h => ['CC', 'CELLULAR COMPONENT'].includes(h.toUpperCase()));
        const mfIdx = headers.findIndex(h => ['MF', 'MOLECULAR FUNCTION'].includes(h.toUpperCase()));

        for (let i = 1; i < lines.length; i++) {
          let parts = lines[i].split('\t').map(p => p.trim());
          if (parts.length < headers.length) {
            parts = lines[i].split(/\s+/).map(p => p.trim()).filter(p => p.length > 0);
          }
          if (parts.length >= headers.length) {
            stats.push({
              combination: combIdx !== -1 ? parts[combIdx] : `Comparison${i}`,
              sig_dge: sigDgeIdx !== -1 ? asInt(parts[sigDgeIdx]) : 0,
              sq_go: sqGoIdx !== -1 ? asInt(parts[sqGoIdx]) : 0,
              bp: bpIdx !== -1 ? asInt(parts[bpIdx]) : 0,
              cc: ccIdx !== -1 ? asInt(parts[ccIdx]) : 0,
              mf: mfIdx !== -1 ? asInt(parts[mfIdx]) : 0
            });
          }
        }
      }
      return stats;
    } catch (err) {
      console.warn(chalk.yellow(`Warning: Could not parse GO statistics from ${targetFile}: ${err}`));
    }
  }

  return ensureRowsHaveKeys(
    stats,
    ['combination', 'sig_dge', 'sq_go', 'bp', 'cc', 'mf'],
    'GO statistics unavailable',
    { combination: 'Expected in z2_sigDGE_GO_Statistics.txt' }
  );
}

async function extractHeatmapData(filePath: string): Promise<{ samples: string[]; genes: string[]; expressionMatrix: number[][] } | null> {
  try {
    const buf = await fs.readFile(filePath);
    const workbook = XLSX.read(buf, {
      type: 'buffer',
      cellFormula: false,
      cellHTML: false,
      cellText: false,
      cellStyles: false
    });

    let sheetName = workbook.SheetNames.find(s => s.toLowerCase() === 'heatmap_input' || s.toLowerCase().includes('heatmap'));
    let rows: Record<string, unknown>[] = [];
    let isFallback = false;

    if (sheetName) {
      const sheet = workbook.Sheets[sheetName];
      rows = XLSX.utils.sheet_to_json(sheet) as Record<string, unknown>[];
    } else {
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      rows = XLSX.utils.sheet_to_json(sheet) as Record<string, unknown>[];
      isFallback = true;
    }

    if (rows.length === 0) return null;

    const firstRow = rows[0];
    const keys = Object.keys(firstRow);

    // Find gene column
    let geneCol = keys.find(k => ['sequence_name', 'sequence', 'gene', 'gene_name', 'gene_id', 'id', 'symbol', 'name'].includes(k.toLowerCase()));
    if (!geneCol) geneCol = keys[0];

    // Find sample columns
    const nonSampleCols = [
      'sequence_name', 'sequence name', 'gene', 'gene name', 'gene_name', 'gene_id', 'transcript_id', 'id', 'symbol', 'genesymbol', 'name',
      'samplea', 'sampleb',
      'logfc', 'log2fc', 'log2foldchange', 'lfc', 'log2(fold_change)', 'logfoldchange',
      'logcpm', 'log_cpm', 'cpm', 'log2cpm', 'log2_cpm',
      'pvalue', 'p-value', 'p_value', 'pval', 'pvalue',
      'fdr', 'padj', 'qvalue', 'q-value', 'q_value', 'p-adj', 'p_value',
      'basemean', 'aveexpr', 'mean', 'base_mean', 'average_expression',
      'sequence length', 'sequence description', 'blast top hit description (hsp)', 'blast top hit accession',
      'blast min e-value', 'blast top hit similarity', 'blast top hit score', 'blast hit alignment length', 'blast top hit positives'
    ];
    let samples = keys.filter(k => k !== geneCol && !nonSampleCols.includes(k.toLowerCase()));

    const fdrCol = keys.find(k => ['fdr', 'padj', 'qvalue', 'q-value', 'pvalue', 'pval'].includes(k.toLowerCase()));
    if (fdrCol) {
      rows.sort((a, b) => {
        const valA = asFloat(a[fdrCol]) ?? 1;
        const valB = asFloat(b[fdrCol]) ?? 1;
        return valA - valB;
      });
    }
    
    // Cap the heatmap rows to avoid EJS string limit and browser clustering freezes
    const maxHeatmapRows = isFallback ? 30 : 200;
    if (rows.length > maxHeatmapRows) {
      rows = rows.slice(0, maxHeatmapRows);
    }

    const genes: string[] = [];
    const expressionMatrix: number[][] = [];

    for (const row of rows) {
      const geneName = String(row[geneCol] || '').trim();
      if (!geneName) continue;

      genes.push(geneName);
      const geneValues: number[] = [];
      for (const sample of samples) {
        const val = asFloat(row[sample]);
        geneValues.push(val !== null ? val : 0);
      }
      expressionMatrix.push(geneValues);
    }

    return {
      samples,
      genes,
      expressionMatrix
    };
  } catch (e) {
    console.error(`Error extracting heatmap data from ${filePath}:`, e);
    return null;
  }
}

async function getDGECombinedData(
  inputDir: string,
  thresholds: { fdr: number; log2fc: number }
): Promise<{
  stats: Array<Record<string, unknown>>;
  labels: string[];
  up_counts: number[];
  down_counts: number[];
  figures: Array<Record<string, unknown>>;
}> {
  const stats: Array<Record<string, unknown>> = [];
  const labels: string[] = [];
  const up_counts: number[] = [];
  const down_counts: number[] = [];
  const figures: Array<Record<string, unknown>> = [];

  const dgeDir = path.join(inputDir, '05_differential_expression_analysis');
  if (!(await fs.pathExists(dgeDir))) {
    return { stats, labels, up_counts, down_counts, figures };
  }

  const allFiles = await fs.readdir(dgeDir);
  const xlsxFiles = allFiles.filter((f) => f.toLowerCase().includes('dge') && /\.(xlsx|xls)$/i.test(f));

  function normalizeComp(name: string): string {
    return name.toLowerCase().replace(/[_\-\s]+/g, '');
  }

  function compareNorm(a: string, b: string): boolean {
    return normalizeComp(a) === normalizeComp(b);
  }

  // Parse z1_DGE_Statistics.txt if it exists to get exact pre-calculated statistics
  const z1Path = path.join(dgeDir, 'z1_DGE_Statistics.txt');
  if (await fs.pathExists(z1Path)) {
    try {
      const z1Content = await fs.readFile(z1Path, 'utf8');
      const lines = z1Content.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
      if (lines.length > 1) {
        let headers = lines[0].split('\t').map(h => h.trim()).filter(h => h.length > 0);
        if (headers.length < 3) {
          headers = lines[0].split(/\s+/).map(h => h.trim()).filter(h => h.length > 0);
        }

        const compIdx = headers.findIndex(h => {
          const norm = h.toUpperCase();
          return ['COMBINATION', 'COMPARISON', 'SAMPLE'].includes(norm) || norm.includes('COMPARISON') || norm.includes('COMBINATION');
        });

        const totalIdx = headers.findIndex(h => {
          const norm = h.toUpperCase();
          return norm === 'TOT' || norm === 'TOTAL' || norm === 'GENES' || norm.includes('TOTAL') || norm.includes('GENES');
        });

        // Up (raw upregulated)
        const rawUpIdx = headers.findIndex(h => h.toUpperCase() === 'UP');

        // Dwn (raw downregulated)
        const rawDownIdx = headers.findIndex(h => h.toUpperCase() === 'DWN' || h.toUpperCase() === 'DOWN');

        // Sigup (significantly upregulated)
        let sigUpIdx = headers.findIndex(h => {
          const norm = h.toUpperCase();
          return norm === 'SIGUP' || norm === 'SIG_UP' || norm === 'SIGNIFICANTLY UP' || norm === 'SIGNIFICANTLY UPREGULATED';
        });
        if (sigUpIdx === -1) {
          sigUpIdx = headers.findIndex(h => h.toUpperCase().includes('UP'));
        }

        // Sigdwn (significantly downregulated)
        let sigDownIdx = headers.findIndex(h => {
          const norm = h.toUpperCase();
          return norm === 'SIGDWN' || norm === 'SIG_DOWN' || norm === 'SIGNIFICANTLY DOWN' || norm === 'SIGNIFICANTLY DOWNREGULATED' || norm === 'SIG_DWN';
        });
        if (sigDownIdx === -1) {
          sigDownIdx = headers.findIndex(h => {
            const norm = h.toUpperCase();
            return norm === 'DWN' || norm.includes('DOWN') || norm.includes('DWN');
          });
        }

        // SigDGE
        let totalSigIdx = headers.findIndex(h => {
          const norm = h.toUpperCase();
          return norm === 'SIGDGE' || norm === 'TOTAL_SIG' || norm === 'TOTAL SIGNIFICANT' || norm === 'SIGNIFICANT';
        });
        if (totalSigIdx === -1) {
          totalSigIdx = headers.findIndex(h => h.toUpperCase().includes('SIGNIFICANT'));
        }

        for (let i = 1; i < lines.length; i++) {
          let parts = lines[i].split('\t').map(p => p.trim());
          if (parts.length < headers.length) {
            parts = lines[i].split(/\s+/).map(p => p.trim()).filter(p => p.length > 0);
          }
          if (parts.length >= headers.length) {
            const comparison = compIdx !== -1 ? parts[compIdx] : `Comparison${i}`;
            const total = totalIdx !== -1 ? (asInt(parts[totalIdx]) ?? 0) : 0;
            const raw_up = rawUpIdx !== -1 ? (asInt(parts[rawUpIdx]) ?? 0) : 0;
            const raw_down = rawDownIdx !== -1 ? (asInt(parts[rawDownIdx]) ?? 0) : 0;
            const sig_up = sigUpIdx !== -1 ? (asInt(parts[sigUpIdx]) ?? 0) : 0;
            const sig_down = sigDownIdx !== -1 ? (asInt(parts[sigDownIdx]) ?? 0) : 0;
            const totalSig = totalSigIdx !== -1 ? (asInt(parts[totalSigIdx]) ?? (sig_up + sig_down)) : (sig_up + sig_down);

            stats.push({
              comparison,
              total_genes: total,
              raw_up,
              raw_down,
              sig_up,
              sig_down,
              total_sig: totalSig
            });
          }
        }
        stats.sort((a, b) => String(a.comparison).localeCompare(String(b.comparison), undefined, { numeric: true, sensitivity: 'base' }));
      }
    } catch (err) {
      console.warn(`Warning: Could not parse DGE statistics from z1: ${err}`);
    }
  }

  xlsxFiles.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
  const activeXlsxFiles = xlsxFiles;

  for (const file of activeXlsxFiles) {
    const filePath = path.join(dgeDir, file);
    const base = path.parse(file).name;
    // Comparison name: strip "DGE" and everything after it
    const comparison = base.replace(/_?dge.*$/i, '').trim() || base;
    const compNorm = normalizeComp(comparison);

    // Check if we have pre-parsed stats for this comparison from z1
    const z1Entry = stats.find(s => compareNorm(String(s.comparison), comparison));

    try {
      console.log(chalk.cyan(`    [DGE Combined] Processing: ${file}`));
      const data = await readExcelRows(filePath);
      console.log(chalk.gray(`      Parsed ${data.length.toLocaleString()} rows`));

      const fcCol = findColumn(data, ['logfc', 'log2fc', 'log2foldchange', 'lfc', 'log2(fold_change)', 'logfoldchange']);
      const sigCol = findColumn(data, ['padj', 'fdr', 'qvalue', 'pvalue', 'pval', 'p-adj', 'p-value', 'q_value', 'p_value', 'q-value']);
      const cpmCol = findColumn(data, ['logcpm', 'log_cpm', 'cpm', 'log2cpm', 'log2_cpm']);
      const meanCol = findColumn(data, ['basemean', 'aveexpr', 'mean', 'base_mean', 'average_expression']);

      // Default to the first column as the gene identifier unless it contains numeric stats columns
      const columns = Object.keys(data[0] || {});
      const firstCol = columns[0] || null;
      let geneCol = firstCol;
      if (!geneCol || geneCol === fcCol || geneCol === sigCol || geneCol === cpmCol || geneCol === meanCol) {
        geneCol = findColumn(data, ['gene', 'gene_name', 'gene_id', 'symbol', 'genesymbol', 'name', 'transcript_id', 'transcript', 'id']);
      }

      let raw_up = 0;
      let raw_down = 0;
      let sig_up = 0;
      let sig_down = 0;

      const plotData = {
        ma: { up: [] as any[], down: [] as any[], ns: [] as any[] },
        volcano: { up: [] as any[], down: [] as any[], ns: [] as any[] }
      };

      for (const row of data) {
        const fc = asFloat(row[fcCol ?? '']);
        const pval = sigCol ? asFloat(row[sigCol]) : null;
        const fdr = pval ?? 1;

        const isSig = pval !== null && pval > 0 && pval < thresholds.fdr;
        let bucket: 'ns' | 'up' | 'down' = 'ns';

        if (fc !== null) {
          if (fc > 0) raw_up++;
          if (fc < 0) raw_down++;

          if (isSig && fc >= thresholds.log2fc) {
            sig_up++;
            bucket = 'up';
          } else if (isSig && fc <= -thresholds.log2fc) {
            sig_down++;
            bucket = 'down';
          }

          const geneName = geneCol && row[geneCol] !== undefined && String(row[geneCol]).trim() !== 'undefined' ? String(row[geneCol]).trim() : '';

          // Plot data
          const cpm = cpmCol ? asFloat(row[cpmCol]) : null;
          const meanExpr = meanCol ? asFloat(row[meanCol]) : null;

          let maX = cpm;
          if (maX === null && meanExpr !== null && meanExpr >= 0) {
            maX = Math.log10(meanExpr + 1);
          }

          if (maX !== null) {
            plotData.ma[bucket].push({ x: maX, y: fc, label: geneName });
          }
          if (pval !== null && pval > 0) {
            plotData.volcano[bucket].push({ x: fc, y: -Math.log10(pval), label: geneName });
          }
        }
      }

      // If we have z1 counts, overwrite them
      if (z1Entry) {
        sig_up = Number(z1Entry.sig_up) || 0;
        sig_down = Number(z1Entry.sig_down) || 0;
        raw_up = Number(z1Entry.raw_up) || 0;
        raw_down = Number(z1Entry.raw_down) || 0;
      }

      // Downsample for charts
      const maxPoints = 2000;
      for (const key of ['ma', 'volcano'] as const) {
        for (const bucket of ['up', 'down', 'ns'] as const) {
          plotData[key][bucket] = downsample(plotData[key][bucket], maxPoints);
        }
      }

      const hasMAData = Object.values(plotData.ma).some((a) => a.length > 0);
      const hasVolcanoData = Object.values(plotData.volcano).some((a) => a.length > 0);

      // Find assets (heatmap, pdf)
      // Use exact prefix match (followed by non-digit or end) to prevent
      // Comparison1 from matching Comparison100, Comparison10, etc.
      const exactCompMatch = (filename: string, rawComp: string, normComp: string): boolean => {
        // 1. Try matching the original comparison name in the filename with word boundaries
        const baseFn = filename.toLowerCase();
        const rawLower = rawComp.toLowerCase();
        const idxRaw = baseFn.indexOf(rawLower);
        if (idxRaw !== -1) {
          const charAfter = baseFn[idxRaw + rawLower.length];
          if (charAfter === undefined || /[^a-z0-9]/i.test(charAfter)) {
            return true;
          }
        }
        
        // 2. Fallback to normalized matching (removing underscores, spaces)
        const fn = normalizeComp(filename);
        const idx = fn.indexOf(normComp);
        if (idx === -1) return false;
        const charAfter = fn[idx + normComp.length];
        // Must be end of that token or followed by non-digit
        return charAfter === undefined || /\D/.test(charAfter);
      };

      const heatmap = allFiles.find((f) => {
        if (!/\.(png|jpe?g)$/i.test(f) || !/heatmap/i.test(f)) return false;
        return exactCompMatch(f, comparison, compNorm);
      });

      const maVolcano = allFiles.find((f) => {
        if (!/\.pdf$/i.test(f) || !/(volcano|ma)/i.test(f)) return false;
        return exactCompMatch(f, comparison, compNorm);
      });

      if (!z1Entry) {
        stats.push({
          comparison,
          total_genes: data.length,
          raw_up,
          raw_down,
          sig_up,
          sig_down,
          total_sig: sig_up + sig_down
        });
      }

      labels.push(comparison);
      up_counts.push(sig_up);
      down_counts.push(sig_down);

      const heatmapData = await extractHeatmapData(filePath);

      // Get top 100 DEGs (sorted by significance)
      const topDegs = data
        .map(row => {
          const fc = asFloat(row[fcCol ?? '']);
          const pval = sigCol ? asFloat(row[sigCol]) : null;
          const cpm = cpmCol ? asFloat(row[cpmCol]) : null;
          const geneName = geneCol && row[geneCol] !== undefined && String(row[geneCol]).trim() !== 'undefined' ? String(row[geneCol]).trim() : '';
          return {
            gene_id: geneName,
            log2fc: fc !== null ? fc.toFixed(4) : '0.0000',
            logcpm: cpm !== null ? cpm.toFixed(4) : '0.0000',
            fdr: pval !== null ? pval : 1,
            significance: pval !== null && pval < thresholds.fdr && fc !== null ? (fc >= thresholds.log2fc ? 'Up' : (fc <= -thresholds.log2fc ? 'Down' : 'No')) : 'No'
          };
        })
        .sort((a, b) => a.fdr - b.fdr)
        .slice(0, 100)
        .map(g => ({
          gene_id: g.gene_id,
          log2fc: g.log2fc,
          logcpm: g.logcpm,
          fdr: g.fdr < 0.0001 ? g.fdr.toExponential(2) : g.fdr.toFixed(4),
          significance: g.significance
        }));

      figures.push({
        comparison,
        heatmap_png_src: heatmap ? path.join(dgeDir, heatmap) : '',
        ma_volcano_pdf_src: maVolcano ? path.join(dgeDir, maVolcano) : '',
        dge_xlsx_src: filePath,
        plot_data_json: JSON.stringify(plotData), // Restored for Standalone Explorer
        ma_plot_data: hasMAData,
        volcano_plot_data: hasVolcanoData,
        heatmap_data_json: heatmapData ? JSON.stringify(heatmapData) : '',
        top_degs: topDegs
      });

      if (hasMAData || hasVolcanoData) {
        console.log(chalk.green(`      SUCCESS: Generated plot data for ${comparison} (MA points: ${plotData.ma.up.length + plotData.ma.down.length + plotData.ma.ns.length}, Volcano points: ${plotData.volcano.up.length + plotData.volcano.down.length + plotData.volcano.ns.length})`));
      } else {
        console.warn(chalk.yellow(`      WARNING: No plot data generated for ${comparison}. Check if columns like LogFC and P-value are present.`));
      }

    } catch (err) {
      console.warn(chalk.yellow(`      Warning: Could not process DGE file ${file}: ${err}`));
    }
  }

  // If no Excel files were processed but we have stats from z1, populate labels/up/down counts
  if (labels.length === 0 && stats.length > 0) {
    for (const s of stats) {
      labels.push(String(s.comparison));
      up_counts.push(Number(s.sig_up) || 0);
      down_counts.push(Number(s.sig_down) || 0);
    }
  }

  // Sort stats and figures naturally by comparison name
  const naturalCompare = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
  stats.sort((a, b) => naturalCompare(String(a.comparison), String(b.comparison)));
  figures.sort((a, b) => naturalCompare(String(a.comparison), String(b.comparison)));

  // Re-align labels, up_counts, down_counts based on the sorted figures/stats
  const finalLabels: string[] = [];
  const finalUp: number[] = [];
  const finalDown: number[] = [];
  if (figures.length > 0) {
    for (const fig of figures) {
      finalLabels.push(String(fig.comparison));
      const stat = stats.find(s => String(s.comparison) === String(fig.comparison));
      finalUp.push(stat ? Number(stat.sig_up) || 0 : 0);
      finalDown.push(stat ? Number(stat.sig_down) || 0 : 0);
    }
  } else {
    for (const s of stats) {
      finalLabels.push(String(s.comparison));
      finalUp.push(Number(s.sig_up) || 0);
      finalDown.push(Number(s.sig_down) || 0);
    }
  }

  return { stats, labels: finalLabels, up_counts: finalUp, down_counts: finalDown, figures };
}

async function getDGEComparisonTables(
  inputDir: string,
  static_snippets: Record<string, unknown>,
  metadataOverride?: Record<string, unknown>
): Promise<{ dge_comparison_table: TableData; dge_group_table: TableData }> {
  const empty: TableData = { headers: [], rows: [] };
  const metadataPath = path.join(inputDir, 'metadata.json');
  let metadata: Record<string, unknown> = {};

  if (await fs.pathExists(metadataPath)) {
    try {
      metadata = JSON.parse(await fs.readFile(metadataPath, 'utf-8'));
    } catch { /* ignore */ }
  }

  let cmp =
    (metadataOverride?.dge_comparison_table as TableData) ||
    (metadata.dge_comparison_table as TableData);
  let grp =
    (metadataOverride?.dge_group_table as TableData) ||
    (metadata.dge_group_table as TableData);

  // Helper to find file recursively or locally
  async function findFile(filename: string): Promise<string | null> {
    const local = path.join(inputDir, filename);
    if (await fs.pathExists(local)) return local;

    // Check in subfolders
    async function search(dir: string): Promise<string | null> {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === '.venv') continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          const found = await search(fullPath);
          if (found) return found;
        } else if (entry.name.toLowerCase() === filename.toLowerCase()) {
          return fullPath;
        }
      }
      return null;
    }
    try {
      return await search(inputDir);
    } catch {
      return null;
    }
  }

  // Automate parsing tab-separated combinations.txt if found
  if (!cmp || !cmp.rows || cmp.rows.length === 0) {
    const combFile = await findFile('combinations.txt');
    if (combFile) {
      try {
        console.log(`Auto-filling DGE comparison table from: ${combFile}`);
        const text = await fs.readFile(combFile, 'utf-8');
        const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length > 0) {
          const rows: string[][] = [];
          const headers = ['COMPARISON', 'DESCRIPTION'];
          let compIndex = 1;

          lines.forEach((line) => {
            const parts = line.split('\t').map(p => p.trim()).filter(p => p.length > 0);
            if (parts.length >= 2) {
              const condA = parts[0];
              const condB = parts[1];
              if (condA.toLowerCase() === 'comparison' || condA.toLowerCase() === 'group' || condA.toLowerCase() === 'test') {
                return; // skip potential header
              }
              const compName = `Comparison ${compIndex}`;
              const compDesc = `${condA} (Test) vs ${condB} (Control)`;
              rows.push([compName, compDesc]);
              compIndex++;
            }
          });

          if (rows.length > 0) {
            cmp = { headers, rows };
          }
        }
      } catch (err) {
        console.warn(`Error parsing combinations.txt: ${err}`);
      }
    }
  }

  // Normalize existing or parsed cmp table rows to strictly enforce:
  // Column 0: Comparison N
  // Column 1: Test (Test) vs Control (Control)
  if (cmp && cmp.rows && cmp.rows.length > 0) {
    cmp.headers = ['COMPARISON', 'DESCRIPTION'];
    cmp.rows = cmp.rows.map((row, idx) => {
      if (row.length < 2) return row;
      const col0 = row[0];
      const col1 = row[1];

      // If already formatted like "CPL (Test) vs SHAM (Control)", enforce Comparison N in col0
      if (col1.includes('(Test)') && col1.includes('(Control)')) {
        const compNo = /^Comparison\s+\d+/i.test(col0) ? col0 : `Comparison ${idx + 1}`;
        return [compNo, col1];
      }

      let condA = '';
      let condB = '';

      const matchDesc = col1.match(/\[(.*?)\s*(?:vs|v\/s|Vs|VS)\s*(.*?)\]/i);
      const matchComp = col0.match(/^(.*?)\s*(?:v\/s|vs|Vs|VS|\s+vs\s+)\s*(.*?)$/i);

      if (matchDesc) {
        condA = matchDesc[1].trim();
        condB = matchDesc[2].trim();
      } else if (matchComp) {
        condA = matchComp[1].trim();
        condB = matchComp[2].trim();
      }

      if (condA && condB) {
        return [`Comparison ${idx + 1}`, `${condA} (Test) vs ${condB} (Control)`];
      }

      const compNo = /^Comparison\s+\d+/i.test(col0) ? col0 : `Comparison ${idx + 1}`;
      return [compNo, col1];
    });
  }

  // Automate parsing tab-separated samples_described.txt if found
  if (!grp || !grp.rows || grp.rows.length === 0) {
    const samplesFile = await findFile('samples_described.txt');
    if (samplesFile) {
      try {
        console.log(`Auto-filling DGE group table from: ${samplesFile}`);
        const text = await fs.readFile(samplesFile, 'utf-8');
        const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length > 0) {
          const rows: string[][] = [];
          const headers = ['GROUP NAME', 'SAMPLE NAME'];

          lines.forEach((line) => {
            const parts = line.split('\t').map(p => p.trim()).filter(p => p.length > 0);
            if (parts.length >= 2) {
              if (parts[0].toLowerCase().startsWith('group') || parts[0].toLowerCase().startsWith('test')) {
                if (parts[0].toLowerCase() === 'group name' || parts[0].toLowerCase() === 'group') return;
              }
              rows.push([parts[0], parts[1]]);
            }
          });

          if (rows.length > 0) {
            grp = { headers, rows };
          }
        }
      } catch (err) {
        console.warn(`Error parsing samples_described.txt: ${err}`);
      }
    }
  }

  const dgeSnippet = static_snippets.dge as Record<string, unknown> | undefined;

  return {
    dge_comparison_table:
      cmp?.rows?.length ? cmp :
        (dgeSnippet?.comparison_info_table as TableData) || {
          headers: ['COMPARISON', 'DESCRIPTION'],
          rows: []
        },
    dge_group_table:
      grp?.rows?.length ? grp :
        (dgeSnippet?.group_sample_table as TableData) || {
          headers: ['GROUP NAME', 'SAMPLE NAME'],
          rows: []
        }
  };
}

async function extractFunctionalAssets(inputDir: string): Promise<Record<string, unknown>> {
  const assets: Record<string, unknown> = {
    go_results_xlsx: '',
    kegg_results_xlsx: '',
    go_results_preview: [] as unknown[],
    kegg_results_preview: [] as unknown[],
    kegg_pathway_image_src: '',
    enrichment_image_src: '',
    barplot_image_src: '',
    dotplot_image_src: '',
    enrichment_plots: [] as Array<{ comparison: string; type: string; plotType: string; src: string }>
  };

  async function findFilesRecursive(pattern: string, extensions: string[]): Promise<string[]> {
    const found: string[] = [];
    async function search(dir: string) {
      if (!(await fs.pathExists(dir))) return;
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === '.venv') continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          await search(fullPath);
        } else if (
          entry.name.toLowerCase().includes(pattern.toLowerCase()) &&
          extensions.some((ext) => entry.name.toLowerCase().endsWith(ext))
        ) {
          found.push(fullPath);
        }
      }
    }
    await search(inputDir);
    return found;
  }

  // 1. Find GO and KEGG excel files recursively
  const goFiles = await findFilesRecursive('go', ['.xlsx', '.xls']);
  goFiles.sort((a, b) => {
    const aName = path.basename(a).toLowerCase();
    const bName = path.basename(b).toLowerCase();
    const aScore = (aName.includes('enrichment') ? 2 : 0) + (aName.includes('results') ? 1 : 0);
    const bScore = (bName.includes('enrichment') ? 2 : 0) + (bName.includes('results') ? 1 : 0);
    return bScore - aScore;
  });

  if (goFiles.length) {
    assets.go_results_xlsx = goFiles[0];
    try {
      const wb = XLSX.readFile(goFiles[0]);
      const data = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 }) as unknown[][];
      assets.go_results_preview = data.slice(0, 16); // slice 16 to get top 15 rows + header
    } catch { /* ignore */ }
  }

  const pathwayDirCandidates = [
    path.join(inputDir, '07_Significant_DGE_pathways'),
    path.join(inputDir, '07_significant_dge_pathways'),
    path.join(inputDir, '07_Significant_Pathways'),
    path.join(inputDir, '07_significant_pathways'),
    path.join(inputDir, '07_Pathways'),
    path.join(inputDir, '07_pathways'),
    path.join(inputDir, 'pathways')
  ];

  let keggFiles: string[] = [];
  for (const cand of pathwayDirCandidates) {
    if (await fs.pathExists(cand)) {
      const files = await findExcelFiles(cand, (n) => n.toLowerCase().includes('kegg') && (n.endsWith('.xlsx') || n.endsWith('.xls')));
      keggFiles.push(...files);
      if (keggFiles.length === 0) {
        const anyExcel = await findExcelFiles(cand, (n) => n.endsWith('.xlsx') || n.endsWith('.xls'));
        keggFiles.push(...anyExcel);
      }
      if (keggFiles.length > 0) break;
    }
  }

  keggFiles.sort((a, b) => {
    const aName = path.basename(a).toLowerCase();
    const bName = path.basename(b).toLowerCase();

    const aIn07 = a.includes('07_Significant_DGE_pathways') ? 1 : 0;
    const bIn07 = b.includes('07_Significant_DGE_pathways') ? 1 : 0;
    if (aIn07 !== bIn07) return bIn07 - aIn07;

    const aComp = aName.match(/comparison_(\d+)/i);
    const bComp = bName.match(/comparison_(\d+)/i);
    if (aComp && bComp) {
      return parseInt(aComp[1], 10) - parseInt(bComp[1], 10);
    }

    const aScore = (aName.includes('enrichment') ? 2 : 0) + (aName.includes('results') ? 1 : 0);
    const bScore = (bName.includes('enrichment') ? 2 : 0) + (bName.includes('results') ? 1 : 0);
    if (aScore !== bScore) return bScore - aScore;

    return aName.localeCompare(bName);
  });

  if (keggFiles.length) {
    assets.kegg_results_xlsx = keggFiles[0];
    try {
      const wb = XLSX.readFile(keggFiles[0]);
      const data = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 }) as unknown[][];
      assets.kegg_results_preview = data; // use the whole table instead of top 15 rows
    } catch { /* ignore */ }
  }

  // 2. Find KEGG representative pathway image
  let pathwayImgDir = '';
  for (const cand of pathwayDirCandidates) {
    if (await fs.pathExists(cand)) {
      pathwayImgDir = cand;
      break;
    }
  }

  let keggPathwayImg: string | null = null;
  const pathwayImages: string[] = [];
  if (pathwayImgDir) {
    async function searchImages(dir: string) {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          await searchImages(fullPath);
        } else if (/\.(png|jpg|jpeg|svg)$/i.test(entry.name)) {
          pathwayImages.push(fullPath);
        }
      }
    }
    await searchImages(pathwayImgDir).catch(() => { });
    if (pathwayImages.length > 0) {
      pathwayImages.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
      keggPathwayImg = pathwayImages[0];
    }
  }

  if (keggPathwayImg) {
    assets.kegg_pathway_image_src = keggPathwayImg;
  }

  const pathways_all: any[] = [];
  for (const f of keggFiles) {
    const filename = path.basename(f).toLowerCase();
    let comparison = 'Comparison';
    const compMatch = filename.match(/comparison_?(\d+)/i) || filename.match(/c(\d+)/i);
    if (compMatch) {
      comparison = `Comparison ${compMatch[1]}`;
    }
    
    let data: any[] = [];
    try {
      const workbook = XLSX.readFile(f);
      data = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 1 });
    } catch {}

    let compImage = '';
    if (pathwayImgDir && pathwayImages.length > 0) {
      const matchImg = pathwayImages.find(img => {
        const imgName = path.basename(img).toLowerCase();
        const parentName = path.basename(path.dirname(img)).toLowerCase();
        const compStr = comparison.toLowerCase().replace(' ', '_');
        return imgName.includes(compStr) || parentName.includes(compStr);
      });
      if (matchImg) compImage = matchImg;
      else compImage = pathwayImages[0];
    }

    pathways_all.push({
      comparison,
      results: data,
      image_src: compImage
    });
  }
  assets.pathways_all = pathways_all;

  // 3. Find enrichment barplots and dotplots recursively
  const allPngs = await findFilesRecursive('', ['.png', '.jpg', '.jpeg', '.svg']);
  const enrichment_plots: Array<{ comparison: string; type: string; plotType: string; src: string }> = [];

  for (const imgPath of allPngs) {
    const filename = path.basename(imgPath).toLowerCase();
    const fullLower = imgPath.toLowerCase();
    const isBarplot = filename.includes('barplot') || fullLower.includes('barplot');
    const isDotplot = filename.includes('dotplot') || fullLower.includes('dotplot');
    if (isBarplot || isDotplot) {
      let comparison = 'Comparison';
      const compMatch = fullLower.match(/(?:comparison_?|comp_?|c)(\d+)_sig_(up|down)/i) || filename.match(/c\d+_sig_(up|down)/i);
      if (compMatch) {
        comparison = compMatch[0].toUpperCase();
      } else {
        const simpleComp = fullLower.match(/(?:comparison_?|comp_?|c)(\d+)/i) || filename.match(/c\d+/i);
        const upDown = (fullLower.includes('up') && !fullLower.includes('group')) ? 'Sig_up' : fullLower.includes('down') ? 'Sig_down' : '';
        const cNum = simpleComp ? simpleComp[1] || simpleComp[0].replace(/\D/g, '') : '';
        comparison = cNum ? `C${cNum}_${upDown}` : filename.split('_')[0];
      }
      const type = (fullLower.includes('kegg') || filename.includes('kegg')) ? 'KEGG' : (fullLower.includes('go') || filename.includes('go')) ? 'GO' : 'Enrichment';
      const plotType = isBarplot ? 'barplot' : 'dotplot';
      enrichment_plots.push({
        comparison,
        type,
        plotType,
        src: imgPath
      });
    }
  }

  enrichment_plots.sort((a, b) => {
    if (a.comparison !== b.comparison) return a.comparison.localeCompare(b.comparison);
    if (a.type !== b.type) return a.type.localeCompare(b.type);
    return a.plotType.localeCompare(b.plotType);
  });

  assets.enrichment_plots = enrichment_plots;

  // 4. Parse enrichment results CSV/XLSX for interactive explorer
  const allEnrichmentFiles = await findFilesRecursive('', ['.csv', '.xlsx', '.xls']);
  const enrichment_data: Array<{ comparison: string; type: string; direction: string; results: any[] }> = [];

  for (const filePath of allEnrichmentFiles) {
    const filename = path.basename(filePath).toLowerCase();
    if (filename.includes('enrichment_results') && !filename.startsWith('~')) {
      let comparison = 'Comparison';
      const compMatch = filename.match(/c\d+_sig_(up|down)/i) || filename.match(/c\d+/i);
      if (compMatch) {
        comparison = compMatch[0].split('_')[0].toUpperCase();
      }
      
      const direction = filename.includes('up') ? 'Up' : filename.includes('down') ? 'Down' : '';
      const type = filename.includes('kegg') ? 'KEGG' : filename.includes('go') ? 'GO' : 'Enrichment';

      try {
        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let data = XLSX.utils.sheet_to_json(sheet) as any[];
        
        // Take top 20 by p.adjust or qvalue, ensuring required fields exist
        data = data.filter(r => r.Description && r.Count).sort((a, b) => {
          const pA = a['p.adjust'] || a['qvalue'] || a['pvalue'] || 1;
          const pB = b['p.adjust'] || b['qvalue'] || b['pvalue'] || 1;
          return pA - pB;
        }).slice(0, 20);

        enrichment_data.push({
          comparison,
          type,
          direction,
          results: data
        });
      } catch (e) {
        console.warn(`Failed to parse enrichment results from ${filePath}`, e);
      }
    }
  }

  // Sort enrichment_data identically
  enrichment_data.sort((a, b) => {
    if (a.comparison !== b.comparison) return a.comparison.localeCompare(b.comparison);
    if (a.type !== b.type) return a.type.localeCompare(b.type);
    return a.direction.localeCompare(b.direction);
  });

  assets.enrichment_data = enrichment_data;

  // Set representative barplot and dotplot
  const barplot = enrichment_plots.find((p) => p.plotType === 'barplot');
  const dotplot = enrichment_plots.find((p) => p.plotType === 'dotplot');
  if (barplot) assets.barplot_image_src = barplot.src;
  if (dotplot) assets.dotplot_image_src = dotplot.src;

  const enrich = [
    ...(await findFilesRecursive('enrich', ['.png', '.jpg', '.jpeg', '.svg'])),
    ...(await findFilesRecursive('dotplot', ['.png', '.jpg', '.jpeg', '.svg']))
  ];
  if (enrich.length) assets.enrichment_image_src = enrich[0];

  return assets;
}

async function extractPcaAndCorrelationAssets(inputDir: string): Promise<{
  pca_plots: Array<{ src: string; title: string }>;
  correlation_plots: Array<{ src: string; title: string }>;
  correlation_folder_name?: string;
  pca_folder_name?: string;
}> {
  const pca_plots: Array<{ src: string; title: string }> = [];
  const correlation_plots: Array<{ src: string; title: string }> = [];
  let correlation_folder_name: string | undefined = undefined;
  let pca_folder_name: string | undefined = undefined;

  const candidateDirs = [
    inputDir,
    path.join(inputDir, 'Data_deliverables'),
    path.join(inputDir, 'data_deliverables')
  ];

  for (const baseDir of candidateDirs) {
    if (!(await fs.pathExists(baseDir))) continue;
    const entries = await fs.readdir(baseDir, { withFileTypes: true }).catch(() => []);
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const dirName = entry.name.toLowerCase();
      const fullPath = path.join(baseDir, entry.name);

      const isCorrDir =
        dirName.includes('pearson') ||
        dirName.includes('spearman') ||
        dirName.includes('correlation') ||
        dirName.includes('corelation') ||
        /corr?elation/i.test(dirName);

      const isPcaDir = dirName.includes('pca') || dirName.includes('pcoa');

      if (isCorrDir && !correlation_folder_name) {
        correlation_folder_name = entry.name;
      }
      if (isPcaDir && !pca_folder_name) {
        pca_folder_name = entry.name;
      }

      if (isCorrDir || isPcaDir) {
        const files = await fs.readdir(fullPath).catch(() => []);
        for (const file of files) {
          const lowerFile = file.toLowerCase();
          const isImage = /\.(png|jpg|jpeg|svg)$/i.test(file);
          const isPdf = lowerFile.endsWith('.pdf');

          if (isImage || isPdf) {
            // Classify by filename first
            if (
              lowerFile.includes('pearson') ||
              lowerFile.includes('spearman') ||
              lowerFile.includes('correlation') ||
              lowerFile.includes('corelation') ||
              /corr?elation/i.test(lowerFile)
            ) {
              let title = 'Correlation Heatmap';
              if (lowerFile.includes('pearson')) {
                title = 'Pearson Correlation Heatmap';
              } else if (lowerFile.includes('spearman')) {
                title = 'Spearman Correlation Heatmap';
              }
              if (isPdf) title += ' (PDF)';

              if (!correlation_plots.some(p => p.src.endsWith(file))) {
                correlation_plots.push({
                  src: path.join(fullPath, file),
                  title
                });
              }
            } else if (lowerFile.includes('pca') || lowerFile.includes('pcoa')) {
              let title = 'PCA Plot';
              if (lowerFile.includes('pcoa')) {
                title = 'PCoA Plot';
              }
              if (isPdf) title += ' (PDF)';

              if (!pca_plots.some(p => p.src.endsWith(file))) {
                pca_plots.push({
                  src: path.join(fullPath, file),
                  title
                });
              }
            } else {
              // Fallback to directory name classification
              if (isPcaDir) {
                let title = isPdf ? 'PCA Plot (PDF)' : 'PCA Plot';
                if (dirName.includes('pcoa')) {
                  title = isPdf ? 'PCoA Plot (PDF)' : 'PCoA Plot';
                }
                if (!pca_plots.some(p => p.src.endsWith(file))) {
                  pca_plots.push({
                    src: path.join(fullPath, file),
                    title
                  });
                }
              } else {
                let title = isPdf ? 'Correlation Heatmap (PDF)' : 'Correlation Heatmap';
                if (!correlation_plots.some(p => p.src.endsWith(file))) {
                  correlation_plots.push({
                    src: path.join(fullPath, file),
                    title
                  });
                }
              }
            }
          }
        }
      }
    }
  }

  // Sort correlation plots so Pearson comes first, then Spearman
  correlation_plots.sort((a, b) => {
    if (a.title.includes('Pearson') && !b.title.includes('Pearson')) return -1;
    if (!a.title.includes('Pearson') && b.title.includes('Pearson')) return 1;
    return a.title.localeCompare(b.title);
  });

  // Deduplicate and filter PDF if PNG/image exists for the same base name
  const filterPdfsIfImageExists = (plots: Array<{ src: string; title: string }>) => {
    const images = plots.filter(p => /\.(png|jpg|jpeg|svg)$/i.test(p.src));
    const pdfs = plots.filter(p => p.src.endsWith('.pdf'));
    const filteredPdfs = pdfs.filter(pdf => {
      const pdfBase = path.basename(pdf.src, '.pdf').toLowerCase();
      return !images.some(img => {
        const imgExt = path.extname(img.src);
        const imgBase = path.basename(img.src, imgExt).toLowerCase();
        return imgBase === pdfBase || imgBase.includes(pdfBase) || pdfBase.includes(imgBase);
      });
    });
    return [...images, ...filteredPdfs];
  };

  return {
    pca_plots: filterPdfsIfImageExists(pca_plots),
    correlation_plots: filterPdfsIfImageExists(correlation_plots),
    correlation_folder_name,
    pca_folder_name
  };
}

async function getDeliverablesTree(inputDir: string): Promise<string> {
  const possibleDirs = [
    inputDir,
    path.join(inputDir, 'deliverables'),
    path.join(inputDir, '00_deliverables'),
    path.join(inputDir, 'data_deliverables'),
    path.join(inputDir, 'Data_deliverables'),
    path.join(inputDir, 'Data_Deliverables'),
  ];

  for (const dir of possibleDirs) {
    for (const readmeFile of ['Readme.txt', 'README.txt', 'readme.txt']) {
      const readmePath = path.join(dir, readmeFile);
      if (await fs.pathExists(readmePath)) {
        try {
          const content = (await fs.readFile(readmePath, 'utf-8')).trim();
          if (content) return content;
        } catch { /* ignore */ }
      }
    }
  }

  // Fallback: search recursively for Readme.txt anywhere in inputDir
  try {
    const foundReadme = await findFileCaseInsensitiveRecursive(inputDir, /^readme\.txt$/i, 3);
    if (foundReadme && (await fs.pathExists(foundReadme))) {
      const content = (await fs.readFile(foundReadme, 'utf-8')).trim();
      if (content) return content;
    }
  } catch { /* ignore */ }

  return buildDeliverablesTreeFromFS(inputDir);
}

async function buildDeliverablesTreeFromFS(inputDir: string, maxDepth = 4): Promise<string> {
  const out: string[] = [`${path.basename(inputDir)}/`];

  async function walk(dir: string, depth: number) {
    if (depth >= maxDepth) return;
    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      const dirs = entries.filter((e) => e.isDirectory()).sort((a, b) => a.name.localeCompare(b.name));
      const files = entries.filter((e) => e.isFile() && !e.name.startsWith('.')).sort((a, b) => a.name.localeCompare(b.name));
      for (const d of dirs) {
        const rel = path.relative(inputDir, path.join(dir, d.name));
        out.push(`${'  '.repeat(rel.split(path.sep).length)}${d.name}/`);
        await walk(path.join(dir, d.name), depth + 1);
      }
      for (const f of files.slice(0, 25)) {
        const rel = path.relative(inputDir, path.join(dir, f.name));
        out.push(`${'  '.repeat(rel.split(path.sep).length)}${f.name}`);
      }
    } catch { /* ignore */ }
  }

  await walk(inputDir, 0);
  return out.join('\n');
}

async function findComponentAsset(componentsDir: string, assetName: string | string[]): Promise<string> {
  const names = Array.isArray(assetName) ? assetName : [assetName];
  for (const name of names) {
    const assetPath = path.join(componentsDir, name);
    if (await fs.pathExists(assetPath)) return assetPath;
  }
  return '';
}

export interface WetLabNotes {
  rna_isolation_qc: string;
  library_preparation: string;
  library_qc?: string;
  cluster_generation: string;
  conclusions: string[];
}

export async function parseWetLabNotes(filePath: string): Promise<WetLabNotes> {
  const defaultNotes: WetLabNotes = {
    rna_isolation_qc: 'RNA sample was extracted from tissue sample using QIAGEN RNeasy mini kit (CAT.NO:74106). RNA quantity was measured using Qubit® 4.0 fluorometer and quality were analyzed by using 1% agarose gel.',
    library_preparation: 'The paired-end sequencing library was prepared using NEBNext® Ultra™ RNA Library Prep Kit for Illumina. (NEB #E7770). The library preparation process was initiated with 100 ng input. Ribosomal RNA was removed using depletion was carried out using ribodepletion kit KAPA RNA HyperPrep Kit with RiboErase (HMR), Cat no: KK8561) as per user manual. Ribo-depleted RNA was subjected to fragmentation, first & second-strand cDNA synthesis, end-repair, 3´ adapter ligation, selective enrichment of adapter-ligated DNA fragments through PCR amplification, followed by validation of Library on Agilent 4150 tape station. The final library was pooled with other samples, denatured & loaded on to flow cell. On the flowcell, cluster generation & sequencing was performed using Illumina Novaseq X plus platform to generate 2×150bp paired-end (PE) reads.',
    cluster_generation: 'After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.',
    conclusions: [
      'The libraries were prepared from the samples by KAPA mRNA HyperPrep Kit for Illumina (CAT #KK8581).',
      'The average size of libraries is in range of 330bp to 360bp* for all samples.',
      'The libraries will be sequenced on Illumina Novaseq X Plus platform using 2-x 150 bp chemistry to generate ~06GB/Sample.'
    ]
  };

  // Try .docx first, then fall back to .txt
  const docxPath = filePath.replace(/\.txt$/i, '.docx');
  const hasDocx = await fs.pathExists(docxPath);
  const hasTxt = await fs.pathExists(filePath);

  if (!hasDocx && !hasTxt) {
    return defaultNotes;
  }

  // --- Parse .docx using mammoth raw text (no markdown escaping issues) ---
  if (hasDocx) {
    try {
      const buf = await fs.readFile(docxPath);
      // extractRawText gives clean plain text — no backslash escaping like convertToMarkdown
      const result = await mammoth.extractRawText({ buffer: buf });
      const rawText = result.value;

      // The docx has Word Heading 1 paragraphs as section names.
      // In raw text they appear as standalone lines (preceded/followed by blank lines).
      // We detect them by looking for known heading keywords on their own line.
      const HEADING_PATTERNS: Array<{ key: string; pattern: RegExp }> = [
        { key: 'rna_isolation', pattern: /^RNA Isolation/i },
        { key: 'library_preparation', pattern: /^Library Preparation/i },
        { key: 'cluster_generation', pattern: /^Cluster Generation/i },
        { key: 'conclusions', pattern: /^(Conclusions?|Wet Lab Inferences?|Inferences?)/i },
        // Skip document title / intro paragraphs
        { key: '_title', pattern: /^NGS Wet Lab Notes/i },
        { key: '_intro', pattern: /^This document contains/i },
      ];

      const sections: Record<string, string> = {};
      let currentSection = '';
      let currentContent: string[] = [];

      for (const line of rawText.split(/\r?\n/)) {
        const trimmed = line.trim();
        // Check if this line is a heading
        const match = HEADING_PATTERNS.find(h => h.pattern.test(trimmed));
        if (match) {
          if (currentSection && !currentSection.startsWith('_')) {
            sections[currentSection] = currentContent.join('\n').trim();
          }
          currentSection = match.key;
          currentContent = [];
        } else {
          currentContent.push(line);
        }
      }
      if (currentSection && !currentSection.startsWith('_')) {
        sections[currentSection] = currentContent.join('\n').trim();
      }

      const rna_isolation_qc = sections['rna_isolation'] || defaultNotes.rna_isolation_qc;
      const library_preparation = sections['library_preparation'] || defaultNotes.library_preparation;
      const cluster_generation = sections['cluster_generation'] || defaultNotes.cluster_generation;

      let conclusions = defaultNotes.conclusions;
      if (sections['conclusions']) {
        const bullets = sections['conclusions'].split('\n')
          .map(l => l.trim())
          .filter(l => l.length > 0)
          .map(l => l.replace(/^[-*•]\s*/, ''));
        if (bullets.length > 0) {
          conclusions = bullets;
        }
      }

      console.log(chalk.green(`Loaded wet lab notes from: ${path.basename(docxPath)}`));
      return { rna_isolation_qc, library_preparation, cluster_generation, conclusions };
    } catch (e) {
      console.warn(chalk.yellow('Warning: could not parse wet_lab_notes.docx, trying .txt'), e);
    }
  }


  // --- Parse legacy .txt format ---
  if (!hasTxt) return defaultNotes;

  try {
    const text = await fs.readFile(filePath, 'utf-8');
    const sections: Record<string, string> = {};
    let currentSection = '';
    let currentContent: string[] = [];

    const lines = text.split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        if (currentSection) {
          sections[currentSection] = currentContent.join('\n').trim();
        }
        currentSection = trimmed.slice(1, -1).toLowerCase().replace(/[^a-z0-9]+/g, '_');
        currentContent = [];
      } else {
        currentContent.push(line);
      }
    }
    if (currentSection) {
      sections[currentSection] = currentContent.join('\n').trim();
    }

    const rna_key = Object.keys(sections).find(k => k.includes('rna') || k.includes('isolation') || k.includes('qc'));
    const lib_key = Object.keys(sections).find(k => k.includes('library') || k.includes('prep'));
    const clust_key = Object.keys(sections).find(k => k.includes('cluster') || k.includes('seq') || k.includes('generation'));
    const conc_key = Object.keys(sections).find(k => k.includes('conclusion'));

    const rna_isolation_qc = rna_key && sections[rna_key] ? sections[rna_key] : defaultNotes.rna_isolation_qc;
    const library_preparation = lib_key && sections[lib_key] ? sections[lib_key] : defaultNotes.library_preparation;
    const cluster_generation = clust_key && sections[clust_key] ? sections[clust_key] : defaultNotes.cluster_generation;

    let conclusions = defaultNotes.conclusions;
    if (conc_key && sections[conc_key]) {
      const bullets = sections[conc_key].split('\n')
        .map(l => l.trim())
        .filter(l => l.length > 0)
        .map(l => l.replace(/^[-*•]\s*/, ''));
      if (bullets.length > 0) {
        conclusions = bullets;
      }
    }

    console.log(chalk.green(`Loaded wet lab notes from: ${path.basename(filePath)}`));
    return { rna_isolation_qc, library_preparation, cluster_generation, conclusions };
  } catch (e) {
    console.warn('Warning: could not parse wet_lab_notes.txt, using defaults', e);
    return defaultNotes;
  }
}


export async function updateProjectData(
  inputDir: string,
  cachedData: ProjectData,
  updateFolder: string,
  metadataOverride?: Record<string, string>,
  templateName?: string
): Promise<ProjectData> {
  const config = await loadConfig();
  console.log(chalk.blue(`Targeted update for folder: ${updateFolder}`));
  
  if (updateFolder.includes('05_differential_expression_analysis')) {
    // 1. DGE Combined Data
    const thresholds = (config as any)?.dge_thresholds || { fdr: 0.05, log2fc: 1.0 };
    const dgeCombined = await getDGECombinedData(inputDir, thresholds);
    cachedData.diff_expr_stats = dgeCombined.stats;
    cachedData.dge_chart_labels = dgeCombined.labels;
    cachedData.dge_chart_up = dgeCombined.up_counts;
    cachedData.dge_chart_down = dgeCombined.down_counts;
    cachedData.dge_figures = dgeCombined.figures;

    // 2. DGE Comparison tables
    const tables = await getDGEComparisonTables(inputDir, cachedData.static_snippets as Record<string, unknown>, metadataOverride);
    cachedData.dge_comparison_table = tables.dge_comparison_table;
    cachedData.dge_group_table = tables.dge_group_table;
    
    // 3. Functional Assets (GO/KEGG)
    cachedData.func_assets = await extractFunctionalAssets(inputDir);

    // 4. LncRNA logic
    const dgeDirLncRNA = path.join(inputDir, '05_differential_expression_analysis');
    cachedData.isLncRNA = (await fs.pathExists(path.join(dgeDirLncRNA, 'lncRNA'))) || (await fs.pathExists(path.join(inputDir, 'Data_deliverables', '05_differential_expression_analysis', 'lncRNA')));
  } else if (updateFolder.includes('04_transcript_assembly')) {
    cachedData.assembly_stats = await getAssemblyStats(inputDir, config);
  } else if (updateFolder.includes('03_mapping_statistics')) {
    cachedData.mapping_stats = await getMappingStats(inputDir, config);
  } else if (updateFolder.includes('01_raw_data_and_sequencing_statistics')) {
    cachedData.sequencing_stats = await getSequencingStats(inputDir, config);
    cachedData.raw_sequencing_table = await getRawSequencingTable(inputDir);
  } else {
    console.warn(chalk.yellow(`Warning: No targeted update logic defined for folder ${updateFolder}. Proceeding with cache.`));
  }

  return cachedData;
}
