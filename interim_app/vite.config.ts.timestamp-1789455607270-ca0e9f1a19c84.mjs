// interim_app/vite.config.ts
import { defineConfig } from "file:///C:/Users/pooja/Documents/nodreport/node_modules/vitest/dist/config.js";
import react from "file:///C:/Users/pooja/Documents/nodreport/interim_app/node_modules/.pnpm/@vitejs+plugin-react@5.2.0__6412f84c2b3b5f71945a47a4b77421c2/node_modules/@vitejs/plugin-react/dist/index.js";
import path9 from "path";

// src/api.ts
import fs8 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/fs-extra/lib/index.js";
import path8 from "path";
import XLSX2 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/xlsx/xlsx.js";
import { execSync } from "child_process";

// src/reportGenerator.ts
import { launch } from "file:///C:/Users/pooja/Documents/nodreport/node_modules/puppeteer/lib/esm/puppeteer/puppeteer.js";
import ejs from "file:///C:/Users/pooja/Documents/nodreport/node_modules/ejs/lib/ejs.js";
import fs7 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/fs-extra/lib/index.js";
import path7 from "path";
import {
  Document,
  Paragraph,
  Packer,
  AlignmentType,
  HeadingLevel,
  TextRun,
  Table,
  TableRow,
  TableCell,
  BorderStyle,
  WidthType,
  ImageRun,
  PageBreak,
  Header,
  Footer,
  SimpleField,
  TableOfContents
} from "file:///C:/Users/pooja/Documents/nodreport/node_modules/docx/build/index.mjs";
import ora from "file:///C:/Users/pooja/Documents/nodreport/node_modules/ora/index.js";

// src/dataParser.ts
import fs5 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/fs-extra/lib/index.js";
import path5 from "path";
import XLSX from "file:///C:/Users/pooja/Documents/nodreport/node_modules/xlsx/xlsx.js";
import chalk from "file:///C:/Users/pooja/Documents/nodreport/node_modules/chalk/source/index.js";
import mammoth from "file:///C:/Users/pooja/Documents/nodreport/node_modules/mammoth/lib/index.js";

// src/config.ts
import fs2 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/fs-extra/lib/index.js";

// src/paths.ts
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
var __vite_injected_original_import_meta_url = "file:///C:/Users/pooja/Documents/nodreport/src/paths.ts";
var __filename = fileURLToPath(__vite_injected_original_import_meta_url);
var __dirname2 = path.dirname(__filename);
var PACKAGE_ROOT = path.join(__dirname2, "..");
var INTERIM_APP_DIR = path.join(PACKAGE_ROOT, "interim_app");
var DEFAULT_TEMPLATE = "report-comprehensive-refactored";
function getTemplateDir() {
  return path.join(PACKAGE_ROOT, "templates");
}
function getInterimTemplateDir() {
  const interimDir = path.join(INTERIM_APP_DIR, "templates");
  if (fs.existsSync(interimDir)) return interimDir;
  return path.join(PACKAGE_ROOT, "templates");
}
function getConfigPath() {
  return path.join(PACKAGE_ROOT, "config.yaml");
}
function getStaticContentPath() {
  return path.join(PACKAGE_ROOT, "report_static_content.json");
}
function getComponentsDir() {
  return path.join(PACKAGE_ROOT, "components");
}
function getAssetsDir() {
  return path.join(PACKAGE_ROOT, "assets");
}
function getWetLabNotesDocx(projectDir) {
  if (projectDir) {
    const local = path.join(projectDir, "wet_lab_notes.docx");
    if (fs.existsSync(local)) return local;
  }
  const interimDefault = path.join(INTERIM_APP_DIR, "wet_lab_notes.docx");
  if (fs.existsSync(interimDefault)) return interimDefault;
  return path.join(PACKAGE_ROOT, "wet_lab_notes.docx");
}

// src/config.ts
var DEFAULT_CONFIG = {
  column_mapping: {
    raw_stats: {
      sample_col: ["Sample", "SampleID", "Sample Name", "file", "Sample_Name", "Filename"],
      reads_r1_col: ["Total Reads in R1", "Total_Reads_R1", "Total Reads R1", "Read1_Count"],
      reads_r2_col: ["Total Reads in R2", "Total_Reads_R2", "Total Reads R2", "Read2_Count"],
      reads_col: ["Total Reads (R1+R2)", "Total_Reads", "Total Reads(R1+R2)", "Total Reads", "num_seqs", "Total_Read_Count"],
      bases_col: ["Total_Bases", "Total Bases (R1+R2)", "Total Bases", "Total_Base_Count"],
      gb_col: ["Data (GB)", "Total_Data_GB", "Total Data(GB)", "Data(GB)", "Total_Data_in_GB"],
      q30_col: ["Q30", "Q30_Percent", "%Q30", "Q30_Rate"],
      gc_col: ["GC%", "GC", "GC_Content", "GC_Percent"]
    },
    mapping_stats: {
      sample_col: ["sample", "Sample", "Sample Name", "SampleID", "Sample_Name"],
      total_reads_col: ["total reads", "Total Reads", "Total Clean Reads", "Total_Reads", "ReadCount"],
      mapped_reads_col: ["mapped reads", "Mapped Reads", "No. of Mapped reads", "Mapped_Reads", "No_of_Mapped_reads"],
      pct_mapped_col: ["mapped reads %", "% Mapped", "% of mapped reads", "Percent_Mapped", "Mapped_Percent"],
      unique_reads_col: ["uniquely mapped", "uniquely mapped reads", "Uniquely Mapped", "Uniquely_Mapped_Reads"],
      pct_unique_col: ["unique%", "% Unique", "% uniquely mapped reads", "Percent_Unique", "Unique_Percent"]
    },
    assembly_stats: {
      sample_col: ["Sample", "Sample Name", "sample"],
      transcripts_col: ["Number of Transcripts", "Transcripts"],
      total_bp_col: ["Total (bp)", "Total bp", "Total Bases"],
      mean_size_col: ["Mean Size", "Mean Transcript Size"],
      max_size_col: ["Max Size", "Max Transcript Size", "Max Size (bp)", "Max transcript size (bp)", "Max size (bp)", "max_size"]
    },
    dge_stats: {
      fc_col: ["logfc", "log2fc", "log2foldchange", "logfoldchange", "lfc"],
      p_col: ["padj", "adjp", "adjpval", "fdr", "qvalue", "qval", "pvalue", "pval"],
      cpm_col: ["logcpm", "log_cpm"],
      mean_col: ["basemean", "aveexpr"]
    },
    pathway_stats: {
      level1_col: ["level1", "level1category", "category", "class"],
      level2_col: ["level2", "pathway", "Pathway", "Pathway Name"],
      count_col: ["count", "Count", "Gene Count", "genes"]
    }
  },
  qc_thresholds: {
    mapping_rate: 70,
    q30_rate: 80,
    min_reads: 5e6
  },
  dge_thresholds: {
    fdr: 0.05,
    log2fc: 1
  },
  required_directories: [
    "01_Raw_Data",
    "02_reference_genome_and_gff",
    "05_differential_expression_analysis",
    "06_Significant_DGE_GO"
  ],
  optional_directory_groups: {
    mapping: ["03_Mapping", "01_Raw_Data"],
    assembly: ["04_transcript_assembly_gtf", "03_transcript_assembly_gtf", "04_transcript_sequences_fasta"]
  },
  notifications: {
    enabled: false,
    webhook_url: ""
  }
};
var cachedConfig = null;
function parseSimpleYaml(text) {
  const root = {};
  const stack = [{ indent: -1, obj: root }];
  const lines = text.split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.replace(/\t/g, "  ");
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const indent = line.search(/\S/);
    const trimmed = line.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop();
    }
    const parent = stack[stack.length - 1].obj;
    if (trimmed.startsWith("- ")) {
      const val = parseYamlValue(trimmed.slice(2).trim());
      const lastKey = Object.keys(parent).pop();
      if (!lastKey) continue;
      const arr = parent[lastKey];
      if (!Array.isArray(arr)) {
        parent[lastKey] = [val];
      } else {
        arr.push(val);
      }
      continue;
    }
    const colon = trimmed.indexOf(":");
    if (colon === -1) continue;
    const key = trimmed.slice(0, colon).trim();
    const rest = trimmed.slice(colon + 1).trim();
    if (rest === "") {
      const child = {};
      parent[key] = child;
      stack.push({ indent, obj: child });
    } else if (rest.startsWith("[") && rest.endsWith("]")) {
      parent[key] = rest.slice(1, -1).split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
    } else {
      parent[key] = parseYamlValue(rest);
    }
  }
  return root;
}
function parseYamlValue(v) {
  if (v === "true") return true;
  if (v === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return v.replace(/^["']|["']$/g, "");
}
function deepMerge(base, patch) {
  const out = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    if (v && typeof v === "object" && !Array.isArray(v) && typeof base[k] === "object") {
      out[k] = deepMerge(
        base[k],
        v
      );
    } else if (v !== void 0) {
      out[k] = v;
    }
  }
  return out;
}
async function loadConfig() {
  if (cachedConfig) return cachedConfig;
  const configPath = getConfigPath();
  if (!await fs2.pathExists(configPath)) {
    cachedConfig = DEFAULT_CONFIG;
    return cachedConfig;
  }
  try {
    const text = await fs2.readFile(configPath, "utf-8");
    const parsed = parseSimpleYaml(text);
    cachedConfig = deepMerge(
      DEFAULT_CONFIG,
      parsed
    );
    if (!cachedConfig.required_directories?.length) {
      cachedConfig.required_directories = DEFAULT_CONFIG.required_directories;
    }
    if (!cachedConfig.dge_thresholds) {
      cachedConfig.dge_thresholds = DEFAULT_CONFIG.dge_thresholds;
    }
    if (!cachedConfig.optional_directory_groups || !Array.isArray(cachedConfig.optional_directory_groups.mapping)) {
      cachedConfig.optional_directory_groups = DEFAULT_CONFIG.optional_directory_groups;
    }
    for (const key of Object.keys(DEFAULT_CONFIG.column_mapping)) {
      const targetMap = cachedConfig.column_mapping[key];
      const defaultMap = DEFAULT_CONFIG.column_mapping[key];
      if (!targetMap) {
        cachedConfig.column_mapping[key] = defaultMap;
      } else {
        for (const subKey of Object.keys(defaultMap)) {
          const val = targetMap[subKey];
          if (!Array.isArray(val)) {
            targetMap[subKey] = defaultMap[subKey];
          } else {
            targetMap[subKey] = Array.from(/* @__PURE__ */ new Set([...defaultMap[subKey], ...val]));
          }
        }
      }
    }
  } catch {
    cachedConfig = DEFAULT_CONFIG;
  }
  return cachedConfig;
}

// src/columnUtils.ts
function normCol(c) {
  return c.toLowerCase().replace(/%/g, "pct").replace(/[^a-z0-9]+/g, "");
}
function asFloat(v) {
  if (v === null || v === void 0) return null;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const s = String(v).trim().replace(/,/g, "");
  if (s === "" || /^(na|nan|none|null)$/i.test(s)) return null;
  const f = parseFloat(s);
  return Number.isNaN(f) ? null : f;
}
function asInt(v) {
  const f = asFloat(v);
  return f === null ? null : Math.round(f);
}
function pickColumn(row, aliases) {
  if (!row || aliases.length === 0) return void 0;
  const normMap = {};
  for (const col of Object.keys(row)) {
    normMap[normCol(col)] = col;
  }
  for (const alias of aliases) {
    const key = normMap[normCol(alias)];
    if (key !== void 0 && row[key] !== void 0 && row[key] !== "") {
      return row[key];
    }
  }
  for (const alias of aliases) {
    const nc = normCol(alias);
    const matchedKey = Object.keys(row).find((c) => {
      const nKey = normCol(c);
      if ((nc.includes("r1") || nc.includes("r2")) && nKey.includes("r1r2")) {
        return false;
      }
      return nKey.includes(nc);
    });
    if (matchedKey !== void 0 && row[matchedKey] !== void 0 && row[matchedKey] !== "") {
      return row[matchedKey];
    }
  }
  return void 0;
}
function findColumn(data, aliases) {
  if (!data?.length) return null;
  const columns = Object.keys(data[0]);
  const normMap = {};
  for (const col of columns) {
    normMap[normCol(col)] = col;
  }
  for (const alias of aliases) {
    const nc = normCol(alias);
    if (nc in normMap) return normMap[nc];
  }
  for (const alias of aliases) {
    const nc = normCol(alias);
    const found = columns.find((c) => normCol(c).includes(nc));
    if (found) return found;
  }
  return null;
}
function downsample(points, maxPoints = 8e3) {
  if (!points || points.length <= maxPoints) return points;
  const step = Math.max(1, Math.floor(points.length / maxPoints));
  const result = [];
  for (let i = 0; i < points.length; i += step) {
    result.push(points[i]);
  }
  return result;
}

// src/gtfParser.ts
import fs3 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/fs-extra/lib/index.js";
import { createReadStream } from "fs";
import { createInterface } from "readline";
import path2 from "path";
var MAX_FULL_READ_BYTES = 64 * 1024 * 1024;
function extractAttr(attrs, key) {
  const gff3Pattern = new RegExp(`${key}=([^;]+)`);
  const gff3Match = attrs.match(gff3Pattern);
  if (gff3Match) return gff3Match[1].replace(/"/g, "");
  const idx = attrs.indexOf(key);
  if (idx === -1) return "";
  const firstQuote = attrs.indexOf('"', idx + key.length);
  if (firstQuote === -1) return "";
  const secondQuote = attrs.indexOf('"', firstQuote + 1);
  if (secondQuote === -1) return "";
  return attrs.substring(firstQuote + 1, secondQuote);
}
async function parseGtfStats(gtfPath) {
  const stat = await fs3.stat(gtfPath);
  if (stat.size > 5 * 1024 * 1024 * 1024) {
    throw new Error(
      `Annotation file too large to scan (${(stat.size / 1e9).toFixed(1)} GB). Set total_genes in metadata.json.`
    );
  }
  const genes = /* @__PURE__ */ new Set();
  const transcripts = /* @__PURE__ */ new Set();
  let organism = "";
  const features = {};
  const rl = createInterface({
    input: createReadStream(gtfPath, { encoding: "utf8" }),
    crlfDelay: Infinity
  });
  let lineCount = 0;
  const start = Date.now();
  for await (const line of rl) {
    lineCount++;
    if (lineCount % 1e5 === 0) {
      const elapsed = (Date.now() - start) / 1e3;
      process.stdout.write(`\r  Parsing annotation: ${lineCount.toLocaleString()} lines... (${elapsed.toFixed(1)}s)`);
    }
    if (!line || line.startsWith("#")) {
      if (line?.startsWith("#")) {
        const orgMatch = line.match(/organism[:\s]+([^\s;]+)/i);
        if (orgMatch) organism = orgMatch[1];
      }
      continue;
    }
    const parts = line.split("	");
    if (parts.length < 9) continue;
    const rawFeature = parts[2]?.trim();
    const feature = rawFeature?.toLowerCase();
    const attrs = parts[8] || "";
    if (rawFeature) {
      features[rawFeature] = (features[rawFeature] || 0) + 1;
    }
    const geneId = extractAttr(attrs, "gene_id") || extractAttr(attrs, "ID") || extractAttr(attrs, "gene");
    const txId = extractAttr(attrs, "transcript_id") || extractAttr(attrs, "ID") || extractAttr(attrs, "transcript");
    if (geneId) genes.add(geneId);
    if (txId) transcripts.add(txId);
  }
  process.stdout.write("\n");
  return {
    geneCount: genes.size || transcripts.size,
    transcriptCount: transcripts.size,
    organism,
    source: gtfPath,
    features
  };
}
async function getFastaGenomeStats(fastaPath) {
  let total = 0;
  let totalLength = 0;
  let maxLength = 0;
  let currentLength = 0;
  const rl = createInterface({
    input: createReadStream(fastaPath, { encoding: "utf8" }),
    crlfDelay: Infinity
  });
  for await (const line of rl) {
    if (line.startsWith(">")) {
      if (currentLength > 0) {
        totalLength += currentLength;
        if (currentLength > maxLength) maxLength = currentLength;
        total++;
      }
      currentLength = 0;
    } else {
      currentLength += line.trim().length;
    }
  }
  if (currentLength > 0) {
    totalLength += currentLength;
    if (currentLength > maxLength) maxLength = currentLength;
    total++;
  }
  return {
    total,
    length: totalLength,
    max: maxLength,
    mean: total > 0 ? Math.round(totalLength / total) : 0
  };
}
async function findReferenceGtf(refDir) {
  if (!await fs3.pathExists(refDir)) return null;
  const entries = await fs3.readdir(refDir);
  const candidates = [];
  for (const name of entries) {
    if (!/\.(gtf|gff3?|gff)$/i.test(name)) continue;
    const fullPath = path2.join(refDir, name);
    const stat = await fs3.stat(fullPath);
    if (!stat.isFile()) continue;
    let score = 0;
    if (/\.gtf$/i.test(name)) score += 10;
    if (/gff3/i.test(name)) score += 5;
    if (/merged|backup|raw|whole|genome/i.test(name)) score -= 5;
    candidates.push({ path: fullPath, size: stat.size, score });
  }
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.score - a.score || a.size - b.size);
  const chosen = candidates[0];
  if (chosen.size > MAX_FULL_READ_BYTES) {
    console.warn(
      `Using large annotation file (${(chosen.size / 1e6).toFixed(0)} MB); streaming parser will be used.`
    );
  }
  return chosen.path;
}
async function findReferenceFasta(refDir) {
  if (!await fs3.pathExists(refDir)) return null;
  const entries = await fs3.readdir(refDir);
  const fastaFiles = [];
  for (const name of entries) {
    if (!/\.(fasta|fa|fna)$/i.test(name)) continue;
    const fullPath = path2.join(refDir, name);
    const stat = await fs3.stat(fullPath);
    if (stat.isFile()) fastaFiles.push({ path: fullPath, size: stat.size });
  }
  if (fastaFiles.length === 0) return null;
  fastaFiles.sort((a, b) => b.size - a.size);
  return fastaFiles[0].path;
}

// src/fastaStats.ts
import { createReadStream as createReadStream2 } from "fs";
import { createInterface as createInterface2 } from "readline";
import path3 from "path";
async function parseFastaAssemblyStats(fastaPath) {
  const sample = path3.basename(fastaPath, path3.extname(fastaPath)).replace(/Aligned_transcript$/i, "").replace(/_transcript$/i, "").replace(/\.fasta$/i, "") || path3.basename(fastaPath);
  let num_transcripts = 0;
  let total_bp = 0;
  let max_size = 0;
  let currentLen = 0;
  const rl = createInterface2({
    input: createReadStream2(fastaPath, { encoding: "utf8" }),
    crlfDelay: Infinity
  });
  for await (const line of rl) {
    if (line.startsWith(">")) {
      if (currentLen > 0) {
        num_transcripts++;
        total_bp += currentLen;
        if (currentLen > max_size) {
          max_size = currentLen;
        }
      }
      currentLen = 0;
    } else {
      currentLen += line.trim().length;
    }
  }
  if (currentLen > 0) {
    num_transcripts++;
    total_bp += currentLen;
    if (currentLen > max_size) {
      max_size = currentLen;
    }
  }
  return {
    sample,
    num_transcripts,
    total_bp,
    mean_size: num_transcripts > 0 ? Math.round(total_bp / num_transcripts) : 0,
    max_size
  };
}

// src/statsDiscovery.ts
import fs4 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/fs-extra/lib/index.js";
import path4 from "path";
async function resolvePathCaseInsensitive(baseDir, relPath) {
  const parts = relPath.split(/[/\\]/);
  let current = baseDir;
  for (const part of parts) {
    if (!part) continue;
    try {
      if (!await fs4.pathExists(current)) return null;
      const entries = await fs4.readdir(current);
      const partLower = part.toLowerCase();
      const match = entries.find((e) => e.toLowerCase() === partLower);
      if (!match) return null;
      current = path4.join(current, match);
    } catch {
      return null;
    }
  }
  return current;
}
async function findStatsWorkbook(inputDir, matchers, searchDirs) {
  for (const rel of searchDirs) {
    let dir = rel;
    if (!path4.isAbsolute(rel)) {
      const resolved = await resolvePathCaseInsensitive(inputDir, rel);
      if (!resolved) continue;
      dir = resolved;
    } else {
      if (!await fs4.pathExists(dir)) continue;
    }
    let entries = [];
    try {
      if ((await fs4.stat(dir)).isFile() && /\.(xlsx|xls|csv)$/i.test(dir)) {
        return dir;
      }
      entries = await fs4.readdir(dir);
    } catch {
      continue;
    }
    for (const name of entries) {
      if (!/\.(xlsx|xls|csv)$/i.test(name)) continue;
      if (matchers.some((re) => re.test(name))) {
        return path4.join(dir, name);
      }
    }
  }
  return null;
}
var RAW_STATS_DIRS = ["01_Raw_Data", "."];
var RAW_STATS_PATTERNS = [/raw.*stat/i, /stat.*raw/i, /^raw_stats/i];
var MAPPING_STATS_DIRS = ["03_Mapping", "01_Raw_Data", "."];
var MAPPING_STATS_PATTERNS = [/^mapping/i, /map.*stat/i, /star.*stat/i];
var ASSEMBLY_STATS_DIRS = [
  "04_transcript_assembly_gtf",
  "03_transcript_assembly_gtf",
  "04_transcript_sequences_fasta",
  "03_Mapping"
];
var ASSEMBLY_STATS_PATTERNS = [/assembly/i, /stringtie/i, /transcript.*stat/i];

// src/dataParser.ts
async function getTableDataFromCsv(filePath) {
  try {
    if (!await fs5.pathExists(filePath)) return null;
    const content = await fs5.readFile(filePath, "utf-8");
    const lines = content.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length === 0) return null;
    const isTsv = filePath.toLowerCase().endsWith(".tsv") || filePath.toLowerCase().endsWith(".txt");
    const separator = isTsv ? "	" : ",";
    const headers = lines[0].split(separator).map((h) => h.trim().replace(/^"|"$/g, ""));
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(separator).map((c) => c.trim().replace(/^"|"$/g, ""));
      if (row.length && row.some((r) => r)) {
        rows.push(row);
      }
    }
    return { headers, rows };
  } catch (e) {
    console.warn(chalk.yellow(`Warning: Could not parse file ${filePath}: ${e}`));
    return null;
  }
}
function normalizeSampleId(id) {
  return id.toLowerCase().replace(/[-_]/g, "");
}
async function resolveDeliverablePath(inputDir, relativePath) {
  const parts = relativePath.split("/");
  let currentPath = inputDir;
  for (const part of parts) {
    if (!await fs5.pathExists(currentPath)) return "";
    const files = await fs5.readdir(currentPath);
    const matched = files.find((f) => f.toLowerCase() === part.toLowerCase());
    if (!matched) {
      const cleanedPart = part.toLowerCase().replace(/[-_]/g, "");
      const matchedVariant = files.find((f) => f.toLowerCase().replace(/[-_]/g, "") === cleanedPart);
      if (!matchedVariant) return "";
      currentPath = path5.join(currentPath, matchedVariant);
    } else {
      currentPath = path5.join(currentPath, matched);
    }
  }
  return currentPath;
}
async function findDeliverableFile(inputDir, relativePathWithDataDeliverables) {
  let resolved = await resolveDeliverablePath(inputDir, relativePathWithDataDeliverables);
  if (resolved && await fs5.pathExists(resolved)) return resolved;
  if (relativePathWithDataDeliverables.startsWith("Data_deliverables/")) {
    const withoutPrefix = relativePathWithDataDeliverables.substring("Data_deliverables/".length);
    resolved = await resolveDeliverablePath(inputDir, withoutPrefix);
    if (resolved && await fs5.pathExists(resolved)) return resolved;
  }
  return "";
}
async function parseKeyValueFile(filePath) {
  const map = /* @__PURE__ */ new Map();
  if (!filePath || !await fs5.pathExists(filePath)) return map;
  const content = await fs5.readFile(filePath, "utf-8");
  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return map;
  const isTsv = filePath.toLowerCase().endsWith(".tsv") || filePath.toLowerCase().endsWith(".txt") || lines[0].includes("	");
  const separator = isTsv ? "	" : ",";
  const firstLineCols = lines[0].split(separator).map((c) => c.trim().replace(/^"|"$/g, "").toLowerCase());
  const hasHeader = firstLineCols[0].includes("sample") || firstLineCols[0].includes("id") || firstLineCols[0].includes("otu") || firstLineCols[0].includes("name");
  const startIndex = hasHeader ? 1 : 0;
  for (let i = startIndex; i < lines.length; i++) {
    const cols = lines[i].split(separator).map((c) => c.trim().replace(/^"|"$/g, ""));
    if (cols.length >= 2 && cols[0]) {
      map.set(normalizeSampleId(cols[0]), cols[1]);
    }
  }
  return map;
}
async function extractOriginalSampleIds(filePaths, originalSampleIds) {
  for (const filePath of filePaths) {
    try {
      if (!filePath || !await fs5.pathExists(filePath)) continue;
      const content = await fs5.readFile(filePath, "utf-8");
      const lines = content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (lines.length === 0) continue;
      const isTsv = filePath.toLowerCase().endsWith(".tsv") || filePath.toLowerCase().endsWith(".txt") || lines[0].includes("	");
      const separator = isTsv ? "	" : ",";
      const firstLineCols = lines[0].split(separator).map((c) => c.trim().replace(/^"|"$/g, "").toLowerCase());
      const hasHeader = firstLineCols[0].includes("sample") || firstLineCols[0].includes("id") || firstLineCols[0].includes("otu") || firstLineCols[0].includes("name");
      const startIndex = hasHeader ? 1 : 0;
      for (let i = startIndex; i < lines.length; i++) {
        const cols = lines[i].split(separator).map((c) => c.trim().replace(/^"|"$/g, ""));
        if (cols.length >= 2 && cols[0]) {
          const norm = normalizeSampleId(cols[0]);
          if (!originalSampleIds.has(norm)) {
            originalSampleIds.set(norm, cols[0]);
          }
        }
      }
    } catch {
    }
  }
}
async function parseDataStatsFile(filePath) {
  const content = await fs5.readFile(filePath, "utf-8");
  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length <= 1) return [];
  const R1 = {};
  const R2 = {};
  const LEN = {};
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(/\s+/);
    if (cols.length < 6) continue;
    let file = cols[0];
    const lastSlashIdx = Math.max(file.lastIndexOf("/"), file.lastIndexOf("\\"));
    if (lastSlashIdx !== -1) {
      file = file.substring(lastSlashIdx + 1);
    }
    let sample = file;
    sample = sample.replace(/\.(fastq|fq)(\.gz)?$/i, "");
    sample = sample.replace(/[-_.](?:R[12](?:_\d+)?|1|2)$/i, "");
    sample = sample.replace(/_S\d+(?:_L\d+)?$/i, "");
    sample = sample.replace(/^(?:NGS[_-]?)?\d{5,8}[-_]/i, "");
    const readsStr = cols[3].replace(/,/g, "");
    const reads = parseInt(readsStr, 10) || 0;
    const avglen = parseFloat(cols[5]) || 0;
    if (file.includes("_R1_") || file.includes("_R1.")) {
      R1[sample] = reads;
      LEN[sample] = avglen;
    } else if (file.includes("_R2_") || file.includes("_R2.")) {
      R2[sample] = reads;
    }
  }
  const results = [];
  const samples = Object.keys(R1).sort((a, b) => a.localeCompare(b, void 0, { numeric: true, sensitivity: "base" }));
  for (const s of samples) {
    const r1Reads = R1[s] || 0;
    const r2Reads = R2[s] || 0;
    const len = LEN[s] || 0;
    const pe_seq = r1Reads;
    const total_reads = pe_seq + r2Reads;
    const data_bp = total_reads * len;
    const data_mb = data_bp / 1e6;
    results.push({
      sample_id: s,
      pe_seq: pe_seq.toLocaleString("en-US"),
      total_reads: total_reads.toLocaleString("en-US"),
      avg_len: len.toString(),
      data_bp: data_bp.toLocaleString("en-US"),
      data_mb: parseFloat(data_mb.toFixed(2)).toLocaleString("en-US")
    });
  }
  return results;
}
async function parseMetagenomeData(inputDir) {
  console.log(chalk.cyan("\n\u{1F4CA} [16S Metagenome Parser] Starting data extraction..."));
  let metagenome_raw_stats = [];
  console.log(chalk.gray(`  Scanning for raw stats file...`));
  const rawStatsFile = await findDeliverableFile(inputDir, "Data_deliverables/00_Raw_Data/Raw_stats.tsv") || await findDeliverableFile(inputDir, "00_Raw_Data/Raw_stats.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/00_Rawdata/Raw_stats.tsv") || await findDeliverableFile(inputDir, "00_Rawdata/Raw_stats.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/00_Raw_Data/data_stats1.txt") || await findDeliverableFile(inputDir, "00_Raw_Data/data_stats1.txt") || await findDeliverableFile(inputDir, "Data_deliverables/00_Rawdata/data_stats1.txt") || await findDeliverableFile(inputDir, "00_Rawdata/data_stats1.txt") || await findDeliverableFile(inputDir, "Data_deliverables/00_Raw_Data/data_stats.txt") || await findDeliverableFile(inputDir, "00_Raw_Data/data_stats.txt") || await findDeliverableFile(inputDir, "Data_deliverables/00_Rawdata/data_stats.txt") || await findDeliverableFile(inputDir, "00_Rawdata/data_stats.txt") || await findDeliverableFile(inputDir, "Data_deliverables/00_Raw_Data/datastats.txt") || await findDeliverableFile(inputDir, "00_Raw_Data/datastats.txt");
  if (rawStatsFile) {
    console.log(chalk.green(`    Found raw stats file at: ${rawStatsFile}`));
    const fileNameLower = path5.basename(rawStatsFile).toLowerCase();
    if (fileNameLower.includes("raw_stats")) {
      const rawRows = await readExcelRows(rawStatsFile);
      metagenome_raw_stats = rawRows.map((row) => {
        let sid = String(pickColumn(row, ["Sample ID", "SampleID", "sample"]) ?? "Unknown").trim();
        sid = sid.replace(/^(?:NGS_)?\d{5,8}[-_]/i, "");
        return {
          sample_id: sid,
          pe_seq: pickColumn(row, ["PE seq", "PE_seq", "pe_reads"]) ?? "N/A",
          total_reads: pickColumn(row, ["Total reads (R1+R2)", "Total reads", "total_reads"]) ?? "N/A",
          avg_len: pickColumn(row, ["Avg. read len(bp)", "Avg. read len", "avg_len"]) ?? "N/A",
          data_bp: pickColumn(row, ["Data (bp)", "data_bp"]) ?? "N/A",
          data_mb: pickColumn(row, ["Data (MB)", "data_mb"]) ?? "N/A"
        };
      });
    } else {
      metagenome_raw_stats = await parseDataStatsFile(rawStatsFile);
      metagenome_raw_stats = metagenome_raw_stats.map((row) => ({
        ...row,
        sample_id: String(row.sample_id || "").replace(/^(?:NGS_)?\d{5,8}[-_]/i, "")
      }));
    }
    console.log(chalk.gray(`    Parsed ${metagenome_raw_stats.length} raw stats rows.`));
  } else {
    console.log(chalk.yellow(`    Raw stats file not found, will use default/mock values.`));
  }
  let metagenome_feature_summary = [];
  console.log(chalk.gray(`  Scanning for feature summary files (Cutadapt, Joined, Denoised, Filtered, OTUs)...`));
  const cutadaptFile = await findDeliverableFile(inputDir, "Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/per-sample-fastq-counts.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/per-sample-fastq-counts.txt");
  const joinedFile = await findDeliverableFile(inputDir, "Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/per-samplefastq-counts.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/per-sample-fastq-counts.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/per-samplefastq-counts.txt");
  const denoisedFile = await findDeliverableFile(inputDir, "Data_deliverables/03_Deblur_denoised_feature/sample-frequencydetail.csv") || await findDeliverableFile(inputDir, "Data_deliverables/03_Deblur_denoised_feature/sample-frequency-detail.csv");
  const filteredFile = await findDeliverableFile(inputDir, "Data_deliverables/04_Deblur_filter_contam/sample-frequencydetail.csv") || await findDeliverableFile(inputDir, "Data_deliverables/04_Deblur_filter_contam/sample-frequency-detail.csv");
  const otusFile = await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha_diversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.txt");
  console.log(chalk.gray(`    Cutadapt counts: ${cutadaptFile ? cutadaptFile : "Not found"}`));
  console.log(chalk.gray(`    Joined/Filtered counts: ${joinedFile ? joinedFile : "Not found"}`));
  console.log(chalk.gray(`    Denoised frequency: ${denoisedFile ? denoisedFile : "Not found"}`));
  console.log(chalk.gray(`    Filtered frequency: ${filteredFile ? filteredFile : "Not found"}`));
  console.log(chalk.gray(`    Observed OTUs: ${otusFile ? otusFile : "Not found"}`));
  const cutadaptMap = await parseKeyValueFile(cutadaptFile);
  const joinedMap = await parseKeyValueFile(joinedFile);
  const denoisedMap = await parseKeyValueFile(denoisedFile);
  const filteredMap = await parseKeyValueFile(filteredFile);
  const otusMap = await parseKeyValueFile(otusFile);
  const allSampleKeys = /* @__PURE__ */ new Set();
  for (const map of [cutadaptMap, joinedMap, denoisedMap, filteredMap, otusMap]) {
    for (const key of map.keys()) {
      allSampleKeys.add(key);
    }
  }
  const originalSampleIds = /* @__PURE__ */ new Map();
  await extractOriginalSampleIds([cutadaptFile, joinedFile, denoisedFile, filteredFile, otusFile], originalSampleIds);
  if (allSampleKeys.size > 0) {
    metagenome_feature_summary = Array.from(allSampleKeys).map((normKey) => {
      const sample_id = originalSampleIds.get(normKey) || normKey;
      return {
        sample_id,
        pe_seq: cutadaptMap.get(normKey) ?? "N/A",
        joined_filtered: joinedMap.get(normKey) ?? "N/A",
        denoised: denoisedMap.get(normKey) ?? "N/A",
        filtered_seq: filteredMap.get(normKey) ?? "N/A",
        filtered_features: otusMap.get(normKey) ?? "N/A"
      };
    });
    metagenome_feature_summary.sort((a, b) => a.sample_id.localeCompare(b.sample_id, void 0, { numeric: true, sensitivity: "base" }));
    console.log(chalk.green(`    Successfully compiled feature summary for ${metagenome_feature_summary.length} samples.`));
  } else {
    console.log(chalk.yellow(`    No feature summary files parsed, will use default/mock values.`));
  }
  console.log(chalk.gray(`  Scanning for taxonomy files...`));
  const taxonomyFile = await findDeliverableFile(inputDir, "Data_deliverables/05_Taxonomy_barplot/level-2_taxa.csv") || await findDeliverableFile(inputDir, "05_Taxonomy_barplot/level-2_taxa.csv") || await findDeliverableFile(inputDir, "Data_deliverables/05_Taxonomy_barplot/level-2.csv");
  let metagenome_taxonomy_distribution = taxonomyFile ? await getTableDataFromCsv(taxonomyFile) : null;
  if (taxonomyFile) {
    console.log(chalk.green(`    Found phylum taxonomy file at: ${taxonomyFile}`));
  } else {
    console.log(chalk.yellow(`    Phylum taxonomy file not found, will use default/mock values.`));
  }
  const relAbundFile = await findDeliverableFile(inputDir, "Data_deliverables/05_Taxonomy_barplot/level-2_relative_abundance.csv") || await findDeliverableFile(inputDir, "05_Taxonomy_barplot/level-2_relative_abundance.csv");
  let metagenome_relative_abundance = relAbundFile ? await getTableDataFromCsv(relAbundFile) : null;
  if (relAbundFile) {
    console.log(chalk.green(`    Found relative abundance file at: ${relAbundFile}`));
  } else {
    console.log(chalk.gray(`    Relative abundance file not found.`));
  }
  let metagenome_alpha_diversity = [];
  console.log(chalk.gray(`  Scanning for alpha diversity vectors (Chao1, Shannon, Observed, ACE, Simpson)...`));
  const chaoFile = await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/chao1/alphadiversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/chao1/alpha-diversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/chao1/alphadiversity.txt");
  const shannonFile = await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/shannon_vector/alphadiversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/shannon_vector/alpha-diversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/shannon_vector/alphadiversity.txt");
  const observedFile = await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/observed_otus_vector/alphadiversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/observed_otus_vector/alpha-diversity.txt");
  const aceFile = await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/ACE/alpha-diversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/ACE/alphadiversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/ACE/alpha-diversity.txt");
  const simpsonFile = await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/simpson_e/alphadiversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/simpson_e/alpha-diversity.tsv") || await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/simpson_e/alphadiversity.txt");
  console.log(chalk.gray(`    Chao1: ${chaoFile ? chaoFile : "Not found"}`));
  console.log(chalk.gray(`    Shannon: ${shannonFile ? shannonFile : "Not found"}`));
  console.log(chalk.gray(`    Observed Features: ${observedFile ? observedFile : "Not found"}`));
  console.log(chalk.gray(`    ACE: ${aceFile ? aceFile : "Not found"}`));
  console.log(chalk.gray(`    Simpson e: ${simpsonFile ? simpsonFile : "Not found"}`));
  const chaoMap = await parseKeyValueFile(chaoFile);
  const shannonMap = await parseKeyValueFile(shannonFile);
  const observedMap = await parseKeyValueFile(observedFile);
  const aceMap = await parseKeyValueFile(aceFile);
  const simpsonMap = await parseKeyValueFile(simpsonFile);
  const allAlphaKeys = /* @__PURE__ */ new Set();
  for (const map of [chaoMap, shannonMap, observedMap, aceMap, simpsonMap]) {
    for (const key of map.keys()) {
      allAlphaKeys.add(key);
    }
  }
  const originalAlphaSampleIds = /* @__PURE__ */ new Map();
  await extractOriginalSampleIds([chaoFile, shannonFile, observedFile, aceFile, simpsonFile], originalAlphaSampleIds);
  if (allAlphaKeys.size > 0) {
    metagenome_alpha_diversity = Array.from(allAlphaKeys).map((normKey) => {
      const sample_id = originalAlphaSampleIds.get(normKey) || normKey;
      return {
        sample_id,
        chao1: chaoMap.get(normKey) ?? "N/A",
        shannon: shannonMap.get(normKey) ?? "N/A",
        observed_features: observedMap.get(normKey) ?? "N/A",
        ace: aceMap.get(normKey) ?? "N/A",
        simpson_e: simpsonMap.get(normKey) ?? "N/A"
      };
    });
    metagenome_alpha_diversity.sort((a, b) => a.sample_id.localeCompare(b.sample_id, void 0, { numeric: true, sensitivity: "base" }));
    console.log(chalk.green(`    Successfully compiled alpha diversity for ${metagenome_alpha_diversity.length} samples from vector files.`));
  } else {
    console.log(chalk.gray(`    Alpha vector files not found, scanning for alpha_diversity.csv...`));
    const alphaStatsFile = await findDeliverableFile(inputDir, "Data_deliverables/08_Alpha_diversity/alpha_diversity.csv") || await findDeliverableFile(inputDir, "08_Alpha_diversity/alpha_diversity.csv");
    if (alphaStatsFile) {
      console.log(chalk.green(`      Found alpha_diversity.csv at: ${alphaStatsFile}`));
      const alphaRows = await readExcelRows(alphaStatsFile);
      metagenome_alpha_diversity = alphaRows.map((row) => ({
        sample_id: pickColumn(row, ["Sample ID", "SampleID", "sample"]) ?? "Unknown",
        chao1: pickColumn(row, ["chao1"]) ?? "N/A",
        shannon: pickColumn(row, ["shannon_entropy", "shannon"]) ?? "N/A",
        observed_features: pickColumn(row, ["observed_features", "observed_features observed_features", "observed"]) ?? "N/A",
        ace: pickColumn(row, ["ace", "ACE"]) ?? "N/A",
        simpson_e: pickColumn(row, ["simpson_e", "simpson"]) ?? "N/A"
      }));
      console.log(chalk.gray(`      Parsed ${metagenome_alpha_diversity.length} samples from CSV.`));
    } else {
      console.log(chalk.yellow(`      Alpha diversity CSV file not found, will use default/mock values.`));
    }
  }
  console.log(chalk.gray(`  Scanning for beta diversity distance matrix...`));
  let betaMatrixFile = null;
  const dirsToSearch = [path5.join(inputDir, "Data_deliverables"), inputDir];
  for (const deliverablesDir of dirsToSearch) {
    if (await fs5.pathExists(deliverablesDir)) {
      const dirs = await fs5.readdir(deliverablesDir);
      const betaDir = dirs.find((d) => /Beta_diversity/i.test(d));
      if (betaDir) {
        betaMatrixFile = await findDeliverableFile(inputDir, `Data_deliverables/${betaDir}/bray_curtis_distance_matrix/distance-matrix.tsv`) || await findDeliverableFile(inputDir, `Data_deliverables/${betaDir}/bray_curtis_distance_matrix/distancematrix.tsv`) || await findDeliverableFile(inputDir, `Data_deliverables/${betaDir}/bray_curtis_distance_matrix/distance-matrix.txt`);
      }
    }
  }
  let metagenome_beta_matrix = betaMatrixFile ? await getTableDataFromCsv(betaMatrixFile) : null;
  if (betaMatrixFile) {
    console.log(chalk.green(`    Found beta matrix file at: ${betaMatrixFile}`));
  } else {
    console.log(chalk.yellow(`    Beta matrix file not found.`));
  }
  console.log(chalk.gray(`  Scanning for static chart assets...`));
  const findPngInDir = async (dirName, pattern, extensions = ["png", "jpg", "jpeg", "svg", "pdf"]) => {
    let resolvedDirNames = [];
    if (typeof dirName === "string") {
      resolvedDirNames.push(dirName);
    } else {
      const bases = [path5.join(inputDir, "Data_deliverables"), inputDir];
      for (const base of bases) {
        if (await fs5.pathExists(base)) {
          const items = await fs5.readdir(base);
          for (const item of items) {
            if (dirName.test(item)) {
              const stat = await fs5.stat(path5.join(base, item));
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
        path5.join(inputDir, "Data_deliverables", resolvedDir),
        path5.join(inputDir, resolvedDir)
      ];
      for (const dirPath of pathsToTry) {
        if (await fs5.pathExists(dirPath)) {
          const files = await fs5.readdir(dirPath);
          for (const ext of extensions) {
            const extRegex = new RegExp(`\\.${ext}$`, "i");
            const matched = files.find((f) => pattern.test(f.toLowerCase()) && extRegex.test(f));
            if (matched) return path5.join(dirPath, matched);
          }
          for (const file of files) {
            const subPath = path5.join(dirPath, file);
            if ((await fs5.stat(subPath)).isDirectory()) {
              const subFiles = await fs5.readdir(subPath);
              for (const ext of extensions) {
                const extRegex = new RegExp(`\\.${ext}$`, "i");
                const subMatched = subFiles.find((sf) => pattern.test(sf.toLowerCase()) && extRegex.test(sf));
                if (subMatched) return path5.join(subPath, subMatched);
              }
            }
          }
        }
      }
    }
    return "";
  };
  let phylumChart = await findPngInDir("05_Taxonomy_barplot", /phylum|taxa|taxonomy|bar/i);
  let heatmapPlot = "";
  const heatmapDirPattern = /3000/;
  const heatmapPathsToTry = [
    path5.join(inputDir, "Data_deliverables", "06_Feature_heatmap"),
    path5.join(inputDir, "06_Feature_heatmap")
  ];
  for (const dirPath of heatmapPathsToTry) {
    if (await fs5.pathExists(dirPath)) {
      const files = await fs5.readdir(dirPath);
      const sortedFiles = [...files].sort((a, b) => {
        const aHas3000 = heatmapDirPattern.test(a);
        const bHas3000 = heatmapDirPattern.test(b);
        if (aHas3000 && !bHas3000) return -1;
        if (!aHas3000 && bHas3000) return 1;
        return a.localeCompare(b);
      });
      for (const file of sortedFiles) {
        const subPath = path5.join(dirPath, file);
        if ((await fs5.stat(subPath)).isDirectory()) {
          const subFiles = await fs5.readdir(subPath);
          const subMatched = subFiles.find((sf) => /heatmap|otu/i.test(sf.toLowerCase()) && /\.(png|jpg|jpeg|svg)$/i.test(sf));
          if (subMatched) {
            heatmapPlot = path5.join(subPath, subMatched);
            break;
          }
        } else if (/\.(png|jpg|jpeg|svg)$/i.test(file) && /heatmap|otu/i.test(file.toLowerCase())) {
          heatmapPlot = subPath;
          break;
        }
      }
      if (heatmapPlot) break;
    }
  }
  if (!heatmapPlot) {
    heatmapPlot = await findPngInDir("06_Feature_heatmap", /heatmap|otu/i);
  }
  let alphaPlot = await findPngInDir(/Alpha_diversity/i, /alpha|diversity/i, ["png", "jpg", "jpeg", "svg", "pdf"]);
  let rarefactionPlot = await findPngInDir(/Rarefaction_curve/i, /rarefaction|curve/i);
  let pcoaPlot = await findPngInDir(/Beta_diversity/i, /pcoa|bray|emperor|beta_diversity/i);
  let kronaPlot = await findPngInDir(/Krona_graph/i, /krona|pie/i);
  const cutadaptForwardImg = await findDeliverableFile(inputDir, "Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/demultiplex-summary-forward.png");
  const cutadaptReverseImg = await findDeliverableFile(inputDir, "Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/demultiplex-summary-reverse.png");
  const joinedForwardImg = await findDeliverableFile(inputDir, "Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/demultiplex-summary-forward.png");
  const denoisedFeatureImg = await findDeliverableFile(inputDir, "Data_deliverables/03_Deblur_denoised_feature/feature-frequencies.png");
  const denoisedSampleImg = await findDeliverableFile(inputDir, "Data_deliverables/03_Deblur_denoised_feature/sample-frequencies.png");
  const filteredFeatureImg = await findDeliverableFile(inputDir, "Data_deliverables/04_Deblur_filter_contam/feature-frequencies.png");
  const filteredSampleImg = await findDeliverableFile(inputDir, "Data_deliverables/04_Deblur_filter_contam/sample-frequencies.png");
  console.log(chalk.gray(`    Phylum chart: ${phylumChart ? phylumChart : "Not found (will bypass base64)"}`));
  console.log(chalk.gray(`    Heatmap plot: ${heatmapPlot ? heatmapPlot : "Not found (will bypass base64)"}`));
  console.log(chalk.gray(`    Alpha plot: ${alphaPlot ? alphaPlot : "Not found (will bypass base64)"}`));
  console.log(chalk.gray(`    Rarefaction plot: ${rarefactionPlot ? rarefactionPlot : "Not found (will bypass base64)"}`));
  console.log(chalk.gray(`    PCoA plot: ${pcoaPlot ? pcoaPlot : "Not found (will bypass base64)"}`));
  console.log(chalk.gray(`    Krona plot: ${kronaPlot ? kronaPlot : "Not found (will bypass base64)"}`));
  phylumChart = phylumChart || "";
  heatmapPlot = heatmapPlot || "";
  alphaPlot = alphaPlot || "";
  rarefactionPlot = rarefactionPlot || "";
  pcoaPlot = pcoaPlot || "";
  kronaPlot = kronaPlot || "";
  console.log(chalk.gray(`  Scanning for interactive HTML assets...`));
  const findHtmlRelative = async (relativePath) => {
    if (typeof relativePath === "string") {
      const resolvedPath = await findDeliverableFile(inputDir, relativePath);
      if (resolvedPath && await fs5.pathExists(resolvedPath)) {
        const rel = path5.relative(inputDir, resolvedPath);
        return rel.replace(/\\/g, "/");
      }
    } else {
      const dirsToSearch2 = [path5.join(inputDir, "Data_deliverables"), inputDir];
      for (const deliverablesDir of dirsToSearch2) {
        if (await fs5.pathExists(deliverablesDir)) {
          const dirs = await fs5.readdir(deliverablesDir);
          for (const d of dirs) {
            if (relativePath.test(d)) {
              const searchIndex = async (dirPath) => {
                const files = await fs5.readdir(dirPath);
                for (const file of files) {
                  const fullPath = path5.join(dirPath, file);
                  if ((await fs5.stat(fullPath)).isDirectory()) {
                    const res = await searchIndex(fullPath);
                    if (res) return res;
                  } else if (file === "index.html") {
                    return fullPath;
                  }
                }
                return "";
              };
              const foundPath = await searchIndex(path5.join(deliverablesDir, d));
              if (foundPath) {
                return path5.relative(inputDir, foundPath).replace(/\\/g, "/");
              }
            }
          }
        }
      }
    }
    return "";
  };
  const cutadaptHtml = await findHtmlRelative("Data_deliverables/01_Cutadapt_trimmed/Trimmed_reads_summary/index.html");
  const joinedHtml = await findHtmlRelative("Data_deliverables/02_PE_Joined_and_filtered/PE_joined_filtered_reads_summary/index.html");
  const denoisedHtml = await findHtmlRelative("Data_deliverables/03_Deblur_denoised_feature/index.html");
  const filteredHtml = await findHtmlRelative("Data_deliverables/04_Deblur_filter_contam/index.html");
  const phylumHtml = await findHtmlRelative("Data_deliverables/05_Taxonomy_barplot/index.html");
  const rarefactionHtml = await findHtmlRelative("Data_deliverables/09_Rarefaction_curve/index.html");
  let pcoaHtml = await findHtmlRelative(/Beta_diversity/i);
  const kronaHtml = await findHtmlRelative(/Krona_graph/i);
  let heatmapHtml = await findHtmlRelative("Data_deliverables/06_Feature_heatmap/3000/index.html") || await findHtmlRelative("06_Feature_heatmap/3000/index.html") || await findHtmlRelative("Data_deliverables/06_Feature_heatmap/heatmap/index.html");
  if (!heatmapHtml) {
    const hmDir = path5.join(inputDir, "Data_deliverables/06_Feature_heatmap");
    const hmDirFallback = path5.join(inputDir, "06_Feature_heatmap");
    for (const dirToTry of [hmDir, hmDirFallback]) {
      if (await fs5.pathExists(dirToTry)) {
        const subdirs = await fs5.readdir(dirToTry);
        const sortedSubdirs = subdirs.sort((a, b) => {
          const a3000 = a.includes("3000") ? -1 : 1;
          const b3000 = b.includes("3000") ? -1 : 1;
          return a3000 - b3000;
        });
        for (const sd of sortedSubdirs) {
          const subPath = path5.join(dirToTry, sd);
          if ((await fs5.stat(subPath)).isDirectory() && await fs5.pathExists(path5.join(subPath, "index.html"))) {
            heatmapHtml = path5.relative(inputDir, path5.join(subPath, "index.html")).replace(/\\/g, "/");
            break;
          }
        }
      }
      if (heatmapHtml) break;
    }
  }
  if (rarefactionHtml) {
    const absPath = path5.resolve(inputDir, rarefactionHtml);
    if (await fs5.pathExists(absPath)) {
      try {
        let content = await fs5.readFile(absPath, "utf-8");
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
          content = content.replace("</head>", `${styleTag}
</head>`);
          await fs5.writeFile(absPath, content, "utf-8");
          console.log(chalk.green(`    Successfully injected side-by-side styles into Rarefaction HTML: ${absPath}`));
        }
      } catch (err) {
        console.error(chalk.red(`    Error modifying Rarefaction HTML: ${err}`));
      }
    }
  }
  console.log(chalk.gray(`    Phylum barplot HTML: ${phylumHtml ? phylumHtml : "Not found (will use iframe fallback)"}`));
  console.log(chalk.gray(`    Rarefaction HTML: ${rarefactionHtml ? rarefactionHtml : "Not found (will use iframe fallback)"}`));
  console.log(chalk.gray(`    PCoA Emperor HTML: ${pcoaHtml ? pcoaHtml : "Not found (will use iframe fallback)"}`));
  console.log(chalk.gray(`    Krona HTML: ${kronaHtml ? kronaHtml : "Not found (will use iframe fallback)"}`));
  console.log(chalk.cyan("\u{1F4CA} [16S Metagenome Parser] Data extraction complete.\n"));
  return {
    metagenome_raw_stats,
    metagenome_feature_summary,
    metagenome_taxonomy_distribution,
    metagenome_relative_abundance,
    metagenome_alpha_diversity,
    metagenome_beta_matrix,
    metagenome_phylum_chart_src: phylumChart,
    metagenome_heatmap_src: heatmapPlot,
    metagenome_heatmap_html_src: heatmapHtml,
    metagenome_alpha_plot_src: alphaPlot,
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
function scrapeTapeStationCardsFromHtml(html) {
  const results = [];
  let searchPos = 0;
  while (true) {
    const cardStart = html.indexOf('<div class="tapestation-card">', searchPos);
    if (cardStart === -1) break;
    let depth = 0;
    let closePos = -1;
    for (let i = cardStart; i < html.length - 5; i++) {
      if (html.substring(i, i + 4) === "<div") depth++;
      else if (html.substring(i, i + 6) === "</div>") {
        depth--;
        if (depth === 0) {
          closePos = i;
          break;
        }
      }
    }
    if (closePos === -1) break;
    const cardHtml = html.substring(cardStart, closePos + 6);
    const imgMatch = cardHtml.match(/src="([^"]+)"/i);
    const spanMatch = cardHtml.match(/<span[^>]*>([^<]+)<\/span>/i);
    if (imgMatch && imgMatch[1]) {
      let sample_id = spanMatch ? spanMatch[1].trim() : "";
      if (sample_id.includes(":")) sample_id = sample_id.split(":").pop().trim();
      results.push({ sample_id, src: imgMatch[1] });
    }
    searchPos = closePos + 6;
  }
  return results;
}
function scrapeWetLabDataFromHtml(html) {
  const jsonMatch = html.match(/<script id="wet-lab-data-json" type="application\/json">([\s\S]*?)<\/script>/i);
  if (jsonMatch && jsonMatch[1]) {
    try {
      const parsed = JSON.parse(jsonMatch[1].trim());
      if (Object.keys(parsed).length > 0) {
        const data2 = parsed;
        const htmlCards = scrapeTapeStationCardsFromHtml(html);
        if (htmlCards.length > 0) {
          data2.tapestation_images = htmlCards;
        }
        return data2;
      }
    } catch (e) {
      console.warn("Found wet-lab-data-json but failed to parse:", e);
    }
  }
  const data = {};
  const projectIdMatch = html.match(/Project ID:\s*([^\s<]+)/i) || html.match(/Project\s*([A-Za-z0-9_-]+)/i);
  if (projectIdMatch) {
    data.project_id = projectIdMatch[1].trim();
  }
  const clientNameMatch = html.match(/Submitted to:<\/p>\s*<div[^>]*>([\s\S]*?)<\/div>/i) || html.match(/<div class="submitted-to"[^>]*>[\s\S]*?<div[^>]*>([\s\S]*?)<\/div>/i);
  if (clientNameMatch) {
    const cleaned = clientNameMatch[1].replace(/<[^>]*>/g, "").trim();
    data.client_name = cleaned;
    data.submitted_to = cleaned;
  }
  const clientOrgMatch = html.match(/Submitted to:<\/p>\s*<div[^>]*>[\s\S]*?<\/div>\s*<div[^>]*>([\s\S]*?)<\/div>/i) || html.match(/<div style="font-size: 14px; color: var\(--text-main\); font-weight: 500; text-align: center;">([\s\S]*?)<\/div>/i);
  if (clientOrgMatch) {
    data.client_org = clientOrgMatch[1].replace(/<[^>]*>/g, "").trim();
  }
  const serviceTypeMatch = html.match(/cover-subtitle">([\s\S]*?)<\/div>/i) || html.match(/Interim Report of<\/div>\s*<div[^>]*>([\s\S]*?)<\/div>/i);
  if (serviceTypeMatch) {
    data.service_type = serviceTypeMatch[1].replace(/<[^>]*>/g, "").trim();
    data.application = serviceTypeMatch[1].replace(/<[^>]*>/g, "").trim();
  }
  const platformMatch = html.match(/On\s+(.*?)\s+Platforms/i);
  if (platformMatch) {
    data.platform = platformMatch[1].replace(/<[^>]*>/g, "").trim();
  }
  function parseTable(tableHtml) {
    const headers = [];
    const rows = [];
    const thRegex = /<th[^>]*>([\s\S]*?)<\/th>/gi;
    let match;
    while ((match = thRegex.exec(tableHtml)) !== null) {
      headers.push(match[1].replace(/<[^>]*>/g, "").trim());
    }
    const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let trMatch;
    while ((trMatch = trRegex.exec(tableHtml)) !== null) {
      const rowHtml = trMatch[1];
      if (rowHtml.includes("<th") || rowHtml.includes("</th")) continue;
      const rowCells = [];
      const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
      let tdMatch;
      while ((tdMatch = tdRegex.exec(rowHtml)) !== null) {
        rowCells.push(tdMatch[1].replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim());
      }
      if (rowCells.length > 0) {
        rows.push(rowCells);
      }
    }
    return { headers, rows };
  }
  const tablesRegex = /<table[^>]*>([\s\S]*?)<\/table>/gi;
  let tableMatch;
  while ((tableMatch = tablesRegex.exec(html)) !== null) {
    const tableHtml = tableMatch[0];
    const parsed = parseTable(tableHtml);
    const headersStr = parsed.headers.map((h) => h.toLowerCase()).join(" ");
    if (headersStr.includes("lane") || headersStr.includes("sample name")) {
      data.lane_mapping = parsed;
    } else if (headersStr.includes("conc") || headersStr.includes("quantification") || headersStr.includes("yield")) {
      data.qubit_data = parsed;
      let sampleIdCol = 0;
      if (parsed.headers[0] && (parsed.headers[0].toLowerCase().includes("s.n") || parsed.headers[0].toLowerCase() === "sn")) {
        sampleIdCol = 1;
      }
      const samples = [];
      parsed.rows.forEach((r) => {
        if (r[sampleIdCol]) samples.push(r[sampleIdCol]);
      });
      data.samples = samples;
      data.no_of_samples = String(samples.length);
      data.sample_count = samples.length;
    }
  }
  const rowsRegex = /<tr>\s*<td>([^<]+)<\/td>\s*<td>([^<]+)<\/td>\s*<\/tr>/gi;
  let rowMatch;
  while ((rowMatch = rowsRegex.exec(html)) !== null) {
    const key = rowMatch[1].trim().toLowerCase();
    const val = rowMatch[2].trim();
    if (key.includes("service type")) data.service_type = val;
    else if (key.includes("platform")) data.platform = val;
    else if (key.includes("read length")) data.read_length = val;
    else if (key.includes("data throughput")) data.data_throughput = val;
    else if (key.includes("type of sample")) data.sample_type = val;
    else if (key.includes("shipping condition")) data.shipping_condition = val;
    else if (key.includes("no. of libraries prepared")) data.no_of_libraries_prepared = val;
  }
  const sectionMatch = html.match(/<h3>2\.1\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (sectionMatch) {
    data.rna_isolation_qc_header = sectionMatch[1].replace(/<[^>]*>/g, "").trim();
    data.rna_isolation_qc = sectionMatch[2].replace(/<[^>]*>/g, "").trim();
  }
  const section2Match = html.match(/<h3>2\.2\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (section2Match) {
    data.library_preparation_header = section2Match[1].replace(/<[^>]*>/g, "").trim();
    data.library_preparation = section2Match[2].replace(/<[^>]*>/g, "").trim();
  }
  const section3Match = html.match(/<h3>2\.3\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (section3Match) {
    data.library_qc_header = section3Match[1].replace(/<[^>]*>/g, "").trim();
    data.library_qc = section3Match[2].replace(/<[^>]*>/g, "").trim();
  }
  const section4Match = html.match(/<h3>2\.4\s+([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/i);
  if (section4Match) {
    data.cluster_generation_header = section4Match[1].replace(/<[^>]*>/g, "").trim();
    data.cluster_generation = section4Match[2].replace(/<[^>]*>/g, "").trim();
  }
  const gelMatch1 = html.match(/<img[^>]*src="([^"]+)"[^>]*alt="(?:QC Agarose Gel|Agarose Gel Electrophoresis)"/i) || html.match(/alt="(?:QC Agarose Gel|Agarose Gel Electrophoresis)"[^>]*src="([^"]+)"/i);
  if (gelMatch1) {
    data.gel_image_src = gelMatch1[1];
  }
  const gelMatch2 = html.match(/<img[^>]*src="([^"]+)"[^>]*alt="(?:QC Agarose Gel 2|Agarose Gel Electrophoresis 2)"/i) || html.match(/alt="(?:QC Agarose Gel 2|Agarose Gel Electrophoresis 2)"[^>]*src="([^"]+)"/i);
  if (gelMatch2) {
    data.gel_image_src2 = gelMatch2[1];
  }
  if (!data.gel_image_src) {
    const genericGelMatch = html.match(/<img[^>]*src="([^"]+)"[^>]*alt="[^"]*(?:gel|agarose)[^"]*"/i) || html.match(/alt="[^"]*(?:gel|agarose)[^"]*"[^>]*src="([^"]+)"/i);
    if (genericGelMatch) {
      data.gel_image_src = genericGelMatch[1];
    }
  }
  const tapestation_images = scrapeTapeStationCardsFromHtml(html);
  if (tapestation_images.length > 0) {
    data.tapestation_images = tapestation_images;
  }
  const conclusionsListMatch = html.match(/<h2>[56]\.\s*Conclusions<\/h2>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i) || html.match(/<h2>[56]\.\s*Deliverable Remarks<\/h2>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i);
  if (conclusionsListMatch) {
    const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
    let liMatch;
    const conclusions = [];
    while ((liMatch = liRegex.exec(conclusionsListMatch[1])) !== null) {
      conclusions.push(liMatch[1].replace(/<[^>]*>/g, "").trim());
    }
    if (conclusions.length > 0) {
      data.conclusions = conclusions;
    }
  }
  return data;
}
async function parseProjectData(inputDir, metadataOverride, templateName) {
  console.log(chalk.gray("Parsing project structure..."));
  const config = await loadConfig();
  const wetLabPath = path5.join(inputDir, "wet_lab_data.json");
  let wetLabData = {};
  let loadedFromJson = false;
  if (await fs5.pathExists(wetLabPath)) {
    try {
      wetLabData = JSON.parse(await fs5.readFile(wetLabPath, "utf-8"));
      console.log(chalk.green(`Loaded wet lab data from: wet_lab_data.json`));
      loadedFromJson = true;
    } catch {
      console.warn(chalk.yellow(`Warning: Could not parse wet_lab_data.json`));
    }
  }
  if (!wetLabData.report_date) {
    wetLabData.report_date = wetLabData.date || wetLabData.reportDate || wetLabData.project_date || wetLabData.Date;
  }
  const needsImages = !wetLabData.gel_image_src || !wetLabData.tapestation_images || wetLabData.tapestation_images.length === 0;
  if (!loadedFromJson || needsImages) {
    try {
      const files = await fs5.readdir(inputDir).catch(() => []);
      const htmlFiles = files.filter((f) => f.endsWith(".html"));
      for (const file of htmlFiles) {
        const filePath = path5.join(inputDir, file);
        const htmlContent = await fs5.readFile(filePath, "utf-8");
        let recoveredData = {};
        const match = htmlContent.match(/<script id="wet-lab-data-json" type="application\/json">([\s\S]*?)<\/script>/);
        if (match) {
          const parsed = JSON.parse(match[1].trim());
          if (parsed && typeof parsed === "object") {
            recoveredData = parsed;
          }
        } else {
          const scraped = scrapeWetLabDataFromHtml(htmlContent);
          if (scraped && Object.keys(scraped).length > 0) {
            recoveredData = scraped;
          }
        }
        if (recoveredData && typeof recoveredData === "object" && Object.keys(recoveredData).length > 0) {
          let mergedAny = false;
          const allowedKeysToRecover = loadedFromJson ? ["gel_image_src", "gel_image_src2", "tapestation_images", "lane_mapping"] : Object.keys(recoveredData);
          for (const key of allowedKeysToRecover) {
            if (recoveredData[key] !== void 0 && recoveredData[key] !== null) {
              if (wetLabData[key] === void 0 || wetLabData[key] === null || Array.isArray(wetLabData[key]) && wetLabData[key].length === 0) {
                wetLabData[key] = recoveredData[key];
                mergedAny = true;
              }
            }
          }
          if (mergedAny && !loadedFromJson) {
            console.log(chalk.green(`Recovered and merged missing wet lab fields from HTML report: ${file}`));
            await fs5.writeJson(wetLabPath, wetLabData, { spaces: 2 });
          }
          break;
        }
      }
    } catch (e) {
    }
  }
  const isInterim = templateName === "report_interim";
  const has16SDeliverables = await fs5.pathExists(path5.join(inputDir, "05_Taxonomy_barplot")) || await fs5.pathExists(path5.join(inputDir, "Data_deliverables", "05_Taxonomy_barplot"));
  const is16S = templateName === "report_16s" || templateName === "multiqc_16s" || has16SDeliverables;
  const metagenomeData = is16S ? await parseMetagenomeData(inputDir) : {};
  const static_content = await loadStaticContent();
  const static_snippets = static_content?.snippets || {};
  const dgeMethodInput = String(metadataOverride?.dgeMethod || "DESeq2");
  const isEdgeR = dgeMethodInput.toLowerCase().includes("edger");
  const dgeMethod = isEdgeR ? "edgeR" : "DESeq2";
  if (isEdgeR) {
    if (static_snippets.workflow && static_snippets.workflow.software_table && static_snippets.workflow.software_table.rows) {
      const rows = static_snippets.workflow.software_table.rows;
      const idx = rows.findIndex((r) => r[0] && r[0].toLowerCase().includes("deseq"));
      if (idx !== -1) {
        rows[idx] = ["edgeR", "3.6.2", "Differential expression analysis and its visualization"];
      } else {
        const edgerIdx = rows.findIndex((r) => r[0] && r[0].toLowerCase().includes("edger"));
        if (edgerIdx === -1) {
          rows.push(["edgeR", "3.6.2", "Differential expression analysis and its visualization"]);
        }
      }
    }
    if (static_snippets.bioinformatics && typeof static_snippets.bioinformatics.workflow_narrative === "string") {
      static_snippets.bioinformatics.workflow_narrative = static_snippets.bioinformatics.workflow_narrative.replace(/DESeq2/gi, "edgeR").replace(/DESeq/gi, "edgeR");
    }
    if (static_snippets.dge) {
      const dge = static_snippets.dge;
      if (typeof dge.deseq2_intro === "string") {
        dge.deseq2_intro = dge.deseq2_intro.replace(/DESeq2/gi, "edgeR").replace(/DESeq/gi, "edgeR");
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
    if (static_snippets.workflow && static_snippets.workflow.software_table && static_snippets.workflow.software_table.rows) {
      const rows = static_snippets.workflow.software_table.rows;
      const idx = rows.findIndex((r) => r[0] && r[0].toLowerCase().includes("edger"));
      if (idx !== -1) {
        rows[idx] = ["DESeq2", "1.34.0", "Differential expression analysis and its visualization"];
      } else {
        const deseqIdx = rows.findIndex((r) => r[0] && r[0].toLowerCase().includes("deseq"));
        if (deseqIdx === -1) {
          rows.push(["DESeq2", "1.34.0", "Differential expression analysis and its visualization"]);
        }
      }
    }
    if (static_snippets.bioinformatics && typeof static_snippets.bioinformatics.workflow_narrative === "string") {
      static_snippets.bioinformatics.workflow_narrative = static_snippets.bioinformatics.workflow_narrative.replace(/edgeR/gi, "DESeq2");
    }
    if (static_snippets.dge) {
      const dge = static_snippets.dge;
      if (typeof dge.deseq2_intro === "string") {
        dge.deseq2_intro = dge.deseq2_intro.replace(/edgeR/gi, "DESeq2");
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
  const novelInfo = await parseNovelIsoformsInfo(inputDir);
  let novel_isoforms_count;
  if (novelInfo && novelInfo.count > 0) {
    novel_isoforms_count = novelInfo.count;
    const formattedCount = `<strong>${novelInfo.count.toLocaleString()}</strong>`;
    const fileName = novelInfo.fileName || "novel.isoforms.gtf";
    if (!static_snippets.assembly) {
      static_snippets.assembly = {};
    }
    const assemblySnippet = static_snippets.assembly;
    if (typeof assemblySnippet.novel_isoforms === "string" && assemblySnippet.novel_isoforms.trim().length > 0) {
      assemblySnippet.novel_isoforms = assemblySnippet.novel_isoforms.replace(/A total of (?:<strong>)?[\d,]+(?:<\/strong>)? novel isoforms/i, `A total of ${formattedCount} novel isoforms`).replace(/in a file named [^\s]+ in the folder/i, `in a file named ${fileName} in the folder`);
      assemblySnippet.novel_isoforms = assemblySnippet.novel_isoforms.replace(/"class code"/g, '<strong>"class code"</strong>').replace(/“class code”/g, "<strong>\u201Cclass code\u201D</strong>").replace(/"j"/g, '<strong>"j"</strong>').replace(/“j”/g, "<strong>\u201Cj\u201D</strong>").replace(/"03_transcript_assembly_gtf"/g, '<strong>"03_transcript_assembly_gtf"</strong>').replace(/“03_transcript_assembly_gtf”/g, "<strong>\u201C03_transcript_assembly_gtf\u201D</strong>").replace(/ReadMe\.txt/g, "<strong>ReadMe.txt</strong>").replace(/novel\.isoforms\.gtf/g, "<strong>novel.isoforms.gtf</strong>");
    } else {
      assemblySnippet.novel_isoforms = `To identify novel isoform transcripts not present in the reference GTF file, gffcompare utility was ran taking the reference GTF and the string-tie merged GTF file. This produces an output file, which adds to each transcript a <strong>"class code"</strong> and the name of the transcript from the reference annotation file to check how the predicted transcripts relate to an annotation file. Class code <strong>"j"</strong> means that predicted transcript is a potential novel isoform that shares at least one splice junction with a reference transcript. A total of ${formattedCount} novel isoforms with the class code <strong>"j"</strong> were extracted and are provided with the deliverables in a file named <strong>${fileName}</strong> in the folder <strong>"03_transcript_assembly_gtf"</strong>. A brief description of the column names in the GTF file is provided in the same folder in the file named <strong>ReadMe.txt</strong>.`;
    }
  }
  const notesDocxPath = getWetLabNotesDocx(inputDir);
  const wetLabNotes = await parseWetLabNotes(notesDocxPath);
  if (!static_snippets.wet_lab) {
    static_snippets.wet_lab = {};
  }
  const wl = static_snippets.wet_lab;
  wl.rna_isolation_qc = wetLabData.rna_isolation_qc || wetLabNotes.rna_isolation_qc;
  wl.rna_isolation_qc_header = wetLabData.rna_isolation_qc_header || "Isolation and Quantitative analysis of DNA:";
  wl.library_preparation = wetLabData.library_preparation || wetLabNotes.library_preparation;
  wl.library_preparation_header = wetLabData.library_preparation_header || "Preparation of Library:";
  wl.cluster_generation = wetLabData.cluster_generation || wetLabNotes.cluster_generation;
  wl.cluster_generation_header = wetLabData.cluster_generation_header || "Cluster Generation and Sequencing:";
  wl.library_qc = wetLabData.library_qc || "The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape\xAE as per manufacturer's instructions.";
  wl.library_qc_header = wetLabData.library_qc_header || "Quantity and quality check (QC) of library on Agilent Tape Station 4150:";
  wl.conclusions_header = wetLabData.conclusions_header || "Conclusions";
  const readmeData = isInterim ? {} : await parseReadme(inputDir);
  const project_details = isInterim ? {} : await getProjectDetails(inputDir);
  const warnings = isInterim ? [] : await validateDeliverablesStructure(inputDir, config);
  let samples = await getSamples(inputDir, config);
  let qubit_data = await getQubitData(inputDir, samples);
  if (samples.length === 0 && qubit_data.length > 0) {
    samples = qubit_data.map((q) => q.sample_id);
  }
  const sample_count = samples.length;
  const library_sizes = await getLibrarySizes(inputDir, samples, sample_count);
  let gel_image_src = wetLabData.gel_image_src || "";
  if (!gel_image_src) {
    const files = await fs5.readdir(inputDir).catch(() => []);
    const gelImg = files.find((f) => {
      const name = f.toLowerCase();
      return name.includes("gel") || name.includes("agarose") || name.includes("rna_qc") || name.includes("2600") && !name.includes("tape");
    });
    if (gelImg) gel_image_src = path5.join(inputDir, gelImg);
  }
  let gel_image_src2 = wetLabData.gel_image_src2 || "";
  if (!gel_image_src2) {
    const files = await fs5.readdir(inputDir).catch(() => []);
    const gelImgs = files.filter((f) => {
      const name = f.toLowerCase();
      return name.includes("gel") || name.includes("agarose") || name.includes("rna_qc") || name.includes("2600") && !name.includes("tape");
    });
    if (gelImgs.length > 1) {
      const secondGelImg = gelImgs.find((f) => path5.join(inputDir, f) !== gel_image_src);
      if (secondGelImg) gel_image_src2 = path5.join(inputDir, secondGelImg);
    }
  }
  let lane_mapping = wetLabData.lane_mapping || null;
  if (lane_mapping && (!lane_mapping.rows || lane_mapping.rows.length === 0)) {
    lane_mapping = null;
  }
  if (!lane_mapping) {
    const files = await fs5.readdir(inputDir).catch(() => []);
    const laneFile = files.find((f) => {
      const name = f.toLowerCase();
      return name.includes("lane");
    });
    if (laneFile) {
      try {
        const filePath = path5.join(inputDir, laneFile);
        const rows = await readExcelRows(filePath);
        const lanes = [];
        for (const row of rows) {
          const keys = Object.keys(row);
          const laneKeys = keys.filter((k) => k.toLowerCase().includes("lane")).sort();
          const sampleKeys = keys.filter((k) => k.toLowerCase().includes("sample") || k.toLowerCase().includes("name")).sort();
          const pairsCount = Math.min(laneKeys.length, sampleKeys.length);
          for (let i = 0; i < pairsCount; i++) {
            const laneVal = row[laneKeys[i]];
            const sampleVal = row[sampleKeys[i]];
            if (laneVal !== void 0 && laneVal !== null && laneVal !== "") {
              lanes.push({
                lane: String(laneVal).trim(),
                sample: sampleVal ? String(sampleVal).trim() : ""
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
        const headers = ["Lane ID", "Sample Name"];
        const gridRows = lanes.map((item) => [item.lane, item.sample]);
        lane_mapping = { headers, rows: gridRows };
      } catch {
      }
    }
  }
  let tapestation_images = wetLabData.tapestation_images || [];
  if (tapestation_images.length === 0) {
    const files = await fs5.readdir(inputDir).catch(() => []);
    const tapeImages = files.filter((f) => {
      const name = f.toLowerCase();
      return /\.(png|jpg|jpeg)$/i.test(f) && (name.includes("tapestation") || name.includes("profile") || name.includes("size_dist") || name.includes("tape"));
    }).map((f) => path5.join(inputDir, f)).sort((a, b) => a.localeCompare(b));
    tapestation_images = tapeImages.map((p, idx) => {
      const sId = samples[idx] || `Sample ${idx + 1}`;
      let src = p;
      try {
        if (fs5.existsSync(p)) {
          const ext = path5.extname(p).toLowerCase().substring(1) || "png";
          const base64 = fs5.readFileSync(p).toString("base64");
          src = `data:image/${ext};base64,${base64}`;
        }
      } catch (e) {
      }
      return { sample_id: sId, src };
    });
  }
  let sequencing_stats = [];
  let ref_stats = {};
  let total_genes = 0;
  let mapping_stats = [];
  let assembly_stats = [];
  let total_transcripts = 0;
  let mean_transcript_size = 0;
  let diff_expr_stats = [];
  let dge_chart_labels = [];
  let dge_chart_up = [];
  let dge_chart_down = [];
  let dge_figures = [];
  let pathway_stats = [];
  let go_distribution = [];
  let dge_comparison_table = { headers: [], rows: [] };
  let raw_sequencing_table = { headers: [], rows: [] };
  let dge_group_table = { headers: [], rows: [] };
  let func_assets = {
    go_results_xlsx: "",
    kegg_results_xlsx: "",
    go_results_preview: [],
    kegg_results_preview: [],
    kegg_pathway_image_src: "",
    enrichment_image_src: "",
    barplot_image_src: "",
    dotplot_image_src: "",
    enrichment_plots: []
  };
  let deliverables_tree = "";
  let qc_issues = [];
  let pca_plots = [];
  let correlation_plots = [];
  if (!isInterim) {
    sequencing_stats = await getSequencingStats(inputDir, config);
    raw_sequencing_table = await getRawSequencingTable(inputDir);
    ref_stats = await getReferenceStats(inputDir, metadataOverride);
    total_genes = ref_stats?.total_genes || 0;
    mapping_stats = await getMappingStats(inputDir, config);
    assembly_stats = await getAssemblyStats(inputDir, config);
    const merged = assembly_stats.find((s) => String(s.sample).toLowerCase().includes("merged"));
    total_transcripts = Number(merged?.num_transcripts) || 0;
    mean_transcript_size = Number(merged?.mean_size) || 0;
    const dgeThresholds = {
      fdr: metadataOverride?.fdr || config.dge_thresholds.fdr,
      log2fc: metadataOverride?.log2fc || config.dge_thresholds.log2fc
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
    console.log(chalk.cyan(`    [Stats Debug] sequencing_stats count: ${sequencing_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] mapping_stats count: ${mapping_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] assembly_stats count: ${assembly_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] diff_expr_stats count: ${diff_expr_stats.length}`));
    console.log(chalk.cyan(`    [Stats Debug] dge_figures count: ${dge_figures.length}`));
    deliverables_tree = await getDeliverablesTree(inputDir);
    qc_issues = runQcChecks(sequencing_stats, mapping_stats, config);
  }
  const componentsDir = getComponentsDir();
  const gffcompare_codes_src = isInterim ? "" : await findComponentAsset(componentsDir, "gffcompare_codes.png");
  const edgeRWorkflow = path5.join(getAssetsDir(), "workflowedger.jpg");
  const workflow_figure_src = isInterim ? "" : isEdgeR && await fs5.pathExists(edgeRWorkflow) ? edgeRWorkflow : await findComponentAsset(componentsDir, ["workflow.png", "workflow.svg"]);
  const stringtie_merge_figure_src = isInterim ? "" : await findComponentAsset(componentsDir, "stringtie_merge_illustration.svg");
  const isoforms_figure_src = isInterim ? "" : await findComponentAsset(componentsDir, "isoforms.png");
  const pathway_ex_figure_src = isInterim ? "" : await findComponentAsset(componentsDir, "pathway_ex.png");
  const logoDefault = path5.join(getAssetsDir(), "logo.png");
  const logo_path = metadataOverride?.logo || (await fs5.pathExists(logoDefault) ? logoDefault : "");
  const unipathDefault = path5.join(getAssetsDir(), "unipath.png");
  const unipath_logo_path = await fs5.pathExists(unipathDefault) ? unipathDefault : "";
  const reference_organism = isInterim ? "" : ref_stats?.organism && ref_stats.organism !== "Reference organism" ? ref_stats.organism : metadataOverride?.reference_organism || metadataOverride?.organism || project_details.reference_organism || readmeData.reference_organism || wetLabData.reference_organism || "Reference Organism";
  const refLink = ref_stats?.ref_genome_link || metadataOverride?.ref_genome_link || project_details.ref_genome_link || readmeData.ref_genome_link || "";
  if (!static_snippets.reference) {
    static_snippets.reference = {};
  }
  const linkHtml = refLink ? `downloaded from <a href="${refLink}" target="_blank" rel="noopener noreferrer" class="genome-link">${refLink}</a>` : `used`;
  static_snippets.reference.genome_source = `Based on information received from client, the reference genome of <strong>${reference_organism}</strong> was ${linkHtml} and considered for analysis.`;
  return {
    project_id: metadataOverride?.projectId || wetLabData.project_id || project_details.project_id || readmeData.project_id || path5.basename(inputDir),
    report_date: metadataOverride?.report_date || metadataOverride?.date || wetLabData.report_date || wetLabData.date || wetLabData.reportDate || wetLabData.project_date || wetLabData.Date || project_details.report_date || project_details.date || readmeData.report_date || readmeData.date || (/* @__PURE__ */ new Date()).toLocaleDateString(),
    client_name: metadataOverride?.client_name || metadataOverride?.clientName || wetLabData.client_name || project_details.client_name || "Unknown",
    client_org: metadataOverride?.client_org || wetLabData.client_org || project_details.client_org || "Unknown",
    project_pi: metadataOverride?.piName || wetLabData.project_pi || project_details.project_pi || readmeData.project_pi || "",
    submitted_to: wetLabData.submitted_to || metadataOverride?.submitted_to || "Dr. Amit Gupta",
    ref_genome_link: refLink,
    application: wetLabData.application || project_details.application || readmeData.application || "",
    no_of_samples: wetLabData.no_of_samples || project_details.no_of_samples || readmeData.no_of_samples || String(sample_count),
    sample_count: wetLabData.sample_count !== void 0 ? Number(wetLabData.sample_count) : wetLabData.no_of_samples !== void 0 && !isNaN(Number(wetLabData.no_of_samples)) ? Number(wetLabData.no_of_samples) : sample_count,
    samples: wetLabData.samples && wetLabData.samples.length > 0 ? wetLabData.samples : samples,
    qubit_data: (() => {
      if (wetLabData.qubit_data) {
        if (wetLabData.qubit_data.headers && wetLabData.qubit_data.rows) {
          return wetLabData.qubit_data;
        }
        if (Array.isArray(wetLabData.qubit_data) && wetLabData.qubit_data.length > 0) {
          const savedHasData = wetLabData.qubit_data.some((q) => q.conc !== "N/A" && q.conc !== "");
          const parsedHasData = qubit_data && qubit_data.length > 0 && qubit_data.some((q) => q.conc !== "N/A" && q.conc !== "");
          if (!savedHasData && parsedHasData) {
            return qubit_data;
          }
          return wetLabData.qubit_data.map((savedRow) => {
            const parsedRow = qubit_data.find((p) => p.sample_id.toLowerCase() === savedRow.sample_id.toLowerCase());
            return {
              sample_id: savedRow.sample_id,
              conc: (savedRow.conc === "N/A" || savedRow.conc === "") && parsedRow && parsedRow.conc !== "N/A" ? parsedRow.conc : savedRow.conc,
              vol: (savedRow.vol === "N/A" || savedRow.vol === "") && parsedRow && parsedRow.vol !== "N/A" ? parsedRow.vol : savedRow.vol,
              yield: (savedRow.yield === "N/A" || savedRow.yield === "") && parsedRow && parsedRow.yield !== "N/A" ? parsedRow.yield : savedRow.yield,
              remarks: savedRow.remarks || (parsedRow ? parsedRow.remarks : "")
            };
          });
        }
      }
      return qubit_data;
    })(),
    library_sizes: wetLabData.library_sizes && wetLabData.library_sizes.length > 0 ? wetLabData.library_sizes : library_sizes,
    sequencing_stats,
    reference_organism,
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
    pathway_image_src: "",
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
    static_content,
    static_snippets,
    dgeMethod,
    novel_isoforms_count,
    // Wet lab overrides
    service_type: wetLabData.service_type || (is16S ? "16S Metagenome Sequencing & Analysis" : "Transcriptome Sequencing"),
    platform: wetLabData.platform || (is16S ? "Illumina Miseq platform" : "Illumina Novaseq X Plus"),
    read_length: wetLabData.read_length || (is16S ? "2 X 300 PE" : "2 X 150 PE"),
    data_throughput: wetLabData.data_throughput || (is16S ? "~1,00,000 reads/sample" : "~06GB / Sample"),
    sample_type: wetLabData.sample_type || (is16S ? "Root" : "Leaf"),
    shipping_condition: wetLabData.shipping_condition || "NA",
    no_of_libraries_prepared: wetLabData.no_of_libraries_prepared || wetLabData.no_of_samples || String(sample_count),
    gel_image_src,
    gel_image_src2,
    lane_mapping,
    tapestation_images: tapestation_images ? tapestation_images.map((img) => {
      let src = img.src;
      try {
        if (src && !src.startsWith("data:") && !src.startsWith("http")) {
          let decodedSrc = src;
          try {
            decodedSrc = decodeURIComponent(src);
          } catch (e) {
          }
          if (decodedSrc.startsWith("file:///")) decodedSrc = decodedSrc.replace("file:///", "/");
          if (decodedSrc.startsWith("file://")) decodedSrc = decodedSrc.replace("file://", "");
          let resolved = path5.isAbsolute(decodedSrc) ? decodedSrc : path5.join(inputDir, decodedSrc);
          if (!fs5.existsSync(resolved)) {
            resolved = path5.isAbsolute(decodedSrc) ? decodedSrc : path5.join(process.cwd(), decodedSrc);
          }
          if (!fs5.existsSync(resolved)) {
            const basename = path5.basename(decodedSrc);
            const findFile = (dir) => {
              try {
                const entries = fs5.readdirSync(dir);
                for (const entry of entries) {
                  const full = path5.join(dir, entry);
                  if (entry === basename) return full;
                  try {
                    if (fs5.statSync(full).isDirectory()) {
                      const found2 = findFile(full);
                      if (found2) return found2;
                    }
                  } catch {
                  }
                }
              } catch {
              }
              return null;
            };
            const found = findFile(inputDir);
            if (found) resolved = found;
          }
          console.log(chalk.gray(`[TapeStation] sample="${img.sample_id}" src="${src.substring(0, 80)}" resolved="${resolved}" exists=${fs5.existsSync(resolved)}`));
          if (fs5.existsSync(resolved)) {
            const ext = path5.extname(resolved).toLowerCase().substring(1) || "png";
            const base64 = fs5.readFileSync(resolved).toString("base64");
            src = `data:image/${ext};base64,${base64}`;
            console.log(chalk.green(`[TapeStation] \u2713 Converted ${path5.basename(resolved)} to base64`));
          } else {
            console.log(chalk.red(`[TapeStation] \u2717 File not found anywhere: ${decodedSrc}`));
          }
        } else if (src && src.startsWith("data:")) {
          console.log(chalk.green(`[TapeStation] \u2713 Already base64 for sample="${img.sample_id}"`));
        }
      } catch (e) {
        console.log(chalk.red(`[TapeStation] error: ${e}`));
      }
      return { ...img, src };
    }) : [],
    conclusions: (() => {
      const rawConclusions = wetLabData.conclusions || wetLabData.wet_lab_inferences || wetLabData.inferences || wetLabData.conclusion || wetLabNotes && wetLabNotes.conclusions;
      const cleanList = [];
      if (rawConclusions) {
        for (const c of rawConclusions) {
          if (typeof c === "string") {
            const parts = c.split(/[•*\n]+/);
            for (const part of parts) {
              const cleaned = part.replace(/^[-\u2013\u2014\u2022*\s]+/, "").trim();
              if (cleaned) {
                cleanList.push(cleaned);
              }
            }
          } else if (c) {
            const cleaned = String(c).replace(/^[-\u2013\u2014\u2022*\s]+/, "").trim();
            if (cleaned) {
              cleanList.push(cleaned);
            }
          }
        }
      }
      return cleanList;
    })(),
    library_kit: wetLabData.library_kit || "",
    size_range: wetLabData.size_range || "",
    chemistry: wetLabData.chemistry || "",
    activePages: wetLabData.activePages || [],
    rna_isolation_qc: wetLabData.rna_isolation_qc || wetLabNotes && wetLabNotes.rna_isolation_qc || "",
    rna_isolation_qc_header: wetLabData.rna_isolation_qc_header || "Isolation and Quantitative analysis of DNA:",
    raw_wet_lab_data: wetLabData,
    ...metagenomeData
  };
}
function runQcChecks(sequencing, mapping, config) {
  const issues = [];
  const { mapping_rate, q30_rate, min_reads } = config.qc_thresholds;
  for (const row of sequencing) {
    const sample = String(row.sample ?? "Unknown");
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
    const sample = String(row.sample_name ?? "Unknown");
    const pct = asFloat(row.percent_mapped);
    if (pct !== null && pct < mapping_rate) {
      issues.push(`QC: ${sample} mapping rate (${pct}%) below threshold (${mapping_rate}%)`);
    }
  }
  return issues;
}
async function loadStaticContent() {
  const staticContentPath = getStaticContentPath();
  if (await fs5.pathExists(staticContentPath)) {
    try {
      return JSON.parse(await fs5.readFile(staticContentPath, "utf-8"));
    } catch {
      console.warn(chalk.yellow("Warning: Could not load static content JSON"));
    }
  }
  return {};
}
async function parseReadme(inputDir) {
  for (const readmeFile of ["Readme.txt", "README.txt", "readme.txt"]) {
    const readmePath = path5.join(inputDir, readmeFile);
    if (await fs5.pathExists(readmePath)) {
      try {
        const content = await fs5.readFile(readmePath, "utf-8");
        const details = {};
        const patterns = {
          project_id: /Project\s*ID\s*:\s*(.+)/i,
          project_pi: /Project\s*PI\s*:\s*(.+)/i,
          application: /Application\s*:\s*(.+)/i,
          no_of_samples: /No\s*of\s*Samples\s*:\s*(.+)/i
        };
        for (const [key, pattern] of Object.entries(patterns)) {
          const match = content.match(pattern);
          if (match) details[key] = match[1].trim();
        }
        return details;
      } catch {
        console.warn(chalk.yellow("Warning: Could not parse README"));
      }
    }
  }
  return {};
}
async function getProjectDetails(inputDir) {
  const metadataPath = path5.join(inputDir, "metadata.json");
  let metadata = {};
  if (await fs5.pathExists(metadataPath)) {
    try {
      metadata = JSON.parse(await fs5.readFile(metadataPath, "utf-8"));
    } catch {
      console.warn(chalk.yellow("Warning: Could not parse metadata.json"));
    }
  }
  return {
    project_id: String(metadata.project_id ?? ""),
    project_pi: String(metadata.project_pi ?? ""),
    client_name: String(metadata.client_name ?? ""),
    client_org: String(metadata.client_org ?? ""),
    application: String(metadata.application ?? ""),
    no_of_samples: String(metadata.no_of_samples ?? ""),
    reference_organism: String(metadata.reference_organism ?? metadata.organism ?? ""),
    report_date: String(metadata.report_date ?? metadata.date ?? "")
  };
}
async function validateDeliverablesStructure(inputDir, config) {
  const warnings = [];
  for (const dir of config.required_directories) {
    if (!await fs5.pathExists(path5.join(inputDir, dir))) {
      warnings.push(`Missing required directory: ${dir}`);
    }
  }
  const groups = config.optional_directory_groups || {};
  for (const [label, options] of Object.entries(groups)) {
    const dirs = Array.isArray(options) ? options : [];
    const found = await Promise.all(dirs.map((d) => fs5.pathExists(path5.join(inputDir, d))));
    if (!found.some(Boolean)) {
      warnings.push(`Missing ${label} data folder (expected one of: ${options.join(", ")})`);
    }
  }
  return warnings;
}
async function readExcelRows(filePath) {
  if (filePath.toLowerCase().endsWith(".txt") || filePath.toLowerCase().endsWith(".tsv")) {
    const content = await fs5.readFile(filePath, "utf-8");
    const lines = content.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 1) return [];
    const headers = lines[0].split("	").map((h) => h.trim());
    const results = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split("	");
      const obj = {};
      let hasValue = false;
      headers.forEach((h, idx) => {
        const val = cols[idx] ? cols[idx].trim() : "";
        obj[h] = val;
        if (val !== "") hasValue = true;
      });
      if (hasValue) {
        results.push(obj);
      }
    }
    return results;
  }
  const buf = await fs5.readFile(filePath);
  const workbook = XLSX.read(buf, {
    type: "buffer",
    cellFormula: false,
    cellHTML: false,
    cellText: false,
    cellStyles: false
  });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet);
  return rows.filter((r) => {
    return Object.values(r).some(
      (v) => v !== null && v !== void 0 && String(v).trim() !== ""
    );
  });
}
async function findExcelFiles(dir, predicate) {
  if (!await fs5.pathExists(dir)) return [];
  const files = await fs5.readdir(dir);
  return files.filter((f) => predicate(f.toLowerCase()) && /\.(xlsx|xls|csv|txt|tsv)$/i.test(f)).map((f) => path5.join(dir, f));
}
async function getSamples(inputDir, config) {
  const metadataPath = path5.join(inputDir, "metadata.json");
  if (await fs5.pathExists(metadataPath)) {
    try {
      const meta = JSON.parse(await fs5.readFile(metadataPath, "utf-8"));
      if (Array.isArray(meta.samples) && meta.samples.length) {
        return meta.samples.map((s) => String(s));
      }
    } catch {
    }
  }
  const sheetPath = path5.join(inputDir, "sample_sheet.xlsx");
  if (await fs5.pathExists(sheetPath)) {
    try {
      const rows = await readExcelRows(sheetPath);
      const names = rows.map((r) => pickColumn(r, ["Sample", "Sample Name", "sample", "SampleID"])).filter(Boolean).map(String);
      if (names.length) return [...new Set(names)];
    } catch {
    }
  }
  const samples = [];
  const rawDataDir = path5.join(inputDir, "01_Raw_Data");
  const aliases = config.column_mapping.raw_stats.sample_col;
  const statsFiles = await findExcelFiles(rawDataDir, (n) => n.includes("raw") || n.includes("stats"));
  for (const filePath of statsFiles) {
    try {
      const data = await readExcelRows(filePath);
      if (data.length === 0) continue;
      const sampleNames = /* @__PURE__ */ new Set();
      for (const row of data) {
        const val = String(pickColumn(row, aliases) ?? "");
        if (!val) continue;
        const match = val.match(/^([^_.]+)/);
        if (match) sampleNames.add(match[1]);
        else sampleNames.add(val);
      }
      samples.push(...sampleNames);
    } catch (e) {
      console.warn(chalk.yellow(`Warning: Could not parse samples from ${path5.basename(filePath)}: ${e}`));
    }
  }
  return [...new Set(samples)];
}
async function getQubitData(inputDir, samples) {
  const results = [];
  const searchDirs = [inputDir, path5.join(inputDir, "01_Raw_Data")];
  for (const dir of searchDirs) {
    for (const filePath of await findExcelFiles(dir, (n) => n.includes("qubit"))) {
      try {
        const rows = await readExcelRows(filePath);
        for (const row of rows) {
          const sample = String(pickColumn(row, ["Sample", "Sample Name", "sample", "SampleID"]) ?? "");
          const conc = pickColumn(row, ["Concentration", "Qubit", "ng/ul", "ng/uL", "Value", "conc"]);
          const vol = pickColumn(row, ["Volume", "vol", "Vol"]);
          const yld = pickColumn(row, ["Yield", "yield"]);
          const rem = pickColumn(row, ["Remarks", "remarks", "Note"]);
          if (sample || conc !== void 0) {
            results.push({
              sample_id: sample || `Sample ${results.length + 1}`,
              conc: conc !== void 0 ? String(conc) : "N/A",
              vol: vol !== void 0 ? String(vol) : "N/A",
              yield: yld !== void 0 ? String(yld) : "N/A",
              remarks: rem !== void 0 ? String(rem) : ""
            });
          }
        }
      } catch {
      }
    }
  }
  if (results.length === 0 && samples.length) {
    return samples.map((s) => ({
      sample_id: s,
      conc: "N/A",
      vol: "N/A",
      yield: "N/A",
      remarks: ""
    }));
  }
  return results;
}
async function getLibrarySizes(inputDir, samples, sampleCount) {
  const sizes = [];
  const searchDirs = [inputDir, path5.join(inputDir, "01_Raw_Data")];
  for (const dir of searchDirs) {
    for (const filePath of await findExcelFiles(
      dir,
      (n) => n.includes("tape") || n.includes("library") || n.includes("bioanalyzer")
    )) {
      try {
        const rows = await readExcelRows(filePath);
        for (const row of rows) {
          const size = asFloat(
            pickColumn(row, ["Size", "Mean Size", "Peak Size", "Library Size", "bp"])
          );
          if (size !== null) sizes.push(Math.round(size));
        }
      } catch {
      }
    }
  }
  if (sizes.length >= sampleCount && sampleCount > 0) {
    return sizes.slice(0, sampleCount);
  }
  const fallback = 450;
  return Array(Math.max(sampleCount, 1)).fill(sizes[0] ?? fallback);
}
async function getSequencingStats(inputDir, config) {
  const stats = [];
  const cols = config.column_mapping.raw_stats;
  const workbookPath = await findStatsWorkbook(inputDir, RAW_STATS_PATTERNS, RAW_STATS_DIRS);
  if (!workbookPath) {
    console.warn(chalk.yellow("Warning: No raw/sequencing stats workbook found"));
    return stats;
  }
  try {
    console.log(chalk.gray(`  Raw stats: ${path5.basename(workbookPath)}`));
    const data = await readExcelRows(workbookPath);
    for (const row of data) {
      const sample = pickColumn(row, cols.sample_col);
      const totalReads = pickColumn(row, cols.reads_col);
      if (!isSampleNameValid(sample)) {
        continue;
      }
      stats.push({
        sample: sample ?? "Unknown",
        total_reads_r1: pickColumn(row, cols.reads_r1_col ?? []) ?? "N/A",
        total_reads_r2: pickColumn(row, cols.reads_r2_col ?? []) ?? "N/A",
        total_reads: totalReads ?? "N/A",
        total_bases: pickColumn(row, cols.bases_col) ?? "N/A",
        data_gb: pickColumn(row, cols.gb_col) ?? "N/A",
        raw_reads: totalReads ?? "N/A",
        clean_reads: totalReads ?? "N/A",
        q30: pickColumn(row, cols.q30_col) ?? "N/A",
        gc_content: pickColumn(row, cols.gc_col ?? ["GC%", "GC"]) ?? "N/A"
      });
    }
  } catch (e) {
    console.warn(chalk.yellow(`Warning: Could not parse sequencing stats: ${e}`));
  }
  return stats;
}
async function getRawSequencingTable(inputDir) {
  const empty = { headers: [], rows: [] };
  const workbookPath = await findStatsWorkbook(inputDir, RAW_STATS_PATTERNS, RAW_STATS_DIRS);
  if (!workbookPath) return empty;
  try {
    const data = await readExcelRows(workbookPath);
    if (data.length > 0) {
      const headers = Object.keys(data[0]);
      const rows = data.map((row) => headers.map((h) => {
        const val = row[h];
        if (val === void 0 || val === null) return "";
        if (typeof val === "number") {
          if (Number.isInteger(val) && val > 1e3) {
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
async function getReferenceStats(inputDir, metadataOverride) {
  const stats = {
    total_scaffolds: "N/A",
    genome_length: "N/A",
    mean_scaffold_size: "N/A",
    max_scaffold_size: "N/A",
    total_genes: 0,
    organism: "Reference organism",
    source: "N/A",
    features: {},
    ref_genome_link: ""
  };
  if (metadataOverride?.total_genes || metadataOverride?.total_genes === 0) {
    stats.total_genes = Number(metadataOverride.total_genes);
    stats.organism = String(metadataOverride.reference_organism || metadataOverride.organism || "");
    stats.source = "metadata.json";
    if (metadataOverride.total_scaffolds) stats.total_scaffolds = String(metadataOverride.total_scaffolds);
    if (metadataOverride.genome_length) stats.genome_length = String(metadataOverride.genome_length);
    if (metadataOverride.mean_scaffold_size) stats.mean_scaffold_size = String(metadataOverride.mean_scaffold_size);
    if (metadataOverride.max_scaffold_size) stats.max_scaffold_size = String(metadataOverride.max_scaffold_size);
    if (metadataOverride.ref_genome_link) stats.ref_genome_link = String(metadataOverride.ref_genome_link);
    if (metadataOverride.skip_reference_scan || metadataOverride.total_genes && metadataOverride.genome_length && metadataOverride.genome_length !== "N/A") {
      return stats;
    }
  }
  const refDirCandidates = [
    path5.join(inputDir, "02_Reference_Genome_and_GFF"),
    path5.join(inputDir, "02_reference_genome_and_gff"),
    path5.join(inputDir, "Data_deliverables", "02_Reference_Genome_and_GFF"),
    path5.join(inputDir, "Data_deliverables", "02_reference_genome_and_gff"),
    path5.join(inputDir, "02_Reference"),
    path5.join(inputDir, "02_reference"),
    path5.join(inputDir, "reference")
  ];
  let refDir;
  for (const cand of refDirCandidates) {
    if (await fs5.pathExists(cand)) {
      refDir = cand;
      break;
    }
  }
  if (!refDir) {
    try {
      const searchDirs = [inputDir, path5.join(inputDir, "Data_deliverables")];
      for (const sDir of searchDirs) {
        if (await fs5.pathExists(sDir)) {
          const entries = await fs5.readdir(sDir, { withFileTypes: true });
          const found = entries.find((e) => e.isDirectory() && (e.name.startsWith("02_") || /reference/i.test(e.name)));
          if (found) {
            refDir = path5.join(sDir, found.name);
            break;
          }
        }
      }
    } catch {
    }
  }
  if (!refDir) refDir = refDirCandidates[0];
  if (await fs5.pathExists(refDir)) {
    try {
      const files = await fs5.readdir(refDir);
      const txtFile = files.find((f) => /readme/i.test(f) && f.toLowerCase().endsWith(".txt")) || files.find((f) => f.toLowerCase().endsWith(".txt"));
      if (txtFile) {
        const textPath = path5.join(refDir, txtFile);
        const textContent = await fs5.readFile(textPath, "utf-8");
        const urlMatch = textContent.match(/(https?:\/\/[^\s\)\(\<\>\"]+)/i) || textContent.match(/(ftp:\/\/[^\s\)\(\<\>\"]+)/i);
        if (urlMatch) {
          stats.ref_genome_link = urlMatch[1].trim().replace(/[\.\,\;\)]+$/, "");
        }
        const orgMatch = textContent.match(/(?:reference\s+)?organism[:\s]+([^\n\r]+)/i) || textContent.match(/species[:\s]+([^\n\r]+)/i) || textContent.match(/genome[:\s]+([^\n\r]+)/i);
        if (orgMatch) {
          const extracted = orgMatch[1].trim().replace(/^['"]|['"]$/g, "");
          if (extracted.length > 2 && !extracted.toLowerCase().startsWith("http")) {
            stats.organism = extracted;
          }
        } else {
          const binomialMatch = textContent.match(/\b([A-Z][a-z]+\s+[a-z]+)\b/);
          if (binomialMatch && !["Reference Organism", "Organism Name", "Read Me"].includes(binomialMatch[1])) {
            stats.organism = binomialMatch[1].trim();
          }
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
      stats.organism = gtfStats.organism || stats.organism;
      stats.source = gtfPath;
      const filteredFeatures = {};
      const targetKeys = ["mRNA", "CDS", "exon", "gene"];
      if (gtfStats.features) {
        for (const rawKey of Object.keys(gtfStats.features)) {
          const matchingTarget = targetKeys.find((tk) => tk.toLowerCase() === rawKey.toLowerCase());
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
  if (fastaPath && (!stats.genome_length || stats.genome_length === "N/A")) {
    try {
      console.log(chalk.gray(`  Scanning reference FASTA: ${path5.basename(fastaPath)}`));
      const fastaStats = await getFastaGenomeStats(fastaPath);
      stats.total_scaffolds = fastaStats.total.toLocaleString();
      stats.genome_length = fastaStats.length.toLocaleString();
      stats.mean_scaffold_size = fastaStats.mean.toLocaleString();
      stats.max_scaffold_size = fastaStats.max.toLocaleString();
      if (!stats.total_genes) stats.total_genes = fastaStats.total;
      if (stats.source === "N/A") stats.source = path5.basename(fastaPath);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.warn(chalk.yellow(`Warning: Could not scan reference FASTA (${msg})`));
    }
  }
  const metadataPath = path5.join(inputDir, "metadata.json");
  if (await fs5.pathExists(metadataPath)) {
    try {
      const fileMeta = JSON.parse(await fs5.readFile(metadataPath, "utf-8"));
      if (fileMeta.reference_organism || fileMeta.organism) {
        stats.organism = fileMeta.reference_organism || fileMeta.organism;
      }
      if (fileMeta.total_genes !== void 0) {
        stats.total_genes = Number(fileMeta.total_genes);
      }
    } catch {
    }
  }
  return stats;
}
function isSampleNameValid(name) {
  if (name === null || name === void 0) return false;
  const s = String(name).trim();
  if (s === "" || s.toLowerCase() === "unknown" || s.toLowerCase() === "n/a" || s.toLowerCase() === "sample_name" || s.toLowerCase() === "sample name" || s.toLowerCase() === "sample" || s.toLowerCase() === "sample id" || s.toLowerCase() === "sampleid" || s.toLowerCase() === "id") {
    return false;
  }
  return true;
}
async function getMappingStats(inputDir, config) {
  const stats = [];
  const cols = config.column_mapping.mapping_stats;
  let workbookPath = await findStatsWorkbook(inputDir, MAPPING_STATS_PATTERNS, MAPPING_STATS_DIRS);
  if (!workbookPath) {
    const rawDir = path5.join(inputDir, "01_Raw_Data");
    if (await fs5.pathExists(rawDir)) {
      const candidates = await findExcelFiles(rawDir, (n) => n.includes("mapping") || n.includes("alignment"));
      if (candidates.length > 0) workbookPath = candidates[0];
    }
  }
  if (!workbookPath) {
    console.warn(chalk.yellow("Warning: No mapping stats workbook found"));
    return stats;
  }
  try {
    console.log(chalk.gray(`  Mapping stats: ${path5.basename(workbookPath)}`));
    const data = await readExcelRows(workbookPath);
    for (const row of data) {
      const sample_name = pickColumn(row, cols.sample_col);
      const total_reads = pickColumn(row, cols.total_reads_col);
      if (!isSampleNameValid(sample_name)) {
        continue;
      }
      stats.push({
        sample_name: sample_name ?? "Unknown",
        total_reads: total_reads ?? "N/A",
        mapped_reads: pickColumn(row, cols.mapped_reads_col) ?? "N/A",
        percent_mapped: pickColumn(row, cols.pct_mapped_col) ?? "N/A",
        unique_reads: pickColumn(row, cols.unique_reads_col) ?? "N/A",
        percent_unique: pickColumn(row, cols.pct_unique_col) ?? "N/A"
      });
    }
  } catch (e) {
    console.warn(chalk.yellow(`Warning: Could not parse mapping stats: ${e}`));
  }
  return stats;
}
async function getAssemblyStats(inputDir, config) {
  const stats = [];
  const cols = config.column_mapping.assembly_stats;
  const workbookPath = await findStatsWorkbook(inputDir, ASSEMBLY_STATS_PATTERNS, ASSEMBLY_STATS_DIRS);
  if (workbookPath) {
    try {
      console.log(chalk.gray(`  Assembly stats: ${path5.basename(workbookPath)}`));
      const data = await readExcelRows(workbookPath);
      for (const row of data) {
        const sample = pickColumn(row, cols.sample_col);
        if (!isSampleNameValid(sample)) {
          continue;
        }
        stats.push({
          sample: sample ?? "Unknown",
          num_transcripts: pickColumn(row, cols.transcripts_col) ?? "0",
          total_bp: pickColumn(row, cols.total_bp_col) ?? "N/A",
          mean_size: pickColumn(row, cols.mean_size_col) ?? "0",
          max_size: pickColumn(row, cols.max_size_col) ?? "0"
        });
      }
      return stats;
    } catch (e) {
      console.warn(chalk.yellow(`Warning: Could not parse assembly workbook: ${e}`));
    }
  }
  const fastaDirs = [
    "04_transcript_sequences_fasta",
    "04_Transcript_Sequences_FASTA",
    "03_transcript_assembly_gtf",
    "03_Transcript_Assembly_GTF",
    "04_transcript_assembly_gtf"
  ];
  for (const rel of fastaDirs) {
    const dir = path5.join(inputDir, rel);
    if (!await fs5.pathExists(dir)) continue;
    const files = (await fs5.readdir(dir)).filter((f) => /\.(fasta|fa)$/i.test(f)).sort((a, b) => a.localeCompare(b));
    for (const file of files) {
      if (/gffcompare|novel|merged_transcripts/i.test(file) && !/^merged\.fasta$/i.test(file)) {
        continue;
      }
      const filePath = path5.join(dir, file);
      try {
        const row = await parseFastaAssemblyStats(filePath);
        const sampleLabel = /^merged/i.test(file) ? "merged.fasta" : row.sample.replace(/Aligned_transcript$/i, "").replace(/Aligned_?/i, "") || row.sample;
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
    console.warn(chalk.yellow("Warning: No assembly statistics found (workbook or per-sample FASTA/GTF)"));
  }
  return stats;
}
async function parseNovelIsoformsInfo(inputDir) {
  const possibleDirs = [
    path5.join(inputDir, "03_transcript_assembly_gtf"),
    path5.join(inputDir, "Data_deliverables", "03_transcript_assembly_gtf"),
    path5.join(inputDir, "03_assembly_gtf"),
    path5.join(inputDir, "03_assembly"),
    inputDir
  ];
  for (const dir of possibleDirs) {
    if (!await fs5.pathExists(dir)) continue;
    const files = await fs5.readdir(dir);
    const targetFile = files.find(
      (f) => /novel/i.test(f) && /\.(gtf|gff|gff3|fa|fasta|txt)$/i.test(f)
    );
    if (targetFile) {
      const filePath = path5.join(dir, targetFile);
      try {
        const content = await fs5.readFile(filePath, "utf8");
        const lines = content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
        const nonCommentLines = lines.filter((l) => !l.startsWith("#"));
        let count = 0;
        if (/\.(fa|fasta)$/i.test(targetFile)) {
          count = nonCommentLines.filter((l) => l.startsWith(">")).length;
        } else {
          const transcriptLines = nonCommentLines.filter((l) => {
            const parts = l.split("	");
            return parts.length >= 3 && /^(transcript|mRNA)$/i.test(parts[2]);
          });
          if (transcriptLines.length > 0) {
            count = transcriptLines.length;
          } else {
            const transcriptIds = /* @__PURE__ */ new Set();
            for (const line of nonCommentLines) {
              const match = line.match(/transcript_id\s+["']?([^"';]+)["']?/i);
              if (match) {
                transcriptIds.add(match[1]);
              }
            }
            if (transcriptIds.size > 0) {
              count = transcriptIds.size;
            } else {
              count = nonCommentLines.length;
            }
          }
        }
        console.log(chalk.green(`  Parsed novel isoforms count: ${count.toLocaleString()} from ${targetFile}`));
        return { count, fileName: targetFile };
      } catch (err) {
        console.warn(chalk.yellow(`Warning: Could not parse novel isoforms file ${targetFile}: ${err}`));
      }
    }
  }
  return null;
}
function findNumericColumn(data, aliases) {
  if (!data?.length) return null;
  const columns = Object.keys(data[0]);
  const normMap = {};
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
        if (val !== void 0 && val !== null && val !== "") {
          totalChecked++;
          const num = asFloat(val);
          if (num !== null && !Number.isNaN(num)) {
            numericCount++;
          }
        }
      }
      if (totalChecked === 0 || numericCount / totalChecked >= 0.5) {
        return matchedCol;
      }
    }
  }
  return null;
}
async function findExcelFilesRecursive(dir, predicate) {
  if (!await fs5.pathExists(dir)) return [];
  const results = [];
  async function scan(currentDir, depth) {
    if (depth > 3) return;
    const name = path5.basename(currentDir).toLowerCase();
    if (name.includes("raw_data") || name.includes("fasta") || name.includes("gtf")) return;
    const entries = await fs5.readdir(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path5.join(currentDir, entry.name);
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
async function chooseFile(files) {
  if (!files || files.length === 0) return null;
  const existing = [];
  for (const f of files) {
    if (await fs5.pathExists(f)) {
      existing.push(f);
    }
  }
  if (existing.length === 0) return null;
  const stats = await Promise.all(
    existing.map(async (f) => {
      const s = await fs5.stat(f);
      return { file: f, mtime: s.mtimeMs, size: s.size };
    })
  );
  stats.sort((a, b) => b.mtime - a.mtime || b.size - a.size);
  return stats[0].file;
}
function ensureRowsHaveKeys(rows, keys, warningMessage, extra) {
  if (!rows || rows.length === 0) {
    const r2 = {};
    for (const k of keys) {
      r2[k] = "";
    }
    const first2 = keys[0];
    if (first2) {
      r2[first2] = warningMessage;
    }
    if (extra) {
      Object.assign(r2, extra);
    }
    return [r2];
  }
  let bad = false;
  for (const r2 of rows) {
    if (!r2 || typeof r2 !== "object") {
      bad = true;
      break;
    }
    for (const k of keys) {
      if (!(k in r2)) {
        bad = true;
        break;
      }
    }
    if (bad) break;
  }
  if (!bad) return rows;
  const r = {};
  for (const k of keys) {
    r[k] = "";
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
async function getPathwayStats(inputDir, config) {
  let stats = [];
  const cols = config.column_mapping.pathway_stats;
  const pathwayDir = path5.join(inputDir, "07_Significant_DGE_pathways");
  let files = [];
  if (await fs5.pathExists(pathwayDir)) {
    files = await findExcelFiles(pathwayDir, (n) => n.endsWith(".xlsx") || n.endsWith(".xls"));
  }
  if (files.length === 0) {
    files = await findExcelFilesRecursive(
      inputDir,
      (n) => n.includes("significant") && n.includes("dge") && n.includes("pathway")
    );
  }
  if (files.length === 0) {
    files = await findExcelFilesRecursive(inputDir, (n) => n.includes("dge") && n.includes("pathway"));
  }
  if (files.length === 0) {
    files = await findExcelFilesRecursive(inputDir, (n) => n.includes("kegg"));
  }
  files = Array.from(new Set(files));
  const filePath = await chooseFile(files);
  if (filePath) {
    try {
      console.log(chalk.cyan(`    [Pathways] Processing: ${path5.basename(filePath)}`));
      const data = await readExcelRows(filePath);
      console.log(chalk.gray(`      Parsed ${data.length.toLocaleString()} rows`));
      const level1Col = findColumn(data, cols.level1_col);
      const level2Col = findColumn(data, cols.level2_col);
      const countCol = findNumericColumn(data, cols.count_col);
      if (!level1Col && !level2Col && !countCol) {
        return ensureRowsHaveKeys(
          [],
          ["level1", "level2", "count"],
          "Pathway columns not recognized",
          { level2: `File: ${path5.relative(inputDir, filePath).replace(/\\/g, "/")}` }
        );
      }
      for (const row of data) {
        const level1 = level1Col ? String(pickColumn(row, [level1Col]) ?? "").trim() : "";
        const level2 = level2Col ? String(pickColumn(row, [level2Col]) ?? "").trim() : "";
        const count = countCol ? asInt(pickColumn(row, [countCol])) ?? 0 : 0;
        if (level1 || level2) {
          stats.push({
            level1: level1 || "Unknown",
            level2: level2 || "Unknown",
            pathway: level2 || "Unknown",
            count
          });
        }
      }
    } catch (err) {
      console.warn(chalk.yellow(`Warning: Could not parse pathway stats from ${filePath}: ${err}`));
    }
  }
  stats.sort((a, b) => b.count - a.count);
  stats = stats.slice(0, 50);
  if (files.length === 0) {
    return ensureRowsHaveKeys(
      [],
      ["level1", "level2", "count"],
      "No pathway file found",
      { level2: "Expected in 07_Significant_DGE_pathways or matching *Pathway*.xlsx" }
    );
  }
  if (stats.length > 0 && !stats.some((s) => s.level1 && s.level1 !== "Unknown" && s.level1 !== "")) {
    return ensureRowsHaveKeys(
      [],
      ["level1", "level2", "count"],
      "Pathway columns not recognized",
      { level2: "Found file but 'level1' column was missing or empty." }
    );
  }
  return ensureRowsHaveKeys(stats, ["level1", "level2", "count"], "Pathway stats unavailable");
}
async function getGODistribution(inputDir) {
  console.log(chalk.gray("  GO distribution: looking for z2_sigDGE_GO_Statistics.txt..."));
  const goDir = path5.join(inputDir, "06_Significant_DGE_GO");
  let targetFile = path5.join(goDir, "z2_sigDGE_GO_Statistics.txt");
  let stats = [];
  async function search(dir) {
    if (!await fs5.pathExists(dir)) return null;
    const entries = await fs5.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === ".venv") continue;
      const fullPath = path5.join(dir, entry.name);
      if (entry.isDirectory()) {
        const found = await search(fullPath);
        if (found) return found;
      } else if (entry.name === "z2_sigDGE_GO_Statistics.txt") {
        return fullPath;
      }
    }
    return null;
  }
  if (!await fs5.pathExists(targetFile)) {
    const foundPath = await search(inputDir);
    if (foundPath) {
      targetFile = foundPath;
    }
  }
  if (await fs5.pathExists(targetFile)) {
    try {
      const content = await fs5.readFile(targetFile, "utf-8");
      const lines = content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
      if (lines.length > 1) {
        let headers = lines[0].split("	").map((h) => h.trim()).filter((h) => h.length > 0);
        if (headers.length < 3) {
          headers = lines[0].split(/\s+/).map((h) => h.trim()).filter((h) => h.length > 0);
        }
        const combIdx = headers.findIndex((h) => ["COMBINATION", "SAMPLE", "SAMPLE NAME"].includes(h.toUpperCase()));
        const sigDgeIdx = headers.findIndex((h) => ["SIGDGE", "SIGNIFICANT DGE"].includes(h.toUpperCase()));
        const sqGoIdx = headers.findIndex((h) => ["SQGO", "SEQ WITH GO", "# SEQ WITH GO"].includes(h.toUpperCase()));
        const bpIdx = headers.findIndex((h) => ["BP", "BIOLOGICAL PROCESS"].includes(h.toUpperCase()));
        const ccIdx = headers.findIndex((h) => ["CC", "CELLULAR COMPONENT"].includes(h.toUpperCase()));
        const mfIdx = headers.findIndex((h) => ["MF", "MOLECULAR FUNCTION"].includes(h.toUpperCase()));
        for (let i = 1; i < lines.length; i++) {
          let parts = lines[i].split("	").map((p) => p.trim());
          if (parts.length < headers.length) {
            parts = lines[i].split(/\s+/).map((p) => p.trim()).filter((p) => p.length > 0);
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
    ["combination", "sig_dge", "sq_go", "bp", "cc", "mf"],
    "GO statistics unavailable",
    { combination: "Expected in z2_sigDGE_GO_Statistics.txt" }
  );
}
async function extractHeatmapData(filePath) {
  try {
    const buf = await fs5.readFile(filePath);
    const workbook = XLSX.read(buf, {
      type: "buffer",
      cellFormula: false,
      cellHTML: false,
      cellText: false,
      cellStyles: false
    });
    let sheetName = workbook.SheetNames.find((s) => s.toLowerCase() === "heatmap_input" || s.toLowerCase().includes("heatmap"));
    let rows = [];
    let isFallback = false;
    if (sheetName) {
      const sheet = workbook.Sheets[sheetName];
      rows = XLSX.utils.sheet_to_json(sheet);
    } else {
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      rows = XLSX.utils.sheet_to_json(sheet);
      isFallback = true;
    }
    if (rows.length === 0) return null;
    const firstRow = rows[0];
    const keys = Object.keys(firstRow);
    let geneCol = keys.find((k) => ["sequence_name", "sequence", "gene", "gene_name", "gene_id", "id", "symbol", "name"].includes(k.toLowerCase()));
    if (!geneCol) geneCol = keys[0];
    const nonSampleCols = [
      "sequence_name",
      "sequence name",
      "gene",
      "gene name",
      "gene_name",
      "gene_id",
      "transcript_id",
      "id",
      "symbol",
      "genesymbol",
      "name",
      "samplea",
      "sampleb",
      "logfc",
      "log2fc",
      "log2foldchange",
      "lfc",
      "log2(fold_change)",
      "logfoldchange",
      "logcpm",
      "log_cpm",
      "cpm",
      "log2cpm",
      "log2_cpm",
      "pvalue",
      "p-value",
      "p_value",
      "pval",
      "pvalue",
      "fdr",
      "padj",
      "qvalue",
      "q-value",
      "q_value",
      "p-adj",
      "p_value",
      "basemean",
      "aveexpr",
      "mean",
      "base_mean",
      "average_expression",
      "sequence length",
      "sequence description",
      "blast top hit description (hsp)",
      "blast top hit accession",
      "blast min e-value",
      "blast top hit similarity",
      "blast top hit score",
      "blast hit alignment length",
      "blast top hit positives"
    ];
    let samples = keys.filter((k) => k !== geneCol && !nonSampleCols.includes(k.toLowerCase()));
    const fdrCol = keys.find((k) => ["fdr", "padj", "qvalue", "q-value", "pvalue", "pval"].includes(k.toLowerCase()));
    if (fdrCol) {
      rows.sort((a, b) => {
        const valA = asFloat(a[fdrCol]) ?? 1;
        const valB = asFloat(b[fdrCol]) ?? 1;
        return valA - valB;
      });
    }
    const maxHeatmapRows = isFallback ? 30 : 200;
    if (rows.length > maxHeatmapRows) {
      rows = rows.slice(0, maxHeatmapRows);
    }
    const genes = [];
    const expressionMatrix = [];
    for (const row of rows) {
      const geneName = String(row[geneCol] || "").trim();
      if (!geneName) continue;
      genes.push(geneName);
      const geneValues = [];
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
async function getDGECombinedData(inputDir, thresholds) {
  const stats = [];
  const labels = [];
  const up_counts = [];
  const down_counts = [];
  const figures = [];
  const dgeDir = path5.join(inputDir, "05_differential_expression_analysis");
  if (!await fs5.pathExists(dgeDir)) {
    return { stats, labels, up_counts, down_counts, figures };
  }
  const allFiles = await fs5.readdir(dgeDir);
  const xlsxFiles = allFiles.filter((f) => f.toLowerCase().includes("dge") && /\.(xlsx|xls)$/i.test(f));
  function normalizeComp(name) {
    return name.toLowerCase().replace(/[_\-\s]+/g, "");
  }
  function compareNorm(a, b) {
    return normalizeComp(a) === normalizeComp(b);
  }
  const z1Path = path5.join(dgeDir, "z1_DGE_Statistics.txt");
  if (await fs5.pathExists(z1Path)) {
    try {
      const z1Content = await fs5.readFile(z1Path, "utf8");
      const lines = z1Content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
      if (lines.length > 1) {
        let headers = lines[0].split("	").map((h) => h.trim()).filter((h) => h.length > 0);
        if (headers.length < 3) {
          headers = lines[0].split(/\s+/).map((h) => h.trim()).filter((h) => h.length > 0);
        }
        const compIdx = headers.findIndex((h) => {
          const norm = h.toUpperCase();
          return ["COMBINATION", "COMPARISON", "SAMPLE"].includes(norm) || norm.includes("COMPARISON") || norm.includes("COMBINATION");
        });
        const totalIdx = headers.findIndex((h) => {
          const norm = h.toUpperCase();
          return norm === "TOT" || norm === "TOTAL" || norm === "GENES" || norm.includes("TOTAL") || norm.includes("GENES");
        });
        const rawUpIdx = headers.findIndex((h) => h.toUpperCase() === "UP");
        const rawDownIdx = headers.findIndex((h) => h.toUpperCase() === "DWN" || h.toUpperCase() === "DOWN");
        let sigUpIdx = headers.findIndex((h) => {
          const norm = h.toUpperCase();
          return norm === "SIGUP" || norm === "SIG_UP" || norm === "SIGNIFICANTLY UP" || norm === "SIGNIFICANTLY UPREGULATED";
        });
        if (sigUpIdx === -1) {
          sigUpIdx = headers.findIndex((h) => h.toUpperCase().includes("UP"));
        }
        let sigDownIdx = headers.findIndex((h) => {
          const norm = h.toUpperCase();
          return norm === "SIGDWN" || norm === "SIG_DOWN" || norm === "SIGNIFICANTLY DOWN" || norm === "SIGNIFICANTLY DOWNREGULATED" || norm === "SIG_DWN";
        });
        if (sigDownIdx === -1) {
          sigDownIdx = headers.findIndex((h) => {
            const norm = h.toUpperCase();
            return norm === "DWN" || norm.includes("DOWN") || norm.includes("DWN");
          });
        }
        let totalSigIdx = headers.findIndex((h) => {
          const norm = h.toUpperCase();
          return norm === "SIGDGE" || norm === "TOTAL_SIG" || norm === "TOTAL SIGNIFICANT" || norm === "SIGNIFICANT";
        });
        if (totalSigIdx === -1) {
          totalSigIdx = headers.findIndex((h) => h.toUpperCase().includes("SIGNIFICANT"));
        }
        for (let i = 1; i < lines.length; i++) {
          let parts = lines[i].split("	").map((p) => p.trim());
          if (parts.length < headers.length) {
            parts = lines[i].split(/\s+/).map((p) => p.trim()).filter((p) => p.length > 0);
          }
          if (parts.length >= headers.length) {
            const comparison = compIdx !== -1 ? parts[compIdx] : `Comparison${i}`;
            const total = totalIdx !== -1 ? asInt(parts[totalIdx]) ?? 0 : 0;
            const raw_up = rawUpIdx !== -1 ? asInt(parts[rawUpIdx]) ?? 0 : 0;
            const raw_down = rawDownIdx !== -1 ? asInt(parts[rawDownIdx]) ?? 0 : 0;
            const sig_up = sigUpIdx !== -1 ? asInt(parts[sigUpIdx]) ?? 0 : 0;
            const sig_down = sigDownIdx !== -1 ? asInt(parts[sigDownIdx]) ?? 0 : 0;
            const totalSig = totalSigIdx !== -1 ? asInt(parts[totalSigIdx]) ?? sig_up + sig_down : sig_up + sig_down;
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
        stats.sort((a, b) => String(a.comparison).localeCompare(String(b.comparison), void 0, { numeric: true, sensitivity: "base" }));
      }
    } catch (err) {
      console.warn(`Warning: Could not parse DGE statistics from z1: ${err}`);
    }
  }
  xlsxFiles.sort((a, b) => a.localeCompare(b, void 0, { numeric: true, sensitivity: "base" }));
  const activeXlsxFiles = xlsxFiles.slice(0, 5);
  for (const file of activeXlsxFiles) {
    const filePath = path5.join(dgeDir, file);
    const base = path5.parse(file).name;
    const comparison = base.replace(/_?dge.*$/i, "").trim() || base;
    const compNorm = normalizeComp(comparison);
    const z1Entry = stats.find((s) => compareNorm(String(s.comparison), comparison));
    try {
      console.log(chalk.cyan(`    [DGE Combined] Processing: ${file}`));
      const data = await readExcelRows(filePath);
      console.log(chalk.gray(`      Parsed ${data.length.toLocaleString()} rows`));
      const fcCol = findColumn(data, ["logfc", "log2fc", "log2foldchange", "lfc", "log2(fold_change)", "logfoldchange"]);
      const sigCol = findColumn(data, ["padj", "fdr", "qvalue", "pvalue", "pval", "p-adj", "p-value", "q_value", "p_value", "q-value"]);
      const cpmCol = findColumn(data, ["logcpm", "log_cpm", "cpm", "log2cpm", "log2_cpm"]);
      const meanCol = findColumn(data, ["basemean", "aveexpr", "mean", "base_mean", "average_expression"]);
      const columns = Object.keys(data[0] || {});
      const firstCol = columns[0] || null;
      let geneCol = firstCol;
      if (!geneCol || geneCol === fcCol || geneCol === sigCol || geneCol === cpmCol || geneCol === meanCol) {
        geneCol = findColumn(data, ["gene", "gene_name", "gene_id", "symbol", "genesymbol", "name", "transcript_id", "transcript", "id"]);
      }
      let raw_up = 0;
      let raw_down = 0;
      let sig_up = 0;
      let sig_down = 0;
      const plotData = {
        ma: { up: [], down: [], ns: [] },
        volcano: { up: [], down: [], ns: [] }
      };
      for (const row of data) {
        const fc = asFloat(row[fcCol ?? ""]);
        const pval = sigCol ? asFloat(row[sigCol]) : null;
        const fdr = pval ?? 1;
        const isSig = pval !== null && pval > 0 && pval < thresholds.fdr;
        let bucket = "ns";
        if (fc !== null) {
          if (fc > 0) raw_up++;
          if (fc < 0) raw_down++;
          if (isSig && fc >= thresholds.log2fc) {
            sig_up++;
            bucket = "up";
          } else if (isSig && fc <= -thresholds.log2fc) {
            sig_down++;
            bucket = "down";
          }
          const geneName = geneCol && row[geneCol] ? String(row[geneCol]).trim() : "";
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
      if (z1Entry) {
        sig_up = Number(z1Entry.sig_up) || 0;
        sig_down = Number(z1Entry.sig_down) || 0;
        raw_up = Number(z1Entry.raw_up) || 0;
        raw_down = Number(z1Entry.raw_down) || 0;
      }
      const maxPoints = 2e3;
      for (const key of ["ma", "volcano"]) {
        for (const bucket of ["up", "down", "ns"]) {
          plotData[key][bucket] = downsample(plotData[key][bucket], maxPoints);
        }
      }
      const hasMAData = Object.values(plotData.ma).some((a) => a.length > 0);
      const hasVolcanoData = Object.values(plotData.volcano).some((a) => a.length > 0);
      const exactCompMatch = (filename, norm) => {
        const fn = normalizeComp(filename);
        const idx = fn.indexOf(norm);
        if (idx === -1) return false;
        const charAfter = fn[idx + norm.length];
        return charAfter === void 0 || /\D/.test(charAfter);
      };
      const heatmap = allFiles.find((f) => {
        if (!/\.png$/i.test(f) || !/heatmap/i.test(f)) return false;
        return exactCompMatch(f, compNorm);
      });
      const maVolcano = allFiles.find((f) => {
        if (!/\.pdf$/i.test(f) || !/(volcano|ma)/i.test(f)) return false;
        return exactCompMatch(f, compNorm);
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
      const topDegs = data.map((row) => {
        const fc = asFloat(row[fcCol ?? ""]);
        const pval = sigCol ? asFloat(row[sigCol]) : null;
        const cpm = cpmCol ? asFloat(row[cpmCol]) : null;
        const geneName = geneCol && row[geneCol] ? String(row[geneCol]).trim() : "";
        return {
          gene_id: geneName,
          log2fc: fc !== null ? fc.toFixed(4) : "0.0000",
          logcpm: cpm !== null ? cpm.toFixed(4) : "0.0000",
          fdr: pval !== null ? pval : 1,
          significance: pval !== null && pval < thresholds.fdr && fc !== null ? fc >= thresholds.log2fc ? "Up" : fc <= -thresholds.log2fc ? "Down" : "No" : "No"
        };
      }).sort((a, b) => a.fdr - b.fdr).slice(0, 100).map((g) => ({
        gene_id: g.gene_id,
        log2fc: g.log2fc,
        logcpm: g.logcpm,
        fdr: g.fdr < 1e-4 ? g.fdr.toExponential(2) : g.fdr.toFixed(4),
        significance: g.significance
      }));
      figures.push({
        comparison,
        heatmap_png_src: heatmap ? path5.join(dgeDir, heatmap) : "",
        ma_volcano_pdf_src: maVolcano ? path5.join(dgeDir, maVolcano) : "",
        dge_xlsx_src: filePath,
        plot_data_json: JSON.stringify(plotData),
        ma_plot_data: hasMAData,
        volcano_plot_data: hasVolcanoData,
        heatmap_data_json: heatmapData ? JSON.stringify(heatmapData) : "",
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
  if (labels.length === 0 && stats.length > 0) {
    for (const s of stats) {
      labels.push(String(s.comparison));
      up_counts.push(Number(s.sig_up) || 0);
      down_counts.push(Number(s.sig_down) || 0);
    }
  }
  const naturalCompare = (a, b) => a.localeCompare(b, void 0, { numeric: true, sensitivity: "base" });
  stats.sort((a, b) => naturalCompare(String(a.comparison), String(b.comparison)));
  figures.sort((a, b) => naturalCompare(String(a.comparison), String(b.comparison)));
  const finalLabels = [];
  const finalUp = [];
  const finalDown = [];
  if (figures.length > 0) {
    for (const fig of figures) {
      finalLabels.push(String(fig.comparison));
      const stat = stats.find((s) => String(s.comparison) === String(fig.comparison));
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
async function getDGEComparisonTables(inputDir, static_snippets, metadataOverride) {
  const empty = { headers: [], rows: [] };
  const metadataPath = path5.join(inputDir, "metadata.json");
  let metadata = {};
  if (await fs5.pathExists(metadataPath)) {
    try {
      metadata = JSON.parse(await fs5.readFile(metadataPath, "utf-8"));
    } catch {
    }
  }
  let cmp = metadataOverride?.dge_comparison_table || metadata.dge_comparison_table;
  let grp = metadataOverride?.dge_group_table || metadata.dge_group_table;
  async function findFile(filename) {
    const local = path5.join(inputDir, filename);
    if (await fs5.pathExists(local)) return local;
    async function search(dir) {
      const entries = await fs5.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === ".venv") continue;
        const fullPath = path5.join(dir, entry.name);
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
  if (!cmp || !cmp.rows || cmp.rows.length === 0) {
    const combFile = await findFile("combinations.txt");
    if (combFile) {
      try {
        console.log(`Auto-filling DGE comparison table from: ${combFile}`);
        const text = await fs5.readFile(combFile, "utf-8");
        const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
        if (lines.length > 0) {
          const rows = [];
          const headers = ["COMPARISON", "DESCRIPTION"];
          let compIndex = 1;
          lines.forEach((line) => {
            const parts = line.split("	").map((p) => p.trim()).filter((p) => p.length > 0);
            if (parts.length >= 2) {
              const condA = parts[0];
              const condB = parts[1];
              if (condA.toLowerCase() === "comparison" || condA.toLowerCase() === "group" || condA.toLowerCase() === "test") {
                return;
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
  if (cmp && cmp.rows && cmp.rows.length > 0) {
    cmp.headers = ["COMPARISON", "DESCRIPTION"];
    cmp.rows = cmp.rows.map((row, idx) => {
      if (row.length < 2) return row;
      const col0 = row[0];
      const col1 = row[1];
      if (col1.includes("(Test)") && col1.includes("(Control)")) {
        const compNo2 = /^Comparison\s+\d+/i.test(col0) ? col0 : `Comparison ${idx + 1}`;
        return [compNo2, col1];
      }
      let condA = "";
      let condB = "";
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
  if (!grp || !grp.rows || grp.rows.length === 0) {
    const samplesFile = await findFile("samples_described.txt");
    if (samplesFile) {
      try {
        console.log(`Auto-filling DGE group table from: ${samplesFile}`);
        const text = await fs5.readFile(samplesFile, "utf-8");
        const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
        if (lines.length > 0) {
          const rows = [];
          const headers = ["GROUP NAME", "SAMPLE NAME"];
          lines.forEach((line) => {
            const parts = line.split("	").map((p) => p.trim()).filter((p) => p.length > 0);
            if (parts.length >= 2) {
              if (parts[0].toLowerCase().startsWith("group") || parts[0].toLowerCase().startsWith("test")) {
                if (parts[0].toLowerCase() === "group name" || parts[0].toLowerCase() === "group") return;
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
  const dgeSnippet = static_snippets.dge;
  return {
    dge_comparison_table: cmp?.rows?.length ? cmp : dgeSnippet?.comparison_info_table || {
      headers: ["COMPARISON", "DESCRIPTION"],
      rows: []
    },
    dge_group_table: grp?.rows?.length ? grp : dgeSnippet?.group_sample_table || {
      headers: ["GROUP NAME", "SAMPLE NAME"],
      rows: []
    }
  };
}
async function extractFunctionalAssets(inputDir) {
  const assets = {
    go_results_xlsx: "",
    kegg_results_xlsx: "",
    go_results_preview: [],
    kegg_results_preview: [],
    kegg_pathway_image_src: "",
    enrichment_image_src: "",
    barplot_image_src: "",
    dotplot_image_src: "",
    enrichment_plots: []
  };
  async function findFilesRecursive(pattern, extensions) {
    const found = [];
    async function search(dir) {
      if (!await fs5.pathExists(dir)) return;
      const entries = await fs5.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === ".venv") continue;
        const fullPath = path5.join(dir, entry.name);
        if (entry.isDirectory()) {
          await search(fullPath);
        } else if (entry.name.toLowerCase().includes(pattern.toLowerCase()) && extensions.some((ext) => entry.name.toLowerCase().endsWith(ext))) {
          found.push(fullPath);
        }
      }
    }
    await search(inputDir);
    return found;
  }
  const goFiles = await findFilesRecursive("go", [".xlsx", ".xls"]);
  goFiles.sort((a, b) => {
    const aName = path5.basename(a).toLowerCase();
    const bName = path5.basename(b).toLowerCase();
    const aScore = (aName.includes("enrichment") ? 2 : 0) + (aName.includes("results") ? 1 : 0);
    const bScore = (bName.includes("enrichment") ? 2 : 0) + (bName.includes("results") ? 1 : 0);
    return bScore - aScore;
  });
  if (goFiles.length) {
    assets.go_results_xlsx = goFiles[0];
    try {
      const wb = XLSX.readFile(goFiles[0]);
      const data = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });
      assets.go_results_preview = data.slice(0, 16);
    } catch {
    }
  }
  const pathwayDirCandidates = [
    path5.join(inputDir, "07_Significant_DGE_pathways"),
    path5.join(inputDir, "07_significant_dge_pathways"),
    path5.join(inputDir, "07_Significant_Pathways"),
    path5.join(inputDir, "07_significant_pathways"),
    path5.join(inputDir, "07_Pathways"),
    path5.join(inputDir, "07_pathways"),
    path5.join(inputDir, "pathways")
  ];
  let keggFiles = [];
  for (const cand of pathwayDirCandidates) {
    if (await fs5.pathExists(cand)) {
      const files = await findExcelFiles(cand, (n) => n.toLowerCase().includes("kegg") && (n.endsWith(".xlsx") || n.endsWith(".xls")));
      keggFiles.push(...files);
      if (keggFiles.length === 0) {
        const anyExcel = await findExcelFiles(cand, (n) => n.endsWith(".xlsx") || n.endsWith(".xls"));
        keggFiles.push(...anyExcel);
      }
      if (keggFiles.length > 0) break;
    }
  }
  keggFiles.sort((a, b) => {
    const aName = path5.basename(a).toLowerCase();
    const bName = path5.basename(b).toLowerCase();
    const aIn07 = a.includes("07_Significant_DGE_pathways") ? 1 : 0;
    const bIn07 = b.includes("07_Significant_DGE_pathways") ? 1 : 0;
    if (aIn07 !== bIn07) return bIn07 - aIn07;
    const aComp = aName.match(/comparison_(\d+)/i);
    const bComp = bName.match(/comparison_(\d+)/i);
    if (aComp && bComp) {
      return parseInt(aComp[1], 10) - parseInt(bComp[1], 10);
    }
    const aScore = (aName.includes("enrichment") ? 2 : 0) + (aName.includes("results") ? 1 : 0);
    const bScore = (bName.includes("enrichment") ? 2 : 0) + (bName.includes("results") ? 1 : 0);
    if (aScore !== bScore) return bScore - aScore;
    return aName.localeCompare(bName);
  });
  if (keggFiles.length) {
    assets.kegg_results_xlsx = keggFiles[0];
    try {
      const wb = XLSX.readFile(keggFiles[0]);
      const data = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });
      assets.kegg_results_preview = data;
    } catch {
    }
  }
  let pathwayImgDir = "";
  for (const cand of pathwayDirCandidates) {
    if (await fs5.pathExists(cand)) {
      pathwayImgDir = cand;
      break;
    }
  }
  let keggPathwayImg = null;
  if (pathwayImgDir) {
    const pathwayImages = [];
    async function searchImages(dir) {
      const entries = await fs5.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
        const fullPath = path5.join(dir, entry.name);
        if (entry.isDirectory()) {
          await searchImages(fullPath);
        } else if (/\.(png|jpg|jpeg|svg)$/i.test(entry.name)) {
          pathwayImages.push(fullPath);
        }
      }
    }
    await searchImages(pathwayImgDir).catch(() => {
    });
    if (pathwayImages.length > 0) {
      pathwayImages.sort((a, b) => a.localeCompare(b, void 0, { numeric: true, sensitivity: "base" }));
      keggPathwayImg = pathwayImages[0];
    }
  }
  if (keggPathwayImg) {
    assets.kegg_pathway_image_src = keggPathwayImg;
  }
  const allPngs = await findFilesRecursive("", [".png", ".jpg", ".jpeg", ".svg"]);
  const enrichment_plots = [];
  for (const imgPath of allPngs) {
    const filename = path5.basename(imgPath).toLowerCase();
    if (filename.includes("barplot") || filename.includes("dotplot")) {
      let comparison = "Comparison";
      const compMatch = filename.match(/c\d+_sig_(up|down)/i);
      if (compMatch) {
        comparison = compMatch[0].toUpperCase();
      } else {
        const simpleComp = filename.match(/c\d+/i);
        const upDown = filename.includes("up") ? "Sig_up" : filename.includes("down") ? "Sig_down" : "";
        comparison = simpleComp ? `${simpleComp[0].toUpperCase()}_${upDown}` : filename.split("_")[0];
      }
      const type = filename.includes("kegg") ? "KEGG" : filename.includes("go") ? "GO" : "Enrichment";
      const plotType = filename.includes("barplot") ? "barplot" : "dotplot";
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
  const barplot = enrichment_plots.find((p) => p.plotType === "barplot");
  const dotplot = enrichment_plots.find((p) => p.plotType === "dotplot");
  if (barplot) assets.barplot_image_src = barplot.src;
  if (dotplot) assets.dotplot_image_src = dotplot.src;
  const enrich = [
    ...await findFilesRecursive("enrich", [".png", ".jpg", ".jpeg", ".svg"]),
    ...await findFilesRecursive("dotplot", [".png", ".jpg", ".jpeg", ".svg"])
  ];
  if (enrich.length) assets.enrichment_image_src = enrich[0];
  return assets;
}
async function extractPcaAndCorrelationAssets(inputDir) {
  const pca_plots = [];
  const correlation_plots = [];
  const entries = await fs5.readdir(inputDir, { withFileTypes: true }).catch(() => []);
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dirName = entry.name.toLowerCase();
    const fullPath = path5.join(inputDir, entry.name);
    if (dirName.includes("pca") || dirName.includes("pcoa") || dirName.includes("pearson") || dirName.includes("correlation")) {
      const files = await fs5.readdir(fullPath).catch(() => []);
      for (const file of files) {
        const lowerFile = file.toLowerCase();
        const isImage = /\.(png|jpg|jpeg|svg)$/i.test(file);
        const isPdf = lowerFile.endsWith(".pdf");
        if (isImage || isPdf) {
          if (lowerFile.includes("pearson") || lowerFile.includes("spearman") || lowerFile.includes("correlation")) {
            let title = "Correlation Heatmap";
            if (lowerFile.includes("pearson")) {
              title = "Pearson Correlation Heatmap";
            } else if (lowerFile.includes("spearman")) {
              title = "Spearman Correlation Heatmap";
            }
            if (isPdf) title += " (PDF)";
            if (!correlation_plots.some((p) => p.src.endsWith(file))) {
              correlation_plots.push({
                src: path5.join(fullPath, file),
                title
              });
            }
          } else if (lowerFile.includes("pca") || lowerFile.includes("pcoa")) {
            let title = "PCA Plot";
            if (lowerFile.includes("pcoa")) {
              title = "PCoA Plot";
            }
            if (isPdf) title += " (PDF)";
            if (!pca_plots.some((p) => p.src.endsWith(file))) {
              pca_plots.push({
                src: path5.join(fullPath, file),
                title
              });
            }
          } else {
            if (dirName.includes("pca") || dirName.includes("pcoa")) {
              let title = isPdf ? "PCA Plot (PDF)" : "PCA Plot";
              if (dirName.includes("pcoa")) {
                title = isPdf ? "PCoA Plot (PDF)" : "PCoA Plot";
              }
              if (!pca_plots.some((p) => p.src.endsWith(file))) {
                pca_plots.push({
                  src: path5.join(fullPath, file),
                  title
                });
              }
            } else {
              let title = isPdf ? "Correlation Heatmap (PDF)" : "Correlation Heatmap";
              if (!correlation_plots.some((p) => p.src.endsWith(file))) {
                correlation_plots.push({
                  src: path5.join(fullPath, file),
                  title
                });
              }
            }
          }
        }
      }
    }
  }
  const filterPdfsIfImageExists = (plots) => {
    const images = plots.filter((p) => /\.(png|jpg|jpeg|svg)$/i.test(p.src));
    const pdfs = plots.filter((p) => p.src.endsWith(".pdf"));
    const filteredPdfs = pdfs.filter((pdf) => {
      const pdfBase = path5.basename(pdf.src, ".pdf").toLowerCase();
      return !images.some((img) => {
        const imgExt = path5.extname(img.src);
        const imgBase = path5.basename(img.src, imgExt).toLowerCase();
        return imgBase === pdfBase || imgBase.includes(pdfBase) || pdfBase.includes(imgBase);
      });
    });
    return [...images, ...filteredPdfs];
  };
  return {
    pca_plots: filterPdfsIfImageExists(pca_plots),
    correlation_plots: filterPdfsIfImageExists(correlation_plots)
  };
}
async function getDeliverablesTree(inputDir) {
  const possibleDirs = [
    inputDir,
    path5.join(inputDir, "deliverables"),
    path5.join(inputDir, "00_deliverables"),
    path5.join(inputDir, "data_deliverables")
  ];
  for (const dir of possibleDirs) {
    for (const readmeFile of ["Readme.txt", "README.txt", "readme.txt"]) {
      const readmePath = path5.join(dir, readmeFile);
      if (await fs5.pathExists(readmePath)) {
        try {
          return (await fs5.readFile(readmePath, "utf-8")).trim();
        } catch {
        }
      }
    }
  }
  return buildDeliverablesTreeFromFS(inputDir);
}
async function buildDeliverablesTreeFromFS(inputDir, maxDepth = 4) {
  const out = [`${path5.basename(inputDir)}/`];
  async function walk(dir, depth) {
    if (depth >= maxDepth) return;
    try {
      const entries = await fs5.readdir(dir, { withFileTypes: true });
      const dirs = entries.filter((e) => e.isDirectory()).sort((a, b) => a.name.localeCompare(b.name));
      const files = entries.filter((e) => e.isFile() && !e.name.startsWith(".")).sort((a, b) => a.name.localeCompare(b.name));
      for (const d of dirs) {
        const rel = path5.relative(inputDir, path5.join(dir, d.name));
        out.push(`${"  ".repeat(rel.split(path5.sep).length)}${d.name}/`);
        await walk(path5.join(dir, d.name), depth + 1);
      }
      for (const f of files.slice(0, 25)) {
        const rel = path5.relative(inputDir, path5.join(dir, f.name));
        out.push(`${"  ".repeat(rel.split(path5.sep).length)}${f.name}`);
      }
    } catch {
    }
  }
  await walk(inputDir, 0);
  return out.join("\n");
}
async function findComponentAsset(componentsDir, assetName) {
  const names = Array.isArray(assetName) ? assetName : [assetName];
  for (const name of names) {
    const assetPath = path5.join(componentsDir, name);
    if (await fs5.pathExists(assetPath)) return assetPath;
  }
  return "";
}
async function parseWetLabNotes(filePath) {
  const defaultNotes = {
    rna_isolation_qc: "RNA sample was extracted from tissue sample using QIAGEN RNeasy mini kit (CAT.NO:74106). RNA quantity was measured using Qubit\xAE 4.0 fluorometer and quality were analyzed by using 1% agarose gel.",
    library_preparation: "The paired-end sequencing library was prepared using NEBNext\xAE Ultra\u2122 RNA Library Prep Kit for Illumina. (NEB #E7770). The library preparation process was initiated with 100 ng input. Ribosomal RNA was removed using depletion was carried out using ribodepletion kit KAPA RNA HyperPrep Kit with RiboErase (HMR), Cat no: KK8561) as per user manual. Ribo-depleted RNA was subjected to fragmentation, first & second-strand cDNA synthesis, end-repair, 3\xB4 adapter ligation, selective enrichment of adapter-ligated DNA fragments through PCR amplification, followed by validation of Library on Agilent 4150 tape station. The final library was pooled with other samples, denatured & loaded on to flow cell. On the flowcell, cluster generation & sequencing was performed using Illumina Novaseq X plus platform to generate 2\xD7150bp paired-end (PE) reads.",
    cluster_generation: "After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq X Plus for cluster generation and sequencing. Paired-End sequencing allows the template fragments to be sequenced in both the forward and reverse directions. The library molecules will bind to complementary adapter oligos on paired-end flow cell. The adapters are designed to allow selective cleavage of the forward strands after re-synthesis of the reverse strand during sequencing. The copied reverse strand is then used to sequence from the opposite end of the fragment.",
    conclusions: [
      "The libraries were prepared from the samples by KAPA mRNA HyperPrep Kit for Illumina (CAT #KK8581).",
      "The average size of libraries is in range of 330bp to 360bp* for all samples.",
      "The libraries will be sequenced on Illumina Novaseq X Plus platform using 2-x 150 bp chemistry to generate ~06GB/Sample."
    ]
  };
  const docxPath = filePath.replace(/\.txt$/i, ".docx");
  const hasDocx = await fs5.pathExists(docxPath);
  const hasTxt = await fs5.pathExists(filePath);
  if (!hasDocx && !hasTxt) {
    return defaultNotes;
  }
  if (hasDocx) {
    try {
      const buf = await fs5.readFile(docxPath);
      const result = await mammoth.extractRawText({ buffer: buf });
      const rawText = result.value;
      const HEADING_PATTERNS = [
        { key: "rna_isolation", pattern: /^RNA Isolation/i },
        { key: "library_preparation", pattern: /^Library Preparation/i },
        { key: "cluster_generation", pattern: /^Cluster Generation/i },
        { key: "conclusions", pattern: /^(Conclusions?|Wet Lab Inferences?|Inferences?)/i },
        // Skip document title / intro paragraphs
        { key: "_title", pattern: /^NGS Wet Lab Notes/i },
        { key: "_intro", pattern: /^This document contains/i }
      ];
      const sections = {};
      let currentSection = "";
      let currentContent = [];
      for (const line of rawText.split(/\r?\n/)) {
        const trimmed = line.trim();
        const match = HEADING_PATTERNS.find((h) => h.pattern.test(trimmed));
        if (match) {
          if (currentSection && !currentSection.startsWith("_")) {
            sections[currentSection] = currentContent.join("\n").trim();
          }
          currentSection = match.key;
          currentContent = [];
        } else {
          currentContent.push(line);
        }
      }
      if (currentSection && !currentSection.startsWith("_")) {
        sections[currentSection] = currentContent.join("\n").trim();
      }
      const rna_isolation_qc = sections["rna_isolation"] || defaultNotes.rna_isolation_qc;
      const library_preparation = sections["library_preparation"] || defaultNotes.library_preparation;
      const cluster_generation = sections["cluster_generation"] || defaultNotes.cluster_generation;
      let conclusions = defaultNotes.conclusions;
      if (sections["conclusions"]) {
        const bullets = sections["conclusions"].split("\n").map((l) => l.trim()).filter((l) => l.length > 0).map((l) => l.replace(/^[-*•]\s*/, ""));
        if (bullets.length > 0) {
          conclusions = bullets;
        }
      }
      console.log(chalk.green(`Loaded wet lab notes from: ${path5.basename(docxPath)}`));
      return { rna_isolation_qc, library_preparation, cluster_generation, conclusions };
    } catch (e) {
      console.warn(chalk.yellow("Warning: could not parse wet_lab_notes.docx, trying .txt"), e);
    }
  }
  if (!hasTxt) return defaultNotes;
  try {
    const text = await fs5.readFile(filePath, "utf-8");
    const sections = {};
    let currentSection = "";
    let currentContent = [];
    const lines = text.split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        if (currentSection) {
          sections[currentSection] = currentContent.join("\n").trim();
        }
        currentSection = trimmed.slice(1, -1).toLowerCase().replace(/[^a-z0-9]+/g, "_");
        currentContent = [];
      } else {
        currentContent.push(line);
      }
    }
    if (currentSection) {
      sections[currentSection] = currentContent.join("\n").trim();
    }
    const rna_key = Object.keys(sections).find((k) => k.includes("rna") || k.includes("isolation") || k.includes("qc"));
    const lib_key = Object.keys(sections).find((k) => k.includes("library") || k.includes("prep"));
    const clust_key = Object.keys(sections).find((k) => k.includes("cluster") || k.includes("seq") || k.includes("generation"));
    const conc_key = Object.keys(sections).find((k) => k.includes("conclusion"));
    const rna_isolation_qc = rna_key && sections[rna_key] ? sections[rna_key] : defaultNotes.rna_isolation_qc;
    const library_preparation = lib_key && sections[lib_key] ? sections[lib_key] : defaultNotes.library_preparation;
    const cluster_generation = clust_key && sections[clust_key] ? sections[clust_key] : defaultNotes.cluster_generation;
    let conclusions = defaultNotes.conclusions;
    if (conc_key && sections[conc_key]) {
      const bullets = sections[conc_key].split("\n").map((l) => l.trim()).filter((l) => l.length > 0).map((l) => l.replace(/^[-*•]\s*/, ""));
      if (bullets.length > 0) {
        conclusions = bullets;
      }
    }
    console.log(chalk.green(`Loaded wet lab notes from: ${path5.basename(filePath)}`));
    return { rna_isolation_qc, library_preparation, cluster_generation, conclusions };
  } catch (e) {
    console.warn("Warning: could not parse wet_lab_notes.txt, using defaults", e);
    return defaultNotes;
  }
}

// src/embedAssets.ts
import fs6 from "file:///C:/Users/pooja/Documents/nodreport/node_modules/fs-extra/lib/index.js";
import path6 from "path";
import pako from "file:///C:/Users/pooja/Documents/nodreport/node_modules/pako/dist/pako.esm.mjs";
var IMAGE_EXT = /* @__PURE__ */ new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp"]);
var MAX_EMBED_BYTES = 8 * 1024 * 1024;
var PATH_KEYS = /* @__PURE__ */ new Set([
  "logo_path",
  "unipath_logo_path",
  "pathway_image_src",
  "gffcompare_codes_src",
  "workflow_figure_src",
  "stringtie_merge_figure_src",
  "isoforms_figure_src",
  "pathway_ex_figure_src",
  "heatmap_png_src",
  "ma_volcano_pdf_src",
  "kegg_pathway_image_src",
  "enrichment_image_src",
  "go_results_xlsx",
  "kegg_results_xlsx",
  "dge_xlsx_src",
  "barplot_image_src",
  "dotplot_image_src",
  "gel_image_src",
  "gel_image_src2",
  "src",
  "metagenome_phylum_chart_src",
  "metagenome_heatmap_src",
  "metagenome_alpha_plot_src",
  "metagenome_rarefaction_src",
  "metagenome_pcoa_src",
  "metagenome_krona_src",
  "metagenome_cutadapt_forward_src",
  "metagenome_cutadapt_reverse_src",
  "metagenome_joined_forward_src",
  "metagenome_denoised_feature_src",
  "metagenome_denoised_sample_src",
  "metagenome_filtered_feature_src",
  "metagenome_filtered_sample_src"
]);
function isLocalFilePath(v) {
  if (!v || v.startsWith("data:") || v.startsWith("http://") || v.startsWith("https://")) {
    return false;
  }
  return true;
}
async function fileToDataUri(filePath) {
  try {
    if (!await fs6.pathExists(filePath)) return null;
    const stat = await fs6.stat(filePath);
    if (!stat.isFile()) return null;
    const ext = path6.extname(filePath).toLowerCase();
    if (!IMAGE_EXT.has(ext)) return null;
    if (stat.size > MAX_EMBED_BYTES) {
      console.warn(`Skipping embed (image too large): ${path6.basename(filePath)}`);
      return null;
    }
    const buf = await fs6.readFile(filePath);
    if (ext === ".svg") {
      const encoded = encodeURIComponent(buf.toString("utf-8"));
      return `data:image/svg+xml;charset=utf-8,${encoded}`;
    }
    const mime = ext === ".png" ? "image/png" : ext === ".gif" ? "image/gif" : ext === ".webp" ? "image/webp" : "image/jpeg";
    return `data:${mime};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}
async function embedAssetsInData(data, baseDir) {
  return await embedValue(data, baseDir, /* @__PURE__ */ new WeakSet());
}
async function compressPlotData(projectData) {
  const plotObj = {
    // Example structure – adapt to actual keys you store
    taxonomy_bar: projectData.taxonomy_barplot,
    alpha_box: projectData.alpha_boxplot,
    beta_pcoa: projectData.beta_pcoa,
    krona_url: projectData.krona_iframe_src
  };
  const json = JSON.stringify(plotObj);
  const compressed = pako.deflate(json);
  return Buffer.from(compressed).toString("base64");
}
async function embedValue(value, baseDir, seen) {
  if (value === null || value === void 0) return value;
  if (Array.isArray(value)) {
    return Promise.all(value.map((item) => embedValue(item, baseDir, seen)));
  }
  if (typeof value === "object") {
    if (seen.has(value)) return value;
    seen.add(value);
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (typeof v === "string" && PATH_KEYS.has(k) && isLocalFilePath(v)) {
        const resolvedPath = baseDir && !path6.isAbsolute(v) ? path6.resolve(baseDir, v) : v;
        const embedded = await fileToDataUri(resolvedPath);
        out[k] = embedded ?? v;
      } else {
        out[k] = await embedValue(v, baseDir, seen);
      }
    }
    return out;
  }
  return value;
}

// src/reportModel.ts
function toTemplateContext(data) {
  return {
    ...data,
    pi_name: data.project_pi,
    date: data.report_date,
    genome: data.reference_organism
  };
}

// src/reportGenerator.ts
var ReportGenerator = class {
  options;
  browser = null;
  constructor(options) {
    this.options = {
      templateDir: options.templateDir ?? getTemplateDir(),
      headless: options.headless
    };
  }
  async resolveTemplateLocation(templateName, templateDir) {
    const normalizedName = templateName.replace(/\.ejs$/i, "");
    const rootTemplateDir = getTemplateDir();
    const modularTemplateDir = path7.join(rootTemplateDir, "files");
    const candidateDirs = [
      modularTemplateDir,
      templateDir,
      rootTemplateDir
    ].filter((dir, index, arr) => dir && arr.indexOf(dir) === index);
    const candidateNames = [normalizedName];
    for (const dir of candidateDirs) {
      for (const name of candidateNames) {
        const templatePath = path7.join(dir, `${name}.ejs`);
        if (await fs7.pathExists(templatePath)) {
          return { templateDir: dir, templateName: name };
        }
      }
    }
    return { templateDir, templateName: normalizedName };
  }
  async init() {
    if (!this.browser) {
      const paths = [
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
      ];
      if (process.env.LOCALAPPDATA) {
        paths.push(path7.join(process.env.LOCALAPPDATA, "Google\\Chrome\\Application\\chrome.exe"));
      }
      let chromePath;
      for (const p of paths) {
        if (await fs7.pathExists(p)) {
          chromePath = p;
          break;
        }
      }
      const launchOptions = {
        headless: this.options.headless,
        args: ["--no-sandbox", "--disable-setuid-sandbox", "--allow-file-access-from-files"]
      };
      if (chromePath) {
        launchOptions.executablePath = chromePath;
      }
      this.browser = await launch(launchOptions);
    }
  }
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
  async generate(options) {
    const startTime = Date.now();
    const files = [];
    const requestedTemplate = options.template || DEFAULT_TEMPLATE;
    const templateDir = this.options.templateDir;
    const resolvedTemplate = await this.resolveTemplateLocation(requestedTemplate, templateDir);
    const templateName = resolvedTemplate.templateName;
    const resolvedDir = resolvedTemplate.templateDir;
    const needsPdf = options.formats.includes("pdf");
    const spinner = ora("Analyzing project structure...").start();
    try {
      spinner.text = "Parsing project structure and data files...";
      let projectData = await parseProjectData(options.inputDir, options.metadata, options.template);
      if (options.embedImages !== false) {
        spinner.text = "Embedding assets in report data (this may take a while)...";
        projectData = await embedAssetsInData(projectData, options.inputDir);
      }
      const templateContext = toTemplateContext(projectData);
      if (templateName.startsWith("multiqc_")) {
        const theme = options.metadata?.theme || "dark";
        templateContext.theme = theme;
        templateContext.mqc_compressed_plotdata = await compressPlotData(projectData);
        templateContext.mqc_config = {
          template_dark_mode: theme === "dark",
          title: projectData.project_id || "NGS Report"
        };
      }
      spinner.text = `Loading template: ${templateName}...`;
      const templatePath = path7.join(resolvedDir, `${templateName}.ejs`);
      if (!await fs7.pathExists(templatePath)) {
        throw new Error(`Template not found: ${templatePath}`);
      }
      const templateContent = await fs7.readFile(templatePath, "utf-8");
      spinner.text = "Rendering HTML content...";
      const html = ejs.render(templateContent, templateContext, { filename: templatePath });
      const htmlPath = path7.join(options.inputDir, `${options.outputName}.html`);
      if (options.formats.includes("html")) {
        spinner.text = `Writing HTML report to: ${htmlPath}`;
        await fs7.writeFile(htmlPath, html, "utf-8");
        const stats = await fs7.stat(htmlPath);
        files.push({ path: htmlPath, size: stats.size });
      }
      if (needsPdf) {
        spinner.text = "Converting to PDF (launching browser)...";
        await this.init();
        const pdfPath = path7.join(options.inputDir, `${options.outputName}.pdf`);
        await this.generatePDF(html, pdfPath, options.inputDir);
        const stats = await fs7.stat(pdfPath);
        files.push({ path: pdfPath, size: stats.size });
      }
      if (options.formats.includes("docx")) {
        spinner.text = "Generating Word document...";
        const docxPath = path7.join(options.inputDir, `${options.outputName}.docx`);
        await this.generateDOCX(projectData, docxPath, templateName);
        const stats = await fs7.stat(docxPath);
        files.push({ path: docxPath, size: stats.size });
      }
      spinner.succeed("Report generation complete!");
      return { files, duration: Date.now() - startTime };
    } catch (error) {
      spinner.fail("Report generation failed");
      throw error;
    }
  }
  async generatePDF(html, outputPath, basePath) {
    if (!this.browser) throw new Error("Browser not initialized");
    const page = await this.browser.newPage();
    page.setDefaultTimeout(18e4);
    page.setDefaultNavigationTimeout(18e4);
    await page.setViewport({
      width: 1200,
      height: 800,
      deviceScaleFactor: 2
    });
    const tempHtmlPath = path7.join(basePath, `.ngs-report-temp-${Date.now()}.html`);
    try {
      await fs7.writeFile(tempHtmlPath, html, "utf-8");
      const fileUrl = `file:///${tempHtmlPath.replace(/\\/g, "/")}`;
      await page.goto(fileUrl, {
        waitUntil: ["load", "domcontentloaded"],
        timeout: 18e4
      });
      await page.waitForFunction("document.fonts.ready", { timeout: 15e3 }).catch(() => {
      });
      await page.evaluate(`(() => {
        return new Promise((resolve) => {
          setTimeout(() => {
            document.querySelectorAll('canvas').forEach((canvas) => {
              try {
                const dataUrl = canvas.toDataURL('image/png');
                const img = document.createElement('img');
                img.src = dataUrl;
                img.style.maxWidth = '100%';
                img.style.height = 'auto';
                if (canvas.parentNode) canvas.parentNode.replaceChild(img, canvas);
              } catch (e) {}
            });
            resolve();
          }, 1500);
        });
      })()`);
      await new Promise((r) => setTimeout(r, 1e3));
      await page.pdf({
        path: outputPath,
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
        timeout: 18e4,
        margin: { top: "20mm", right: "15mm", bottom: "20mm", left: "15mm" },
        displayHeaderFooter: true,
        headerTemplate: "<div></div>",
        footerTemplate: '<div style="font-size:9px;text-align:center;width:100%;color:#666;font-family:Georgia,serif;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>'
      });
    } finally {
      await page.close();
      await fs7.remove(tempHtmlPath).catch(() => {
      });
    }
  }
  async generateDOCX(data, outputPath, templateName) {
    const children = [];
    const wl = data.static_snippets?.wet_lab || {};
    const coverElements = createCoverPage(data, templateName);
    children.push(...coverElements);
    children.push(new Paragraph({ children: [new PageBreak()] }));
    if (templateName === "report-comprehensive-refactored") {
      children.push(...createComprehensiveToc());
      children.push(new Paragraph({ children: [new PageBreak()] }));
    }
    const addImageIfExist = (imageSrc, width = 450, height = 300) => {
      if (!imageSrc) return false;
      const imgInfo = getImageBufferAndType(imageSrc);
      if (!imgInfo) return false;
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new ImageRun({
              data: imgInfo.buffer,
              transformation: {
                width,
                height
              }
            })
          ],
          spacing: { before: 180, after: 180 }
        })
      );
      return true;
    };
    if (templateName === "report_interim") {
      const isDna = !!(data.service_type && (data.service_type.toLowerCase().includes("16s") || data.service_type.toLowerCase().includes("dna") || data.service_type.toLowerCase().includes("metagenome") || data.service_type.toLowerCase().includes("wgs") || data.service_type.toLowerCase().includes("genome")));
      const sampleLabel = isDna ? "DNA" : "RNA";
      children.push(
        new Paragraph({
          spacing: { before: 240, after: 360 },
          border: {
            bottom: {
              style: BorderStyle.SINGLE,
              size: 8,
              color: "0F2547",
              space: 6
            }
          },
          children: [
            new TextRun({
              text: "Table of Contents",
              bold: true,
              font: "Times New Roman",
              size: 32,
              color: "0F2547"
            })
          ]
        })
      );
      const resultsTitle = isDna ? "Results (DNA QC & Qubit)" : "Results (RNA QC & Qubit)";
      const tocItems = [
        { num: "1.", title: "Project Details & Sample Details", page: "Page 3" },
        { num: "2.", title: "Methods", page: "Page 4" },
        { num: "3.", title: resultsTitle, page: "Page 5" },
        { num: "4.", title: "Library QC (TapeStation)", page: "Page 6" },
        { num: "5.", title: "Conclusions", page: "Page 7" }
      ];
      const tocTableRows = tocItems.map((item) => {
        return new TableRow({
          children: [
            new TableCell({
              width: { size: 5, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE }
              },
              margins: { top: 120, bottom: 120, left: 60, right: 60 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({ text: item.num, bold: true, font: "Times New Roman", size: 20, color: "0F2547" })
                  ]
                })
              ]
            }),
            new TableCell({
              width: { size: 80, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE }
              },
              margins: { top: 120, bottom: 120, left: 60, right: 60 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({ text: item.title, font: "Times New Roman", size: 20, color: "1C2430" })
                  ]
                })
              ]
            }),
            new TableCell({
              width: { size: 15, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE }
              },
              margins: { top: 120, bottom: 120, left: 60, right: 60 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  children: [
                    new TextRun({ text: item.page, font: "Times New Roman", size: 20, color: "5B6B7F" })
                  ]
                })
              ]
            })
          ]
        });
      });
      children.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: tocTableRows
      }));
      children.push(new Paragraph({ spacing: { after: 240 } }));
      children.push(new Paragraph({ children: [new PageBreak()] }));
      children.push(createHeading("1. Project Details & Sample Details", HeadingLevel.HEADING_1));
      children.push(createParagraph(`This interim report outlines the status of ${sampleLabel} extraction, quality control, and library preparation for the project ${data.project_id}.`));
      const specHeaders = ["Parameter", "Value"];
      const specRows = [
        ["Service Type", data.service_type || "Transcriptome Sequencing"],
        ["Platform", data.platform || "Illumina Novaseq X Plus"],
        ["Read Length", data.read_length || "2 X 150 PE"],
        ["Data Throughput", data.data_throughput || "~06GB / Sample"],
        ["Type of Sample", data.sample_type || "Leaf"],
        ["No. of Samples", String(data.sample_count)],
        ["Samples ID of Libraries Prepared", data.samples.join(", ")],
        ["Shipping Condition", data.shipping_condition || "NA"],
        ["No. of Libraries Prepared", data.no_of_libraries_prepared || String(data.sample_count)]
      ];
      children.push(createStyledTable(specHeaders, specRows));
      children.push(new Paragraph({ children: [new PageBreak()] }));
      children.push(createHeading("2. Methods", HeadingLevel.HEADING_1));
      const rawIsoHeader = wl.rna_isolation_qc_header || `Extraction and Quantitative analysis of ${sampleLabel}:`;
      const cleanIsoHeader = rawIsoHeader.replace(/^(?:\d+\.\d+\s*)?/, "").trim();
      children.push(createHeading("2.1 " + cleanIsoHeader, HeadingLevel.HEADING_2));
      const isolationText = wl.rna_isolation_qc || (isDna ? "DNA was extracted from Soil Samples using Alexgen Soil DNA Kit. (Cat. No. 1008). DNA quantity was measured using Qubit\xAE 4.0 fluorometer and DNA sample was amplified using 16s primer set and analyzed by gel electrophoresis." : "RNA was extracted from samples using standard methods. RNA quantity was measured using Qubit\xAE 4.0 fluorometer and quality analyzed on 1% agarose gel.");
      children.push(createParagraph(isolationText));
      const rawPrepHeader = wl.library_preparation_header || "Preparation of Library:";
      const cleanPrepHeader = rawPrepHeader.replace(/^(?:\d+\.\d+\s*)?/, "").trim();
      children.push(createHeading("2.2 " + cleanPrepHeader, HeadingLevel.HEADING_2));
      const libraryPrepText = wl.library_preparation || (isDna ? "The V3-V4 (Product size ~459bp) region of 16s RNA gene was amplified using specific primers. PCR amplified product was re-amplified using Index Primers for library preparation (Amplicon libraries). Validation of Amplicon library was performed on Agilent 4150 TapeStation." : "The paired-end sequencing library was prepared using NEBNext\xAE Ultra\u2122 RNA Library Prep Kit for Illumina. (NEB #E7770). mRNA enrichment was performed, fragmented, and subjected to cDNA synthesis and adapter ligation.");
      children.push(createParagraph(libraryPrepText));
      const rawQcHeader = wl.library_qc_header || "Quantity and quality check (QC) of library on Agilent Tape Station 4150:";
      const cleanQcHeader = rawQcHeader.replace(/^(?:\d+\.\d+\s*)?/, "").trim();
      children.push(createHeading("2.3 " + cleanQcHeader, HeadingLevel.HEADING_2));
      const libraryQcText = wl.library_qc || "The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape\xAE as per manufacturer's instructions.";
      children.push(createParagraph(libraryQcText));
      if (wl.cluster_generation && wl.cluster_generation.trim()) {
        const rawClusterHeader = wl.cluster_generation_header || "Cluster Generation and Sequencing:";
        const cleanClusterHeader = rawClusterHeader.replace(/^(?:\d+\.\d+\s*)?/, "").trim();
        children.push(createHeading("2.4 " + cleanClusterHeader, HeadingLevel.HEADING_2));
        children.push(createParagraph(wl.cluster_generation));
      }
      children.push(new Paragraph({ children: [new PageBreak()] }));
      children.push(createHeading(`3. Results (${sampleLabel} QC & Qubit)`, HeadingLevel.HEADING_1));
      children.push(createHeading(`3.1 ${sampleLabel} QC using Agarose Gel`, HeadingLevel.HEADING_2));
      children.push(createParagraph(
        isDna ? "DNA quality was validated using 1.8% Agarose Gel electrophoresis to ensure intact genomic DNA/amplicon bands." : "RNA quality was validated using 1% Agarose Gel electrophoresis to ensure intact ribosomal RNA bands (28S and 18S)."
      ));
      if (data.gel_image_src) {
        addImageIfExist(data.gel_image_src, 400, 250);
        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: data.gel_image_src2 ? `Figure 1.1: ${sampleLabel} QC on Agarose Gel` : `Figure 1: ${sampleLabel} QC on Agarose Gel`,
                font: "Times New Roman",
                size: 18,
                color: "5B6B7F",
                italics: true
              })
            ],
            spacing: { before: 120, after: 240 }
          })
        );
      }
      if (data.gel_image_src2) {
        addImageIfExist(data.gel_image_src2, 400, 250);
        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `Figure 1.2: ${sampleLabel} QC on Agarose Gel (continued)`,
                font: "Times New Roman",
                size: 18,
                color: "5B6B7F",
                italics: true
              })
            ],
            spacing: { before: 120, after: 240 }
          })
        );
      }
      if (data.lane_mapping && data.lane_mapping.rows && data.lane_mapping.rows.length > 0) {
        children.push(createParagraph("Lane ID to Sample Name Mapping:", { bold: true }));
        children.push(createStyledTable(data.lane_mapping.headers, data.lane_mapping.rows));
        children.push(new Paragraph({ spacing: { after: 180 } }));
      }
      children.push(createHeading("3.2 Qubit Quantification Data", HeadingLevel.HEADING_2));
      children.push(createParagraph(`Table 3.2 outlines the quantitative analysis of the ${sampleLabel} samples as measured by Qubit fluorometer:`));
      let qHeaders = [];
      let qRows = [];
      const qData = data.qubit_data;
      if (qData) {
        if (qData.headers && qData.rows) {
          qHeaders = ["S.N.", ...qData.headers];
          qRows = qData.rows.map((row, idx) => [String(idx + 1), ...row.map((cell) => String(cell || ""))]);
        } else if (Array.isArray(qData) && qData.length > 0) {
          qHeaders = ["S.N.", "Sample ID", "Conc. (ng/\xB5L)", "Volume (\xB5L)", "Yield (\xB5g)", "Remarks"];
          qRows = qData.map((q, idx) => [
            String(idx + 1),
            q.sample_id || "",
            q.conc || "N/A",
            q.vol || "N/A",
            q.yield || "N/A",
            q.remarks || ""
          ]);
        }
      }
      if (qHeaders.length > 0 && qRows.length > 0) {
        children.push(createStyledTable(qHeaders, qRows));
      } else {
        children.push(createParagraph("No Qubit data available.", { italic: true }));
      }
      children.push(new Paragraph({ children: [new PageBreak()] }));
      children.push(createHeading("4. Quantity and quality check (QC) of library on Agilent Tape Station 4150", HeadingLevel.HEADING_1));
      children.push(createHeading("4.1 TapeStation 4150 Profiles of Library:", HeadingLevel.HEADING_2));
      children.push(createParagraph("Agilent High Sensitivity D1000 ScreenTape\xAE profiles for prepared libraries are shown below:"));
      if (data.tapestation_images && data.tapestation_images.length > 0) {
        let figCount = 2;
        for (const img of data.tapestation_images) {
          children.push(createParagraph(`Sample Profile: ${img.sample_id}`, { bold: true, spacingAfter: 60 }));
          addImageIfExist(img.src, 450, 200);
          children.push(
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: `Figure ${figCount}: Agilent TapeStation Size Distribution Profile for sample ${img.sample_id}`,
                  font: "Times New Roman",
                  size: 18,
                  color: "5B6B7F",
                  italics: true
                })
              ],
              spacing: { before: 120, after: 240 }
            })
          );
          figCount++;
        }
      } else {
        children.push(createParagraph("TapeStation profile images not supplied or embedded.", { italic: true }));
      }
      children.push(new Paragraph({ children: [new PageBreak()] }));
      const rawConcHeader = wl.conclusions_header || "Conclusions";
      const cleanConcHeader = rawConcHeader.replace(/^(?:\d+\s*)?/, "").trim();
      children.push(createHeading("5. " + cleanConcHeader, HeadingLevel.HEADING_1));
      if (data.conclusions && data.conclusions.length > 0) {
        for (const c of data.conclusions) {
          children.push(createParagraph("\u2022  " + c));
        }
      } else {
        children.push(createParagraph("\u2022  The libraries were prepared from the samples by " + (data.library_kit || "KAPA mRNA HyperPrep Kit for Illumina (CAT #KK8581)") + "."));
        children.push(createParagraph("\u2022  The average size of libraries is in range of " + (data.size_range || "330bp to 360bp") + " for all samples."));
        children.push(createParagraph("\u2022  The libraries will be sequenced on " + (data.platform || "Illumina Novaseq X Plus") + " platform using " + (data.chemistry || "2x150 bp PE") + " chemistry."));
      }
      children.push(new Paragraph({ spacing: { before: 360, after: 360 } }));
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "[END OF INTERIM REPORT]",
              bold: true,
              font: "Times New Roman",
              size: 20,
              color: "5B6B7F"
            })
          ]
        })
      );
    } else if (templateName === "report_16s") {
      children.push(createHeading("1. Project Details", HeadingLevel.HEADING_1));
      const specHeaders = ["Specification", "Detail"];
      const specRows = [
        ["Project ID", data.project_id],
        ["Service Type", data.service_type || "16S Metagenome Sequencing & Analysis"],
        ["Sequencing Platform", data.platform || "Illumina Novaseq X Plus"],
        ["Read Length", data.read_length || "2 X 150 PE"],
        ["Data Throughput", data.data_throughput || "~06GB / Sample"],
        ["No. of Samples", String(data.sample_count)]
      ];
      children.push(createStyledTable(specHeaders, specRows));
      children.push(createHeading("2. Sample Details", HeadingLevel.HEADING_1));
      let qHeadersComp = [];
      let qRowsComp = [];
      const qDataComp = data.qubit_data;
      if (qDataComp) {
        if (qDataComp.headers && qDataComp.rows) {
          qHeadersComp = ["S.N.", ...qDataComp.headers];
          qRowsComp = qDataComp.rows.map((row, idx) => [String(idx + 1), ...row.map((cell) => String(cell || ""))]);
        } else if (Array.isArray(qDataComp) && qDataComp.length > 0) {
          qHeadersComp = ["S.N.", "Sample ID", "Conc. (ng/\xB5L)", "Volume (\xB5L)", "Yield (ng)", "Remarks"];
          qRowsComp = qDataComp.map((q, idx) => [
            String(idx + 1),
            q.sample_id || "",
            q.conc || "N/A",
            q.vol || "N/A",
            q.yield || "N/A",
            q.remarks || ""
          ]);
        }
      }
      if (qHeadersComp.length > 0 && qRowsComp.length > 0) {
        children.push(createStyledTable(qHeadersComp, qRowsComp));
      } else {
        children.push(createParagraph("No Qubit data available.", { italic: true }));
      }
      children.push(createHeading("3. Methods", HeadingLevel.HEADING_1));
      children.push(createHeading("Isolation and Quantitative analysis of DNA", HeadingLevel.HEADING_2));
      children.push(createParagraph(wl.rna_isolation_qc || "DNA was extracted from Soil Samples using Alexgen Soil DNA Kit. (Cat. No. 1008). DNA quantity was measured using Qubit\xAE 4.0 fluorometer and DNA sample was amplified using 16s primer set and analyzed by gel electrophoresis."));
      children.push(createHeading("Preparation of Library", HeadingLevel.HEADING_2));
      children.push(createParagraph(wl.library_preparation || "The V3-V4 (Product size ~459bp) region of 16s RNA gene was amplified using specific primers. PCR amplified product was re-amplified using Index Primers for library preparation (Amplicon libraries). Validation of Amplicon library was performed on Agilent 4150 TapeStation."));
      children.push(createHeading("4. Results & Library QC", HeadingLevel.HEADING_1));
      if (data.lane_mapping && data.lane_mapping.rows && data.lane_mapping.rows.length > 0) {
        children.push(createStyledTable(data.lane_mapping.headers, data.lane_mapping.rows));
      }
      addImageIfExist(data.gel_image_src, 400, 250);
      if (data.gel_image_src2) {
        addImageIfExist(data.gel_image_src2, 400, 250);
      }
      if (data.tapestation_images && data.tapestation_images.length > 0) {
        children.push(createHeading("TapeStation Profiles", HeadingLevel.HEADING_2));
        for (const img of data.tapestation_images) {
          children.push(createParagraph(`Sample: ${img.sample_id}`, { bold: true }));
          addImageIfExist(img.src, 450, 180);
        }
      }
      children.push(createHeading("5. Data Generation", HeadingLevel.HEADING_1));
      children.push(createParagraph("Table 1 provides raw sequencing data statistics generated for each sample:"));
      if (data.metagenome_raw_stats && data.metagenome_raw_stats.length > 0) {
        const rawHeaders = ["Sample ID", "PE seq", "Total reads", "Avg len", "Data (bp)", "Data (MB)"];
        const rawRows = data.metagenome_raw_stats.map((row) => [
          String(row.sample_id ?? ""),
          String(row.pe_seq ?? ""),
          String(row.total_reads ?? ""),
          String(row.avg_len ?? ""),
          String(row.data_bp ?? ""),
          String(row.data_mb ?? "")
        ]);
        children.push(createStyledTable(rawHeaders, rawRows));
      }
      children.push(createHeading("6. Bioinformatics Analysis", HeadingLevel.HEADING_1));
      children.push(createCalloutBox("QIIME2 is a next-generation microbiome bioinformatics platform that is extensible, free, open source, and micro-analytically transparent. It enables researchers to perform microbiome analysis starting with raw sequencing data.", "QIIME2 Pipeline Overview"));
      children.push(createHeading("6.1 Denoised Feature Summary", HeadingLevel.HEADING_2));
      children.push(createParagraph("Table 2 lists the features/OTUs identified per sample post join-filtering and deblur denoising:"));
      if (data.metagenome_feature_summary && data.metagenome_feature_summary.length > 0) {
        const featHeaders = ["Sample ID", "PE seq", "Joined/Filtered", "Denoised", "Filtered Seq", "OTUs"];
        const featRows = data.metagenome_feature_summary.map((row) => [
          String(row.sample_id ?? ""),
          String(row.pe_seq ?? ""),
          String(row.joined_filtered ?? ""),
          String(row.denoised ?? ""),
          String(row.filtered_seq ?? ""),
          String(row.filtered_features ?? "")
        ]);
        children.push(createStyledTable(featHeaders, featRows));
      }
      children.push(createHeading("6.2 Taxonomy Abundance Profile", HeadingLevel.HEADING_2));
      children.push(createParagraph("Relative abundance of phyla across all samples:"));
      if (data.metagenome_taxonomy_distribution) {
        children.push(createStyledTable(data.metagenome_taxonomy_distribution.headers, data.metagenome_taxonomy_distribution.rows));
      }
      addImageIfExist(data.metagenome_phylum_chart_src, 450, 250);
      children.push(createHeading("6.3 OTU Distribution Heatmap", HeadingLevel.HEADING_2));
      addImageIfExist(data.metagenome_heatmap_src, 450, 300);
      children.push(createHeading("6.4 Alpha Diversity", HeadingLevel.HEADING_2));
      children.push(createParagraph("Table 3 lists Chao1, Shannon, and Observed Features alpha-diversity indices:"));
      if (data.metagenome_alpha_diversity && data.metagenome_alpha_diversity.length > 0) {
        const alphaHeaders = ["Sample ID", "Chao1", "Shannon", "Observed Features"];
        const alphaRows = data.metagenome_alpha_diversity.map((row) => [
          String(row.sample_id ?? ""),
          String(row.chao1 ?? ""),
          String(row.shannon ?? ""),
          String(row.observed_features ?? "")
        ]);
        children.push(createStyledTable(alphaHeaders, alphaRows));
      }
      addImageIfExist(data.metagenome_alpha_plot_src, 450, 250);
      children.push(createHeading("6.5 Rarefaction Curves", HeadingLevel.HEADING_2));
      addImageIfExist(data.metagenome_rarefaction_src, 450, 250);
      let subSecNum = 6;
      if (data.metagenome_beta_matrix || data.metagenome_pcoa_src) {
        children.push(createHeading(`6.${subSecNum} Beta Diversity`, HeadingLevel.HEADING_2));
        children.push(createParagraph("Bray-Curtis distance matrix showing dissimilarity between samples:"));
        if (data.metagenome_beta_matrix) {
          children.push(createStyledTable(data.metagenome_beta_matrix.headers, data.metagenome_beta_matrix.rows));
        }
        addImageIfExist(data.metagenome_pcoa_src, 450, 250);
        subSecNum++;
      }
      children.push(createHeading(`6.${subSecNum} Krona Interaction Representation`, HeadingLevel.HEADING_2));
      addImageIfExist(data.metagenome_krona_src, 450, 280);
      children.push(createHeading("7. Data Deliverables", HeadingLevel.HEADING_1));
      children.push(createParagraph("The following folder structure outlines the files delivered for the metagenome sequencing project:"));
      if (data.deliverables_tree) {
        children.push(new Paragraph({
          children: [new TextRun({ text: data.deliverables_tree, font: "Courier New", size: 16 })],
          spacing: { before: 120, after: 120 }
        }));
      }
    } else if (templateName === "report_comprehensive") {
      buildLegacyComprehensiveDocxSections(data, children, addImageIfExist);
    } else {
      const snippets = data.static_snippets || {};
      const wetLab = snippets.wet_lab || {};
      const bioinformatics = snippets.bioinformatics || {};
      const workflow = snippets.workflow || {};
      const reference = snippets.reference || {};
      const assembly = snippets.assembly || {};
      const dge = snippets.dge || {};
      const funcAssets = data.func_assets || {};
      const dgeSecNum = data.novel_isoforms_count && data.novel_isoforms_count > 0 ? 8 : 7;
      const correlationSecNum = dgeSecNum + 1;
      const createHeading2 = createEditorialHeading;
      const createParagraph2 = createEditorialParagraph;
      const createStyledTable2 = createEditorialTable;
      const addSectionBreak = () => children.push(new Paragraph({ children: [new PageBreak()] }));
      const addTableTitle = (title) => children.push(new Paragraph({
        spacing: { before: 160, after: 100 },
        children: [new TextRun({ text: title.toUpperCase(), bold: true, font: "Arial", size: 18, color: "2B6CB0" })]
      }));
      const addTable = (title, headers, rows, emptyLabel = "No data available") => {
        addTableTitle(title);
        const safeRows = rows.length > 0 ? rows : [headers.map((_, index) => index === 0 ? emptyLabel : "")];
        children.push(createStyledTable2(headers, safeRows));
      };
      const addFigure = (src, caption, width = 450, height = 300) => {
        if (src && addImageIfExist(src, width, height)) {
          children.push(createFigureCaption(caption));
        }
      };
      const rowsFromTable = (table) => Array.isArray(table?.rows) ? table.rows.map((row) => row.map((cell) => String(cell ?? ""))) : [];
      const headersFromTable = (table, fallback) => Array.isArray(table?.headers) && table.headers.length > 0 ? table.headers.map((header) => String(header)) : fallback;
      children.push(createHeading2("1. Project Details", HeadingLevel.HEADING_1));
      addTable("Table 1.1: Project Specifications", ["Parameter", "Value"], [
        ["Project ID", data.project_id],
        ["Service Type", data.service_type || "Transcriptome Sequencing"],
        ["Platform", data.platform || "Illumina Novaseq X Plus"],
        ["Read Length", data.read_length || "2 X 150 PE"],
        ["Data Throughput", data.data_throughput || "~06GB / Sample"]
      ]);
      addSectionBreak();
      children.push(createHeading2("2. Sample Details", HeadingLevel.HEADING_1));
      const qData = data.qubit_data;
      const qHeaders = qData?.headers ? ["S.N.", ...qData.headers.map((header) => String(header))] : ["S.N.", "Sample ID", "Conc. (ng/\xB5L)", "Volume (\xB5L)", "Yield (\xB5g)", "Remarks"];
      const qRows = qData?.headers && qData?.rows ? qData.rows.map((row, index) => [String(index + 1), ...row.map((cell) => String(cell ?? ""))]) : Array.isArray(qData) ? qData.map((row, index) => [String(index + 1), row.sample_id || "", row.conc || "N/A", row.vol || "N/A", row.yield || "N/A", row.remarks || ""]) : [];
      addTable("Table 2.1: Sample Specifications", ["Parameter", "Value"], [
        ["Type of Sample", data.sample_type || "Leaf"],
        ["No. of Samples", String(data.sample_count)],
        ["Samples ID", data.samples.join(", ")],
        ["Shipping Condition", data.shipping_condition || "NA"],
        ["No. of Libraries Prepared", data.no_of_libraries_prepared || String(data.sample_count)]
      ]);
      addTable("Table 2.2: RNA Quantification (Qubit)", qHeaders, qRows, "No Qubit data available");
      addSectionBreak();
      children.push(createHeading2("3. Methods", HeadingLevel.HEADING_1));
      children.push(createHeading2("3.1. Isolation and Quantitative analysis of RNA:", HeadingLevel.HEADING_2));
      children.push(createParagraph2(wetLab.rna_isolation_qc || "RNA was extracted from samples using standard methods. RNA quantity was measured using Qubit\xAE 4.0 fluorometer and quality analyzed on 1% agarose gel."));
      children.push(createHeading2("3.2. Preparation of Library:", HeadingLevel.HEADING_2));
      children.push(createParagraph2(wetLab.library_preparation || "The paired-end sequencing library was prepared using KAPA mRNA HyperPrep Kit for Illumina. mRNA enrichment was performed, fragmented, and subjected to cDNA synthesis and adapter ligation."));
      children.push(createHeading2("3.3. Quantity and quality check (QC) of library on Agilent Tape Station 4150:", HeadingLevel.HEADING_2));
      children.push(createParagraph2(wetLab.library_qc || "The amplified libraries were analyzed on TapeStation 4150 (Agilent Technologies) using High Sensitivity D1000 ScreenTape\xAE as per manufacturer's instructions."));
      children.push(createHeading2("3.4. Cluster Generation and Sequencing:", HeadingLevel.HEADING_2));
      children.push(createParagraph2(wetLab.cluster_generation || "After obtaining the Qubit concentration for the library and the mean peak size from Tape Station profile, library will be loaded onto Illumina Novaseq platform for cluster generation and sequencing."));
      children.push(createHeading2("3.5. Results: RNA QC on 1.0% agarose gel", HeadingLevel.HEADING_2));
      children.push(createParagraph2("RNA quality was validated using 1% Agarose Gel electrophoresis to ensure intact ribosomal RNA bands (28S and 18S)."));
      addFigure(data.gel_image_src, "Figure 3.1: RNA QC on 1% agarose gel", 430, 270);
      addFigure(data.gel_image_src2, "Figure 3.2: RNA QC on 1% agarose gel (continued)", 430, 270);
      if (data.lane_mapping?.headers?.length) {
        addTable("Lane ID to Sample Name Mapping", data.lane_mapping.headers, rowsFromTable(data.lane_mapping));
      }
      children.push(createHeading2("3.6. Quantification using Qubit 4.0 Fluorometer", HeadingLevel.HEADING_2));
      addTable("Table 3.2: RNA Quantification (Qubit)", qHeaders, qRows, "No Qubit data available");
      addSectionBreak();
      children.push(createHeading2("4. Quantity and quality check (QC) of library on Agilent Tape Station 4150", HeadingLevel.HEADING_1));
      children.push(createHeading2("4.1. TapeStation profiles of library loaded in Agilent High Sensitivity D1000ScreenTape\xAE:", HeadingLevel.HEADING_2));
      children.push(createParagraph2("Agilent High Sensitivity D1000 ScreenTape\xAE profiles for prepared libraries are shown below:"));
      if (data.tapestation_images?.length) {
        data.tapestation_images.forEach((image, index) => addFigure(image.src, `Figure 4.1.${index + 1}: ${image.sample_id}`, 450, 300));
      } else {
        children.push(createParagraph2("TapeStation profile images not supplied or embedded.", { italic: true }));
      }
      addSectionBreak();
      children.push(createHeading2("5. Bioinformatics Analysis", HeadingLevel.HEADING_1));
      children.push(createParagraph2(bioinformatics.analysis_intro || "Bioinformatics analysis includes read filtering, mapping, assembly, differential expression, and functional annotation."));
      addFigure(data.workflow_figure_src, "Figure 5.1: Bioinformatics Analysis Workflow", 500, 580);
      children.push(createHeading2("5.1. Bioinformatics Workflow", HeadingLevel.HEADING_2));
      children.push(createParagraph2(bioinformatics.workflow_narrative || "Workflow overview: Raw data was filtered to remove adapters and low-quality bases. Clean reads thus produced were used for analysis."));
      children.push(createHeading2("5.2. Detail of Software used for analysis", HeadingLevel.HEADING_2));
      const softwareRows = rowsFromTable(workflow.software_table);
      addTable("Table 5.2.1: Software Stack", headersFromTable(workflow.software_table, ["Software", "Version", "Application"]), softwareRows.length ? softwareRows : [
        ["Trim Galore", "0.6.4", "Adapter and low-quality data removal"],
        ["STAR", "2.7.10", "Mapping of reads to reference genome"],
        ["Stringtie", "2.2.1", "Reference based assembly"],
        ["gffcompare", "0.12.6", "Comparing reference genome GFF with merged GFF file generated from StringTie"],
        ["Blastx", "2.30.0+", "Similarity search against NCBI NR database"],
        [data.dgeMethod || "DESeq2", data.dgeMethod === "edgeR" ? "3.6.2" : "1.34.0", "Differential expression analysis and its visualization"]
      ]);
      if (data.sequencing_stats?.length) {
        addSectionBreak();
        children.push(createHeading2("5.3. Data statistics", HeadingLevel.HEADING_2));
        children.push(createParagraph2(snippets.data_stats?.illumina_intro || "Next-generation sequencing statistics for raw data generated on the Novaseq platform are provided in the table below."));
        addTable("Table 5.3.1: Sequencing Data Statistics", ["Sample", "Total Reads in R1", "Total Reads in R2", "Total Reads (R1+R2)", "Total Bases", "Data (GB)"], data.sequencing_stats.map((row) => [
          String(row.sample ?? ""),
          String(row.total_reads_r1 ?? "N/A"),
          String(row.total_reads_r2 ?? "N/A"),
          String(row.total_reads ?? "N/A"),
          String(row.total_bases ?? "N/A"),
          String(row.data_gb ?? "N/A")
        ]));
      }
      if (data.reference_organism) {
        addSectionBreak();
        children.push(createHeading2("5.4. Reference genome information", HeadingLevel.HEADING_2));
        children.push(createParagraph2(reference.genome_source || `The reference genome of ${data.reference_organism} was used for alignment and annotation.`));
        const refRows = [];
        if (data.ref_stats?.total_scaffolds && data.ref_stats.total_scaffolds !== "N/A") {
          refRows.push(["Total Chromosomes/Scaffolds", String(data.ref_stats.total_scaffolds)]);
          refRows.push(["Total Genome Length (bp)", String(data.ref_stats.genome_length || "N/A")]);
          refRows.push(["Mean Scaffold Size", String(data.ref_stats.mean_scaffold_size || "N/A")]);
          refRows.push(["Max Scaffold Size (bp)", String(data.ref_stats.max_scaffold_size || "N/A")]);
        }
        refRows.push(["Total Genes Annotated", String(data.total_genes || "N/A")]);
        addTable("Table 5.4.1: Reference Genome Statistics", ["Description", "Stats"], refRows);
        children.push(createParagraph2('The reference GFF file contains genome annotation. It includes information regarding genes and proteins. The fasta sequence and corresponding GFF file are provided in the "02_Reference_Genome_and_GFF" deliverables folder.'));
        const featureRows = data.ref_stats?.features && typeof data.ref_stats.features === "object" ? Object.keys(data.ref_stats.features).sort().map((key) => [key, Number(data.ref_stats.features[key]).toLocaleString()]) : [];
        if (featureRows.length) addTable("Table 5.4.2: Detail Information of GFF file", ["Genome elements", "# Sequences"], featureRows);
      }
      if (data.mapping_stats?.length) {
        addSectionBreak();
        children.push(createHeading2("5.5. Mapping to reference genome", HeadingLevel.HEADING_2));
        children.push(createParagraph2(snippets.mapping?.star_methodology || "Alignment to the reference genome allows the identification of reads originating from specific loci. Mapping results show high percentages of uniquely mapped reads for most samples."));
        addTable("Table 5.5.1: Mapping Statistics", ["Sample Name", "Total Clean Reads", "No. of Mapped Reads", "% Mapped", "# Uniquely Mapped", "% Uniquely Mapped"], data.mapping_stats.map((row) => [
          String(row.sample_name ?? ""),
          String(row.total_reads ?? "N/A"),
          String(row.mapped_reads ?? "N/A"),
          String(row.percent_mapped ?? "N/A"),
          String(row.unique_reads ?? "N/A"),
          String(row.percent_unique ?? "N/A")
        ]));
      }
      if (data.assembly_stats?.length) {
        addSectionBreak();
        children.push(createHeading2("5.6. Transcript assembly", HeadingLevel.HEADING_2));
        children.push(createParagraph2(assembly.stringtie_methodology || "StringTie assembles transcripts from RNA-seq reads that have been aligned to the genome."));
        children.push(createParagraph2(assembly.stringtie_merge || "After assembling each sample, the full set of assemblies is passed to StringTie's merge function."));
        addFigure(data.stringtie_merge_figure_src, "Figure 5.6.1: Explanation of merging transcript assemblies using StringTie\u2019s merge function.", 450, 300);
        addTable("Table 5.6.1: Assembly Statistics", ["Sample Name", "# Assembled Transcripts", "Total (bp)", "Mean Size (bp)", "Max Size (bp)"], data.assembly_stats.map((row) => [
          String(row.sample ?? ""),
          String(row.num_transcripts ?? ""),
          String(row.total_bp ?? "N/A"),
          String(row.mean_size ?? ""),
          String(row.max_size ?? "N/A")
        ]));
        children.push(createParagraph2('The output consists of assembled gene/transcript GTF files and transcript sequences provided in the "03_transcript_assembly_gtf" and "04_transcript_sequences_fasta" deliverables folders.'));
      }
      if (data.novel_isoforms_count && data.novel_isoforms_count > 0) {
        addSectionBreak();
        children.push(createHeading2("5.7. Comparison of assembled transcripts with reference transcripts", HeadingLevel.HEADING_2));
        children.push(createParagraph2(assembly.gffcompare_methodology || "For comparison of assembled transcripts with reference transcripts, Gffcompare utility was run."));
        addFigure(data.gffcompare_codes_src, "Figure 5.7.1: Different class codes and their descriptions", 450, 300);
        children.push(createHeading2("5.7.1. Identification of novel isoform transcripts", HeadingLevel.HEADING_3));
        children.push(createParagraph2(assembly.novel_isoforms || "To identify novel isoform transcripts not present in the reference GTF file, gffcompare utility was run."));
      }
      if (data.dge_figures?.length) {
        addSectionBreak();
        children.push(createHeading2(`5.${dgeSecNum}. Differential expression analysis`, HeadingLevel.HEADING_2));
        children.push(createParagraph2(dge.intro || ""));
        addTable(`Table 5.${dgeSecNum}.1: Comparison information`, headersFromTable(data.dge_comparison_table, ["Comparison", "Description"]), rowsFromTable(data.dge_comparison_table), "Comparison table unavailable");
        addTable(`Table 5.${dgeSecNum}.2: Sample description`, headersFromTable(data.dge_group_table, ["Group Name", "Sample Name"]), rowsFromTable(data.dge_group_table), "Group table unavailable");
        if (data.diff_expr_stats?.length) {
          addTable(`Table 5.${dgeSecNum}.5: Differential expression analysis statistics`, ["Comparison", "Total Genes", "Downregulated", "Upregulated", "Significantly Downregulated", "Significantly Upregulated", "Total Significant"], data.diff_expr_stats.map((row) => [
            String(row.comparison ?? ""),
            String(row.total_genes ?? 0),
            String(row.raw_down ?? 0),
            String(row.raw_up ?? 0),
            String(row.sig_down ?? 0),
            String(row.sig_up ?? 0),
            String(row.total_sig ?? 0)
          ]));
        }
        children.push(createHeading2(`5.${dgeSecNum}.1. MA and Volcano plots for differentially expressed genes`, HeadingLevel.HEADING_3));
        children.push(createParagraph2(dge.ma_plot_text || dge.volcano_plot_text || "Differential expression plots are provided for each comparison."));
        data.dge_figures.forEach((figure) => {
          if (figure.heatmap_png_src) addFigure(figure.heatmap_png_src, `Figure 5.${dgeSecNum}.3: Expression heatmap for ${figure.comparison || "comparison"}.`, 500, 350);
        });
      }
      if (data.go_distribution?.length) {
        children.push(createHeading2(`5.${dgeSecNum}.4. Gene Ontology (GO) analysis for significant DEG`, HeadingLevel.HEADING_3));
        children.push(createParagraph2("GO was assigned to significant differentially expressed transcripts using Blast2go cli. The GO domain distribution is shown in the table below:"));
        addTable(`Table 5.${dgeSecNum}.6: GO Distribution`, ["Sample Name", "Significant DGE", "# Seq with GO", "Biological Process", "Cellular Component", "Molecular Function"], data.go_distribution.map((row) => [
          String(row.combination ?? ""),
          String(row.sig_dge ?? 0),
          String(row.sq_go ?? 0),
          String(row.bp ?? 0),
          String(row.cc ?? 0),
          String(row.mf ?? 0)
        ]));
      }
      if (funcAssets.kegg_results_preview?.length) {
        children.push(createHeading2(`5.${dgeSecNum}.5. Pathway analysis for significant DGE`, HeadingLevel.HEADING_3));
        children.push(createParagraph2(snippets.pathway?.intro || "Ortholog assignment and mapping of significant differentially expressed transcripts to biological pathways were performed using KEGG automatic annotation server (KAAS)."));
        const keggPreview = funcAssets.kegg_results_preview;
        addTable(`Table 5.${dgeSecNum}.7: KEGG pathway statistics`, keggPreview[0].map((header) => String(header)), keggPreview.slice(1).map((row) => row.map((cell) => String(cell ?? ""))));
        addFigure(funcAssets.kegg_pathway_image_src || data.pathway_ex_figure_src, `Figure 5.${dgeSecNum}.5: Example KEGG pathway image`, 500, 350);
      }
      if (data.correlation_plots?.length) {
        addSectionBreak();
        children.push(createHeading2(`5.${correlationSecNum}. Correlation coefficient analysis`, HeadingLevel.HEADING_2));
        children.push(createParagraph2(`Pearson's and Spearman's correlation coefficients were calculated to evaluate the similarity between biological replicates and overall sample relationships. Raw count data were filtered and normalized using the ${data.dgeMethod || "DESeq2"} method.`));
        children.push(createParagraph2("The VST-transformed expression matrix was used to compute Pearson and Spearman correlation matrices and visualize clustering patterns and reproducibility among samples."));
        data.correlation_plots.forEach((plot, index) => addFigure(plot.src, `Figure 5.${correlationSecNum}.${index + 1}: ${plot.title} showing clustering patterns based on treatment conditions.`, 500, 350));
      }
      if (data.pca_plots?.length) {
        addSectionBreak();
        children.push(createHeading2(`5.${correlationSecNum + 1}. PCA Plot`, HeadingLevel.HEADING_2));
        children.push(createParagraph2("Principal Component Analysis (PCA) reduces the dimensionality of complex datasets while retaining the most important information and helps identify sample relationships, outliers, and overall structure."));
        children.push(createParagraph2(`After normalization through ${data.dgeMethod || "DESeq2"}, PCA was applied to transformed data to assess sample variation and clustering.`));
        data.pca_plots.forEach((plot, index) => addFigure(plot.src, `Figure 5.${correlationSecNum + 1}.${index + 1}: ${plot.title} showing variance in gene expression across samples.`, 500, 350));
      }
      if (funcAssets.enrichment_plots?.length) {
        addSectionBreak();
        children.push(createHeading2(`5.${correlationSecNum + 2}. Over-representation (or enrichment) analysis`, HeadingLevel.HEADING_2));
        children.push(createParagraph2("Over-representation analysis identifies biological functions, pathways, or processes that are significantly enriched among differentially expressed genes."));
        children.push(createParagraph2("Functional enrichment analysis was performed using clusterProfiler to identify over-represented GO terms and KEGG pathways among significantly differentially expressed genes."));
        funcAssets.enrichment_plots.forEach((plot, index) => addFigure(plot.src, `Figure 5.${correlationSecNum + 2}.${index + 1}: ${plot.plotType || "Plot"} of ${plot.type || "functional"} enrichment for ${plot.comparison || "comparison"}.`, 500, 350));
      }
      addSectionBreak();
      children.push(createHeading2("6. Deliverables", HeadingLevel.HEADING_1));
      children.push(createParagraph2("The following deliverables were generated as part of this analysis:"));
      if (data.deliverables_tree) children.push(createCodeBlock(`${data.project_id} \u2014 deliverables

${data.deliverables_tree}`));
    }
    const reportTypeLabel = templateName === "report_interim" ? "Interim Report" : "Final Report";
    const docHeader = new Header({
      children: [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.NONE },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
            left: { style: BorderStyle.NONE },
            right: { style: BorderStyle.NONE }
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: {
                    top: { style: BorderStyle.NONE },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE }
                  },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.LEFT,
                      children: [
                        new TextRun({
                          text: `Unigenome  |  ${reportTypeLabel}  |  Project ID: ${data.project_id}`,
                          font: "Times New Roman",
                          size: 16,
                          color: "5B6B7F"
                        })
                      ]
                    })
                  ]
                }),
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: {
                    top: { style: BorderStyle.NONE },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE }
                  },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.RIGHT,
                      children: [
                        new TextRun({
                          text: `Date: ${data.report_date}`,
                          font: "Times New Roman",
                          size: 16,
                          color: "5B6B7F"
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
    const docFooter = new Footer({
      children: [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
            bottom: { style: BorderStyle.NONE },
            left: { style: BorderStyle.NONE },
            right: { style: BorderStyle.NONE }
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
                    bottom: { style: BorderStyle.NONE },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE }
                  },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.LEFT,
                      children: [
                        new TextRun({
                          text: "Confidential - For Internal Use Only",
                          font: "Times New Roman",
                          size: 16,
                          color: "5B6B7F",
                          italics: true
                        })
                      ]
                    })
                  ]
                }),
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: "EDF0F4" },
                    bottom: { style: BorderStyle.NONE },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE }
                  },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.RIGHT,
                      children: [
                        new TextRun({
                          text: "Page ",
                          font: "Times New Roman",
                          size: 16,
                          color: "5B6B7F"
                        }),
                        new SimpleField("PAGE"),
                        new TextRun({
                          text: " of ",
                          font: "Times New Roman",
                          size: 16,
                          color: "5B6B7F"
                        }),
                        new SimpleField("NUMPAGES")
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
    const doc = new Document({
      features: { updateFields: true },
      sections: [{
        properties: {
          page: {
            size: {
              width: 11906,
              height: 16838
            },
            margin: { top: 1440, right: 1080, bottom: 1440, left: 1080 }
          },
          titlePage: true
        },
        headers: {
          default: docHeader
        },
        footers: {
          default: docFooter
        },
        children
      }]
    });
    await fs7.writeFile(outputPath, await Packer.toBuffer(doc));
  }
};
function buildLegacyComprehensiveDocxSections(data, children, addImageIfExist) {
  const createHeading2 = createLegacyHeading;
  const createParagraph2 = createLegacyParagraph;
  const createStyledTable2 = createLegacyStyledTable;
  children.push(createHeading2("1. Project Details", HeadingLevel.HEADING_1));
  children.push(createStyledTable2(["Specification", "Detail"], [
    ["Project ID", data.project_id],
    ["Service Type", data.service_type || "Transcriptome Sequencing"],
    ["Sequencing Platform", data.platform || "Illumina Novaseq X Plus"],
    ["Read Length", data.read_length || "2 X 150 PE"],
    ["Data Throughput", data.data_throughput || "~06GB / Sample"],
    ["No. of Samples", String(data.sample_count)]
  ]));
  children.push(createHeading2("2. Sample Details", HeadingLevel.HEADING_1));
  const qData = data.qubit_data;
  let qHeaders = [];
  let qRows = [];
  if (qData?.headers && qData?.rows) {
    qHeaders = ["S.N.", ...qData.headers.map((header) => String(header))];
    qRows = qData.rows.map((row, index) => [String(index + 1), ...row.map((cell) => String(cell ?? ""))]);
  } else if (Array.isArray(qData) && qData.length > 0) {
    qHeaders = ["S.N.", "Sample ID", "Conc. (ng/\xB5L)", "Volume (\xB5L)", "Yield (ng)", "Remarks"];
    qRows = qData.map((row, index) => [String(index + 1), row.sample_id || "", row.conc || "N/A", row.vol || "N/A", row.yield || "N/A", row.remarks || ""]);
  }
  if (qHeaders.length && qRows.length) children.push(createStyledTable2(qHeaders, qRows));
  else children.push(createParagraph2("No Qubit data available.", { italic: true }));
  children.push(createHeading2("3. Reference Genome Summary", HeadingLevel.HEADING_1));
  children.push(createParagraph2(`Reference Organism: ${data.reference_organism || "N/A"}`));
  if (data.ref_stats) children.push(createStyledTable2(["Metric", "Value"], [
    ["Total Scaffolds/Contigs", String(data.ref_stats.total_scaffolds || "N/A")],
    ["Genome Length (bp)", String(data.ref_stats.genome_length || "N/A")],
    ["Mean Scaffold Size (bp)", String(data.ref_stats.mean_scaffold_size || "N/A")],
    ["Max Scaffold Size (bp)", String(data.ref_stats.max_scaffold_size || "N/A")],
    ["Total Genes Annotated", String(data.total_genes || "N/A")]
  ]));
  children.push(createHeading2("4. Sequencing Quality Control", HeadingLevel.HEADING_1));
  children.push(createParagraph2("Table showing Raw sequencing throughput and quality parameters:"));
  if (data.sequencing_stats?.length) children.push(createStyledTable2(["Sample", "Raw Reads", "Clean Reads", "Data (GB)", "Q30 (%)", "GC (%)"], data.sequencing_stats.map((row) => [
    String(row.sample ?? ""),
    String(row.raw_reads ?? ""),
    String(row.clean_reads ?? ""),
    String(row.data_gb ?? ""),
    String(row.q30 ?? ""),
    String(row.gc_content ?? "")
  ])));
  children.push(createHeading2("5. Mapping Statistics", HeadingLevel.HEADING_1));
  if (data.mapping_stats?.length) children.push(createStyledTable2(["Sample", "Total Reads", "Mapped Reads", "Percent Mapped", "Unique Mapped", "Percent Unique"], data.mapping_stats.map((row) => [
    String(row.sample_name ?? ""),
    String(row.total_reads ?? ""),
    String(row.mapped_reads ?? ""),
    String(row.percent_mapped ?? ""),
    String(row.unique_reads ?? ""),
    String(row.percent_unique ?? "")
  ])));
  children.push(createHeading2("6. Assembly Statistics", HeadingLevel.HEADING_1));
  if (data.assembly_stats?.length) children.push(createStyledTable2(["Sample", "Transcripts Count", "Total bp", "Mean Size (bp)", "Max Size (bp)"], data.assembly_stats.map((row) => [
    String(row.sample ?? ""),
    String(row.num_transcripts ?? ""),
    String(row.total_bp ?? ""),
    String(row.mean_size ?? ""),
    String(row.max_size ?? "")
  ])));
  children.push(createHeading2("7. Differential Expression Analysis (DGE)", HeadingLevel.HEADING_1));
  if (data.diff_expr_stats?.length) children.push(createStyledTable2(["Comparison Group", "Total Genes", "Significant Up", "Significant Down", "Total Significant"], data.diff_expr_stats.map((row) => [
    String(row.comparison ?? ""),
    String(row.total_genes ?? ""),
    String(row.sig_up ?? ""),
    String(row.sig_down ?? ""),
    String(row.total_sig ?? "")
  ])));
  if (data.pca_plots?.length) {
    children.push(createHeading2("Principal Component Analysis (PCA)", HeadingLevel.HEADING_2));
    data.pca_plots.forEach((plot) => {
      children.push(createParagraph2(plot.title, { bold: true }));
      addImageIfExist(plot.src, 400, 300);
    });
  }
  children.push(createHeading2("8. Functional Enrichment (Pathway & GO)", HeadingLevel.HEADING_1));
  children.push(createHeading2("Top Significant KEGG Pathways", HeadingLevel.HEADING_2));
  if (data.pathway_stats?.length) children.push(createStyledTable2(["Level 1 Category", "Pathway / Level 2", "Count"], data.pathway_stats.slice(0, 20).map((row) => [
    String(row.level1 ?? ""),
    String(row.level2 ?? ""),
    String(row.count ?? "0")
  ])));
  children.push(createHeading2("GO Distribution Summary", HeadingLevel.HEADING_2));
  if (data.go_distribution?.length) children.push(createStyledTable2(["Comparison", "Significant DGE", "Seq with GO", "BP Count", "CC Count", "MF Count"], data.go_distribution.map((row) => [
    String(row.combination ?? ""),
    String(row.sig_dge ?? "0"),
    String(row.sq_go ?? "0"),
    String(row.bp ?? "0"),
    String(row.cc ?? "0"),
    String(row.mf ?? "0")
  ])));
  children.push(createHeading2("9. Data Deliverables Directory Tree", HeadingLevel.HEADING_1));
  if (data.deliverables_tree) children.push(new Paragraph({
    children: [new TextRun({ text: data.deliverables_tree, font: "Courier New", size: 16 })],
    spacing: { before: 120, after: 120 }
  }));
}
function getImageBufferAndType(imageSrc) {
  if (!imageSrc) return null;
  if (imageSrc.startsWith("data:")) {
    const match = imageSrc.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
    if (match) {
      const ext = match[1];
      const base64Data = match[2];
      return {
        buffer: Buffer.from(base64Data, "base64"),
        extension: ext === "jpeg" ? "jpg" : ext
      };
    }
  } else {
    try {
      if (fs7.existsSync(imageSrc)) {
        const ext = path7.extname(imageSrc).toLowerCase().slice(1);
        return {
          buffer: fs7.readFileSync(imageSrc),
          extension: ext === "jpeg" ? "jpg" : ext
        };
      }
    } catch {
    }
  }
  return null;
}
function createLegacyHeading(text, level, headingNum) {
  const color = level === HeadingLevel.HEADING_1 ? "0F2547" : "2B6CB0";
  const size = level === HeadingLevel.HEADING_1 ? 32 : 24;
  const spacing = level === HeadingLevel.HEADING_1 ? { before: 360, after: 180, line: 360 } : { before: 240, after: 120, line: 360 };
  const prefix = headingNum ? `${headingNum} ` : "";
  return new Paragraph({
    heading: level,
    spacing,
    keepNext: true,
    border: level === HeadingLevel.HEADING_1 ? {
      bottom: { style: BorderStyle.SINGLE, size: 8, color: "0F2547", space: 6 }
    } : void 0,
    children: [new TextRun({
      text: prefix + text,
      bold: true,
      font: "Times New Roman",
      size,
      color
    })]
  });
}
function createLegacyParagraph(text, options = {}) {
  return new Paragraph({
    spacing: { line: 360, after: options.spacingAfter ?? 120 },
    children: [new TextRun({
      text,
      bold: options.bold,
      italics: options.italic,
      color: options.color || "1C2430",
      font: "Times New Roman",
      size: 24
    })]
  });
}
function createLegacyStyledTable(headers, rows) {
  const tableRows = [new TableRow({
    children: headers.map((header) => new TableCell({
      shading: { fill: "0F2547" },
      margins: { top: 140, bottom: 140, left: 180, right: 180 },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" },
        bottom: { style: BorderStyle.SINGLE, size: 8, color: "0F2547" },
        left: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" },
        right: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" }
      },
      children: [new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { line: 276, after: 60 },
        children: [new TextRun({ text: header, bold: true, color: "FFFFFF", font: "Times New Roman", size: 24 })]
      })]
    }))
  })];
  rows.forEach((row, rowIndex) => {
    tableRows.push(new TableRow({
      children: headers.map((_, cellIndex) => {
        const isFirstColumn = cellIndex === 0;
        return new TableCell({
          shading: { fill: rowIndex % 2 === 1 ? "FAFBFD" : "FFFFFF" },
          margins: { top: 120, bottom: 120, left: 180, right: 180 },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" },
            left: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" },
            right: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" }
          },
          children: [new Paragraph({
            spacing: { line: 276, after: 60 },
            children: [new TextRun({
              text: row[cellIndex] !== void 0 ? String(row[cellIndex]) : "",
              bold: isFirstColumn,
              font: "Times New Roman",
              size: 24,
              color: isFirstColumn ? "0F2547" : "1C2430"
            })]
          })]
        });
      })
    }));
  });
  return new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: tableRows });
}
function createEditorialHeading(text, level, headingNum) {
  const isPrimary = level === HeadingLevel.HEADING_1;
  const color = isPrimary ? "0F2547" : "2B6CB0";
  const size = isPrimary ? 24 : level === HeadingLevel.HEADING_2 ? 26 : 22;
  const spacing = isPrimary ? { before: 360, after: 180, line: 330 } : { before: 240, after: 120, line: 330 };
  const prefix = headingNum ? `${headingNum} ` : "";
  const headingText = prefix + text;
  return new Paragraph({
    heading: level,
    spacing,
    keepNext: true,
    border: isPrimary ? {
      bottom: {
        style: BorderStyle.SINGLE,
        size: 8,
        color: "0F2547",
        space: 6
      }
    } : void 0,
    children: [
      new TextRun({
        text: isPrimary ? headingText.toUpperCase() : headingText,
        bold: true,
        font: "Arial",
        size,
        color
      })
    ]
  });
}
function createCalloutBox(text, title) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      left: { style: BorderStyle.SINGLE, size: 24, color: "E06D1B" }
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: "FDF1E7" },
            margins: { top: 180, bottom: 180, left: 240, right: 240 },
            children: [
              ...title ? [new Paragraph({
                children: [new TextRun({ text: title, bold: true, color: "E06D1B", font: "Times New Roman", size: 20 })],
                spacing: { after: 120 }
              })] : [],
              new Paragraph({
                children: [new TextRun({ text, font: "Times New Roman", color: "1C2430", size: 20 })]
              })
            ]
          })
        ]
      })
    ]
  });
}
function createEditorialTable(headers, rows) {
  const tableRows = [];
  const noVerticalBorders = {
    left: { style: BorderStyle.NONE },
    right: { style: BorderStyle.NONE }
  };
  tableRows.push(
    new TableRow({
      children: headers.map((header) => new TableCell({
        shading: { fill: "FFFFFF" },
        margins: { top: 120, bottom: 120, left: 120, right: 120 },
        borders: {
          ...noVerticalBorders,
          top: { style: BorderStyle.SINGLE, size: 8, color: "0F2547" },
          bottom: { style: BorderStyle.SINGLE, size: 6, color: "0F2547" }
        },
        children: [
          new Paragraph({
            spacing: { line: 240, after: 30 },
            children: [new TextRun({ text: header.toUpperCase(), bold: true, color: "0F2547", font: "Arial", size: 16 })]
          })
        ]
      }))
    })
  );
  rows.forEach((row, rowIndex) => {
    const cells = [];
    for (let cellIndex = 0; cellIndex < headers.length; cellIndex++) {
      const cellText = row[cellIndex] !== void 0 ? String(row[cellIndex]) : "";
      const isFirstCol = cellIndex === 0;
      const isLastRow = rowIndex === rows.length - 1;
      cells.push(
        new TableCell({
          shading: { fill: "FFFFFF" },
          margins: { top: 100, bottom: 100, left: 120, right: 120 },
          borders: {
            ...noVerticalBorders,
            bottom: { style: BorderStyle.SINGLE, size: isLastRow ? 8 : 2, color: isLastRow ? "0F2547" : "E9EEF4" }
          },
          children: [
            new Paragraph({
              spacing: { line: 240, after: 30 },
              children: [new TextRun({
                text: cellText,
                bold: isFirstCol,
                font: "Arial",
                size: 18,
                color: isFirstCol ? "0F2547" : "1C2430"
              })]
            })
          ]
        })
      );
    }
    tableRows.push(new TableRow({ children: cells }));
  });
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 8, color: "0F2547" },
      bottom: { style: BorderStyle.SINGLE, size: 8, color: "0F2547" },
      ...noVerticalBorders
    },
    rows: tableRows
  });
}
function createEditorialParagraph(text, options = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: {
      line: 300,
      after: options.spacingAfter ?? 120
    },
    children: [
      new TextRun({
        text,
        bold: options.bold,
        italics: options.italic,
        color: options.color || "1C2430",
        font: "Times New Roman",
        size: 22
      })
    ]
  });
}
function createHeading(text, level, headingNum) {
  return createLegacyHeading(text, level, headingNum);
}
function createParagraph(text, options = {}) {
  return createLegacyParagraph(text, options);
}
function createStyledTable(headers, rows) {
  return createLegacyStyledTable(headers, rows);
}
function createFigureCaption(text) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { before: 60, after: 180 },
    children: [
      new TextRun({
        text,
        italics: true,
        font: "Arial",
        size: 18,
        color: "586A7F"
      })
    ]
  });
}
function createCodeBlock(text) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE }
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: "0F1620" },
            margins: { top: 180, bottom: 180, left: 240, right: 240 },
            borders: {
              top: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE },
              left: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE }
            },
            children: [
              new Paragraph({
                children: [new TextRun({ text, font: "Courier New", size: 18, color: "D7E0EA" })]
              })
            ]
          })
        ]
      })
    ]
  });
}
function createComprehensiveToc() {
  return [
    new Paragraph({
      spacing: { after: 180 },
      children: [new TextRun({ text: "Table of Contents", bold: true, font: "Times New Roman", size: 32, color: "0F2547" })]
    }),
    new TableOfContents("Table of Contents", {
      hyperlink: true,
      headingStyleRange: "1-3",
      hideTabAndPageNumbersInWebView: false
    })
  ];
}
function createEditorialCoverPage(data) {
  const elements = [];
  const logoInfo = getImageBufferAndType(data.logo_path);
  const border = {
    top: { style: BorderStyle.NONE },
    bottom: { style: BorderStyle.NONE },
    left: { style: BorderStyle.NONE },
    right: { style: BorderStyle.NONE }
  };
  if (logoInfo) {
    elements.push(new Paragraph({
      alignment: AlignmentType.LEFT,
      children: [new ImageRun({ data: logoInfo.buffer, transformation: { width: 220, height: 62 } })],
      spacing: { after: 220 }
    }));
  }
  elements.push(new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: { ...border, bottom: { style: BorderStyle.SINGLE, size: 4, color: "D8E0EA" } },
    rows: [new TableRow({ children: [new TableCell({ borders: border, children: [new Paragraph({})] })] })]
  }));
  elements.push(new Paragraph({ spacing: { after: 220 } }));
  elements.push(new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { after: 80 },
    children: [new TextRun({ text: "FINAL REPORT", bold: true, font: "Times New Roman", size: 42, color: "0F2547" })]
  }));
  elements.push(new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { after: 80 },
    children: [new TextRun({ text: data.service_type || "Whole Transcriptome Sequencing & Analysis", font: "Times New Roman", size: 27, color: "1C2430" })]
  }));
  elements.push(new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { after: 220 },
    children: [new TextRun({ text: `On ${data.platform || "Illumina Novaseq X Plus"} Platform`, font: "Arial", size: 18, color: "586A7F" })]
  }));
  elements.push(new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { after: 780 },
    children: [new TextRun({ text: `Project ID: ${data.project_id}`, bold: true, font: "Arial", size: 20, color: "B84A00" })]
  }));
  elements.push(new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: { ...border, top: { style: BorderStyle.SINGLE, size: 4, color: "D8E0EA" } },
    rows: [new TableRow({ children: [new TableCell({ borders: border, children: [new Paragraph({ spacing: { before: 120 } })] })] })]
  }));
  elements.push(new Paragraph({ spacing: { before: 100, after: 80 }, children: [new TextRun({ text: "SUBMITTED TO:", bold: true, font: "Arial", size: 16, color: "586A7F" })] }));
  elements.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: data.submitted_to || data.client_name || "", bold: true, font: "Arial", size: 24, color: "B84A00" })] }));
  elements.push(new Paragraph({ spacing: { after: 500 }, children: [new TextRun({ text: data.client_org || "", bold: true, font: "Arial", size: 18, color: "B84A00" })] }));
  elements.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "SUBMITTED BY:", bold: true, font: "Arial", size: 16, color: "0F2547" })] }));
  elements.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: "Unigenome", bold: true, font: "Arial", size: 18, color: "0F2547" })] }));
  [
    "A life sciences division of Unipath Specialty Laboratory Ltd.",
    "3rd Floor, PASL House | Beside Sahjanand College | Panjara pol, Ambawadi,",
    "Ahmedabad \u2013 380015 | Gujarat, India",
    "Tel :- +91-79-66197701",
    "genomics@unipath.in | www.unigenome.in"
  ].forEach((line) => elements.push(new Paragraph({ spacing: { after: 15 }, children: [new TextRun({ text: line, font: "Arial", size: 16, color: "586A7F" })] })));
  elements.push(new Paragraph({ spacing: { before: 360, after: 0 } }));
  elements.push(new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: { ...border, top: { style: BorderStyle.SINGLE, size: 10, color: "E06D1B" } },
    rows: [new TableRow({ children: [new TableCell({ borders: border, children: [new Paragraph({})] })] })]
  }));
  elements.push(new Paragraph({
    spacing: { before: 60 },
    children: [new TextRun({ text: `UNIGENOME | CONFIDENTIAL | ${data.project_id} | ${data.report_date}`, font: "Arial", size: 14, color: "586A7F" })]
  }));
  return elements;
}
function createCoverPage(data, templateName) {
  if (templateName === "report-comprehensive-refactored") {
    return createEditorialCoverPage(data);
  }
  const elements = [];
  const logoInfo = getImageBufferAndType(data.logo_path);
  const unipathInfo = getImageBufferAndType(data.unipath_logo_path || "");
  const projectDate = data.report_date || (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const headerCells = [
    // Left: Unigenome logo
    new TableCell({
      width: { size: 30, type: WidthType.PERCENTAGE },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      children: logoInfo ? [
        new Paragraph({
          alignment: AlignmentType.LEFT,
          children: [new ImageRun({ data: logoInfo.buffer, transformation: { width: 140, height: 40 } })]
        })
      ] : [new Paragraph({})]
    }),
    // Center: Project ID + Date
    new TableCell({
      width: { size: 40, type: WidthType.PERCENTAGE },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: `Project ID: ${data.project_id || ""}`,
              bold: true,
              font: "Times New Roman",
              size: 20,
              color: "000000"
            })
          ]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: projectDate,
              bold: true,
              font: "Times New Roman",
              size: 20,
              color: "000000"
            })
          ]
        })
      ]
    }),
    // Right: Unipath logo
    new TableCell({
      width: { size: 30, type: WidthType.PERCENTAGE },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      children: unipathInfo ? [
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new ImageRun({ data: unipathInfo.buffer, transformation: { width: 130, height: 40 } })]
        })
      ] : [new Paragraph({})]
    })
  ];
  elements.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }, insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE } },
      rows: [new TableRow({ children: headerCells })]
    })
  );
  elements.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }, insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE } },
      rows: [new TableRow({ children: [new TableCell({ borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } }, children: [new Paragraph({ spacing: { after: 80 } })] })] })]
    })
  );
  elements.push(new Paragraph({ spacing: { after: 2400 } }));
  const reportTypeLabel = templateName === "report_interim" ? "Interim Report of" : "Final Report of";
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: reportTypeLabel,
          bold: true,
          font: "Times New Roman",
          size: 40,
          // 20pt
          color: "000000"
        })
      ]
    })
  );
  const serviceText = data.service_type || "Whole Transcriptome Sequencing & Analysis";
  let serviceLines = [serviceText];
  if (serviceText.includes(" & ")) {
    serviceLines = serviceText.split(" & ");
    serviceLines[1] = "& " + serviceLines[1];
  } else if (serviceText.includes(" and ")) {
    serviceLines = serviceText.split(" and ");
    serviceLines[1] = "& " + serviceLines[1];
  }
  serviceLines.forEach((line, idx) => {
    elements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: idx === serviceLines.length - 1 ? 120 : 60 },
        children: [
          new TextRun({
            text: line,
            bold: true,
            font: "Times New Roman",
            size: 52,
            // 26pt
            color: "000000"
          })
        ]
      })
    );
  });
  const platformText = data.platform || "Illumina Novaseq X Plus";
  const platformLine = platformText.toLowerCase().includes("platform") ? platformText : `On ${platformText} Platform`;
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 1600 },
      children: [
        new TextRun({
          text: platformLine,
          bold: true,
          font: "Times New Roman",
          size: 40,
          // 20pt
          color: "000000"
        })
      ]
    })
  );
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: "Submitted to:",
          bold: true,
          font: "Times New Roman",
          size: 28,
          // 14pt
          color: "E06D1B"
        })
      ]
    })
  );
  const submittedToName = data.submitted_to || data.client_name || "Dr. Amit Gupta";
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: submittedToName,
          bold: true,
          font: "Times New Roman",
          size: 32,
          // 16pt
          color: "E06D1B"
        })
      ]
    })
  );
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: data.client_org || "Symbiont Life Sciences",
          bold: true,
          font: "Times New Roman",
          size: 28,
          // 14pt
          color: "E06D1B"
        })
      ]
    })
  );
  const showCountry = !data.client_org || data.client_org === "Symbiont Life Sciences";
  if (showCountry) {
    elements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 1600 },
        children: [
          new TextRun({
            text: "India",
            bold: true,
            font: "Times New Roman",
            size: 28,
            // 14pt
            color: "E06D1B"
          })
        ]
      })
    );
  } else {
    elements.push(new Paragraph({ spacing: { after: 1600 } }));
  }
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: "Submitted by:",
          font: "Times New Roman",
          size: 24,
          // 12pt
          color: "1F4E78"
        })
      ]
    })
  );
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: "Unigenome",
          bold: true,
          font: "Times New Roman",
          size: 28,
          // 14pt
          color: "1F4E78"
        })
      ]
    })
  );
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: "A life sciences division of Unipath Specialty Laboratory Ltd.",
          font: "Times New Roman",
          size: 22,
          // 11pt
          color: "1F4E78"
        })
      ]
    })
  );
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 20 },
      children: [
        new TextRun({
          text: "3rd Floor, PASL House | Beside Sahjanand College | Panjara pol, Ambawadi,",
          font: "Times New Roman",
          size: 20,
          color: "1F4E78"
        })
      ]
    })
  );
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 20 },
      children: [
        new TextRun({
          text: "Ahmedabad \u2013 380015 | Gujarat, India Tel :- +91-79-66197701",
          font: "Times New Roman",
          size: 20,
          color: "1F4E78"
        })
      ]
    })
  );
  elements.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 2200 },
      children: [
        new TextRun({
          text: "genomics@unipath.in | www.unigenome.in",
          font: "Times New Roman",
          size: 20,
          // 10pt
          color: "1F4E78"
        })
      ]
    })
  );
  elements.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.NONE },
        bottom: { style: BorderStyle.SINGLE, size: 6, color: "D3D3D3" },
        left: { style: BorderStyle.NONE },
        right: { style: BorderStyle.NONE },
        insideHorizontal: { style: BorderStyle.NONE },
        insideVertical: { style: BorderStyle.NONE }
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              children: [],
              borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.SINGLE, size: 6, color: "D3D3D3" },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE }
              }
            })
          ]
        })
      ]
    })
  );
  elements.push(new Paragraph({ spacing: { before: 120 } }));
  elements.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.NONE },
        bottom: { style: BorderStyle.NONE },
        left: { style: BorderStyle.NONE },
        right: { style: BorderStyle.NONE },
        insideHorizontal: { style: BorderStyle.NONE },
        insideVertical: { style: BorderStyle.NONE }
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 90, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.NONE },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE }
              },
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  children: [
                    new TextRun({
                      text: "Unigenome | Confidential Restricted use only",
                      font: "Times New Roman",
                      size: 18,
                      color: "7F8C8D"
                    })
                  ]
                })
              ]
            }),
            new TableCell({
              width: { size: 10, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.NONE },
                left: { style: BorderStyle.NONE },
                right: { style: BorderStyle.NONE }
              },
              children: [
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  children: [
                    new TextRun({
                      text: "1",
                      font: "Times New Roman",
                      size: 18,
                      color: "7F8C8D",
                      bold: true
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  );
  return elements;
}

// src/api.ts
function getIstTimestamp() {
  const date = /* @__PURE__ */ new Date();
  const istOffset = 5.5 * 60 * 60 * 1e3;
  const istTime = new Date(date.getTime() + istOffset);
  return istTime.toISOString().replace("Z", "+05:30");
}
async function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => resolve(body));
    req.on("error", (err) => reject(err));
  });
}
function getMimeType(filePath) {
  const ext = path8.extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".gif") return "image/gif";
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".docx") return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  if (ext === ".html" || ext === ".htm") return "text/html";
  return "application/octet-stream";
}
async function scanProjectDirectory(projectPath) {
  const metadataPathResolved = await resolvePathCaseInsensitive(projectPath, "metadata.json");
  const wetLabPathResolved = await resolvePathCaseInsensitive(projectPath, "wet_lab_data.json");
  const metadataPath = metadataPathResolved || path8.join(projectPath, "metadata.json");
  const wetLabPath = wetLabPathResolved || path8.join(projectPath, "wet_lab_data.json");
  let metadata = {};
  let wetLabData = {};
  if (await fs8.pathExists(metadataPath)) {
    try {
      metadata = await fs8.readJson(metadataPath);
    } catch {
    }
  }
  if (await fs8.pathExists(wetLabPath)) {
    try {
      wetLabData = await fs8.readJson(wetLabPath);
    } catch {
    }
  }
  function embedAsBase64(filePath, projPath) {
    if (!filePath) return "";
    if (filePath.startsWith("data:") || filePath.startsWith("blob:") || filePath.startsWith("http")) {
      return filePath;
    }
    const resolved = path8.isAbsolute(filePath) ? filePath : path8.join(projPath, filePath);
    try {
      if (fs8.existsSync(resolved)) {
        const ext = path8.extname(resolved).toLowerCase().substring(1) || "png";
        const base64 = fs8.readFileSync(resolved).toString("base64");
        return `data:image/${ext};base64,${base64}`;
      }
    } catch {
    }
    return path8.isAbsolute(filePath) ? path8.relative(projPath, filePath).replace(/\\/g, "/") : filePath.replace(/\\/g, "/");
  }
  if (wetLabData.gel_image_src) {
    wetLabData.gel_image_src = embedAsBase64(wetLabData.gel_image_src, projectPath);
  }
  if (Array.isArray(wetLabData.tapestation_images)) {
    wetLabData.tapestation_images = wetLabData.tapestation_images.map((img) => ({
      ...img,
      src: embedAsBase64(img.src, projectPath)
    }));
  }
  const notesDocxPath = getWetLabNotesDocx(projectPath);
  const parsedNotes = await parseWetLabNotes(notesDocxPath);
  if (!wetLabData.conclusions || wetLabData.conclusions.length === 0) {
    wetLabData.conclusions = wetLabData.inferences || wetLabData.wet_lab_inferences || wetLabData.conclusion || parsedNotes.conclusions;
  }
  if (!wetLabData.rna_isolation_qc) wetLabData.rna_isolation_qc = parsedNotes.rna_isolation_qc;
  if (!wetLabData.library_preparation) wetLabData.library_preparation = parsedNotes.library_preparation;
  if (!wetLabData.cluster_generation) wetLabData.cluster_generation = parsedNotes.cluster_generation;
  const excelFiles = [];
  const imageFiles = [];
  async function scanDir(dir, depth = 0) {
    if (depth > 2) return;
    try {
      const entries = await fs8.readdir(dir);
      for (const entry of entries) {
        if (entry.startsWith(".") || entry === "node_modules" || entry === ".venv") continue;
        const fullPath = path8.join(dir, entry);
        const stat = await fs8.stat(fullPath);
        if (stat.isDirectory()) {
          await scanDir(fullPath, depth + 1);
        } else if (stat.isFile()) {
          if (/\.(xlsx|xls|csv)$/i.test(entry)) {
            excelFiles.push(fullPath);
          } else if (/\.(png|jpg|jpeg)$/i.test(entry)) {
            const relPath = path8.relative(projectPath, fullPath).replace(/\\/g, "/");
            imageFiles.push(relPath);
          }
        }
      }
    } catch {
    }
  }
  await scanDir(projectPath);
  const isQubitFile = (f) => {
    const base = path8.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, "");
    return base === "qubit" || base.startsWith("qubit") || base.includes("qubit") || base.includes("quant");
  };
  const isLaneFile = (f) => {
    const base = path8.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, "");
    return base === "lane" || base.startsWith("lane") || base.includes("lane");
  };
  const qubitExact = excelFiles.filter((f) => {
    const base = path8.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, "");
    return base === "qubit";
  });
  const qubitFiles = qubitExact.length > 0 ? qubitExact : excelFiles.filter(isQubitFile);
  const laneExact = excelFiles.filter((f) => {
    const base = path8.basename(f).toLowerCase().replace(/\.(xlsx|xls|csv)$/, "");
    return base === "lane";
  });
  const laneMapFiles = laneExact.length > 0 ? laneExact : excelFiles.filter(isLaneFile);
  const sortedImages = [...imageFiles].sort((a, b) => path8.basename(a).localeCompare(path8.basename(b)));
  const gelImages = sortedImages.length > 0 ? [sortedImages[0]] : [];
  const tapestationImages = sortedImages.length > 1 ? sortedImages.slice(1) : [];
  const orderedImageFiles = sortedImages;
  const assetsDir = path8.join(PACKAGE_ROOT, "assets");
  const logoPath = path8.join(assetsDir, "logo.png");
  const unipathLogoPath = path8.join(assetsDir, "unipath.png");
  return {
    metadata,
    wetLabData,
    excelFiles,
    imageFiles: orderedImageFiles,
    // gel-first, A-Z sorted within each category
    qubitFiles,
    laneMapFiles,
    gelImages,
    tapestationImages,
    logoPath: await fs8.pathExists(logoPath) ? logoPath : "",
    unipathLogoPath: await fs8.pathExists(unipathLogoPath) ? unipathLogoPath : ""
  };
}
async function handleApi(req, res, next) {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;
  try {
    if (pathname === "/api/file") {
      const filePath = url.searchParams.get("path");
      const projectPathQuery = url.searchParams.get("projectPath");
      if (!filePath) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Missing path parameter" }));
        return;
      }
      let decodedPath = decodeURIComponent(filePath);
      if (!path8.isAbsolute(decodedPath) && projectPathQuery) {
        decodedPath = path8.resolve(decodeURIComponent(projectPathQuery), decodedPath);
      }
      if (!await fs8.pathExists(decodedPath)) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "File not found" }));
        return;
      }
      res.writeHead(200, { "Content-Type": getMimeType(decodedPath) });
      fs8.createReadStream(decodedPath).pipe(res);
      return;
    }
    if (pathname === "/api/list-dirs") {
      res.writeHead(200, { "Content-Type": "application/json" });
      const parentPath = url.searchParams.get("path") || process.cwd();
      try {
        const entries = await fs8.readdir(parentPath, { withFileTypes: true });
        const dirs = entries.filter((e) => e.isDirectory() && !e.name.startsWith(".")).map((e) => e.name).sort();
        let parent = path8.dirname(parentPath);
        if (parent === parentPath) {
          parent = "";
        }
        res.end(JSON.stringify({
          success: true,
          currentPath: parentPath,
          parentPath: parent,
          dirs
        }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (pathname === "/api/download-report") {
      const filePath = url.searchParams.get("path");
      if (!filePath) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Missing path parameter" }));
        return;
      }
      const decodedPath = decodeURIComponent(filePath);
      const allowedBase = path8.join(PACKAGE_ROOT, "scratch", "uploaded_project");
      const archiveBase = path8.join(PACKAGE_ROOT, "storage", "interim_reports");
      const isReportFormat = /\.(pdf|docx|html)$/i.test(decodedPath);
      if (!decodedPath.startsWith(allowedBase) && !decodedPath.startsWith(archiveBase) && !isReportFormat) {
        res.writeHead(403, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Access denied" }));
        return;
      }
      if (!await fs8.pathExists(decodedPath)) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "File not found" }));
        return;
      }
      const mimeType = getMimeType(decodedPath);
      const fileName = path8.basename(decodedPath);
      console.log(`[${getIstTimestamp()}] [IP: ${ip}] \u{1F4E5} Report Downloaded: ${fileName} (${mimeType})`);
      res.writeHead(200, {
        "Content-Type": mimeType,
        "Content-Disposition": `attachment; filename="${fileName}"`
      });
      fs8.createReadStream(decodedPath).pipe(res);
      return;
    }
    if (pathname === "/api/archive/interim") {
      const storageDir = path8.join(PACKAGE_ROOT, "storage", "interim_reports");
      try {
        if (!await fs8.pathExists(storageDir)) {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ success: true, archive: [] }));
          return;
        }
        const archive = [];
        const services = await fs8.readdir(storageDir, { withFileTypes: true });
        for (const svc of services) {
          if (!svc.isDirectory()) continue;
          const serviceName = svc.name;
          const ngsDirs = await fs8.readdir(path8.join(storageDir, serviceName), { withFileTypes: true });
          for (const ngs of ngsDirs) {
            if (!ngs.isDirectory()) continue;
            const ngsId = ngs.name;
            const files = await fs8.readdir(path8.join(storageDir, serviceName, ngsId));
            archive.push({
              service: serviceName,
              ngsId,
              files: files.map((f) => ({
                name: f,
                path: path8.join(storageDir, serviceName, ngsId, f).replace(/\\/g, "/"),
                downloadUrl: `/api/download-report?path=${encodeURIComponent(path8.join(storageDir, serviceName, ngsId, f))}`
              }))
            });
          }
        }
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true, archive }));
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (req.method !== "POST") {
      next();
      return;
    }
    const bodyStr = await readBody(req);
    let body = {};
    if (bodyStr) {
      try {
        body = JSON.parse(bodyStr);
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid JSON body" }));
        return;
      }
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    if (pathname === "/api/select-folder") {
      try {
        const command = `powershell -NoProfile -STA -Command "Add-Type -AssemblyName System.Windows.Forms; $f = New-Object System.Windows.Forms.FolderBrowserDialog; if($f.ShowDialog() -eq 'OK'){$f.SelectedPath}"`;
        const selectedPath = execSync(command).toString().trim();
        res.end(JSON.stringify({ success: true, path: selectedPath }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: "Failed to open folder picker" }));
      }
      return;
    }
    if (pathname === "/api/scan-project") {
      const projectPath = body.projectPath;
      if (!projectPath || !await fs8.pathExists(projectPath)) {
        res.end(JSON.stringify({ success: false, error: "Invalid or missing project path" }));
        return;
      }
      try {
        const result = await scanProjectDirectory(projectPath);
        res.end(JSON.stringify({ success: true, ...result }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (pathname === "/api/upload-project") {
      try {
        const { files } = body;
        if (!files || !Array.isArray(files)) {
          res.end(JSON.stringify({ success: false, error: "Invalid files payload" }));
          return;
        }
        const tempDir = path8.join(PACKAGE_ROOT, "scratch", "uploaded_project");
        await fs8.emptyDir(tempDir);
        for (const file of files) {
          const fileFullPath = path8.join(tempDir, file.path);
          await fs8.ensureDir(path8.dirname(fileFullPath));
          await fs8.writeFile(fileFullPath, Buffer.from(file.content, "base64"));
        }
        const scanResult = await scanProjectDirectory(tempDir);
        res.end(JSON.stringify({ success: true, projectPath: tempDir, scanResult }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (pathname === "/api/parse-qubit") {
      const filePath = body.filePath;
      if (!filePath || !await fs8.pathExists(filePath)) {
        res.end(JSON.stringify({ success: false, error: "File not found" }));
        return;
      }
      try {
        const buf = await fs8.readFile(filePath);
        const workbook = XLSX2.read(buf, { type: "buffer" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rawRows = XLSX2.utils.sheet_to_json(sheet);
        const qubitData = rawRows.map((row) => {
          const sample = pickColumn(row, ["Sample", "Sample ID", "Sample Name", "sample", "SampleID"]) ?? "";
          const conc = pickColumn(row, ["Concentration", "Qubit", "ng/ul", "ng/uL", "Value", "conc"]) ?? "N/A";
          const vol = pickColumn(row, ["Volume", "vol", "Vol"]) ?? "N/A";
          const yieldVal = pickColumn(row, ["Yield", "yield"]) ?? "N/A";
          const remarks = pickColumn(row, ["Remarks", "remarks", "Note"]) ?? "";
          return {
            sample_id: String(sample),
            conc: String(conc),
            vol: String(vol),
            yield: String(yieldVal),
            remarks: String(remarks)
          };
        }).filter((r) => r.sample_id);
        res.end(JSON.stringify({ success: true, qubitData }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (pathname === "/api/parse-lane-map") {
      const filePath = body.filePath;
      if (!filePath || !await fs8.pathExists(filePath)) {
        res.end(JSON.stringify({ success: false, error: "File not found" }));
        return;
      }
      try {
        const buf = await fs8.readFile(filePath);
        const workbook = XLSX2.read(buf, { type: "buffer" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rawRows = XLSX2.utils.sheet_to_json(sheet);
        const lanes = [];
        for (const row of rawRows) {
          const keys = Object.keys(row);
          const laneKeys = keys.filter((k) => k.toLowerCase().includes("lane")).sort();
          const sampleKeys = keys.filter((k) => k.toLowerCase().includes("sample") || k.toLowerCase().includes("name")).sort();
          const pairsCount = Math.min(laneKeys.length, sampleKeys.length);
          for (let i = 0; i < pairsCount; i++) {
            const laneVal = row[laneKeys[i]];
            const sampleVal = row[sampleKeys[i]];
            if (laneVal !== void 0 && laneVal !== null && laneVal !== "") {
              lanes.push({
                lane: String(laneVal).trim(),
                sample: sampleVal ? String(sampleVal).trim() : ""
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
        res.end(JSON.stringify({ success: true, lanes }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (pathname === "/api/generate-report") {
      const { projectPath, wetLabData, reportType, formats, template: reqTemplate } = body;
      const defaultTemplate = reportType === "interim" ? "report_interim" : "report-comprehensive-refactored";
      console.log(`[${getIstTimestamp()}] [IP: ${ip}] \u{1F4DD} Report Generation request:
  - Project ID: ${wetLabData?.project_id || "N/A"}
  - Client Name: ${wetLabData?.client_name || "N/A"}
  - Report Type: ${reportType || "N/A"}
  - Template: ${reqTemplate || defaultTemplate}
  - Formats: ${JSON.stringify(formats || ["html", "pdf", "docx"])}
  - Target Path: ${projectPath}`);
      if (!projectPath || !await fs8.pathExists(projectPath)) {
        res.end(JSON.stringify({ success: false, error: "Invalid project path" }));
        return;
      }
      try {
        const wetLabPath = path8.join(projectPath, "wet_lab_data.json");
        await fs8.writeJson(wetLabPath, wetLabData, { spaces: 2 });
        const templateDir = reportType === "interim" ? getInterimTemplateDir() : getTemplateDir();
        const generator = new ReportGenerator({
          templateDir,
          headless: true
        });
        const template = reqTemplate || (reportType === "interim" ? "report_interim" : "report-comprehensive-refactored");
        const outputName = reportType === "interim" ? `${wetLabData.project_id || "NGS"}_interim_report` : `${wetLabData.project_id || "NGS"}_report`;
        const result = await generator.generate({
          inputDir: projectPath,
          outputName,
          formats: formats || ["html", "pdf", "docx"],
          template,
          embedImages: true
        });
        await generator.close();
        if (reportType === "interim") {
          const serviceType = (wetLabData.service_type || "Unknown_Service").replace(/[^a-zA-Z0-9_-]/g, "_");
          const ngsId = (wetLabData.project_id || "Unknown_NGS_ID").replace(/[^a-zA-Z0-9_-]/g, "_");
          const storageDir = path8.join(PACKAGE_ROOT, "storage", "interim_reports", serviceType, ngsId);
          await fs8.ensureDir(storageDir);
          for (const f of result.files) {
            const dest = path8.join(storageDir, path8.basename(f.path));
            await fs8.copy(f.path, dest, { overwrite: true });
          }
        }
        const uploadedBase = path8.join(PACKAGE_ROOT, "scratch", "uploaded_project");
        const isWebUpload = projectPath.startsWith(uploadedBase);
        const filesWithDownload = result.files.map((f) => ({
          ...f,
          downloadUrl: `/api/download-report?path=${encodeURIComponent(f.path)}`
        }));
        res.end(JSON.stringify({ success: true, files: filesWithDownload, isWebUpload }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (pathname === "/api/archive/interim") {
      try {
        const storageDir = path8.join(PACKAGE_ROOT, "storage", "interim_reports");
        if (!await fs8.pathExists(storageDir)) {
          res.end(JSON.stringify({ success: true, archive: [] }));
          return;
        }
        const services = await fs8.readdir(storageDir);
        const archive = [];
        for (const service of services) {
          const servicePath = path8.join(storageDir, service);
          const stat = await fs8.stat(servicePath);
          if (stat.isDirectory()) {
            const ngsIds = await fs8.readdir(servicePath);
            for (const ngsId of ngsIds) {
              const ngsIdPath = path8.join(servicePath, ngsId);
              const ngsStat = await fs8.stat(ngsIdPath);
              if (ngsStat.isDirectory()) {
                const files = await fs8.readdir(ngsIdPath);
                const fileList = [];
                for (const file of files) {
                  const filePath = path8.join(ngsIdPath, file);
                  const fStat = await fs8.stat(filePath);
                  let sizeStr = "";
                  if (fStat.size > 1024 * 1024) {
                    sizeStr = (fStat.size / (1024 * 1024)).toFixed(1) + " MB";
                  } else {
                    sizeStr = Math.round(fStat.size / 1024) + " KB";
                  }
                  const d = fStat.mtime;
                  const pad = (n) => n.toString().padStart(2, "0");
                  const dateStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
                  fileList.push({
                    name: file,
                    path: filePath,
                    size: sizeStr,
                    date: dateStr,
                    downloadUrl: `/api/download-report?path=${encodeURIComponent(filePath)}`
                  });
                }
                archive.push({
                  service,
                  ngsId,
                  files: fileList
                });
              }
            }
          }
        }
        res.end(JSON.stringify({ success: true, archive }));
      } catch (err) {
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }
    if (pathname === "/api/download-report") {
      const filePath = url.searchParams.get("path");
      if (!filePath || !await fs8.pathExists(filePath)) {
        res.writeHead(404);
        res.end("File not found");
        return;
      }
      try {
        const ext = path8.extname(filePath).toLowerCase();
        const contentTypes = {
          ".pdf": "application/pdf",
          ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          ".html": "text/html",
          ".json": "application/json"
        };
        const contentType = contentTypes[ext] || "application/octet-stream";
        const fileBuffer = await fs8.readFile(filePath);
        res.writeHead(200, {
          "Content-Type": contentType,
          "Content-Disposition": `attachment; filename="${path8.basename(filePath)}"`
        });
        res.end(fileBuffer);
      } catch (err) {
        res.writeHead(500);
        res.end("Error reading file");
      }
      return;
    }
    res.writeHead(404, { "Content-Type": "application/json" });
  } catch (err) {
    console.error("API Error:", err);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err.message }));
  }
}

// interim_app/vite.config.ts
var __vite_injected_original_dirname = "C:\\Users\\pooja\\Documents\\nodreport\\interim_app";
var vite_config_default = defineConfig({
  root: path9.resolve(__vite_injected_original_dirname),
  plugins: [
    react(),
    {
      name: "api-server",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.startsWith("/api/")) {
            handleApi(req, res, next);
          } else {
            next();
          }
        });
      }
    }
  ],
  server: {
    port: 5174,
    // separate port so both apps can run simultaneously
    host: "0.0.0.0",
    allowedHosts: true
  },
  resolve: {
    alias: {
      "@": path9.resolve(__vite_injected_original_dirname, ".")
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiaW50ZXJpbV9hcHAvdml0ZS5jb25maWcudHMiLCAic3JjL2FwaS50cyIsICJzcmMvcmVwb3J0R2VuZXJhdG9yLnRzIiwgInNyYy9kYXRhUGFyc2VyLnRzIiwgInNyYy9jb25maWcudHMiLCAic3JjL3BhdGhzLnRzIiwgInNyYy9jb2x1bW5VdGlscy50cyIsICJzcmMvZ3RmUGFyc2VyLnRzIiwgInNyYy9mYXN0YVN0YXRzLnRzIiwgInNyYy9zdGF0c0Rpc2NvdmVyeS50cyIsICJzcmMvZW1iZWRBc3NldHMudHMiLCAic3JjL3JlcG9ydE1vZGVsLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxpbnRlcmltX2FwcFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxpbnRlcmltX2FwcFxcXFx2aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvcG9vamEvRG9jdW1lbnRzL25vZHJlcG9ydC9pbnRlcmltX2FwcC92aXRlLmNvbmZpZy50c1wiOy8vLyA8cmVmZXJlbmNlIHR5cGVzPVwidml0ZXN0XCIgLz5cbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGVzdC9jb25maWcnO1xuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0JztcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xuaW1wb3J0IHsgaGFuZGxlQXBpIH0gZnJvbSAnLi4vc3JjL2FwaSc7XG5cbi8qKlxuICogVml0ZSBjb25maWcgZm9yIHRoZSBXZXQgTGFiIEludGVyaW0gUmVwb3J0IEJ1aWxkZXIgYXBwLlxuICogUnVuIHdpdGg6IG5wbSBydW4gZGV2OmludGVyaW1cbiAqIEFsbCBpbnRlcmltLXNwZWNpZmljIHNvdXJjZSBmaWxlcyBsaXZlIGluIHRoaXMgZm9sZGVyIChpbnRlcmltX2FwcC8pLlxuICovXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICByb290OiBwYXRoLnJlc29sdmUoX19kaXJuYW1lKSxcbiAgcGx1Z2luczogW1xuICAgIHJlYWN0KCksXG4gICAge1xuICAgICAgbmFtZTogJ2FwaS1zZXJ2ZXInLFxuICAgICAgY29uZmlndXJlU2VydmVyKHNlcnZlcikge1xuICAgICAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKChyZXE6IGFueSwgcmVzOiBhbnksIG5leHQ6IGFueSkgPT4ge1xuICAgICAgICAgIGlmIChyZXEudXJsPy5zdGFydHNXaXRoKCcvYXBpLycpKSB7XG4gICAgICAgICAgICBoYW5kbGVBcGkocmVxLCByZXMsIG5leHQpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBuZXh0KCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIF0sXG4gIHNlcnZlcjoge1xuICAgIHBvcnQ6IDUxNzQsICAgLy8gc2VwYXJhdGUgcG9ydCBzbyBib3RoIGFwcHMgY2FuIHJ1biBzaW11bHRhbmVvdXNseVxuICAgIGhvc3Q6ICcwLjAuMC4wJyxcbiAgICBhbGxvd2VkSG9zdHM6IHRydWUsXG4gIH0sXG4gIHJlc29sdmU6IHtcbiAgICBhbGlhczoge1xuICAgICAgJ0AnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLicpLFxuICAgIH0sXG4gIH0sXG59KTtcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxzcmNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXFxcXGFwaS50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvcG9vamEvRG9jdW1lbnRzL25vZHJlcG9ydC9zcmMvYXBpLnRzXCI7aW1wb3J0IGZzIGZyb20gJ2ZzLWV4dHJhJztcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xuaW1wb3J0IFhMU1ggZnJvbSAneGxzeCc7XG5pbXBvcnQgeyBleGVjU3luYyB9IGZyb20gJ2NoaWxkX3Byb2Nlc3MnO1xuaW1wb3J0IHsgUmVwb3J0R2VuZXJhdG9yIH0gZnJvbSAnLi9yZXBvcnRHZW5lcmF0b3IuanMnO1xuaW1wb3J0IHsgZ2V0VGVtcGxhdGVEaXIsIGdldEludGVyaW1UZW1wbGF0ZURpciwgZ2V0V2V0TGFiTm90ZXNEb2N4LCBQQUNLQUdFX1JPT1QgfSBmcm9tICcuL3BhdGhzLmpzJztcbmltcG9ydCB7IHBpY2tDb2x1bW4gfSBmcm9tICcuL2NvbHVtblV0aWxzLmpzJztcbmltcG9ydCB7IHBhcnNlV2V0TGFiTm90ZXMgfSBmcm9tICcuL2RhdGFQYXJzZXIuanMnO1xuaW1wb3J0IHsgcmVzb2x2ZVBhdGhDYXNlSW5zZW5zaXRpdmUgfSBmcm9tICcuL3N0YXRzRGlzY292ZXJ5LmpzJztcblxuZnVuY3Rpb24gZ2V0SXN0VGltZXN0YW1wKCk6IHN0cmluZyB7XG4gIGNvbnN0IGRhdGUgPSBuZXcgRGF0ZSgpO1xuICBjb25zdCBpc3RPZmZzZXQgPSA1LjUgKiA2MCAqIDYwICogMTAwMDsgXG4gIGNvbnN0IGlzdFRpbWUgPSBuZXcgRGF0ZShkYXRlLmdldFRpbWUoKSArIGlzdE9mZnNldCk7XG4gIHJldHVybiBpc3RUaW1lLnRvSVNPU3RyaW5nKCkucmVwbGFjZSgnWicsICcrMDU6MzAnKTtcbn1cbmFzeW5jIGZ1bmN0aW9uIHJlYWRCb2R5KHJlcTogYW55KTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgYm9keSA9ICcnO1xuICAgIHJlcS5vbignZGF0YScsIChjaHVuazogYW55KSA9PiB7IGJvZHkgKz0gY2h1bms7IH0pO1xuICAgIHJlcS5vbignZW5kJywgKCkgPT4gcmVzb2x2ZShib2R5KSk7XG4gICAgcmVxLm9uKCdlcnJvcicsIChlcnI6IGFueSkgPT4gcmVqZWN0KGVycikpO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gZ2V0TWltZVR5cGUoZmlsZVBhdGg6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGV4dCA9IHBhdGguZXh0bmFtZShmaWxlUGF0aCkudG9Mb3dlckNhc2UoKTtcbiAgaWYgKGV4dCA9PT0gJy5wbmcnKSByZXR1cm4gJ2ltYWdlL3BuZyc7XG4gIGlmIChleHQgPT09ICcuanBnJyB8fCBleHQgPT09ICcuanBlZycpIHJldHVybiAnaW1hZ2UvanBlZyc7XG4gIGlmIChleHQgPT09ICcuc3ZnJykgcmV0dXJuICdpbWFnZS9zdmcreG1sJztcbiAgaWYgKGV4dCA9PT0gJy5naWYnKSByZXR1cm4gJ2ltYWdlL2dpZic7XG4gIGlmIChleHQgPT09ICcucGRmJykgcmV0dXJuICdhcHBsaWNhdGlvbi9wZGYnO1xuICBpZiAoZXh0ID09PSAnLmRvY3gnKSByZXR1cm4gJ2FwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1vZmZpY2Vkb2N1bWVudC53b3JkcHJvY2Vzc2luZ21sLmRvY3VtZW50JztcbiAgaWYgKGV4dCA9PT0gJy5odG1sJyB8fCBleHQgPT09ICcuaHRtJykgcmV0dXJuICd0ZXh0L2h0bWwnO1xuICByZXR1cm4gJ2FwcGxpY2F0aW9uL29jdGV0LXN0cmVhbSc7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHNjYW5Qcm9qZWN0RGlyZWN0b3J5KHByb2plY3RQYXRoOiBzdHJpbmcpIHtcbiAgLy8gQ2hlY2sgZm9yIGV4aXN0aW5nIGNvbmZpZ3VyYXRpb25zIGNhc2UtaW5zZW5zaXRpdmVseVxuICBjb25zdCBtZXRhZGF0YVBhdGhSZXNvbHZlZCA9IGF3YWl0IHJlc29sdmVQYXRoQ2FzZUluc2Vuc2l0aXZlKHByb2plY3RQYXRoLCAnbWV0YWRhdGEuanNvbicpO1xuICBjb25zdCB3ZXRMYWJQYXRoUmVzb2x2ZWQgPSBhd2FpdCByZXNvbHZlUGF0aENhc2VJbnNlbnNpdGl2ZShwcm9qZWN0UGF0aCwgJ3dldF9sYWJfZGF0YS5qc29uJyk7XG4gIFxuICBjb25zdCBtZXRhZGF0YVBhdGggPSBtZXRhZGF0YVBhdGhSZXNvbHZlZCB8fCBwYXRoLmpvaW4ocHJvamVjdFBhdGgsICdtZXRhZGF0YS5qc29uJyk7XG4gIGNvbnN0IHdldExhYlBhdGggPSB3ZXRMYWJQYXRoUmVzb2x2ZWQgfHwgcGF0aC5qb2luKHByb2plY3RQYXRoLCAnd2V0X2xhYl9kYXRhLmpzb24nKTtcbiAgXG4gIGxldCBtZXRhZGF0YTogYW55ID0ge307XG4gIGxldCB3ZXRMYWJEYXRhOiBhbnkgPSB7fTtcblxuICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhtZXRhZGF0YVBhdGgpKSB7XG4gICAgdHJ5IHsgbWV0YWRhdGEgPSBhd2FpdCBmcy5yZWFkSnNvbihtZXRhZGF0YVBhdGgpOyB9IGNhdGNoIHt9XG4gIH1cbiAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMod2V0TGFiUGF0aCkpIHtcbiAgICB0cnkgeyB3ZXRMYWJEYXRhID0gYXdhaXQgZnMucmVhZEpzb24od2V0TGFiUGF0aCk7IH0gY2F0Y2gge31cbiAgfVxuXG4gIGZ1bmN0aW9uIGVtYmVkQXNCYXNlNjQoZmlsZVBhdGg6IHN0cmluZywgcHJvalBhdGg6IHN0cmluZyk6IHN0cmluZyB7XG4gICAgaWYgKCFmaWxlUGF0aCkgcmV0dXJuICcnO1xuICAgIC8vIEFscmVhZHkgZW1iZWRkZWQgLSBrZWVwIGFzLWlzXG4gICAgaWYgKGZpbGVQYXRoLnN0YXJ0c1dpdGgoJ2RhdGE6JykgfHwgZmlsZVBhdGguc3RhcnRzV2l0aCgnYmxvYjonKSB8fCBmaWxlUGF0aC5zdGFydHNXaXRoKCdodHRwJykpIHtcbiAgICAgIHJldHVybiBmaWxlUGF0aDtcbiAgICB9XG4gICAgLy8gUmVzb2x2ZSB0byBhYnNvbHV0ZSBwYXRoXG4gICAgY29uc3QgcmVzb2x2ZWQgPSBwYXRoLmlzQWJzb2x1dGUoZmlsZVBhdGgpID8gZmlsZVBhdGggOiBwYXRoLmpvaW4ocHJvalBhdGgsIGZpbGVQYXRoKTtcbiAgICB0cnkge1xuICAgICAgaWYgKGZzLmV4aXN0c1N5bmMocmVzb2x2ZWQpKSB7XG4gICAgICAgIGNvbnN0IGV4dCA9IHBhdGguZXh0bmFtZShyZXNvbHZlZCkudG9Mb3dlckNhc2UoKS5zdWJzdHJpbmcoMSkgfHwgJ3BuZyc7XG4gICAgICAgIGNvbnN0IGJhc2U2NCA9IGZzLnJlYWRGaWxlU3luYyhyZXNvbHZlZCkudG9TdHJpbmcoJ2Jhc2U2NCcpO1xuICAgICAgICByZXR1cm4gYGRhdGE6aW1hZ2UvJHtleHR9O2Jhc2U2NCwke2Jhc2U2NH1gO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge31cbiAgICAvLyBGYWxsYmFjazoga2VlcCByZWxhdGl2ZSBwYXRoIChjb252ZXJzaW9uIHdpbGwgYmUgYXR0ZW1wdGVkIGxhdGVyKVxuICAgIHJldHVybiBwYXRoLmlzQWJzb2x1dGUoZmlsZVBhdGgpID8gcGF0aC5yZWxhdGl2ZShwcm9qUGF0aCwgZmlsZVBhdGgpLnJlcGxhY2UoL1xcXFwvZywgJy8nKSA6IGZpbGVQYXRoLnJlcGxhY2UoL1xcXFwvZywgJy8nKTtcbiAgfVxuXG4gIGlmICh3ZXRMYWJEYXRhLmdlbF9pbWFnZV9zcmMpIHtcbiAgICB3ZXRMYWJEYXRhLmdlbF9pbWFnZV9zcmMgPSBlbWJlZEFzQmFzZTY0KHdldExhYkRhdGEuZ2VsX2ltYWdlX3NyYywgcHJvamVjdFBhdGgpO1xuICB9XG4gIGlmIChBcnJheS5pc0FycmF5KHdldExhYkRhdGEudGFwZXN0YXRpb25faW1hZ2VzKSkge1xuICAgIHdldExhYkRhdGEudGFwZXN0YXRpb25faW1hZ2VzID0gd2V0TGFiRGF0YS50YXBlc3RhdGlvbl9pbWFnZXMubWFwKChpbWc6IGFueSkgPT4gKHtcbiAgICAgIC4uLmltZyxcbiAgICAgIHNyYzogZW1iZWRBc0Jhc2U2NChpbWcuc3JjLCBwcm9qZWN0UGF0aClcbiAgICB9KSk7XG4gIH1cblxuICAvLyBMb2FkIHdldCBsYWIgbm90ZXMgXHUyMDE0IHRyeSBwcm9qZWN0LWxvY2FsIC5kb2N4IGZpcnN0LCB0aGVuIGludGVyaW1fYXBwLywgdGhlbiByb290XG4gIGNvbnN0IG5vdGVzRG9jeFBhdGggPSBnZXRXZXRMYWJOb3Rlc0RvY3gocHJvamVjdFBhdGgpO1xuICAvLyBwYXJzZVdldExhYk5vdGVzIGFjY2VwdHMgLmRvY3ggb3IgLnR4dCBwYXRoOyBpdCBzdHJpcHMgZXh0ZW5zaW9uIHRvIHRyeSAuZG9jeFxuICBjb25zdCBwYXJzZWROb3RlcyA9IGF3YWl0IHBhcnNlV2V0TGFiTm90ZXMobm90ZXNEb2N4UGF0aCk7XG5cbiAgaWYgKCF3ZXRMYWJEYXRhLmNvbmNsdXNpb25zIHx8IHdldExhYkRhdGEuY29uY2x1c2lvbnMubGVuZ3RoID09PSAwKSB7XG4gICAgd2V0TGFiRGF0YS5jb25jbHVzaW9ucyA9IHdldExhYkRhdGEuaW5mZXJlbmNlcyB8fCB3ZXRMYWJEYXRhLndldF9sYWJfaW5mZXJlbmNlcyB8fCB3ZXRMYWJEYXRhLmNvbmNsdXNpb24gfHwgcGFyc2VkTm90ZXMuY29uY2x1c2lvbnM7XG4gIH1cbiAgXG4gIC8vIEluamVjdCBub3RlcyBpZiBub3QgcHJlc2VudCBpbiB3ZXRMYWJEYXRhXG4gIGlmICghd2V0TGFiRGF0YS5ybmFfaXNvbGF0aW9uX3FjKSB3ZXRMYWJEYXRhLnJuYV9pc29sYXRpb25fcWMgPSBwYXJzZWROb3Rlcy5ybmFfaXNvbGF0aW9uX3FjO1xuICBpZiAoIXdldExhYkRhdGEubGlicmFyeV9wcmVwYXJhdGlvbikgd2V0TGFiRGF0YS5saWJyYXJ5X3ByZXBhcmF0aW9uID0gcGFyc2VkTm90ZXMubGlicmFyeV9wcmVwYXJhdGlvbjtcbiAgaWYgKCF3ZXRMYWJEYXRhLmNsdXN0ZXJfZ2VuZXJhdGlvbikgd2V0TGFiRGF0YS5jbHVzdGVyX2dlbmVyYXRpb24gPSBwYXJzZWROb3Rlcy5jbHVzdGVyX2dlbmVyYXRpb247XG5cbiAgLy8gU2VhcmNoIHJlY3Vyc2l2ZWx5IHVwIHRvIDIgbGV2ZWxzXG4gIGNvbnN0IGV4Y2VsRmlsZXM6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IGltYWdlRmlsZXM6IHN0cmluZ1tdID0gW107XG5cbiAgYXN5bmMgZnVuY3Rpb24gc2NhbkRpcihkaXI6IHN0cmluZywgZGVwdGggPSAwKSB7XG4gICAgaWYgKGRlcHRoID4gMikgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBlbnRyaWVzID0gYXdhaXQgZnMucmVhZGRpcihkaXIpO1xuICAgICAgZm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSB7XG4gICAgICAgIGlmIChlbnRyeS5zdGFydHNXaXRoKCcuJykgfHwgZW50cnkgPT09ICdub2RlX21vZHVsZXMnIHx8IGVudHJ5ID09PSAnLnZlbnYnKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZnVsbFBhdGggPSBwYXRoLmpvaW4oZGlyLCBlbnRyeSk7XG4gICAgICAgIGNvbnN0IHN0YXQgPSBhd2FpdCBmcy5zdGF0KGZ1bGxQYXRoKTtcbiAgICAgICAgaWYgKHN0YXQuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICAgIGF3YWl0IHNjYW5EaXIoZnVsbFBhdGgsIGRlcHRoICsgMSk7XG4gICAgICAgIH0gZWxzZSBpZiAoc3RhdC5pc0ZpbGUoKSkge1xuICAgICAgICAgIGlmICgvXFwuKHhsc3h8eGxzfGNzdikkL2kudGVzdChlbnRyeSkpIHtcbiAgICAgICAgICAgIGV4Y2VsRmlsZXMucHVzaChmdWxsUGF0aCk7XG4gICAgICAgICAgfSBlbHNlIGlmICgvXFwuKHBuZ3xqcGd8anBlZykkL2kudGVzdChlbnRyeSkpIHtcbiAgICAgICAgICAgIGNvbnN0IHJlbFBhdGggPSBwYXRoLnJlbGF0aXZlKHByb2plY3RQYXRoLCBmdWxsUGF0aCkucmVwbGFjZSgvXFxcXC9nLCAnLycpO1xuICAgICAgICAgICAgaW1hZ2VGaWxlcy5wdXNoKHJlbFBhdGgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge31cbiAgfVxuXG4gIGF3YWl0IHNjYW5EaXIocHJvamVjdFBhdGgpO1xuXG4gIC8vIFx1MjUwMFx1MjUwMCBFeGNlbCBjbGFzc2lmaWNhdGlvbiBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcbiAgLy8gUHJpb3JpdHkgMTogZXhhY3QgZmlsZW5hbWUgbWF0Y2ggKGNhc2UtaW5zZW5zaXRpdmUpOiBcInF1Yml0LmNzdlwiLCBcInF1Yml0Lnhsc3hcIiBldGMuXG4gIC8vIFByaW9yaXR5IDI6IGZpbGVuYW1lIGNvbnRhaW5zICdxdWJpdCcgb3IgJ3F1YW50J1xuICBjb25zdCBpc1F1Yml0RmlsZSA9IChmOiBzdHJpbmcpID0+IHtcbiAgICBjb25zdCBiYXNlID0gcGF0aC5iYXNlbmFtZShmKS50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL1xcLih4bHN4fHhsc3xjc3YpJC8sICcnKTtcbiAgICByZXR1cm4gYmFzZSA9PT0gJ3F1Yml0JyB8fCBiYXNlLnN0YXJ0c1dpdGgoJ3F1Yml0JykgfHwgYmFzZS5pbmNsdWRlcygncXViaXQnKSB8fCBiYXNlLmluY2x1ZGVzKCdxdWFudCcpO1xuICB9O1xuICBjb25zdCBpc0xhbmVGaWxlID0gKGY6IHN0cmluZykgPT4ge1xuICAgIGNvbnN0IGJhc2UgPSBwYXRoLmJhc2VuYW1lKGYpLnRvTG93ZXJDYXNlKCkucmVwbGFjZSgvXFwuKHhsc3h8eGxzfGNzdikkLywgJycpO1xuICAgIHJldHVybiBiYXNlID09PSAnbGFuZScgfHwgYmFzZS5zdGFydHNXaXRoKCdsYW5lJykgfHwgYmFzZS5pbmNsdWRlcygnbGFuZScpO1xuICB9O1xuXG4gIC8vIEV4YWN0IG1hdGNoZXMgZmlyc3QsIHRoZW4gZnV6enkgbWF0Y2hlcyBcdTIwMTQgZGVkdXBsaWNhdGVkXG4gIGNvbnN0IHF1Yml0RXhhY3QgPSBleGNlbEZpbGVzLmZpbHRlcihmID0+IHtcbiAgICBjb25zdCBiYXNlID0gcGF0aC5iYXNlbmFtZShmKS50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL1xcLih4bHN4fHhsc3xjc3YpJC8sICcnKTtcbiAgICByZXR1cm4gYmFzZSA9PT0gJ3F1Yml0JztcbiAgfSk7XG4gIGNvbnN0IHF1Yml0RmlsZXMgPSBxdWJpdEV4YWN0Lmxlbmd0aCA+IDAgPyBxdWJpdEV4YWN0IDogZXhjZWxGaWxlcy5maWx0ZXIoaXNRdWJpdEZpbGUpO1xuXG4gIGNvbnN0IGxhbmVFeGFjdCA9IGV4Y2VsRmlsZXMuZmlsdGVyKGYgPT4ge1xuICAgIGNvbnN0IGJhc2UgPSBwYXRoLmJhc2VuYW1lKGYpLnRvTG93ZXJDYXNlKCkucmVwbGFjZSgvXFwuKHhsc3h8eGxzfGNzdikkLywgJycpO1xuICAgIHJldHVybiBiYXNlID09PSAnbGFuZSc7XG4gIH0pO1xuICBjb25zdCBsYW5lTWFwRmlsZXMgPSBsYW5lRXhhY3QubGVuZ3RoID4gMCA/IGxhbmVFeGFjdCA6IGV4Y2VsRmlsZXMuZmlsdGVyKGlzTGFuZUZpbGUpO1xuXG4gIC8vIFx1MjUwMFx1MjUwMCBJbWFnZSBjbGFzc2lmaWNhdGlvbiBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcdTI1MDBcbiAgLy8gU29ydCBhbGwgaW1hZ2VzIGFscGhhYmV0aWNhbGx5IChBIHRvIFopLiBGaXJzdCBpcyBhZ2Fyb3NlIGdlbCwgcmVtYWluaW5nIGFyZSB0YXBlc3RhdGlvbiBwcm9maWxlcy5cbiAgY29uc3Qgc29ydGVkSW1hZ2VzID0gWy4uLmltYWdlRmlsZXNdLnNvcnQoKGEsIGIpID0+IHBhdGguYmFzZW5hbWUoYSkubG9jYWxlQ29tcGFyZShwYXRoLmJhc2VuYW1lKGIpKSk7XG4gIGNvbnN0IGdlbEltYWdlcyA9IHNvcnRlZEltYWdlcy5sZW5ndGggPiAwID8gW3NvcnRlZEltYWdlc1swXV0gOiBbXTtcbiAgY29uc3QgdGFwZXN0YXRpb25JbWFnZXMgPSBzb3J0ZWRJbWFnZXMubGVuZ3RoID4gMSA/IHNvcnRlZEltYWdlcy5zbGljZSgxKSA6IFtdO1xuICBjb25zdCBvcmRlcmVkSW1hZ2VGaWxlcyA9IHNvcnRlZEltYWdlcztcblxuXG4gIGNvbnN0IGFzc2V0c0RpciA9IHBhdGguam9pbihQQUNLQUdFX1JPT1QsICdhc3NldHMnKTtcbiAgY29uc3QgbG9nb1BhdGggPSBwYXRoLmpvaW4oYXNzZXRzRGlyLCAnbG9nby5wbmcnKTtcbiAgY29uc3QgdW5pcGF0aExvZ29QYXRoID0gcGF0aC5qb2luKGFzc2V0c0RpciwgJ3VuaXBhdGgucG5nJyk7XG5cbiAgcmV0dXJuIHtcbiAgICBtZXRhZGF0YSxcbiAgICB3ZXRMYWJEYXRhLFxuICAgIGV4Y2VsRmlsZXMsXG4gICAgaW1hZ2VGaWxlczogb3JkZXJlZEltYWdlRmlsZXMsICAgLy8gZ2VsLWZpcnN0LCBBLVogc29ydGVkIHdpdGhpbiBlYWNoIGNhdGVnb3J5XG4gICAgcXViaXRGaWxlcyxcbiAgICBsYW5lTWFwRmlsZXMsXG4gICAgZ2VsSW1hZ2VzLFxuICAgIHRhcGVzdGF0aW9uSW1hZ2VzLFxuICAgIGxvZ29QYXRoOiAoYXdhaXQgZnMucGF0aEV4aXN0cyhsb2dvUGF0aCkpID8gbG9nb1BhdGggOiAnJyxcbiAgICB1bmlwYXRoTG9nb1BhdGg6IChhd2FpdCBmcy5wYXRoRXhpc3RzKHVuaXBhdGhMb2dvUGF0aCkpID8gdW5pcGF0aExvZ29QYXRoIDogJydcbiAgfTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGhhbmRsZUFwaShyZXE6IGFueSwgcmVzOiBhbnksIG5leHQ6IGFueSkge1xuICBjb25zdCBpcCA9IHJlcS5oZWFkZXJzWyd4LWZvcndhcmRlZC1mb3InXSB8fCByZXEuc29ja2V0LnJlbW90ZUFkZHJlc3MgfHwgJ3Vua25vd24nO1xuICBjb25zdCB1cmwgPSBuZXcgVVJMKHJlcS51cmwsICdodHRwOi8vbG9jYWxob3N0Jyk7XG4gIGNvbnN0IHBhdGhuYW1lID0gdXJsLnBhdGhuYW1lO1xuXG4gIHRyeSB7XG5cbiAgICAvLyBGaWxlIHNlcnZpbmcgZW5kcG9pbnRcbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL2ZpbGUnKSB7XG4gICAgICBjb25zdCBmaWxlUGF0aCA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdwYXRoJyk7XG4gICAgICBjb25zdCBwcm9qZWN0UGF0aFF1ZXJ5ID0gdXJsLnNlYXJjaFBhcmFtcy5nZXQoJ3Byb2plY3RQYXRoJyk7XG4gICAgICBpZiAoIWZpbGVQYXRoKSB7XG4gICAgICAgIHJlcy53cml0ZUhlYWQoNDAwLCB7ICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicgfSk7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogJ01pc3NpbmcgcGF0aCBwYXJhbWV0ZXInIH0pKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBsZXQgZGVjb2RlZFBhdGggPSBkZWNvZGVVUklDb21wb25lbnQoZmlsZVBhdGgpO1xuICAgICAgaWYgKCFwYXRoLmlzQWJzb2x1dGUoZGVjb2RlZFBhdGgpICYmIHByb2plY3RQYXRoUXVlcnkpIHtcbiAgICAgICAgZGVjb2RlZFBhdGggPSBwYXRoLnJlc29sdmUoZGVjb2RlVVJJQ29tcG9uZW50KHByb2plY3RQYXRoUXVlcnkpLCBkZWNvZGVkUGF0aCk7XG4gICAgICB9XG5cbiAgICAgIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGVjb2RlZFBhdGgpKSkge1xuICAgICAgICByZXMud3JpdGVIZWFkKDQwNCwgeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0pO1xuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6ICdGaWxlIG5vdCBmb3VuZCcgfSkpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHJlcy53cml0ZUhlYWQoMjAwLCB7ICdDb250ZW50LVR5cGUnOiBnZXRNaW1lVHlwZShkZWNvZGVkUGF0aCkgfSk7XG4gICAgICBmcy5jcmVhdGVSZWFkU3RyZWFtKGRlY29kZWRQYXRoKS5waXBlKHJlcyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHBhdGhuYW1lID09PSAnL2FwaS9saXN0LWRpcnMnKSB7XG4gICAgICByZXMud3JpdGVIZWFkKDIwMCwgeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0pO1xuICAgICAgY29uc3QgcGFyZW50UGF0aCA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdwYXRoJykgfHwgcHJvY2Vzcy5jd2QoKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGVudHJpZXMgPSBhd2FpdCBmcy5yZWFkZGlyKHBhcmVudFBhdGgsIHsgd2l0aEZpbGVUeXBlczogdHJ1ZSB9KTtcbiAgICAgICAgY29uc3QgZGlycyA9IGVudHJpZXNcbiAgICAgICAgICAuZmlsdGVyKGUgPT4gZS5pc0RpcmVjdG9yeSgpICYmICFlLm5hbWUuc3RhcnRzV2l0aCgnLicpKVxuICAgICAgICAgIC5tYXAoZSA9PiBlLm5hbWUpXG4gICAgICAgICAgLnNvcnQoKTtcbiAgICAgICAgXG4gICAgICAgIC8vIFJlc29sdmUgcGFyZW50IHBhdGhcbiAgICAgICAgbGV0IHBhcmVudCA9IHBhdGguZGlybmFtZShwYXJlbnRQYXRoKTtcbiAgICAgICAgaWYgKHBhcmVudCA9PT0gcGFyZW50UGF0aCkge1xuICAgICAgICAgIHBhcmVudCA9ICcnOyAvLyBhdCByb290XG4gICAgICAgIH1cblxuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICBzdWNjZXNzOiB0cnVlLFxuICAgICAgICAgIGN1cnJlbnRQYXRoOiBwYXJlbnRQYXRoLFxuICAgICAgICAgIHBhcmVudFBhdGg6IHBhcmVudCxcbiAgICAgICAgICBkaXJzXG4gICAgICAgIH0pKTtcbiAgICAgIH0gY2F0Y2ggKGVycjogYW55KSB7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci5tZXNzYWdlIH0pKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL2Rvd25sb2FkLXJlcG9ydCcpIHtcbiAgICAgIC8vIFN0cmVhbXMgYSBwcmV2aW91c2x5IGdlbmVyYXRlZCByZXBvcnQgZmlsZSBiYWNrIHRvIHRoZSBicm93c2VyIGZvciBkb3dubG9hZC5cbiAgICAgIC8vIEV4cGVjdHM6IEdFVCAvYXBpL2Rvd25sb2FkLXJlcG9ydD9wYXRoPTxhYnNvbHV0ZS1maWxlLXBhdGg+XG4gICAgICBjb25zdCBmaWxlUGF0aCA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdwYXRoJyk7XG4gICAgICBpZiAoIWZpbGVQYXRoKSB7XG4gICAgICAgIHJlcy53cml0ZUhlYWQoNDAwLCB7ICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicgfSk7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogJ01pc3NpbmcgcGF0aCBwYXJhbWV0ZXInIH0pKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBkZWNvZGVkUGF0aCA9IGRlY29kZVVSSUNvbXBvbmVudChmaWxlUGF0aCk7XG5cbiAgICAgIC8vIFNlY3VyaXR5OiBvbmx5IGFsbG93IGZpbGVzIGluc2lkZSBzY3JhdGNoL3VwbG9hZGVkX3Byb2plY3QgT1Igc2FmZSBnZW5lcmF0ZWQgcmVwb3J0IGZvcm1hdHMgT1IgaW50ZXJpbSBhcmNoaXZlXG4gICAgICBjb25zdCBhbGxvd2VkQmFzZSA9IHBhdGguam9pbihQQUNLQUdFX1JPT1QsICdzY3JhdGNoJywgJ3VwbG9hZGVkX3Byb2plY3QnKTtcbiAgICAgIGNvbnN0IGFyY2hpdmVCYXNlID0gcGF0aC5qb2luKFBBQ0tBR0VfUk9PVCwgJ3N0b3JhZ2UnLCAnaW50ZXJpbV9yZXBvcnRzJyk7XG4gICAgICBjb25zdCBpc1JlcG9ydEZvcm1hdCA9IC9cXC4ocGRmfGRvY3h8aHRtbCkkL2kudGVzdChkZWNvZGVkUGF0aCk7XG4gICAgICBpZiAoIWRlY29kZWRQYXRoLnN0YXJ0c1dpdGgoYWxsb3dlZEJhc2UpICYmICFkZWNvZGVkUGF0aC5zdGFydHNXaXRoKGFyY2hpdmVCYXNlKSAmJiAhaXNSZXBvcnRGb3JtYXQpIHtcbiAgICAgICAgcmVzLndyaXRlSGVhZCg0MDMsIHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9KTtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IGVycm9yOiAnQWNjZXNzIGRlbmllZCcgfSkpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGVjb2RlZFBhdGgpKSkge1xuICAgICAgICByZXMud3JpdGVIZWFkKDQwNCwgeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0pO1xuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6ICdGaWxlIG5vdCBmb3VuZCcgfSkpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG1pbWVUeXBlID0gZ2V0TWltZVR5cGUoZGVjb2RlZFBhdGgpO1xuICAgICAgY29uc3QgZmlsZU5hbWUgPSBwYXRoLmJhc2VuYW1lKGRlY29kZWRQYXRoKTtcbiAgICAgIGNvbnNvbGUubG9nKGBbJHtnZXRJc3RUaW1lc3RhbXAoKX1dIFtJUDogJHtpcH1dIFx1RDgzRFx1RENFNSBSZXBvcnQgRG93bmxvYWRlZDogJHtmaWxlTmFtZX0gKCR7bWltZVR5cGV9KWApO1xuICAgICAgcmVzLndyaXRlSGVhZCgyMDAsIHtcbiAgICAgICAgJ0NvbnRlbnQtVHlwZSc6IG1pbWVUeXBlLFxuICAgICAgICAnQ29udGVudC1EaXNwb3NpdGlvbic6IGBhdHRhY2htZW50OyBmaWxlbmFtZT1cIiR7ZmlsZU5hbWV9XCJgXG4gICAgICB9KTtcbiAgICAgIGZzLmNyZWF0ZVJlYWRTdHJlYW0oZGVjb2RlZFBhdGgpLnBpcGUocmVzKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL2FyY2hpdmUvaW50ZXJpbScpIHtcbiAgICAgIGNvbnN0IHN0b3JhZ2VEaXIgPSBwYXRoLmpvaW4oUEFDS0FHRV9ST09ULCAnc3RvcmFnZScsICdpbnRlcmltX3JlcG9ydHMnKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoc3RvcmFnZURpcikpKSB7XG4gICAgICAgICAgcmVzLndyaXRlSGVhZCgyMDAsIHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9KTtcbiAgICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgc3VjY2VzczogdHJ1ZSwgYXJjaGl2ZTogW10gfSkpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGFyY2hpdmU6IGFueVtdID0gW107XG4gICAgICAgIGNvbnN0IHNlcnZpY2VzID0gYXdhaXQgZnMucmVhZGRpcihzdG9yYWdlRGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSk7XG5cbiAgICAgICAgZm9yIChjb25zdCBzdmMgb2Ygc2VydmljZXMpIHtcbiAgICAgICAgICBpZiAoIXN2Yy5pc0RpcmVjdG9yeSgpKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBzZXJ2aWNlTmFtZSA9IHN2Yy5uYW1lO1xuICAgICAgICAgIGNvbnN0IG5nc0RpcnMgPSBhd2FpdCBmcy5yZWFkZGlyKHBhdGguam9pbihzdG9yYWdlRGlyLCBzZXJ2aWNlTmFtZSksIHsgd2l0aEZpbGVUeXBlczogdHJ1ZSB9KTtcblxuICAgICAgICAgIGZvciAoY29uc3QgbmdzIG9mIG5nc0RpcnMpIHtcbiAgICAgICAgICAgIGlmICghbmdzLmlzRGlyZWN0b3J5KCkpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgbmdzSWQgPSBuZ3MubmFtZTtcbiAgICAgICAgICAgIGNvbnN0IGZpbGVzID0gYXdhaXQgZnMucmVhZGRpcihwYXRoLmpvaW4oc3RvcmFnZURpciwgc2VydmljZU5hbWUsIG5nc0lkKSk7XG5cbiAgICAgICAgICAgIGFyY2hpdmUucHVzaCh7XG4gICAgICAgICAgICAgIHNlcnZpY2U6IHNlcnZpY2VOYW1lLFxuICAgICAgICAgICAgICBuZ3NJZDogbmdzSWQsXG4gICAgICAgICAgICAgIGZpbGVzOiBmaWxlcy5tYXAoZiA9PiAoe1xuICAgICAgICAgICAgICAgIG5hbWU6IGYsXG4gICAgICAgICAgICAgICAgcGF0aDogcGF0aC5qb2luKHN0b3JhZ2VEaXIsIHNlcnZpY2VOYW1lLCBuZ3NJZCwgZikucmVwbGFjZSgvXFxcXC9nLCAnLycpLFxuICAgICAgICAgICAgICAgIGRvd25sb2FkVXJsOiBgL2FwaS9kb3dubG9hZC1yZXBvcnQ/cGF0aD0ke2VuY29kZVVSSUNvbXBvbmVudChwYXRoLmpvaW4oc3RvcmFnZURpciwgc2VydmljZU5hbWUsIG5nc0lkLCBmKSl9YFxuICAgICAgICAgICAgICB9KSlcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXMud3JpdGVIZWFkKDIwMCwgeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0pO1xuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgc3VjY2VzczogdHJ1ZSwgYXJjaGl2ZSB9KSk7XG4gICAgICB9IGNhdGNoIChlcnI6IGFueSkge1xuICAgICAgICByZXMud3JpdGVIZWFkKDUwMCwgeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0pO1xuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBlcnIubWVzc2FnZSB9KSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHJlcS5tZXRob2QgIT09ICdQT1NUJykge1xuICAgICAgbmV4dCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGJvZHlTdHIgPSBhd2FpdCByZWFkQm9keShyZXEpO1xuICAgIGxldCBib2R5OiBhbnkgPSB7fTtcbiAgICBpZiAoYm9keVN0cikge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYm9keSA9IEpTT04ucGFyc2UoYm9keVN0cik7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmVzLndyaXRlSGVhZCg0MDAsIHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9KTtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IGVycm9yOiAnSW52YWxpZCBKU09OIGJvZHknIH0pKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJlcy53cml0ZUhlYWQoMjAwLCB7ICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicgfSk7XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL3NlbGVjdC1mb2xkZXInKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBjb21tYW5kID0gYHBvd2Vyc2hlbGwgLU5vUHJvZmlsZSAtU1RBIC1Db21tYW5kIFwiQWRkLVR5cGUgLUFzc2VtYmx5TmFtZSBTeXN0ZW0uV2luZG93cy5Gb3JtczsgJGYgPSBOZXctT2JqZWN0IFN5c3RlbS5XaW5kb3dzLkZvcm1zLkZvbGRlckJyb3dzZXJEaWFsb2c7IGlmKCRmLlNob3dEaWFsb2coKSAtZXEgJ09LJyl7JGYuU2VsZWN0ZWRQYXRofVwiYDtcbiAgICAgICAgY29uc3Qgc2VsZWN0ZWRQYXRoID0gZXhlY1N5bmMoY29tbWFuZCkudG9TdHJpbmcoKS50cmltKCk7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiB0cnVlLCBwYXRoOiBzZWxlY3RlZFBhdGggfSkpO1xuICAgICAgfSBjYXRjaCAoZXJyOiBhbnkpIHtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogJ0ZhaWxlZCB0byBvcGVuIGZvbGRlciBwaWNrZXInIH0pKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL3NjYW4tcHJvamVjdCcpIHtcbiAgICAgIGNvbnN0IHByb2plY3RQYXRoID0gYm9keS5wcm9qZWN0UGF0aDtcbiAgICAgIGlmICghcHJvamVjdFBhdGggfHwgIShhd2FpdCBmcy5wYXRoRXhpc3RzKHByb2plY3RQYXRoKSkpIHtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogJ0ludmFsaWQgb3IgbWlzc2luZyBwcm9qZWN0IHBhdGgnIH0pKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBzY2FuUHJvamVjdERpcmVjdG9yeShwcm9qZWN0UGF0aCk7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiB0cnVlLCAuLi5yZXN1bHQgfSkpO1xuICAgICAgfSBjYXRjaCAoZXJyOiBhbnkpIHtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogZXJyLm1lc3NhZ2UgfSkpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChwYXRobmFtZSA9PT0gJy9hcGkvdXBsb2FkLXByb2plY3QnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCB7IGZpbGVzIH0gPSBib2R5O1xuICAgICAgICBpZiAoIWZpbGVzIHx8ICFBcnJheS5pc0FycmF5KGZpbGVzKSkge1xuICAgICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6ICdJbnZhbGlkIGZpbGVzIHBheWxvYWQnIH0pKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB0ZW1wRGlyID0gcGF0aC5qb2luKFBBQ0tBR0VfUk9PVCwgJ3NjcmF0Y2gnLCAndXBsb2FkZWRfcHJvamVjdCcpO1xuICAgICAgICBhd2FpdCBmcy5lbXB0eURpcih0ZW1wRGlyKTtcblxuICAgICAgICBmb3IgKGNvbnN0IGZpbGUgb2YgZmlsZXMpIHtcbiAgICAgICAgICBjb25zdCBmaWxlRnVsbFBhdGggPSBwYXRoLmpvaW4odGVtcERpciwgZmlsZS5wYXRoKTtcbiAgICAgICAgICBhd2FpdCBmcy5lbnN1cmVEaXIocGF0aC5kaXJuYW1lKGZpbGVGdWxsUGF0aCkpO1xuICAgICAgICAgIGF3YWl0IGZzLndyaXRlRmlsZShmaWxlRnVsbFBhdGgsIEJ1ZmZlci5mcm9tKGZpbGUuY29udGVudCwgJ2Jhc2U2NCcpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHNjYW5SZXN1bHQgPSBhd2FpdCBzY2FuUHJvamVjdERpcmVjdG9yeSh0ZW1wRGlyKTtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IHRydWUsIHByb2plY3RQYXRoOiB0ZW1wRGlyLCBzY2FuUmVzdWx0IH0pKTtcbiAgICAgIH0gY2F0Y2ggKGVycjogYW55KSB7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci5tZXNzYWdlIH0pKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL3BhcnNlLXF1Yml0Jykge1xuICAgICAgY29uc3QgZmlsZVBhdGggPSBib2R5LmZpbGVQYXRoO1xuICAgICAgaWYgKCFmaWxlUGF0aCB8fCAhKGF3YWl0IGZzLnBhdGhFeGlzdHMoZmlsZVBhdGgpKSkge1xuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiAnRmlsZSBub3QgZm91bmQnIH0pKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBmcy5yZWFkRmlsZShmaWxlUGF0aCk7XG4gICAgICAgIGNvbnN0IHdvcmtib29rID0gWExTWC5yZWFkKGJ1ZiwgeyB0eXBlOiAnYnVmZmVyJyB9KTtcbiAgICAgICAgY29uc3Qgc2hlZXQgPSB3b3JrYm9vay5TaGVldHNbd29ya2Jvb2suU2hlZXROYW1lc1swXV07XG4gICAgICAgIGNvbnN0IHJhd1Jvd3MgPSBYTFNYLnV0aWxzLnNoZWV0X3RvX2pzb24oc2hlZXQpIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+W107XG5cbiAgICAgICAgY29uc3QgcXViaXREYXRhID0gcmF3Um93cy5tYXAoKHJvdykgPT4ge1xuICAgICAgICAgIGNvbnN0IHNhbXBsZSA9IHBpY2tDb2x1bW4ocm93LCBbJ1NhbXBsZScsICdTYW1wbGUgSUQnLCAnU2FtcGxlIE5hbWUnLCAnc2FtcGxlJywgJ1NhbXBsZUlEJ10pID8/ICcnO1xuICAgICAgICAgIGNvbnN0IGNvbmMgPSBwaWNrQ29sdW1uKHJvdywgWydDb25jZW50cmF0aW9uJywgJ1F1Yml0JywgJ25nL3VsJywgJ25nL3VMJywgJ1ZhbHVlJywgJ2NvbmMnXSkgPz8gJ04vQSc7XG4gICAgICAgICAgY29uc3Qgdm9sID0gcGlja0NvbHVtbihyb3csIFsnVm9sdW1lJywgJ3ZvbCcsICdWb2wnXSkgPz8gJ04vQSc7XG4gICAgICAgICAgY29uc3QgeWllbGRWYWwgPSBwaWNrQ29sdW1uKHJvdywgWydZaWVsZCcsICd5aWVsZCddKSA/PyAnTi9BJztcbiAgICAgICAgICBjb25zdCByZW1hcmtzID0gcGlja0NvbHVtbihyb3csIFsnUmVtYXJrcycsICdyZW1hcmtzJywgJ05vdGUnXSkgPz8gJyc7XG5cbiAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgc2FtcGxlX2lkOiBTdHJpbmcoc2FtcGxlKSxcbiAgICAgICAgICAgIGNvbmM6IFN0cmluZyhjb25jKSxcbiAgICAgICAgICAgIHZvbDogU3RyaW5nKHZvbCksXG4gICAgICAgICAgICB5aWVsZDogU3RyaW5nKHlpZWxkVmFsKSxcbiAgICAgICAgICAgIHJlbWFya3M6IFN0cmluZyhyZW1hcmtzKVxuICAgICAgICAgIH07XG4gICAgICAgIH0pLmZpbHRlcihyID0+IHIuc2FtcGxlX2lkKTtcblxuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgc3VjY2VzczogdHJ1ZSwgcXViaXREYXRhIH0pKTtcbiAgICAgIH0gY2F0Y2ggKGVycjogYW55KSB7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci5tZXNzYWdlIH0pKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL3BhcnNlLWxhbmUtbWFwJykge1xuICAgICAgY29uc3QgZmlsZVBhdGggPSBib2R5LmZpbGVQYXRoO1xuICAgICAgaWYgKCFmaWxlUGF0aCB8fCAhKGF3YWl0IGZzLnBhdGhFeGlzdHMoZmlsZVBhdGgpKSkge1xuICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiAnRmlsZSBub3QgZm91bmQnIH0pKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBmcy5yZWFkRmlsZShmaWxlUGF0aCk7XG4gICAgICAgIGNvbnN0IHdvcmtib29rID0gWExTWC5yZWFkKGJ1ZiwgeyB0eXBlOiAnYnVmZmVyJyB9KTtcbiAgICAgICAgY29uc3Qgc2hlZXQgPSB3b3JrYm9vay5TaGVldHNbd29ya2Jvb2suU2hlZXROYW1lc1swXV07XG4gICAgICAgIGNvbnN0IHJhd1Jvd3MgPSBYTFNYLnV0aWxzLnNoZWV0X3RvX2pzb24oc2hlZXQpIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+W107XG5cbiAgICAgICAgY29uc3QgbGFuZXM6IGFueVtdID0gW107XG4gICAgICAgIFxuICAgICAgICBmb3IgKGNvbnN0IHJvdyBvZiByYXdSb3dzKSB7XG4gICAgICAgICAgY29uc3Qga2V5cyA9IE9iamVjdC5rZXlzKHJvdyk7XG4gICAgICAgICAgY29uc3QgbGFuZUtleXMgPSBrZXlzLmZpbHRlcihrID0+IGsudG9Mb3dlckNhc2UoKS5pbmNsdWRlcygnbGFuZScpKS5zb3J0KCk7XG4gICAgICAgICAgY29uc3Qgc2FtcGxlS2V5cyA9IGtleXMuZmlsdGVyKGsgPT4gay50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdzYW1wbGUnKSB8fCBrLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ25hbWUnKSkuc29ydCgpO1xuICAgICAgICAgIFxuICAgICAgICAgIGNvbnN0IHBhaXJzQ291bnQgPSBNYXRoLm1pbihsYW5lS2V5cy5sZW5ndGgsIHNhbXBsZUtleXMubGVuZ3RoKTtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHBhaXJzQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgbGFuZVZhbCA9IHJvd1tsYW5lS2V5c1tpXV07XG4gICAgICAgICAgICBjb25zdCBzYW1wbGVWYWwgPSByb3dbc2FtcGxlS2V5c1tpXV07XG4gICAgICAgICAgICBpZiAobGFuZVZhbCAhPT0gdW5kZWZpbmVkICYmIGxhbmVWYWwgIT09IG51bGwgJiYgbGFuZVZhbCAhPT0gJycpIHtcbiAgICAgICAgICAgICAgbGFuZXMucHVzaCh7XG4gICAgICAgICAgICAgICAgbGFuZTogU3RyaW5nKGxhbmVWYWwpLnRyaW0oKSxcbiAgICAgICAgICAgICAgICBzYW1wbGU6IHNhbXBsZVZhbCA/IFN0cmluZyhzYW1wbGVWYWwpLnRyaW0oKSA6ICcnXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNvcnQgbGFuZXMgbnVtZXJpY2FsbHkgaWYgcG9zc2libGVcbiAgICAgICAgbGFuZXMuc29ydCgoYSwgYikgPT4ge1xuICAgICAgICAgIGNvbnN0IG5hID0gcGFyc2VJbnQoYS5sYW5lLCAxMCk7XG4gICAgICAgICAgY29uc3QgbmIgPSBwYXJzZUludChiLmxhbmUsIDEwKTtcbiAgICAgICAgICBpZiAoIWlzTmFOKG5hKSAmJiAhaXNOYU4obmIpKSByZXR1cm4gbmEgLSBuYjtcbiAgICAgICAgICByZXR1cm4gYS5sYW5lLmxvY2FsZUNvbXBhcmUoYi5sYW5lKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IHRydWUsIGxhbmVzIH0pKTtcbiAgICAgIH0gY2F0Y2ggKGVycjogYW55KSB7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci5tZXNzYWdlIH0pKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL2dlbmVyYXRlLXJlcG9ydCcpIHtcbiAgICAgIGNvbnN0IHsgcHJvamVjdFBhdGgsIHdldExhYkRhdGEsIHJlcG9ydFR5cGUsIGZvcm1hdHMsIHRlbXBsYXRlOiByZXFUZW1wbGF0ZSB9ID0gYm9keTsgLy8gcmVwb3J0VHlwZTogJ2ludGVyaW0nIHwgJ2NvbXByZWhlbnNpdmUnXG4gICAgICBjb25zdCBkZWZhdWx0VGVtcGxhdGUgPSByZXBvcnRUeXBlID09PSAnaW50ZXJpbScgPyAncmVwb3J0X2ludGVyaW0nIDogJ3JlcG9ydC1jb21wcmVoZW5zaXZlLXJlZmFjdG9yZWQnO1xuICAgICAgY29uc29sZS5sb2coYFske2dldElzdFRpbWVzdGFtcCgpfV0gW0lQOiAke2lwfV0gXHVEODNEXHVEQ0REIFJlcG9ydCBHZW5lcmF0aW9uIHJlcXVlc3Q6XG4gIC0gUHJvamVjdCBJRDogJHt3ZXRMYWJEYXRhPy5wcm9qZWN0X2lkIHx8ICdOL0EnfVxuICAtIENsaWVudCBOYW1lOiAke3dldExhYkRhdGE/LmNsaWVudF9uYW1lIHx8ICdOL0EnfVxuICAtIFJlcG9ydCBUeXBlOiAke3JlcG9ydFR5cGUgfHwgJ04vQSd9XG4gIC0gVGVtcGxhdGU6ICR7cmVxVGVtcGxhdGUgfHwgZGVmYXVsdFRlbXBsYXRlfVxuICAtIEZvcm1hdHM6ICR7SlNPTi5zdHJpbmdpZnkoZm9ybWF0cyB8fCBbJ2h0bWwnLCAncGRmJywgJ2RvY3gnXSl9XG4gIC0gVGFyZ2V0IFBhdGg6ICR7cHJvamVjdFBhdGh9YCk7XG5cbiAgICAgIGlmICghcHJvamVjdFBhdGggfHwgIShhd2FpdCBmcy5wYXRoRXhpc3RzKHByb2plY3RQYXRoKSkpIHtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogJ0ludmFsaWQgcHJvamVjdCBwYXRoJyB9KSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gU2F2ZSB3ZXRfbGFiX2RhdGEuanNvbiB0byB0aGUgZGlyZWN0b3J5XG4gICAgICAgIGNvbnN0IHdldExhYlBhdGggPSBwYXRoLmpvaW4ocHJvamVjdFBhdGgsICd3ZXRfbGFiX2RhdGEuanNvbicpO1xuICAgICAgICBhd2FpdCBmcy53cml0ZUpzb24od2V0TGFiUGF0aCwgd2V0TGFiRGF0YSwgeyBzcGFjZXM6IDIgfSk7XG5cbiAgICAgICAgLy8gVXNlIGludGVyaW1fYXBwL3RlbXBsYXRlcyBmb3IgaW50ZXJpbSwgc2hhcmVkIHRlbXBsYXRlcy8gZm9yIGV2ZXJ5dGhpbmcgZWxzZVxuICAgICAgICBjb25zdCB0ZW1wbGF0ZURpciA9IHJlcG9ydFR5cGUgPT09ICdpbnRlcmltJyA/IGdldEludGVyaW1UZW1wbGF0ZURpcigpIDogZ2V0VGVtcGxhdGVEaXIoKTtcbiAgICAgICAgY29uc3QgZ2VuZXJhdG9yID0gbmV3IFJlcG9ydEdlbmVyYXRvcih7XG4gICAgICAgICAgdGVtcGxhdGVEaXIsXG4gICAgICAgICAgaGVhZGxlc3M6IHRydWVcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgdGVtcGxhdGUgPSByZXFUZW1wbGF0ZSB8fCAocmVwb3J0VHlwZSA9PT0gJ2ludGVyaW0nID8gJ3JlcG9ydF9pbnRlcmltJyA6ICdyZXBvcnQtY29tcHJlaGVuc2l2ZS1yZWZhY3RvcmVkJyk7XG4gICAgICAgIGNvbnN0IG91dHB1dE5hbWUgPSByZXBvcnRUeXBlID09PSAnaW50ZXJpbScgPyBgJHt3ZXRMYWJEYXRhLnByb2plY3RfaWQgfHwgJ05HUyd9X2ludGVyaW1fcmVwb3J0YCA6IGAke3dldExhYkRhdGEucHJvamVjdF9pZCB8fCAnTkdTJ31fcmVwb3J0YDtcblxuICAgICAgICBjb25zdCByZXN1bHQgPSBhd2FpdCBnZW5lcmF0b3IuZ2VuZXJhdGUoe1xuICAgICAgICAgIGlucHV0RGlyOiBwcm9qZWN0UGF0aCxcbiAgICAgICAgICBvdXRwdXROYW1lLFxuICAgICAgICAgIGZvcm1hdHM6IGZvcm1hdHMgfHwgWydodG1sJywgJ3BkZicsICdkb2N4J10sXG4gICAgICAgICAgdGVtcGxhdGUsXG4gICAgICAgICAgZW1iZWRJbWFnZXM6IHRydWVcbiAgICAgICAgfSk7XG5cbiAgICAgICAgYXdhaXQgZ2VuZXJhdG9yLmNsb3NlKCk7XG5cbiAgICAgICAgLy8gQXJjaGl2ZSBJbnRlcmltIFJlcG9ydHMgdG8gUGVybWFuZW50IFN0b3JhZ2VcbiAgICAgICAgaWYgKHJlcG9ydFR5cGUgPT09ICdpbnRlcmltJykge1xuICAgICAgICAgIGNvbnN0IHNlcnZpY2VUeXBlID0gKHdldExhYkRhdGEuc2VydmljZV90eXBlIHx8ICdVbmtub3duX1NlcnZpY2UnKS5yZXBsYWNlKC9bXmEtekEtWjAtOV8tXS9nLCAnXycpO1xuICAgICAgICAgIGNvbnN0IG5nc0lkID0gKHdldExhYkRhdGEucHJvamVjdF9pZCB8fCAnVW5rbm93bl9OR1NfSUQnKS5yZXBsYWNlKC9bXmEtekEtWjAtOV8tXS9nLCAnXycpO1xuICAgICAgICAgIGNvbnN0IHN0b3JhZ2VEaXIgPSBwYXRoLmpvaW4oUEFDS0FHRV9ST09ULCAnc3RvcmFnZScsICdpbnRlcmltX3JlcG9ydHMnLCBzZXJ2aWNlVHlwZSwgbmdzSWQpO1xuICAgICAgICAgIGF3YWl0IGZzLmVuc3VyZURpcihzdG9yYWdlRGlyKTtcblxuICAgICAgICAgIGZvciAoY29uc3QgZiBvZiByZXN1bHQuZmlsZXMpIHtcbiAgICAgICAgICAgIGNvbnN0IGRlc3QgPSBwYXRoLmpvaW4oc3RvcmFnZURpciwgcGF0aC5iYXNlbmFtZShmLnBhdGgpKTtcbiAgICAgICAgICAgIGF3YWl0IGZzLmNvcHkoZi5wYXRoLCBkZXN0LCB7IG92ZXJ3cml0ZTogdHJ1ZSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBEZXRlY3QgaWYgdGhpcyB3YXMgYSB3ZWItdXBsb2FkZWQgcHJvamVjdFxuICAgICAgICBjb25zdCB1cGxvYWRlZEJhc2UgPSBwYXRoLmpvaW4oUEFDS0FHRV9ST09ULCAnc2NyYXRjaCcsICd1cGxvYWRlZF9wcm9qZWN0Jyk7XG4gICAgICAgIGNvbnN0IGlzV2ViVXBsb2FkID0gcHJvamVjdFBhdGguc3RhcnRzV2l0aCh1cGxvYWRlZEJhc2UpO1xuXG4gICAgICAgIC8vIEFsd2F5cyBnZW5lcmF0ZSBkb3dubG9hZCBVUkxzIHNvIHVzZXJzIGNhbiByZXRyaWV2ZSByZXBvcnQgZmlsZXMgdmlhIGJyb3dzZXIgaW4gYWxsIG1vZGVzXG4gICAgICAgIGNvbnN0IGZpbGVzV2l0aERvd25sb2FkID0gcmVzdWx0LmZpbGVzLm1hcCgoZjogeyBwYXRoOiBzdHJpbmc7IHNpemU6IG51bWJlciB9KSA9PiAoe1xuICAgICAgICAgIC4uLmYsXG4gICAgICAgICAgZG93bmxvYWRVcmw6IGAvYXBpL2Rvd25sb2FkLXJlcG9ydD9wYXRoPSR7ZW5jb2RlVVJJQ29tcG9uZW50KGYucGF0aCl9YFxuICAgICAgICB9KSk7XG5cbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IHRydWUsIGZpbGVzOiBmaWxlc1dpdGhEb3dubG9hZCwgaXNXZWJVcGxvYWQgfSkpO1xuICAgICAgfSBjYXRjaCAoZXJyOiBhbnkpIHtcbiAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogZXJyLm1lc3NhZ2UgfSkpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL2FyY2hpdmUvaW50ZXJpbScpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHN0b3JhZ2VEaXIgPSBwYXRoLmpvaW4oUEFDS0FHRV9ST09ULCAnc3RvcmFnZScsICdpbnRlcmltX3JlcG9ydHMnKTtcbiAgICAgICAgaWYgKCEoYXdhaXQgZnMucGF0aEV4aXN0cyhzdG9yYWdlRGlyKSkpIHtcbiAgICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgc3VjY2VzczogdHJ1ZSwgYXJjaGl2ZTogW10gfSkpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IHNlcnZpY2VzID0gYXdhaXQgZnMucmVhZGRpcihzdG9yYWdlRGlyKTtcbiAgICAgICAgY29uc3QgYXJjaGl2ZSA9IFtdO1xuXG4gICAgICAgIGZvciAoY29uc3Qgc2VydmljZSBvZiBzZXJ2aWNlcykge1xuICAgICAgICAgIGNvbnN0IHNlcnZpY2VQYXRoID0gcGF0aC5qb2luKHN0b3JhZ2VEaXIsIHNlcnZpY2UpO1xuICAgICAgICAgIGNvbnN0IHN0YXQgPSBhd2FpdCBmcy5zdGF0KHNlcnZpY2VQYXRoKTtcbiAgICAgICAgICBpZiAoc3RhdC5pc0RpcmVjdG9yeSgpKSB7XG4gICAgICAgICAgICBjb25zdCBuZ3NJZHMgPSBhd2FpdCBmcy5yZWFkZGlyKHNlcnZpY2VQYXRoKTtcbiAgICAgICAgICAgIGZvciAoY29uc3QgbmdzSWQgb2YgbmdzSWRzKSB7XG4gICAgICAgICAgICAgIGNvbnN0IG5nc0lkUGF0aCA9IHBhdGguam9pbihzZXJ2aWNlUGF0aCwgbmdzSWQpO1xuICAgICAgICAgICAgICBjb25zdCBuZ3NTdGF0ID0gYXdhaXQgZnMuc3RhdChuZ3NJZFBhdGgpO1xuICAgICAgICAgICAgICBpZiAobmdzU3RhdC5pc0RpcmVjdG9yeSgpKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgZmlsZXMgPSBhd2FpdCBmcy5yZWFkZGlyKG5nc0lkUGF0aCk7XG4gICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgY29uc3QgZmlsZUxpc3QgPSBbXTtcbiAgICAgICAgICAgICAgICBmb3IgKGNvbnN0IGZpbGUgb2YgZmlsZXMpIHtcbiAgICAgICAgICAgICAgICAgIGNvbnN0IGZpbGVQYXRoID0gcGF0aC5qb2luKG5nc0lkUGF0aCwgZmlsZSk7XG4gICAgICAgICAgICAgICAgICBjb25zdCBmU3RhdCA9IGF3YWl0IGZzLnN0YXQoZmlsZVBhdGgpO1xuICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgICAvLyBGb3JtYXQgU2l6ZVxuICAgICAgICAgICAgICAgICAgbGV0IHNpemVTdHIgPSAnJztcbiAgICAgICAgICAgICAgICAgIGlmIChmU3RhdC5zaXplID4gMTAyNCAqIDEwMjQpIHtcbiAgICAgICAgICAgICAgICAgICAgc2l6ZVN0ciA9IChmU3RhdC5zaXplIC8gKDEwMjQgKiAxMDI0KSkudG9GaXhlZCgxKSArICcgTUInO1xuICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgc2l6ZVN0ciA9IE1hdGgucm91bmQoZlN0YXQuc2l6ZSAvIDEwMjQpICsgJyBLQic7XG4gICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgIC8vIEZvcm1hdCBEYXRlIChZWVlZLU1NLUREIEhIOm1tKVxuICAgICAgICAgICAgICAgICAgY29uc3QgZCA9IGZTdGF0Lm10aW1lO1xuICAgICAgICAgICAgICAgICAgY29uc3QgcGFkID0gKG46IG51bWJlcikgPT4gbi50b1N0cmluZygpLnBhZFN0YXJ0KDIsICcwJyk7XG4gICAgICAgICAgICAgICAgICBjb25zdCBkYXRlU3RyID0gYCR7ZC5nZXRGdWxsWWVhcigpfS0ke3BhZChkLmdldE1vbnRoKCkrMSl9LSR7cGFkKGQuZ2V0RGF0ZSgpKX0gJHtwYWQoZC5nZXRIb3VycygpKX06JHtwYWQoZC5nZXRNaW51dGVzKCkpfWA7XG5cbiAgICAgICAgICAgICAgICAgIGZpbGVMaXN0LnB1c2goe1xuICAgICAgICAgICAgICAgICAgICBuYW1lOiBmaWxlLFxuICAgICAgICAgICAgICAgICAgICBwYXRoOiBmaWxlUGF0aCxcbiAgICAgICAgICAgICAgICAgICAgc2l6ZTogc2l6ZVN0cixcbiAgICAgICAgICAgICAgICAgICAgZGF0ZTogZGF0ZVN0cixcbiAgICAgICAgICAgICAgICAgICAgZG93bmxvYWRVcmw6IGAvYXBpL2Rvd25sb2FkLXJlcG9ydD9wYXRoPSR7ZW5jb2RlVVJJQ29tcG9uZW50KGZpbGVQYXRoKX1gXG4gICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgYXJjaGl2ZS5wdXNoKHtcbiAgICAgICAgICAgICAgICAgIHNlcnZpY2UsXG4gICAgICAgICAgICAgICAgICBuZ3NJZCxcbiAgICAgICAgICAgICAgICAgIGZpbGVzOiBmaWxlTGlzdFxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiB0cnVlLCBhcmNoaXZlIH0pKTtcbiAgICAgIH0gY2F0Y2ggKGVycjogYW55KSB7XG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci5tZXNzYWdlIH0pKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGF0aG5hbWUgPT09ICcvYXBpL2Rvd25sb2FkLXJlcG9ydCcpIHtcbiAgICAgIGNvbnN0IGZpbGVQYXRoID0gdXJsLnNlYXJjaFBhcmFtcy5nZXQoJ3BhdGgnKSBhcyBzdHJpbmc7XG4gICAgICBpZiAoIWZpbGVQYXRoIHx8ICEoYXdhaXQgZnMucGF0aEV4aXN0cyhmaWxlUGF0aCkpKSB7XG4gICAgICAgIHJlcy53cml0ZUhlYWQoNDA0KTtcbiAgICAgICAgcmVzLmVuZCgnRmlsZSBub3QgZm91bmQnKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBleHQgPSBwYXRoLmV4dG5hbWUoZmlsZVBhdGgpLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIGNvbnN0IGNvbnRlbnRUeXBlczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgICAgICAnLnBkZic6ICdhcHBsaWNhdGlvbi9wZGYnLFxuICAgICAgICAgICcuZG9jeCc6ICdhcHBsaWNhdGlvbi92bmQub3BlbnhtbGZvcm1hdHMtb2ZmaWNlZG9jdW1lbnQud29yZHByb2Nlc3NpbmdtbC5kb2N1bWVudCcsXG4gICAgICAgICAgJy5odG1sJzogJ3RleHQvaHRtbCcsXG4gICAgICAgICAgJy5qc29uJzogJ2FwcGxpY2F0aW9uL2pzb24nXG4gICAgICAgIH07XG4gICAgICAgIGNvbnN0IGNvbnRlbnRUeXBlID0gY29udGVudFR5cGVzW2V4dF0gfHwgJ2FwcGxpY2F0aW9uL29jdGV0LXN0cmVhbSc7XG4gICAgICAgIFxuICAgICAgICBjb25zdCBmaWxlQnVmZmVyID0gYXdhaXQgZnMucmVhZEZpbGUoZmlsZVBhdGgpO1xuICAgICAgICByZXMud3JpdGVIZWFkKDIwMCwge1xuICAgICAgICAgICdDb250ZW50LVR5cGUnOiBjb250ZW50VHlwZSxcbiAgICAgICAgICAnQ29udGVudC1EaXNwb3NpdGlvbic6IGBhdHRhY2htZW50OyBmaWxlbmFtZT1cIiR7cGF0aC5iYXNlbmFtZShmaWxlUGF0aCl9XCJgXG4gICAgICAgIH0pO1xuICAgICAgICByZXMuZW5kKGZpbGVCdWZmZXIpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIHJlcy53cml0ZUhlYWQoNTAwKTtcbiAgICAgICAgcmVzLmVuZCgnRXJyb3IgcmVhZGluZyBmaWxlJyk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgcmVzLndyaXRlSGVhZCg0MDQsIHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9KTtcbiAgfSBjYXRjaCAoZXJyOiBhbnkpIHtcbiAgICBjb25zb2xlLmVycm9yKCdBUEkgRXJyb3I6JywgZXJyKTtcbiAgICByZXMud3JpdGVIZWFkKDUwMCwgeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0pO1xuICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBlcnJvcjogZXJyLm1lc3NhZ2UgfSkpO1xuICB9XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1xcXFxyZXBvcnRHZW5lcmF0b3IudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL3Bvb2phL0RvY3VtZW50cy9ub2RyZXBvcnQvc3JjL3JlcG9ydEdlbmVyYXRvci50c1wiO2ltcG9ydCB7IGxhdW5jaCwgQnJvd3NlciB9IGZyb20gJ3B1cHBldGVlcic7XG5pbXBvcnQgZWpzIGZyb20gJ2Vqcyc7XG5pbXBvcnQgZnMgZnJvbSAnZnMtZXh0cmEnO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5pbXBvcnQge1xuICBEb2N1bWVudCxcbiAgUGFyYWdyYXBoLFxuICBQYWNrZXIsXG4gIEFsaWdubWVudFR5cGUsXG4gIEhlYWRpbmdMZXZlbCxcbiAgVGV4dFJ1bixcbiAgVGFibGUsXG4gIFRhYmxlUm93LFxuICBUYWJsZUNlbGwsXG4gIEJvcmRlclN0eWxlLFxuICBXaWR0aFR5cGUsXG4gIEltYWdlUnVuLFxuICBQYWdlQnJlYWssXG4gIEhlYWRlcixcbiAgRm9vdGVyLFxuICBTaW1wbGVGaWVsZCxcbiAgVGFibGVPZkNvbnRlbnRzXG59IGZyb20gJ2RvY3gnO1xuaW1wb3J0IGNoYWxrIGZyb20gJ2NoYWxrJztcbmltcG9ydCBvcmEgZnJvbSAnb3JhJztcbmltcG9ydCB7IHBhcnNlUHJvamVjdERhdGEsIFByb2plY3REYXRhIH0gZnJvbSAnLi9kYXRhUGFyc2VyLmpzJztcbmltcG9ydCB7IGVtYmVkQXNzZXRzSW5EYXRhLCBjb21wcmVzc1Bsb3REYXRhIH0gZnJvbSAnLi9lbWJlZEFzc2V0cy5qcyc7XG5pbXBvcnQgeyB0b1RlbXBsYXRlQ29udGV4dCB9IGZyb20gJy4vcmVwb3J0TW9kZWwuanMnO1xuaW1wb3J0IHsgREVGQVVMVF9URU1QTEFURSwgZ2V0VGVtcGxhdGVEaXIgfSBmcm9tICcuL3BhdGhzLmpzJztcblxuaW50ZXJmYWNlIEdlbmVyYXRvck9wdGlvbnMge1xuICB0ZW1wbGF0ZURpcj86IHN0cmluZztcbiAgaGVhZGxlc3M6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBHZW5lcmF0ZU9wdGlvbnMge1xuICBpbnB1dERpcjogc3RyaW5nO1xuICBvdXRwdXROYW1lOiBzdHJpbmc7XG4gIGZvcm1hdHM6IHN0cmluZ1tdO1xuICBtZXRhZGF0YT86IHtcbiAgICBwcm9qZWN0SWQ/OiBzdHJpbmc7XG4gICAgcGlOYW1lPzogc3RyaW5nO1xuICAgIGNsaWVudE5hbWU/OiBzdHJpbmc7XG4gICAgY2xpZW50X29yZz86IHN0cmluZztcbiAgICBsb2dvPzogc3RyaW5nO1xuICAgIHJlZmVyZW5jZV9vcmdhbmlzbT86IHN0cmluZztcbiAgICByZXBvcnRfZGF0ZT86IHN0cmluZztcbiAgICBkYXRlPzogc3RyaW5nO1xuICAgIGRnZU1ldGhvZD86IHN0cmluZztcbiAgICB0aGVtZT86ICdsaWdodCcgfCAnZGFyayc7XG4gIH07XG4gIHRlbXBsYXRlPzogc3RyaW5nO1xuICBlbWJlZEltYWdlcz86IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBHZW5lcmF0ZVJlc3VsdCB7XG4gIGZpbGVzOiBBcnJheTx7IHBhdGg6IHN0cmluZzsgc2l6ZTogbnVtYmVyIH0+O1xuICBkdXJhdGlvbjogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgUmVwb3J0R2VuZXJhdG9yIHtcbiAgcHJpdmF0ZSBvcHRpb25zOiBHZW5lcmF0b3JPcHRpb25zO1xuICBwcml2YXRlIGJyb3dzZXI6IEJyb3dzZXIgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcihvcHRpb25zOiBHZW5lcmF0b3JPcHRpb25zKSB7XG4gICAgdGhpcy5vcHRpb25zID0ge1xuICAgICAgdGVtcGxhdGVEaXI6IG9wdGlvbnMudGVtcGxhdGVEaXIgPz8gZ2V0VGVtcGxhdGVEaXIoKSxcbiAgICAgIGhlYWRsZXNzOiBvcHRpb25zLmhlYWRsZXNzXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgcmVzb2x2ZVRlbXBsYXRlTG9jYXRpb24odGVtcGxhdGVOYW1lOiBzdHJpbmcsIHRlbXBsYXRlRGlyOiBzdHJpbmcpOiBQcm9taXNlPHsgdGVtcGxhdGVEaXI6IHN0cmluZzsgdGVtcGxhdGVOYW1lOiBzdHJpbmcgfT4ge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWROYW1lID0gdGVtcGxhdGVOYW1lLnJlcGxhY2UoL1xcLmVqcyQvaSwgJycpO1xuICAgIGNvbnN0IHJvb3RUZW1wbGF0ZURpciA9IGdldFRlbXBsYXRlRGlyKCk7XG4gICAgY29uc3QgbW9kdWxhclRlbXBsYXRlRGlyID0gcGF0aC5qb2luKHJvb3RUZW1wbGF0ZURpciwgJ2ZpbGVzJyk7XG5cbiAgICBjb25zdCBjYW5kaWRhdGVEaXJzID0gW1xuICAgICAgbW9kdWxhclRlbXBsYXRlRGlyLFxuICAgICAgdGVtcGxhdGVEaXIsXG4gICAgICByb290VGVtcGxhdGVEaXJcbiAgICBdLmZpbHRlcigoZGlyLCBpbmRleCwgYXJyKSA9PiBkaXIgJiYgYXJyLmluZGV4T2YoZGlyKSA9PT0gaW5kZXgpO1xuXG4gICAgY29uc3QgY2FuZGlkYXRlTmFtZXMgPSBbbm9ybWFsaXplZE5hbWVdO1xuXG4gICAgZm9yIChjb25zdCBkaXIgb2YgY2FuZGlkYXRlRGlycykge1xuICAgICAgZm9yIChjb25zdCBuYW1lIG9mIGNhbmRpZGF0ZU5hbWVzKSB7XG4gICAgICAgIGNvbnN0IHRlbXBsYXRlUGF0aCA9IHBhdGguam9pbihkaXIsIGAke25hbWV9LmVqc2ApO1xuICAgICAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyh0ZW1wbGF0ZVBhdGgpKSB7XG4gICAgICAgICAgcmV0dXJuIHsgdGVtcGxhdGVEaXI6IGRpciwgdGVtcGxhdGVOYW1lOiBuYW1lIH07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4geyB0ZW1wbGF0ZURpciwgdGVtcGxhdGVOYW1lOiBub3JtYWxpemVkTmFtZSB9O1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoIXRoaXMuYnJvd3Nlcikge1xuICAgICAgY29uc3QgcGF0aHMgPSBbXG4gICAgICAgICdDOlxcXFxQcm9ncmFtIEZpbGVzXFxcXEdvb2dsZVxcXFxDaHJvbWVcXFxcQXBwbGljYXRpb25cXFxcY2hyb21lLmV4ZScsXG4gICAgICAgICdDOlxcXFxQcm9ncmFtIEZpbGVzICh4ODYpXFxcXEdvb2dsZVxcXFxDaHJvbWVcXFxcQXBwbGljYXRpb25cXFxcY2hyb21lLmV4ZScsXG4gICAgICAgICdDOlxcXFxQcm9ncmFtIEZpbGVzICh4ODYpXFxcXE1pY3Jvc29mdFxcXFxFZGdlXFxcXEFwcGxpY2F0aW9uXFxcXG1zZWRnZS5leGUnLFxuICAgICAgXTtcbiAgICAgIFxuICAgICAgaWYgKHByb2Nlc3MuZW52LkxPQ0FMQVBQREFUQSkge1xuICAgICAgICBwYXRocy5wdXNoKHBhdGguam9pbihwcm9jZXNzLmVudi5MT0NBTEFQUERBVEEsICdHb29nbGVcXFxcQ2hyb21lXFxcXEFwcGxpY2F0aW9uXFxcXGNocm9tZS5leGUnKSk7XG4gICAgICB9XG4gICAgICBcbiAgICAgIGxldCBjaHJvbWVQYXRoOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG4gICAgICBmb3IgKGNvbnN0IHAgb2YgcGF0aHMpIHtcbiAgICAgICAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMocCkpIHtcbiAgICAgICAgICBjaHJvbWVQYXRoID0gcDtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBsYXVuY2hPcHRpb25zOiBhbnkgPSB7XG4gICAgICAgIGhlYWRsZXNzOiB0aGlzLm9wdGlvbnMuaGVhZGxlc3MsXG4gICAgICAgIGFyZ3M6IFsnLS1uby1zYW5kYm94JywgJy0tZGlzYWJsZS1zZXR1aWQtc2FuZGJveCcsICctLWFsbG93LWZpbGUtYWNjZXNzLWZyb20tZmlsZXMnXVxuICAgICAgfTtcblxuICAgICAgaWYgKGNocm9tZVBhdGgpIHtcbiAgICAgICAgbGF1bmNoT3B0aW9ucy5leGVjdXRhYmxlUGF0aCA9IGNocm9tZVBhdGg7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuYnJvd3NlciA9IGF3YWl0IGxhdW5jaChsYXVuY2hPcHRpb25zKTtcbiAgICB9XG4gIH1cblxuICBhc3luYyBjbG9zZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5icm93c2VyKSB7XG4gICAgICBhd2FpdCB0aGlzLmJyb3dzZXIuY2xvc2UoKTtcbiAgICAgIHRoaXMuYnJvd3NlciA9IG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZ2VuZXJhdGUob3B0aW9uczogR2VuZXJhdGVPcHRpb25zKTogUHJvbWlzZTxHZW5lcmF0ZVJlc3VsdD4ge1xuICAgIGNvbnN0IHN0YXJ0VGltZSA9IERhdGUubm93KCk7XG4gICAgY29uc3QgZmlsZXM6IEFycmF5PHsgcGF0aDogc3RyaW5nOyBzaXplOiBudW1iZXIgfT4gPSBbXTtcbiAgICBjb25zdCByZXF1ZXN0ZWRUZW1wbGF0ZSA9IG9wdGlvbnMudGVtcGxhdGUgfHwgREVGQVVMVF9URU1QTEFURTtcbiAgICBjb25zdCB0ZW1wbGF0ZURpciA9IHRoaXMub3B0aW9ucy50ZW1wbGF0ZURpciE7XG4gICAgY29uc3QgcmVzb2x2ZWRUZW1wbGF0ZSA9IGF3YWl0IHRoaXMucmVzb2x2ZVRlbXBsYXRlTG9jYXRpb24ocmVxdWVzdGVkVGVtcGxhdGUsIHRlbXBsYXRlRGlyKTtcbiAgICBjb25zdCB0ZW1wbGF0ZU5hbWUgPSByZXNvbHZlZFRlbXBsYXRlLnRlbXBsYXRlTmFtZTtcbiAgICBjb25zdCByZXNvbHZlZERpciA9IHJlc29sdmVkVGVtcGxhdGUudGVtcGxhdGVEaXI7XG5cbiAgICBjb25zdCBuZWVkc1BkZiA9IG9wdGlvbnMuZm9ybWF0cy5pbmNsdWRlcygncGRmJyk7XG4gICAgY29uc3Qgc3Bpbm5lciA9IG9yYSgnQW5hbHl6aW5nIHByb2plY3Qgc3RydWN0dXJlLi4uJykuc3RhcnQoKTtcblxuICAgIHRyeSB7XG4gICAgICBzcGlubmVyLnRleHQgPSAnUGFyc2luZyBwcm9qZWN0IHN0cnVjdHVyZSBhbmQgZGF0YSBmaWxlcy4uLic7XG4gICAgICBsZXQgcHJvamVjdERhdGEgPSBhd2FpdCBwYXJzZVByb2plY3REYXRhKG9wdGlvbnMuaW5wdXREaXIsIG9wdGlvbnMubWV0YWRhdGEsIG9wdGlvbnMudGVtcGxhdGUpO1xuICAgICAgXG4gICAgICBpZiAob3B0aW9ucy5lbWJlZEltYWdlcyAhPT0gZmFsc2UpIHtcbiAgICAgICAgc3Bpbm5lci50ZXh0ID0gJ0VtYmVkZGluZyBhc3NldHMgaW4gcmVwb3J0IGRhdGEgKHRoaXMgbWF5IHRha2UgYSB3aGlsZSkuLi4nO1xuICAgICAgICBwcm9qZWN0RGF0YSA9IGF3YWl0IGVtYmVkQXNzZXRzSW5EYXRhKHByb2plY3REYXRhLCBvcHRpb25zLmlucHV0RGlyKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgdGVtcGxhdGVDb250ZXh0ID0gdG9UZW1wbGF0ZUNvbnRleHQocHJvamVjdERhdGEpO1xuICAgICAgLy8gTXVsdGlRQyB0ZW1wbGF0ZSBleHRyYXMgXHUyMDEzIG9ubHkgaW5qZWN0ZWQgd2hlbiB1c2luZyBhIG11bHRpcWNfKiB0ZW1wbGF0ZVxuICAgICAgaWYgKHRlbXBsYXRlTmFtZS5zdGFydHNXaXRoKCdtdWx0aXFjXycpKSB7XG4gICAgICAgIGNvbnN0IHRoZW1lID0gKG9wdGlvbnMgYXMgYW55KS5tZXRhZGF0YT8udGhlbWUgfHwgJ2RhcmsnO1xuICAgICAgICAodGVtcGxhdGVDb250ZXh0IGFzIGFueSkudGhlbWUgPSB0aGVtZTtcbiAgICAgICAgdGVtcGxhdGVDb250ZXh0Lm1xY19jb21wcmVzc2VkX3Bsb3RkYXRhID0gYXdhaXQgY29tcHJlc3NQbG90RGF0YShwcm9qZWN0RGF0YSk7XG4gICAgICAgICh0ZW1wbGF0ZUNvbnRleHQgYXMgYW55KS5tcWNfY29uZmlnID0ge1xuICAgICAgICAgIHRlbXBsYXRlX2RhcmtfbW9kZTogdGhlbWUgPT09ICdkYXJrJyxcbiAgICAgICAgICB0aXRsZTogcHJvamVjdERhdGEucHJvamVjdF9pZCB8fCAnTkdTIFJlcG9ydCdcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICAgIHNwaW5uZXIudGV4dCA9IGBMb2FkaW5nIHRlbXBsYXRlOiAke3RlbXBsYXRlTmFtZX0uLi5gO1xuXG4gICAgICBjb25zdCB0ZW1wbGF0ZVBhdGggPSBwYXRoLmpvaW4ocmVzb2x2ZWREaXIsIGAke3RlbXBsYXRlTmFtZX0uZWpzYCk7XG4gICAgICBpZiAoIShhd2FpdCBmcy5wYXRoRXhpc3RzKHRlbXBsYXRlUGF0aCkpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgVGVtcGxhdGUgbm90IGZvdW5kOiAke3RlbXBsYXRlUGF0aH1gKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgdGVtcGxhdGVDb250ZW50ID0gYXdhaXQgZnMucmVhZEZpbGUodGVtcGxhdGVQYXRoLCAndXRmLTgnKTtcbiAgICAgIHNwaW5uZXIudGV4dCA9ICdSZW5kZXJpbmcgSFRNTCBjb250ZW50Li4uJztcbiAgICAgIGNvbnN0IGh0bWwgPSBlanMucmVuZGVyKHRlbXBsYXRlQ29udGVudCwgdGVtcGxhdGVDb250ZXh0LCB7IGZpbGVuYW1lOiB0ZW1wbGF0ZVBhdGggfSk7XG5cbiAgICAgIGNvbnN0IGh0bWxQYXRoID0gcGF0aC5qb2luKG9wdGlvbnMuaW5wdXREaXIsIGAke29wdGlvbnMub3V0cHV0TmFtZX0uaHRtbGApO1xuICAgICAgaWYgKG9wdGlvbnMuZm9ybWF0cy5pbmNsdWRlcygnaHRtbCcpKSB7XG4gICAgICAgIHNwaW5uZXIudGV4dCA9IGBXcml0aW5nIEhUTUwgcmVwb3J0IHRvOiAke2h0bWxQYXRofWA7XG4gICAgICAgIGF3YWl0IGZzLndyaXRlRmlsZShodG1sUGF0aCwgaHRtbCwgJ3V0Zi04Jyk7XG4gICAgICAgIGNvbnN0IHN0YXRzID0gYXdhaXQgZnMuc3RhdChodG1sUGF0aCk7XG4gICAgICAgIGZpbGVzLnB1c2goeyBwYXRoOiBodG1sUGF0aCwgc2l6ZTogc3RhdHMuc2l6ZSB9KTtcbiAgICAgIH1cblxuICAgICAgaWYgKG5lZWRzUGRmKSB7XG4gICAgICAgIHNwaW5uZXIudGV4dCA9ICdDb252ZXJ0aW5nIHRvIFBERiAobGF1bmNoaW5nIGJyb3dzZXIpLi4uJztcbiAgICAgICAgYXdhaXQgdGhpcy5pbml0KCk7XG4gICAgICAgIGNvbnN0IHBkZlBhdGggPSBwYXRoLmpvaW4ob3B0aW9ucy5pbnB1dERpciwgYCR7b3B0aW9ucy5vdXRwdXROYW1lfS5wZGZgKTtcbiAgICAgICAgYXdhaXQgdGhpcy5nZW5lcmF0ZVBERihodG1sLCBwZGZQYXRoLCBvcHRpb25zLmlucHV0RGlyKTtcbiAgICAgICAgY29uc3Qgc3RhdHMgPSBhd2FpdCBmcy5zdGF0KHBkZlBhdGgpO1xuICAgICAgICBmaWxlcy5wdXNoKHsgcGF0aDogcGRmUGF0aCwgc2l6ZTogc3RhdHMuc2l6ZSB9KTtcbiAgICAgIH1cblxuICAgICAgaWYgKG9wdGlvbnMuZm9ybWF0cy5pbmNsdWRlcygnZG9jeCcpKSB7XG4gICAgICAgIHNwaW5uZXIudGV4dCA9ICdHZW5lcmF0aW5nIFdvcmQgZG9jdW1lbnQuLi4nO1xuICAgICAgICBjb25zdCBkb2N4UGF0aCA9IHBhdGguam9pbihvcHRpb25zLmlucHV0RGlyLCBgJHtvcHRpb25zLm91dHB1dE5hbWV9LmRvY3hgKTtcbiAgICAgICAgYXdhaXQgdGhpcy5nZW5lcmF0ZURPQ1gocHJvamVjdERhdGEsIGRvY3hQYXRoLCB0ZW1wbGF0ZU5hbWUpO1xuICAgICAgICBjb25zdCBzdGF0cyA9IGF3YWl0IGZzLnN0YXQoZG9jeFBhdGgpO1xuICAgICAgICBmaWxlcy5wdXNoKHsgcGF0aDogZG9jeFBhdGgsIHNpemU6IHN0YXRzLnNpemUgfSk7XG4gICAgICB9XG5cbiAgICAgIHNwaW5uZXIuc3VjY2VlZCgnUmVwb3J0IGdlbmVyYXRpb24gY29tcGxldGUhJyk7XG4gICAgICByZXR1cm4geyBmaWxlcywgZHVyYXRpb246IERhdGUubm93KCkgLSBzdGFydFRpbWUgfTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgc3Bpbm5lci5mYWlsKCdSZXBvcnQgZ2VuZXJhdGlvbiBmYWlsZWQnKTtcbiAgICAgIHRocm93IGVycm9yO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZ2VuZXJhdGVQREYoaHRtbDogc3RyaW5nLCBvdXRwdXRQYXRoOiBzdHJpbmcsIGJhc2VQYXRoOiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoIXRoaXMuYnJvd3NlcikgdGhyb3cgbmV3IEVycm9yKCdCcm93c2VyIG5vdCBpbml0aWFsaXplZCcpO1xuXG4gICAgY29uc3QgcGFnZSA9IGF3YWl0IHRoaXMuYnJvd3Nlci5uZXdQYWdlKCk7XG4gICAgcGFnZS5zZXREZWZhdWx0VGltZW91dCgxODAwMDApO1xuICAgIHBhZ2Uuc2V0RGVmYXVsdE5hdmlnYXRpb25UaW1lb3V0KDE4MDAwMCk7XG5cbiAgICBhd2FpdCBwYWdlLnNldFZpZXdwb3J0KHtcbiAgICAgIHdpZHRoOiAxMjAwLFxuICAgICAgaGVpZ2h0OiA4MDAsXG4gICAgICBkZXZpY2VTY2FsZUZhY3RvcjogMlxuICAgIH0pO1xuICAgIGNvbnN0IHRlbXBIdG1sUGF0aCA9IHBhdGguam9pbihiYXNlUGF0aCwgYC5uZ3MtcmVwb3J0LXRlbXAtJHtEYXRlLm5vdygpfS5odG1sYCk7XG5cbiAgICB0cnkge1xuICAgICAgYXdhaXQgZnMud3JpdGVGaWxlKHRlbXBIdG1sUGF0aCwgaHRtbCwgJ3V0Zi04Jyk7XG4gICAgICBjb25zdCBmaWxlVXJsID0gYGZpbGU6Ly8vJHt0ZW1wSHRtbFBhdGgucmVwbGFjZSgvXFxcXC9nLCAnLycpfWA7XG5cbiAgICAgIGF3YWl0IHBhZ2UuZ290byhmaWxlVXJsLCB7XG4gICAgICAgIHdhaXRVbnRpbDogWydsb2FkJywgJ2RvbWNvbnRlbnRsb2FkZWQnXSxcbiAgICAgICAgdGltZW91dDogMTgwMDAwXG4gICAgICB9KTtcblxuICAgICAgYXdhaXQgcGFnZS53YWl0Rm9yRnVuY3Rpb24oJ2RvY3VtZW50LmZvbnRzLnJlYWR5JywgeyB0aW1lb3V0OiAxNTAwMCB9KS5jYXRjaCgoKSA9PiB7fSk7XG5cbiAgICAgIGF3YWl0IHBhZ2UuZXZhbHVhdGUoYCgoKSA9PiB7XG4gICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnY2FudmFzJykuZm9yRWFjaCgoY2FudmFzKSA9PiB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgZGF0YVVybCA9IGNhbnZhcy50b0RhdGFVUkwoJ2ltYWdlL3BuZycpO1xuICAgICAgICAgICAgICAgIGNvbnN0IGltZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2ltZycpO1xuICAgICAgICAgICAgICAgIGltZy5zcmMgPSBkYXRhVXJsO1xuICAgICAgICAgICAgICAgIGltZy5zdHlsZS5tYXhXaWR0aCA9ICcxMDAlJztcbiAgICAgICAgICAgICAgICBpbWcuc3R5bGUuaGVpZ2h0ID0gJ2F1dG8nO1xuICAgICAgICAgICAgICAgIGlmIChjYW52YXMucGFyZW50Tm9kZSkgY2FudmFzLnBhcmVudE5vZGUucmVwbGFjZUNoaWxkKGltZywgY2FudmFzKTtcbiAgICAgICAgICAgICAgfSBjYXRjaCAoZSkge31cbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgIH0sIDE1MDApO1xuICAgICAgICB9KTtcbiAgICAgIH0pKClgKTtcblxuICAgICAgYXdhaXQgbmV3IFByb21pc2UoKHIpID0+IHNldFRpbWVvdXQociwgMTAwMCkpO1xuXG4gICAgICBhd2FpdCBwYWdlLnBkZih7XG4gICAgICAgIHBhdGg6IG91dHB1dFBhdGgsXG4gICAgICAgIGZvcm1hdDogJ0E0JyxcbiAgICAgICAgcHJpbnRCYWNrZ3JvdW5kOiB0cnVlLFxuICAgICAgICBwcmVmZXJDU1NQYWdlU2l6ZTogdHJ1ZSxcbiAgICAgICAgdGltZW91dDogMTgwMDAwLFxuICAgICAgICBtYXJnaW46IHsgdG9wOiAnMjBtbScsIHJpZ2h0OiAnMTVtbScsIGJvdHRvbTogJzIwbW0nLCBsZWZ0OiAnMTVtbScgfSxcbiAgICAgICAgZGlzcGxheUhlYWRlckZvb3RlcjogdHJ1ZSxcbiAgICAgICAgaGVhZGVyVGVtcGxhdGU6ICc8ZGl2PjwvZGl2PicsXG4gICAgICAgIGZvb3RlclRlbXBsYXRlOlxuICAgICAgICAgICc8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjlweDt0ZXh0LWFsaWduOmNlbnRlcjt3aWR0aDoxMDAlO2NvbG9yOiM2NjY7Zm9udC1mYW1pbHk6R2VvcmdpYSxzZXJpZjtcIj5QYWdlIDxzcGFuIGNsYXNzPVwicGFnZU51bWJlclwiPjwvc3Bhbj4gb2YgPHNwYW4gY2xhc3M9XCJ0b3RhbFBhZ2VzXCI+PC9zcGFuPjwvZGl2PidcbiAgICAgIH0pO1xuICAgIH0gZmluYWxseSB7XG4gICAgICBhd2FpdCBwYWdlLmNsb3NlKCk7XG4gICAgICBhd2FpdCBmcy5yZW1vdmUodGVtcEh0bWxQYXRoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBnZW5lcmF0ZURPQ1goZGF0YTogUHJvamVjdERhdGEsIG91dHB1dFBhdGg6IHN0cmluZywgdGVtcGxhdGVOYW1lPzogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgY2hpbGRyZW46IGFueVtdID0gW107XG4gICAgY29uc3Qgd2wgPSAoZGF0YS5zdGF0aWNfc25pcHBldHMgYXMgYW55KT8ud2V0X2xhYiB8fCB7fTtcblxuICAgIC8vIDEuIENvdmVyIFBhZ2VcbiAgICBjb25zdCBjb3ZlckVsZW1lbnRzID0gY3JlYXRlQ292ZXJQYWdlKGRhdGEsIHRlbXBsYXRlTmFtZSk7XG4gICAgY2hpbGRyZW4ucHVzaCguLi5jb3ZlckVsZW1lbnRzKTtcbiAgICBjaGlsZHJlbi5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBjaGlsZHJlbjogW25ldyBQYWdlQnJlYWsoKV0gfSkpO1xuXG4gICAgaWYgKHRlbXBsYXRlTmFtZSA9PT0gJ3JlcG9ydC1jb21wcmVoZW5zaXZlLXJlZmFjdG9yZWQnKSB7XG4gICAgICBjaGlsZHJlbi5wdXNoKC4uLmNyZWF0ZUNvbXByZWhlbnNpdmVUb2MoKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBjaGlsZHJlbjogW25ldyBQYWdlQnJlYWsoKV0gfSkpO1xuICAgIH1cblxuICAgIC8vIEhlbHBlciB0byBlbWJlZCBpbWFnZXMgaW4gcGFyYWdyYXBoc1xuICAgIGNvbnN0IGFkZEltYWdlSWZFeGlzdCA9IChpbWFnZVNyYz86IHN0cmluZywgd2lkdGggPSA0NTAsIGhlaWdodCA9IDMwMCk6IGJvb2xlYW4gPT4ge1xuICAgICAgaWYgKCFpbWFnZVNyYykgcmV0dXJuIGZhbHNlO1xuICAgICAgY29uc3QgaW1nSW5mbyA9IGdldEltYWdlQnVmZmVyQW5kVHlwZShpbWFnZVNyYyk7XG4gICAgICBpZiAoIWltZ0luZm8pIHJldHVybiBmYWxzZTtcblxuICAgICAgY2hpbGRyZW4ucHVzaChcbiAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkNFTlRFUixcbiAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgbmV3IEltYWdlUnVuKHtcbiAgICAgICAgICAgICAgZGF0YTogaW1nSW5mby5idWZmZXIsXG4gICAgICAgICAgICAgIHRyYW5zZm9ybWF0aW9uOiB7XG4gICAgICAgICAgICAgICAgd2lkdGgsXG4gICAgICAgICAgICAgICAgaGVpZ2h0XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgXSxcbiAgICAgICAgICBzcGFjaW5nOiB7IGJlZm9yZTogMTgwLCBhZnRlcjogMTgwIH1cbiAgICAgICAgfSlcbiAgICAgICk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9O1xuXG4gICAgLy8gQ29uZGl0aW9uYWwgcmVuZGVyIGJhc2VkIG9uIHRlbXBsYXRlTmFtZVxuICAgIGlmICh0ZW1wbGF0ZU5hbWUgPT09ICdyZXBvcnRfaW50ZXJpbScpIHtcbiAgICAgIC8vIElOVEVSSU0gUkVQT1JUIFNFQ1RJT05TIFdJVEggRk9STUFMIExBWU9VVCBtYXRjaGluZyByZXBvcnRfaW50ZXJpbS5lanNcbiAgICAgIFxuICAgICAgY29uc3QgaXNEbmEgPSAhIShkYXRhLnNlcnZpY2VfdHlwZSAmJiAoXG4gICAgICAgIGRhdGEuc2VydmljZV90eXBlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJzE2cycpIHx8IFxuICAgICAgICBkYXRhLnNlcnZpY2VfdHlwZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdkbmEnKSB8fCBcbiAgICAgICAgZGF0YS5zZXJ2aWNlX3R5cGUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcygnbWV0YWdlbm9tZScpIHx8XG4gICAgICAgIGRhdGEuc2VydmljZV90eXBlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ3dncycpIHx8XG4gICAgICAgIGRhdGEuc2VydmljZV90eXBlLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ2dlbm9tZScpXG4gICAgICApKTtcbiAgICAgIGNvbnN0IHNhbXBsZUxhYmVsID0gaXNEbmEgPyBcIkROQVwiIDogXCJSTkFcIjtcblxuICAgICAgLy8gMS4gVGFibGUgb2YgQ29udGVudHMgUGFnZSAoUGFnZSAyKVxuICAgICAgY2hpbGRyZW4ucHVzaChcbiAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgc3BhY2luZzogeyBiZWZvcmU6IDI0MCwgYWZ0ZXI6IDM2MCB9LFxuICAgICAgICAgIGJvcmRlcjoge1xuICAgICAgICAgICAgYm90dG9tOiB7XG4gICAgICAgICAgICAgIHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsXG4gICAgICAgICAgICAgIHNpemU6IDgsXG4gICAgICAgICAgICAgIGNvbG9yOiBcIjBGMjU0N1wiLFxuICAgICAgICAgICAgICBzcGFjZTogNlxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICAgICAgdGV4dDogXCJUYWJsZSBvZiBDb250ZW50c1wiLFxuICAgICAgICAgICAgICBib2xkOiB0cnVlLFxuICAgICAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgICAgICBzaXplOiAzMixcbiAgICAgICAgICAgICAgY29sb3I6IFwiMEYyNTQ3XCJcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgXVxuICAgICAgICB9KVxuICAgICAgKTtcblxuICAgICAgY29uc3QgcmVzdWx0c1RpdGxlID0gaXNEbmEgPyBcIlJlc3VsdHMgKEROQSBRQyAmIFF1Yml0KVwiIDogXCJSZXN1bHRzIChSTkEgUUMgJiBRdWJpdClcIjtcbiAgICAgIGNvbnN0IHRvY0l0ZW1zID0gW1xuICAgICAgICB7IG51bTogXCIxLlwiLCB0aXRsZTogXCJQcm9qZWN0IERldGFpbHMgJiBTYW1wbGUgRGV0YWlsc1wiLCBwYWdlOiBcIlBhZ2UgM1wiIH0sXG4gICAgICAgIHsgbnVtOiBcIjIuXCIsIHRpdGxlOiBcIk1ldGhvZHNcIiwgcGFnZTogXCJQYWdlIDRcIiB9LFxuICAgICAgICB7IG51bTogXCIzLlwiLCB0aXRsZTogcmVzdWx0c1RpdGxlLCBwYWdlOiBcIlBhZ2UgNVwiIH0sXG4gICAgICAgIHsgbnVtOiBcIjQuXCIsIHRpdGxlOiBcIkxpYnJhcnkgUUMgKFRhcGVTdGF0aW9uKVwiLCBwYWdlOiBcIlBhZ2UgNlwiIH0sXG4gICAgICAgIHsgbnVtOiBcIjUuXCIsIHRpdGxlOiBcIkNvbmNsdXNpb25zXCIsIHBhZ2U6IFwiUGFnZSA3XCIgfVxuICAgICAgXTtcblxuICAgICAgY29uc3QgdG9jVGFibGVSb3dzOiBUYWJsZVJvd1tdID0gdG9jSXRlbXMubWFwKChpdGVtKSA9PiB7XG4gICAgICAgIHJldHVybiBuZXcgVGFibGVSb3coe1xuICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICAgICAgd2lkdGg6IHsgc2l6ZTogNSwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICAgICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgICAgIHRvcDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJFREYwRjRcIiB9LFxuICAgICAgICAgICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICByaWdodDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIG1hcmdpbnM6IHsgdG9wOiAxMjAsIGJvdHRvbTogMTIwLCBsZWZ0OiA2MCwgcmlnaHQ6IDYwIH0sXG4gICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgICAgICBuZXcgVGV4dFJ1bih7IHRleHQ6IGl0ZW0ubnVtLCBib2xkOiB0cnVlLCBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLCBzaXplOiAyMCwgY29sb3I6IFwiMEYyNTQ3XCIgfSlcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIG5ldyBUYWJsZUNlbGwoe1xuICAgICAgICAgICAgICB3aWR0aDogeyBzaXplOiA4MCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICAgICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgICAgIHRvcDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJFREYwRjRcIiB9LFxuICAgICAgICAgICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICByaWdodDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIG1hcmdpbnM6IHsgdG9wOiAxMjAsIGJvdHRvbTogMTIwLCBsZWZ0OiA2MCwgcmlnaHQ6IDYwIH0sXG4gICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgICAgICBuZXcgVGV4dFJ1bih7IHRleHQ6IGl0ZW0udGl0bGUsIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsIHNpemU6IDIwLCBjb2xvcjogXCIxQzI0MzBcIiB9KVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgbmV3IFRhYmxlQ2VsbCh7XG4gICAgICAgICAgICAgIHdpZHRoOiB7IHNpemU6IDE1LCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgICAgICAgICBib3JkZXJzOiB7XG4gICAgICAgICAgICAgICAgdG9wOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgICAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDQsIGNvbG9yOiBcIkVERjBGNFwiIH0sXG4gICAgICAgICAgICAgICAgbGVmdDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgICAgIHJpZ2h0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgbWFyZ2luczogeyB0b3A6IDEyMCwgYm90dG9tOiAxMjAsIGxlZnQ6IDYwLCByaWdodDogNjAgfSxcbiAgICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICBuZXcgUGFyYWdyYXBoKHtcbiAgICAgICAgICAgICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5SSUdIVCxcbiAgICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgICAgIG5ldyBUZXh0UnVuKHsgdGV4dDogaXRlbS5wYWdlLCBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLCBzaXplOiAyMCwgY29sb3I6IFwiNUI2QjdGXCIgfSlcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIF1cbiAgICAgICAgfSk7XG4gICAgICB9KTtcblxuICAgICAgY2hpbGRyZW4ucHVzaChuZXcgVGFibGUoe1xuICAgICAgICB3aWR0aDogeyBzaXplOiAxMDAsIHR5cGU6IFdpZHRoVHlwZS5QRVJDRU5UQUdFIH0sXG4gICAgICAgIHJvd3M6IHRvY1RhYmxlUm93c1xuICAgICAgfSkpO1xuICAgICAgY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHsgc3BhY2luZzogeyBhZnRlcjogMjQwIH0gfSkpO1xuICAgICAgY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHsgY2hpbGRyZW46IFtuZXcgUGFnZUJyZWFrKCldIH0pKTtcblxuICAgICAgLy8gU2VjdGlvbiAxOiBQcm9qZWN0IERldGFpbHMgJiBTYW1wbGUgRGV0YWlsc1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMS4gUHJvamVjdCBEZXRhaWxzICYgU2FtcGxlIERldGFpbHNcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMSkpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoYFRoaXMgaW50ZXJpbSByZXBvcnQgb3V0bGluZXMgdGhlIHN0YXR1cyBvZiAke3NhbXBsZUxhYmVsfSBleHRyYWN0aW9uLCBxdWFsaXR5IGNvbnRyb2wsIGFuZCBsaWJyYXJ5IHByZXBhcmF0aW9uIGZvciB0aGUgcHJvamVjdCAke2RhdGEucHJvamVjdF9pZH0uYCkpO1xuICAgICAgXG4gICAgICBjb25zdCBzcGVjSGVhZGVycyA9IFtcIlBhcmFtZXRlclwiLCBcIlZhbHVlXCJdO1xuICAgICAgY29uc3Qgc3BlY1Jvd3MgPSBbXG4gICAgICAgIFtcIlNlcnZpY2UgVHlwZVwiLCBkYXRhLnNlcnZpY2VfdHlwZSB8fCBcIlRyYW5zY3JpcHRvbWUgU2VxdWVuY2luZ1wiXSxcbiAgICAgICAgW1wiUGxhdGZvcm1cIiwgZGF0YS5wbGF0Zm9ybSB8fCBcIklsbHVtaW5hIE5vdmFzZXEgWCBQbHVzXCJdLFxuICAgICAgICBbXCJSZWFkIExlbmd0aFwiLCBkYXRhLnJlYWRfbGVuZ3RoIHx8IFwiMiBYIDE1MCBQRVwiXSxcbiAgICAgICAgW1wiRGF0YSBUaHJvdWdocHV0XCIsIGRhdGEuZGF0YV90aHJvdWdocHV0IHx8IFwifjA2R0IgLyBTYW1wbGVcIl0sXG4gICAgICAgIFtcIlR5cGUgb2YgU2FtcGxlXCIsIGRhdGEuc2FtcGxlX3R5cGUgfHwgXCJMZWFmXCJdLFxuICAgICAgICBbXCJOby4gb2YgU2FtcGxlc1wiLCBTdHJpbmcoZGF0YS5zYW1wbGVfY291bnQpXSxcbiAgICAgICAgW1wiU2FtcGxlcyBJRCBvZiBMaWJyYXJpZXMgUHJlcGFyZWRcIiwgZGF0YS5zYW1wbGVzLmpvaW4oJywgJyldLFxuICAgICAgICBbXCJTaGlwcGluZyBDb25kaXRpb25cIiwgZGF0YS5zaGlwcGluZ19jb25kaXRpb24gfHwgXCJOQVwiXSxcbiAgICAgICAgW1wiTm8uIG9mIExpYnJhcmllcyBQcmVwYXJlZFwiLCBkYXRhLm5vX29mX2xpYnJhcmllc19wcmVwYXJlZCB8fCBTdHJpbmcoZGF0YS5zYW1wbGVfY291bnQpXVxuICAgICAgXTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoc3BlY0hlYWRlcnMsIHNwZWNSb3dzKSk7XG5cbiAgICAgIC8vIFNlY3Rpb24gMjogTWV0aG9kc1xuICAgICAgY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHsgY2hpbGRyZW46IFtuZXcgUGFnZUJyZWFrKCldIH0pKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjIuIE1ldGhvZHNcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMSkpO1xuICAgICAgXG4gICAgICAvLyAyLjEgRXh0cmFjdGlvbiBhbmQgUXVhbnRpdGF0aXZlIGFuYWx5c2lzXG4gICAgICBjb25zdCByYXdJc29IZWFkZXIgPSB3bC5ybmFfaXNvbGF0aW9uX3FjX2hlYWRlciB8fCBgRXh0cmFjdGlvbiBhbmQgUXVhbnRpdGF0aXZlIGFuYWx5c2lzIG9mICR7c2FtcGxlTGFiZWx9OmA7XG4gICAgICBjb25zdCBjbGVhbklzb0hlYWRlciA9IHJhd0lzb0hlYWRlci5yZXBsYWNlKC9eKD86XFxkK1xcLlxcZCtcXHMqKT8vLCAnJykudHJpbSgpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMi4xIFwiICsgY2xlYW5Jc29IZWFkZXIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGNvbnN0IGlzb2xhdGlvblRleHQgPSB3bC5ybmFfaXNvbGF0aW9uX3FjIHx8IFxuICAgICAgICAoaXNEbmEgXG4gICAgICAgICAgPyBcIkROQSB3YXMgZXh0cmFjdGVkIGZyb20gU29pbCBTYW1wbGVzIHVzaW5nIEFsZXhnZW4gU29pbCBETkEgS2l0LiAoQ2F0LiBOby4gMTAwOCkuIEROQSBxdWFudGl0eSB3YXMgbWVhc3VyZWQgdXNpbmcgUXViaXRcdTAwQUUgNC4wIGZsdW9yb21ldGVyIGFuZCBETkEgc2FtcGxlIHdhcyBhbXBsaWZpZWQgdXNpbmcgMTZzIHByaW1lciBzZXQgYW5kIGFuYWx5emVkIGJ5IGdlbCBlbGVjdHJvcGhvcmVzaXMuXCJcbiAgICAgICAgICA6IFwiUk5BIHdhcyBleHRyYWN0ZWQgZnJvbSBzYW1wbGVzIHVzaW5nIHN0YW5kYXJkIG1ldGhvZHMuIFJOQSBxdWFudGl0eSB3YXMgbWVhc3VyZWQgdXNpbmcgUXViaXRcdTAwQUUgNC4wIGZsdW9yb21ldGVyIGFuZCBxdWFsaXR5IGFuYWx5emVkIG9uIDElIGFnYXJvc2UgZ2VsLlwiKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKGlzb2xhdGlvblRleHQpKTtcblxuICAgICAgLy8gMi4yIFByZXBhcmF0aW9uIG9mIExpYnJhcnlcbiAgICAgIGNvbnN0IHJhd1ByZXBIZWFkZXIgPSB3bC5saWJyYXJ5X3ByZXBhcmF0aW9uX2hlYWRlciB8fCBcIlByZXBhcmF0aW9uIG9mIExpYnJhcnk6XCI7XG4gICAgICBjb25zdCBjbGVhblByZXBIZWFkZXIgPSByYXdQcmVwSGVhZGVyLnJlcGxhY2UoL14oPzpcXGQrXFwuXFxkK1xccyopPy8sICcnKS50cmltKCk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIyLjIgXCIgKyBjbGVhblByZXBIZWFkZXIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGNvbnN0IGxpYnJhcnlQcmVwVGV4dCA9IHdsLmxpYnJhcnlfcHJlcGFyYXRpb24gfHwgXG4gICAgICAgIChpc0RuYSBcbiAgICAgICAgICA/IFwiVGhlIFYzLVY0IChQcm9kdWN0IHNpemUgfjQ1OWJwKSByZWdpb24gb2YgMTZzIFJOQSBnZW5lIHdhcyBhbXBsaWZpZWQgdXNpbmcgc3BlY2lmaWMgcHJpbWVycy4gUENSIGFtcGxpZmllZCBwcm9kdWN0IHdhcyByZS1hbXBsaWZpZWQgdXNpbmcgSW5kZXggUHJpbWVycyBmb3IgbGlicmFyeSBwcmVwYXJhdGlvbiAoQW1wbGljb24gbGlicmFyaWVzKS4gVmFsaWRhdGlvbiBvZiBBbXBsaWNvbiBsaWJyYXJ5IHdhcyBwZXJmb3JtZWQgb24gQWdpbGVudCA0MTUwIFRhcGVTdGF0aW9uLlwiXG4gICAgICAgICAgOiBcIlRoZSBwYWlyZWQtZW5kIHNlcXVlbmNpbmcgbGlicmFyeSB3YXMgcHJlcGFyZWQgdXNpbmcgTkVCTmV4dFx1MDBBRSBVbHRyYVx1MjEyMiBSTkEgTGlicmFyeSBQcmVwIEtpdCBmb3IgSWxsdW1pbmEuIChORUIgI0U3NzcwKS4gbVJOQSBlbnJpY2htZW50IHdhcyBwZXJmb3JtZWQsIGZyYWdtZW50ZWQsIGFuZCBzdWJqZWN0ZWQgdG8gY0ROQSBzeW50aGVzaXMgYW5kIGFkYXB0ZXIgbGlnYXRpb24uXCIpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgobGlicmFyeVByZXBUZXh0KSk7XG5cbiAgICAgIC8vIDIuMyBRQyBvbiBUYXBlU3RhdGlvblxuICAgICAgY29uc3QgcmF3UWNIZWFkZXIgPSB3bC5saWJyYXJ5X3FjX2hlYWRlciB8fCBcIlF1YW50aXR5IGFuZCBxdWFsaXR5IGNoZWNrIChRQykgb2YgbGlicmFyeSBvbiBBZ2lsZW50IFRhcGUgU3RhdGlvbiA0MTUwOlwiO1xuICAgICAgY29uc3QgY2xlYW5RY0hlYWRlciA9IHJhd1FjSGVhZGVyLnJlcGxhY2UoL14oPzpcXGQrXFwuXFxkK1xccyopPy8sICcnKS50cmltKCk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIyLjMgXCIgKyBjbGVhblFjSGVhZGVyLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICBjb25zdCBsaWJyYXJ5UWNUZXh0ID0gd2wubGlicmFyeV9xYyB8fCBcbiAgICAgICAgXCJUaGUgYW1wbGlmaWVkIGxpYnJhcmllcyB3ZXJlIGFuYWx5emVkIG9uIFRhcGVTdGF0aW9uIDQxNTAgKEFnaWxlbnQgVGVjaG5vbG9naWVzKSB1c2luZyBIaWdoIFNlbnNpdGl2aXR5IEQxMDAwIFNjcmVlblRhcGVcdTAwQUUgYXMgcGVyIG1hbnVmYWN0dXJlcidzIGluc3RydWN0aW9ucy5cIjtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKGxpYnJhcnlRY1RleHQpKTtcblxuICAgICAgLy8gMi40IENsdXN0ZXIgR2VuZXJhdGlvbiBhbmQgU2VxdWVuY2luZyAoaWYgcHJlc2VudClcbiAgICAgIGlmICh3bC5jbHVzdGVyX2dlbmVyYXRpb24gJiYgd2wuY2x1c3Rlcl9nZW5lcmF0aW9uLnRyaW0oKSkge1xuICAgICAgICBjb25zdCByYXdDbHVzdGVySGVhZGVyID0gd2wuY2x1c3Rlcl9nZW5lcmF0aW9uX2hlYWRlciB8fCBcIkNsdXN0ZXIgR2VuZXJhdGlvbiBhbmQgU2VxdWVuY2luZzpcIjtcbiAgICAgICAgY29uc3QgY2xlYW5DbHVzdGVySGVhZGVyID0gcmF3Q2x1c3RlckhlYWRlci5yZXBsYWNlKC9eKD86XFxkK1xcLlxcZCtcXHMqKT8vLCAnJykudHJpbSgpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIyLjQgXCIgKyBjbGVhbkNsdXN0ZXJIZWFkZXIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgod2wuY2x1c3Rlcl9nZW5lcmF0aW9uKSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNlY3Rpb24gMzogUmVzdWx0c1xuICAgICAgY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHsgY2hpbGRyZW46IFtuZXcgUGFnZUJyZWFrKCldIH0pKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhgMy4gUmVzdWx0cyAoJHtzYW1wbGVMYWJlbH0gUUMgJiBRdWJpdClgLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gICAgICBcbiAgICAgIC8vIDMuMSBHZWwgUUNcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhgMy4xICR7c2FtcGxlTGFiZWx9IFFDIHVzaW5nIEFnYXJvc2UgR2VsYCwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXG4gICAgICAgIGlzRG5hIFxuICAgICAgICAgID8gXCJETkEgcXVhbGl0eSB3YXMgdmFsaWRhdGVkIHVzaW5nIDEuOCUgQWdhcm9zZSBHZWwgZWxlY3Ryb3Bob3Jlc2lzIHRvIGVuc3VyZSBpbnRhY3QgZ2Vub21pYyBETkEvYW1wbGljb24gYmFuZHMuXCJcbiAgICAgICAgICA6IFwiUk5BIHF1YWxpdHkgd2FzIHZhbGlkYXRlZCB1c2luZyAxJSBBZ2Fyb3NlIEdlbCBlbGVjdHJvcGhvcmVzaXMgdG8gZW5zdXJlIGludGFjdCByaWJvc29tYWwgUk5BIGJhbmRzICgyOFMgYW5kIDE4UykuXCJcbiAgICAgICkpO1xuICAgICAgXG4gICAgICAvLyBFbWJlZCBHZWwgUUMgSW1hZ2VcbiAgICAgIGlmIChkYXRhLmdlbF9pbWFnZV9zcmMpIHtcbiAgICAgICAgYWRkSW1hZ2VJZkV4aXN0KGRhdGEuZ2VsX2ltYWdlX3NyYywgNDAwLCAyNTApO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKFxuICAgICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkNFTlRFUixcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICAgICAgICB0ZXh0OiBkYXRhLmdlbF9pbWFnZV9zcmMyID8gYEZpZ3VyZSAxLjE6ICR7c2FtcGxlTGFiZWx9IFFDIG9uIEFnYXJvc2UgR2VsYCA6IGBGaWd1cmUgMTogJHtzYW1wbGVMYWJlbH0gUUMgb24gQWdhcm9zZSBHZWxgLFxuICAgICAgICAgICAgICAgIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsXG4gICAgICAgICAgICAgICAgc2l6ZTogMTgsXG4gICAgICAgICAgICAgICAgY29sb3I6IFwiNUI2QjdGXCIsXG4gICAgICAgICAgICAgICAgaXRhbGljczogdHJ1ZVxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIHNwYWNpbmc6IHsgYmVmb3JlOiAxMjAsIGFmdGVyOiAyNDAgfVxuICAgICAgICAgIH0pXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIGlmIChkYXRhLmdlbF9pbWFnZV9zcmMyKSB7XG4gICAgICAgIGFkZEltYWdlSWZFeGlzdChkYXRhLmdlbF9pbWFnZV9zcmMyLCA0MDAsIDI1MCk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goXG4gICAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuQ0VOVEVSLFxuICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgICAgIHRleHQ6IGBGaWd1cmUgMS4yOiAke3NhbXBsZUxhYmVsfSBRQyBvbiBBZ2Fyb3NlIEdlbCAoY29udGludWVkKWAsXG4gICAgICAgICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICAgICAgICBzaXplOiAxOCxcbiAgICAgICAgICAgICAgICBjb2xvcjogXCI1QjZCN0ZcIixcbiAgICAgICAgICAgICAgICBpdGFsaWNzOiB0cnVlXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgc3BhY2luZzogeyBiZWZvcmU6IDEyMCwgYWZ0ZXI6IDI0MCB9XG4gICAgICAgICAgfSlcbiAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgLy8gTGFuZSBNYXBwaW5nIFRhYmxlXG4gICAgICBpZiAoZGF0YS5sYW5lX21hcHBpbmcgJiYgZGF0YS5sYW5lX21hcHBpbmcucm93cyAmJiBkYXRhLmxhbmVfbWFwcGluZy5yb3dzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJMYW5lIElEIHRvIFNhbXBsZSBOYW1lIE1hcHBpbmc6XCIsIHsgYm9sZDogdHJ1ZSB9KSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoZGF0YS5sYW5lX21hcHBpbmcuaGVhZGVycywgZGF0YS5sYW5lX21hcHBpbmcucm93cykpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGFmdGVyOiAxODAgfSB9KSk7XG4gICAgICB9XG4gICAgICBcbiAgICAgIC8vIDMuMiBRdWJpdCBRdWFudGlmaWNhdGlvbiBEYXRhXG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIzLjIgUXViaXQgUXVhbnRpZmljYXRpb24gRGF0YVwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChgVGFibGUgMy4yIG91dGxpbmVzIHRoZSBxdWFudGl0YXRpdmUgYW5hbHlzaXMgb2YgdGhlICR7c2FtcGxlTGFiZWx9IHNhbXBsZXMgYXMgbWVhc3VyZWQgYnkgUXViaXQgZmx1b3JvbWV0ZXI6YCkpO1xuICAgICAgXG4gICAgICBsZXQgcUhlYWRlcnM6IHN0cmluZ1tdID0gW107XG4gICAgICBsZXQgcVJvd3M6IHN0cmluZ1tdW10gPSBbXTtcbiAgICAgIGNvbnN0IHFEYXRhID0gZGF0YS5xdWJpdF9kYXRhIGFzIGFueTtcblxuICAgICAgaWYgKHFEYXRhKSB7XG4gICAgICAgIGlmIChxRGF0YS5oZWFkZXJzICYmIHFEYXRhLnJvd3MpIHtcbiAgICAgICAgICBxSGVhZGVycyA9IFtcIlMuTi5cIiwgLi4ucURhdGEuaGVhZGVyc107XG4gICAgICAgICAgcVJvd3MgPSBxRGF0YS5yb3dzLm1hcCgocm93OiBhbnlbXSwgaWR4OiBudW1iZXIpID0+IFtTdHJpbmcoaWR4ICsgMSksIC4uLnJvdy5tYXAoY2VsbCA9PiBTdHJpbmcoY2VsbCB8fCAnJykpXSk7XG4gICAgICAgIH0gZWxzZSBpZiAoQXJyYXkuaXNBcnJheShxRGF0YSkgJiYgcURhdGEubGVuZ3RoID4gMCkge1xuICAgICAgICAgIHFIZWFkZXJzID0gW1wiUy5OLlwiLCBcIlNhbXBsZSBJRFwiLCBcIkNvbmMuIChuZy9cdTAwQjVMKVwiLCBcIlZvbHVtZSAoXHUwMEI1TClcIiwgXCJZaWVsZCAoXHUwMEI1ZylcIiwgXCJSZW1hcmtzXCJdO1xuICAgICAgICAgIHFSb3dzID0gcURhdGEubWFwKChxOiBhbnksIGlkeDogbnVtYmVyKSA9PiBbXG4gICAgICAgICAgICBTdHJpbmcoaWR4ICsgMSksXG4gICAgICAgICAgICBxLnNhbXBsZV9pZCB8fCBcIlwiLFxuICAgICAgICAgICAgcS5jb25jIHx8IFwiTi9BXCIsXG4gICAgICAgICAgICBxLnZvbCB8fCBcIk4vQVwiLFxuICAgICAgICAgICAgcS55aWVsZCB8fCBcIk4vQVwiLFxuICAgICAgICAgICAgcS5yZW1hcmtzIHx8IFwiXCJcbiAgICAgICAgICBdKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAocUhlYWRlcnMubGVuZ3RoID4gMCAmJiBxUm93cy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUocUhlYWRlcnMsIHFSb3dzKSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChcIk5vIFF1Yml0IGRhdGEgYXZhaWxhYmxlLlwiLCB7IGl0YWxpYzogdHJ1ZSB9KSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNlY3Rpb24gNDogTGlicmFyeSBRQ1xuICAgICAgY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHsgY2hpbGRyZW46IFtuZXcgUGFnZUJyZWFrKCldIH0pKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjQuIFF1YW50aXR5IGFuZCBxdWFsaXR5IGNoZWNrIChRQykgb2YgbGlicmFyeSBvbiBBZ2lsZW50IFRhcGUgU3RhdGlvbiA0MTUwXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgICAgIFxuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiNC4xIFRhcGVTdGF0aW9uIDQxNTAgUHJvZmlsZXMgb2YgTGlicmFyeTpcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJBZ2lsZW50IEhpZ2ggU2Vuc2l0aXZpdHkgRDEwMDAgU2NyZWVuVGFwZVx1MDBBRSBwcm9maWxlcyBmb3IgcHJlcGFyZWQgbGlicmFyaWVzIGFyZSBzaG93biBiZWxvdzpcIikpO1xuICAgICAgXG4gICAgICBpZiAoZGF0YS50YXBlc3RhdGlvbl9pbWFnZXMgJiYgZGF0YS50YXBlc3RhdGlvbl9pbWFnZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBsZXQgZmlnQ291bnQgPSAyO1xuICAgICAgICBmb3IgKGNvbnN0IGltZyBvZiBkYXRhLnRhcGVzdGF0aW9uX2ltYWdlcykge1xuICAgICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKGBTYW1wbGUgUHJvZmlsZTogJHtpbWcuc2FtcGxlX2lkfWAsIHsgYm9sZDogdHJ1ZSwgc3BhY2luZ0FmdGVyOiA2MCB9KSk7XG4gICAgICAgICAgYWRkSW1hZ2VJZkV4aXN0KGltZy5zcmMsIDQ1MCwgMjAwKTtcbiAgICAgICAgICBjaGlsZHJlbi5wdXNoKFxuICAgICAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5DRU5URVIsXG4gICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgICAgICAgdGV4dDogYEZpZ3VyZSAke2ZpZ0NvdW50fTogQWdpbGVudCBUYXBlU3RhdGlvbiBTaXplIERpc3RyaWJ1dGlvbiBQcm9maWxlIGZvciBzYW1wbGUgJHtpbWcuc2FtcGxlX2lkfWAsXG4gICAgICAgICAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgICAgICAgICAgc2l6ZTogMTgsXG4gICAgICAgICAgICAgICAgICBjb2xvcjogXCI1QjZCN0ZcIixcbiAgICAgICAgICAgICAgICAgIGl0YWxpY3M6IHRydWVcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBzcGFjaW5nOiB7IGJlZm9yZTogMTIwLCBhZnRlcjogMjQwIH1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgKTtcbiAgICAgICAgICBmaWdDb3VudCsrO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChcIlRhcGVTdGF0aW9uIHByb2ZpbGUgaW1hZ2VzIG5vdCBzdXBwbGllZCBvciBlbWJlZGRlZC5cIiwgeyBpdGFsaWM6IHRydWUgfSkpO1xuICAgICAgfVxuXG4gICAgICAvLyBTZWN0aW9uIDU6IENvbmNsdXNpb25zXG4gICAgICBjaGlsZHJlbi5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBjaGlsZHJlbjogW25ldyBQYWdlQnJlYWsoKV0gfSkpO1xuICAgICAgXG4gICAgICBjb25zdCByYXdDb25jSGVhZGVyID0gd2wuY29uY2x1c2lvbnNfaGVhZGVyIHx8IFwiQ29uY2x1c2lvbnNcIjtcbiAgICAgIGNvbnN0IGNsZWFuQ29uY0hlYWRlciA9IHJhd0NvbmNIZWFkZXIucmVwbGFjZSgvXig/OlxcZCtcXHMqKT8vLCAnJykudHJpbSgpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiNS4gXCIgKyBjbGVhbkNvbmNIZWFkZXIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcblxuICAgICAgaWYgKGRhdGEuY29uY2x1c2lvbnMgJiYgZGF0YS5jb25jbHVzaW9ucy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGZvciAoY29uc3QgYyBvZiBkYXRhLmNvbmNsdXNpb25zKSB7XG4gICAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJcdTIwMjIgIFwiICsgYykpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChcIlx1MjAyMiAgVGhlIGxpYnJhcmllcyB3ZXJlIHByZXBhcmVkIGZyb20gdGhlIHNhbXBsZXMgYnkgXCIgKyAoZGF0YS5saWJyYXJ5X2tpdCB8fCBcIktBUEEgbVJOQSBIeXBlclByZXAgS2l0IGZvciBJbGx1bWluYSAoQ0FUICNLSzg1ODEpXCIpICsgXCIuXCIpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJcdTIwMjIgIFRoZSBhdmVyYWdlIHNpemUgb2YgbGlicmFyaWVzIGlzIGluIHJhbmdlIG9mIFwiICsgKGRhdGEuc2l6ZV9yYW5nZSB8fCBcIjMzMGJwIHRvIDM2MGJwXCIpICsgXCIgZm9yIGFsbCBzYW1wbGVzLlwiKSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKFwiXHUyMDIyICBUaGUgbGlicmFyaWVzIHdpbGwgYmUgc2VxdWVuY2VkIG9uIFwiICsgKGRhdGEucGxhdGZvcm0gfHwgXCJJbGx1bWluYSBOb3Zhc2VxIFggUGx1c1wiKSArIFwiIHBsYXRmb3JtIHVzaW5nIFwiICsgKGRhdGEuY2hlbWlzdHJ5IHx8IFwiMngxNTAgYnAgUEVcIikgKyBcIiBjaGVtaXN0cnkuXCIpKTtcbiAgICAgIH1cblxuICAgICAgY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHsgc3BhY2luZzogeyBiZWZvcmU6IDM2MCwgYWZ0ZXI6IDM2MCB9IH0pKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goXG4gICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5DRU5URVIsXG4gICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICAgICAgdGV4dDogXCJbRU5EIE9GIElOVEVSSU0gUkVQT1JUXVwiLFxuICAgICAgICAgICAgICBib2xkOiB0cnVlLFxuICAgICAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgICAgICBzaXplOiAyMCxcbiAgICAgICAgICAgICAgY29sb3I6IFwiNUI2QjdGXCJcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgXVxuICAgICAgICB9KVxuICAgICAgKTtcbiAgICAgIC8vIFtTaWduYXR1cmUgQmxvY2sgcmVtb3ZlZCBhcyByZXF1ZXN0ZWRdXG5cbiAgICB9IGVsc2UgaWYgKHRlbXBsYXRlTmFtZSA9PT0gJ3JlcG9ydF8xNnMnKSB7XG4gICAgICAvLyAxNlMgTUVUQUdFTk9NRSBSRVBPUlQgU0VDVElPTlNcblxuICAgICAgLy8gMS4gUHJvamVjdCBEZXRhaWxzXG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIxLiBQcm9qZWN0IERldGFpbHNcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMSkpO1xuICAgICAgY29uc3Qgc3BlY0hlYWRlcnMgPSBbXCJTcGVjaWZpY2F0aW9uXCIsIFwiRGV0YWlsXCJdO1xuICAgICAgY29uc3Qgc3BlY1Jvd3MgPSBbXG4gICAgICAgIFtcIlByb2plY3QgSURcIiwgZGF0YS5wcm9qZWN0X2lkXSxcbiAgICAgICAgW1wiU2VydmljZSBUeXBlXCIsIGRhdGEuc2VydmljZV90eXBlIHx8IFwiMTZTIE1ldGFnZW5vbWUgU2VxdWVuY2luZyAmIEFuYWx5c2lzXCJdLFxuICAgICAgICBbXCJTZXF1ZW5jaW5nIFBsYXRmb3JtXCIsIGRhdGEucGxhdGZvcm0gfHwgXCJJbGx1bWluYSBOb3Zhc2VxIFggUGx1c1wiXSxcbiAgICAgICAgW1wiUmVhZCBMZW5ndGhcIiwgZGF0YS5yZWFkX2xlbmd0aCB8fCBcIjIgWCAxNTAgUEVcIl0sXG4gICAgICAgIFtcIkRhdGEgVGhyb3VnaHB1dFwiLCBkYXRhLmRhdGFfdGhyb3VnaHB1dCB8fCBcIn4wNkdCIC8gU2FtcGxlXCJdLFxuICAgICAgICBbXCJOby4gb2YgU2FtcGxlc1wiLCBTdHJpbmcoZGF0YS5zYW1wbGVfY291bnQpXVxuICAgICAgXTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoc3BlY0hlYWRlcnMsIHNwZWNSb3dzKSk7XG5cbiAgICAgIC8vIDIuIFNhbXBsZSBEZXRhaWxzXG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIyLiBTYW1wbGUgRGV0YWlsc1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gICAgICBsZXQgcUhlYWRlcnNDb21wOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgbGV0IHFSb3dzQ29tcDogc3RyaW5nW11bXSA9IFtdO1xuICAgICAgY29uc3QgcURhdGFDb21wID0gZGF0YS5xdWJpdF9kYXRhIGFzIGFueTtcblxuICAgICAgaWYgKHFEYXRhQ29tcCkge1xuICAgICAgICBpZiAocURhdGFDb21wLmhlYWRlcnMgJiYgcURhdGFDb21wLnJvd3MpIHtcbiAgICAgICAgICBxSGVhZGVyc0NvbXAgPSBbXCJTLk4uXCIsIC4uLnFEYXRhQ29tcC5oZWFkZXJzXTtcbiAgICAgICAgICBxUm93c0NvbXAgPSBxRGF0YUNvbXAucm93cy5tYXAoKHJvdzogYW55W10sIGlkeDogbnVtYmVyKSA9PiBbU3RyaW5nKGlkeCArIDEpLCAuLi5yb3cubWFwKGNlbGwgPT4gU3RyaW5nKGNlbGwgfHwgJycpKV0pO1xuICAgICAgICB9IGVsc2UgaWYgKEFycmF5LmlzQXJyYXkocURhdGFDb21wKSAmJiBxRGF0YUNvbXAubGVuZ3RoID4gMCkge1xuICAgICAgICAgIHFIZWFkZXJzQ29tcCA9IFtcIlMuTi5cIiwgXCJTYW1wbGUgSURcIiwgXCJDb25jLiAobmcvXHUwMEI1TClcIiwgXCJWb2x1bWUgKFx1MDBCNUwpXCIsIFwiWWllbGQgKG5nKVwiLCBcIlJlbWFya3NcIl07XG4gICAgICAgICAgcVJvd3NDb21wID0gcURhdGFDb21wLm1hcCgocTogYW55LCBpZHg6IG51bWJlcikgPT4gW1xuICAgICAgICAgICAgU3RyaW5nKGlkeCArIDEpLFxuICAgICAgICAgICAgcS5zYW1wbGVfaWQgfHwgXCJcIixcbiAgICAgICAgICAgIHEuY29uYyB8fCBcIk4vQVwiLFxuICAgICAgICAgICAgcS52b2wgfHwgXCJOL0FcIixcbiAgICAgICAgICAgIHEueWllbGQgfHwgXCJOL0FcIixcbiAgICAgICAgICAgIHEucmVtYXJrcyB8fCBcIlwiXG4gICAgICAgICAgXSk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHFIZWFkZXJzQ29tcC5sZW5ndGggPiAwICYmIHFSb3dzQ29tcC5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUocUhlYWRlcnNDb21wLCBxUm93c0NvbXApKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKFwiTm8gUXViaXQgZGF0YSBhdmFpbGFibGUuXCIsIHsgaXRhbGljOiB0cnVlIH0pKTtcbiAgICAgIH1cblxuICAgICAgLy8gMy4gTWV0aG9kc1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMy4gTWV0aG9kc1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCJJc29sYXRpb24gYW5kIFF1YW50aXRhdGl2ZSBhbmFseXNpcyBvZiBETkFcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgod2wucm5hX2lzb2xhdGlvbl9xYyB8fCBcIkROQSB3YXMgZXh0cmFjdGVkIGZyb20gU29pbCBTYW1wbGVzIHVzaW5nIEFsZXhnZW4gU29pbCBETkEgS2l0LiAoQ2F0LiBOby4gMTAwOCkuIEROQSBxdWFudGl0eSB3YXMgbWVhc3VyZWQgdXNpbmcgUXViaXRcdTAwQUUgNC4wIGZsdW9yb21ldGVyIGFuZCBETkEgc2FtcGxlIHdhcyBhbXBsaWZpZWQgdXNpbmcgMTZzIHByaW1lciBzZXQgYW5kIGFuYWx5emVkIGJ5IGdlbCBlbGVjdHJvcGhvcmVzaXMuXCIpKTtcbiAgICAgIFxuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiUHJlcGFyYXRpb24gb2YgTGlicmFyeVwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaCh3bC5saWJyYXJ5X3ByZXBhcmF0aW9uIHx8IFwiVGhlIFYzLVY0IChQcm9kdWN0IHNpemUgfjQ1OWJwKSByZWdpb24gb2YgMTZzIFJOQSBnZW5lIHdhcyBhbXBsaWZpZWQgdXNpbmcgc3BlY2lmaWMgcHJpbWVycy4gUENSIGFtcGxpZmllZCBwcm9kdWN0IHdhcyByZS1hbXBsaWZpZWQgdXNpbmcgSW5kZXggUHJpbWVycyBmb3IgbGlicmFyeSBwcmVwYXJhdGlvbiAoQW1wbGljb24gbGlicmFyaWVzKS4gVmFsaWRhdGlvbiBvZiBBbXBsaWNvbiBsaWJyYXJ5IHdhcyBwZXJmb3JtZWQgb24gQWdpbGVudCA0MTUwIFRhcGVTdGF0aW9uLlwiKSk7XG5cbiAgICAgIC8vIDQuIFJlc3VsdHMgJiBMaWJyYXJ5IFFDXG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI0LiBSZXN1bHRzICYgTGlicmFyeSBRQ1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gICAgICBpZiAoZGF0YS5sYW5lX21hcHBpbmcgJiYgZGF0YS5sYW5lX21hcHBpbmcucm93cyAmJiBkYXRhLmxhbmVfbWFwcGluZy5yb3dzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVTdHlsZWRUYWJsZShkYXRhLmxhbmVfbWFwcGluZy5oZWFkZXJzLCBkYXRhLmxhbmVfbWFwcGluZy5yb3dzKSk7XG4gICAgICB9XG4gICAgICBhZGRJbWFnZUlmRXhpc3QoZGF0YS5nZWxfaW1hZ2Vfc3JjLCA0MDAsIDI1MCk7XG4gICAgICBpZiAoZGF0YS5nZWxfaW1hZ2Vfc3JjMikge1xuICAgICAgICBhZGRJbWFnZUlmRXhpc3QoZGF0YS5nZWxfaW1hZ2Vfc3JjMiwgNDAwLCAyNTApO1xuICAgICAgfVxuICAgICAgXG4gICAgICBpZiAoZGF0YS50YXBlc3RhdGlvbl9pbWFnZXMgJiYgZGF0YS50YXBlc3RhdGlvbl9pbWFnZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCJUYXBlU3RhdGlvbiBQcm9maWxlc1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICAgIGZvciAoY29uc3QgaW1nIG9mIGRhdGEudGFwZXN0YXRpb25faW1hZ2VzKSB7XG4gICAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoYFNhbXBsZTogJHtpbWcuc2FtcGxlX2lkfWAsIHsgYm9sZDogdHJ1ZSB9KSk7XG4gICAgICAgICAgYWRkSW1hZ2VJZkV4aXN0KGltZy5zcmMsIDQ1MCwgMTgwKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyA1LiBEYXRhIEdlbmVyYXRpb24gKFRhYmxlIDE6IFJhdyByZWFkcyBzdGF0cylcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjUuIERhdGEgR2VuZXJhdGlvblwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChcIlRhYmxlIDEgcHJvdmlkZXMgcmF3IHNlcXVlbmNpbmcgZGF0YSBzdGF0aXN0aWNzIGdlbmVyYXRlZCBmb3IgZWFjaCBzYW1wbGU6XCIpKTtcbiAgICAgIGlmIChkYXRhLm1ldGFnZW5vbWVfcmF3X3N0YXRzICYmIGRhdGEubWV0YWdlbm9tZV9yYXdfc3RhdHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCByYXdIZWFkZXJzID0gW1wiU2FtcGxlIElEXCIsIFwiUEUgc2VxXCIsIFwiVG90YWwgcmVhZHNcIiwgXCJBdmcgbGVuXCIsIFwiRGF0YSAoYnApXCIsIFwiRGF0YSAoTUIpXCJdO1xuICAgICAgICBjb25zdCByYXdSb3dzID0gZGF0YS5tZXRhZ2Vub21lX3Jhd19zdGF0cy5tYXAocm93ID0+IFtcbiAgICAgICAgICBTdHJpbmcocm93LnNhbXBsZV9pZCA/PyAnJyksXG4gICAgICAgICAgU3RyaW5nKHJvdy5wZV9zZXEgPz8gJycpLFxuICAgICAgICAgIFN0cmluZyhyb3cudG90YWxfcmVhZHMgPz8gJycpLFxuICAgICAgICAgIFN0cmluZyhyb3cuYXZnX2xlbiA/PyAnJyksXG4gICAgICAgICAgU3RyaW5nKHJvdy5kYXRhX2JwID8/ICcnKSxcbiAgICAgICAgICBTdHJpbmcocm93LmRhdGFfbWIgPz8gJycpXG4gICAgICAgIF0pO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVN0eWxlZFRhYmxlKHJhd0hlYWRlcnMsIHJhd1Jvd3MpKTtcbiAgICAgIH1cblxuICAgICAgLy8gNi4gQmlvaW5mb3JtYXRpY3MgQW5hbHlzaXNcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjYuIEJpb2luZm9ybWF0aWNzIEFuYWx5c2lzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlQ2FsbG91dEJveChcIlFJSU1FMiBpcyBhIG5leHQtZ2VuZXJhdGlvbiBtaWNyb2Jpb21lIGJpb2luZm9ybWF0aWNzIHBsYXRmb3JtIHRoYXQgaXMgZXh0ZW5zaWJsZSwgZnJlZSwgb3BlbiBzb3VyY2UsIGFuZCBtaWNyby1hbmFseXRpY2FsbHkgdHJhbnNwYXJlbnQuIEl0IGVuYWJsZXMgcmVzZWFyY2hlcnMgdG8gcGVyZm9ybSBtaWNyb2Jpb21lIGFuYWx5c2lzIHN0YXJ0aW5nIHdpdGggcmF3IHNlcXVlbmNpbmcgZGF0YS5cIiwgXCJRSUlNRTIgUGlwZWxpbmUgT3ZlcnZpZXdcIikpO1xuXG4gICAgICAvLyA2LjEgRmVhdHVyZSBTdW1tYXJ5XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI2LjEgRGVub2lzZWQgRmVhdHVyZSBTdW1tYXJ5XCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKFwiVGFibGUgMiBsaXN0cyB0aGUgZmVhdHVyZXMvT1RVcyBpZGVudGlmaWVkIHBlciBzYW1wbGUgcG9zdCBqb2luLWZpbHRlcmluZyBhbmQgZGVibHVyIGRlbm9pc2luZzpcIikpO1xuICAgICAgaWYgKGRhdGEubWV0YWdlbm9tZV9mZWF0dXJlX3N1bW1hcnkgJiYgZGF0YS5tZXRhZ2Vub21lX2ZlYXR1cmVfc3VtbWFyeS5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IGZlYXRIZWFkZXJzID0gW1wiU2FtcGxlIElEXCIsIFwiUEUgc2VxXCIsIFwiSm9pbmVkL0ZpbHRlcmVkXCIsIFwiRGVub2lzZWRcIiwgXCJGaWx0ZXJlZCBTZXFcIiwgXCJPVFVzXCJdO1xuICAgICAgICBjb25zdCBmZWF0Um93cyA9IGRhdGEubWV0YWdlbm9tZV9mZWF0dXJlX3N1bW1hcnkubWFwKHJvdyA9PiBbXG4gICAgICAgICAgU3RyaW5nKHJvdy5zYW1wbGVfaWQgPz8gJycpLFxuICAgICAgICAgIFN0cmluZyhyb3cucGVfc2VxID8/ICcnKSxcbiAgICAgICAgICBTdHJpbmcocm93LmpvaW5lZF9maWx0ZXJlZCA/PyAnJyksXG4gICAgICAgICAgU3RyaW5nKHJvdy5kZW5vaXNlZCA/PyAnJyksXG4gICAgICAgICAgU3RyaW5nKHJvdy5maWx0ZXJlZF9zZXEgPz8gJycpLFxuICAgICAgICAgIFN0cmluZyhyb3cuZmlsdGVyZWRfZmVhdHVyZXMgPz8gJycpXG4gICAgICAgIF0pO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVN0eWxlZFRhYmxlKGZlYXRIZWFkZXJzLCBmZWF0Um93cykpO1xuICAgICAgfVxuXG4gICAgICAvLyA2LjIgVGF4b25vbXkgRGlzdHJpYnV0aW9uIChQaHlsdW0pXG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI2LjIgVGF4b25vbXkgQWJ1bmRhbmNlIFByb2ZpbGVcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJSZWxhdGl2ZSBhYnVuZGFuY2Ugb2YgcGh5bGEgYWNyb3NzIGFsbCBzYW1wbGVzOlwiKSk7XG4gICAgICBpZiAoZGF0YS5tZXRhZ2Vub21lX3RheG9ub215X2Rpc3RyaWJ1dGlvbikge1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVN0eWxlZFRhYmxlKGRhdGEubWV0YWdlbm9tZV90YXhvbm9teV9kaXN0cmlidXRpb24uaGVhZGVycywgZGF0YS5tZXRhZ2Vub21lX3RheG9ub215X2Rpc3RyaWJ1dGlvbi5yb3dzKSk7XG4gICAgICB9XG4gICAgICBhZGRJbWFnZUlmRXhpc3QoZGF0YS5tZXRhZ2Vub21lX3BoeWx1bV9jaGFydF9zcmMsIDQ1MCwgMjUwKTtcblxuICAgICAgLy8gNi4zIEZlYXR1cmUvT1RVIEhlYXRtYXBcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjYuMyBPVFUgRGlzdHJpYnV0aW9uIEhlYXRtYXBcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgYWRkSW1hZ2VJZkV4aXN0KGRhdGEubWV0YWdlbm9tZV9oZWF0bWFwX3NyYywgNDUwLCAzMDApO1xuXG4gICAgICAvLyA2LjQgQWxwaGEgRGl2ZXJzaXR5XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI2LjQgQWxwaGEgRGl2ZXJzaXR5XCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKFwiVGFibGUgMyBsaXN0cyBDaGFvMSwgU2hhbm5vbiwgYW5kIE9ic2VydmVkIEZlYXR1cmVzIGFscGhhLWRpdmVyc2l0eSBpbmRpY2VzOlwiKSk7XG4gICAgICBpZiAoZGF0YS5tZXRhZ2Vub21lX2FscGhhX2RpdmVyc2l0eSAmJiBkYXRhLm1ldGFnZW5vbWVfYWxwaGFfZGl2ZXJzaXR5Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgYWxwaGFIZWFkZXJzID0gW1wiU2FtcGxlIElEXCIsIFwiQ2hhbzFcIiwgXCJTaGFubm9uXCIsIFwiT2JzZXJ2ZWQgRmVhdHVyZXNcIl07XG4gICAgICAgIGNvbnN0IGFscGhhUm93cyA9IGRhdGEubWV0YWdlbm9tZV9hbHBoYV9kaXZlcnNpdHkubWFwKHJvdyA9PiBbXG4gICAgICAgICAgU3RyaW5nKHJvdy5zYW1wbGVfaWQgPz8gJycpLFxuICAgICAgICAgIFN0cmluZyhyb3cuY2hhbzEgPz8gJycpLFxuICAgICAgICAgIFN0cmluZyhyb3cuc2hhbm5vbiA/PyAnJyksXG4gICAgICAgICAgU3RyaW5nKHJvdy5vYnNlcnZlZF9mZWF0dXJlcyA/PyAnJylcbiAgICAgICAgXSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoYWxwaGFIZWFkZXJzLCBhbHBoYVJvd3MpKTtcbiAgICAgIH1cbiAgICAgIGFkZEltYWdlSWZFeGlzdChkYXRhLm1ldGFnZW5vbWVfYWxwaGFfcGxvdF9zcmMsIDQ1MCwgMjUwKTtcblxuICAgICAgLy8gNi41IFJhcmVmYWN0aW9uXG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI2LjUgUmFyZWZhY3Rpb24gQ3VydmVzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGFkZEltYWdlSWZFeGlzdChkYXRhLm1ldGFnZW5vbWVfcmFyZWZhY3Rpb25fc3JjLCA0NTAsIDI1MCk7XG5cbiAgICAgIGxldCBzdWJTZWNOdW0gPSA2O1xuICAgICAgXG4gICAgICAvLyA2LjYgQmV0YSBEaXZlcnNpdHkgKENvbmRpdGlvbmFsKVxuICAgICAgaWYgKGRhdGEubWV0YWdlbm9tZV9iZXRhX21hdHJpeCB8fCBkYXRhLm1ldGFnZW5vbWVfcGNvYV9zcmMpIHtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKGA2LiR7c3ViU2VjTnVtfSBCZXRhIERpdmVyc2l0eWAsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJCcmF5LUN1cnRpcyBkaXN0YW5jZSBtYXRyaXggc2hvd2luZyBkaXNzaW1pbGFyaXR5IGJldHdlZW4gc2FtcGxlczpcIikpO1xuICAgICAgICBpZiAoZGF0YS5tZXRhZ2Vub21lX2JldGFfbWF0cml4KSB7XG4gICAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVTdHlsZWRUYWJsZShkYXRhLm1ldGFnZW5vbWVfYmV0YV9tYXRyaXguaGVhZGVycywgZGF0YS5tZXRhZ2Vub21lX2JldGFfbWF0cml4LnJvd3MpKTtcbiAgICAgICAgfVxuICAgICAgICBhZGRJbWFnZUlmRXhpc3QoZGF0YS5tZXRhZ2Vub21lX3Bjb2Ffc3JjLCA0NTAsIDI1MCk7XG4gICAgICAgIHN1YlNlY051bSsrO1xuICAgICAgfVxuXG4gICAgICAvLyBLcm9uYSBHcmFwaCAoNi42IG9yIDYuNylcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhgNi4ke3N1YlNlY051bX0gS3JvbmEgSW50ZXJhY3Rpb24gUmVwcmVzZW50YXRpb25gLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICBhZGRJbWFnZUlmRXhpc3QoZGF0YS5tZXRhZ2Vub21lX2tyb25hX3NyYywgNDUwLCAyODApO1xuXG4gICAgICAvLyA3LiBEZWxpdmVyYWJsZXNcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjcuIERhdGEgRGVsaXZlcmFibGVzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKFwiVGhlIGZvbGxvd2luZyBmb2xkZXIgc3RydWN0dXJlIG91dGxpbmVzIHRoZSBmaWxlcyBkZWxpdmVyZWQgZm9yIHRoZSBtZXRhZ2Vub21lIHNlcXVlbmNpbmcgcHJvamVjdDpcIikpO1xuICAgICAgaWYgKGRhdGEuZGVsaXZlcmFibGVzX3RyZWUpIHtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHtcbiAgICAgICAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogZGF0YS5kZWxpdmVyYWJsZXNfdHJlZSwgZm9udDogXCJDb3VyaWVyIE5ld1wiLCBzaXplOiAxNiB9KV0sXG4gICAgICAgICAgc3BhY2luZzogeyBiZWZvcmU6IDEyMCwgYWZ0ZXI6IDEyMCB9XG4gICAgICAgIH0pKTtcbiAgICAgIH1cblxuICAgIH0gZWxzZSBpZiAodGVtcGxhdGVOYW1lID09PSAncmVwb3J0X2NvbXByZWhlbnNpdmUnKSB7XG4gICAgICBidWlsZExlZ2FjeUNvbXByZWhlbnNpdmVEb2N4U2VjdGlvbnMoZGF0YSwgY2hpbGRyZW4sIGFkZEltYWdlSWZFeGlzdCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIENPTVBSRUhFTlNJVkUgVFJBTlNDUklQVE9NRSBSRVBPUlQgU0VDVElPTlMgKERFRkFVTFQpXG4gICAgICAvLyBLZWVwIHRoaXMgb3JkZXIgc3luY2hyb25pemVkIHdpdGggdGVtcGxhdGVzL2ZpbGVzL3JlcG9ydC1jb21wcmVoZW5zaXZlLXJlZmFjdG9yZWQuZWpzLlxuICAgICAgY29uc3Qgc25pcHBldHMgPSAoZGF0YS5zdGF0aWNfc25pcHBldHMgfHwge30pIGFzIGFueTtcbiAgICAgIGNvbnN0IHdldExhYiA9IHNuaXBwZXRzLndldF9sYWIgfHwge307XG4gICAgICBjb25zdCBiaW9pbmZvcm1hdGljcyA9IHNuaXBwZXRzLmJpb2luZm9ybWF0aWNzIHx8IHt9O1xuICAgICAgY29uc3Qgd29ya2Zsb3cgPSBzbmlwcGV0cy53b3JrZmxvdyB8fCB7fTtcbiAgICAgIGNvbnN0IHJlZmVyZW5jZSA9IHNuaXBwZXRzLnJlZmVyZW5jZSB8fCB7fTtcbiAgICAgIGNvbnN0IGFzc2VtYmx5ID0gc25pcHBldHMuYXNzZW1ibHkgfHwge307XG4gICAgICBjb25zdCBkZ2UgPSBzbmlwcGV0cy5kZ2UgfHwge307XG4gICAgICBjb25zdCBmdW5jQXNzZXRzID0gKGRhdGEuZnVuY19hc3NldHMgfHwge30pIGFzIGFueTtcbiAgICAgIGNvbnN0IGRnZVNlY051bSA9IGRhdGEubm92ZWxfaXNvZm9ybXNfY291bnQgJiYgZGF0YS5ub3ZlbF9pc29mb3Jtc19jb3VudCA+IDAgPyA4IDogNztcbiAgICAgIGNvbnN0IGNvcnJlbGF0aW9uU2VjTnVtID0gZGdlU2VjTnVtICsgMTtcbiAgICAgIGNvbnN0IGNyZWF0ZUhlYWRpbmcgPSBjcmVhdGVFZGl0b3JpYWxIZWFkaW5nO1xuICAgICAgY29uc3QgY3JlYXRlUGFyYWdyYXBoID0gY3JlYXRlRWRpdG9yaWFsUGFyYWdyYXBoO1xuICAgICAgY29uc3QgY3JlYXRlU3R5bGVkVGFibGUgPSBjcmVhdGVFZGl0b3JpYWxUYWJsZTtcblxuICAgICAgY29uc3QgYWRkU2VjdGlvbkJyZWFrID0gKCkgPT4gY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHsgY2hpbGRyZW46IFtuZXcgUGFnZUJyZWFrKCldIH0pKTtcbiAgICAgIGNvbnN0IGFkZFRhYmxlVGl0bGUgPSAodGl0bGU6IHN0cmluZykgPT4gY2hpbGRyZW4ucHVzaChuZXcgUGFyYWdyYXBoKHtcbiAgICAgICAgc3BhY2luZzogeyBiZWZvcmU6IDE2MCwgYWZ0ZXI6IDEwMCB9LFxuICAgICAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogdGl0bGUudG9VcHBlckNhc2UoKSwgYm9sZDogdHJ1ZSwgZm9udDogXCJBcmlhbFwiLCBzaXplOiAxOCwgY29sb3I6IFwiMkI2Q0IwXCIgfSldXG4gICAgICB9KSk7XG4gICAgICBjb25zdCBhZGRUYWJsZSA9ICh0aXRsZTogc3RyaW5nLCBoZWFkZXJzOiBzdHJpbmdbXSwgcm93czogc3RyaW5nW11bXSwgZW1wdHlMYWJlbCA9ICdObyBkYXRhIGF2YWlsYWJsZScpID0+IHtcbiAgICAgICAgYWRkVGFibGVUaXRsZSh0aXRsZSk7XG4gICAgICAgIGNvbnN0IHNhZmVSb3dzID0gcm93cy5sZW5ndGggPiAwID8gcm93cyA6IFtoZWFkZXJzLm1hcCgoXywgaW5kZXgpID0+IGluZGV4ID09PSAwID8gZW1wdHlMYWJlbCA6ICcnKV07XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoaGVhZGVycywgc2FmZVJvd3MpKTtcbiAgICAgIH07XG4gICAgICBjb25zdCBhZGRGaWd1cmUgPSAoc3JjOiBzdHJpbmcgfCB1bmRlZmluZWQsIGNhcHRpb246IHN0cmluZywgd2lkdGggPSA0NTAsIGhlaWdodCA9IDMwMCkgPT4ge1xuICAgICAgICBpZiAoc3JjICYmIGFkZEltYWdlSWZFeGlzdChzcmMsIHdpZHRoLCBoZWlnaHQpKSB7XG4gICAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVGaWd1cmVDYXB0aW9uKGNhcHRpb24pKTtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIGNvbnN0IHJvd3NGcm9tVGFibGUgPSAodGFibGU6IGFueSk6IHN0cmluZ1tdW10gPT4gQXJyYXkuaXNBcnJheSh0YWJsZT8ucm93cylcbiAgICAgICAgPyB0YWJsZS5yb3dzLm1hcCgocm93OiBhbnlbXSkgPT4gcm93Lm1hcCgoY2VsbCkgPT4gU3RyaW5nKGNlbGwgPz8gJycpKSlcbiAgICAgICAgOiBbXTtcbiAgICAgIGNvbnN0IGhlYWRlcnNGcm9tVGFibGUgPSAodGFibGU6IGFueSwgZmFsbGJhY2s6IHN0cmluZ1tdKTogc3RyaW5nW10gPT4gQXJyYXkuaXNBcnJheSh0YWJsZT8uaGVhZGVycykgJiYgdGFibGUuaGVhZGVycy5sZW5ndGggPiAwXG4gICAgICAgID8gdGFibGUuaGVhZGVycy5tYXAoKGhlYWRlcjogdW5rbm93bikgPT4gU3RyaW5nKGhlYWRlcikpXG4gICAgICAgIDogZmFsbGJhY2s7XG5cbiAgICAgIC8vIDEuIFByb2plY3QgRGV0YWlsc1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMS4gUHJvamVjdCBEZXRhaWxzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgICAgIGFkZFRhYmxlKFwiVGFibGUgMS4xOiBQcm9qZWN0IFNwZWNpZmljYXRpb25zXCIsIFtcIlBhcmFtZXRlclwiLCBcIlZhbHVlXCJdLCBbXG4gICAgICAgIFtcIlByb2plY3QgSURcIiwgZGF0YS5wcm9qZWN0X2lkXSxcbiAgICAgICAgW1wiU2VydmljZSBUeXBlXCIsIGRhdGEuc2VydmljZV90eXBlIHx8IFwiVHJhbnNjcmlwdG9tZSBTZXF1ZW5jaW5nXCJdLFxuICAgICAgICBbXCJQbGF0Zm9ybVwiLCBkYXRhLnBsYXRmb3JtIHx8IFwiSWxsdW1pbmEgTm92YXNlcSBYIFBsdXNcIl0sXG4gICAgICAgIFtcIlJlYWQgTGVuZ3RoXCIsIGRhdGEucmVhZF9sZW5ndGggfHwgXCIyIFggMTUwIFBFXCJdLFxuICAgICAgICBbXCJEYXRhIFRocm91Z2hwdXRcIiwgZGF0YS5kYXRhX3Rocm91Z2hwdXQgfHwgXCJ+MDZHQiAvIFNhbXBsZVwiXVxuICAgICAgXSk7XG5cbiAgICAgIC8vIDIuIFNhbXBsZSBEZXRhaWxzXG4gICAgICBhZGRTZWN0aW9uQnJlYWsoKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjIuIFNhbXBsZSBEZXRhaWxzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgICAgIGNvbnN0IHFEYXRhID0gZGF0YS5xdWJpdF9kYXRhIGFzIGFueTtcbiAgICAgIGNvbnN0IHFIZWFkZXJzID0gcURhdGE/LmhlYWRlcnMgPyBbXCJTLk4uXCIsIC4uLnFEYXRhLmhlYWRlcnMubWFwKChoZWFkZXI6IHVua25vd24pID0+IFN0cmluZyhoZWFkZXIpKV0gOiBbXCJTLk4uXCIsIFwiU2FtcGxlIElEXCIsIFwiQ29uYy4gKG5nL1x1MDBCNUwpXCIsIFwiVm9sdW1lIChcdTAwQjVMKVwiLCBcIllpZWxkIChcdTAwQjVnKVwiLCBcIlJlbWFya3NcIl07XG4gICAgICBjb25zdCBxUm93cyA9IHFEYXRhPy5oZWFkZXJzICYmIHFEYXRhPy5yb3dzXG4gICAgICAgID8gcURhdGEucm93cy5tYXAoKHJvdzogYW55W10sIGluZGV4OiBudW1iZXIpID0+IFtTdHJpbmcoaW5kZXggKyAxKSwgLi4ucm93Lm1hcCgoY2VsbCkgPT4gU3RyaW5nKGNlbGwgPz8gJycpKV0pXG4gICAgICAgIDogQXJyYXkuaXNBcnJheShxRGF0YSkgPyBxRGF0YS5tYXAoKHJvdzogYW55LCBpbmRleDogbnVtYmVyKSA9PiBbU3RyaW5nKGluZGV4ICsgMSksIHJvdy5zYW1wbGVfaWQgfHwgJycsIHJvdy5jb25jIHx8ICdOL0EnLCByb3cudm9sIHx8ICdOL0EnLCByb3cueWllbGQgfHwgJ04vQScsIHJvdy5yZW1hcmtzIHx8ICcnXSkgOiBbXTtcbiAgICAgIGFkZFRhYmxlKFwiVGFibGUgMi4xOiBTYW1wbGUgU3BlY2lmaWNhdGlvbnNcIiwgW1wiUGFyYW1ldGVyXCIsIFwiVmFsdWVcIl0sIFtcbiAgICAgICAgW1wiVHlwZSBvZiBTYW1wbGVcIiwgZGF0YS5zYW1wbGVfdHlwZSB8fCBcIkxlYWZcIl0sXG4gICAgICAgIFtcIk5vLiBvZiBTYW1wbGVzXCIsIFN0cmluZyhkYXRhLnNhbXBsZV9jb3VudCldLFxuICAgICAgICBbXCJTYW1wbGVzIElEXCIsIGRhdGEuc2FtcGxlcy5qb2luKCcsICcpXSxcbiAgICAgICAgW1wiU2hpcHBpbmcgQ29uZGl0aW9uXCIsIGRhdGEuc2hpcHBpbmdfY29uZGl0aW9uIHx8IFwiTkFcIl0sXG4gICAgICAgIFtcIk5vLiBvZiBMaWJyYXJpZXMgUHJlcGFyZWRcIiwgZGF0YS5ub19vZl9saWJyYXJpZXNfcHJlcGFyZWQgfHwgU3RyaW5nKGRhdGEuc2FtcGxlX2NvdW50KV1cbiAgICAgIF0pO1xuICAgICAgYWRkVGFibGUoXCJUYWJsZSAyLjI6IFJOQSBRdWFudGlmaWNhdGlvbiAoUXViaXQpXCIsIHFIZWFkZXJzLCBxUm93cywgXCJObyBRdWJpdCBkYXRhIGF2YWlsYWJsZVwiKTtcblxuICAgICAgLy8gMy4gTWV0aG9kc1xuICAgICAgYWRkU2VjdGlvbkJyZWFrKCk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIzLiBNZXRob2RzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjMuMS4gSXNvbGF0aW9uIGFuZCBRdWFudGl0YXRpdmUgYW5hbHlzaXMgb2YgUk5BOlwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaCh3ZXRMYWIucm5hX2lzb2xhdGlvbl9xYyB8fCBcIlJOQSB3YXMgZXh0cmFjdGVkIGZyb20gc2FtcGxlcyB1c2luZyBzdGFuZGFyZCBtZXRob2RzLiBSTkEgcXVhbnRpdHkgd2FzIG1lYXN1cmVkIHVzaW5nIFF1Yml0XHUwMEFFIDQuMCBmbHVvcm9tZXRlciBhbmQgcXVhbGl0eSBhbmFseXplZCBvbiAxJSBhZ2Fyb3NlIGdlbC5cIikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMy4yLiBQcmVwYXJhdGlvbiBvZiBMaWJyYXJ5OlwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaCh3ZXRMYWIubGlicmFyeV9wcmVwYXJhdGlvbiB8fCBcIlRoZSBwYWlyZWQtZW5kIHNlcXVlbmNpbmcgbGlicmFyeSB3YXMgcHJlcGFyZWQgdXNpbmcgS0FQQSBtUk5BIEh5cGVyUHJlcCBLaXQgZm9yIElsbHVtaW5hLiBtUk5BIGVucmljaG1lbnQgd2FzIHBlcmZvcm1lZCwgZnJhZ21lbnRlZCwgYW5kIHN1YmplY3RlZCB0byBjRE5BIHN5bnRoZXNpcyBhbmQgYWRhcHRlciBsaWdhdGlvbi5cIikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMy4zLiBRdWFudGl0eSBhbmQgcXVhbGl0eSBjaGVjayAoUUMpIG9mIGxpYnJhcnkgb24gQWdpbGVudCBUYXBlIFN0YXRpb24gNDE1MDpcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgod2V0TGFiLmxpYnJhcnlfcWMgfHwgXCJUaGUgYW1wbGlmaWVkIGxpYnJhcmllcyB3ZXJlIGFuYWx5emVkIG9uIFRhcGVTdGF0aW9uIDQxNTAgKEFnaWxlbnQgVGVjaG5vbG9naWVzKSB1c2luZyBIaWdoIFNlbnNpdGl2aXR5IEQxMDAwIFNjcmVlblRhcGVcdTAwQUUgYXMgcGVyIG1hbnVmYWN0dXJlcidzIGluc3RydWN0aW9ucy5cIikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMy40LiBDbHVzdGVyIEdlbmVyYXRpb24gYW5kIFNlcXVlbmNpbmc6XCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKHdldExhYi5jbHVzdGVyX2dlbmVyYXRpb24gfHwgXCJBZnRlciBvYnRhaW5pbmcgdGhlIFF1Yml0IGNvbmNlbnRyYXRpb24gZm9yIHRoZSBsaWJyYXJ5IGFuZCB0aGUgbWVhbiBwZWFrIHNpemUgZnJvbSBUYXBlIFN0YXRpb24gcHJvZmlsZSwgbGlicmFyeSB3aWxsIGJlIGxvYWRlZCBvbnRvIElsbHVtaW5hIE5vdmFzZXEgcGxhdGZvcm0gZm9yIGNsdXN0ZXIgZ2VuZXJhdGlvbiBhbmQgc2VxdWVuY2luZy5cIikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMy41LiBSZXN1bHRzOiBSTkEgUUMgb24gMS4wJSBhZ2Fyb3NlIGdlbFwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChcIlJOQSBxdWFsaXR5IHdhcyB2YWxpZGF0ZWQgdXNpbmcgMSUgQWdhcm9zZSBHZWwgZWxlY3Ryb3Bob3Jlc2lzIHRvIGVuc3VyZSBpbnRhY3Qgcmlib3NvbWFsIFJOQSBiYW5kcyAoMjhTIGFuZCAxOFMpLlwiKSk7XG4gICAgICBhZGRGaWd1cmUoZGF0YS5nZWxfaW1hZ2Vfc3JjLCBcIkZpZ3VyZSAzLjE6IFJOQSBRQyBvbiAxJSBhZ2Fyb3NlIGdlbFwiLCA0MzAsIDI3MCk7XG4gICAgICBhZGRGaWd1cmUoZGF0YS5nZWxfaW1hZ2Vfc3JjMiwgXCJGaWd1cmUgMy4yOiBSTkEgUUMgb24gMSUgYWdhcm9zZSBnZWwgKGNvbnRpbnVlZClcIiwgNDMwLCAyNzApO1xuICAgICAgaWYgKGRhdGEubGFuZV9tYXBwaW5nPy5oZWFkZXJzPy5sZW5ndGgpIHtcbiAgICAgICAgYWRkVGFibGUoXCJMYW5lIElEIHRvIFNhbXBsZSBOYW1lIE1hcHBpbmdcIiwgZGF0YS5sYW5lX21hcHBpbmcuaGVhZGVycywgcm93c0Zyb21UYWJsZShkYXRhLmxhbmVfbWFwcGluZykpO1xuICAgICAgfVxuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiMy42LiBRdWFudGlmaWNhdGlvbiB1c2luZyBRdWJpdCA0LjAgRmx1b3JvbWV0ZXJcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgYWRkVGFibGUoXCJUYWJsZSAzLjI6IFJOQSBRdWFudGlmaWNhdGlvbiAoUXViaXQpXCIsIHFIZWFkZXJzLCBxUm93cywgXCJObyBRdWJpdCBkYXRhIGF2YWlsYWJsZVwiKTtcblxuICAgICAgLy8gNC4gV2V0IExhYiBRQ1xuICAgICAgYWRkU2VjdGlvbkJyZWFrKCk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI0LiBRdWFudGl0eSBhbmQgcXVhbGl0eSBjaGVjayAoUUMpIG9mIGxpYnJhcnkgb24gQWdpbGVudCBUYXBlIFN0YXRpb24gNDE1MFwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI0LjEuIFRhcGVTdGF0aW9uIHByb2ZpbGVzIG9mIGxpYnJhcnkgbG9hZGVkIGluIEFnaWxlbnQgSGlnaCBTZW5zaXRpdml0eSBEMTAwMFNjcmVlblRhcGVcdTAwQUU6XCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKFwiQWdpbGVudCBIaWdoIFNlbnNpdGl2aXR5IEQxMDAwIFNjcmVlblRhcGVcdTAwQUUgcHJvZmlsZXMgZm9yIHByZXBhcmVkIGxpYnJhcmllcyBhcmUgc2hvd24gYmVsb3c6XCIpKTtcbiAgICAgIGlmIChkYXRhLnRhcGVzdGF0aW9uX2ltYWdlcz8ubGVuZ3RoKSB7XG4gICAgICAgIGRhdGEudGFwZXN0YXRpb25faW1hZ2VzLmZvckVhY2goKGltYWdlLCBpbmRleCkgPT4gYWRkRmlndXJlKGltYWdlLnNyYywgYEZpZ3VyZSA0LjEuJHtpbmRleCArIDF9OiAke2ltYWdlLnNhbXBsZV9pZH1gLCA0NTAsIDMwMCkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJUYXBlU3RhdGlvbiBwcm9maWxlIGltYWdlcyBub3Qgc3VwcGxpZWQgb3IgZW1iZWRkZWQuXCIsIHsgaXRhbGljOiB0cnVlIH0pKTtcbiAgICAgIH1cblxuICAgICAgLy8gNS4gQmlvaW5mb3JtYXRpY3MgQW5hbHlzaXNcbiAgICAgIGFkZFNlY3Rpb25CcmVhaygpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiNS4gQmlvaW5mb3JtYXRpY3MgQW5hbHlzaXNcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMSkpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoYmlvaW5mb3JtYXRpY3MuYW5hbHlzaXNfaW50cm8gfHwgXCJCaW9pbmZvcm1hdGljcyBhbmFseXNpcyBpbmNsdWRlcyByZWFkIGZpbHRlcmluZywgbWFwcGluZywgYXNzZW1ibHksIGRpZmZlcmVudGlhbCBleHByZXNzaW9uLCBhbmQgZnVuY3Rpb25hbCBhbm5vdGF0aW9uLlwiKSk7XG4gICAgICBhZGRGaWd1cmUoZGF0YS53b3JrZmxvd19maWd1cmVfc3JjLCBcIkZpZ3VyZSA1LjE6IEJpb2luZm9ybWF0aWNzIEFuYWx5c2lzIFdvcmtmbG93XCIsIDUwMCwgNTgwKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjUuMS4gQmlvaW5mb3JtYXRpY3MgV29ya2Zsb3dcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoYmlvaW5mb3JtYXRpY3Mud29ya2Zsb3dfbmFycmF0aXZlIHx8IFwiV29ya2Zsb3cgb3ZlcnZpZXc6IFJhdyBkYXRhIHdhcyBmaWx0ZXJlZCB0byByZW1vdmUgYWRhcHRlcnMgYW5kIGxvdy1xdWFsaXR5IGJhc2VzLiBDbGVhbiByZWFkcyB0aHVzIHByb2R1Y2VkIHdlcmUgdXNlZCBmb3IgYW5hbHlzaXMuXCIpKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjUuMi4gRGV0YWlsIG9mIFNvZnR3YXJlIHVzZWQgZm9yIGFuYWx5c2lzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgIGNvbnN0IHNvZnR3YXJlUm93cyA9IHJvd3NGcm9tVGFibGUod29ya2Zsb3cuc29mdHdhcmVfdGFibGUpO1xuICAgICAgYWRkVGFibGUoXCJUYWJsZSA1LjIuMTogU29mdHdhcmUgU3RhY2tcIiwgaGVhZGVyc0Zyb21UYWJsZSh3b3JrZmxvdy5zb2Z0d2FyZV90YWJsZSwgW1wiU29mdHdhcmVcIiwgXCJWZXJzaW9uXCIsIFwiQXBwbGljYXRpb25cIl0pLCBzb2Z0d2FyZVJvd3MubGVuZ3RoID8gc29mdHdhcmVSb3dzIDogW1xuICAgICAgICBbXCJUcmltIEdhbG9yZVwiLCBcIjAuNi40XCIsIFwiQWRhcHRlciBhbmQgbG93LXF1YWxpdHkgZGF0YSByZW1vdmFsXCJdLFxuICAgICAgICBbXCJTVEFSXCIsIFwiMi43LjEwXCIsIFwiTWFwcGluZyBvZiByZWFkcyB0byByZWZlcmVuY2UgZ2Vub21lXCJdLFxuICAgICAgICBbXCJTdHJpbmd0aWVcIiwgXCIyLjIuMVwiLCBcIlJlZmVyZW5jZSBiYXNlZCBhc3NlbWJseVwiXSxcbiAgICAgICAgW1wiZ2ZmY29tcGFyZVwiLCBcIjAuMTIuNlwiLCBcIkNvbXBhcmluZyByZWZlcmVuY2UgZ2Vub21lIEdGRiB3aXRoIG1lcmdlZCBHRkYgZmlsZSBnZW5lcmF0ZWQgZnJvbSBTdHJpbmdUaWVcIl0sXG4gICAgICAgIFtcIkJsYXN0eFwiLCBcIjIuMzAuMCtcIiwgXCJTaW1pbGFyaXR5IHNlYXJjaCBhZ2FpbnN0IE5DQkkgTlIgZGF0YWJhc2VcIl0sXG4gICAgICAgIFtkYXRhLmRnZU1ldGhvZCB8fCBcIkRFU2VxMlwiLCBkYXRhLmRnZU1ldGhvZCA9PT0gXCJlZGdlUlwiID8gXCIzLjYuMlwiIDogXCIxLjM0LjBcIiwgXCJEaWZmZXJlbnRpYWwgZXhwcmVzc2lvbiBhbmFseXNpcyBhbmQgaXRzIHZpc3VhbGl6YXRpb25cIl1cbiAgICAgIF0pO1xuXG4gICAgICAvLyA1LjMuIERhdGEgU3RhdGlzdGljc1xuICAgICAgaWYgKGRhdGEuc2VxdWVuY2luZ19zdGF0cz8ubGVuZ3RoKSB7XG4gICAgICAgIGFkZFNlY3Rpb25CcmVhaygpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI1LjMuIERhdGEgc3RhdGlzdGljc1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKHNuaXBwZXRzLmRhdGFfc3RhdHM/LmlsbHVtaW5hX2ludHJvIHx8IFwiTmV4dC1nZW5lcmF0aW9uIHNlcXVlbmNpbmcgc3RhdGlzdGljcyBmb3IgcmF3IGRhdGEgZ2VuZXJhdGVkIG9uIHRoZSBOb3Zhc2VxIHBsYXRmb3JtIGFyZSBwcm92aWRlZCBpbiB0aGUgdGFibGUgYmVsb3cuXCIpKTtcbiAgICAgICAgYWRkVGFibGUoXCJUYWJsZSA1LjMuMTogU2VxdWVuY2luZyBEYXRhIFN0YXRpc3RpY3NcIiwgW1wiU2FtcGxlXCIsIFwiVG90YWwgUmVhZHMgaW4gUjFcIiwgXCJUb3RhbCBSZWFkcyBpbiBSMlwiLCBcIlRvdGFsIFJlYWRzIChSMStSMilcIiwgXCJUb3RhbCBCYXNlc1wiLCBcIkRhdGEgKEdCKVwiXSwgZGF0YS5zZXF1ZW5jaW5nX3N0YXRzLm1hcCgocm93OiBhbnkpID0+IFtcbiAgICAgICAgICBTdHJpbmcocm93LnNhbXBsZSA/PyAnJyksIFN0cmluZyhyb3cudG90YWxfcmVhZHNfcjEgPz8gJ04vQScpLCBTdHJpbmcocm93LnRvdGFsX3JlYWRzX3IyID8/ICdOL0EnKSwgU3RyaW5nKHJvdy50b3RhbF9yZWFkcyA/PyAnTi9BJyksIFN0cmluZyhyb3cudG90YWxfYmFzZXMgPz8gJ04vQScpLCBTdHJpbmcocm93LmRhdGFfZ2IgPz8gJ04vQScpXG4gICAgICAgIF0pKTtcbiAgICAgIH1cblxuICAgICAgLy8gNS40LiBSZWZlcmVuY2UgR2Vub21lXG4gICAgICBpZiAoZGF0YS5yZWZlcmVuY2Vfb3JnYW5pc20pIHtcbiAgICAgICAgYWRkU2VjdGlvbkJyZWFrKCk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjUuNC4gUmVmZXJlbmNlIGdlbm9tZSBpbmZvcm1hdGlvblwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKHJlZmVyZW5jZS5nZW5vbWVfc291cmNlIHx8IGBUaGUgcmVmZXJlbmNlIGdlbm9tZSBvZiAke2RhdGEucmVmZXJlbmNlX29yZ2FuaXNtfSB3YXMgdXNlZCBmb3IgYWxpZ25tZW50IGFuZCBhbm5vdGF0aW9uLmApKTtcbiAgICAgICAgY29uc3QgcmVmUm93czogc3RyaW5nW11bXSA9IFtdO1xuICAgICAgICBpZiAoZGF0YS5yZWZfc3RhdHM/LnRvdGFsX3NjYWZmb2xkcyAmJiBkYXRhLnJlZl9zdGF0cy50b3RhbF9zY2FmZm9sZHMgIT09ICdOL0EnKSB7XG4gICAgICAgICAgcmVmUm93cy5wdXNoKFtcIlRvdGFsIENocm9tb3NvbWVzL1NjYWZmb2xkc1wiLCBTdHJpbmcoZGF0YS5yZWZfc3RhdHMudG90YWxfc2NhZmZvbGRzKV0pO1xuICAgICAgICAgIHJlZlJvd3MucHVzaChbXCJUb3RhbCBHZW5vbWUgTGVuZ3RoIChicClcIiwgU3RyaW5nKGRhdGEucmVmX3N0YXRzLmdlbm9tZV9sZW5ndGggfHwgJ04vQScpXSk7XG4gICAgICAgICAgcmVmUm93cy5wdXNoKFtcIk1lYW4gU2NhZmZvbGQgU2l6ZVwiLCBTdHJpbmcoZGF0YS5yZWZfc3RhdHMubWVhbl9zY2FmZm9sZF9zaXplIHx8ICdOL0EnKV0pO1xuICAgICAgICAgIHJlZlJvd3MucHVzaChbXCJNYXggU2NhZmZvbGQgU2l6ZSAoYnApXCIsIFN0cmluZyhkYXRhLnJlZl9zdGF0cy5tYXhfc2NhZmZvbGRfc2l6ZSB8fCAnTi9BJyldKTtcbiAgICAgICAgfVxuICAgICAgICByZWZSb3dzLnB1c2goW1wiVG90YWwgR2VuZXMgQW5ub3RhdGVkXCIsIFN0cmluZyhkYXRhLnRvdGFsX2dlbmVzIHx8ICdOL0EnKV0pO1xuICAgICAgICBhZGRUYWJsZShcIlRhYmxlIDUuNC4xOiBSZWZlcmVuY2UgR2Vub21lIFN0YXRpc3RpY3NcIiwgW1wiRGVzY3JpcHRpb25cIiwgXCJTdGF0c1wiXSwgcmVmUm93cyk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKCdUaGUgcmVmZXJlbmNlIEdGRiBmaWxlIGNvbnRhaW5zIGdlbm9tZSBhbm5vdGF0aW9uLiBJdCBpbmNsdWRlcyBpbmZvcm1hdGlvbiByZWdhcmRpbmcgZ2VuZXMgYW5kIHByb3RlaW5zLiBUaGUgZmFzdGEgc2VxdWVuY2UgYW5kIGNvcnJlc3BvbmRpbmcgR0ZGIGZpbGUgYXJlIHByb3ZpZGVkIGluIHRoZSBcIjAyX1JlZmVyZW5jZV9HZW5vbWVfYW5kX0dGRlwiIGRlbGl2ZXJhYmxlcyBmb2xkZXIuJykpO1xuICAgICAgICBjb25zdCBmZWF0dXJlUm93cyA9IGRhdGEucmVmX3N0YXRzPy5mZWF0dXJlcyAmJiB0eXBlb2YgZGF0YS5yZWZfc3RhdHMuZmVhdHVyZXMgPT09ICdvYmplY3QnXG4gICAgICAgICAgPyBPYmplY3Qua2V5cyhkYXRhLnJlZl9zdGF0cy5mZWF0dXJlcyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikuc29ydCgpLm1hcCgoa2V5KSA9PiBba2V5LCBOdW1iZXIoKGRhdGEucmVmX3N0YXRzLmZlYXR1cmVzIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVtrZXldKS50b0xvY2FsZVN0cmluZygpXSlcbiAgICAgICAgICA6IFtdO1xuICAgICAgICBpZiAoZmVhdHVyZVJvd3MubGVuZ3RoKSBhZGRUYWJsZShcIlRhYmxlIDUuNC4yOiBEZXRhaWwgSW5mb3JtYXRpb24gb2YgR0ZGIGZpbGVcIiwgW1wiR2Vub21lIGVsZW1lbnRzXCIsIFwiIyBTZXF1ZW5jZXNcIl0sIGZlYXR1cmVSb3dzKTtcbiAgICAgIH1cblxuICAgICAgLy8gNS41LiBNYXBwaW5nXG4gICAgICBpZiAoZGF0YS5tYXBwaW5nX3N0YXRzPy5sZW5ndGgpIHtcbiAgICAgICAgYWRkU2VjdGlvbkJyZWFrKCk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjUuNS4gTWFwcGluZyB0byByZWZlcmVuY2UgZ2Vub21lXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoc25pcHBldHMubWFwcGluZz8uc3Rhcl9tZXRob2RvbG9neSB8fCBcIkFsaWdubWVudCB0byB0aGUgcmVmZXJlbmNlIGdlbm9tZSBhbGxvd3MgdGhlIGlkZW50aWZpY2F0aW9uIG9mIHJlYWRzIG9yaWdpbmF0aW5nIGZyb20gc3BlY2lmaWMgbG9jaS4gTWFwcGluZyByZXN1bHRzIHNob3cgaGlnaCBwZXJjZW50YWdlcyBvZiB1bmlxdWVseSBtYXBwZWQgcmVhZHMgZm9yIG1vc3Qgc2FtcGxlcy5cIikpO1xuICAgICAgICBhZGRUYWJsZShcIlRhYmxlIDUuNS4xOiBNYXBwaW5nIFN0YXRpc3RpY3NcIiwgW1wiU2FtcGxlIE5hbWVcIiwgXCJUb3RhbCBDbGVhbiBSZWFkc1wiLCBcIk5vLiBvZiBNYXBwZWQgUmVhZHNcIiwgXCIlIE1hcHBlZFwiLCBcIiMgVW5pcXVlbHkgTWFwcGVkXCIsIFwiJSBVbmlxdWVseSBNYXBwZWRcIl0sIGRhdGEubWFwcGluZ19zdGF0cy5tYXAoKHJvdzogYW55KSA9PiBbXG4gICAgICAgICAgU3RyaW5nKHJvdy5zYW1wbGVfbmFtZSA/PyAnJyksIFN0cmluZyhyb3cudG90YWxfcmVhZHMgPz8gJ04vQScpLCBTdHJpbmcocm93Lm1hcHBlZF9yZWFkcyA/PyAnTi9BJyksIFN0cmluZyhyb3cucGVyY2VudF9tYXBwZWQgPz8gJ04vQScpLCBTdHJpbmcocm93LnVuaXF1ZV9yZWFkcyA/PyAnTi9BJyksIFN0cmluZyhyb3cucGVyY2VudF91bmlxdWUgPz8gJ04vQScpXG4gICAgICAgIF0pKTtcbiAgICAgIH1cblxuICAgICAgLy8gNS42LiBUcmFuc2NyaXB0IEFzc2VtYmx5XG4gICAgICBpZiAoZGF0YS5hc3NlbWJseV9zdGF0cz8ubGVuZ3RoKSB7XG4gICAgICAgIGFkZFNlY3Rpb25CcmVhaygpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI1LjYuIFRyYW5zY3JpcHQgYXNzZW1ibHlcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChhc3NlbWJseS5zdHJpbmd0aWVfbWV0aG9kb2xvZ3kgfHwgXCJTdHJpbmdUaWUgYXNzZW1ibGVzIHRyYW5zY3JpcHRzIGZyb20gUk5BLXNlcSByZWFkcyB0aGF0IGhhdmUgYmVlbiBhbGlnbmVkIHRvIHRoZSBnZW5vbWUuXCIpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoYXNzZW1ibHkuc3RyaW5ndGllX21lcmdlIHx8IFwiQWZ0ZXIgYXNzZW1ibGluZyBlYWNoIHNhbXBsZSwgdGhlIGZ1bGwgc2V0IG9mIGFzc2VtYmxpZXMgaXMgcGFzc2VkIHRvIFN0cmluZ1RpZSdzIG1lcmdlIGZ1bmN0aW9uLlwiKSk7XG4gICAgICAgIGFkZEZpZ3VyZShkYXRhLnN0cmluZ3RpZV9tZXJnZV9maWd1cmVfc3JjLCBcIkZpZ3VyZSA1LjYuMTogRXhwbGFuYXRpb24gb2YgbWVyZ2luZyB0cmFuc2NyaXB0IGFzc2VtYmxpZXMgdXNpbmcgU3RyaW5nVGllXHUyMDE5cyBtZXJnZSBmdW5jdGlvbi5cIiwgNDUwLCAzMDApO1xuICAgICAgICBhZGRUYWJsZShcIlRhYmxlIDUuNi4xOiBBc3NlbWJseSBTdGF0aXN0aWNzXCIsIFtcIlNhbXBsZSBOYW1lXCIsIFwiIyBBc3NlbWJsZWQgVHJhbnNjcmlwdHNcIiwgXCJUb3RhbCAoYnApXCIsIFwiTWVhbiBTaXplIChicClcIiwgXCJNYXggU2l6ZSAoYnApXCJdLCBkYXRhLmFzc2VtYmx5X3N0YXRzLm1hcCgocm93OiBhbnkpID0+IFtcbiAgICAgICAgICBTdHJpbmcocm93LnNhbXBsZSA/PyAnJyksIFN0cmluZyhyb3cubnVtX3RyYW5zY3JpcHRzID8/ICcnKSwgU3RyaW5nKHJvdy50b3RhbF9icCA/PyAnTi9BJyksIFN0cmluZyhyb3cubWVhbl9zaXplID8/ICcnKSwgU3RyaW5nKHJvdy5tYXhfc2l6ZSA/PyAnTi9BJylcbiAgICAgICAgXSkpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaCgnVGhlIG91dHB1dCBjb25zaXN0cyBvZiBhc3NlbWJsZWQgZ2VuZS90cmFuc2NyaXB0IEdURiBmaWxlcyBhbmQgdHJhbnNjcmlwdCBzZXF1ZW5jZXMgcHJvdmlkZWQgaW4gdGhlIFwiMDNfdHJhbnNjcmlwdF9hc3NlbWJseV9ndGZcIiBhbmQgXCIwNF90cmFuc2NyaXB0X3NlcXVlbmNlc19mYXN0YVwiIGRlbGl2ZXJhYmxlcyBmb2xkZXJzLicpKTtcbiAgICAgIH1cblxuICAgICAgLy8gNS43LiBOb3ZlbCBJc29mb3Jtc1xuICAgICAgaWYgKGRhdGEubm92ZWxfaXNvZm9ybXNfY291bnQgJiYgZGF0YS5ub3ZlbF9pc29mb3Jtc19jb3VudCA+IDApIHtcbiAgICAgICAgYWRkU2VjdGlvbkJyZWFrKCk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjUuNy4gQ29tcGFyaXNvbiBvZiBhc3NlbWJsZWQgdHJhbnNjcmlwdHMgd2l0aCByZWZlcmVuY2UgdHJhbnNjcmlwdHNcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChhc3NlbWJseS5nZmZjb21wYXJlX21ldGhvZG9sb2d5IHx8IFwiRm9yIGNvbXBhcmlzb24gb2YgYXNzZW1ibGVkIHRyYW5zY3JpcHRzIHdpdGggcmVmZXJlbmNlIHRyYW5zY3JpcHRzLCBHZmZjb21wYXJlIHV0aWxpdHkgd2FzIHJ1bi5cIikpO1xuICAgICAgICBhZGRGaWd1cmUoZGF0YS5nZmZjb21wYXJlX2NvZGVzX3NyYywgXCJGaWd1cmUgNS43LjE6IERpZmZlcmVudCBjbGFzcyBjb2RlcyBhbmQgdGhlaXIgZGVzY3JpcHRpb25zXCIsIDQ1MCwgMzAwKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiNS43LjEuIElkZW50aWZpY2F0aW9uIG9mIG5vdmVsIGlzb2Zvcm0gdHJhbnNjcmlwdHNcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMykpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChhc3NlbWJseS5ub3ZlbF9pc29mb3JtcyB8fCBcIlRvIGlkZW50aWZ5IG5vdmVsIGlzb2Zvcm0gdHJhbnNjcmlwdHMgbm90IHByZXNlbnQgaW4gdGhlIHJlZmVyZW5jZSBHVEYgZmlsZSwgZ2ZmY29tcGFyZSB1dGlsaXR5IHdhcyBydW4uXCIpKTtcbiAgICAgIH1cblxuICAgICAgLy8gNS44LiBER0UgYW5kIEdPL0tFR0cgYW5hbHlzaXNcbiAgICAgIGlmIChkYXRhLmRnZV9maWd1cmVzPy5sZW5ndGgpIHtcbiAgICAgICAgYWRkU2VjdGlvbkJyZWFrKCk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhgNS4ke2RnZVNlY051bX0uIERpZmZlcmVudGlhbCBleHByZXNzaW9uIGFuYWx5c2lzYCwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChkZ2UuaW50cm8gfHwgJycpKTtcbiAgICAgICAgYWRkVGFibGUoYFRhYmxlIDUuJHtkZ2VTZWNOdW19LjE6IENvbXBhcmlzb24gaW5mb3JtYXRpb25gLCBoZWFkZXJzRnJvbVRhYmxlKGRhdGEuZGdlX2NvbXBhcmlzb25fdGFibGUsIFtcIkNvbXBhcmlzb25cIiwgXCJEZXNjcmlwdGlvblwiXSksIHJvd3NGcm9tVGFibGUoZGF0YS5kZ2VfY29tcGFyaXNvbl90YWJsZSksIFwiQ29tcGFyaXNvbiB0YWJsZSB1bmF2YWlsYWJsZVwiKTtcbiAgICAgICAgYWRkVGFibGUoYFRhYmxlIDUuJHtkZ2VTZWNOdW19LjI6IFNhbXBsZSBkZXNjcmlwdGlvbmAsIGhlYWRlcnNGcm9tVGFibGUoZGF0YS5kZ2VfZ3JvdXBfdGFibGUsIFtcIkdyb3VwIE5hbWVcIiwgXCJTYW1wbGUgTmFtZVwiXSksIHJvd3NGcm9tVGFibGUoZGF0YS5kZ2VfZ3JvdXBfdGFibGUpLCBcIkdyb3VwIHRhYmxlIHVuYXZhaWxhYmxlXCIpO1xuICAgICAgICBpZiAoZGF0YS5kaWZmX2V4cHJfc3RhdHM/Lmxlbmd0aCkge1xuICAgICAgICAgIGFkZFRhYmxlKGBUYWJsZSA1LiR7ZGdlU2VjTnVtfS41OiBEaWZmZXJlbnRpYWwgZXhwcmVzc2lvbiBhbmFseXNpcyBzdGF0aXN0aWNzYCwgW1wiQ29tcGFyaXNvblwiLCBcIlRvdGFsIEdlbmVzXCIsIFwiRG93bnJlZ3VsYXRlZFwiLCBcIlVwcmVndWxhdGVkXCIsIFwiU2lnbmlmaWNhbnRseSBEb3ducmVndWxhdGVkXCIsIFwiU2lnbmlmaWNhbnRseSBVcHJlZ3VsYXRlZFwiLCBcIlRvdGFsIFNpZ25pZmljYW50XCJdLCBkYXRhLmRpZmZfZXhwcl9zdGF0cy5tYXAoKHJvdzogYW55KSA9PiBbXG4gICAgICAgICAgICBTdHJpbmcocm93LmNvbXBhcmlzb24gPz8gJycpLCBTdHJpbmcocm93LnRvdGFsX2dlbmVzID8/IDApLCBTdHJpbmcocm93LnJhd19kb3duID8/IDApLCBTdHJpbmcocm93LnJhd191cCA/PyAwKSwgU3RyaW5nKHJvdy5zaWdfZG93biA/PyAwKSwgU3RyaW5nKHJvdy5zaWdfdXAgPz8gMCksIFN0cmluZyhyb3cudG90YWxfc2lnID8/IDApXG4gICAgICAgICAgXSkpO1xuICAgICAgICB9XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhgNS4ke2RnZVNlY051bX0uMS4gTUEgYW5kIFZvbGNhbm8gcGxvdHMgZm9yIGRpZmZlcmVudGlhbGx5IGV4cHJlc3NlZCBnZW5lc2AsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzMpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoZGdlLm1hX3Bsb3RfdGV4dCB8fCBkZ2Uudm9sY2Fub19wbG90X3RleHQgfHwgJ0RpZmZlcmVudGlhbCBleHByZXNzaW9uIHBsb3RzIGFyZSBwcm92aWRlZCBmb3IgZWFjaCBjb21wYXJpc29uLicpKTtcbiAgICAgICAgZGF0YS5kZ2VfZmlndXJlcy5mb3JFYWNoKChmaWd1cmU6IGFueSkgPT4ge1xuICAgICAgICAgIGlmIChmaWd1cmUuaGVhdG1hcF9wbmdfc3JjKSBhZGRGaWd1cmUoZmlndXJlLmhlYXRtYXBfcG5nX3NyYywgYEZpZ3VyZSA1LiR7ZGdlU2VjTnVtfS4zOiBFeHByZXNzaW9uIGhlYXRtYXAgZm9yICR7ZmlndXJlLmNvbXBhcmlzb24gfHwgJ2NvbXBhcmlzb24nfS5gLCA1MDAsIDM1MCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICBpZiAoZGF0YS5nb19kaXN0cmlidXRpb24/Lmxlbmd0aCkge1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoYDUuJHtkZ2VTZWNOdW19LjQuIEdlbmUgT250b2xvZ3kgKEdPKSBhbmFseXNpcyBmb3Igc2lnbmlmaWNhbnQgREVHYCwgSGVhZGluZ0xldmVsLkhFQURJTkdfMykpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaCgnR08gd2FzIGFzc2lnbmVkIHRvIHNpZ25pZmljYW50IGRpZmZlcmVudGlhbGx5IGV4cHJlc3NlZCB0cmFuc2NyaXB0cyB1c2luZyBCbGFzdDJnbyBjbGkuIFRoZSBHTyBkb21haW4gZGlzdHJpYnV0aW9uIGlzIHNob3duIGluIHRoZSB0YWJsZSBiZWxvdzonKSk7XG4gICAgICAgIGFkZFRhYmxlKGBUYWJsZSA1LiR7ZGdlU2VjTnVtfS42OiBHTyBEaXN0cmlidXRpb25gLCBbXCJTYW1wbGUgTmFtZVwiLCBcIlNpZ25pZmljYW50IERHRVwiLCBcIiMgU2VxIHdpdGggR09cIiwgXCJCaW9sb2dpY2FsIFByb2Nlc3NcIiwgXCJDZWxsdWxhciBDb21wb25lbnRcIiwgXCJNb2xlY3VsYXIgRnVuY3Rpb25cIl0sIGRhdGEuZ29fZGlzdHJpYnV0aW9uLm1hcCgocm93OiBhbnkpID0+IFtcbiAgICAgICAgICBTdHJpbmcocm93LmNvbWJpbmF0aW9uID8/ICcnKSwgU3RyaW5nKHJvdy5zaWdfZGdlID8/IDApLCBTdHJpbmcocm93LnNxX2dvID8/IDApLCBTdHJpbmcocm93LmJwID8/IDApLCBTdHJpbmcocm93LmNjID8/IDApLCBTdHJpbmcocm93Lm1mID8/IDApXG4gICAgICAgIF0pKTtcbiAgICAgIH1cbiAgICAgIGlmIChmdW5jQXNzZXRzLmtlZ2dfcmVzdWx0c19wcmV2aWV3Py5sZW5ndGgpIHtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKGA1LiR7ZGdlU2VjTnVtfS41LiBQYXRod2F5IGFuYWx5c2lzIGZvciBzaWduaWZpY2FudCBER0VgLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18zKSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKHNuaXBwZXRzLnBhdGh3YXk/LmludHJvIHx8ICdPcnRob2xvZyBhc3NpZ25tZW50IGFuZCBtYXBwaW5nIG9mIHNpZ25pZmljYW50IGRpZmZlcmVudGlhbGx5IGV4cHJlc3NlZCB0cmFuc2NyaXB0cyB0byBiaW9sb2dpY2FsIHBhdGh3YXlzIHdlcmUgcGVyZm9ybWVkIHVzaW5nIEtFR0cgYXV0b21hdGljIGFubm90YXRpb24gc2VydmVyIChLQUFTKS4nKSk7XG4gICAgICAgIGNvbnN0IGtlZ2dQcmV2aWV3ID0gZnVuY0Fzc2V0cy5rZWdnX3Jlc3VsdHNfcHJldmlldyBhcyBhbnlbXTtcbiAgICAgICAgYWRkVGFibGUoYFRhYmxlIDUuJHtkZ2VTZWNOdW19Ljc6IEtFR0cgcGF0aHdheSBzdGF0aXN0aWNzYCwga2VnZ1ByZXZpZXdbMF0ubWFwKChoZWFkZXI6IHVua25vd24pID0+IFN0cmluZyhoZWFkZXIpKSwga2VnZ1ByZXZpZXcuc2xpY2UoMSkubWFwKChyb3c6IGFueVtdKSA9PiByb3cubWFwKChjZWxsKSA9PiBTdHJpbmcoY2VsbCA/PyAnJykpKSk7XG4gICAgICAgIGFkZEZpZ3VyZShmdW5jQXNzZXRzLmtlZ2dfcGF0aHdheV9pbWFnZV9zcmMgfHwgZGF0YS5wYXRod2F5X2V4X2ZpZ3VyZV9zcmMsIGBGaWd1cmUgNS4ke2RnZVNlY051bX0uNTogRXhhbXBsZSBLRUdHIHBhdGh3YXkgaW1hZ2VgLCA1MDAsIDM1MCk7XG4gICAgICB9XG5cbiAgICAgIC8vIDUuOS4gQ29ycmVsYXRpb25cbiAgICAgIGlmIChkYXRhLmNvcnJlbGF0aW9uX3Bsb3RzPy5sZW5ndGgpIHtcbiAgICAgICAgYWRkU2VjdGlvbkJyZWFrKCk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhgNS4ke2NvcnJlbGF0aW9uU2VjTnVtfS4gQ29ycmVsYXRpb24gY29lZmZpY2llbnQgYW5hbHlzaXNgLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18yKSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKGBQZWFyc29uJ3MgYW5kIFNwZWFybWFuJ3MgY29ycmVsYXRpb24gY29lZmZpY2llbnRzIHdlcmUgY2FsY3VsYXRlZCB0byBldmFsdWF0ZSB0aGUgc2ltaWxhcml0eSBiZXR3ZWVuIGJpb2xvZ2ljYWwgcmVwbGljYXRlcyBhbmQgb3ZlcmFsbCBzYW1wbGUgcmVsYXRpb25zaGlwcy4gUmF3IGNvdW50IGRhdGEgd2VyZSBmaWx0ZXJlZCBhbmQgbm9ybWFsaXplZCB1c2luZyB0aGUgJHtkYXRhLmRnZU1ldGhvZCB8fCAnREVTZXEyJ30gbWV0aG9kLmApKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoJ1RoZSBWU1QtdHJhbnNmb3JtZWQgZXhwcmVzc2lvbiBtYXRyaXggd2FzIHVzZWQgdG8gY29tcHV0ZSBQZWFyc29uIGFuZCBTcGVhcm1hbiBjb3JyZWxhdGlvbiBtYXRyaWNlcyBhbmQgdmlzdWFsaXplIGNsdXN0ZXJpbmcgcGF0dGVybnMgYW5kIHJlcHJvZHVjaWJpbGl0eSBhbW9uZyBzYW1wbGVzLicpKTtcbiAgICAgICAgZGF0YS5jb3JyZWxhdGlvbl9wbG90cy5mb3JFYWNoKChwbG90LCBpbmRleCkgPT4gYWRkRmlndXJlKHBsb3Quc3JjLCBgRmlndXJlIDUuJHtjb3JyZWxhdGlvblNlY051bX0uJHtpbmRleCArIDF9OiAke3Bsb3QudGl0bGV9IHNob3dpbmcgY2x1c3RlcmluZyBwYXR0ZXJucyBiYXNlZCBvbiB0cmVhdG1lbnQgY29uZGl0aW9ucy5gLCA1MDAsIDM1MCkpO1xuICAgICAgfVxuXG4gICAgICAvLyA1LjEwLiBQQ0FcbiAgICAgIGlmIChkYXRhLnBjYV9wbG90cz8ubGVuZ3RoKSB7XG4gICAgICAgIGFkZFNlY3Rpb25CcmVhaygpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoYDUuJHtjb3JyZWxhdGlvblNlY051bSArIDF9LiBQQ0EgUGxvdGAsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoJ1ByaW5jaXBhbCBDb21wb25lbnQgQW5hbHlzaXMgKFBDQSkgcmVkdWNlcyB0aGUgZGltZW5zaW9uYWxpdHkgb2YgY29tcGxleCBkYXRhc2V0cyB3aGlsZSByZXRhaW5pbmcgdGhlIG1vc3QgaW1wb3J0YW50IGluZm9ybWF0aW9uIGFuZCBoZWxwcyBpZGVudGlmeSBzYW1wbGUgcmVsYXRpb25zaGlwcywgb3V0bGllcnMsIGFuZCBvdmVyYWxsIHN0cnVjdHVyZS4nKSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKGBBZnRlciBub3JtYWxpemF0aW9uIHRocm91Z2ggJHtkYXRhLmRnZU1ldGhvZCB8fCAnREVTZXEyJ30sIFBDQSB3YXMgYXBwbGllZCB0byB0cmFuc2Zvcm1lZCBkYXRhIHRvIGFzc2VzcyBzYW1wbGUgdmFyaWF0aW9uIGFuZCBjbHVzdGVyaW5nLmApKTtcbiAgICAgICAgZGF0YS5wY2FfcGxvdHMuZm9yRWFjaCgocGxvdCwgaW5kZXgpID0+IGFkZEZpZ3VyZShwbG90LnNyYywgYEZpZ3VyZSA1LiR7Y29ycmVsYXRpb25TZWNOdW0gKyAxfS4ke2luZGV4ICsgMX06ICR7cGxvdC50aXRsZX0gc2hvd2luZyB2YXJpYW5jZSBpbiBnZW5lIGV4cHJlc3Npb24gYWNyb3NzIHNhbXBsZXMuYCwgNTAwLCAzNTApKTtcbiAgICAgIH1cblxuICAgICAgLy8gNS4xMS4gRW5yaWNobWVudFxuICAgICAgaWYgKGZ1bmNBc3NldHMuZW5yaWNobWVudF9wbG90cz8ubGVuZ3RoKSB7XG4gICAgICAgIGFkZFNlY3Rpb25CcmVhaygpO1xuICAgICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoYDUuJHtjb3JyZWxhdGlvblNlY051bSArIDJ9LiBPdmVyLXJlcHJlc2VudGF0aW9uIChvciBlbnJpY2htZW50KSBhbmFseXNpc2AsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgICAgICAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoJ092ZXItcmVwcmVzZW50YXRpb24gYW5hbHlzaXMgaWRlbnRpZmllcyBiaW9sb2dpY2FsIGZ1bmN0aW9ucywgcGF0aHdheXMsIG9yIHByb2Nlc3NlcyB0aGF0IGFyZSBzaWduaWZpY2FudGx5IGVucmljaGVkIGFtb25nIGRpZmZlcmVudGlhbGx5IGV4cHJlc3NlZCBnZW5lcy4nKSk7XG4gICAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKCdGdW5jdGlvbmFsIGVucmljaG1lbnQgYW5hbHlzaXMgd2FzIHBlcmZvcm1lZCB1c2luZyBjbHVzdGVyUHJvZmlsZXIgdG8gaWRlbnRpZnkgb3Zlci1yZXByZXNlbnRlZCBHTyB0ZXJtcyBhbmQgS0VHRyBwYXRod2F5cyBhbW9uZyBzaWduaWZpY2FudGx5IGRpZmZlcmVudGlhbGx5IGV4cHJlc3NlZCBnZW5lcy4nKSk7XG4gICAgICAgIChmdW5jQXNzZXRzLmVucmljaG1lbnRfcGxvdHMgYXMgYW55W10pLmZvckVhY2goKHBsb3QsIGluZGV4KSA9PiBhZGRGaWd1cmUocGxvdC5zcmMsIGBGaWd1cmUgNS4ke2NvcnJlbGF0aW9uU2VjTnVtICsgMn0uJHtpbmRleCArIDF9OiAke3Bsb3QucGxvdFR5cGUgfHwgJ1Bsb3QnfSBvZiAke3Bsb3QudHlwZSB8fCAnZnVuY3Rpb25hbCd9IGVucmljaG1lbnQgZm9yICR7cGxvdC5jb21wYXJpc29uIHx8ICdjb21wYXJpc29uJ30uYCwgNTAwLCAzNTApKTtcbiAgICAgIH1cblxuICAgICAgLy8gNi4gRGVsaXZlcmFibGVzXG4gICAgICBhZGRTZWN0aW9uQnJlYWsoKTtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjYuIERlbGl2ZXJhYmxlc1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVBhcmFncmFwaChcIlRoZSBmb2xsb3dpbmcgZGVsaXZlcmFibGVzIHdlcmUgZ2VuZXJhdGVkIGFzIHBhcnQgb2YgdGhpcyBhbmFseXNpczpcIikpO1xuICAgICAgaWYgKGRhdGEuZGVsaXZlcmFibGVzX3RyZWUpIGNoaWxkcmVuLnB1c2goY3JlYXRlQ29kZUJsb2NrKGAke2RhdGEucHJvamVjdF9pZH0gXHUyMDE0IGRlbGl2ZXJhYmxlc1xcblxcbiR7ZGF0YS5kZWxpdmVyYWJsZXNfdHJlZX1gKSk7XG4gICAgfVxuXG4gICAgY29uc3QgcmVwb3J0VHlwZUxhYmVsID0gdGVtcGxhdGVOYW1lID09PSAncmVwb3J0X2ludGVyaW0nID8gJ0ludGVyaW0gUmVwb3J0JyA6ICdGaW5hbCBSZXBvcnQnO1xuXG4gICAgY29uc3QgZG9jSGVhZGVyID0gbmV3IEhlYWRlcih7XG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgVGFibGUoe1xuICAgICAgICAgIHdpZHRoOiB7IHNpemU6IDEwMCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICAgICAgICBib3JkZXJzOiB7XG4gICAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJFREYwRjRcIiB9LFxuICAgICAgICAgICAgbGVmdDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgcm93czogW1xuICAgICAgICAgICAgbmV3IFRhYmxlUm93KHtcbiAgICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICAgICAgICAgIHdpZHRoOiB7IHNpemU6IDUwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgICAgICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDQsIGNvbG9yOiBcIkVERjBGNFwiIH0sXG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgICAgICAgICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5MRUZULFxuICAgICAgICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHRleHQ6IGBVbmlnZW5vbWUgIHwgICR7cmVwb3J0VHlwZUxhYmVsfSAgfCAgUHJvamVjdCBJRDogJHtkYXRhLnByb2plY3RfaWR9YCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2l6ZTogMTYsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBcIjVCNkI3RlwiXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICAgICAgICAgIHdpZHRoOiB7IHNpemU6IDUwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgICAgICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDQsIGNvbG9yOiBcIkVERjBGNFwiIH0sXG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgICAgICAgICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5SSUdIVCxcbiAgICAgICAgICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgICAgICAgICAgICAgICB0ZXh0OiBgRGF0ZTogJHtkYXRhLnJlcG9ydF9kYXRlfWAsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNpemU6IDE2LFxuICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogXCI1QjZCN0ZcIlxuICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICBdXG4gICAgICAgIH0pXG4gICAgICBdXG4gICAgfSk7XG5cbiAgICBjb25zdCBkb2NGb290ZXIgPSBuZXcgRm9vdGVyKHtcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUYWJsZSh7XG4gICAgICAgICAgd2lkdGg6IHsgc2l6ZTogMTAwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgICAgIGJvcmRlcnM6IHtcbiAgICAgICAgICAgIHRvcDogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJFREYwRjRcIiB9LFxuICAgICAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgICAgICBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgICAgICByaWdodDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICByb3dzOiBbXG4gICAgICAgICAgICBuZXcgVGFibGVSb3coe1xuICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgIG5ldyBUYWJsZUNlbGwoe1xuICAgICAgICAgICAgICAgICAgd2lkdGg6IHsgc2l6ZTogNTAsIHR5cGU6IFdpZHRoVHlwZS5QRVJDRU5UQUdFIH0sXG4gICAgICAgICAgICAgICAgICBib3JkZXJzOiB7XG4gICAgICAgICAgICAgICAgICAgIHRvcDogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJFREYwRjRcIiB9LFxuICAgICAgICAgICAgICAgICAgICBib3R0b206IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICAgICAgbGVmdDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgICAgICAgICByaWdodDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgICAgICAgICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkxFRlQsXG4gICAgICAgICAgICAgICAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgdGV4dDogXCJDb25maWRlbnRpYWwgLSBGb3IgSW50ZXJuYWwgVXNlIE9ubHlcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2l6ZTogMTYsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBcIjVCNkI3RlwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBpdGFsaWNzOiB0cnVlXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICAgICAgICAgIHdpZHRoOiB7IHNpemU6IDUwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgICAgICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogNCwgY29sb3I6IFwiRURGMEY0XCIgfSxcbiAgICAgICAgICAgICAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgICAgICAgICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgICAgICAgICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5SSUdIVCxcbiAgICAgICAgICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgICAgICAgICAgICAgICB0ZXh0OiBcIlBhZ2UgXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHNpemU6IDE2LFxuICAgICAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogXCI1QjZCN0ZcIlxuICAgICAgICAgICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICAgICAgICAgICAgICBuZXcgU2ltcGxlRmllbGQoXCJQQUdFXCIpLFxuICAgICAgICAgICAgICAgICAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgICAgICAgICAgICAgICB0ZXh0OiBcIiBvZiBcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgc2l6ZTogMTYsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNvbG9yOiBcIjVCNkI3RlwiXG4gICAgICAgICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICAgICAgICAgIG5ldyBTaW1wbGVGaWVsZChcIk5VTVBBR0VTXCIpXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgXVxuICAgICAgICB9KVxuICAgICAgXVxuICAgIH0pO1xuXG4gICAgLy8gQnVpbGQgdGhlIFdvcmQgZG9jdW1lbnRcbiAgICBjb25zdCBkb2MgPSBuZXcgRG9jdW1lbnQoe1xuICAgICAgZmVhdHVyZXM6IHsgdXBkYXRlRmllbGRzOiB0cnVlIH0sXG4gICAgICBzZWN0aW9uczogW3tcbiAgICAgICAgcHJvcGVydGllczoge1xuICAgICAgICAgIHBhZ2U6IHtcbiAgICAgICAgICAgIHNpemU6IHtcbiAgICAgICAgICAgICAgd2lkdGg6IDExOTA2LFxuICAgICAgICAgICAgICBoZWlnaHQ6IDE2ODM4XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgbWFyZ2luOiB7IHRvcDogMTQ0MCwgcmlnaHQ6IDEwODAsIGJvdHRvbTogMTQ0MCwgbGVmdDogMTA4MCB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICB0aXRsZVBhZ2U6IHRydWVcbiAgICAgICAgfSxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIGRlZmF1bHQ6IGRvY0hlYWRlclxuICAgICAgICB9LFxuICAgICAgICBmb290ZXJzOiB7XG4gICAgICAgICAgZGVmYXVsdDogZG9jRm9vdGVyXG4gICAgICAgIH0sXG4gICAgICAgIGNoaWxkcmVuXG4gICAgICB9XVxuICAgIH0pO1xuXG4gICAgYXdhaXQgZnMud3JpdGVGaWxlKG91dHB1dFBhdGgsIGF3YWl0IFBhY2tlci50b0J1ZmZlcihkb2MpKTtcbiAgfVxufVxuXG4vLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbi8vIExlZ2FjeSBjb21wcmVoZW5zaXZlIERPQ1ggY29uc3RydWN0aW9uXG4vLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cblxuZnVuY3Rpb24gYnVpbGRMZWdhY3lDb21wcmVoZW5zaXZlRG9jeFNlY3Rpb25zKFxuICBkYXRhOiBQcm9qZWN0RGF0YSxcbiAgY2hpbGRyZW46IGFueVtdLFxuICBhZGRJbWFnZUlmRXhpc3Q6IChpbWFnZVNyYz86IHN0cmluZywgd2lkdGg/OiBudW1iZXIsIGhlaWdodD86IG51bWJlcikgPT4gYm9vbGVhblxuKTogdm9pZCB7XG4gIC8vIFByZXNlcnZlIHRoZSBvcmlnaW5hbCByZXBvcnRfY29tcHJlaGVuc2l2ZSBET0NYIHN0cnVjdHVyZSBhbmQgY29udGVudC5cbiAgY29uc3QgY3JlYXRlSGVhZGluZyA9IGNyZWF0ZUxlZ2FjeUhlYWRpbmc7XG4gIGNvbnN0IGNyZWF0ZVBhcmFncmFwaCA9IGNyZWF0ZUxlZ2FjeVBhcmFncmFwaDtcbiAgY29uc3QgY3JlYXRlU3R5bGVkVGFibGUgPSBjcmVhdGVMZWdhY3lTdHlsZWRUYWJsZTtcblxuICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIxLiBQcm9qZWN0IERldGFpbHNcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMSkpO1xuICBjaGlsZHJlbi5wdXNoKGNyZWF0ZVN0eWxlZFRhYmxlKFtcIlNwZWNpZmljYXRpb25cIiwgXCJEZXRhaWxcIl0sIFtcbiAgICBbXCJQcm9qZWN0IElEXCIsIGRhdGEucHJvamVjdF9pZF0sXG4gICAgW1wiU2VydmljZSBUeXBlXCIsIGRhdGEuc2VydmljZV90eXBlIHx8IFwiVHJhbnNjcmlwdG9tZSBTZXF1ZW5jaW5nXCJdLFxuICAgIFtcIlNlcXVlbmNpbmcgUGxhdGZvcm1cIiwgZGF0YS5wbGF0Zm9ybSB8fCBcIklsbHVtaW5hIE5vdmFzZXEgWCBQbHVzXCJdLFxuICAgIFtcIlJlYWQgTGVuZ3RoXCIsIGRhdGEucmVhZF9sZW5ndGggfHwgXCIyIFggMTUwIFBFXCJdLFxuICAgIFtcIkRhdGEgVGhyb3VnaHB1dFwiLCBkYXRhLmRhdGFfdGhyb3VnaHB1dCB8fCBcIn4wNkdCIC8gU2FtcGxlXCJdLFxuICAgIFtcIk5vLiBvZiBTYW1wbGVzXCIsIFN0cmluZyhkYXRhLnNhbXBsZV9jb3VudCldXG4gIF0pKTtcblxuICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCIyLiBTYW1wbGUgRGV0YWlsc1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gIGNvbnN0IHFEYXRhID0gZGF0YS5xdWJpdF9kYXRhIGFzIGFueTtcbiAgbGV0IHFIZWFkZXJzOiBzdHJpbmdbXSA9IFtdO1xuICBsZXQgcVJvd3M6IHN0cmluZ1tdW10gPSBbXTtcbiAgaWYgKHFEYXRhPy5oZWFkZXJzICYmIHFEYXRhPy5yb3dzKSB7XG4gICAgcUhlYWRlcnMgPSBbXCJTLk4uXCIsIC4uLnFEYXRhLmhlYWRlcnMubWFwKChoZWFkZXI6IHVua25vd24pID0+IFN0cmluZyhoZWFkZXIpKV07XG4gICAgcVJvd3MgPSBxRGF0YS5yb3dzLm1hcCgocm93OiBhbnlbXSwgaW5kZXg6IG51bWJlcikgPT4gW1N0cmluZyhpbmRleCArIDEpLCAuLi5yb3cubWFwKChjZWxsKSA9PiBTdHJpbmcoY2VsbCA/PyAnJykpXSk7XG4gIH0gZWxzZSBpZiAoQXJyYXkuaXNBcnJheShxRGF0YSkgJiYgcURhdGEubGVuZ3RoID4gMCkge1xuICAgIHFIZWFkZXJzID0gW1wiUy5OLlwiLCBcIlNhbXBsZSBJRFwiLCBcIkNvbmMuIChuZy9cdTAwQjVMKVwiLCBcIlZvbHVtZSAoXHUwMEI1TClcIiwgXCJZaWVsZCAobmcpXCIsIFwiUmVtYXJrc1wiXTtcbiAgICBxUm93cyA9IHFEYXRhLm1hcCgocm93OiBhbnksIGluZGV4OiBudW1iZXIpID0+IFtTdHJpbmcoaW5kZXggKyAxKSwgcm93LnNhbXBsZV9pZCB8fCBcIlwiLCByb3cuY29uYyB8fCBcIk4vQVwiLCByb3cudm9sIHx8IFwiTi9BXCIsIHJvdy55aWVsZCB8fCBcIk4vQVwiLCByb3cucmVtYXJrcyB8fCBcIlwiXSk7XG4gIH1cbiAgaWYgKHFIZWFkZXJzLmxlbmd0aCAmJiBxUm93cy5sZW5ndGgpIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUocUhlYWRlcnMsIHFSb3dzKSk7XG4gIGVsc2UgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJObyBRdWJpdCBkYXRhIGF2YWlsYWJsZS5cIiwgeyBpdGFsaWM6IHRydWUgfSkpO1xuXG4gIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjMuIFJlZmVyZW5jZSBHZW5vbWUgU3VtbWFyeVwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKGBSZWZlcmVuY2UgT3JnYW5pc206ICR7ZGF0YS5yZWZlcmVuY2Vfb3JnYW5pc20gfHwgJ04vQSd9YCkpO1xuICBpZiAoZGF0YS5yZWZfc3RhdHMpIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoW1wiTWV0cmljXCIsIFwiVmFsdWVcIl0sIFtcbiAgICBbXCJUb3RhbCBTY2FmZm9sZHMvQ29udGlnc1wiLCBTdHJpbmcoZGF0YS5yZWZfc3RhdHMudG90YWxfc2NhZmZvbGRzIHx8ICdOL0EnKV0sXG4gICAgW1wiR2Vub21lIExlbmd0aCAoYnApXCIsIFN0cmluZyhkYXRhLnJlZl9zdGF0cy5nZW5vbWVfbGVuZ3RoIHx8ICdOL0EnKV0sXG4gICAgW1wiTWVhbiBTY2FmZm9sZCBTaXplIChicClcIiwgU3RyaW5nKGRhdGEucmVmX3N0YXRzLm1lYW5fc2NhZmZvbGRfc2l6ZSB8fCAnTi9BJyldLFxuICAgIFtcIk1heCBTY2FmZm9sZCBTaXplIChicClcIiwgU3RyaW5nKGRhdGEucmVmX3N0YXRzLm1heF9zY2FmZm9sZF9zaXplIHx8ICdOL0EnKV0sXG4gICAgW1wiVG90YWwgR2VuZXMgQW5ub3RhdGVkXCIsIFN0cmluZyhkYXRhLnRvdGFsX2dlbmVzIHx8ICdOL0EnKV1cbiAgXSkpO1xuXG4gIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjQuIFNlcXVlbmNpbmcgUXVhbGl0eSBDb250cm9sXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgY2hpbGRyZW4ucHVzaChjcmVhdGVQYXJhZ3JhcGgoXCJUYWJsZSBzaG93aW5nIFJhdyBzZXF1ZW5jaW5nIHRocm91Z2hwdXQgYW5kIHF1YWxpdHkgcGFyYW1ldGVyczpcIikpO1xuICBpZiAoZGF0YS5zZXF1ZW5jaW5nX3N0YXRzPy5sZW5ndGgpIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoW1wiU2FtcGxlXCIsIFwiUmF3IFJlYWRzXCIsIFwiQ2xlYW4gUmVhZHNcIiwgXCJEYXRhIChHQilcIiwgXCJRMzAgKCUpXCIsIFwiR0MgKCUpXCJdLCBkYXRhLnNlcXVlbmNpbmdfc3RhdHMubWFwKChyb3c6IGFueSkgPT4gW1xuICAgIFN0cmluZyhyb3cuc2FtcGxlID8/ICcnKSwgU3RyaW5nKHJvdy5yYXdfcmVhZHMgPz8gJycpLCBTdHJpbmcocm93LmNsZWFuX3JlYWRzID8/ICcnKSwgU3RyaW5nKHJvdy5kYXRhX2diID8/ICcnKSwgU3RyaW5nKHJvdy5xMzAgPz8gJycpLCBTdHJpbmcocm93LmdjX2NvbnRlbnQgPz8gJycpXG4gIF0pKSk7XG5cbiAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiNS4gTWFwcGluZyBTdGF0aXN0aWNzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzEpKTtcbiAgaWYgKGRhdGEubWFwcGluZ19zdGF0cz8ubGVuZ3RoKSBjaGlsZHJlbi5wdXNoKGNyZWF0ZVN0eWxlZFRhYmxlKFtcIlNhbXBsZVwiLCBcIlRvdGFsIFJlYWRzXCIsIFwiTWFwcGVkIFJlYWRzXCIsIFwiUGVyY2VudCBNYXBwZWRcIiwgXCJVbmlxdWUgTWFwcGVkXCIsIFwiUGVyY2VudCBVbmlxdWVcIl0sIGRhdGEubWFwcGluZ19zdGF0cy5tYXAoKHJvdzogYW55KSA9PiBbXG4gICAgU3RyaW5nKHJvdy5zYW1wbGVfbmFtZSA/PyAnJyksIFN0cmluZyhyb3cudG90YWxfcmVhZHMgPz8gJycpLCBTdHJpbmcocm93Lm1hcHBlZF9yZWFkcyA/PyAnJyksIFN0cmluZyhyb3cucGVyY2VudF9tYXBwZWQgPz8gJycpLCBTdHJpbmcocm93LnVuaXF1ZV9yZWFkcyA/PyAnJyksIFN0cmluZyhyb3cucGVyY2VudF91bmlxdWUgPz8gJycpXG4gIF0pKSk7XG5cbiAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiNi4gQXNzZW1ibHkgU3RhdGlzdGljc1wiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gIGlmIChkYXRhLmFzc2VtYmx5X3N0YXRzPy5sZW5ndGgpIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoW1wiU2FtcGxlXCIsIFwiVHJhbnNjcmlwdHMgQ291bnRcIiwgXCJUb3RhbCBicFwiLCBcIk1lYW4gU2l6ZSAoYnApXCIsIFwiTWF4IFNpemUgKGJwKVwiXSwgZGF0YS5hc3NlbWJseV9zdGF0cy5tYXAoKHJvdzogYW55KSA9PiBbXG4gICAgU3RyaW5nKHJvdy5zYW1wbGUgPz8gJycpLCBTdHJpbmcocm93Lm51bV90cmFuc2NyaXB0cyA/PyAnJyksIFN0cmluZyhyb3cudG90YWxfYnAgPz8gJycpLCBTdHJpbmcocm93Lm1lYW5fc2l6ZSA/PyAnJyksIFN0cmluZyhyb3cubWF4X3NpemUgPz8gJycpXG4gIF0pKSk7XG5cbiAgY2hpbGRyZW4ucHVzaChjcmVhdGVIZWFkaW5nKFwiNy4gRGlmZmVyZW50aWFsIEV4cHJlc3Npb24gQW5hbHlzaXMgKERHRSlcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMSkpO1xuICBpZiAoZGF0YS5kaWZmX2V4cHJfc3RhdHM/Lmxlbmd0aCkgY2hpbGRyZW4ucHVzaChjcmVhdGVTdHlsZWRUYWJsZShbXCJDb21wYXJpc29uIEdyb3VwXCIsIFwiVG90YWwgR2VuZXNcIiwgXCJTaWduaWZpY2FudCBVcFwiLCBcIlNpZ25pZmljYW50IERvd25cIiwgXCJUb3RhbCBTaWduaWZpY2FudFwiXSwgZGF0YS5kaWZmX2V4cHJfc3RhdHMubWFwKChyb3c6IGFueSkgPT4gW1xuICAgIFN0cmluZyhyb3cuY29tcGFyaXNvbiA/PyAnJyksIFN0cmluZyhyb3cudG90YWxfZ2VuZXMgPz8gJycpLCBTdHJpbmcocm93LnNpZ191cCA/PyAnJyksIFN0cmluZyhyb3cuc2lnX2Rvd24gPz8gJycpLCBTdHJpbmcocm93LnRvdGFsX3NpZyA/PyAnJylcbiAgXSkpKTtcblxuICBpZiAoZGF0YS5wY2FfcGxvdHM/Lmxlbmd0aCkge1xuICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIlByaW5jaXBhbCBDb21wb25lbnQgQW5hbHlzaXMgKFBDQSlcIiwgSGVhZGluZ0xldmVsLkhFQURJTkdfMikpO1xuICAgIGRhdGEucGNhX3Bsb3RzLmZvckVhY2goKHBsb3QpID0+IHtcbiAgICAgIGNoaWxkcmVuLnB1c2goY3JlYXRlUGFyYWdyYXBoKHBsb3QudGl0bGUsIHsgYm9sZDogdHJ1ZSB9KSk7XG4gICAgICBhZGRJbWFnZUlmRXhpc3QocGxvdC5zcmMsIDQwMCwgMzAwKTtcbiAgICB9KTtcbiAgfVxuXG4gIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIjguIEZ1bmN0aW9uYWwgRW5yaWNobWVudCAoUGF0aHdheSAmIEdPKVwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIlRvcCBTaWduaWZpY2FudCBLRUdHIFBhdGh3YXlzXCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgaWYgKGRhdGEucGF0aHdheV9zdGF0cz8ubGVuZ3RoKSBjaGlsZHJlbi5wdXNoKGNyZWF0ZVN0eWxlZFRhYmxlKFtcIkxldmVsIDEgQ2F0ZWdvcnlcIiwgXCJQYXRod2F5IC8gTGV2ZWwgMlwiLCBcIkNvdW50XCJdLCBkYXRhLnBhdGh3YXlfc3RhdHMuc2xpY2UoMCwgMjApLm1hcCgocm93OiBhbnkpID0+IFtcbiAgICBTdHJpbmcocm93LmxldmVsMSA/PyAnJyksIFN0cmluZyhyb3cubGV2ZWwyID8/ICcnKSwgU3RyaW5nKHJvdy5jb3VudCA/PyAnMCcpXG4gIF0pKSk7XG4gIGNoaWxkcmVuLnB1c2goY3JlYXRlSGVhZGluZyhcIkdPIERpc3RyaWJ1dGlvbiBTdW1tYXJ5XCIsIEhlYWRpbmdMZXZlbC5IRUFESU5HXzIpKTtcbiAgaWYgKGRhdGEuZ29fZGlzdHJpYnV0aW9uPy5sZW5ndGgpIGNoaWxkcmVuLnB1c2goY3JlYXRlU3R5bGVkVGFibGUoW1wiQ29tcGFyaXNvblwiLCBcIlNpZ25pZmljYW50IERHRVwiLCBcIlNlcSB3aXRoIEdPXCIsIFwiQlAgQ291bnRcIiwgXCJDQyBDb3VudFwiLCBcIk1GIENvdW50XCJdLCBkYXRhLmdvX2Rpc3RyaWJ1dGlvbi5tYXAoKHJvdzogYW55KSA9PiBbXG4gICAgU3RyaW5nKHJvdy5jb21iaW5hdGlvbiA/PyAnJyksIFN0cmluZyhyb3cuc2lnX2RnZSA/PyAnMCcpLCBTdHJpbmcocm93LnNxX2dvID8/ICcwJyksIFN0cmluZyhyb3cuYnAgPz8gJzAnKSwgU3RyaW5nKHJvdy5jYyA/PyAnMCcpLCBTdHJpbmcocm93Lm1mID8/ICcwJylcbiAgXSkpKTtcblxuICBjaGlsZHJlbi5wdXNoKGNyZWF0ZUhlYWRpbmcoXCI5LiBEYXRhIERlbGl2ZXJhYmxlcyBEaXJlY3RvcnkgVHJlZVwiLCBIZWFkaW5nTGV2ZWwuSEVBRElOR18xKSk7XG4gIGlmIChkYXRhLmRlbGl2ZXJhYmxlc190cmVlKSBjaGlsZHJlbi5wdXNoKG5ldyBQYXJhZ3JhcGgoe1xuICAgIGNoaWxkcmVuOiBbbmV3IFRleHRSdW4oeyB0ZXh0OiBkYXRhLmRlbGl2ZXJhYmxlc190cmVlLCBmb250OiBcIkNvdXJpZXIgTmV3XCIsIHNpemU6IDE2IH0pXSxcbiAgICBzcGFjaW5nOiB7IGJlZm9yZTogMTIwLCBhZnRlcjogMTIwIH1cbiAgfSkpO1xufVxuXG4vLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbi8vIERPQ1ggU3R5bGluZyBhbmQgQ29uc3RydWN0aW9uIEhlbHBlcnNcbi8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuXG5mdW5jdGlvbiBnZXRJbWFnZUJ1ZmZlckFuZFR5cGUoaW1hZ2VTcmM6IHN0cmluZyk6IHsgYnVmZmVyOiBCdWZmZXI7IGV4dGVuc2lvbjogc3RyaW5nIH0gfCBudWxsIHtcbiAgaWYgKCFpbWFnZVNyYykgcmV0dXJuIG51bGw7XG4gIGlmIChpbWFnZVNyYy5zdGFydHNXaXRoKCdkYXRhOicpKSB7XG4gICAgY29uc3QgbWF0Y2ggPSBpbWFnZVNyYy5tYXRjaCgvXmRhdGE6aW1hZ2VcXC8oW2EtekEtWjAtOStdKyk7YmFzZTY0LCguKykkLyk7XG4gICAgaWYgKG1hdGNoKSB7XG4gICAgICBjb25zdCBleHQgPSBtYXRjaFsxXTtcbiAgICAgIGNvbnN0IGJhc2U2NERhdGEgPSBtYXRjaFsyXTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGJ1ZmZlcjogQnVmZmVyLmZyb20oYmFzZTY0RGF0YSwgJ2Jhc2U2NCcpLFxuICAgICAgICBleHRlbnNpb246IGV4dCA9PT0gJ2pwZWcnID8gJ2pwZycgOiBleHRcbiAgICAgIH07XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIHRyeSB7XG4gICAgICBpZiAoZnMuZXhpc3RzU3luYyhpbWFnZVNyYykpIHtcbiAgICAgICAgY29uc3QgZXh0ID0gcGF0aC5leHRuYW1lKGltYWdlU3JjKS50b0xvd2VyQ2FzZSgpLnNsaWNlKDEpO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGJ1ZmZlcjogZnMucmVhZEZpbGVTeW5jKGltYWdlU3JjKSxcbiAgICAgICAgICBleHRlbnNpb246IGV4dCA9PT0gJ2pwZWcnID8gJ2pwZycgOiBleHRcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHt9XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUxlZ2FjeUhlYWRpbmcodGV4dDogc3RyaW5nLCBsZXZlbDogYW55LCBoZWFkaW5nTnVtPzogc3RyaW5nKTogUGFyYWdyYXBoIHtcbiAgY29uc3QgY29sb3IgPSBsZXZlbCA9PT0gSGVhZGluZ0xldmVsLkhFQURJTkdfMSA/IFwiMEYyNTQ3XCIgOiBcIjJCNkNCMFwiO1xuICBjb25zdCBzaXplID0gbGV2ZWwgPT09IEhlYWRpbmdMZXZlbC5IRUFESU5HXzEgPyAzMiA6IDI0O1xuICBjb25zdCBzcGFjaW5nID0gbGV2ZWwgPT09IEhlYWRpbmdMZXZlbC5IRUFESU5HXzFcbiAgICA/IHsgYmVmb3JlOiAzNjAsIGFmdGVyOiAxODAsIGxpbmU6IDM2MCB9XG4gICAgOiB7IGJlZm9yZTogMjQwLCBhZnRlcjogMTIwLCBsaW5lOiAzNjAgfTtcbiAgY29uc3QgcHJlZml4ID0gaGVhZGluZ051bSA/IGAke2hlYWRpbmdOdW19IGAgOiAnJztcblxuICByZXR1cm4gbmV3IFBhcmFncmFwaCh7XG4gICAgaGVhZGluZzogbGV2ZWwsXG4gICAgc3BhY2luZyxcbiAgICBrZWVwTmV4dDogdHJ1ZSxcbiAgICBib3JkZXI6IGxldmVsID09PSBIZWFkaW5nTGV2ZWwuSEVBRElOR18xID8ge1xuICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDgsIGNvbG9yOiBcIjBGMjU0N1wiLCBzcGFjZTogNiB9XG4gICAgfSA6IHVuZGVmaW5lZCxcbiAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHtcbiAgICAgIHRleHQ6IHByZWZpeCArIHRleHQsXG4gICAgICBib2xkOiB0cnVlLFxuICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgIHNpemUsXG4gICAgICBjb2xvclxuICAgIH0pXVxuICB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlTGVnYWN5UGFyYWdyYXBoKHRleHQ6IHN0cmluZywgb3B0aW9uczogeyBib2xkPzogYm9vbGVhbjsgaXRhbGljPzogYm9vbGVhbjsgY29sb3I/OiBzdHJpbmc7IHNwYWNpbmdBZnRlcj86IG51bWJlciB9ID0ge30pOiBQYXJhZ3JhcGgge1xuICByZXR1cm4gbmV3IFBhcmFncmFwaCh7XG4gICAgc3BhY2luZzogeyBsaW5lOiAzNjAsIGFmdGVyOiBvcHRpb25zLnNwYWNpbmdBZnRlciA/PyAxMjAgfSxcbiAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHtcbiAgICAgIHRleHQsXG4gICAgICBib2xkOiBvcHRpb25zLmJvbGQsXG4gICAgICBpdGFsaWNzOiBvcHRpb25zLml0YWxpYyxcbiAgICAgIGNvbG9yOiBvcHRpb25zLmNvbG9yIHx8IFwiMUMyNDMwXCIsXG4gICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgc2l6ZTogMjRcbiAgICB9KV1cbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUxlZ2FjeVN0eWxlZFRhYmxlKGhlYWRlcnM6IHN0cmluZ1tdLCByb3dzOiBzdHJpbmdbXVtdKTogVGFibGUge1xuICBjb25zdCB0YWJsZVJvd3M6IFRhYmxlUm93W10gPSBbbmV3IFRhYmxlUm93KHtcbiAgICBjaGlsZHJlbjogaGVhZGVycy5tYXAoKGhlYWRlcikgPT4gbmV3IFRhYmxlQ2VsbCh7XG4gICAgICBzaGFkaW5nOiB7IGZpbGw6IFwiMEYyNTQ3XCIgfSxcbiAgICAgIG1hcmdpbnM6IHsgdG9wOiAxNDAsIGJvdHRvbTogMTQwLCBsZWZ0OiAxODAsIHJpZ2h0OiAxODAgfSxcbiAgICAgIGJvcmRlcnM6IHtcbiAgICAgICAgdG9wOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDQsIGNvbG9yOiBcIkNDQ0NDQ1wiIH0sXG4gICAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA4LCBjb2xvcjogXCIwRjI1NDdcIiB9LFxuICAgICAgICBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDQsIGNvbG9yOiBcIkNDQ0NDQ1wiIH0sXG4gICAgICAgIHJpZ2h0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDQsIGNvbG9yOiBcIkNDQ0NDQ1wiIH1cbiAgICAgIH0sXG4gICAgICBjaGlsZHJlbjogW25ldyBQYXJhZ3JhcGgoe1xuICAgICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuTEVGVCxcbiAgICAgICAgc3BhY2luZzogeyBsaW5lOiAyNzYsIGFmdGVyOiA2MCB9LFxuICAgICAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogaGVhZGVyLCBib2xkOiB0cnVlLCBjb2xvcjogXCJGRkZGRkZcIiwgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIiwgc2l6ZTogMjQgfSldXG4gICAgICB9KV1cbiAgICB9KSlcbiAgfSldO1xuXG4gIHJvd3MuZm9yRWFjaCgocm93LCByb3dJbmRleCkgPT4ge1xuICAgIHRhYmxlUm93cy5wdXNoKG5ldyBUYWJsZVJvdyh7XG4gICAgICBjaGlsZHJlbjogaGVhZGVycy5tYXAoKF8sIGNlbGxJbmRleCkgPT4ge1xuICAgICAgICBjb25zdCBpc0ZpcnN0Q29sdW1uID0gY2VsbEluZGV4ID09PSAwO1xuICAgICAgICByZXR1cm4gbmV3IFRhYmxlQ2VsbCh7XG4gICAgICAgICAgc2hhZGluZzogeyBmaWxsOiByb3dJbmRleCAlIDIgPT09IDEgPyBcIkZBRkJGRFwiIDogXCJGRkZGRkZcIiB9LFxuICAgICAgICAgIG1hcmdpbnM6IHsgdG9wOiAxMjAsIGJvdHRvbTogMTIwLCBsZWZ0OiAxODAsIHJpZ2h0OiAxODAgfSxcbiAgICAgICAgICBib3JkZXJzOiB7XG4gICAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogNCwgY29sb3I6IFwiQ0NDQ0NDXCIgfSxcbiAgICAgICAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJDQ0NDQ0NcIiB9LFxuICAgICAgICAgICAgbGVmdDogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJDQ0NDQ0NcIiB9LFxuICAgICAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogNCwgY29sb3I6IFwiQ0NDQ0NDXCIgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgY2hpbGRyZW46IFtuZXcgUGFyYWdyYXBoKHtcbiAgICAgICAgICAgIHNwYWNpbmc6IHsgbGluZTogMjc2LCBhZnRlcjogNjAgfSxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgICB0ZXh0OiByb3dbY2VsbEluZGV4XSAhPT0gdW5kZWZpbmVkID8gU3RyaW5nKHJvd1tjZWxsSW5kZXhdKSA6ICcnLFxuICAgICAgICAgICAgICBib2xkOiBpc0ZpcnN0Q29sdW1uLFxuICAgICAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgICAgICBzaXplOiAyNCxcbiAgICAgICAgICAgICAgY29sb3I6IGlzRmlyc3RDb2x1bW4gPyBcIjBGMjU0N1wiIDogXCIxQzI0MzBcIlxuICAgICAgICAgICAgfSldXG4gICAgICAgICAgfSldXG4gICAgICAgIH0pO1xuICAgICAgfSlcbiAgICB9KSk7XG4gIH0pO1xuXG4gIHJldHVybiBuZXcgVGFibGUoeyB3aWR0aDogeyBzaXplOiAxMDAsIHR5cGU6IFdpZHRoVHlwZS5QRVJDRU5UQUdFIH0sIHJvd3M6IHRhYmxlUm93cyB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlRWRpdG9yaWFsSGVhZGluZyh0ZXh0OiBzdHJpbmcsIGxldmVsOiBhbnksIGhlYWRpbmdOdW0/OiBzdHJpbmcpOiBQYXJhZ3JhcGgge1xuICBjb25zdCBpc1ByaW1hcnkgPSBsZXZlbCA9PT0gSGVhZGluZ0xldmVsLkhFQURJTkdfMTtcbiAgY29uc3QgY29sb3IgPSBpc1ByaW1hcnkgPyBcIjBGMjU0N1wiIDogXCIyQjZDQjBcIjtcbiAgY29uc3Qgc2l6ZSA9IGlzUHJpbWFyeSA/IDI0IDogbGV2ZWwgPT09IEhlYWRpbmdMZXZlbC5IRUFESU5HXzIgPyAyNiA6IDIyO1xuICBjb25zdCBzcGFjaW5nID0gaXNQcmltYXJ5XG4gICAgPyB7IGJlZm9yZTogMzYwLCBhZnRlcjogMTgwLCBsaW5lOiAzMzAgfVxuICAgIDogeyBiZWZvcmU6IDI0MCwgYWZ0ZXI6IDEyMCwgbGluZTogMzMwIH07XG4gIGNvbnN0IHByZWZpeCA9IGhlYWRpbmdOdW0gPyBgJHtoZWFkaW5nTnVtfSBgIDogJyc7XG4gIGNvbnN0IGhlYWRpbmdUZXh0ID0gcHJlZml4ICsgdGV4dDtcblxuICByZXR1cm4gbmV3IFBhcmFncmFwaCh7XG4gICAgaGVhZGluZzogbGV2ZWwsXG4gICAgc3BhY2luZyxcbiAgICBrZWVwTmV4dDogdHJ1ZSxcbiAgICBib3JkZXI6IGlzUHJpbWFyeSA/IHtcbiAgICAgIGJvdHRvbToge1xuICAgICAgICBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLFxuICAgICAgICBzaXplOiA4LFxuICAgICAgICBjb2xvcjogXCIwRjI1NDdcIixcbiAgICAgICAgc3BhY2U6IDZcbiAgICAgIH1cbiAgICB9IDogdW5kZWZpbmVkLFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgIHRleHQ6IGlzUHJpbWFyeSA/IGhlYWRpbmdUZXh0LnRvVXBwZXJDYXNlKCkgOiBoZWFkaW5nVGV4dCxcbiAgICAgICAgYm9sZDogdHJ1ZSxcbiAgICAgICAgZm9udDogXCJBcmlhbFwiLFxuICAgICAgICBzaXplLFxuICAgICAgICBjb2xvclxuICAgICAgfSlcbiAgICBdXG4gIH0pO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVDYWxsb3V0Qm94KHRleHQ6IHN0cmluZywgdGl0bGU/OiBzdHJpbmcpOiBUYWJsZSB7XG4gIHJldHVybiBuZXcgVGFibGUoe1xuICAgIHdpZHRoOiB7IHNpemU6IDEwMCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICBib3JkZXJzOiB7XG4gICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogMjQsIGNvbG9yOiBcIkUwNkQxQlwiIH1cbiAgICB9LFxuICAgIHJvd3M6IFtcbiAgICAgIG5ldyBUYWJsZVJvdyh7XG4gICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgbmV3IFRhYmxlQ2VsbCh7XG4gICAgICAgICAgICBzaGFkaW5nOiB7IGZpbGw6IFwiRkRGMUU3XCIgfSxcbiAgICAgICAgICAgIG1hcmdpbnM6IHsgdG9wOiAxODAsIGJvdHRvbTogMTgwLCBsZWZ0OiAyNDAsIHJpZ2h0OiAyNDAgfSxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgIC4uLih0aXRsZSA/IFtuZXcgUGFyYWdyYXBoKHtcbiAgICAgICAgICAgICAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogdGl0bGUsIGJvbGQ6IHRydWUsIGNvbG9yOiBcIkUwNkQxQlwiLCBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLCBzaXplOiAyMCB9KV0sXG4gICAgICAgICAgICAgICAgc3BhY2luZzogeyBhZnRlcjogMTIwIH1cbiAgICAgICAgICAgICAgfSldIDogW10pLFxuICAgICAgICAgICAgICBuZXcgUGFyYWdyYXBoKHtcbiAgICAgICAgICAgICAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dCwgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIiwgY29sb3I6IFwiMUMyNDMwXCIsIHNpemU6IDIwIH0pXVxuICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgXVxuICAgICAgICAgIH0pXG4gICAgICAgIF1cbiAgICAgIH0pXG4gICAgXVxuICB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlRWRpdG9yaWFsVGFibGUoaGVhZGVyczogc3RyaW5nW10sIHJvd3M6IHN0cmluZ1tdW10pOiBUYWJsZSB7XG4gIGNvbnN0IHRhYmxlUm93czogVGFibGVSb3dbXSA9IFtdO1xuICBjb25zdCBub1ZlcnRpY2FsQm9yZGVycyA9IHtcbiAgICBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICB9O1xuXG4gIHRhYmxlUm93cy5wdXNoKFxuICAgIG5ldyBUYWJsZVJvdyh7XG4gICAgICBjaGlsZHJlbjogaGVhZGVycy5tYXAoKGhlYWRlcikgPT4gbmV3IFRhYmxlQ2VsbCh7XG4gICAgICAgIHNoYWRpbmc6IHsgZmlsbDogXCJGRkZGRkZcIiB9LFxuICAgICAgICBtYXJnaW5zOiB7IHRvcDogMTIwLCBib3R0b206IDEyMCwgbGVmdDogMTIwLCByaWdodDogMTIwIH0sXG4gICAgICAgIGJvcmRlcnM6IHtcbiAgICAgICAgICAuLi5ub1ZlcnRpY2FsQm9yZGVycyxcbiAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogOCwgY29sb3I6IFwiMEYyNTQ3XCIgfSxcbiAgICAgICAgICBib3R0b206IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogNiwgY29sb3I6IFwiMEYyNTQ3XCIgfVxuICAgICAgICB9LFxuICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgICAgc3BhY2luZzogeyBsaW5lOiAyNDAsIGFmdGVyOiAzMCB9LFxuICAgICAgICAgICAgY2hpbGRyZW46IFtuZXcgVGV4dFJ1bih7IHRleHQ6IGhlYWRlci50b1VwcGVyQ2FzZSgpLCBib2xkOiB0cnVlLCBjb2xvcjogXCIwRjI1NDdcIiwgZm9udDogXCJBcmlhbFwiLCBzaXplOiAxNiB9KV1cbiAgICAgICAgICB9KVxuICAgICAgICBdXG4gICAgICB9KSlcbiAgICB9KVxuICApO1xuXG4gIHJvd3MuZm9yRWFjaCgocm93LCByb3dJbmRleCkgPT4ge1xuICAgIGNvbnN0IGNlbGxzOiBUYWJsZUNlbGxbXSA9IFtdO1xuICAgIGZvciAobGV0IGNlbGxJbmRleCA9IDA7IGNlbGxJbmRleCA8IGhlYWRlcnMubGVuZ3RoOyBjZWxsSW5kZXgrKykge1xuICAgICAgY29uc3QgY2VsbFRleHQgPSByb3dbY2VsbEluZGV4XSAhPT0gdW5kZWZpbmVkID8gU3RyaW5nKHJvd1tjZWxsSW5kZXhdKSA6ICcnO1xuICAgICAgY29uc3QgaXNGaXJzdENvbCA9IGNlbGxJbmRleCA9PT0gMDtcbiAgICAgIGNvbnN0IGlzTGFzdFJvdyA9IHJvd0luZGV4ID09PSByb3dzLmxlbmd0aCAtIDE7XG4gICAgICBjZWxscy5wdXNoKFxuICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICBzaGFkaW5nOiB7IGZpbGw6IFwiRkZGRkZGXCIgfSxcbiAgICAgICAgICBtYXJnaW5zOiB7IHRvcDogMTAwLCBib3R0b206IDEwMCwgbGVmdDogMTIwLCByaWdodDogMTIwIH0sXG4gICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgLi4ubm9WZXJ0aWNhbEJvcmRlcnMsXG4gICAgICAgICAgICBib3R0b206IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogaXNMYXN0Um93ID8gOCA6IDIsIGNvbG9yOiBpc0xhc3RSb3cgPyBcIjBGMjU0N1wiIDogXCJFOUVFRjRcIiB9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgICAgIHNwYWNpbmc6IHsgbGluZTogMjQwLCBhZnRlcjogMzAgfSxcbiAgICAgICAgICAgICAgY2hpbGRyZW46IFtuZXcgVGV4dFJ1bih7XG4gICAgICAgICAgICAgICAgdGV4dDogY2VsbFRleHQsXG4gICAgICAgICAgICAgICAgYm9sZDogaXNGaXJzdENvbCxcbiAgICAgICAgICAgICAgICBmb250OiBcIkFyaWFsXCIsXG4gICAgICAgICAgICAgICAgc2l6ZTogMTgsXG4gICAgICAgICAgICAgICAgY29sb3I6IGlzRmlyc3RDb2wgPyBcIjBGMjU0N1wiIDogXCIxQzI0MzBcIlxuICAgICAgICAgICAgICB9KV1cbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgXVxuICAgICAgICB9KVxuICAgICAgKTtcbiAgICB9XG4gICAgdGFibGVSb3dzLnB1c2gobmV3IFRhYmxlUm93KHsgY2hpbGRyZW46IGNlbGxzIH0pKTtcbiAgfSk7XG5cbiAgcmV0dXJuIG5ldyBUYWJsZSh7XG4gICAgd2lkdGg6IHsgc2l6ZTogMTAwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgIGJvcmRlcnM6IHtcbiAgICAgIHRvcDogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA4LCBjb2xvcjogXCIwRjI1NDdcIiB9LFxuICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDgsIGNvbG9yOiBcIjBGMjU0N1wiIH0sXG4gICAgICAuLi5ub1ZlcnRpY2FsQm9yZGVyc1xuICAgIH0sXG4gICAgcm93czogdGFibGVSb3dzXG4gIH0pO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVFZGl0b3JpYWxQYXJhZ3JhcGgodGV4dDogc3RyaW5nLCBvcHRpb25zOiB7IGJvbGQ/OiBib29sZWFuOyBpdGFsaWM/OiBib29sZWFuOyBjb2xvcj86IHN0cmluZzsgc3BhY2luZ0FmdGVyPzogbnVtYmVyIH0gPSB7fSk6IFBhcmFncmFwaCB7XG4gIHJldHVybiBuZXcgUGFyYWdyYXBoKHtcbiAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuSlVTVElGSUVELFxuICAgIHNwYWNpbmc6IHtcbiAgICAgIGxpbmU6IDMwMCxcbiAgICAgIGFmdGVyOiBvcHRpb25zLnNwYWNpbmdBZnRlciA/PyAxMjBcbiAgICB9LFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgIHRleHQsXG4gICAgICAgIGJvbGQ6IG9wdGlvbnMuYm9sZCxcbiAgICAgICAgaXRhbGljczogb3B0aW9ucy5pdGFsaWMsXG4gICAgICAgIGNvbG9yOiBvcHRpb25zLmNvbG9yIHx8IFwiMUMyNDMwXCIsXG4gICAgICAgIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsXG4gICAgICAgIHNpemU6IDIyXG4gICAgICB9KVxuICAgIF1cbiAgfSk7XG59XG5cbi8vIFByZXNlcnZlIHRoZSBleGlzdGluZyBoZWxwZXIgQVBJIGZvciBpbnRlcmltIGFuZCAxNlMgRE9DWCBicmFuY2hlcy5cbmZ1bmN0aW9uIGNyZWF0ZUhlYWRpbmcodGV4dDogc3RyaW5nLCBsZXZlbDogYW55LCBoZWFkaW5nTnVtPzogc3RyaW5nKTogUGFyYWdyYXBoIHtcbiAgcmV0dXJuIGNyZWF0ZUxlZ2FjeUhlYWRpbmcodGV4dCwgbGV2ZWwsIGhlYWRpbmdOdW0pO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVQYXJhZ3JhcGgodGV4dDogc3RyaW5nLCBvcHRpb25zOiB7IGJvbGQ/OiBib29sZWFuOyBpdGFsaWM/OiBib29sZWFuOyBjb2xvcj86IHN0cmluZzsgc3BhY2luZ0FmdGVyPzogbnVtYmVyIH0gPSB7fSk6IFBhcmFncmFwaCB7XG4gIHJldHVybiBjcmVhdGVMZWdhY3lQYXJhZ3JhcGgodGV4dCwgb3B0aW9ucyk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVN0eWxlZFRhYmxlKGhlYWRlcnM6IHN0cmluZ1tdLCByb3dzOiBzdHJpbmdbXVtdKTogVGFibGUge1xuICByZXR1cm4gY3JlYXRlTGVnYWN5U3R5bGVkVGFibGUoaGVhZGVycywgcm93cyk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUZpZ3VyZUNhcHRpb24odGV4dDogc3RyaW5nKTogUGFyYWdyYXBoIHtcbiAgcmV0dXJuIG5ldyBQYXJhZ3JhcGgoe1xuICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5MRUZULFxuICAgIHNwYWNpbmc6IHsgYmVmb3JlOiA2MCwgYWZ0ZXI6IDE4MCB9LFxuICAgIGNoaWxkcmVuOiBbXG4gICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgIHRleHQsXG4gICAgICAgIGl0YWxpY3M6IHRydWUsXG4gICAgICAgIGZvbnQ6IFwiQXJpYWxcIixcbiAgICAgICAgc2l6ZTogMTgsXG4gICAgICAgIGNvbG9yOiBcIjU4NkE3RlwiXG4gICAgICB9KVxuICAgIF1cbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUNvZGVCbG9jayh0ZXh0OiBzdHJpbmcpOiBUYWJsZSB7XG4gIHJldHVybiBuZXcgVGFibGUoe1xuICAgIHdpZHRoOiB7IHNpemU6IDEwMCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICBib3JkZXJzOiB7XG4gICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgbGVmdDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICAgIH0sXG4gICAgcm93czogW1xuICAgICAgbmV3IFRhYmxlUm93KHtcbiAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICAgIHNoYWRpbmc6IHsgZmlsbDogXCIwRjE2MjBcIiB9LFxuICAgICAgICAgICAgbWFyZ2luczogeyB0b3A6IDE4MCwgYm90dG9tOiAxODAsIGxlZnQ6IDI0MCwgcmlnaHQ6IDI0MCB9LFxuICAgICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgICAgICAgIGNoaWxkcmVuOiBbbmV3IFRleHRSdW4oeyB0ZXh0LCBmb250OiBcIkNvdXJpZXIgTmV3XCIsIHNpemU6IDE4LCBjb2xvcjogXCJEN0UwRUFcIiB9KV1cbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIF1cbiAgICAgICAgICB9KVxuICAgICAgICBdXG4gICAgICB9KVxuICAgIF1cbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUNvbXByZWhlbnNpdmVUb2MoKTogKFBhcmFncmFwaCB8IFRhYmxlT2ZDb250ZW50cylbXSB7XG4gIHJldHVybiBbXG4gICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICBzcGFjaW5nOiB7IGFmdGVyOiAxODAgfSxcbiAgICAgIGNoaWxkcmVuOiBbbmV3IFRleHRSdW4oeyB0ZXh0OiBcIlRhYmxlIG9mIENvbnRlbnRzXCIsIGJvbGQ6IHRydWUsIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsIHNpemU6IDMyLCBjb2xvcjogXCIwRjI1NDdcIiB9KV1cbiAgICB9KSxcbiAgICBuZXcgVGFibGVPZkNvbnRlbnRzKFwiVGFibGUgb2YgQ29udGVudHNcIiwge1xuICAgICAgaHlwZXJsaW5rOiB0cnVlLFxuICAgICAgaGVhZGluZ1N0eWxlUmFuZ2U6IFwiMS0zXCIsXG4gICAgICBoaWRlVGFiQW5kUGFnZU51bWJlcnNJbldlYlZpZXc6IGZhbHNlXG4gICAgfSlcbiAgXTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlRWRpdG9yaWFsQ292ZXJQYWdlKGRhdGE6IFByb2plY3REYXRhKTogKFBhcmFncmFwaCB8IFRhYmxlKVtdIHtcbiAgY29uc3QgZWxlbWVudHM6IChQYXJhZ3JhcGggfCBUYWJsZSlbXSA9IFtdO1xuICBjb25zdCBsb2dvSW5mbyA9IGdldEltYWdlQnVmZmVyQW5kVHlwZShkYXRhLmxvZ29fcGF0aCk7XG4gIGNvbnN0IGJvcmRlciA9IHtcbiAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICBib3R0b206IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICB9O1xuXG4gIGlmIChsb2dvSW5mbykge1xuICAgIGVsZW1lbnRzLnB1c2gobmV3IFBhcmFncmFwaCh7XG4gICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuTEVGVCxcbiAgICAgIGNoaWxkcmVuOiBbbmV3IEltYWdlUnVuKHsgZGF0YTogbG9nb0luZm8uYnVmZmVyLCB0cmFuc2Zvcm1hdGlvbjogeyB3aWR0aDogMjIwLCBoZWlnaHQ6IDYyIH0gfSldLFxuICAgICAgc3BhY2luZzogeyBhZnRlcjogMjIwIH1cbiAgICB9KSk7XG4gIH1cblxuICBlbGVtZW50cy5wdXNoKG5ldyBUYWJsZSh7XG4gICAgd2lkdGg6IHsgc2l6ZTogMTAwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgIGJvcmRlcnM6IHsgLi4uYm9yZGVyLCBib3R0b206IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogNCwgY29sb3I6IFwiRDhFMEVBXCIgfSB9LFxuICAgIHJvd3M6IFtuZXcgVGFibGVSb3coeyBjaGlsZHJlbjogW25ldyBUYWJsZUNlbGwoeyBib3JkZXJzOiBib3JkZXIsIGNoaWxkcmVuOiBbbmV3IFBhcmFncmFwaCh7fSldIH0pXSB9KV1cbiAgfSkpO1xuICBlbGVtZW50cy5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGFmdGVyOiAyMjAgfSB9KSk7XG4gIGVsZW1lbnRzLnB1c2gobmV3IFBhcmFncmFwaCh7XG4gICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkxFRlQsXG4gICAgc3BhY2luZzogeyBhZnRlcjogODAgfSxcbiAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogXCJGSU5BTCBSRVBPUlRcIiwgYm9sZDogdHJ1ZSwgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIiwgc2l6ZTogNDIsIGNvbG9yOiBcIjBGMjU0N1wiIH0pXVxuICB9KSk7XG4gIGVsZW1lbnRzLnB1c2gobmV3IFBhcmFncmFwaCh7XG4gICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkxFRlQsXG4gICAgc3BhY2luZzogeyBhZnRlcjogODAgfSxcbiAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogZGF0YS5zZXJ2aWNlX3R5cGUgfHwgXCJXaG9sZSBUcmFuc2NyaXB0b21lIFNlcXVlbmNpbmcgJiBBbmFseXNpc1wiLCBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLCBzaXplOiAyNywgY29sb3I6IFwiMUMyNDMwXCIgfSldXG4gIH0pKTtcbiAgZWxlbWVudHMucHVzaChuZXcgUGFyYWdyYXBoKHtcbiAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuTEVGVCxcbiAgICBzcGFjaW5nOiB7IGFmdGVyOiAyMjAgfSxcbiAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogYE9uICR7ZGF0YS5wbGF0Zm9ybSB8fCBcIklsbHVtaW5hIE5vdmFzZXEgWCBQbHVzXCJ9IFBsYXRmb3JtYCwgZm9udDogXCJBcmlhbFwiLCBzaXplOiAxOCwgY29sb3I6IFwiNTg2QTdGXCIgfSldXG4gIH0pKTtcbiAgZWxlbWVudHMucHVzaChuZXcgUGFyYWdyYXBoKHtcbiAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuTEVGVCxcbiAgICBzcGFjaW5nOiB7IGFmdGVyOiA3ODAgfSxcbiAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogYFByb2plY3QgSUQ6ICR7ZGF0YS5wcm9qZWN0X2lkfWAsIGJvbGQ6IHRydWUsIGZvbnQ6IFwiQXJpYWxcIiwgc2l6ZTogMjAsIGNvbG9yOiBcIkI4NEEwMFwiIH0pXVxuICB9KSk7XG5cbiAgZWxlbWVudHMucHVzaChuZXcgVGFibGUoe1xuICAgIHdpZHRoOiB7IHNpemU6IDEwMCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICBib3JkZXJzOiB7IC4uLmJvcmRlciwgdG9wOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDQsIGNvbG9yOiBcIkQ4RTBFQVwiIH0gfSxcbiAgICByb3dzOiBbbmV3IFRhYmxlUm93KHsgY2hpbGRyZW46IFtuZXcgVGFibGVDZWxsKHsgYm9yZGVyczogYm9yZGVyLCBjaGlsZHJlbjogW25ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGJlZm9yZTogMTIwIH0gfSldIH0pXSB9KV1cbiAgfSkpO1xuICBlbGVtZW50cy5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGJlZm9yZTogMTAwLCBhZnRlcjogODAgfSwgY2hpbGRyZW46IFtuZXcgVGV4dFJ1bih7IHRleHQ6IFwiU1VCTUlUVEVEIFRPOlwiLCBib2xkOiB0cnVlLCBmb250OiBcIkFyaWFsXCIsIHNpemU6IDE2LCBjb2xvcjogXCI1ODZBN0ZcIiB9KV0gfSkpO1xuICBlbGVtZW50cy5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGFmdGVyOiA0MCB9LCBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogZGF0YS5zdWJtaXR0ZWRfdG8gfHwgZGF0YS5jbGllbnRfbmFtZSB8fCBcIlwiLCBib2xkOiB0cnVlLCBmb250OiBcIkFyaWFsXCIsIHNpemU6IDI0LCBjb2xvcjogXCJCODRBMDBcIiB9KV0gfSkpO1xuICBlbGVtZW50cy5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGFmdGVyOiA1MDAgfSwgY2hpbGRyZW46IFtuZXcgVGV4dFJ1bih7IHRleHQ6IGRhdGEuY2xpZW50X29yZyB8fCBcIlwiLCBib2xkOiB0cnVlLCBmb250OiBcIkFyaWFsXCIsIHNpemU6IDE4LCBjb2xvcjogXCJCODRBMDBcIiB9KV0gfSkpO1xuICBlbGVtZW50cy5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGFmdGVyOiA2MCB9LCBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogXCJTVUJNSVRURUQgQlk6XCIsIGJvbGQ6IHRydWUsIGZvbnQ6IFwiQXJpYWxcIiwgc2l6ZTogMTYsIGNvbG9yOiBcIjBGMjU0N1wiIH0pXSB9KSk7XG4gIGVsZW1lbnRzLnB1c2gobmV3IFBhcmFncmFwaCh7IHNwYWNpbmc6IHsgYWZ0ZXI6IDIwIH0sIGNoaWxkcmVuOiBbbmV3IFRleHRSdW4oeyB0ZXh0OiBcIlVuaWdlbm9tZVwiLCBib2xkOiB0cnVlLCBmb250OiBcIkFyaWFsXCIsIHNpemU6IDE4LCBjb2xvcjogXCIwRjI1NDdcIiB9KV0gfSkpO1xuICBbXG4gICAgXCJBIGxpZmUgc2NpZW5jZXMgZGl2aXNpb24gb2YgVW5pcGF0aCBTcGVjaWFsdHkgTGFib3JhdG9yeSBMdGQuXCIsXG4gICAgXCIzcmQgRmxvb3IsIFBBU0wgSG91c2UgfCBCZXNpZGUgU2FoamFuYW5kIENvbGxlZ2UgfCBQYW5qYXJhIHBvbCwgQW1iYXdhZGksXCIsXG4gICAgXCJBaG1lZGFiYWQgXHUyMDEzIDM4MDAxNSB8IEd1amFyYXQsIEluZGlhXCIsXG4gICAgXCJUZWwgOi0gKzkxLTc5LTY2MTk3NzAxXCIsXG4gICAgXCJnZW5vbWljc0B1bmlwYXRoLmluIHwgd3d3LnVuaWdlbm9tZS5pblwiXG4gIF0uZm9yRWFjaCgobGluZSkgPT4gZWxlbWVudHMucHVzaChuZXcgUGFyYWdyYXBoKHsgc3BhY2luZzogeyBhZnRlcjogMTUgfSwgY2hpbGRyZW46IFtuZXcgVGV4dFJ1bih7IHRleHQ6IGxpbmUsIGZvbnQ6IFwiQXJpYWxcIiwgc2l6ZTogMTYsIGNvbG9yOiBcIjU4NkE3RlwiIH0pXSB9KSkpO1xuXG4gIGVsZW1lbnRzLnB1c2gobmV3IFBhcmFncmFwaCh7IHNwYWNpbmc6IHsgYmVmb3JlOiAzNjAsIGFmdGVyOiAwIH0gfSkpO1xuICBlbGVtZW50cy5wdXNoKG5ldyBUYWJsZSh7XG4gICAgd2lkdGg6IHsgc2l6ZTogMTAwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgIGJvcmRlcnM6IHsgLi4uYm9yZGVyLCB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLlNJTkdMRSwgc2l6ZTogMTAsIGNvbG9yOiBcIkUwNkQxQlwiIH0gfSxcbiAgICByb3dzOiBbbmV3IFRhYmxlUm93KHsgY2hpbGRyZW46IFtuZXcgVGFibGVDZWxsKHsgYm9yZGVyczogYm9yZGVyLCBjaGlsZHJlbjogW25ldyBQYXJhZ3JhcGgoe30pXSB9KV0gfSldXG4gIH0pKTtcbiAgZWxlbWVudHMucHVzaChuZXcgUGFyYWdyYXBoKHtcbiAgICBzcGFjaW5nOiB7IGJlZm9yZTogNjAgfSxcbiAgICBjaGlsZHJlbjogW25ldyBUZXh0UnVuKHsgdGV4dDogYFVOSUdFTk9NRSB8IENPTkZJREVOVElBTCB8ICR7ZGF0YS5wcm9qZWN0X2lkfSB8ICR7ZGF0YS5yZXBvcnRfZGF0ZX1gLCBmb250OiBcIkFyaWFsXCIsIHNpemU6IDE0LCBjb2xvcjogXCI1ODZBN0ZcIiB9KV1cbiAgfSkpO1xuXG4gIHJldHVybiBlbGVtZW50cztcbn1cblxuZnVuY3Rpb24gY3JlYXRlQ292ZXJQYWdlKGRhdGE6IFByb2plY3REYXRhLCB0ZW1wbGF0ZU5hbWU/OiBzdHJpbmcpOiAoUGFyYWdyYXBoIHwgVGFibGUpW10ge1xuICBpZiAodGVtcGxhdGVOYW1lID09PSAncmVwb3J0LWNvbXByZWhlbnNpdmUtcmVmYWN0b3JlZCcpIHtcbiAgICByZXR1cm4gY3JlYXRlRWRpdG9yaWFsQ292ZXJQYWdlKGRhdGEpO1xuICB9XG4gIGNvbnN0IGVsZW1lbnRzOiAoUGFyYWdyYXBoIHwgVGFibGUpW10gPSBbXTtcblxuICAvLyBcdTI1MDBcdTI1MDAgSGVhZGVyIHJvdzogW1VuaWdlbm9tZSBsb2dvXSB8IFtQcm9qZWN0IElEICsgRGF0ZV0gfCBbVW5pcGF0aCBsb2dvXSBcdTI1MDBcdTI1MDBcbiAgY29uc3QgbG9nb0luZm8gPSBnZXRJbWFnZUJ1ZmZlckFuZFR5cGUoZGF0YS5sb2dvX3BhdGgpO1xuICBjb25zdCB1bmlwYXRoSW5mbyA9IGdldEltYWdlQnVmZmVyQW5kVHlwZShkYXRhLnVuaXBhdGhfbG9nb19wYXRoIHx8ICcnKTtcblxuICBjb25zdCBwcm9qZWN0RGF0ZSA9IGRhdGEucmVwb3J0X2RhdGUgfHwgbmV3IERhdGUoKS50b0xvY2FsZURhdGVTdHJpbmcoJ2VuLUdCJywgeyBkYXk6ICdudW1lcmljJywgbW9udGg6ICdsb25nJywgeWVhcjogJ251bWVyaWMnIH0pO1xuXG4gIGNvbnN0IGhlYWRlckNlbGxzOiBUYWJsZUNlbGxbXSA9IFtcbiAgICAvLyBMZWZ0OiBVbmlnZW5vbWUgbG9nb1xuICAgIG5ldyBUYWJsZUNlbGwoe1xuICAgICAgd2lkdGg6IHsgc2l6ZTogMzAsIHR5cGU6IFdpZHRoVHlwZS5QRVJDRU5UQUdFIH0sXG4gICAgICBib3JkZXJzOiB7IHRvcDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LCBib3R0b206IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSwgbGVmdDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LCByaWdodDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9IH0sXG4gICAgICBjaGlsZHJlbjogbG9nb0luZm8gPyBbXG4gICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5MRUZULFxuICAgICAgICAgIGNoaWxkcmVuOiBbbmV3IEltYWdlUnVuKHsgZGF0YTogbG9nb0luZm8uYnVmZmVyLCB0cmFuc2Zvcm1hdGlvbjogeyB3aWR0aDogMTQwLCBoZWlnaHQ6IDQwIH0gfSldXG4gICAgICAgIH0pXG4gICAgICBdIDogW25ldyBQYXJhZ3JhcGgoe30pXVxuICAgIH0pLFxuICAgIC8vIENlbnRlcjogUHJvamVjdCBJRCArIERhdGVcbiAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgIHdpZHRoOiB7IHNpemU6IDQwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgYm9yZGVyczogeyB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSwgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSwgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSB9LFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkNFTlRFUixcbiAgICAgICAgICBzcGFjaW5nOiB7IGFmdGVyOiA0MCB9LFxuICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgICAgICAgIHRleHQ6IGBQcm9qZWN0IElEOiAke2RhdGEucHJvamVjdF9pZCB8fCAnJ31gLFxuICAgICAgICAgICAgICBib2xkOiB0cnVlLFxuICAgICAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgICAgICBzaXplOiAyMCxcbiAgICAgICAgICAgICAgY29sb3I6IFwiMDAwMDAwXCJcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgXVxuICAgICAgICB9KSxcbiAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkNFTlRFUixcbiAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgICB0ZXh0OiBwcm9qZWN0RGF0ZSxcbiAgICAgICAgICAgICAgYm9sZDogdHJ1ZSxcbiAgICAgICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICAgICAgc2l6ZTogMjAsXG4gICAgICAgICAgICAgIGNvbG9yOiBcIjAwMDAwMFwiXG4gICAgICAgICAgICB9KVxuICAgICAgICAgIF1cbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9KSxcbiAgICAvLyBSaWdodDogVW5pcGF0aCBsb2dvXG4gICAgbmV3IFRhYmxlQ2VsbCh7XG4gICAgICB3aWR0aDogeyBzaXplOiAzMCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICAgIGJvcmRlcnM6IHsgdG9wOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LCBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIHJpZ2h0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0gfSxcbiAgICAgIGNoaWxkcmVuOiB1bmlwYXRoSW5mbyA/IFtcbiAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLlJJR0hULFxuICAgICAgICAgIGNoaWxkcmVuOiBbbmV3IEltYWdlUnVuKHsgZGF0YTogdW5pcGF0aEluZm8uYnVmZmVyLCB0cmFuc2Zvcm1hdGlvbjogeyB3aWR0aDogMTMwLCBoZWlnaHQ6IDQwIH0gfSldXG4gICAgICAgIH0pXG4gICAgICBdIDogW25ldyBQYXJhZ3JhcGgoe30pXVxuICAgIH0pXG4gIF07XG5cbiAgZWxlbWVudHMucHVzaChcbiAgICBuZXcgVGFibGUoe1xuICAgICAgd2lkdGg6IHsgc2l6ZTogMTAwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgYm9yZGVyczogeyB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSwgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSwgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSwgaW5zaWRlSG9yaXpvbnRhbDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LCBpbnNpZGVWZXJ0aWNhbDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9IH0sXG4gICAgICByb3dzOiBbbmV3IFRhYmxlUm93KHsgY2hpbGRyZW46IGhlYWRlckNlbGxzIH0pXVxuICAgIH0pXG4gICk7XG5cbiAgLy8gVGhpbiBob3Jpem9udGFsIGxpbmUgdW5kZXIgaGVhZGVyXG4gIGVsZW1lbnRzLnB1c2goXG4gICAgbmV3IFRhYmxlKHtcbiAgICAgIHdpZHRoOiB7IHNpemU6IDEwMCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICAgIGJvcmRlcnM6IHsgdG9wOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LCBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIHJpZ2h0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIGluc2lkZUhvcml6b250YWw6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSwgaW5zaWRlVmVydGljYWw6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSB9LFxuICAgICAgcm93czogW25ldyBUYWJsZVJvdyh7IGNoaWxkcmVuOiBbbmV3IFRhYmxlQ2VsbCh7IGJvcmRlcnM6IHsgdG9wOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuU0lOR0xFLCBzaXplOiA0LCBjb2xvcjogXCJDQ0NDQ0NcIiB9LCBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sIHJpZ2h0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0gfSwgY2hpbGRyZW46IFtuZXcgUGFyYWdyYXBoKHsgc3BhY2luZzogeyBhZnRlcjogODAgfSB9KV0gfSldIH0pXVxuICAgIH0pXG4gICk7XG5cbiAgZWxlbWVudHMucHVzaChuZXcgUGFyYWdyYXBoKHsgc3BhY2luZzogeyBhZnRlcjogMjQwMCB9IH0pKTtcblxuXG5cbiAgLy8gQ2VudGVyZWQgVGl0bGUgQmxvY2tcbiAgY29uc3QgcmVwb3J0VHlwZUxhYmVsID0gdGVtcGxhdGVOYW1lID09PSAncmVwb3J0X2ludGVyaW0nID8gXCJJbnRlcmltIFJlcG9ydCBvZlwiIDogXCJGaW5hbCBSZXBvcnQgb2ZcIjtcbiAgZWxlbWVudHMucHVzaChcbiAgICBuZXcgUGFyYWdyYXBoKHtcbiAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5DRU5URVIsXG4gICAgICBzcGFjaW5nOiB7IGFmdGVyOiAxMjAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiByZXBvcnRUeXBlTGFiZWwsXG4gICAgICAgICAgYm9sZDogdHJ1ZSxcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDQwLCAvLyAyMHB0XG4gICAgICAgICAgY29sb3I6IFwiMDAwMDAwXCJcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9KVxuICApO1xuXG4gIGNvbnN0IHNlcnZpY2VUZXh0ID0gZGF0YS5zZXJ2aWNlX3R5cGUgfHwgXCJXaG9sZSBUcmFuc2NyaXB0b21lIFNlcXVlbmNpbmcgJiBBbmFseXNpc1wiO1xuICBsZXQgc2VydmljZUxpbmVzID0gW3NlcnZpY2VUZXh0XTtcbiAgaWYgKHNlcnZpY2VUZXh0LmluY2x1ZGVzKFwiICYgXCIpKSB7XG4gICAgc2VydmljZUxpbmVzID0gc2VydmljZVRleHQuc3BsaXQoXCIgJiBcIik7XG4gICAgc2VydmljZUxpbmVzWzFdID0gXCImIFwiICsgc2VydmljZUxpbmVzWzFdO1xuICB9IGVsc2UgaWYgKHNlcnZpY2VUZXh0LmluY2x1ZGVzKFwiIGFuZCBcIikpIHtcbiAgICBzZXJ2aWNlTGluZXMgPSBzZXJ2aWNlVGV4dC5zcGxpdChcIiBhbmQgXCIpO1xuICAgIHNlcnZpY2VMaW5lc1sxXSA9IFwiJiBcIiArIHNlcnZpY2VMaW5lc1sxXTtcbiAgfVxuXG4gIHNlcnZpY2VMaW5lcy5mb3JFYWNoKChsaW5lLCBpZHgpID0+IHtcbiAgICBlbGVtZW50cy5wdXNoKFxuICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5DRU5URVIsXG4gICAgICAgIHNwYWNpbmc6IHsgYWZ0ZXI6IChpZHggPT09IHNlcnZpY2VMaW5lcy5sZW5ndGggLSAxKSA/IDEyMCA6IDYwIH0sXG4gICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgICAgdGV4dDogbGluZSxcbiAgICAgICAgICAgIGJvbGQ6IHRydWUsXG4gICAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgICAgc2l6ZTogNTIsIC8vIDI2cHRcbiAgICAgICAgICAgIGNvbG9yOiBcIjAwMDAwMFwiXG4gICAgICAgICAgfSlcbiAgICAgICAgXVxuICAgICAgfSlcbiAgICApO1xuICB9KTtcblxuICBjb25zdCBwbGF0Zm9ybVRleHQgPSBkYXRhLnBsYXRmb3JtIHx8IFwiSWxsdW1pbmEgTm92YXNlcSBYIFBsdXNcIjtcbiAgY29uc3QgcGxhdGZvcm1MaW5lID0gcGxhdGZvcm1UZXh0LnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJwbGF0Zm9ybVwiKSA/IHBsYXRmb3JtVGV4dCA6IGBPbiAke3BsYXRmb3JtVGV4dH0gUGxhdGZvcm1gO1xuICBlbGVtZW50cy5wdXNoKFxuICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkNFTlRFUixcbiAgICAgIHNwYWNpbmc6IHsgYWZ0ZXI6IDE2MDAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiBwbGF0Zm9ybUxpbmUsXG4gICAgICAgICAgYm9sZDogdHJ1ZSxcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDQwLCAvLyAyMHB0XG4gICAgICAgICAgY29sb3I6IFwiMDAwMDAwXCJcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9KVxuICApO1xuXG5cblxuICAvLyBTdWJtaXR0ZWQgdG8gQmxvY2sgKENlbnRlcmVkLCBPcmFuZ2UsIHN0YWNrZWQpXG4gIGVsZW1lbnRzLnB1c2goXG4gICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuQ0VOVEVSLFxuICAgICAgc3BhY2luZzogeyBhZnRlcjogODAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiBcIlN1Ym1pdHRlZCB0bzpcIixcbiAgICAgICAgICBib2xkOiB0cnVlLFxuICAgICAgICAgIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsXG4gICAgICAgICAgc2l6ZTogMjgsIC8vIDE0cHRcbiAgICAgICAgICBjb2xvcjogXCJFMDZEMUJcIlxuICAgICAgICB9KVxuICAgICAgXVxuICAgIH0pXG4gICk7XG5cbiAgY29uc3Qgc3VibWl0dGVkVG9OYW1lID0gZGF0YS5zdWJtaXR0ZWRfdG8gfHwgZGF0YS5jbGllbnRfbmFtZSB8fCBcIkRyLiBBbWl0IEd1cHRhXCI7XG4gIGVsZW1lbnRzLnB1c2goXG4gICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuQ0VOVEVSLFxuICAgICAgc3BhY2luZzogeyBhZnRlcjogNjAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiBzdWJtaXR0ZWRUb05hbWUsXG4gICAgICAgICAgYm9sZDogdHJ1ZSxcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDMyLCAvLyAxNnB0XG4gICAgICAgICAgY29sb3I6IFwiRTA2RDFCXCJcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9KVxuICApO1xuXG4gIGVsZW1lbnRzLnB1c2goXG4gICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuQ0VOVEVSLFxuICAgICAgc3BhY2luZzogeyBhZnRlcjogNjAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiBkYXRhLmNsaWVudF9vcmcgfHwgXCJTeW1iaW9udCBMaWZlIFNjaWVuY2VzXCIsXG4gICAgICAgICAgYm9sZDogdHJ1ZSxcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDI4LCAvLyAxNHB0XG4gICAgICAgICAgY29sb3I6IFwiRTA2RDFCXCJcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9KVxuICApO1xuXG4gIGNvbnN0IHNob3dDb3VudHJ5ID0gIWRhdGEuY2xpZW50X29yZyB8fCBkYXRhLmNsaWVudF9vcmcgPT09IFwiU3ltYmlvbnQgTGlmZSBTY2llbmNlc1wiO1xuICBpZiAoc2hvd0NvdW50cnkpIHtcbiAgICBlbGVtZW50cy5wdXNoKFxuICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5DRU5URVIsXG4gICAgICAgIHNwYWNpbmc6IHsgYWZ0ZXI6IDE2MDAgfSxcbiAgICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgICAgICB0ZXh0OiBcIkluZGlhXCIsXG4gICAgICAgICAgICBib2xkOiB0cnVlLFxuICAgICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICAgIHNpemU6IDI4LCAvLyAxNHB0XG4gICAgICAgICAgICBjb2xvcjogXCJFMDZEMUJcIlxuICAgICAgICAgIH0pXG4gICAgICAgIF1cbiAgICAgIH0pXG4gICAgKTtcbiAgfSBlbHNlIHtcbiAgICBlbGVtZW50cy5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGFmdGVyOiAxNjAwIH0gfSkpO1xuICB9XG5cbiAgLy8gU3VibWl0dGVkIGJ5IEJsb2NrIChDZW50ZXJlZCwgQmx1ZSwgc3RhY2tlZClcbiAgZWxlbWVudHMucHVzaChcbiAgICBuZXcgUGFyYWdyYXBoKHtcbiAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5DRU5URVIsXG4gICAgICBzcGFjaW5nOiB7IGFmdGVyOiA4MCB9LFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgIHRleHQ6IFwiU3VibWl0dGVkIGJ5OlwiLFxuICAgICAgICAgIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsXG4gICAgICAgICAgc2l6ZTogMjQsIC8vIDEycHRcbiAgICAgICAgICBjb2xvcjogXCIxRjRFNzhcIlxuICAgICAgICB9KVxuICAgICAgXVxuICAgIH0pXG4gICk7XG5cbiAgZWxlbWVudHMucHVzaChcbiAgICBuZXcgUGFyYWdyYXBoKHtcbiAgICAgIGFsaWdubWVudDogQWxpZ25tZW50VHlwZS5DRU5URVIsXG4gICAgICBzcGFjaW5nOiB7IGFmdGVyOiA2MCB9LFxuICAgICAgY2hpbGRyZW46IFtcbiAgICAgICAgbmV3IFRleHRSdW4oe1xuICAgICAgICAgIHRleHQ6IFwiVW5pZ2Vub21lXCIsXG4gICAgICAgICAgYm9sZDogdHJ1ZSxcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDI4LCAvLyAxNHB0XG4gICAgICAgICAgY29sb3I6IFwiMUY0RTc4XCJcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9KVxuICApO1xuXG4gIGVsZW1lbnRzLnB1c2goXG4gICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuQ0VOVEVSLFxuICAgICAgc3BhY2luZzogeyBhZnRlcjogNDAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiBcIkEgbGlmZSBzY2llbmNlcyBkaXZpc2lvbiBvZiBVbmlwYXRoIFNwZWNpYWx0eSBMYWJvcmF0b3J5IEx0ZC5cIixcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDIyLCAvLyAxMXB0XG4gICAgICAgICAgY29sb3I6IFwiMUY0RTc4XCJcbiAgICAgICAgfSlcbiAgICAgIF1cbiAgICB9KVxuICApO1xuXG4gIGVsZW1lbnRzLnB1c2goXG4gICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuQ0VOVEVSLFxuICAgICAgc3BhY2luZzogeyBhZnRlcjogMjAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiBcIjNyZCBGbG9vciwgUEFTTCBIb3VzZSB8IEJlc2lkZSBTYWhqYW5hbmQgQ29sbGVnZSB8IFBhbmphcmEgcG9sLCBBbWJhd2FkaSxcIixcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDIwLFxuICAgICAgICAgIGNvbG9yOiBcIjFGNEU3OFwiXG4gICAgICAgIH0pXG4gICAgICBdXG4gICAgfSlcbiAgKTtcblxuICBlbGVtZW50cy5wdXNoKFxuICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkNFTlRFUixcbiAgICAgIHNwYWNpbmc6IHsgYWZ0ZXI6IDIwIH0sXG4gICAgICBjaGlsZHJlbjogW1xuICAgICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgICAgdGV4dDogXCJBaG1lZGFiYWQgXHUyMDEzIDM4MDAxNSB8IEd1amFyYXQsIEluZGlhIFRlbCA6LSArOTEtNzktNjYxOTc3MDFcIixcbiAgICAgICAgICBmb250OiBcIlRpbWVzIE5ldyBSb21hblwiLFxuICAgICAgICAgIHNpemU6IDIwLFxuICAgICAgICAgIGNvbG9yOiBcIjFGNEU3OFwiXG4gICAgICAgIH0pXG4gICAgICBdXG4gICAgfSlcbiAgKTtcblxuICBlbGVtZW50cy5wdXNoKFxuICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkNFTlRFUixcbiAgICAgIHNwYWNpbmc6IHsgYWZ0ZXI6IDIyMDAgfSxcbiAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgIG5ldyBUZXh0UnVuKHtcbiAgICAgICAgICB0ZXh0OiBcImdlbm9taWNzQHVuaXBhdGguaW4gfCB3d3cudW5pZ2Vub21lLmluXCIsXG4gICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICBzaXplOiAyMCwgLy8gMTBwdFxuICAgICAgICAgIGNvbG9yOiBcIjFGNEU3OFwiXG4gICAgICAgIH0pXG4gICAgICBdXG4gICAgfSlcbiAgKTtcblxuICAvLyBCb3R0b20gaG9yaXpvbnRhbCBkaXZpZGVyIChncmF5IHRoaW4gbGluZSlcbiAgZWxlbWVudHMucHVzaChcbiAgICBuZXcgVGFibGUoe1xuICAgICAgd2lkdGg6IHsgc2l6ZTogMTAwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgYm9yZGVyczoge1xuICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDYsIGNvbG9yOiBcIkQzRDNEM1wiIH0sXG4gICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgaW5zaWRlSG9yaXpvbnRhbDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICBpbnNpZGVWZXJ0aWNhbDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9XG4gICAgICB9LFxuICAgICAgcm93czogW1xuICAgICAgICBuZXcgVGFibGVSb3coe1xuICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICAgICAgY2hpbGRyZW46IFtdLFxuICAgICAgICAgICAgICBib3JkZXJzOiB7XG4gICAgICAgICAgICAgICAgdG9wOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgICAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5TSU5HTEUsIHNpemU6IDYsIGNvbG9yOiBcIkQzRDNEM1wiIH0sXG4gICAgICAgICAgICAgICAgbGVmdDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgICAgIHJpZ2h0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICBdXG4gICAgICAgIH0pXG4gICAgICBdXG4gICAgfSlcbiAgKTtcblxuICBlbGVtZW50cy5wdXNoKG5ldyBQYXJhZ3JhcGgoeyBzcGFjaW5nOiB7IGJlZm9yZTogMTIwIH0gfSkpO1xuXG4gIC8vIEJvdHRvbSBmb290ZXIgYmxvY2tcbiAgZWxlbWVudHMucHVzaChcbiAgICBuZXcgVGFibGUoe1xuICAgICAgd2lkdGg6IHsgc2l6ZTogMTAwLCB0eXBlOiBXaWR0aFR5cGUuUEVSQ0VOVEFHRSB9LFxuICAgICAgYm9yZGVyczoge1xuICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgYm90dG9tOiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgaW5zaWRlSG9yaXpvbnRhbDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICBpbnNpZGVWZXJ0aWNhbDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9XG4gICAgICB9LFxuICAgICAgcm93czogW1xuICAgICAgICBuZXcgVGFibGVSb3coe1xuICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICBuZXcgVGFibGVDZWxsKHtcbiAgICAgICAgICAgICAgd2lkdGg6IHsgc2l6ZTogOTAsIHR5cGU6IFdpZHRoVHlwZS5QRVJDRU5UQUdFIH0sXG4gICAgICAgICAgICAgIGJvcmRlcnM6IHtcbiAgICAgICAgICAgICAgICB0b3A6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICBib3R0b206IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICBsZWZ0OiB7IHN0eWxlOiBCb3JkZXJTdHlsZS5OT05FIH0sXG4gICAgICAgICAgICAgICAgcmlnaHQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgIG5ldyBQYXJhZ3JhcGgoe1xuICAgICAgICAgICAgICAgICAgYWxpZ25tZW50OiBBbGlnbm1lbnRUeXBlLkxFRlQsXG4gICAgICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgICAgICAgICAgICAgICAgdGV4dDogXCJVbmlnZW5vbWUgfCBDb25maWRlbnRpYWwgUmVzdHJpY3RlZCB1c2Ugb25seVwiLFxuICAgICAgICAgICAgICAgICAgICAgIGZvbnQ6IFwiVGltZXMgTmV3IFJvbWFuXCIsXG4gICAgICAgICAgICAgICAgICAgICAgc2l6ZTogMTgsXG4gICAgICAgICAgICAgICAgICAgICAgY29sb3I6IFwiN0Y4QzhEXCJcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIG5ldyBUYWJsZUNlbGwoe1xuICAgICAgICAgICAgICB3aWR0aDogeyBzaXplOiAxMCwgdHlwZTogV2lkdGhUeXBlLlBFUkNFTlRBR0UgfSxcbiAgICAgICAgICAgICAgYm9yZGVyczoge1xuICAgICAgICAgICAgICAgIHRvcDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgICAgIGJvdHRvbTogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9LFxuICAgICAgICAgICAgICAgIGxlZnQ6IHsgc3R5bGU6IEJvcmRlclN0eWxlLk5PTkUgfSxcbiAgICAgICAgICAgICAgICByaWdodDogeyBzdHlsZTogQm9yZGVyU3R5bGUuTk9ORSB9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIGNoaWxkcmVuOiBbXG4gICAgICAgICAgICAgICAgbmV3IFBhcmFncmFwaCh7XG4gICAgICAgICAgICAgICAgICBhbGlnbm1lbnQ6IEFsaWdubWVudFR5cGUuUklHSFQsXG4gICAgICAgICAgICAgICAgICBjaGlsZHJlbjogW1xuICAgICAgICAgICAgICAgICAgICBuZXcgVGV4dFJ1bih7XG4gICAgICAgICAgICAgICAgICAgICAgdGV4dDogXCIxXCIsXG4gICAgICAgICAgICAgICAgICAgICAgZm9udDogXCJUaW1lcyBOZXcgUm9tYW5cIixcbiAgICAgICAgICAgICAgICAgICAgICBzaXplOiAxOCxcbiAgICAgICAgICAgICAgICAgICAgICBjb2xvcjogXCI3RjhDOERcIixcbiAgICAgICAgICAgICAgICAgICAgICBib2xkOiB0cnVlXG4gICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICBdXG4gICAgICAgIH0pXG4gICAgICBdXG4gICAgfSlcbiAgKTtcblxuICByZXR1cm4gZWxlbWVudHM7XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1xcXFxkYXRhUGFyc2VyLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9wb29qYS9Eb2N1bWVudHMvbm9kcmVwb3J0L3NyYy9kYXRhUGFyc2VyLnRzXCI7aW1wb3J0IGZzIGZyb20gJ2ZzLWV4dHJhJztcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xuaW1wb3J0IFhMU1ggZnJvbSAneGxzeCc7XG5pbXBvcnQgY2hhbGsgZnJvbSAnY2hhbGsnO1xuaW1wb3J0IHsgZXhlY1N5bmMgfSBmcm9tICdjaGlsZF9wcm9jZXNzJztcbmltcG9ydCBtYW1tb3RoIGZyb20gJ21hbW1vdGgnO1xuaW1wb3J0IHsgbG9hZENvbmZpZywgdHlwZSBBcHBDb25maWcgfSBmcm9tICcuL2NvbmZpZy5qcyc7XG5pbXBvcnQgeyBhc0Zsb2F0LCBhc0ludCwgZmluZENvbHVtbiwgbm9ybUNvbCwgcGlja0NvbHVtbiwgZG93bnNhbXBsZSB9IGZyb20gJy4vY29sdW1uVXRpbHMuanMnO1xuaW1wb3J0IHsgZmluZFJlZmVyZW5jZUd0ZiwgZmluZFJlZmVyZW5jZUZhc3RhLCBwYXJzZUd0ZlN0YXRzLCBjb3VudEZhc3RhU2VxdWVuY2VzLCBnZXRGYXN0YUdlbm9tZVN0YXRzIH0gZnJvbSAnLi9ndGZQYXJzZXIuanMnO1xuaW1wb3J0IHsgcGFyc2VGYXN0YUFzc2VtYmx5U3RhdHMgfSBmcm9tICcuL2Zhc3RhU3RhdHMuanMnO1xuaW1wb3J0IHtcbiAgZmluZFN0YXRzV29ya2Jvb2ssXG4gIFJBV19TVEFUU19ESVJTLFxuICBSQVdfU1RBVFNfUEFUVEVSTlMsXG4gIE1BUFBJTkdfU1RBVFNfRElSUyxcbiAgTUFQUElOR19TVEFUU19QQVRURVJOUyxcbiAgQVNTRU1CTFlfU1RBVFNfRElSUyxcbiAgQVNTRU1CTFlfU1RBVFNfUEFUVEVSTlNcbn0gZnJvbSAnLi9zdGF0c0Rpc2NvdmVyeS5qcyc7XG5pbXBvcnQgeyBnZXRBc3NldHNEaXIsIGdldENvbXBvbmVudHNEaXIsIGdldFN0YXRpY0NvbnRlbnRQYXRoLCBQQUNLQUdFX1JPT1QsIGdldFdldExhYk5vdGVzRG9jeCB9IGZyb20gJy4vcGF0aHMuanMnO1xuXG4vKiogXG4gKiBOb3RlOiBXZSBub3cgdXNlIGV4dHJhY3RSYXdUZXh0IGZvciBwcmltYXJ5IHBhcnNpbmcsIGJ1dCB3ZSBrZWVwIHRoaXMgZnVuY3Rpb25cbiAqIHRvIGhhbmRsZSBsZWdhY3kgdHh0IGNvbnRlbnQvY2xlYW51cCBmcm9tIG9sZGVyIHdvcmtmbG93IGZvcm1hdHMuXG4gKiBTdHJpcCBiYWNrc2xhc2ggZXNjYXBlcyB0aGF0IG1hbW1vdGggYWRkcyBkdXJpbmcgbWFya2Rvd24gY29udmVyc2lvbjogXFwoIFx1MjE5MiAoLCBcXC0gXHUyMTkyIC0sIGV0Yy4gXG4gKi9cbmZ1bmN0aW9uIHN0cmlwTWFya2Rvd25Fc2NhcGVzKHRleHQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIC8vIEhhbmRsZSBhbGwgY29tbW9uIG1hcmtkb3duIGVzY2FwZSBzZXF1ZW5jZXMgbWFtbW90aCBwcm9kdWNlc1xuICByZXR1cm4gdGV4dC5yZXBsYWNlKC9cXFxcKFtcXFxcLigpXFxbXFxdXFwtXyojIXt9K10pL2csICckMScpO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFRhYmxlRGF0YSB7XG4gIGhlYWRlcnM6IHN0cmluZ1tdO1xuICByb3dzOiBzdHJpbmdbXVtdO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFByb2plY3REYXRhIHtcbiAgcHJvamVjdF9pZDogc3RyaW5nO1xuICByZXBvcnRfZGF0ZTogc3RyaW5nO1xuICBjbGllbnRfbmFtZTogc3RyaW5nO1xuICBjbGllbnRfb3JnOiBzdHJpbmc7XG4gIHByb2plY3RfcGk6IHN0cmluZztcbiAgc3VibWl0dGVkX3RvPzogc3RyaW5nO1xuICBybmFfaXNvbGF0aW9uX3FjPzogc3RyaW5nO1xuICBybmFfaXNvbGF0aW9uX3FjX2hlYWRlcj86IHN0cmluZztcbiAgcmVmX2dlbm9tZV9saW5rPzogc3RyaW5nO1xuICBhcHBsaWNhdGlvbjogc3RyaW5nO1xuICBub19vZl9zYW1wbGVzOiBzdHJpbmc7XG4gIHNhbXBsZV9jb3VudDogbnVtYmVyO1xuICBzYW1wbGVzOiBzdHJpbmdbXTtcbiAgcXViaXRfZGF0YTogQXJyYXk8eyBzYW1wbGVfaWQ6IHN0cmluZzsgY29uYzogc3RyaW5nOyB2b2w6IHN0cmluZzsgeWllbGQ6IHN0cmluZzsgcmVtYXJrczogc3RyaW5nIH0+O1xuICBsaWJyYXJ5X3NpemVzOiBudW1iZXJbXTtcbiAgc2VxdWVuY2luZ19zdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICByYXdfc2VxdWVuY2luZ190YWJsZTogVGFibGVEYXRhO1xuICByZWZlcmVuY2Vfb3JnYW5pc206IHN0cmluZztcbiAgdG90YWxfZ2VuZXM6IG51bWJlcjtcbiAgcmVmX3N0YXRzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgYWN0aXZlUGFnZXM/OiBzdHJpbmdbXTtcbiAgbWFwcGluZ19zdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICB0b3RhbF90cmFuc2NyaXB0czogbnVtYmVyO1xuICBtZWFuX3RyYW5zY3JpcHRfc2l6ZTogbnVtYmVyO1xuICBhc3NlbWJseV9zdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBkaWZmX2V4cHJfc3RhdHM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcbiAgZGdlX2NoYXJ0X2xhYmVsczogc3RyaW5nW107XG4gIGRnZV9jaGFydF91cDogbnVtYmVyW107XG4gIGRnZV9jaGFydF9kb3duOiBudW1iZXJbXTtcbiAgcGF0aHdheV9zdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBnb19kaXN0cmlidXRpb246IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcbiAgcGF0aHdheV9pbWFnZV9zcmM6IHN0cmluZztcbiAgZGdlX2ZpZ3VyZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcbiAgZGdlX2NvbXBhcmlzb25fdGFibGU6IFRhYmxlRGF0YTtcbiAgZGdlX2dyb3VwX3RhYmxlOiBUYWJsZURhdGE7XG4gIGZ1bmNfYXNzZXRzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgZGVsaXZlcmFibGVzX3RyZWU6IHN0cmluZztcbiAgZ2ZmY29tcGFyZV9jb2Rlc19zcmM6IHN0cmluZztcbiAgd29ya2Zsb3dfZmlndXJlX3NyYzogc3RyaW5nO1xuICBzdHJpbmd0aWVfbWVyZ2VfZmlndXJlX3NyYzogc3RyaW5nO1xuICBpc29mb3Jtc19maWd1cmVfc3JjOiBzdHJpbmc7XG4gIHN0YXRpY19jb250ZW50OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgc3RhdGljX3NuaXBwZXRzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgZGdlTWV0aG9kPzogc3RyaW5nO1xuICBub3ZlbF9pc29mb3Jtc19jb3VudD86IG51bWJlcjtcbiAgc2VydmljZV90eXBlPzogc3RyaW5nO1xuICBwbGF0Zm9ybT86IHN0cmluZztcbiAgcmVhZF9sZW5ndGg/OiBzdHJpbmc7XG4gIGRhdGFfdGhyb3VnaHB1dD86IHN0cmluZztcbiAgc2FtcGxlX3R5cGU/OiBzdHJpbmc7XG4gIHNoaXBwaW5nX2NvbmRpdGlvbj86IHN0cmluZztcbiAgbm9fb2ZfbGlicmFyaWVzX3ByZXBhcmVkPzogc3RyaW5nO1xuICBnZWxfaW1hZ2Vfc3JjPzogc3RyaW5nO1xuICBnZWxfaW1hZ2Vfc3JjMj86IHN0cmluZztcbiAgbGFuZV9tYXBwaW5nPzogVGFibGVEYXRhIHwgbnVsbDtcbiAgdGFwZXN0YXRpb25faW1hZ2VzPzogQXJyYXk8eyBzYW1wbGVfaWQ6IHN0cmluZzsgc3JjOiBzdHJpbmcgfT47XG4gIGNvbmNsdXNpb25zPzogc3RyaW5nW107XG4gIGxpYnJhcnlfa2l0Pzogc3RyaW5nO1xuICBzaXplX3JhbmdlPzogc3RyaW5nO1xuICBjaGVtaXN0cnk/OiBzdHJpbmc7XG4gIHBhdGh3YXlfZXhfZmlndXJlX3NyYzogc3RyaW5nO1xuICBsb2dvX3BhdGg6IHN0cmluZztcbiAgdW5pcGF0aF9sb2dvX3BhdGg/OiBzdHJpbmc7XG4gIHdhcm5pbmdzOiBzdHJpbmdbXTtcbiAgcWNfaXNzdWVzOiBzdHJpbmdbXTtcbiAgcGNhX3Bsb3RzPzogQXJyYXk8eyBzcmM6IHN0cmluZzsgdGl0bGU6IHN0cmluZyB9PjtcbiAgY29ycmVsYXRpb25fcGxvdHM/OiBBcnJheTx7IHNyYzogc3RyaW5nOyB0aXRsZTogc3RyaW5nIH0+O1xuICByYXdfd2V0X2xhYl9kYXRhPzogUmVjb3JkPHN0cmluZywgYW55PjtcbiAgLy8gMTZTIE1ldGFnZW5vbWUgZmllbGRzXG4gIG1ldGFnZW5vbWVfcmF3X3N0YXRzPzogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBtZXRhZ2Vub21lX2ZlYXR1cmVfc3VtbWFyeT86IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PjtcbiAgbWV0YWdlbm9tZV90YXhvbm9teV9kaXN0cmlidXRpb24/OiBUYWJsZURhdGEgfCBudWxsO1xuICBtZXRhZ2Vub21lX3JlbGF0aXZlX2FidW5kYW5jZT86IFRhYmxlRGF0YSB8IG51bGw7XG4gIG1ldGFnZW5vbWVfYWxwaGFfZGl2ZXJzaXR5PzogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBtZXRhZ2Vub21lX2JldGFfbWF0cml4PzogVGFibGVEYXRhIHwgbnVsbDtcbiAgbWV0YWdlbm9tZV9waHlsdW1fY2hhcnRfc3JjPzogc3RyaW5nO1xuICBtZXRhZ2Vub21lX2hlYXRtYXBfc3JjPzogc3RyaW5nO1xuICBtZXRhZ2Vub21lX2hlYXRtYXBfaHRtbF9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfYWxwaGFfcGxvdF9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfcmFyZWZhY3Rpb25fc3JjPzogc3RyaW5nO1xuICBtZXRhZ2Vub21lX3Bjb2Ffc3JjPzogc3RyaW5nO1xuICBtZXRhZ2Vub21lX2tyb25hX3NyYz86IHN0cmluZztcbiAgbWV0YWdlbm9tZV9waHlsdW1faHRtbF9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfcmFyZWZhY3Rpb25faHRtbF9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfcGNvYV9odG1sX3NyYz86IHN0cmluZztcbiAgbWV0YWdlbm9tZV9rcm9uYV9odG1sX3NyYz86IHN0cmluZztcbiAgbWV0YWdlbm9tZV9jdXRhZGFwdF9mb3J3YXJkX3NyYz86IHN0cmluZztcbiAgbWV0YWdlbm9tZV9jdXRhZGFwdF9yZXZlcnNlX3NyYz86IHN0cmluZztcbiAgbWV0YWdlbm9tZV9jdXRhZGFwdF9odG1sX3NyYz86IHN0cmluZztcbiAgbWV0YWdlbm9tZV9qb2luZWRfZm9yd2FyZF9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfam9pbmVkX2h0bWxfc3JjPzogc3RyaW5nO1xuICBtZXRhZ2Vub21lX2Rlbm9pc2VkX2ZlYXR1cmVfc3JjPzogc3RyaW5nO1xuICBtZXRhZ2Vub21lX2Rlbm9pc2VkX3NhbXBsZV9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfZGVub2lzZWRfaHRtbF9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfZmlsdGVyZWRfZmVhdHVyZV9zcmM/OiBzdHJpbmc7XG4gIG1ldGFnZW5vbWVfZmlsdGVyZWRfc2FtcGxlX3NyYz86IHN0cmluZztcbiAgbWV0YWdlbm9tZV9maWx0ZXJlZF9odG1sX3NyYz86IHN0cmluZztcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0VGFibGVEYXRhRnJvbUNzdihmaWxlUGF0aDogc3RyaW5nKTogUHJvbWlzZTxUYWJsZURhdGEgfCBudWxsPiB7XG4gIHRyeSB7XG4gICAgaWYgKCEoYXdhaXQgZnMucGF0aEV4aXN0cyhmaWxlUGF0aCkpKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjb250ZW50ID0gYXdhaXQgZnMucmVhZEZpbGUoZmlsZVBhdGgsICd1dGYtOCcpO1xuICAgIGNvbnN0IGxpbmVzID0gY29udGVudC5zcGxpdCgvXFxyP1xcbi8pLmZpbHRlcigobCkgPT4gbC50cmltKCkpO1xuICAgIGlmIChsaW5lcy5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgaXNUc3YgPSBmaWxlUGF0aC50b0xvd2VyQ2FzZSgpLmVuZHNXaXRoKCcudHN2JykgfHwgZmlsZVBhdGgudG9Mb3dlckNhc2UoKS5lbmRzV2l0aCgnLnR4dCcpO1xuICAgIGNvbnN0IHNlcGFyYXRvciA9IGlzVHN2ID8gJ1xcdCcgOiAnLCc7XG5cbiAgICBjb25zdCBoZWFkZXJzID0gbGluZXNbMF0uc3BsaXQoc2VwYXJhdG9yKS5tYXAoKGgpID0+IGgudHJpbSgpLnJlcGxhY2UoL15cInxcIiQvZywgJycpKTtcbiAgICBjb25zdCByb3dzOiBzdHJpbmdbXVtdID0gW107XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBsaW5lcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3Qgcm93ID0gbGluZXNbaV0uc3BsaXQoc2VwYXJhdG9yKS5tYXAoKGMpID0+IGMudHJpbSgpLnJlcGxhY2UoL15cInxcIiQvZywgJycpKTtcbiAgICAgIGlmIChyb3cubGVuZ3RoICYmIHJvdy5zb21lKHIgPT4gcikpIHtcbiAgICAgICAgcm93cy5wdXNoKHJvdyk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB7IGhlYWRlcnMsIHJvd3MgfTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUud2FybihjaGFsay55ZWxsb3coYFdhcm5pbmc6IENvdWxkIG5vdCBwYXJzZSBmaWxlICR7ZmlsZVBhdGh9OiAke2V9YCkpO1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZVNhbXBsZUlkKGlkOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gaWQudG9Mb3dlckNhc2UoKS5yZXBsYWNlKC9bLV9dL2csICcnKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZURlbGl2ZXJhYmxlUGF0aChpbnB1dERpcjogc3RyaW5nLCByZWxhdGl2ZVBhdGg6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nPiB7XG4gIGNvbnN0IHBhcnRzID0gcmVsYXRpdmVQYXRoLnNwbGl0KCcvJyk7XG4gIGxldCBjdXJyZW50UGF0aCA9IGlucHV0RGlyO1xuICBmb3IgKGNvbnN0IHBhcnQgb2YgcGFydHMpIHtcbiAgICBpZiAoIWF3YWl0IGZzLnBhdGhFeGlzdHMoY3VycmVudFBhdGgpKSByZXR1cm4gJyc7XG4gICAgY29uc3QgZmlsZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGN1cnJlbnRQYXRoKTtcbiAgICBjb25zdCBtYXRjaGVkID0gZmlsZXMuZmluZChmID0+IGYudG9Mb3dlckNhc2UoKSA9PT0gcGFydC50b0xvd2VyQ2FzZSgpKTtcbiAgICBpZiAoIW1hdGNoZWQpIHtcbiAgICAgIGNvbnN0IGNsZWFuZWRQYXJ0ID0gcGFydC50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL1stX10vZywgJycpO1xuICAgICAgY29uc3QgbWF0Y2hlZFZhcmlhbnQgPSBmaWxlcy5maW5kKGYgPT4gZi50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL1stX10vZywgJycpID09PSBjbGVhbmVkUGFydCk7XG4gICAgICBpZiAoIW1hdGNoZWRWYXJpYW50KSByZXR1cm4gJyc7XG4gICAgICBjdXJyZW50UGF0aCA9IHBhdGguam9pbihjdXJyZW50UGF0aCwgbWF0Y2hlZFZhcmlhbnQpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjdXJyZW50UGF0aCA9IHBhdGguam9pbihjdXJyZW50UGF0aCwgbWF0Y2hlZCk7XG4gICAgfVxuICB9XG4gIHJldHVybiBjdXJyZW50UGF0aDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpcjogc3RyaW5nLCByZWxhdGl2ZVBhdGhXaXRoRGF0YURlbGl2ZXJhYmxlczogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgbGV0IHJlc29sdmVkID0gYXdhaXQgcmVzb2x2ZURlbGl2ZXJhYmxlUGF0aChpbnB1dERpciwgcmVsYXRpdmVQYXRoV2l0aERhdGFEZWxpdmVyYWJsZXMpO1xuICBpZiAocmVzb2x2ZWQgJiYgYXdhaXQgZnMucGF0aEV4aXN0cyhyZXNvbHZlZCkpIHJldHVybiByZXNvbHZlZDtcblxuICBpZiAocmVsYXRpdmVQYXRoV2l0aERhdGFEZWxpdmVyYWJsZXMuc3RhcnRzV2l0aCgnRGF0YV9kZWxpdmVyYWJsZXMvJykpIHtcbiAgICBjb25zdCB3aXRob3V0UHJlZml4ID0gcmVsYXRpdmVQYXRoV2l0aERhdGFEZWxpdmVyYWJsZXMuc3Vic3RyaW5nKCdEYXRhX2RlbGl2ZXJhYmxlcy8nLmxlbmd0aCk7XG4gICAgcmVzb2x2ZWQgPSBhd2FpdCByZXNvbHZlRGVsaXZlcmFibGVQYXRoKGlucHV0RGlyLCB3aXRob3V0UHJlZml4KTtcbiAgICBpZiAocmVzb2x2ZWQgJiYgYXdhaXQgZnMucGF0aEV4aXN0cyhyZXNvbHZlZCkpIHJldHVybiByZXNvbHZlZDtcbiAgfVxuICByZXR1cm4gJyc7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBhcnNlS2V5VmFsdWVGaWxlKGZpbGVQYXRoOiBzdHJpbmcpOiBQcm9taXNlPE1hcDxzdHJpbmcsIHN0cmluZz4+IHtcbiAgY29uc3QgbWFwID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbiAgaWYgKCFmaWxlUGF0aCB8fCAhKGF3YWl0IGZzLnBhdGhFeGlzdHMoZmlsZVBhdGgpKSkgcmV0dXJuIG1hcDtcblxuICBjb25zdCBjb250ZW50ID0gYXdhaXQgZnMucmVhZEZpbGUoZmlsZVBhdGgsICd1dGYtOCcpO1xuICBjb25zdCBsaW5lcyA9IGNvbnRlbnQuc3BsaXQoL1xccj9cXG4vKS5tYXAobCA9PiBsLnRyaW0oKSkuZmlsdGVyKEJvb2xlYW4pO1xuICBpZiAobGluZXMubGVuZ3RoID09PSAwKSByZXR1cm4gbWFwO1xuXG4gIGNvbnN0IGlzVHN2ID0gZmlsZVBhdGgudG9Mb3dlckNhc2UoKS5lbmRzV2l0aCgnLnRzdicpIHx8IGZpbGVQYXRoLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoJy50eHQnKSB8fCBsaW5lc1swXS5pbmNsdWRlcygnXFx0Jyk7XG4gIGNvbnN0IHNlcGFyYXRvciA9IGlzVHN2ID8gJ1xcdCcgOiAnLCc7XG5cbiAgY29uc3QgZmlyc3RMaW5lQ29scyA9IGxpbmVzWzBdLnNwbGl0KHNlcGFyYXRvcikubWFwKGMgPT4gYy50cmltKCkucmVwbGFjZSgvXlwifFwiJC9nLCAnJykudG9Mb3dlckNhc2UoKSk7XG4gIGNvbnN0IGhhc0hlYWRlciA9IGZpcnN0TGluZUNvbHNbMF0uaW5jbHVkZXMoJ3NhbXBsZScpIHx8IGZpcnN0TGluZUNvbHNbMF0uaW5jbHVkZXMoJ2lkJykgfHwgZmlyc3RMaW5lQ29sc1swXS5pbmNsdWRlcygnb3R1JykgfHwgZmlyc3RMaW5lQ29sc1swXS5pbmNsdWRlcygnbmFtZScpO1xuXG4gIGNvbnN0IHN0YXJ0SW5kZXggPSBoYXNIZWFkZXIgPyAxIDogMDtcbiAgZm9yIChsZXQgaSA9IHN0YXJ0SW5kZXg7IGkgPCBsaW5lcy5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGNvbHMgPSBsaW5lc1tpXS5zcGxpdChzZXBhcmF0b3IpLm1hcChjID0+IGMudHJpbSgpLnJlcGxhY2UoL15cInxcIiQvZywgJycpKTtcbiAgICBpZiAoY29scy5sZW5ndGggPj0gMiAmJiBjb2xzWzBdKSB7XG4gICAgICBtYXAuc2V0KG5vcm1hbGl6ZVNhbXBsZUlkKGNvbHNbMF0pLCBjb2xzWzFdKTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG1hcDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZXh0cmFjdE9yaWdpbmFsU2FtcGxlSWRzKGZpbGVQYXRoczogc3RyaW5nW10sIG9yaWdpbmFsU2FtcGxlSWRzOiBNYXA8c3RyaW5nLCBzdHJpbmc+KSB7XG4gIGZvciAoY29uc3QgZmlsZVBhdGggb2YgZmlsZVBhdGhzKSB7XG4gICAgdHJ5IHtcbiAgICAgIGlmICghZmlsZVBhdGggfHwgIShhd2FpdCBmcy5wYXRoRXhpc3RzKGZpbGVQYXRoKSkpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgY29udGVudCA9IGF3YWl0IGZzLnJlYWRGaWxlKGZpbGVQYXRoLCAndXRmLTgnKTtcbiAgICAgIGNvbnN0IGxpbmVzID0gY29udGVudC5zcGxpdCgvXFxyP1xcbi8pLm1hcChsID0+IGwudHJpbSgpKS5maWx0ZXIoQm9vbGVhbik7XG4gICAgICBpZiAobGluZXMubGVuZ3RoID09PSAwKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGlzVHN2ID0gZmlsZVBhdGgudG9Mb3dlckNhc2UoKS5lbmRzV2l0aCgnLnRzdicpIHx8IGZpbGVQYXRoLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoJy50eHQnKSB8fCBsaW5lc1swXS5pbmNsdWRlcygnXFx0Jyk7XG4gICAgICBjb25zdCBzZXBhcmF0b3IgPSBpc1RzdiA/ICdcXHQnIDogJywnO1xuXG4gICAgICBjb25zdCBmaXJzdExpbmVDb2xzID0gbGluZXNbMF0uc3BsaXQoc2VwYXJhdG9yKS5tYXAoYyA9PiBjLnRyaW0oKS5yZXBsYWNlKC9eXCJ8XCIkL2csICcnKS50b0xvd2VyQ2FzZSgpKTtcbiAgICAgIGNvbnN0IGhhc0hlYWRlciA9IGZpcnN0TGluZUNvbHNbMF0uaW5jbHVkZXMoJ3NhbXBsZScpIHx8IGZpcnN0TGluZUNvbHNbMF0uaW5jbHVkZXMoJ2lkJykgfHwgZmlyc3RMaW5lQ29sc1swXS5pbmNsdWRlcygnb3R1JykgfHwgZmlyc3RMaW5lQ29sc1swXS5pbmNsdWRlcygnbmFtZScpO1xuICAgICAgY29uc3Qgc3RhcnRJbmRleCA9IGhhc0hlYWRlciA/IDEgOiAwO1xuXG4gICAgICBmb3IgKGxldCBpID0gc3RhcnRJbmRleDsgaSA8IGxpbmVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGNvbHMgPSBsaW5lc1tpXS5zcGxpdChzZXBhcmF0b3IpLm1hcChjID0+IGMudHJpbSgpLnJlcGxhY2UoL15cInxcIiQvZywgJycpKTtcbiAgICAgICAgaWYgKGNvbHMubGVuZ3RoID49IDIgJiYgY29sc1swXSkge1xuICAgICAgICAgIGNvbnN0IG5vcm0gPSBub3JtYWxpemVTYW1wbGVJZChjb2xzWzBdKTtcbiAgICAgICAgICBpZiAoIW9yaWdpbmFsU2FtcGxlSWRzLmhhcyhub3JtKSkge1xuICAgICAgICAgICAgb3JpZ2luYWxTYW1wbGVJZHMuc2V0KG5vcm0sIGNvbHNbMF0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2ggeyB9XG4gIH1cbn1cblxuXG5hc3luYyBmdW5jdGlvbiBwYXJzZURhdGFTdGF0c0ZpbGUoZmlsZVBhdGg6IHN0cmluZyk6IFByb21pc2U8YW55W10+IHtcbiAgY29uc3QgY29udGVudCA9IGF3YWl0IGZzLnJlYWRGaWxlKGZpbGVQYXRoLCAndXRmLTgnKTtcbiAgY29uc3QgbGluZXMgPSBjb250ZW50LnNwbGl0KC9cXHI/XFxuLykubWFwKGwgPT4gbC50cmltKCkpLmZpbHRlcihCb29sZWFuKTtcbiAgaWYgKGxpbmVzLmxlbmd0aCA8PSAxKSByZXR1cm4gW107XG5cbiAgY29uc3QgUjE6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fTtcbiAgY29uc3QgUjI6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fTtcbiAgY29uc3QgTEVOOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG5cbiAgZm9yIChsZXQgaSA9IDE7IGkgPCBsaW5lcy5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGNvbHMgPSBsaW5lc1tpXS5zcGxpdCgvXFxzKy8pO1xuICAgIGlmIChjb2xzLmxlbmd0aCA8IDYpIGNvbnRpbnVlO1xuXG4gICAgbGV0IGZpbGUgPSBjb2xzWzBdO1xuICAgIGNvbnN0IGxhc3RTbGFzaElkeCA9IE1hdGgubWF4KGZpbGUubGFzdEluZGV4T2YoJy8nKSwgZmlsZS5sYXN0SW5kZXhPZignXFxcXCcpKTtcbiAgICBpZiAobGFzdFNsYXNoSWR4ICE9PSAtMSkge1xuICAgICAgZmlsZSA9IGZpbGUuc3Vic3RyaW5nKGxhc3RTbGFzaElkeCArIDEpO1xuICAgIH1cblxuICAgIC8vIEV4dHJhY3QgZnVsbCBzYW1wbGUgbmFtZSAoZS5nLiBcIjI2MDI0Mi1BZHVsdF9Db25kaXRpb25hbF9XYXRlcl9TMV9SMV8wMDEuZmFzdHEuZ3pcIiAtPiBcIkFkdWx0X0NvbmRpdGlvbmFsX1dhdGVyXCIpXG4gICAgbGV0IHNhbXBsZSA9IGZpbGU7XG4gICAgc2FtcGxlID0gc2FtcGxlLnJlcGxhY2UoL1xcLihmYXN0cXxmcSkoXFwuZ3opPyQvaSwgJycpO1xuICAgIHNhbXBsZSA9IHNhbXBsZS5yZXBsYWNlKC9bLV8uXSg/OlJbMTJdKD86X1xcZCspP3wxfDIpJC9pLCAnJyk7XG4gICAgc2FtcGxlID0gc2FtcGxlLnJlcGxhY2UoL19TXFxkKyg/Ol9MXFxkKyk/JC9pLCAnJyk7XG4gICAgc2FtcGxlID0gc2FtcGxlLnJlcGxhY2UoL14oPzpOR1NbXy1dPyk/XFxkezUsOH1bLV9dL2ksICcnKTtcblxuICAgIGNvbnN0IHJlYWRzU3RyID0gY29sc1szXS5yZXBsYWNlKC8sL2csICcnKTtcbiAgICBjb25zdCByZWFkcyA9IHBhcnNlSW50KHJlYWRzU3RyLCAxMCkgfHwgMDtcbiAgICBjb25zdCBhdmdsZW4gPSBwYXJzZUZsb2F0KGNvbHNbNV0pIHx8IDA7XG5cbiAgICBpZiAoZmlsZS5pbmNsdWRlcygnX1IxXycpIHx8IGZpbGUuaW5jbHVkZXMoJ19SMS4nKSkge1xuICAgICAgUjFbc2FtcGxlXSA9IHJlYWRzO1xuICAgICAgTEVOW3NhbXBsZV0gPSBhdmdsZW47XG4gICAgfSBlbHNlIGlmIChmaWxlLmluY2x1ZGVzKCdfUjJfJykgfHwgZmlsZS5pbmNsdWRlcygnX1IyLicpKSB7XG4gICAgICBSMltzYW1wbGVdID0gcmVhZHM7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgcmVzdWx0czogYW55W10gPSBbXTtcbiAgY29uc3Qgc2FtcGxlcyA9IE9iamVjdC5rZXlzKFIxKS5zb3J0KChhLCBiKSA9PiBhLmxvY2FsZUNvbXBhcmUoYiwgdW5kZWZpbmVkLCB7IG51bWVyaWM6IHRydWUsIHNlbnNpdGl2aXR5OiAnYmFzZScgfSkpO1xuXG4gIGZvciAoY29uc3QgcyBvZiBzYW1wbGVzKSB7XG4gICAgY29uc3QgcjFSZWFkcyA9IFIxW3NdIHx8IDA7XG4gICAgY29uc3QgcjJSZWFkcyA9IFIyW3NdIHx8IDA7XG4gICAgY29uc3QgbGVuID0gTEVOW3NdIHx8IDA7XG5cbiAgICBjb25zdCBwZV9zZXEgPSByMVJlYWRzO1xuICAgIGNvbnN0IHRvdGFsX3JlYWRzID0gcGVfc2VxICsgcjJSZWFkcztcbiAgICBjb25zdCBkYXRhX2JwID0gdG90YWxfcmVhZHMgKiBsZW47XG4gICAgY29uc3QgZGF0YV9tYiA9IGRhdGFfYnAgLyAxMDAwMDAwO1xuXG4gICAgcmVzdWx0cy5wdXNoKHtcbiAgICAgIHNhbXBsZV9pZDogcyxcbiAgICAgIHBlX3NlcTogcGVfc2VxLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycpLFxuICAgICAgdG90YWxfcmVhZHM6IHRvdGFsX3JlYWRzLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycpLFxuICAgICAgYXZnX2xlbjogbGVuLnRvU3RyaW5nKCksXG4gICAgICBkYXRhX2JwOiBkYXRhX2JwLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycpLFxuICAgICAgZGF0YV9tYjogcGFyc2VGbG9hdChkYXRhX21iLnRvRml4ZWQoMikpLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycpXG4gICAgfSk7XG4gIH1cblxuICByZXR1cm4gcmVzdWx0cztcbn1cblxuXG5hc3luYyBmdW5jdGlvbiBwYXJzZU1ldGFnZW5vbWVEYXRhKGlucHV0RGlyOiBzdHJpbmcpOiBQcm9taXNlPFJlY29yZDxzdHJpbmcsIGFueT4+IHtcbiAgY29uc29sZS5sb2coY2hhbGsuY3lhbignXFxuXHVEODNEXHVEQ0NBIFsxNlMgTWV0YWdlbm9tZSBQYXJzZXJdIFN0YXJ0aW5nIGRhdGEgZXh0cmFjdGlvbi4uLicpKTtcblxuICAvLyAxLiBSYXcgU3RhdHNcbiAgbGV0IG1ldGFnZW5vbWVfcmF3X3N0YXRzOiBhbnlbXSA9IFtdO1xuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgIFNjYW5uaW5nIGZvciByYXcgc3RhdHMgZmlsZS4uLmApKTtcbiAgY29uc3QgcmF3U3RhdHNGaWxlID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzAwX1Jhd19EYXRhL1Jhd19zdGF0cy50c3YnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICcwMF9SYXdfRGF0YS9SYXdfc3RhdHMudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDBfUmF3ZGF0YS9SYXdfc3RhdHMudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnMDBfUmF3ZGF0YS9SYXdfc3RhdHMudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDBfUmF3X0RhdGEvZGF0YV9zdGF0czEudHh0JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnMDBfUmF3X0RhdGEvZGF0YV9zdGF0czEudHh0JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDBfUmF3ZGF0YS9kYXRhX3N0YXRzMS50eHQnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICcwMF9SYXdkYXRhL2RhdGFfc3RhdHMxLnR4dCcpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzAwX1Jhd19EYXRhL2RhdGFfc3RhdHMudHh0JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnMDBfUmF3X0RhdGEvZGF0YV9zdGF0cy50eHQnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wMF9SYXdkYXRhL2RhdGFfc3RhdHMudHh0JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnMDBfUmF3ZGF0YS9kYXRhX3N0YXRzLnR4dCcpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzAwX1Jhd19EYXRhL2RhdGFzdGF0cy50eHQnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICcwMF9SYXdfRGF0YS9kYXRhc3RhdHMudHh0Jyk7XG5cbiAgaWYgKHJhd1N0YXRzRmlsZSkge1xuICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGAgICAgRm91bmQgcmF3IHN0YXRzIGZpbGUgYXQ6ICR7cmF3U3RhdHNGaWxlfWApKTtcbiAgICBjb25zdCBmaWxlTmFtZUxvd2VyID0gcGF0aC5iYXNlbmFtZShyYXdTdGF0c0ZpbGUpLnRvTG93ZXJDYXNlKCk7XG4gICAgaWYgKGZpbGVOYW1lTG93ZXIuaW5jbHVkZXMoJ3Jhd19zdGF0cycpKSB7XG4gICAgICBjb25zdCByYXdSb3dzID0gYXdhaXQgcmVhZEV4Y2VsUm93cyhyYXdTdGF0c0ZpbGUpO1xuICAgICAgbWV0YWdlbm9tZV9yYXdfc3RhdHMgPSByYXdSb3dzLm1hcChyb3cgPT4ge1xuICAgICAgICBsZXQgc2lkID0gU3RyaW5nKHBpY2tDb2x1bW4ocm93LCBbJ1NhbXBsZSBJRCcsICdTYW1wbGVJRCcsICdzYW1wbGUnXSkgPz8gJ1Vua25vd24nKS50cmltKCk7XG4gICAgICAgIHNpZCA9IHNpZC5yZXBsYWNlKC9eKD86TkdTXyk/XFxkezUsOH1bLV9dL2ksICcnKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBzYW1wbGVfaWQ6IHNpZCxcbiAgICAgICAgICBwZV9zZXE6IHBpY2tDb2x1bW4ocm93LCBbJ1BFIHNlcScsICdQRV9zZXEnLCAncGVfcmVhZHMnXSkgPz8gJ04vQScsXG4gICAgICAgICAgdG90YWxfcmVhZHM6IHBpY2tDb2x1bW4ocm93LCBbJ1RvdGFsIHJlYWRzIChSMStSMiknLCAnVG90YWwgcmVhZHMnLCAndG90YWxfcmVhZHMnXSkgPz8gJ04vQScsXG4gICAgICAgICAgYXZnX2xlbjogcGlja0NvbHVtbihyb3csIFsnQXZnLiByZWFkIGxlbihicCknLCAnQXZnLiByZWFkIGxlbicsICdhdmdfbGVuJ10pID8/ICdOL0EnLFxuICAgICAgICAgIGRhdGFfYnA6IHBpY2tDb2x1bW4ocm93LCBbJ0RhdGEgKGJwKScsICdkYXRhX2JwJ10pID8/ICdOL0EnLFxuICAgICAgICAgIGRhdGFfbWI6IHBpY2tDb2x1bW4ocm93LCBbJ0RhdGEgKE1CKScsICdkYXRhX21iJ10pID8/ICdOL0EnXG4gICAgICAgIH07XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgbWV0YWdlbm9tZV9yYXdfc3RhdHMgPSBhd2FpdCBwYXJzZURhdGFTdGF0c0ZpbGUocmF3U3RhdHNGaWxlKTtcbiAgICAgIG1ldGFnZW5vbWVfcmF3X3N0YXRzID0gbWV0YWdlbm9tZV9yYXdfc3RhdHMubWFwKHJvdyA9PiAoe1xuICAgICAgICAuLi5yb3csXG4gICAgICAgIHNhbXBsZV9pZDogU3RyaW5nKHJvdy5zYW1wbGVfaWQgfHwgJycpLnJlcGxhY2UoL14oPzpOR1NfKT9cXGR7NSw4fVstX10vaSwgJycpXG4gICAgICB9KSk7XG4gICAgfVxuICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICBQYXJzZWQgJHttZXRhZ2Vub21lX3Jhd19zdGF0cy5sZW5ndGh9IHJhdyBzdGF0cyByb3dzLmApKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zb2xlLmxvZyhjaGFsay55ZWxsb3coYCAgICBSYXcgc3RhdHMgZmlsZSBub3QgZm91bmQsIHdpbGwgdXNlIGRlZmF1bHQvbW9jayB2YWx1ZXMuYCkpO1xuICB9XG5cbiAgLy8gMi4gRmVhdHVyZSBTdW1tYXJ5XG4gIGxldCBtZXRhZ2Vub21lX2ZlYXR1cmVfc3VtbWFyeTogYW55W10gPSBbXTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICBTY2FubmluZyBmb3IgZmVhdHVyZSBzdW1tYXJ5IGZpbGVzIChDdXRhZGFwdCwgSm9pbmVkLCBEZW5vaXNlZCwgRmlsdGVyZWQsIE9UVXMpLi4uYCkpO1xuXG4gIGNvbnN0IGN1dGFkYXB0RmlsZSA9IGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wMV9DdXRhZGFwdF90cmltbWVkL1RyaW1tZWRfcmVhZHNfc3VtbWFyeS9wZXItc2FtcGxlLWZhc3RxLWNvdW50cy50c3YnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wMV9DdXRhZGFwdF90cmltbWVkL1RyaW1tZWRfcmVhZHNfc3VtbWFyeS9wZXItc2FtcGxlLWZhc3RxLWNvdW50cy50eHQnKTtcbiAgY29uc3Qgam9pbmVkRmlsZSA9IGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wMl9QRV9Kb2luZWRfYW5kX2ZpbHRlcmVkL1BFX2pvaW5lZF9maWx0ZXJlZF9yZWFkc19zdW1tYXJ5L3Blci1zYW1wbGVmYXN0cS1jb3VudHMudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDJfUEVfSm9pbmVkX2FuZF9maWx0ZXJlZC9QRV9qb2luZWRfZmlsdGVyZWRfcmVhZHNfc3VtbWFyeS9wZXItc2FtcGxlLWZhc3RxLWNvdW50cy50c3YnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wMl9QRV9Kb2luZWRfYW5kX2ZpbHRlcmVkL1BFX2pvaW5lZF9maWx0ZXJlZF9yZWFkc19zdW1tYXJ5L3Blci1zYW1wbGVmYXN0cS1jb3VudHMudHh0Jyk7XG4gIGNvbnN0IGRlbm9pc2VkRmlsZSA9IGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wM19EZWJsdXJfZGVub2lzZWRfZmVhdHVyZS9zYW1wbGUtZnJlcXVlbmN5ZGV0YWlsLmNzdicpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzAzX0RlYmx1cl9kZW5vaXNlZF9mZWF0dXJlL3NhbXBsZS1mcmVxdWVuY3ktZGV0YWlsLmNzdicpO1xuICBjb25zdCBmaWx0ZXJlZEZpbGUgPSBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDRfRGVibHVyX2ZpbHRlcl9jb250YW0vc2FtcGxlLWZyZXF1ZW5jeWRldGFpbC5jc3YnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wNF9EZWJsdXJfZmlsdGVyX2NvbnRhbS9zYW1wbGUtZnJlcXVlbmN5LWRldGFpbC5jc3YnKTtcbiAgY29uc3Qgb3R1c0ZpbGUgPSBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L29ic2VydmVkX290dXNfdmVjdG9yL2FscGhhLWRpdmVyc2l0eS50c3YnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wOF9BbHBoYV9kaXZlcnNpdHkvb2JzZXJ2ZWRfb3R1c192ZWN0b3IvYWxwaGFfZGl2ZXJzaXR5LnRzdicpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA4X0FscGhhX2RpdmVyc2l0eS9vYnNlcnZlZF9vdHVzX3ZlY3Rvci9hbHBoYS1kaXZlcnNpdHkudHh0Jyk7XG5cbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIEN1dGFkYXB0IGNvdW50czogJHtjdXRhZGFwdEZpbGUgPyBjdXRhZGFwdEZpbGUgOiAnTm90IGZvdW5kJ31gKSk7XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICBKb2luZWQvRmlsdGVyZWQgY291bnRzOiAke2pvaW5lZEZpbGUgPyBqb2luZWRGaWxlIDogJ05vdCBmb3VuZCd9YCkpO1xuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgRGVub2lzZWQgZnJlcXVlbmN5OiAke2Rlbm9pc2VkRmlsZSA/IGRlbm9pc2VkRmlsZSA6ICdOb3QgZm91bmQnfWApKTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIEZpbHRlcmVkIGZyZXF1ZW5jeTogJHtmaWx0ZXJlZEZpbGUgPyBmaWx0ZXJlZEZpbGUgOiAnTm90IGZvdW5kJ31gKSk7XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICBPYnNlcnZlZCBPVFVzOiAke290dXNGaWxlID8gb3R1c0ZpbGUgOiAnTm90IGZvdW5kJ31gKSk7XG5cbiAgY29uc3QgY3V0YWRhcHRNYXAgPSBhd2FpdCBwYXJzZUtleVZhbHVlRmlsZShjdXRhZGFwdEZpbGUpO1xuICBjb25zdCBqb2luZWRNYXAgPSBhd2FpdCBwYXJzZUtleVZhbHVlRmlsZShqb2luZWRGaWxlKTtcbiAgY29uc3QgZGVub2lzZWRNYXAgPSBhd2FpdCBwYXJzZUtleVZhbHVlRmlsZShkZW5vaXNlZEZpbGUpO1xuICBjb25zdCBmaWx0ZXJlZE1hcCA9IGF3YWl0IHBhcnNlS2V5VmFsdWVGaWxlKGZpbHRlcmVkRmlsZSk7XG4gIGNvbnN0IG90dXNNYXAgPSBhd2FpdCBwYXJzZUtleVZhbHVlRmlsZShvdHVzRmlsZSk7XG5cbiAgY29uc3QgYWxsU2FtcGxlS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBmb3IgKGNvbnN0IG1hcCBvZiBbY3V0YWRhcHRNYXAsIGpvaW5lZE1hcCwgZGVub2lzZWRNYXAsIGZpbHRlcmVkTWFwLCBvdHVzTWFwXSkge1xuICAgIGZvciAoY29uc3Qga2V5IG9mIG1hcC5rZXlzKCkpIHtcbiAgICAgIGFsbFNhbXBsZUtleXMuYWRkKGtleSk7XG4gICAgfVxuICB9XG5cbiAgY29uc3Qgb3JpZ2luYWxTYW1wbGVJZHMgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuICBhd2FpdCBleHRyYWN0T3JpZ2luYWxTYW1wbGVJZHMoW2N1dGFkYXB0RmlsZSwgam9pbmVkRmlsZSwgZGVub2lzZWRGaWxlLCBmaWx0ZXJlZEZpbGUsIG90dXNGaWxlXSwgb3JpZ2luYWxTYW1wbGVJZHMpO1xuXG4gIGlmIChhbGxTYW1wbGVLZXlzLnNpemUgPiAwKSB7XG4gICAgbWV0YWdlbm9tZV9mZWF0dXJlX3N1bW1hcnkgPSBBcnJheS5mcm9tKGFsbFNhbXBsZUtleXMpLm1hcChub3JtS2V5ID0+IHtcbiAgICAgIGNvbnN0IHNhbXBsZV9pZCA9IG9yaWdpbmFsU2FtcGxlSWRzLmdldChub3JtS2V5KSB8fCBub3JtS2V5O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2FtcGxlX2lkLFxuICAgICAgICBwZV9zZXE6IGN1dGFkYXB0TWFwLmdldChub3JtS2V5KSA/PyAnTi9BJyxcbiAgICAgICAgam9pbmVkX2ZpbHRlcmVkOiBqb2luZWRNYXAuZ2V0KG5vcm1LZXkpID8/ICdOL0EnLFxuICAgICAgICBkZW5vaXNlZDogZGVub2lzZWRNYXAuZ2V0KG5vcm1LZXkpID8/ICdOL0EnLFxuICAgICAgICBmaWx0ZXJlZF9zZXE6IGZpbHRlcmVkTWFwLmdldChub3JtS2V5KSA/PyAnTi9BJyxcbiAgICAgICAgZmlsdGVyZWRfZmVhdHVyZXM6IG90dXNNYXAuZ2V0KG5vcm1LZXkpID8/ICdOL0EnXG4gICAgICB9O1xuICAgIH0pO1xuICAgIG1ldGFnZW5vbWVfZmVhdHVyZV9zdW1tYXJ5LnNvcnQoKGEsIGIpID0+IGEuc2FtcGxlX2lkLmxvY2FsZUNvbXBhcmUoYi5zYW1wbGVfaWQsIHVuZGVmaW5lZCwgeyBudW1lcmljOiB0cnVlLCBzZW5zaXRpdml0eTogJ2Jhc2UnIH0pKTtcbiAgICBjb25zb2xlLmxvZyhjaGFsay5ncmVlbihgICAgIFN1Y2Nlc3NmdWxseSBjb21waWxlZCBmZWF0dXJlIHN1bW1hcnkgZm9yICR7bWV0YWdlbm9tZV9mZWF0dXJlX3N1bW1hcnkubGVuZ3RofSBzYW1wbGVzLmApKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zb2xlLmxvZyhjaGFsay55ZWxsb3coYCAgICBObyBmZWF0dXJlIHN1bW1hcnkgZmlsZXMgcGFyc2VkLCB3aWxsIHVzZSBkZWZhdWx0L21vY2sgdmFsdWVzLmApKTtcbiAgfVxuXG4gIC8vIDMuIFRheG9ub215IFBoeWx1bVxuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgIFNjYW5uaW5nIGZvciB0YXhvbm9teSBmaWxlcy4uLmApKTtcbiAgY29uc3QgdGF4b25vbXlGaWxlID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA1X1RheG9ub215X2JhcnBsb3QvbGV2ZWwtMl90YXhhLmNzdicpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJzA1X1RheG9ub215X2JhcnBsb3QvbGV2ZWwtMl90YXhhLmNzdicpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA1X1RheG9ub215X2JhcnBsb3QvbGV2ZWwtMi5jc3YnKTtcbiAgbGV0IG1ldGFnZW5vbWVfdGF4b25vbXlfZGlzdHJpYnV0aW9uID0gdGF4b25vbXlGaWxlID8gYXdhaXQgZ2V0VGFibGVEYXRhRnJvbUNzdih0YXhvbm9teUZpbGUpIDogbnVsbDtcbiAgaWYgKHRheG9ub215RmlsZSkge1xuICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGAgICAgRm91bmQgcGh5bHVtIHRheG9ub215IGZpbGUgYXQ6ICR7dGF4b25vbXlGaWxlfWApKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zb2xlLmxvZyhjaGFsay55ZWxsb3coYCAgICBQaHlsdW0gdGF4b25vbXkgZmlsZSBub3QgZm91bmQsIHdpbGwgdXNlIGRlZmF1bHQvbW9jayB2YWx1ZXMuYCkpO1xuICB9XG5cbiAgY29uc3QgcmVsQWJ1bmRGaWxlID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA1X1RheG9ub215X2JhcnBsb3QvbGV2ZWwtMl9yZWxhdGl2ZV9hYnVuZGFuY2UuY3N2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnMDVfVGF4b25vbXlfYmFycGxvdC9sZXZlbC0yX3JlbGF0aXZlX2FidW5kYW5jZS5jc3YnKTtcbiAgbGV0IG1ldGFnZW5vbWVfcmVsYXRpdmVfYWJ1bmRhbmNlID0gcmVsQWJ1bmRGaWxlID8gYXdhaXQgZ2V0VGFibGVEYXRhRnJvbUNzdihyZWxBYnVuZEZpbGUpIDogbnVsbDtcbiAgaWYgKHJlbEFidW5kRmlsZSkge1xuICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGAgICAgRm91bmQgcmVsYXRpdmUgYWJ1bmRhbmNlIGZpbGUgYXQ6ICR7cmVsQWJ1bmRGaWxlfWApKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgUmVsYXRpdmUgYWJ1bmRhbmNlIGZpbGUgbm90IGZvdW5kLmApKTtcbiAgfVxuXG4gIC8vIDQuIEFscGhhIERpdmVyc2l0eVxuICBsZXQgbWV0YWdlbm9tZV9hbHBoYV9kaXZlcnNpdHk6IGFueVtdID0gW107XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgU2Nhbm5pbmcgZm9yIGFscGhhIGRpdmVyc2l0eSB2ZWN0b3JzIChDaGFvMSwgU2hhbm5vbiwgT2JzZXJ2ZWQsIEFDRSwgU2ltcHNvbikuLi5gKSk7XG5cbiAgY29uc3QgY2hhb0ZpbGUgPSBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L2NoYW8xL2FscGhhZGl2ZXJzaXR5LnRzdicpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA4X0FscGhhX2RpdmVyc2l0eS9jaGFvMS9hbHBoYS1kaXZlcnNpdHkudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L2NoYW8xL2FscGhhZGl2ZXJzaXR5LnR4dCcpO1xuICBjb25zdCBzaGFubm9uRmlsZSA9IGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wOF9BbHBoYV9kaXZlcnNpdHkvc2hhbm5vbl92ZWN0b3IvYWxwaGFkaXZlcnNpdHkudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L3NoYW5ub25fdmVjdG9yL2FscGhhLWRpdmVyc2l0eS50c3YnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wOF9BbHBoYV9kaXZlcnNpdHkvc2hhbm5vbl92ZWN0b3IvYWxwaGFkaXZlcnNpdHkudHh0Jyk7XG4gIGNvbnN0IG9ic2VydmVkRmlsZSA9IGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wOF9BbHBoYV9kaXZlcnNpdHkvb2JzZXJ2ZWRfb3R1c192ZWN0b3IvYWxwaGEtZGl2ZXJzaXR5LnRzdicpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA4X0FscGhhX2RpdmVyc2l0eS9vYnNlcnZlZF9vdHVzX3ZlY3Rvci9hbHBoYWRpdmVyc2l0eS50c3YnKSB8fFxuICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wOF9BbHBoYV9kaXZlcnNpdHkvb2JzZXJ2ZWRfb3R1c192ZWN0b3IvYWxwaGEtZGl2ZXJzaXR5LnR4dCcpO1xuICBjb25zdCBhY2VGaWxlID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA4X0FscGhhX2RpdmVyc2l0eS9BQ0UvYWxwaGEtZGl2ZXJzaXR5LnRzdicpIHx8XG4gICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA4X0FscGhhX2RpdmVyc2l0eS9BQ0UvYWxwaGFkaXZlcnNpdHkudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L0FDRS9hbHBoYS1kaXZlcnNpdHkudHh0Jyk7XG4gIGNvbnN0IHNpbXBzb25GaWxlID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA4X0FscGhhX2RpdmVyc2l0eS9zaW1wc29uX2UvYWxwaGFkaXZlcnNpdHkudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L3NpbXBzb25fZS9hbHBoYS1kaXZlcnNpdHkudHN2JykgfHxcbiAgICBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L3NpbXBzb25fZS9hbHBoYWRpdmVyc2l0eS50eHQnKTtcblxuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgQ2hhbzE6ICR7Y2hhb0ZpbGUgPyBjaGFvRmlsZSA6ICdOb3QgZm91bmQnfWApKTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIFNoYW5ub246ICR7c2hhbm5vbkZpbGUgPyBzaGFubm9uRmlsZSA6ICdOb3QgZm91bmQnfWApKTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIE9ic2VydmVkIEZlYXR1cmVzOiAke29ic2VydmVkRmlsZSA/IG9ic2VydmVkRmlsZSA6ICdOb3QgZm91bmQnfWApKTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIEFDRTogJHthY2VGaWxlID8gYWNlRmlsZSA6ICdOb3QgZm91bmQnfWApKTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIFNpbXBzb24gZTogJHtzaW1wc29uRmlsZSA/IHNpbXBzb25GaWxlIDogJ05vdCBmb3VuZCd9YCkpO1xuXG4gIGNvbnN0IGNoYW9NYXAgPSBhd2FpdCBwYXJzZUtleVZhbHVlRmlsZShjaGFvRmlsZSk7XG4gIGNvbnN0IHNoYW5ub25NYXAgPSBhd2FpdCBwYXJzZUtleVZhbHVlRmlsZShzaGFubm9uRmlsZSk7XG4gIGNvbnN0IG9ic2VydmVkTWFwID0gYXdhaXQgcGFyc2VLZXlWYWx1ZUZpbGUob2JzZXJ2ZWRGaWxlKTtcbiAgY29uc3QgYWNlTWFwID0gYXdhaXQgcGFyc2VLZXlWYWx1ZUZpbGUoYWNlRmlsZSk7XG4gIGNvbnN0IHNpbXBzb25NYXAgPSBhd2FpdCBwYXJzZUtleVZhbHVlRmlsZShzaW1wc29uRmlsZSk7XG5cbiAgY29uc3QgYWxsQWxwaGFLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGZvciAoY29uc3QgbWFwIG9mIFtjaGFvTWFwLCBzaGFubm9uTWFwLCBvYnNlcnZlZE1hcCwgYWNlTWFwLCBzaW1wc29uTWFwXSkge1xuICAgIGZvciAoY29uc3Qga2V5IG9mIG1hcC5rZXlzKCkpIHtcbiAgICAgIGFsbEFscGhhS2V5cy5hZGQoa2V5KTtcbiAgICB9XG4gIH1cblxuICBjb25zdCBvcmlnaW5hbEFscGhhU2FtcGxlSWRzID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbiAgYXdhaXQgZXh0cmFjdE9yaWdpbmFsU2FtcGxlSWRzKFtjaGFvRmlsZSwgc2hhbm5vbkZpbGUsIG9ic2VydmVkRmlsZSwgYWNlRmlsZSwgc2ltcHNvbkZpbGVdLCBvcmlnaW5hbEFscGhhU2FtcGxlSWRzKTtcblxuICBpZiAoYWxsQWxwaGFLZXlzLnNpemUgPiAwKSB7XG4gICAgbWV0YWdlbm9tZV9hbHBoYV9kaXZlcnNpdHkgPSBBcnJheS5mcm9tKGFsbEFscGhhS2V5cykubWFwKG5vcm1LZXkgPT4ge1xuICAgICAgY29uc3Qgc2FtcGxlX2lkID0gb3JpZ2luYWxBbHBoYVNhbXBsZUlkcy5nZXQobm9ybUtleSkgfHwgbm9ybUtleTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNhbXBsZV9pZCxcbiAgICAgICAgY2hhbzE6IGNoYW9NYXAuZ2V0KG5vcm1LZXkpID8/ICdOL0EnLFxuICAgICAgICBzaGFubm9uOiBzaGFubm9uTWFwLmdldChub3JtS2V5KSA/PyAnTi9BJyxcbiAgICAgICAgb2JzZXJ2ZWRfZmVhdHVyZXM6IG9ic2VydmVkTWFwLmdldChub3JtS2V5KSA/PyAnTi9BJyxcbiAgICAgICAgYWNlOiBhY2VNYXAuZ2V0KG5vcm1LZXkpID8/ICdOL0EnLFxuICAgICAgICBzaW1wc29uX2U6IHNpbXBzb25NYXAuZ2V0KG5vcm1LZXkpID8/ICdOL0EnXG4gICAgICB9O1xuICAgIH0pO1xuICAgIG1ldGFnZW5vbWVfYWxwaGFfZGl2ZXJzaXR5LnNvcnQoKGEsIGIpID0+IGEuc2FtcGxlX2lkLmxvY2FsZUNvbXBhcmUoYi5zYW1wbGVfaWQsIHVuZGVmaW5lZCwgeyBudW1lcmljOiB0cnVlLCBzZW5zaXRpdml0eTogJ2Jhc2UnIH0pKTtcbiAgICBjb25zb2xlLmxvZyhjaGFsay5ncmVlbihgICAgIFN1Y2Nlc3NmdWxseSBjb21waWxlZCBhbHBoYSBkaXZlcnNpdHkgZm9yICR7bWV0YWdlbm9tZV9hbHBoYV9kaXZlcnNpdHkubGVuZ3RofSBzYW1wbGVzIGZyb20gdmVjdG9yIGZpbGVzLmApKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgQWxwaGEgdmVjdG9yIGZpbGVzIG5vdCBmb3VuZCwgc2Nhbm5pbmcgZm9yIGFscGhhX2RpdmVyc2l0eS5jc3YuLi5gKSk7XG4gICAgY29uc3QgYWxwaGFTdGF0c0ZpbGUgPSBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMvMDhfQWxwaGFfZGl2ZXJzaXR5L2FscGhhX2RpdmVyc2l0eS5jc3YnKSB8fFxuICAgICAgYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJzA4X0FscGhhX2RpdmVyc2l0eS9hbHBoYV9kaXZlcnNpdHkuY3N2Jyk7XG4gICAgaWYgKGFscGhhU3RhdHNGaWxlKSB7XG4gICAgICBjb25zb2xlLmxvZyhjaGFsay5ncmVlbihgICAgICAgRm91bmQgYWxwaGFfZGl2ZXJzaXR5LmNzdiBhdDogJHthbHBoYVN0YXRzRmlsZX1gKSk7XG4gICAgICBjb25zdCBhbHBoYVJvd3MgPSBhd2FpdCByZWFkRXhjZWxSb3dzKGFscGhhU3RhdHNGaWxlKTtcbiAgICAgIG1ldGFnZW5vbWVfYWxwaGFfZGl2ZXJzaXR5ID0gYWxwaGFSb3dzLm1hcChyb3cgPT4gKHtcbiAgICAgICAgc2FtcGxlX2lkOiBwaWNrQ29sdW1uKHJvdywgWydTYW1wbGUgSUQnLCAnU2FtcGxlSUQnLCAnc2FtcGxlJ10pID8/ICdVbmtub3duJyxcbiAgICAgICAgY2hhbzE6IHBpY2tDb2x1bW4ocm93LCBbJ2NoYW8xJ10pID8/ICdOL0EnLFxuICAgICAgICBzaGFubm9uOiBwaWNrQ29sdW1uKHJvdywgWydzaGFubm9uX2VudHJvcHknLCAnc2hhbm5vbiddKSA/PyAnTi9BJyxcbiAgICAgICAgb2JzZXJ2ZWRfZmVhdHVyZXM6IHBpY2tDb2x1bW4ocm93LCBbJ29ic2VydmVkX2ZlYXR1cmVzJywgJ29ic2VydmVkX2ZlYXR1cmVzIG9ic2VydmVkX2ZlYXR1cmVzJywgJ29ic2VydmVkJ10pID8/ICdOL0EnLFxuICAgICAgICBhY2U6IHBpY2tDb2x1bW4ocm93LCBbJ2FjZScsICdBQ0UnXSkgPz8gJ04vQScsXG4gICAgICAgIHNpbXBzb25fZTogcGlja0NvbHVtbihyb3csIFsnc2ltcHNvbl9lJywgJ3NpbXBzb24nXSkgPz8gJ04vQSdcbiAgICAgIH0pKTtcbiAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICAgIFBhcnNlZCAke21ldGFnZW5vbWVfYWxwaGFfZGl2ZXJzaXR5Lmxlbmd0aH0gc2FtcGxlcyBmcm9tIENTVi5gKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnNvbGUubG9nKGNoYWxrLnllbGxvdyhgICAgICAgQWxwaGEgZGl2ZXJzaXR5IENTViBmaWxlIG5vdCBmb3VuZCwgd2lsbCB1c2UgZGVmYXVsdC9tb2NrIHZhbHVlcy5gKSk7XG4gICAgfVxuICB9XG5cbiAgLy8gNS4gQmV0YSBEaXZlcnNpdHkgTWF0cml4XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgU2Nhbm5pbmcgZm9yIGJldGEgZGl2ZXJzaXR5IGRpc3RhbmNlIG1hdHJpeC4uLmApKTtcbiAgbGV0IGJldGFNYXRyaXhGaWxlID0gbnVsbDtcbiAgY29uc3QgZGlyc1RvU2VhcmNoID0gW3BhdGguam9pbihpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzJyksIGlucHV0RGlyXTtcbiAgZm9yIChjb25zdCBkZWxpdmVyYWJsZXNEaXIgb2YgZGlyc1RvU2VhcmNoKSB7XG4gICAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGVsaXZlcmFibGVzRGlyKSkge1xuICAgICAgY29uc3QgZGlycyA9IGF3YWl0IGZzLnJlYWRkaXIoZGVsaXZlcmFibGVzRGlyKTtcbiAgICAgIGNvbnN0IGJldGFEaXIgPSBkaXJzLmZpbmQoZCA9PiAvQmV0YV9kaXZlcnNpdHkvaS50ZXN0KGQpKTtcbiAgICAgIGlmIChiZXRhRGlyKSB7XG4gICAgICAgIGJldGFNYXRyaXhGaWxlID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgYERhdGFfZGVsaXZlcmFibGVzLyR7YmV0YURpcn0vYnJheV9jdXJ0aXNfZGlzdGFuY2VfbWF0cml4L2Rpc3RhbmNlLW1hdHJpeC50c3ZgKSB8fFxuICAgICAgICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsIGBEYXRhX2RlbGl2ZXJhYmxlcy8ke2JldGFEaXJ9L2JyYXlfY3VydGlzX2Rpc3RhbmNlX21hdHJpeC9kaXN0YW5jZW1hdHJpeC50c3ZgKSB8fFxuICAgICAgICAgIGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsIGBEYXRhX2RlbGl2ZXJhYmxlcy8ke2JldGFEaXJ9L2JyYXlfY3VydGlzX2Rpc3RhbmNlX21hdHJpeC9kaXN0YW5jZS1tYXRyaXgudHh0YCk7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIGxldCBtZXRhZ2Vub21lX2JldGFfbWF0cml4ID0gYmV0YU1hdHJpeEZpbGUgPyBhd2FpdCBnZXRUYWJsZURhdGFGcm9tQ3N2KGJldGFNYXRyaXhGaWxlKSA6IG51bGw7XG4gIGlmIChiZXRhTWF0cml4RmlsZSkge1xuICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGAgICAgRm91bmQgYmV0YSBtYXRyaXggZmlsZSBhdDogJHtiZXRhTWF0cml4RmlsZX1gKSk7XG4gIH0gZWxzZSB7XG4gICAgY29uc29sZS5sb2coY2hhbGsueWVsbG93KGAgICAgQmV0YSBtYXRyaXggZmlsZSBub3QgZm91bmQuYCkpO1xuICB9XG5cbiAgLy8gNi4gSW1hZ2UgRGlzY292ZXJ5XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgU2Nhbm5pbmcgZm9yIHN0YXRpYyBjaGFydCBhc3NldHMuLi5gKSk7XG4gIGNvbnN0IGZpbmRQbmdJbkRpciA9IGFzeW5jIChkaXJOYW1lOiBzdHJpbmcgfCBSZWdFeHAsIHBhdHRlcm46IFJlZ0V4cCwgZXh0ZW5zaW9uczogc3RyaW5nW10gPSBbJ3BuZycsICdqcGcnLCAnanBlZycsICdzdmcnLCAncGRmJ10pOiBQcm9taXNlPHN0cmluZz4gPT4ge1xuICAgIGxldCByZXNvbHZlZERpck5hbWVzOiBzdHJpbmdbXSA9IFtdO1xuICAgIFxuICAgIGlmICh0eXBlb2YgZGlyTmFtZSA9PT0gJ3N0cmluZycpIHtcbiAgICAgIHJlc29sdmVkRGlyTmFtZXMucHVzaChkaXJOYW1lKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgYmFzZXMgPSBbcGF0aC5qb2luKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMnKSwgaW5wdXREaXJdO1xuICAgICAgZm9yIChjb25zdCBiYXNlIG9mIGJhc2VzKSB7XG4gICAgICAgIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKGJhc2UpKSB7XG4gICAgICAgICAgY29uc3QgaXRlbXMgPSBhd2FpdCBmcy5yZWFkZGlyKGJhc2UpO1xuICAgICAgICAgIGZvciAoY29uc3QgaXRlbSBvZiBpdGVtcykge1xuICAgICAgICAgICAgaWYgKGRpck5hbWUudGVzdChpdGVtKSkge1xuICAgICAgICAgICAgICBjb25zdCBzdGF0ID0gYXdhaXQgZnMuc3RhdChwYXRoLmpvaW4oYmFzZSwgaXRlbSkpO1xuICAgICAgICAgICAgICBpZiAoc3RhdC5pc0RpcmVjdG9yeSgpKSB7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZWREaXJOYW1lcy5wdXNoKGl0ZW0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCByZXNvbHZlZERpciBvZiByZXNvbHZlZERpck5hbWVzKSB7XG4gICAgICBjb25zdCBwYXRoc1RvVHJ5ID0gW1xuICAgICAgICBwYXRoLmpvaW4oaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcycsIHJlc29sdmVkRGlyKSxcbiAgICAgICAgcGF0aC5qb2luKGlucHV0RGlyLCByZXNvbHZlZERpcilcbiAgICAgIF07XG4gICAgICBmb3IgKGNvbnN0IGRpclBhdGggb2YgcGF0aHNUb1RyeSkge1xuICAgICAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhkaXJQYXRoKSkge1xuICAgICAgICAgIGNvbnN0IGZpbGVzID0gYXdhaXQgZnMucmVhZGRpcihkaXJQYXRoKTtcbiAgICAgICAgICAvLyBQcmlvcml0aXplIGV4dGVuc2lvbnMgc2VxdWVudGlhbGx5XG4gICAgICAgICAgZm9yIChjb25zdCBleHQgb2YgZXh0ZW5zaW9ucykge1xuICAgICAgICAgICAgY29uc3QgZXh0UmVnZXggPSBuZXcgUmVnRXhwKGBcXFxcLiR7ZXh0fSRgLCAnaScpO1xuICAgICAgICAgICAgY29uc3QgbWF0Y2hlZCA9IGZpbGVzLmZpbmQoZiA9PiBwYXR0ZXJuLnRlc3QoZi50b0xvd2VyQ2FzZSgpKSAmJiBleHRSZWdleC50ZXN0KGYpKTtcbiAgICAgICAgICAgIGlmIChtYXRjaGVkKSByZXR1cm4gcGF0aC5qb2luKGRpclBhdGgsIG1hdGNoZWQpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGZvciAoY29uc3QgZmlsZSBvZiBmaWxlcykge1xuICAgICAgICAgICAgY29uc3Qgc3ViUGF0aCA9IHBhdGguam9pbihkaXJQYXRoLCBmaWxlKTtcbiAgICAgICAgICAgIGlmICgoYXdhaXQgZnMuc3RhdChzdWJQYXRoKSkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICAgICAgICBjb25zdCBzdWJGaWxlcyA9IGF3YWl0IGZzLnJlYWRkaXIoc3ViUGF0aCk7XG4gICAgICAgICAgICAgIGZvciAoY29uc3QgZXh0IG9mIGV4dGVuc2lvbnMpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBleHRSZWdleCA9IG5ldyBSZWdFeHAoYFxcXFwuJHtleHR9JGAsICdpJyk7XG4gICAgICAgICAgICAgICAgY29uc3Qgc3ViTWF0Y2hlZCA9IHN1YkZpbGVzLmZpbmQoc2YgPT4gcGF0dGVybi50ZXN0KHNmLnRvTG93ZXJDYXNlKCkpICYmIGV4dFJlZ2V4LnRlc3Qoc2YpKTtcbiAgICAgICAgICAgICAgICBpZiAoc3ViTWF0Y2hlZCkgcmV0dXJuIHBhdGguam9pbihzdWJQYXRoLCBzdWJNYXRjaGVkKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gJyc7XG4gIH07XG5cbiAgbGV0IHBoeWx1bUNoYXJ0ID0gYXdhaXQgZmluZFBuZ0luRGlyKCcwNV9UYXhvbm9teV9iYXJwbG90JywgL3BoeWx1bXx0YXhhfHRheG9ub215fGJhci9pKTtcblxuICAvLyBGb3IgaGVhdG1hcCwgc2VhcmNoIGZvciBzdWJkaXJlY3RvcmllcyBjb250YWluaW5nICczMDAwJyBmaXJzdFxuICBsZXQgaGVhdG1hcFBsb3QgPSAnJztcbiAgY29uc3QgaGVhdG1hcERpclBhdHRlcm4gPSAvMzAwMC87XG4gIGNvbnN0IGhlYXRtYXBQYXRoc1RvVHJ5ID0gW1xuICAgIHBhdGguam9pbihpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzJywgJzA2X0ZlYXR1cmVfaGVhdG1hcCcpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJzA2X0ZlYXR1cmVfaGVhdG1hcCcpXG4gIF07XG4gIGZvciAoY29uc3QgZGlyUGF0aCBvZiBoZWF0bWFwUGF0aHNUb1RyeSkge1xuICAgIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKGRpclBhdGgpKSB7XG4gICAgICBjb25zdCBmaWxlcyA9IGF3YWl0IGZzLnJlYWRkaXIoZGlyUGF0aCk7XG4gICAgICBjb25zdCBzb3J0ZWRGaWxlcyA9IFsuLi5maWxlc10uc29ydCgoYSwgYikgPT4ge1xuICAgICAgICBjb25zdCBhSGFzMzAwMCA9IGhlYXRtYXBEaXJQYXR0ZXJuLnRlc3QoYSk7XG4gICAgICAgIGNvbnN0IGJIYXMzMDAwID0gaGVhdG1hcERpclBhdHRlcm4udGVzdChiKTtcbiAgICAgICAgaWYgKGFIYXMzMDAwICYmICFiSGFzMzAwMCkgcmV0dXJuIC0xO1xuICAgICAgICBpZiAoIWFIYXMzMDAwICYmIGJIYXMzMDAwKSByZXR1cm4gMTtcbiAgICAgICAgcmV0dXJuIGEubG9jYWxlQ29tcGFyZShiKTtcbiAgICAgIH0pO1xuICAgICAgZm9yIChjb25zdCBmaWxlIG9mIHNvcnRlZEZpbGVzKSB7XG4gICAgICAgIGNvbnN0IHN1YlBhdGggPSBwYXRoLmpvaW4oZGlyUGF0aCwgZmlsZSk7XG4gICAgICAgIGlmICgoYXdhaXQgZnMuc3RhdChzdWJQYXRoKSkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICAgIGNvbnN0IHN1YkZpbGVzID0gYXdhaXQgZnMucmVhZGRpcihzdWJQYXRoKTtcbiAgICAgICAgICBjb25zdCBzdWJNYXRjaGVkID0gc3ViRmlsZXMuZmluZChzZiA9PiAvaGVhdG1hcHxvdHUvaS50ZXN0KHNmLnRvTG93ZXJDYXNlKCkpICYmIC9cXC4ocG5nfGpwZ3xqcGVnfHN2ZykkL2kudGVzdChzZikpO1xuICAgICAgICAgIGlmIChzdWJNYXRjaGVkKSB7XG4gICAgICAgICAgICBoZWF0bWFwUGxvdCA9IHBhdGguam9pbihzdWJQYXRoLCBzdWJNYXRjaGVkKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmICgvXFwuKHBuZ3xqcGd8anBlZ3xzdmcpJC9pLnRlc3QoZmlsZSkgJiYgL2hlYXRtYXB8b3R1L2kudGVzdChmaWxlLnRvTG93ZXJDYXNlKCkpKSB7XG4gICAgICAgICAgaGVhdG1hcFBsb3QgPSBzdWJQYXRoO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoaGVhdG1hcFBsb3QpIGJyZWFrO1xuICAgIH1cbiAgfVxuICBpZiAoIWhlYXRtYXBQbG90KSB7XG4gICAgaGVhdG1hcFBsb3QgPSBhd2FpdCBmaW5kUG5nSW5EaXIoJzA2X0ZlYXR1cmVfaGVhdG1hcCcsIC9oZWF0bWFwfG90dS9pKTtcbiAgfVxuXG4gIGxldCBhbHBoYVBsb3QgPSBhd2FpdCBmaW5kUG5nSW5EaXIoL0FscGhhX2RpdmVyc2l0eS9pLCAvYWxwaGF8ZGl2ZXJzaXR5L2ksIFsncG5nJywgJ2pwZycsICdqcGVnJywgJ3N2ZycsICdwZGYnXSk7XG4gIGxldCByYXJlZmFjdGlvblBsb3QgPSBhd2FpdCBmaW5kUG5nSW5EaXIoL1JhcmVmYWN0aW9uX2N1cnZlL2ksIC9yYXJlZmFjdGlvbnxjdXJ2ZS9pKTtcbiAgbGV0IHBjb2FQbG90ID0gYXdhaXQgZmluZFBuZ0luRGlyKC9CZXRhX2RpdmVyc2l0eS9pLCAvcGNvYXxicmF5fGVtcGVyb3J8YmV0YV9kaXZlcnNpdHkvaSk7XG4gIGxldCBrcm9uYVBsb3QgPSBhd2FpdCBmaW5kUG5nSW5EaXIoL0tyb25hX2dyYXBoL2ksIC9rcm9uYXxwaWUvaSk7XG5cbiAgY29uc3QgY3V0YWRhcHRGb3J3YXJkSW1nID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzAxX0N1dGFkYXB0X3RyaW1tZWQvVHJpbW1lZF9yZWFkc19zdW1tYXJ5L2RlbXVsdGlwbGV4LXN1bW1hcnktZm9yd2FyZC5wbmcnKTtcbiAgY29uc3QgY3V0YWRhcHRSZXZlcnNlSW1nID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzAxX0N1dGFkYXB0X3RyaW1tZWQvVHJpbW1lZF9yZWFkc19zdW1tYXJ5L2RlbXVsdGlwbGV4LXN1bW1hcnktcmV2ZXJzZS5wbmcnKTtcblxuICBjb25zdCBqb2luZWRGb3J3YXJkSW1nID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzAyX1BFX0pvaW5lZF9hbmRfZmlsdGVyZWQvUEVfam9pbmVkX2ZpbHRlcmVkX3JlYWRzX3N1bW1hcnkvZGVtdWx0aXBsZXgtc3VtbWFyeS1mb3J3YXJkLnBuZycpO1xuXG4gIGNvbnN0IGRlbm9pc2VkRmVhdHVyZUltZyA9IGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wM19EZWJsdXJfZGVub2lzZWRfZmVhdHVyZS9mZWF0dXJlLWZyZXF1ZW5jaWVzLnBuZycpO1xuICBjb25zdCBkZW5vaXNlZFNhbXBsZUltZyA9IGF3YWl0IGZpbmREZWxpdmVyYWJsZUZpbGUoaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wM19EZWJsdXJfZGVub2lzZWRfZmVhdHVyZS9zYW1wbGUtZnJlcXVlbmNpZXMucG5nJyk7XG5cbiAgY29uc3QgZmlsdGVyZWRGZWF0dXJlSW1nID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA0X0RlYmx1cl9maWx0ZXJfY29udGFtL2ZlYXR1cmUtZnJlcXVlbmNpZXMucG5nJyk7XG4gIGNvbnN0IGZpbHRlcmVkU2FtcGxlSW1nID0gYXdhaXQgZmluZERlbGl2ZXJhYmxlRmlsZShpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzLzA0X0RlYmx1cl9maWx0ZXJfY29udGFtL3NhbXBsZS1mcmVxdWVuY2llcy5wbmcnKTtcblxuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgUGh5bHVtIGNoYXJ0OiAke3BoeWx1bUNoYXJ0ID8gcGh5bHVtQ2hhcnQgOiAnTm90IGZvdW5kICh3aWxsIGJ5cGFzcyBiYXNlNjQpJ31gKSk7XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICBIZWF0bWFwIHBsb3Q6ICR7aGVhdG1hcFBsb3QgPyBoZWF0bWFwUGxvdCA6ICdOb3QgZm91bmQgKHdpbGwgYnlwYXNzIGJhc2U2NCknfWApKTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIEFscGhhIHBsb3Q6ICR7YWxwaGFQbG90ID8gYWxwaGFQbG90IDogJ05vdCBmb3VuZCAod2lsbCBieXBhc3MgYmFzZTY0KSd9YCkpO1xuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgUmFyZWZhY3Rpb24gcGxvdDogJHtyYXJlZmFjdGlvblBsb3QgPyByYXJlZmFjdGlvblBsb3QgOiAnTm90IGZvdW5kICh3aWxsIGJ5cGFzcyBiYXNlNjQpJ31gKSk7XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICBQQ29BIHBsb3Q6ICR7cGNvYVBsb3QgPyBwY29hUGxvdCA6ICdOb3QgZm91bmQgKHdpbGwgYnlwYXNzIGJhc2U2NCknfWApKTtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICAgIEtyb25hIHBsb3Q6ICR7a3JvbmFQbG90ID8ga3JvbmFQbG90IDogJ05vdCBmb3VuZCAod2lsbCBieXBhc3MgYmFzZTY0KSd9YCkpO1xuXG5cblxuICAvLyBCZXRhIERpdmVyc2l0eSBtYXRyaXggaXMgbm93IGFsbG93ZWQgdG8gYmUgbnVsbCBpZiBub3QgZm91bmQuXG5cbiAgcGh5bHVtQ2hhcnQgPSBwaHlsdW1DaGFydCB8fCAnJztcbiAgaGVhdG1hcFBsb3QgPSBoZWF0bWFwUGxvdCB8fCAnJztcbiAgYWxwaGFQbG90ID0gYWxwaGFQbG90IHx8ICcnO1xuICByYXJlZmFjdGlvblBsb3QgPSByYXJlZmFjdGlvblBsb3QgfHwgJyc7XG4gIHBjb2FQbG90ID0gcGNvYVBsb3QgfHwgJyc7XG4gIGtyb25hUGxvdCA9IGtyb25hUGxvdCB8fCAnJztcblxuICAvLyA3LiBJbnRlcmFjdGl2ZSBIVE1MIERpc2NvdmVyeVxuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgIFNjYW5uaW5nIGZvciBpbnRlcmFjdGl2ZSBIVE1MIGFzc2V0cy4uLmApKTtcbiAgY29uc3QgZmluZEh0bWxSZWxhdGl2ZSA9IGFzeW5jIChyZWxhdGl2ZVBhdGg6IHN0cmluZyB8IFJlZ0V4cCk6IFByb21pc2U8c3RyaW5nPiA9PiB7XG4gICAgaWYgKHR5cGVvZiByZWxhdGl2ZVBhdGggPT09ICdzdHJpbmcnKSB7XG4gICAgICBjb25zdCByZXNvbHZlZFBhdGggPSBhd2FpdCBmaW5kRGVsaXZlcmFibGVGaWxlKGlucHV0RGlyLCByZWxhdGl2ZVBhdGgpO1xuICAgICAgaWYgKHJlc29sdmVkUGF0aCAmJiBhd2FpdCBmcy5wYXRoRXhpc3RzKHJlc29sdmVkUGF0aCkpIHtcbiAgICAgICAgY29uc3QgcmVsID0gcGF0aC5yZWxhdGl2ZShpbnB1dERpciwgcmVzb2x2ZWRQYXRoKTtcbiAgICAgICAgcmV0dXJuIHJlbC5yZXBsYWNlKC9cXFxcL2csICcvJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEl0J3MgYSByZWdleFxuICAgICAgY29uc3QgZGlyc1RvU2VhcmNoID0gW3BhdGguam9pbihpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzJyksIGlucHV0RGlyXTtcbiAgICAgIGZvciAoY29uc3QgZGVsaXZlcmFibGVzRGlyIG9mIGRpcnNUb1NlYXJjaCkge1xuICAgICAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhkZWxpdmVyYWJsZXNEaXIpKSB7XG4gICAgICAgICAgY29uc3QgZGlycyA9IGF3YWl0IGZzLnJlYWRkaXIoZGVsaXZlcmFibGVzRGlyKTtcbiAgICAgICAgICBmb3IgKGNvbnN0IGQgb2YgZGlycykge1xuICAgICAgICAgICAgaWYgKHJlbGF0aXZlUGF0aC50ZXN0KGQpKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHNlYXJjaEluZGV4ID0gYXN5bmMgKGRpclBhdGg6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nPiA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgZmlsZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGRpclBhdGgpO1xuICAgICAgICAgICAgICAgIGZvciAoY29uc3QgZmlsZSBvZiBmaWxlcykge1xuICAgICAgICAgICAgICAgICAgY29uc3QgZnVsbFBhdGggPSBwYXRoLmpvaW4oZGlyUGF0aCwgZmlsZSk7XG4gICAgICAgICAgICAgICAgICBpZiAoKGF3YWl0IGZzLnN0YXQoZnVsbFBhdGgpKS5pc0RpcmVjdG9yeSgpKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IHNlYXJjaEluZGV4KGZ1bGxQYXRoKTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlcykgcmV0dXJuIHJlcztcbiAgICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAoZmlsZSA9PT0gJ2luZGV4Lmh0bWwnKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBmdWxsUGF0aDtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmV0dXJuICcnO1xuICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICBjb25zdCBmb3VuZFBhdGggPSBhd2FpdCBzZWFyY2hJbmRleChwYXRoLmpvaW4oZGVsaXZlcmFibGVzRGlyLCBkKSk7XG4gICAgICAgICAgICAgIGlmIChmb3VuZFBhdGgpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcGF0aC5yZWxhdGl2ZShpbnB1dERpciwgZm91bmRQYXRoKS5yZXBsYWNlKC9cXFxcL2csICcvJyk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuICcnO1xuICB9O1xuXG4gIGNvbnN0IGN1dGFkYXB0SHRtbCA9IGF3YWl0IGZpbmRIdG1sUmVsYXRpdmUoJ0RhdGFfZGVsaXZlcmFibGVzLzAxX0N1dGFkYXB0X3RyaW1tZWQvVHJpbW1lZF9yZWFkc19zdW1tYXJ5L2luZGV4Lmh0bWwnKTtcbiAgY29uc3Qgam9pbmVkSHRtbCA9IGF3YWl0IGZpbmRIdG1sUmVsYXRpdmUoJ0RhdGFfZGVsaXZlcmFibGVzLzAyX1BFX0pvaW5lZF9hbmRfZmlsdGVyZWQvUEVfam9pbmVkX2ZpbHRlcmVkX3JlYWRzX3N1bW1hcnkvaW5kZXguaHRtbCcpO1xuICBjb25zdCBkZW5vaXNlZEh0bWwgPSBhd2FpdCBmaW5kSHRtbFJlbGF0aXZlKCdEYXRhX2RlbGl2ZXJhYmxlcy8wM19EZWJsdXJfZGVub2lzZWRfZmVhdHVyZS9pbmRleC5odG1sJyk7XG4gIGNvbnN0IGZpbHRlcmVkSHRtbCA9IGF3YWl0IGZpbmRIdG1sUmVsYXRpdmUoJ0RhdGFfZGVsaXZlcmFibGVzLzA0X0RlYmx1cl9maWx0ZXJfY29udGFtL2luZGV4Lmh0bWwnKTtcblxuICBjb25zdCBwaHlsdW1IdG1sID0gYXdhaXQgZmluZEh0bWxSZWxhdGl2ZSgnRGF0YV9kZWxpdmVyYWJsZXMvMDVfVGF4b25vbXlfYmFycGxvdC9pbmRleC5odG1sJyk7XG4gIGNvbnN0IHJhcmVmYWN0aW9uSHRtbCA9IGF3YWl0IGZpbmRIdG1sUmVsYXRpdmUoJ0RhdGFfZGVsaXZlcmFibGVzLzA5X1JhcmVmYWN0aW9uX2N1cnZlL2luZGV4Lmh0bWwnKTtcbiAgbGV0IHBjb2FIdG1sID0gYXdhaXQgZmluZEh0bWxSZWxhdGl2ZSgvQmV0YV9kaXZlcnNpdHkvaSk7XG4gIGNvbnN0IGtyb25hSHRtbCA9IGF3YWl0IGZpbmRIdG1sUmVsYXRpdmUoL0tyb25hX2dyYXBoL2kpO1xuXG4gIGxldCBoZWF0bWFwSHRtbCA9IGF3YWl0IGZpbmRIdG1sUmVsYXRpdmUoJ0RhdGFfZGVsaXZlcmFibGVzLzA2X0ZlYXR1cmVfaGVhdG1hcC8zMDAwL2luZGV4Lmh0bWwnKSB8fFxuICAgICAgICAgICAgICAgICAgICBhd2FpdCBmaW5kSHRtbFJlbGF0aXZlKCcwNl9GZWF0dXJlX2hlYXRtYXAvMzAwMC9pbmRleC5odG1sJykgfHxcbiAgICAgICAgICAgICAgICAgICAgYXdhaXQgZmluZEh0bWxSZWxhdGl2ZSgnRGF0YV9kZWxpdmVyYWJsZXMvMDZfRmVhdHVyZV9oZWF0bWFwL2hlYXRtYXAvaW5kZXguaHRtbCcpO1xuICBpZiAoIWhlYXRtYXBIdG1sKSB7XG4gICAgY29uc3QgaG1EaXIgPSBwYXRoLmpvaW4oaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcy8wNl9GZWF0dXJlX2hlYXRtYXAnKTtcbiAgICBjb25zdCBobURpckZhbGxiYWNrID0gcGF0aC5qb2luKGlucHV0RGlyLCAnMDZfRmVhdHVyZV9oZWF0bWFwJyk7XG4gICAgZm9yIChjb25zdCBkaXJUb1RyeSBvZiBbaG1EaXIsIGhtRGlyRmFsbGJhY2tdKSB7XG4gICAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhkaXJUb1RyeSkpIHtcbiAgICAgICAgY29uc3Qgc3ViZGlycyA9IGF3YWl0IGZzLnJlYWRkaXIoZGlyVG9UcnkpO1xuICAgICAgICBjb25zdCBzb3J0ZWRTdWJkaXJzID0gc3ViZGlycy5zb3J0KChhLCBiKSA9PiB7XG4gICAgICAgICAgY29uc3QgYTMwMDAgPSBhLmluY2x1ZGVzKCczMDAwJykgPyAtMSA6IDE7XG4gICAgICAgICAgY29uc3QgYjMwMDAgPSBiLmluY2x1ZGVzKCczMDAwJykgPyAtMSA6IDE7XG4gICAgICAgICAgcmV0dXJuIGEzMDAwIC0gYjMwMDA7XG4gICAgICAgIH0pO1xuICAgICAgICBmb3IgKGNvbnN0IHNkIG9mIHNvcnRlZFN1YmRpcnMpIHtcbiAgICAgICAgICBjb25zdCBzdWJQYXRoID0gcGF0aC5qb2luKGRpclRvVHJ5LCBzZCk7XG4gICAgICAgICAgaWYgKChhd2FpdCBmcy5zdGF0KHN1YlBhdGgpKS5pc0RpcmVjdG9yeSgpICYmIGF3YWl0IGZzLnBhdGhFeGlzdHMocGF0aC5qb2luKHN1YlBhdGgsICdpbmRleC5odG1sJykpKSB7XG4gICAgICAgICAgICBoZWF0bWFwSHRtbCA9IHBhdGgucmVsYXRpdmUoaW5wdXREaXIsIHBhdGguam9pbihzdWJQYXRoLCAnaW5kZXguaHRtbCcpKS5yZXBsYWNlKC9cXFxcL2csICcvJyk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChoZWF0bWFwSHRtbCkgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgaWYgKHJhcmVmYWN0aW9uSHRtbCkge1xuICAgIGNvbnN0IGFic1BhdGggPSBwYXRoLnJlc29sdmUoaW5wdXREaXIsIHJhcmVmYWN0aW9uSHRtbCk7XG4gICAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMoYWJzUGF0aCkpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGxldCBjb250ZW50ID0gYXdhaXQgZnMucmVhZEZpbGUoYWJzUGF0aCwgJ3V0Zi04Jyk7XG4gICAgICAgIGlmICghY29udGVudC5pbmNsdWRlcygnaWQ9XCJjdXN0b20tcmFyZWZhY3Rpb24tc3R5bGUtaW5qZWN0ZWRcIicpKSB7XG4gICAgICAgICAgY29uc3Qgc3R5bGVUYWcgPSBgXG48c3R5bGUgaWQ9XCJjdXN0b20tcmFyZWZhY3Rpb24tc3R5bGUtaW5qZWN0ZWRcIj5cbiAgaHRtbCwgYm9keSB7XG4gICAgaGVpZ2h0OiBhdXRvICFpbXBvcnRhbnQ7XG4gICAgb3ZlcmZsb3c6IHZpc2libGUgIWltcG9ydGFudDtcbiAgfVxuICBib2R5IHtcbiAgICB6b29tOiAwLjc1ICFpbXBvcnRhbnQ7XG4gICAgcGFkZGluZzogMTBweCAhaW1wb3J0YW50O1xuICAgIG1hcmdpbjogMCAhaW1wb3J0YW50O1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50ICFpbXBvcnRhbnQ7XG4gIH1cbiAgLmNvbnRhaW5lci1mbHVpZCB7XG4gICAgcGFkZGluZzogMCAhaW1wb3J0YW50O1xuICB9XG4gIC52aXoucm93IHtcbiAgICBkaXNwbGF5OiBmbGV4ICFpbXBvcnRhbnQ7XG4gICAgZmxleC1kaXJlY3Rpb246IHJvdyAhaW1wb3J0YW50O1xuICAgIGZsZXgtd3JhcDogbm93cmFwICFpbXBvcnRhbnQ7XG4gICAgd2lkdGg6IDE0NDBweCAhaW1wb3J0YW50O1xuICAgIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0ICFpbXBvcnRhbnQ7XG4gIH1cbiAgLmNvbC1sZy05IHtcbiAgICB3aWR0aDogMTEyMHB4ICFpbXBvcnRhbnQ7XG4gICAgZmxleDogMCAwIDExMjBweCAhaW1wb3J0YW50O1xuICAgIG1heC13aWR0aDogMTEyMHB4ICFpbXBvcnRhbnQ7XG4gIH1cbiAgLmNvbC1sZy0yIHtcbiAgICB3aWR0aDogMzAwcHggIWltcG9ydGFudDtcbiAgICBmbGV4OiAwIDAgMzAwcHggIWltcG9ydGFudDtcbiAgICBtYXgtd2lkdGg6IDMwMHB4ICFpbXBvcnRhbnQ7XG4gICAgbWFyZ2luLWxlZnQ6IDIwcHggIWltcG9ydGFudDtcbiAgfVxuPC9zdHlsZT5gO1xuICAgICAgICAgIGNvbnRlbnQgPSBjb250ZW50LnJlcGxhY2UoJzwvaGVhZD4nLCBgJHtzdHlsZVRhZ31cXG48L2hlYWQ+YCk7XG4gICAgICAgICAgYXdhaXQgZnMud3JpdGVGaWxlKGFic1BhdGgsIGNvbnRlbnQsICd1dGYtOCcpO1xuICAgICAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGAgICAgU3VjY2Vzc2Z1bGx5IGluamVjdGVkIHNpZGUtYnktc2lkZSBzdHlsZXMgaW50byBSYXJlZmFjdGlvbiBIVE1MOiAke2Fic1BhdGh9YCkpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcihjaGFsay5yZWQoYCAgICBFcnJvciBtb2RpZnlpbmcgUmFyZWZhY3Rpb24gSFRNTDogJHtlcnJ9YCkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICBQaHlsdW0gYmFycGxvdCBIVE1MOiAke3BoeWx1bUh0bWwgPyBwaHlsdW1IdG1sIDogJ05vdCBmb3VuZCAod2lsbCB1c2UgaWZyYW1lIGZhbGxiYWNrKSd9YCkpO1xuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgUmFyZWZhY3Rpb24gSFRNTDogJHtyYXJlZmFjdGlvbkh0bWwgPyByYXJlZmFjdGlvbkh0bWwgOiAnTm90IGZvdW5kICh3aWxsIHVzZSBpZnJhbWUgZmFsbGJhY2spJ31gKSk7XG4gIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICBQQ29BIEVtcGVyb3IgSFRNTDogJHtwY29hSHRtbCA/IHBjb2FIdG1sIDogJ05vdCBmb3VuZCAod2lsbCB1c2UgaWZyYW1lIGZhbGxiYWNrKSd9YCkpO1xuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgICAgS3JvbmEgSFRNTDogJHtrcm9uYUh0bWwgPyBrcm9uYUh0bWwgOiAnTm90IGZvdW5kICh3aWxsIHVzZSBpZnJhbWUgZmFsbGJhY2spJ31gKSk7XG5cbiAgY29uc29sZS5sb2coY2hhbGsuY3lhbignXHVEODNEXHVEQ0NBIFsxNlMgTWV0YWdlbm9tZSBQYXJzZXJdIERhdGEgZXh0cmFjdGlvbiBjb21wbGV0ZS5cXG4nKSk7XG5cbiAgcmV0dXJuIHtcbiAgICBtZXRhZ2Vub21lX3Jhd19zdGF0cyxcbiAgICBtZXRhZ2Vub21lX2ZlYXR1cmVfc3VtbWFyeSxcbiAgICBtZXRhZ2Vub21lX3RheG9ub215X2Rpc3RyaWJ1dGlvbixcbiAgICBtZXRhZ2Vub21lX3JlbGF0aXZlX2FidW5kYW5jZSxcbiAgICBtZXRhZ2Vub21lX2FscGhhX2RpdmVyc2l0eSxcbiAgICBtZXRhZ2Vub21lX2JldGFfbWF0cml4LFxuICAgIG1ldGFnZW5vbWVfcGh5bHVtX2NoYXJ0X3NyYzogcGh5bHVtQ2hhcnQsXG4gICAgbWV0YWdlbm9tZV9oZWF0bWFwX3NyYzogaGVhdG1hcFBsb3QsXG4gICAgbWV0YWdlbm9tZV9oZWF0bWFwX2h0bWxfc3JjOiBoZWF0bWFwSHRtbCxcbiAgICBtZXRhZ2Vub21lX2FscGhhX3Bsb3Rfc3JjOiBhbHBoYVBsb3QsXG4gICAgbWV0YWdlbm9tZV9yYXJlZmFjdGlvbl9zcmM6IHJhcmVmYWN0aW9uUGxvdCxcbiAgICBtZXRhZ2Vub21lX3Bjb2Ffc3JjOiBwY29hUGxvdCxcbiAgICBtZXRhZ2Vub21lX2tyb25hX3NyYzoga3JvbmFQbG90LFxuICAgIG1ldGFnZW5vbWVfcGh5bHVtX2h0bWxfc3JjOiBwaHlsdW1IdG1sLFxuICAgIG1ldGFnZW5vbWVfcmFyZWZhY3Rpb25faHRtbF9zcmM6IHJhcmVmYWN0aW9uSHRtbCxcbiAgICBtZXRhZ2Vub21lX3Bjb2FfaHRtbF9zcmM6IHBjb2FIdG1sLFxuICAgIG1ldGFnZW5vbWVfa3JvbmFfaHRtbF9zcmM6IGtyb25hSHRtbCxcbiAgICBtZXRhZ2Vub21lX2N1dGFkYXB0X2ZvcndhcmRfc3JjOiBjdXRhZGFwdEZvcndhcmRJbWcsXG4gICAgbWV0YWdlbm9tZV9jdXRhZGFwdF9yZXZlcnNlX3NyYzogY3V0YWRhcHRSZXZlcnNlSW1nLFxuICAgIG1ldGFnZW5vbWVfY3V0YWRhcHRfaHRtbF9zcmM6IGN1dGFkYXB0SHRtbCxcbiAgICBtZXRhZ2Vub21lX2pvaW5lZF9mb3J3YXJkX3NyYzogam9pbmVkRm9yd2FyZEltZyxcbiAgICBtZXRhZ2Vub21lX2pvaW5lZF9odG1sX3NyYzogam9pbmVkSHRtbCxcbiAgICBtZXRhZ2Vub21lX2Rlbm9pc2VkX2ZlYXR1cmVfc3JjOiBkZW5vaXNlZEZlYXR1cmVJbWcsXG4gICAgbWV0YWdlbm9tZV9kZW5vaXNlZF9zYW1wbGVfc3JjOiBkZW5vaXNlZFNhbXBsZUltZyxcbiAgICBtZXRhZ2Vub21lX2Rlbm9pc2VkX2h0bWxfc3JjOiBkZW5vaXNlZEh0bWwsXG4gICAgbWV0YWdlbm9tZV9maWx0ZXJlZF9mZWF0dXJlX3NyYzogZmlsdGVyZWRGZWF0dXJlSW1nLFxuICAgIG1ldGFnZW5vbWVfZmlsdGVyZWRfc2FtcGxlX3NyYzogZmlsdGVyZWRTYW1wbGVJbWcsXG4gICAgbWV0YWdlbm9tZV9maWx0ZXJlZF9odG1sX3NyYzogZmlsdGVyZWRIdG1sXG4gIH07XG59XG5cbmZ1bmN0aW9uIHNjcmFwZVRhcGVTdGF0aW9uQ2FyZHNGcm9tSHRtbChodG1sOiBzdHJpbmcpOiBBcnJheTx7c2FtcGxlX2lkOiBzdHJpbmc7IHNyYzogc3RyaW5nfT4ge1xuICAvLyBFeHRyYWN0IHRhcGVzdGF0aW9uIGNhcmRzIC0gYWNjZXB0cyBCT1RIIGJhc2U2NCBkYXRhIFVSSXMgQU5EIGZpbGUgcGF0aHNcbiAgY29uc3QgcmVzdWx0czogQXJyYXk8e3NhbXBsZV9pZDogc3RyaW5nOyBzcmM6IHN0cmluZ30+ID0gW107XG4gIGxldCBzZWFyY2hQb3MgPSAwO1xuICB3aGlsZSAodHJ1ZSkge1xuICAgIGNvbnN0IGNhcmRTdGFydCA9IGh0bWwuaW5kZXhPZignPGRpdiBjbGFzcz1cInRhcGVzdGF0aW9uLWNhcmRcIj4nLCBzZWFyY2hQb3MpO1xuICAgIGlmIChjYXJkU3RhcnQgPT09IC0xKSBicmVhaztcbiAgICAvLyBGaW5kIHRoZSBPVVRFUiBjbG9zaW5nIDwvZGl2PiAtIHRoZSBjYXJkIGRpdiBjb250YWlucyBuZXN0ZWQgZWxlbWVudHNcbiAgICAvLyBzbyB3ZSBuZWVkIHRvIGZpbmQgdGhlIGNsb3NpbmcgZGl2IHRoYXQgbWF0Y2hlcyB0aGUgY2FyZCBvcGVuXG4gICAgbGV0IGRlcHRoID0gMDtcbiAgICBsZXQgY2xvc2VQb3MgPSAtMTtcbiAgICBmb3IgKGxldCBpID0gY2FyZFN0YXJ0OyBpIDwgaHRtbC5sZW5ndGggLSA1OyBpKyspIHtcbiAgICAgIGlmIChodG1sLnN1YnN0cmluZyhpLCBpICsgNCkgPT09ICc8ZGl2JykgZGVwdGgrKztcbiAgICAgIGVsc2UgaWYgKGh0bWwuc3Vic3RyaW5nKGksIGkgKyA2KSA9PT0gJzwvZGl2PicpIHtcbiAgICAgICAgZGVwdGgtLTtcbiAgICAgICAgaWYgKGRlcHRoID09PSAwKSB7IGNsb3NlUG9zID0gaTsgYnJlYWs7IH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGNsb3NlUG9zID09PSAtMSkgYnJlYWs7XG4gICAgY29uc3QgY2FyZEh0bWwgPSBodG1sLnN1YnN0cmluZyhjYXJkU3RhcnQsIGNsb3NlUG9zICsgNik7XG4gICAgLy8gTWF0Y2ggYW55IHNyYyAtIGJhc2U2NCBvciBmaWxlIHBhdGhcbiAgICBjb25zdCBpbWdNYXRjaCA9IGNhcmRIdG1sLm1hdGNoKC9zcmM9XCIoW15cIl0rKVwiL2kpO1xuICAgIGNvbnN0IHNwYW5NYXRjaCA9IGNhcmRIdG1sLm1hdGNoKC88c3BhbltePl0qPihbXjxdKyk8XFwvc3Bhbj4vaSk7XG4gICAgaWYgKGltZ01hdGNoICYmIGltZ01hdGNoWzFdKSB7XG4gICAgICBsZXQgc2FtcGxlX2lkID0gc3Bhbk1hdGNoID8gc3Bhbk1hdGNoWzFdLnRyaW0oKSA6ICcnO1xuICAgICAgaWYgKHNhbXBsZV9pZC5pbmNsdWRlcygnOicpKSBzYW1wbGVfaWQgPSBzYW1wbGVfaWQuc3BsaXQoJzonKS5wb3AoKSEudHJpbSgpO1xuICAgICAgcmVzdWx0cy5wdXNoKHsgc2FtcGxlX2lkLCBzcmM6IGltZ01hdGNoWzFdIH0pO1xuICAgIH1cbiAgICBzZWFyY2hQb3MgPSBjbG9zZVBvcyArIDY7XG4gIH1cbiAgcmV0dXJuIHJlc3VsdHM7XG59XG5cbmZ1bmN0aW9uIHNjcmFwZVdldExhYkRhdGFGcm9tSHRtbChodG1sOiBzdHJpbmcpOiBSZWNvcmQ8c3RyaW5nLCBhbnk+IHtcbiAgLy8gMS4gVHJ5IHRvIGV4dHJhY3QgdGhlIGVtYmVkZGVkIEpTT04gc3RhdGUgZmlyc3QgKDEwMCUgZmlkZWxpdHkpXG4gIGNvbnN0IGpzb25NYXRjaCA9IGh0bWwubWF0Y2goLzxzY3JpcHQgaWQ9XCJ3ZXQtbGFiLWRhdGEtanNvblwiIHR5cGU9XCJhcHBsaWNhdGlvblxcL2pzb25cIj4oW1xcc1xcU10qPyk8XFwvc2NyaXB0Pi9pKTtcbiAgaWYgKGpzb25NYXRjaCAmJiBqc29uTWF0Y2hbMV0pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcGFyc2VkID0gSlNPTi5wYXJzZShqc29uTWF0Y2hbMV0udHJpbSgpKTtcbiAgICAgIGlmIChPYmplY3Qua2V5cyhwYXJzZWQpLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgZGF0YSA9IHBhcnNlZDtcbiAgICAgICAgLy8gT3ZlcnJpZGUgdGFwZXN0YXRpb24gaW1hZ2VzIHdpdGggd2hhdCdzIGFjdHVhbGx5IGluIHRoZSBIVE1MIGNhcmRzXG4gICAgICAgIC8vIChoYW5kbGVzIGJvdGggYmFzZTY0IGVtYmVkZGVkIGFuZCBmaWxlIHBhdGggY2FzZXMpXG4gICAgICAgIGNvbnN0IGh0bWxDYXJkcyA9IHNjcmFwZVRhcGVTdGF0aW9uQ2FyZHNGcm9tSHRtbChodG1sKTtcbiAgICAgICAgaWYgKGh0bWxDYXJkcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgZGF0YS50YXBlc3RhdGlvbl9pbWFnZXMgPSBodG1sQ2FyZHM7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGRhdGE7XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgY29uc29sZS53YXJuKFwiRm91bmQgd2V0LWxhYi1kYXRhLWpzb24gYnV0IGZhaWxlZCB0byBwYXJzZTpcIiwgZSk7XG4gICAgfVxuICB9XG5cbiAgLy8gMi4gRmFsbGJhY2sgdG8gbGVnYWN5IHJlZ2V4IHNjcmFwaW5nIGZvciBvbGRlciByZXBvcnRzIHdpdGhvdXQgdGhlIGVtYmVkZGVkIEpTT05cbiAgY29uc3QgZGF0YTogUmVjb3JkPHN0cmluZywgYW55PiA9IHt9O1xuXG4gIC8vIEV4dHJhY3QgUHJvamVjdCBJRFxuICBjb25zdCBwcm9qZWN0SWRNYXRjaCA9IGh0bWwubWF0Y2goL1Byb2plY3QgSUQ6XFxzKihbXlxcczxdKykvaSkgfHwgaHRtbC5tYXRjaCgvUHJvamVjdFxccyooW0EtWmEtejAtOV8tXSspL2kpO1xuICBpZiAocHJvamVjdElkTWF0Y2gpIHtcbiAgICBkYXRhLnByb2plY3RfaWQgPSBwcm9qZWN0SWRNYXRjaFsxXS50cmltKCk7XG4gIH1cblxuICAvLyAyLiBFeHRyYWN0IENsaWVudCBOYW1lIChTdWJtaXR0ZWQgdG8pXG4gIGNvbnN0IGNsaWVudE5hbWVNYXRjaCA9IGh0bWwubWF0Y2goL1N1Ym1pdHRlZCB0bzo8XFwvcD5cXHMqPGRpdltePl0qPihbXFxzXFxTXSo/KTxcXC9kaXY+L2kpIHx8IFxuICAgICAgICAgICAgICAgICAgICAgICAgICBodG1sLm1hdGNoKC88ZGl2IGNsYXNzPVwic3VibWl0dGVkLXRvXCJbXj5dKj5bXFxzXFxTXSo/PGRpdltePl0qPihbXFxzXFxTXSo/KTxcXC9kaXY+L2kpO1xuICBpZiAoY2xpZW50TmFtZU1hdGNoKSB7XG4gICAgY29uc3QgY2xlYW5lZCA9IGNsaWVudE5hbWVNYXRjaFsxXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gICAgZGF0YS5jbGllbnRfbmFtZSA9IGNsZWFuZWQ7XG4gICAgZGF0YS5zdWJtaXR0ZWRfdG8gPSBjbGVhbmVkO1xuICB9XG5cbiAgLy8gMy4gRXh0cmFjdCBDbGllbnQgT3JnXG4gIGNvbnN0IGNsaWVudE9yZ01hdGNoID0gaHRtbC5tYXRjaCgvU3VibWl0dGVkIHRvOjxcXC9wPlxccyo8ZGl2W14+XSo+W1xcc1xcU10qPzxcXC9kaXY+XFxzKjxkaXZbXj5dKj4oW1xcc1xcU10qPyk8XFwvZGl2Pi9pKSB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgIGh0bWwubWF0Y2goLzxkaXYgc3R5bGU9XCJmb250LXNpemU6IDE0cHg7IGNvbG9yOiB2YXJcXCgtLXRleHQtbWFpblxcKTsgZm9udC13ZWlnaHQ6IDUwMDsgdGV4dC1hbGlnbjogY2VudGVyO1wiPihbXFxzXFxTXSo/KTxcXC9kaXY+L2kpO1xuICBpZiAoY2xpZW50T3JnTWF0Y2gpIHtcbiAgICBkYXRhLmNsaWVudF9vcmcgPSBjbGllbnRPcmdNYXRjaFsxXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gIH1cblxuICAvLyA0LiBFeHRyYWN0IFNlcnZpY2UgVHlwZVxuICBjb25zdCBzZXJ2aWNlVHlwZU1hdGNoID0gaHRtbC5tYXRjaCgvY292ZXItc3VidGl0bGVcIj4oW1xcc1xcU10qPyk8XFwvZGl2Pi9pKSB8fCBodG1sLm1hdGNoKC9JbnRlcmltIFJlcG9ydCBvZjxcXC9kaXY+XFxzKjxkaXZbXj5dKj4oW1xcc1xcU10qPyk8XFwvZGl2Pi9pKTtcbiAgaWYgKHNlcnZpY2VUeXBlTWF0Y2gpIHtcbiAgICBkYXRhLnNlcnZpY2VfdHlwZSA9IHNlcnZpY2VUeXBlTWF0Y2hbMV0ucmVwbGFjZSgvPFtePl0qPi9nLCAnJykudHJpbSgpO1xuICAgIGRhdGEuYXBwbGljYXRpb24gPSBzZXJ2aWNlVHlwZU1hdGNoWzFdLnJlcGxhY2UoLzxbXj5dKj4vZywgJycpLnRyaW0oKTtcbiAgfVxuXG4gIC8vIDUuIEV4dHJhY3QgUGxhdGZvcm1cbiAgY29uc3QgcGxhdGZvcm1NYXRjaCA9IGh0bWwubWF0Y2goL09uXFxzKyguKj8pXFxzK1BsYXRmb3Jtcy9pKTtcbiAgaWYgKHBsYXRmb3JtTWF0Y2gpIHtcbiAgICBkYXRhLnBsYXRmb3JtID0gcGxhdGZvcm1NYXRjaFsxXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gIH1cblxuICAvLyA2LiBHZW5lcmljIEhUTUwgVGFibGUgcGFyc2VyIGhlbHBlclxuICBmdW5jdGlvbiBwYXJzZVRhYmxlKHRhYmxlSHRtbDogc3RyaW5nKSB7XG4gICAgY29uc3QgaGVhZGVyczogc3RyaW5nW10gPSBbXTtcbiAgICBjb25zdCByb3dzOiBzdHJpbmdbXVtdID0gW107XG5cbiAgICAvLyBQYXJzZSBoZWFkZXJzXG4gICAgY29uc3QgdGhSZWdleCA9IC88dGhbXj5dKj4oW1xcc1xcU10qPyk8XFwvdGg+L2dpO1xuICAgIGxldCBtYXRjaDtcbiAgICB3aGlsZSAoKG1hdGNoID0gdGhSZWdleC5leGVjKHRhYmxlSHRtbCkpICE9PSBudWxsKSB7XG4gICAgICBoZWFkZXJzLnB1c2gobWF0Y2hbMV0ucmVwbGFjZSgvPFtePl0qPi9nLCAnJykudHJpbSgpKTtcbiAgICB9XG5cbiAgICAvLyBQYXJzZSByb3dzXG4gICAgY29uc3QgdHJSZWdleCA9IC88dHJbXj5dKj4oW1xcc1xcU10qPyk8XFwvdHI+L2dpO1xuICAgIGxldCB0ck1hdGNoO1xuICAgIHdoaWxlICgodHJNYXRjaCA9IHRyUmVnZXguZXhlYyh0YWJsZUh0bWwpKSAhPT0gbnVsbCkge1xuICAgICAgY29uc3Qgcm93SHRtbCA9IHRyTWF0Y2hbMV07XG4gICAgICBpZiAocm93SHRtbC5pbmNsdWRlcygnPHRoJykgfHwgcm93SHRtbC5pbmNsdWRlcygnPC90aCcpKSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgcm93Q2VsbHM6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCB0ZFJlZ2V4ID0gLzx0ZFtePl0qPihbXFxzXFxTXSo/KTxcXC90ZD4vZ2k7XG4gICAgICBsZXQgdGRNYXRjaDtcbiAgICAgIHdoaWxlICgodGRNYXRjaCA9IHRkUmVnZXguZXhlYyhyb3dIdG1sKSkgIT09IG51bGwpIHtcbiAgICAgICAgcm93Q2VsbHMucHVzaCh0ZE1hdGNoWzFdLnJlcGxhY2UoLzxbXj5dKj4vZywgJycpLnJlcGxhY2UoLyZuYnNwOy9nLCAnICcpLnRyaW0oKSk7XG4gICAgICB9XG4gICAgICBpZiAocm93Q2VsbHMubGVuZ3RoID4gMCkge1xuICAgICAgICByb3dzLnB1c2gocm93Q2VsbHMpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4geyBoZWFkZXJzLCByb3dzIH07XG4gIH1cblxuICAvLyA3LiBGaW5kIFF1Yml0IFRhYmxlICYgTGFuZSBNYXBwaW5nIFRhYmxlXG4gIGNvbnN0IHRhYmxlc1JlZ2V4ID0gLzx0YWJsZVtePl0qPihbXFxzXFxTXSo/KTxcXC90YWJsZT4vZ2k7XG4gIGxldCB0YWJsZU1hdGNoO1xuICB3aGlsZSAoKHRhYmxlTWF0Y2ggPSB0YWJsZXNSZWdleC5leGVjKGh0bWwpKSAhPT0gbnVsbCkge1xuICAgIGNvbnN0IHRhYmxlSHRtbCA9IHRhYmxlTWF0Y2hbMF07XG4gICAgY29uc3QgcGFyc2VkID0gcGFyc2VUYWJsZSh0YWJsZUh0bWwpO1xuICAgIFxuICAgIGNvbnN0IGhlYWRlcnNTdHIgPSBwYXJzZWQuaGVhZGVycy5tYXAoaCA9PiBoLnRvTG93ZXJDYXNlKCkpLmpvaW4oJyAnKTtcbiAgICBpZiAoaGVhZGVyc1N0ci5pbmNsdWRlcygnbGFuZScpIHx8IGhlYWRlcnNTdHIuaW5jbHVkZXMoJ3NhbXBsZSBuYW1lJykpIHtcbiAgICAgIGRhdGEubGFuZV9tYXBwaW5nID0gcGFyc2VkO1xuICAgIH0gZWxzZSBpZiAoaGVhZGVyc1N0ci5pbmNsdWRlcygnY29uYycpIHx8IGhlYWRlcnNTdHIuaW5jbHVkZXMoJ3F1YW50aWZpY2F0aW9uJykgfHwgaGVhZGVyc1N0ci5pbmNsdWRlcygneWllbGQnKSkge1xuICAgICAgZGF0YS5xdWJpdF9kYXRhID0gcGFyc2VkO1xuICAgICAgXG4gICAgICBsZXQgc2FtcGxlSWRDb2wgPSAwO1xuICAgICAgaWYgKHBhcnNlZC5oZWFkZXJzWzBdICYmIChwYXJzZWQuaGVhZGVyc1swXS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdzLm4nKSB8fCBwYXJzZWQuaGVhZGVyc1swXS50b0xvd2VyQ2FzZSgpID09PSAnc24nKSkge1xuICAgICAgICBzYW1wbGVJZENvbCA9IDE7XG4gICAgICB9XG4gICAgICBjb25zdCBzYW1wbGVzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgcGFyc2VkLnJvd3MuZm9yRWFjaChyID0+IHtcbiAgICAgICAgaWYgKHJbc2FtcGxlSWRDb2xdKSBzYW1wbGVzLnB1c2gocltzYW1wbGVJZENvbF0pO1xuICAgICAgfSk7XG4gICAgICBkYXRhLnNhbXBsZXMgPSBzYW1wbGVzO1xuICAgICAgZGF0YS5ub19vZl9zYW1wbGVzID0gU3RyaW5nKHNhbXBsZXMubGVuZ3RoKTtcbiAgICAgIGRhdGEuc2FtcGxlX2NvdW50ID0gc2FtcGxlcy5sZW5ndGg7XG4gICAgfVxuICB9XG5cbiAgLy8gU3BlY2lmaWNhbGx5IGxvb2sgYXQgVGFibGUgMS4xIHNwZWNpZmljYXRpb25zIHRhYmxlIGlmIHByZXNlbnRcbiAgY29uc3Qgcm93c1JlZ2V4ID0gLzx0cj5cXHMqPHRkPihbXjxdKyk8XFwvdGQ+XFxzKjx0ZD4oW148XSspPFxcL3RkPlxccyo8XFwvdHI+L2dpO1xuICBsZXQgcm93TWF0Y2g7XG4gIHdoaWxlICgocm93TWF0Y2ggPSByb3dzUmVnZXguZXhlYyhodG1sKSkgIT09IG51bGwpIHtcbiAgICBjb25zdCBrZXkgPSByb3dNYXRjaFsxXS50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgICBjb25zdCB2YWwgPSByb3dNYXRjaFsyXS50cmltKCk7XG4gICAgaWYgKGtleS5pbmNsdWRlcygnc2VydmljZSB0eXBlJykpIGRhdGEuc2VydmljZV90eXBlID0gdmFsO1xuICAgIGVsc2UgaWYgKGtleS5pbmNsdWRlcygncGxhdGZvcm0nKSkgZGF0YS5wbGF0Zm9ybSA9IHZhbDtcbiAgICBlbHNlIGlmIChrZXkuaW5jbHVkZXMoJ3JlYWQgbGVuZ3RoJykpIGRhdGEucmVhZF9sZW5ndGggPSB2YWw7XG4gICAgZWxzZSBpZiAoa2V5LmluY2x1ZGVzKCdkYXRhIHRocm91Z2hwdXQnKSkgZGF0YS5kYXRhX3Rocm91Z2hwdXQgPSB2YWw7XG4gICAgZWxzZSBpZiAoa2V5LmluY2x1ZGVzKCd0eXBlIG9mIHNhbXBsZScpKSBkYXRhLnNhbXBsZV90eXBlID0gdmFsO1xuICAgIGVsc2UgaWYgKGtleS5pbmNsdWRlcygnc2hpcHBpbmcgY29uZGl0aW9uJykpIGRhdGEuc2hpcHBpbmdfY29uZGl0aW9uID0gdmFsO1xuICAgIGVsc2UgaWYgKGtleS5pbmNsdWRlcygnbm8uIG9mIGxpYnJhcmllcyBwcmVwYXJlZCcpKSBkYXRhLm5vX29mX2xpYnJhcmllc19wcmVwYXJlZCA9IHZhbDtcbiAgfVxuXG4gIC8vIDguIEV4dHJhY3QgTWV0aG9kcy9OYXJyYXRpdmVzIGZyb20gU2VjdGlvbiAyXG4gIGNvbnN0IHNlY3Rpb25NYXRjaCA9IGh0bWwubWF0Y2goLzxoMz4yXFwuMVxccysoW1xcc1xcU10qPyk8XFwvaDM+XFxzKjxwPihbXFxzXFxTXSo/KTxcXC9wPi9pKTtcbiAgaWYgKHNlY3Rpb25NYXRjaCkge1xuICAgIGRhdGEucm5hX2lzb2xhdGlvbl9xY19oZWFkZXIgPSBzZWN0aW9uTWF0Y2hbMV0ucmVwbGFjZSgvPFtePl0qPi9nLCAnJykudHJpbSgpO1xuICAgIGRhdGEucm5hX2lzb2xhdGlvbl9xYyA9IHNlY3Rpb25NYXRjaFsyXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gIH1cbiAgY29uc3Qgc2VjdGlvbjJNYXRjaCA9IGh0bWwubWF0Y2goLzxoMz4yXFwuMlxccysoW1xcc1xcU10qPyk8XFwvaDM+XFxzKjxwPihbXFxzXFxTXSo/KTxcXC9wPi9pKTtcbiAgaWYgKHNlY3Rpb24yTWF0Y2gpIHtcbiAgICBkYXRhLmxpYnJhcnlfcHJlcGFyYXRpb25faGVhZGVyID0gc2VjdGlvbjJNYXRjaFsxXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gICAgZGF0YS5saWJyYXJ5X3ByZXBhcmF0aW9uID0gc2VjdGlvbjJNYXRjaFsyXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gIH1cbiAgY29uc3Qgc2VjdGlvbjNNYXRjaCA9IGh0bWwubWF0Y2goLzxoMz4yXFwuM1xccysoW1xcc1xcU10qPyk8XFwvaDM+XFxzKjxwPihbXFxzXFxTXSo/KTxcXC9wPi9pKTtcbiAgaWYgKHNlY3Rpb24zTWF0Y2gpIHtcbiAgICBkYXRhLmxpYnJhcnlfcWNfaGVhZGVyID0gc2VjdGlvbjNNYXRjaFsxXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gICAgZGF0YS5saWJyYXJ5X3FjID0gc2VjdGlvbjNNYXRjaFsyXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCk7XG4gIH1cbiAgY29uc3Qgc2VjdGlvbjRNYXRjaCA9IGh0bWwubWF0Y2goLzxoMz4yXFwuNFxccysoW1xcc1xcU10qPyk8XFwvaDM+XFxzKjxwPihbXFxzXFxTXSo/KTxcXC9wPi9pKTtcbiAgaWYgKHNlY3Rpb240TWF0Y2gpIHtcbiAgICBkYXRhLmNsdXN0ZXJfZ2VuZXJhdGlvbl9oZWFkZXIgPSBzZWN0aW9uNE1hdGNoWzFdLnJlcGxhY2UoLzxbXj5dKj4vZywgJycpLnRyaW0oKTtcbiAgICBkYXRhLmNsdXN0ZXJfZ2VuZXJhdGlvbiA9IHNlY3Rpb240TWF0Y2hbMl0ucmVwbGFjZSgvPFtePl0qPi9nLCAnJykudHJpbSgpO1xuICB9XG5cbiAgLy8gOS4gRXh0cmFjdCBHZWwgSW1hZ2VzXG4gIGNvbnN0IGdlbE1hdGNoMSA9IGh0bWwubWF0Y2goLzxpbWdbXj5dKnNyYz1cIihbXlwiXSspXCJbXj5dKmFsdD1cIig/OlFDIEFnYXJvc2UgR2VsfEFnYXJvc2UgR2VsIEVsZWN0cm9waG9yZXNpcylcIi9pKSB8fFxuICAgICAgICAgICAgICAgICAgICBodG1sLm1hdGNoKC9hbHQ9XCIoPzpRQyBBZ2Fyb3NlIEdlbHxBZ2Fyb3NlIEdlbCBFbGVjdHJvcGhvcmVzaXMpXCJbXj5dKnNyYz1cIihbXlwiXSspXCIvaSk7XG4gIGlmIChnZWxNYXRjaDEpIHtcbiAgICBkYXRhLmdlbF9pbWFnZV9zcmMgPSBnZWxNYXRjaDFbMV07XG4gIH1cbiAgY29uc3QgZ2VsTWF0Y2gyID0gaHRtbC5tYXRjaCgvPGltZ1tePl0qc3JjPVwiKFteXCJdKylcIltePl0qYWx0PVwiKD86UUMgQWdhcm9zZSBHZWwgMnxBZ2Fyb3NlIEdlbCBFbGVjdHJvcGhvcmVzaXMgMilcIi9pKSB8fFxuICAgICAgICAgICAgICAgICAgICBodG1sLm1hdGNoKC9hbHQ9XCIoPzpRQyBBZ2Fyb3NlIEdlbCAyfEFnYXJvc2UgR2VsIEVsZWN0cm9waG9yZXNpcyAyKVwiW14+XSpzcmM9XCIoW15cIl0rKVwiL2kpO1xuICBpZiAoZ2VsTWF0Y2gyKSB7XG4gICAgZGF0YS5nZWxfaW1hZ2Vfc3JjMiA9IGdlbE1hdGNoMlsxXTtcbiAgfVxuICBpZiAoIWRhdGEuZ2VsX2ltYWdlX3NyYykge1xuICAgIGNvbnN0IGdlbmVyaWNHZWxNYXRjaCA9IGh0bWwubWF0Y2goLzxpbWdbXj5dKnNyYz1cIihbXlwiXSspXCJbXj5dKmFsdD1cIlteXCJdKig/OmdlbHxhZ2Fyb3NlKVteXCJdKlwiL2kpIHx8XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgIGh0bWwubWF0Y2goL2FsdD1cIlteXCJdKig/OmdlbHxhZ2Fyb3NlKVteXCJdKlwiW14+XSpzcmM9XCIoW15cIl0rKVwiL2kpO1xuICAgIGlmIChnZW5lcmljR2VsTWF0Y2gpIHtcbiAgICAgIGRhdGEuZ2VsX2ltYWdlX3NyYyA9IGdlbmVyaWNHZWxNYXRjaFsxXTtcbiAgICB9XG4gIH1cblxuICAvLyAxMC4gRXh0cmFjdCBUYXBlU3RhdGlvbiBJbWFnZXNcbiAgY29uc3QgdGFwZXN0YXRpb25faW1hZ2VzID0gc2NyYXBlVGFwZVN0YXRpb25DYXJkc0Zyb21IdG1sKGh0bWwpO1xuICBpZiAodGFwZXN0YXRpb25faW1hZ2VzLmxlbmd0aCA+IDApIHtcbiAgICBkYXRhLnRhcGVzdGF0aW9uX2ltYWdlcyA9IHRhcGVzdGF0aW9uX2ltYWdlcztcbiAgfVxuXG4gIC8vIDExLiBFeHRyYWN0IENvbmNsdXNpb25zXG4gIGNvbnN0IGNvbmNsdXNpb25zTGlzdE1hdGNoID0gaHRtbC5tYXRjaCgvPGgyPls1Nl1cXC5cXHMqQ29uY2x1c2lvbnM8XFwvaDI+W1xcc1xcU10qPzx1bFtePl0qPihbXFxzXFxTXSo/KTxcXC91bD4vaSkgfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBodG1sLm1hdGNoKC88aDI+WzU2XVxcLlxccypEZWxpdmVyYWJsZSBSZW1hcmtzPFxcL2gyPltcXHNcXFNdKj88dWxbXj5dKj4oW1xcc1xcU10qPyk8XFwvdWw+L2kpO1xuICBpZiAoY29uY2x1c2lvbnNMaXN0TWF0Y2gpIHtcbiAgICBjb25zdCBsaVJlZ2V4ID0gLzxsaVtePl0qPihbXFxzXFxTXSo/KTxcXC9saT4vZ2k7XG4gICAgbGV0IGxpTWF0Y2g7XG4gICAgY29uc3QgY29uY2x1c2lvbnM6IHN0cmluZ1tdID0gW107XG4gICAgd2hpbGUgKChsaU1hdGNoID0gbGlSZWdleC5leGVjKGNvbmNsdXNpb25zTGlzdE1hdGNoWzFdKSkgIT09IG51bGwpIHtcbiAgICAgIGNvbmNsdXNpb25zLnB1c2gobGlNYXRjaFsxXS5yZXBsYWNlKC88W14+XSo+L2csICcnKS50cmltKCkpO1xuICAgIH1cbiAgICBpZiAoY29uY2x1c2lvbnMubGVuZ3RoID4gMCkge1xuICAgICAgZGF0YS5jb25jbHVzaW9ucyA9IGNvbmNsdXNpb25zO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBkYXRhO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGFyc2VQcm9qZWN0RGF0YShcbiAgaW5wdXREaXI6IHN0cmluZyxcbiAgbWV0YWRhdGFPdmVycmlkZT86IFJlY29yZDxzdHJpbmcsIHVua25vd24+LFxuICB0ZW1wbGF0ZU5hbWU/OiBzdHJpbmdcbik6IFByb21pc2U8UHJvamVjdERhdGE+IHtcbiAgY29uc29sZS5sb2coY2hhbGsuZ3JheSgnUGFyc2luZyBwcm9qZWN0IHN0cnVjdHVyZS4uLicpKTtcbiAgY29uc3QgY29uZmlnID0gYXdhaXQgbG9hZENvbmZpZygpO1xuXG4gIC8vIExvYWQgd2V0IGxhYiBkYXRhIGlmIGF2YWlsYWJsZVxuICBjb25zdCB3ZXRMYWJQYXRoID0gcGF0aC5qb2luKGlucHV0RGlyLCAnd2V0X2xhYl9kYXRhLmpzb24nKTtcbiAgbGV0IHdldExhYkRhdGE6IFJlY29yZDxzdHJpbmcsIGFueT4gPSB7fTtcbiAgbGV0IGxvYWRlZEZyb21Kc29uID0gZmFsc2U7XG4gIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKHdldExhYlBhdGgpKSB7XG4gICAgdHJ5IHtcbiAgICAgIHdldExhYkRhdGEgPSBKU09OLnBhcnNlKGF3YWl0IGZzLnJlYWRGaWxlKHdldExhYlBhdGgsICd1dGYtOCcpKTtcbiAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGBMb2FkZWQgd2V0IGxhYiBkYXRhIGZyb206IHdldF9sYWJfZGF0YS5qc29uYCkpO1xuICAgICAgbG9hZGVkRnJvbUpzb24gPSB0cnVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgV2FybmluZzogQ291bGQgbm90IHBhcnNlIHdldF9sYWJfZGF0YS5qc29uYCkpO1xuICAgIH1cbiAgfVxuXG4gIC8vIE5vcm1hbGl6ZSBkYXRlIGZpZWxkIGFsaWFzZXMgZnJvbSB3ZXRfbGFiX2RhdGEuanNvbiBpZiBwcmVzZW50XG4gIGlmICghd2V0TGFiRGF0YS5yZXBvcnRfZGF0ZSkge1xuICAgIHdldExhYkRhdGEucmVwb3J0X2RhdGUgPSB3ZXRMYWJEYXRhLmRhdGUgfHwgd2V0TGFiRGF0YS5yZXBvcnREYXRlIHx8IHdldExhYkRhdGEucHJvamVjdF9kYXRlIHx8IHdldExhYkRhdGEuRGF0ZTtcbiAgfVxuXG4gIC8vIElmIHdldF9sYWJfZGF0YS5qc29uIGlzIG1pc3NpbmcsIG9yIGlmIGl0IGxhY2tzIGtleSBpbWFnZXMvYXNzZXRzLCB0cnkgdG8gcmVjb3Zlci9tZXJnZSB0aGVtIGZyb20gYW55IEhUTUwgcmVwb3J0IGluIHRoZSBkaXJlY3RvcnlcbiAgY29uc3QgbmVlZHNJbWFnZXMgPSAhd2V0TGFiRGF0YS5nZWxfaW1hZ2Vfc3JjIHx8ICF3ZXRMYWJEYXRhLnRhcGVzdGF0aW9uX2ltYWdlcyB8fCB3ZXRMYWJEYXRhLnRhcGVzdGF0aW9uX2ltYWdlcy5sZW5ndGggPT09IDA7XG4gIGlmICghbG9hZGVkRnJvbUpzb24gfHwgbmVlZHNJbWFnZXMpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZmlsZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGlucHV0RGlyKS5jYXRjaCgoKSA9PiBbXSk7XG4gICAgICBjb25zdCBodG1sRmlsZXMgPSBmaWxlcy5maWx0ZXIoZiA9PiBmLmVuZHNXaXRoKCcuaHRtbCcpKTtcbiAgICAgIGZvciAoY29uc3QgZmlsZSBvZiBodG1sRmlsZXMpIHtcbiAgICAgICAgY29uc3QgZmlsZVBhdGggPSBwYXRoLmpvaW4oaW5wdXREaXIsIGZpbGUpO1xuICAgICAgICBjb25zdCBodG1sQ29udGVudCA9IGF3YWl0IGZzLnJlYWRGaWxlKGZpbGVQYXRoLCAndXRmLTgnKTtcbiAgICAgICAgXG4gICAgICAgIGxldCByZWNvdmVyZWREYXRhOiBSZWNvcmQ8c3RyaW5nLCBhbnk+ID0ge307XG4gICAgICAgIGNvbnN0IG1hdGNoID0gaHRtbENvbnRlbnQubWF0Y2goLzxzY3JpcHQgaWQ9XCJ3ZXQtbGFiLWRhdGEtanNvblwiIHR5cGU9XCJhcHBsaWNhdGlvblxcL2pzb25cIj4oW1xcc1xcU10qPyk8XFwvc2NyaXB0Pi8pO1xuICAgICAgICBpZiAobWF0Y2gpIHtcbiAgICAgICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKG1hdGNoWzFdLnRyaW0oKSk7XG4gICAgICAgICAgaWYgKHBhcnNlZCAmJiB0eXBlb2YgcGFyc2VkID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgcmVjb3ZlcmVkRGF0YSA9IHBhcnNlZDtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gRmFsbGJhY2s6IHNjcmFwZSB0aGUgSFRNTCBkaXJlY3RseSBpZiBpdCB3YXMgZ2VuZXJhdGVkIGJlZm9yZSB0aGUgSlNPTiBtZXRhZGF0YSB3YXMgYWRkZWRcbiAgICAgICAgICBjb25zdCBzY3JhcGVkID0gc2NyYXBlV2V0TGFiRGF0YUZyb21IdG1sKGh0bWxDb250ZW50KTtcbiAgICAgICAgICBpZiAoc2NyYXBlZCAmJiBPYmplY3Qua2V5cyhzY3JhcGVkKS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICByZWNvdmVyZWREYXRhID0gc2NyYXBlZDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocmVjb3ZlcmVkRGF0YSAmJiB0eXBlb2YgcmVjb3ZlcmVkRGF0YSA9PT0gJ29iamVjdCcgJiYgT2JqZWN0LmtleXMocmVjb3ZlcmVkRGF0YSkubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGxldCBtZXJnZWRBbnkgPSBmYWxzZTtcbiAgICAgICAgICAvLyBJZiB3ZXRfbGFiX2RhdGEuanNvbiBleGlzdHMsIG9ubHkgcmVjb3ZlciBpbWFnZSBhc3NldHMsIE5PVCB0ZXh0IG1ldGFkYXRhIHdoaWNoIHVzZXIgbWlnaHQgaGF2ZSBkZWxpYmVyYXRlbHkgdXBkYXRlZCBpbiBKU09OXG4gICAgICAgICAgY29uc3QgYWxsb3dlZEtleXNUb1JlY292ZXIgPSBsb2FkZWRGcm9tSnNvbiBcbiAgICAgICAgICAgID8gWydnZWxfaW1hZ2Vfc3JjJywgJ2dlbF9pbWFnZV9zcmMyJywgJ3RhcGVzdGF0aW9uX2ltYWdlcycsICdsYW5lX21hcHBpbmcnXVxuICAgICAgICAgICAgOiBPYmplY3Qua2V5cyhyZWNvdmVyZWREYXRhKTtcblxuICAgICAgICAgIGZvciAoY29uc3Qga2V5IG9mIGFsbG93ZWRLZXlzVG9SZWNvdmVyKSB7XG4gICAgICAgICAgICBpZiAocmVjb3ZlcmVkRGF0YVtrZXldICE9PSB1bmRlZmluZWQgJiYgcmVjb3ZlcmVkRGF0YVtrZXldICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgIGlmICh3ZXRMYWJEYXRhW2tleV0gPT09IHVuZGVmaW5lZCB8fCB3ZXRMYWJEYXRhW2tleV0gPT09IG51bGwgfHwgXG4gICAgICAgICAgICAgICAgICAoQXJyYXkuaXNBcnJheSh3ZXRMYWJEYXRhW2tleV0pICYmIHdldExhYkRhdGFba2V5XS5sZW5ndGggPT09IDApKSB7XG4gICAgICAgICAgICAgICAgd2V0TGFiRGF0YVtrZXldID0gcmVjb3ZlcmVkRGF0YVtrZXldO1xuICAgICAgICAgICAgICAgIG1lcmdlZEFueSA9IHRydWU7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKG1lcmdlZEFueSAmJiAhbG9hZGVkRnJvbUpzb24pIHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGBSZWNvdmVyZWQgYW5kIG1lcmdlZCBtaXNzaW5nIHdldCBsYWIgZmllbGRzIGZyb20gSFRNTCByZXBvcnQ6ICR7ZmlsZX1gKSk7XG4gICAgICAgICAgICAvLyBXcml0ZSBpdCBiYWNrIHRvIHdldF9sYWJfZGF0YS5qc29uIGZvciBmdXR1cmUgcnVuc1xuICAgICAgICAgICAgYXdhaXQgZnMud3JpdGVKc29uKHdldExhYlBhdGgsIHdldExhYkRhdGEsIHsgc3BhY2VzOiAyIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIC8vIElnbm9yZSByZWNvdmVyeSBlcnJvcnNcbiAgICB9XG4gIH1cblxuXG4gIGNvbnN0IGlzSW50ZXJpbSA9IHRlbXBsYXRlTmFtZSA9PT0gJ3JlcG9ydF9pbnRlcmltJztcbiAgY29uc3QgaGFzMTZTRGVsaXZlcmFibGVzID0gKGF3YWl0IGZzLnBhdGhFeGlzdHMocGF0aC5qb2luKGlucHV0RGlyLCAnMDVfVGF4b25vbXlfYmFycGxvdCcpKSkgfHxcbiAgICAoYXdhaXQgZnMucGF0aEV4aXN0cyhwYXRoLmpvaW4oaW5wdXREaXIsICdEYXRhX2RlbGl2ZXJhYmxlcycsICcwNV9UYXhvbm9teV9iYXJwbG90JykpKTtcbiAgY29uc3QgaXMxNlMgPSB0ZW1wbGF0ZU5hbWUgPT09ICdyZXBvcnRfMTZzJyB8fCB0ZW1wbGF0ZU5hbWUgPT09ICdtdWx0aXFjXzE2cycgfHwgaGFzMTZTRGVsaXZlcmFibGVzO1xuICBjb25zdCBtZXRhZ2Vub21lRGF0YSA9IGlzMTZTID8gYXdhaXQgcGFyc2VNZXRhZ2Vub21lRGF0YShpbnB1dERpcikgOiB7fTtcblxuICBjb25zdCBzdGF0aWNfY29udGVudCA9IGF3YWl0IGxvYWRTdGF0aWNDb250ZW50KCk7XG4gIGNvbnN0IHN0YXRpY19zbmlwcGV0cyA9IChzdGF0aWNfY29udGVudD8uc25pcHBldHMgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pIHx8IHt9O1xuXG4gIGNvbnN0IGRnZU1ldGhvZElucHV0ID0gU3RyaW5nKG1ldGFkYXRhT3ZlcnJpZGU/LmRnZU1ldGhvZCB8fCAnREVTZXEyJyk7XG4gIGNvbnN0IGlzRWRnZVIgPSBkZ2VNZXRob2RJbnB1dC50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdlZGdlcicpO1xuICBjb25zdCBkZ2VNZXRob2QgPSBpc0VkZ2VSID8gJ2VkZ2VSJyA6ICdERVNlcTInO1xuXG4gIC8vIEN1c3RvbWl6ZSBzdGF0aWNfc25pcHBldHMgYmFzZWQgb24gZGdlTWV0aG9kXG4gIGlmIChpc0VkZ2VSKSB7XG4gICAgLy8gMS4gU29mdHdhcmUgdGFibGVcbiAgICBpZiAoc3RhdGljX3NuaXBwZXRzLndvcmtmbG93ICYmIChzdGF0aWNfc25pcHBldHMud29ya2Zsb3cgYXMgYW55KS5zb2Z0d2FyZV90YWJsZSAmJiAoc3RhdGljX3NuaXBwZXRzLndvcmtmbG93IGFzIGFueSkuc29mdHdhcmVfdGFibGUucm93cykge1xuICAgICAgY29uc3Qgcm93cyA9IChzdGF0aWNfc25pcHBldHMud29ya2Zsb3cgYXMgYW55KS5zb2Z0d2FyZV90YWJsZS5yb3dzIGFzIGFueVtdW107XG4gICAgICBjb25zdCBpZHggPSByb3dzLmZpbmRJbmRleChyID0+IHJbMF0gJiYgclswXS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdkZXNlcScpKTtcbiAgICAgIGlmIChpZHggIT09IC0xKSB7XG4gICAgICAgIHJvd3NbaWR4XSA9IFtcImVkZ2VSXCIsIFwiMy42LjJcIiwgXCJEaWZmZXJlbnRpYWwgZXhwcmVzc2lvbiBhbmFseXNpcyBhbmQgaXRzIHZpc3VhbGl6YXRpb25cIl07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBlZGdlcklkeCA9IHJvd3MuZmluZEluZGV4KHIgPT4gclswXSAmJiByWzBdLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ2VkZ2VyJykpO1xuICAgICAgICBpZiAoZWRnZXJJZHggPT09IC0xKSB7XG4gICAgICAgICAgcm93cy5wdXNoKFtcImVkZ2VSXCIsIFwiMy42LjJcIiwgXCJEaWZmZXJlbnRpYWwgZXhwcmVzc2lvbiBhbmFseXNpcyBhbmQgaXRzIHZpc3VhbGl6YXRpb25cIl0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIC8vIDIuIEJpb2luZm9ybWF0aWNzIHdvcmtmbG93IG5hcnJhdGl2ZVxuICAgIGlmIChzdGF0aWNfc25pcHBldHMuYmlvaW5mb3JtYXRpY3MgJiYgdHlwZW9mIChzdGF0aWNfc25pcHBldHMuYmlvaW5mb3JtYXRpY3MgYXMgYW55KS53b3JrZmxvd19uYXJyYXRpdmUgPT09ICdzdHJpbmcnKSB7XG4gICAgICAoc3RhdGljX3NuaXBwZXRzLmJpb2luZm9ybWF0aWNzIGFzIGFueSkud29ya2Zsb3dfbmFycmF0aXZlID0gKHN0YXRpY19zbmlwcGV0cy5iaW9pbmZvcm1hdGljcyBhcyBhbnkpLndvcmtmbG93X25hcnJhdGl2ZVxuICAgICAgICAucmVwbGFjZSgvREVTZXEyL2dpLCAnZWRnZVInKVxuICAgICAgICAucmVwbGFjZSgvREVTZXEvZ2ksICdlZGdlUicpO1xuICAgIH1cbiAgICAvLyAzLiBER0UgaW50cm9cbiAgICBpZiAoc3RhdGljX3NuaXBwZXRzLmRnZSkge1xuICAgICAgY29uc3QgZGdlID0gc3RhdGljX3NuaXBwZXRzLmRnZSBhcyBhbnk7XG4gICAgICBpZiAodHlwZW9mIGRnZS5kZXNlcTJfaW50cm8gPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIGRnZS5kZXNlcTJfaW50cm8gPSBkZ2UuZGVzZXEyX2ludHJvXG4gICAgICAgICAgLnJlcGxhY2UoL0RFU2VxMi9naSwgJ2VkZ2VSJylcbiAgICAgICAgICAucmVwbGFjZSgvREVTZXEvZ2ksICdlZGdlUicpO1xuICAgICAgfVxuICAgICAgZGdlLmRlc2VxMl9jb2x1bW5zX3RhYmxlID0ge1xuICAgICAgICBoZWFkZXJzOiBbXCJDb2x1bW4gTmFtZVwiLCBcIkRlc2NyaXB0aW9uXCJdLFxuICAgICAgICByb3dzOiBbXG4gICAgICAgICAgW1wibG9nRkNcIiwgXCJsb2cyIGZvbGQgY2hhbmdlIChiYXNlIDIpIG9mIHRoZSBmb2xkIGNoYW5nZSAoVGVzdC9Db250cm9sKVwiXSxcbiAgICAgICAgICBbXCJsb2dDUE1cIiwgXCJMb2cgYXZlcmFnZSBjb3VudHMgcGVyIG1pbGxpb25cIl0sXG4gICAgICAgICAgW1wiUFZhbHVlXCIsIFwicC12YWx1ZSBmb3IgdGhlIHN0YXRpc3RpY2FsIHNpZ25pZmljYW5jZSBvZiB0aGlzIGNoYW5nZVwiXSxcbiAgICAgICAgICBbXCJGRFJcIiwgXCJGYWxzZSBEaXNjb3ZlcnkgUmF0ZSAoYWRqdXN0ZWQgcC12YWx1ZSlcIl1cbiAgICAgICAgXVxuICAgICAgfTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgLy8gREVTZXEyXG4gICAgLy8gMS4gU29mdHdhcmUgdGFibGVcbiAgICBpZiAoc3RhdGljX3NuaXBwZXRzLndvcmtmbG93ICYmIChzdGF0aWNfc25pcHBldHMud29ya2Zsb3cgYXMgYW55KS5zb2Z0d2FyZV90YWJsZSAmJiAoc3RhdGljX3NuaXBwZXRzLndvcmtmbG93IGFzIGFueSkuc29mdHdhcmVfdGFibGUucm93cykge1xuICAgICAgY29uc3Qgcm93cyA9IChzdGF0aWNfc25pcHBldHMud29ya2Zsb3cgYXMgYW55KS5zb2Z0d2FyZV90YWJsZS5yb3dzIGFzIGFueVtdW107XG4gICAgICBjb25zdCBpZHggPSByb3dzLmZpbmRJbmRleChyID0+IHJbMF0gJiYgclswXS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdlZGdlcicpKTtcbiAgICAgIGlmIChpZHggIT09IC0xKSB7XG4gICAgICAgIHJvd3NbaWR4XSA9IFtcIkRFU2VxMlwiLCBcIjEuMzQuMFwiLCBcIkRpZmZlcmVudGlhbCBleHByZXNzaW9uIGFuYWx5c2lzIGFuZCBpdHMgdmlzdWFsaXphdGlvblwiXTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGRlc2VxSWR4ID0gcm93cy5maW5kSW5kZXgociA9PiByWzBdICYmIHJbMF0udG9Mb3dlckNhc2UoKS5pbmNsdWRlcygnZGVzZXEnKSk7XG4gICAgICAgIGlmIChkZXNlcUlkeCA9PT0gLTEpIHtcbiAgICAgICAgICByb3dzLnB1c2goW1wiREVTZXEyXCIsIFwiMS4zNC4wXCIsIFwiRGlmZmVyZW50aWFsIGV4cHJlc3Npb24gYW5hbHlzaXMgYW5kIGl0cyB2aXN1YWxpemF0aW9uXCJdKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICAvLyAyLiBCaW9pbmZvcm1hdGljcyB3b3JrZmxvdyBuYXJyYXRpdmVcbiAgICBpZiAoc3RhdGljX3NuaXBwZXRzLmJpb2luZm9ybWF0aWNzICYmIHR5cGVvZiAoc3RhdGljX3NuaXBwZXRzLmJpb2luZm9ybWF0aWNzIGFzIGFueSkud29ya2Zsb3dfbmFycmF0aXZlID09PSAnc3RyaW5nJykge1xuICAgICAgKHN0YXRpY19zbmlwcGV0cy5iaW9pbmZvcm1hdGljcyBhcyBhbnkpLndvcmtmbG93X25hcnJhdGl2ZSA9IChzdGF0aWNfc25pcHBldHMuYmlvaW5mb3JtYXRpY3MgYXMgYW55KS53b3JrZmxvd19uYXJyYXRpdmVcbiAgICAgICAgLnJlcGxhY2UoL2VkZ2VSL2dpLCAnREVTZXEyJyk7XG4gICAgfVxuICAgIC8vIDMuIERHRSBpbnRyb1xuICAgIGlmIChzdGF0aWNfc25pcHBldHMuZGdlKSB7XG4gICAgICBjb25zdCBkZ2UgPSBzdGF0aWNfc25pcHBldHMuZGdlIGFzIGFueTtcbiAgICAgIGlmICh0eXBlb2YgZGdlLmRlc2VxMl9pbnRybyA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgZGdlLmRlc2VxMl9pbnRybyA9IGRnZS5kZXNlcTJfaW50cm9cbiAgICAgICAgICAucmVwbGFjZSgvZWRnZVIvZ2ksICdERVNlcTInKTtcbiAgICAgIH1cbiAgICAgIGRnZS5kZXNlcTJfY29sdW1uc190YWJsZSA9IHtcbiAgICAgICAgaGVhZGVyczogW1wiQ29sdW1uIE5hbWVcIiwgXCJEZXNjcmlwdGlvblwiXSxcbiAgICAgICAgcm93czogW1xuICAgICAgICAgIFtcImJhc2VNZWFuXCIsIFwiTWVhbiBvZiBub3JtYWxpemVkIGNvdW50cyBmb3IgYWxsIHNhbXBsZXNcIl0sXG4gICAgICAgICAgW1wibG9nMkZvbGRDaGFuZ2VcIiwgXCJsb2cyIGZvbGQgY2hhbmdlIChiYXNlIDIpIG9mIHRoZSBmb2xkIGNoYW5nZSAoVGVzdC9Db250cm9sKVwiXSxcbiAgICAgICAgICBbXCJsZmNTRVwiLCBcIlN0YW5kYXJkIGVycm9yIGVzdGltYXRlIGZvciB0aGUgbG9nMiBmb2xkIGNoYW5nZVwiXSxcbiAgICAgICAgICBbXCJzdGF0XCIsIFwiV2FsZCBzdGF0aXN0aWNcIl0sXG4gICAgICAgICAgW1wicHZhbHVlXCIsIFwiV2FsZCB0ZXN0IHAtdmFsdWVcIl0sXG4gICAgICAgICAgW1wicGFkalwiLCBcIkJIIGFkanVzdGVkIHAtdmFsdWUgKEZEUilcIl1cbiAgICAgICAgXVxuICAgICAgfTtcbiAgICB9XG4gIH1cblxuICAvLyBEeW5hbWljYWxseSB1cGRhdGUgbm92ZWwgaXNvZm9ybXMgY291bnQgYW5kIHNuaXBwZXQgaWYgbm92ZWwuaXNvZm9ybXMgR1RGIGV4aXN0c1xuICBjb25zdCBub3ZlbEluZm8gPSBhd2FpdCBwYXJzZU5vdmVsSXNvZm9ybXNJbmZvKGlucHV0RGlyKTtcbiAgbGV0IG5vdmVsX2lzb2Zvcm1zX2NvdW50OiBudW1iZXIgfCB1bmRlZmluZWQ7XG4gIGlmIChub3ZlbEluZm8gJiYgbm92ZWxJbmZvLmNvdW50ID4gMCkge1xuICAgIG5vdmVsX2lzb2Zvcm1zX2NvdW50ID0gbm92ZWxJbmZvLmNvdW50O1xuICAgIGNvbnN0IGZvcm1hdHRlZENvdW50ID0gYDxzdHJvbmc+JHtub3ZlbEluZm8uY291bnQudG9Mb2NhbGVTdHJpbmcoKX08L3N0cm9uZz5gO1xuICAgIGNvbnN0IGZpbGVOYW1lID0gbm92ZWxJbmZvLmZpbGVOYW1lIHx8ICdub3ZlbC5pc29mb3Jtcy5ndGYnO1xuXG4gICAgaWYgKCFzdGF0aWNfc25pcHBldHMuYXNzZW1ibHkpIHtcbiAgICAgIChzdGF0aWNfc25pcHBldHMgYXMgYW55KS5hc3NlbWJseSA9IHt9O1xuICAgIH1cbiAgICBjb25zdCBhc3NlbWJseVNuaXBwZXQgPSBzdGF0aWNfc25pcHBldHMuYXNzZW1ibHkgYXMgYW55O1xuXG4gICAgaWYgKHR5cGVvZiBhc3NlbWJseVNuaXBwZXQubm92ZWxfaXNvZm9ybXMgPT09ICdzdHJpbmcnICYmIGFzc2VtYmx5U25pcHBldC5ub3ZlbF9pc29mb3Jtcy50cmltKCkubGVuZ3RoID4gMCkge1xuICAgICAgYXNzZW1ibHlTbmlwcGV0Lm5vdmVsX2lzb2Zvcm1zID0gYXNzZW1ibHlTbmlwcGV0Lm5vdmVsX2lzb2Zvcm1zXG4gICAgICAgIC5yZXBsYWNlKC9BIHRvdGFsIG9mICg/OjxzdHJvbmc+KT9bXFxkLF0rKD86PFxcL3N0cm9uZz4pPyBub3ZlbCBpc29mb3Jtcy9pLCBgQSB0b3RhbCBvZiAke2Zvcm1hdHRlZENvdW50fSBub3ZlbCBpc29mb3Jtc2ApXG4gICAgICAgIC5yZXBsYWNlKC9pbiBhIGZpbGUgbmFtZWQgW15cXHNdKyBpbiB0aGUgZm9sZGVyL2ksIGBpbiBhIGZpbGUgbmFtZWQgJHtmaWxlTmFtZX0gaW4gdGhlIGZvbGRlcmApO1xuICAgICAgXG4gICAgICAvLyBCb2xkIGFueXRoaW5nIGluIHF1b3RlcyBhbmQgcmVmZXJlbmNlIGZpbGVzL2RpcmVjdG9yaWVzXG4gICAgICBhc3NlbWJseVNuaXBwZXQubm92ZWxfaXNvZm9ybXMgPSBhc3NlbWJseVNuaXBwZXQubm92ZWxfaXNvZm9ybXNcbiAgICAgICAgLnJlcGxhY2UoL1wiY2xhc3MgY29kZVwiL2csICc8c3Ryb25nPlwiY2xhc3MgY29kZVwiPC9zdHJvbmc+JylcbiAgICAgICAgLnJlcGxhY2UoL1x1MjAxQ2NsYXNzIGNvZGVcdTIwMUQvZywgJzxzdHJvbmc+XHUyMDFDY2xhc3MgY29kZVx1MjAxRDwvc3Ryb25nPicpXG4gICAgICAgIC5yZXBsYWNlKC9cImpcIi9nLCAnPHN0cm9uZz5cImpcIjwvc3Ryb25nPicpXG4gICAgICAgIC5yZXBsYWNlKC9cdTIwMUNqXHUyMDFEL2csICc8c3Ryb25nPlx1MjAxQ2pcdTIwMUQ8L3N0cm9uZz4nKVxuICAgICAgICAucmVwbGFjZSgvXCIwM190cmFuc2NyaXB0X2Fzc2VtYmx5X2d0ZlwiL2csICc8c3Ryb25nPlwiMDNfdHJhbnNjcmlwdF9hc3NlbWJseV9ndGZcIjwvc3Ryb25nPicpXG4gICAgICAgIC5yZXBsYWNlKC9cdTIwMUMwM190cmFuc2NyaXB0X2Fzc2VtYmx5X2d0Zlx1MjAxRC9nLCAnPHN0cm9uZz5cdTIwMUMwM190cmFuc2NyaXB0X2Fzc2VtYmx5X2d0Zlx1MjAxRDwvc3Ryb25nPicpXG4gICAgICAgIC5yZXBsYWNlKC9SZWFkTWVcXC50eHQvZywgJzxzdHJvbmc+UmVhZE1lLnR4dDwvc3Ryb25nPicpXG4gICAgICAgIC5yZXBsYWNlKC9ub3ZlbFxcLmlzb2Zvcm1zXFwuZ3RmL2csICc8c3Ryb25nPm5vdmVsLmlzb2Zvcm1zLmd0Zjwvc3Ryb25nPicpO1xuICAgIH0gZWxzZSB7XG4gICAgICBhc3NlbWJseVNuaXBwZXQubm92ZWxfaXNvZm9ybXMgPSBgVG8gaWRlbnRpZnkgbm92ZWwgaXNvZm9ybSB0cmFuc2NyaXB0cyBub3QgcHJlc2VudCBpbiB0aGUgcmVmZXJlbmNlIEdURiBmaWxlLCBnZmZjb21wYXJlIHV0aWxpdHkgd2FzIHJhbiB0YWtpbmcgdGhlIHJlZmVyZW5jZSBHVEYgYW5kIHRoZSBzdHJpbmctdGllIG1lcmdlZCBHVEYgZmlsZS4gVGhpcyBwcm9kdWNlcyBhbiBvdXRwdXQgZmlsZSwgd2hpY2ggYWRkcyB0byBlYWNoIHRyYW5zY3JpcHQgYSA8c3Ryb25nPlwiY2xhc3MgY29kZVwiPC9zdHJvbmc+IGFuZCB0aGUgbmFtZSBvZiB0aGUgdHJhbnNjcmlwdCBmcm9tIHRoZSByZWZlcmVuY2UgYW5ub3RhdGlvbiBmaWxlIHRvIGNoZWNrIGhvdyB0aGUgcHJlZGljdGVkIHRyYW5zY3JpcHRzIHJlbGF0ZSB0byBhbiBhbm5vdGF0aW9uIGZpbGUuIENsYXNzIGNvZGUgPHN0cm9uZz5cImpcIjwvc3Ryb25nPiBtZWFucyB0aGF0IHByZWRpY3RlZCB0cmFuc2NyaXB0IGlzIGEgcG90ZW50aWFsIG5vdmVsIGlzb2Zvcm0gdGhhdCBzaGFyZXMgYXQgbGVhc3Qgb25lIHNwbGljZSBqdW5jdGlvbiB3aXRoIGEgcmVmZXJlbmNlIHRyYW5zY3JpcHQuIEEgdG90YWwgb2YgJHtmb3JtYXR0ZWRDb3VudH0gbm92ZWwgaXNvZm9ybXMgd2l0aCB0aGUgY2xhc3MgY29kZSA8c3Ryb25nPlwialwiPC9zdHJvbmc+IHdlcmUgZXh0cmFjdGVkIGFuZCBhcmUgcHJvdmlkZWQgd2l0aCB0aGUgZGVsaXZlcmFibGVzIGluIGEgZmlsZSBuYW1lZCA8c3Ryb25nPiR7ZmlsZU5hbWV9PC9zdHJvbmc+IGluIHRoZSBmb2xkZXIgPHN0cm9uZz5cIjAzX3RyYW5zY3JpcHRfYXNzZW1ibHlfZ3RmXCI8L3N0cm9uZz4uIEEgYnJpZWYgZGVzY3JpcHRpb24gb2YgdGhlIGNvbHVtbiBuYW1lcyBpbiB0aGUgR1RGIGZpbGUgaXMgcHJvdmlkZWQgaW4gdGhlIHNhbWUgZm9sZGVyIGluIHRoZSBmaWxlIG5hbWVkIDxzdHJvbmc+UmVhZE1lLnR4dDwvc3Ryb25nPi5gO1xuICAgIH1cbiAgfVxuXG4gIC8vIExvYWQgd2V0IGxhYiBub3RlcyBcdTIwMTQgcHJlZmVyIC5kb2N4IGZyb20gcHJvamVjdCBmb2xkZXIsIHRoZW4gaW50ZXJpbV9hcHAvLCB0aGVuIHJvb3RcbiAgY29uc3Qgbm90ZXNEb2N4UGF0aCA9IGdldFdldExhYk5vdGVzRG9jeChpbnB1dERpcik7XG4gIGNvbnN0IHdldExhYk5vdGVzID0gYXdhaXQgcGFyc2VXZXRMYWJOb3Rlcyhub3Rlc0RvY3hQYXRoKTtcblxuICAvLyBBbHdheXMgd2lyZSB0aGUgcGFyc2VkIHdldF9sYWIgbm90ZXMgaW50byBzdGF0aWNfc25pcHBldHMuXG4gIC8vIFByZWZlciB2YWx1ZXMgZnJvbSB3ZXRfbGFiX2RhdGEuanNvbiBpZiBwcmVzZW50IChlZGl0ZWQgaW4gVUkpLCBvdGhlcndpc2UgdXNlIC5kb2N4XG4gIGlmICghc3RhdGljX3NuaXBwZXRzLndldF9sYWIpIHtcbiAgICAoc3RhdGljX3NuaXBwZXRzIGFzIGFueSkud2V0X2xhYiA9IHt9O1xuICB9XG4gIGNvbnN0IHdsID0gc3RhdGljX3NuaXBwZXRzLndldF9sYWIgYXMgYW55O1xuXG4gIHdsLnJuYV9pc29sYXRpb25fcWMgPSB3ZXRMYWJEYXRhLnJuYV9pc29sYXRpb25fcWMgfHwgd2V0TGFiTm90ZXMucm5hX2lzb2xhdGlvbl9xYztcbiAgd2wucm5hX2lzb2xhdGlvbl9xY19oZWFkZXIgPSB3ZXRMYWJEYXRhLnJuYV9pc29sYXRpb25fcWNfaGVhZGVyIHx8ICdJc29sYXRpb24gYW5kIFF1YW50aXRhdGl2ZSBhbmFseXNpcyBvZiBETkE6JztcbiAgd2wubGlicmFyeV9wcmVwYXJhdGlvbiA9IHdldExhYkRhdGEubGlicmFyeV9wcmVwYXJhdGlvbiB8fCB3ZXRMYWJOb3Rlcy5saWJyYXJ5X3ByZXBhcmF0aW9uO1xuICB3bC5saWJyYXJ5X3ByZXBhcmF0aW9uX2hlYWRlciA9IHdldExhYkRhdGEubGlicmFyeV9wcmVwYXJhdGlvbl9oZWFkZXIgfHwgJ1ByZXBhcmF0aW9uIG9mIExpYnJhcnk6JztcbiAgd2wuY2x1c3Rlcl9nZW5lcmF0aW9uID0gd2V0TGFiRGF0YS5jbHVzdGVyX2dlbmVyYXRpb24gfHwgd2V0TGFiTm90ZXMuY2x1c3Rlcl9nZW5lcmF0aW9uO1xuICB3bC5jbHVzdGVyX2dlbmVyYXRpb25faGVhZGVyID0gd2V0TGFiRGF0YS5jbHVzdGVyX2dlbmVyYXRpb25faGVhZGVyIHx8ICdDbHVzdGVyIEdlbmVyYXRpb24gYW5kIFNlcXVlbmNpbmc6JztcbiAgd2wubGlicmFyeV9xYyA9IHdldExhYkRhdGEubGlicmFyeV9xYyB8fCAnVGhlIGFtcGxpZmllZCBsaWJyYXJpZXMgd2VyZSBhbmFseXplZCBvbiBUYXBlU3RhdGlvbiA0MTUwIChBZ2lsZW50IFRlY2hub2xvZ2llcykgdXNpbmcgSGlnaCBTZW5zaXRpdml0eSBEMTAwMCBTY3JlZW5UYXBlXHUwMEFFIGFzIHBlciBtYW51ZmFjdHVyZXJcXCdzIGluc3RydWN0aW9ucy4nO1xuICB3bC5saWJyYXJ5X3FjX2hlYWRlciA9IHdldExhYkRhdGEubGlicmFyeV9xY19oZWFkZXIgfHwgJ1F1YW50aXR5IGFuZCBxdWFsaXR5IGNoZWNrIChRQykgb2YgbGlicmFyeSBvbiBBZ2lsZW50IFRhcGUgU3RhdGlvbiA0MTUwOic7XG4gIHdsLmNvbmNsdXNpb25zX2hlYWRlciA9IHdldExhYkRhdGEuY29uY2x1c2lvbnNfaGVhZGVyIHx8ICdDb25jbHVzaW9ucyc7XG5cbiAgLy8gUmVmZXJlbmNlIEdlbm9tZSBMaW5rIHNuaXBwZXQgc2V0dXAgd2lsbCBiZSBpbml0aWFsaXplZCBkeW5hbWljYWxseSBiZWxvdyBhZnRlciBzY2FubmluZy5cblxuICBjb25zdCByZWFkbWVEYXRhID0gaXNJbnRlcmltID8ge30gOiBhd2FpdCBwYXJzZVJlYWRtZShpbnB1dERpcik7XG4gIGNvbnN0IHByb2plY3RfZGV0YWlscyA9IGlzSW50ZXJpbSA/IHt9IDogYXdhaXQgZ2V0UHJvamVjdERldGFpbHMoaW5wdXREaXIpO1xuICBjb25zdCB3YXJuaW5ncyA9IGlzSW50ZXJpbSA/IFtdIDogYXdhaXQgdmFsaWRhdGVEZWxpdmVyYWJsZXNTdHJ1Y3R1cmUoaW5wdXREaXIsIGNvbmZpZyk7XG5cbiAgbGV0IHNhbXBsZXMgPSBhd2FpdCBnZXRTYW1wbGVzKGlucHV0RGlyLCBjb25maWcpO1xuICBsZXQgcXViaXRfZGF0YSA9IGF3YWl0IGdldFF1Yml0RGF0YShpbnB1dERpciwgc2FtcGxlcyk7XG5cbiAgLy8gRm9yIGludGVyaW0sIGF1dG8tZGV0ZWN0IHNhbXBsZXMgbGlzdCBmcm9tIFF1Yml0IHNoZWV0IGlmIG5vdCBvdGhlcndpc2UgZm91bmRcbiAgaWYgKHNhbXBsZXMubGVuZ3RoID09PSAwICYmIHF1Yml0X2RhdGEubGVuZ3RoID4gMCkge1xuICAgIHNhbXBsZXMgPSBxdWJpdF9kYXRhLm1hcCgocSkgPT4gcS5zYW1wbGVfaWQpO1xuICB9XG4gIGNvbnN0IHNhbXBsZV9jb3VudCA9IHNhbXBsZXMubGVuZ3RoO1xuXG4gIGNvbnN0IGxpYnJhcnlfc2l6ZXMgPSBhd2FpdCBnZXRMaWJyYXJ5U2l6ZXMoaW5wdXREaXIsIHNhbXBsZXMsIHNhbXBsZV9jb3VudCk7XG5cbiAgLy8gQXV0by1kaXNjb3ZlciB3ZXQgbGFiIGZpbGVzIGlmIHdldF9sYWJfZGF0YS5qc29uIGlzIG1pc3NpbmdcbiAgbGV0IGdlbF9pbWFnZV9zcmMgPSB3ZXRMYWJEYXRhLmdlbF9pbWFnZV9zcmMgfHwgJyc7XG4gIGlmICghZ2VsX2ltYWdlX3NyYykge1xuICAgIGNvbnN0IGZpbGVzID0gYXdhaXQgZnMucmVhZGRpcihpbnB1dERpcikuY2F0Y2goKCkgPT4gW10pO1xuICAgIGNvbnN0IGdlbEltZyA9IGZpbGVzLmZpbmQoZiA9PiB7XG4gICAgICBjb25zdCBuYW1lID0gZi50b0xvd2VyQ2FzZSgpO1xuICAgICAgcmV0dXJuIG5hbWUuaW5jbHVkZXMoJ2dlbCcpIHx8IG5hbWUuaW5jbHVkZXMoJ2FnYXJvc2UnKSB8fCBuYW1lLmluY2x1ZGVzKCdybmFfcWMnKSB8fCAobmFtZS5pbmNsdWRlcygnMjYwMCcpICYmICFuYW1lLmluY2x1ZGVzKCd0YXBlJykpO1xuICAgIH0pO1xuICAgIGlmIChnZWxJbWcpIGdlbF9pbWFnZV9zcmMgPSBwYXRoLmpvaW4oaW5wdXREaXIsIGdlbEltZyk7XG4gIH1cblxuICBsZXQgZ2VsX2ltYWdlX3NyYzIgPSB3ZXRMYWJEYXRhLmdlbF9pbWFnZV9zcmMyIHx8ICcnO1xuICBpZiAoIWdlbF9pbWFnZV9zcmMyKSB7XG4gICAgY29uc3QgZmlsZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGlucHV0RGlyKS5jYXRjaCgoKSA9PiBbXSk7XG4gICAgY29uc3QgZ2VsSW1ncyA9IGZpbGVzLmZpbHRlcihmID0+IHtcbiAgICAgIGNvbnN0IG5hbWUgPSBmLnRvTG93ZXJDYXNlKCk7XG4gICAgICByZXR1cm4gbmFtZS5pbmNsdWRlcygnZ2VsJykgfHwgbmFtZS5pbmNsdWRlcygnYWdhcm9zZScpIHx8IG5hbWUuaW5jbHVkZXMoJ3JuYV9xYycpIHx8IChuYW1lLmluY2x1ZGVzKCcyNjAwJykgJiYgIW5hbWUuaW5jbHVkZXMoJ3RhcGUnKSk7XG4gICAgfSk7XG4gICAgaWYgKGdlbEltZ3MubGVuZ3RoID4gMSkge1xuICAgICAgY29uc3Qgc2Vjb25kR2VsSW1nID0gZ2VsSW1ncy5maW5kKGYgPT4gcGF0aC5qb2luKGlucHV0RGlyLCBmKSAhPT0gZ2VsX2ltYWdlX3NyYyk7XG4gICAgICBpZiAoc2Vjb25kR2VsSW1nKSBnZWxfaW1hZ2Vfc3JjMiA9IHBhdGguam9pbihpbnB1dERpciwgc2Vjb25kR2VsSW1nKTtcbiAgICB9XG4gIH1cblxuICBsZXQgbGFuZV9tYXBwaW5nID0gd2V0TGFiRGF0YS5sYW5lX21hcHBpbmcgfHwgbnVsbDtcbiAgaWYgKGxhbmVfbWFwcGluZyAmJiAoIWxhbmVfbWFwcGluZy5yb3dzIHx8IGxhbmVfbWFwcGluZy5yb3dzLmxlbmd0aCA9PT0gMCkpIHtcbiAgICBsYW5lX21hcHBpbmcgPSBudWxsO1xuICB9XG4gIGlmICghbGFuZV9tYXBwaW5nKSB7XG4gICAgY29uc3QgZmlsZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGlucHV0RGlyKS5jYXRjaCgoKSA9PiBbXSk7XG4gICAgY29uc3QgbGFuZUZpbGUgPSBmaWxlcy5maW5kKGYgPT4ge1xuICAgICAgY29uc3QgbmFtZSA9IGYudG9Mb3dlckNhc2UoKTtcbiAgICAgIHJldHVybiBuYW1lLmluY2x1ZGVzKCdsYW5lJyk7XG4gICAgfSk7XG4gICAgaWYgKGxhbmVGaWxlKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBmaWxlUGF0aCA9IHBhdGguam9pbihpbnB1dERpciwgbGFuZUZpbGUpO1xuICAgICAgICBjb25zdCByb3dzID0gYXdhaXQgcmVhZEV4Y2VsUm93cyhmaWxlUGF0aCk7XG4gICAgICAgIGNvbnN0IGxhbmVzOiB7IGxhbmU6IHN0cmluZzsgc2FtcGxlOiBzdHJpbmcgfVtdID0gW107XG4gICAgICAgIGZvciAoY29uc3Qgcm93IG9mIHJvd3MpIHtcbiAgICAgICAgICBjb25zdCBrZXlzID0gT2JqZWN0LmtleXMocm93KTtcbiAgICAgICAgICBjb25zdCBsYW5lS2V5cyA9IGtleXMuZmlsdGVyKGsgPT4gay50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdsYW5lJykpLnNvcnQoKTtcbiAgICAgICAgICBjb25zdCBzYW1wbGVLZXlzID0ga2V5cy5maWx0ZXIoayA9PiBrLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ3NhbXBsZScpIHx8IGsudG9Mb3dlckNhc2UoKS5pbmNsdWRlcygnbmFtZScpKS5zb3J0KCk7XG4gICAgICAgICAgY29uc3QgcGFpcnNDb3VudCA9IE1hdGgubWluKGxhbmVLZXlzLmxlbmd0aCwgc2FtcGxlS2V5cy5sZW5ndGgpO1xuICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGFpcnNDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBsYW5lVmFsID0gcm93W2xhbmVLZXlzW2ldXTtcbiAgICAgICAgICAgIGNvbnN0IHNhbXBsZVZhbCA9IHJvd1tzYW1wbGVLZXlzW2ldXTtcbiAgICAgICAgICAgIGlmIChsYW5lVmFsICE9PSB1bmRlZmluZWQgJiYgbGFuZVZhbCAhPT0gbnVsbCAmJiBsYW5lVmFsICE9PSAnJykge1xuICAgICAgICAgICAgICBsYW5lcy5wdXNoKHtcbiAgICAgICAgICAgICAgICBsYW5lOiBTdHJpbmcobGFuZVZhbCkudHJpbSgpLFxuICAgICAgICAgICAgICAgIHNhbXBsZTogc2FtcGxlVmFsID8gU3RyaW5nKHNhbXBsZVZhbCkudHJpbSgpIDogJydcbiAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGxhbmVzLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgICAgICBjb25zdCBuYSA9IHBhcnNlSW50KGEubGFuZSwgMTApO1xuICAgICAgICAgIGNvbnN0IG5iID0gcGFyc2VJbnQoYi5sYW5lLCAxMCk7XG4gICAgICAgICAgaWYgKCFpc05hTihuYSkgJiYgIWlzTmFOKG5iKSkgcmV0dXJuIG5hIC0gbmI7XG4gICAgICAgICAgcmV0dXJuIGEubGFuZS5sb2NhbGVDb21wYXJlKGIubGFuZSk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IGhlYWRlcnMgPSBbJ0xhbmUgSUQnLCAnU2FtcGxlIE5hbWUnXTtcbiAgICAgICAgY29uc3QgZ3JpZFJvd3M6IHN0cmluZ1tdW10gPSBsYW5lcy5tYXAoaXRlbSA9PiBbaXRlbS5sYW5lLCBpdGVtLnNhbXBsZV0pO1xuICAgICAgICBsYW5lX21hcHBpbmcgPSB7IGhlYWRlcnMsIHJvd3M6IGdyaWRSb3dzIH07XG4gICAgICB9IGNhdGNoIHsgfVxuICAgIH1cbiAgfVxuXG4gIGxldCB0YXBlc3RhdGlvbl9pbWFnZXMgPSB3ZXRMYWJEYXRhLnRhcGVzdGF0aW9uX2ltYWdlcyB8fCBbXTtcbiAgaWYgKHRhcGVzdGF0aW9uX2ltYWdlcy5sZW5ndGggPT09IDApIHtcbiAgICBjb25zdCBmaWxlcyA9IGF3YWl0IGZzLnJlYWRkaXIoaW5wdXREaXIpLmNhdGNoKCgpID0+IFtdKTtcbiAgICBjb25zdCB0YXBlSW1hZ2VzID0gZmlsZXNcbiAgICAgIC5maWx0ZXIoZiA9PiB7XG4gICAgICAgIGNvbnN0IG5hbWUgPSBmLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIHJldHVybiAvXFwuKHBuZ3xqcGd8anBlZykkL2kudGVzdChmKSAmJiAobmFtZS5pbmNsdWRlcygndGFwZXN0YXRpb24nKSB8fCBuYW1lLmluY2x1ZGVzKCdwcm9maWxlJykgfHwgbmFtZS5pbmNsdWRlcygnc2l6ZV9kaXN0JykgfHwgbmFtZS5pbmNsdWRlcygndGFwZScpKTtcbiAgICAgIH0pXG4gICAgICAubWFwKGYgPT4gcGF0aC5qb2luKGlucHV0RGlyLCBmKSlcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBhLmxvY2FsZUNvbXBhcmUoYikpO1xuXG4gICAgdGFwZXN0YXRpb25faW1hZ2VzID0gdGFwZUltYWdlcy5tYXAoKHAsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgc0lkID0gc2FtcGxlc1tpZHhdIHx8IGBTYW1wbGUgJHtpZHggKyAxfWA7XG4gICAgICBsZXQgc3JjID0gcDtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChmcy5leGlzdHNTeW5jKHApKSB7XG4gICAgICAgICAgY29uc3QgZXh0ID0gcGF0aC5leHRuYW1lKHApLnRvTG93ZXJDYXNlKCkuc3Vic3RyaW5nKDEpIHx8ICdwbmcnO1xuICAgICAgICAgIGNvbnN0IGJhc2U2NCA9IGZzLnJlYWRGaWxlU3luYyhwKS50b1N0cmluZygnYmFzZTY0Jyk7XG4gICAgICAgICAgc3JjID0gYGRhdGE6aW1hZ2UvJHtleHR9O2Jhc2U2NCwke2Jhc2U2NH1gO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7fVxuICAgICAgcmV0dXJuIHsgc2FtcGxlX2lkOiBzSWQsIHNyYyB9O1xuICAgIH0pO1xuICB9XG5cbiAgbGV0IHNlcXVlbmNpbmdfc3RhdHM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiA9IFtdO1xuICBsZXQgcmVmX3N0YXRzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuICBsZXQgdG90YWxfZ2VuZXMgPSAwO1xuICBsZXQgbWFwcGluZ19zdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+ID0gW107XG4gIGxldCBhc3NlbWJseV9zdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+ID0gW107XG4gIGxldCB0b3RhbF90cmFuc2NyaXB0cyA9IDA7XG4gIGxldCBtZWFuX3RyYW5zY3JpcHRfc2l6ZSA9IDA7XG4gIGxldCBkaWZmX2V4cHJfc3RhdHM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiA9IFtdO1xuICBsZXQgZGdlX2NoYXJ0X2xhYmVsczogc3RyaW5nW10gPSBbXTtcbiAgbGV0IGRnZV9jaGFydF91cDogbnVtYmVyW10gPSBbXTtcbiAgbGV0IGRnZV9jaGFydF9kb3duOiBudW1iZXJbXSA9IFtdO1xuICBsZXQgZGdlX2ZpZ3VyZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiA9IFtdO1xuICBsZXQgcGF0aHdheV9zdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+ID0gW107XG4gIGxldCBnb19kaXN0cmlidXRpb246IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiA9IFtdO1xuICBsZXQgZGdlX2NvbXBhcmlzb25fdGFibGU6IFRhYmxlRGF0YSA9IHsgaGVhZGVyczogW10sIHJvd3M6IFtdIH07XG4gIGxldCByYXdfc2VxdWVuY2luZ190YWJsZTogVGFibGVEYXRhID0geyBoZWFkZXJzOiBbXSwgcm93czogW10gfTtcbiAgbGV0IGRnZV9ncm91cF90YWJsZTogVGFibGVEYXRhID0geyBoZWFkZXJzOiBbXSwgcm93czogW10gfTtcbiAgbGV0IGZ1bmNfYXNzZXRzOiBSZWNvcmQ8c3RyaW5nLCBhbnk+ID0ge1xuICAgIGdvX3Jlc3VsdHNfeGxzeDogJycsXG4gICAga2VnZ19yZXN1bHRzX3hsc3g6ICcnLFxuICAgIGdvX3Jlc3VsdHNfcHJldmlldzogW10sXG4gICAga2VnZ19yZXN1bHRzX3ByZXZpZXc6IFtdLFxuICAgIGtlZ2dfcGF0aHdheV9pbWFnZV9zcmM6ICcnLFxuICAgIGVucmljaG1lbnRfaW1hZ2Vfc3JjOiAnJyxcbiAgICBiYXJwbG90X2ltYWdlX3NyYzogJycsXG4gICAgZG90cGxvdF9pbWFnZV9zcmM6ICcnLFxuICAgIGVucmljaG1lbnRfcGxvdHM6IFtdXG4gIH07XG4gIGxldCBkZWxpdmVyYWJsZXNfdHJlZSA9ICcnO1xuICBsZXQgcWNfaXNzdWVzOiBzdHJpbmdbXSA9IFtdO1xuICBsZXQgcGNhX3Bsb3RzOiBBcnJheTx7IHNyYzogc3RyaW5nOyB0aXRsZTogc3RyaW5nIH0+ID0gW107XG4gIGxldCBjb3JyZWxhdGlvbl9wbG90czogQXJyYXk8eyBzcmM6IHN0cmluZzsgdGl0bGU6IHN0cmluZyB9PiA9IFtdO1xuXG4gIGlmICghaXNJbnRlcmltKSB7XG4gICAgc2VxdWVuY2luZ19zdGF0cyA9IGF3YWl0IGdldFNlcXVlbmNpbmdTdGF0cyhpbnB1dERpciwgY29uZmlnKTtcbiAgICByYXdfc2VxdWVuY2luZ190YWJsZSA9IGF3YWl0IGdldFJhd1NlcXVlbmNpbmdUYWJsZShpbnB1dERpcik7XG4gICAgcmVmX3N0YXRzID0gYXdhaXQgZ2V0UmVmZXJlbmNlU3RhdHMoaW5wdXREaXIsIG1ldGFkYXRhT3ZlcnJpZGUpO1xuICAgIHRvdGFsX2dlbmVzID0gKHJlZl9zdGF0cz8udG90YWxfZ2VuZXMgYXMgbnVtYmVyKSB8fCAwO1xuXG4gICAgbWFwcGluZ19zdGF0cyA9IGF3YWl0IGdldE1hcHBpbmdTdGF0cyhpbnB1dERpciwgY29uZmlnKTtcbiAgICBhc3NlbWJseV9zdGF0cyA9IGF3YWl0IGdldEFzc2VtYmx5U3RhdHMoaW5wdXREaXIsIGNvbmZpZyk7XG4gICAgY29uc3QgbWVyZ2VkID0gYXNzZW1ibHlfc3RhdHMuZmluZCgocykgPT4gU3RyaW5nKHMuc2FtcGxlKS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdtZXJnZWQnKSk7XG4gICAgdG90YWxfdHJhbnNjcmlwdHMgPSBOdW1iZXIobWVyZ2VkPy5udW1fdHJhbnNjcmlwdHMpIHx8IDA7XG4gICAgbWVhbl90cmFuc2NyaXB0X3NpemUgPSBOdW1iZXIobWVyZ2VkPy5tZWFuX3NpemUpIHx8IDA7XG5cbiAgICBjb25zdCBkZ2VUaHJlc2hvbGRzID0ge1xuICAgICAgZmRyOiAobWV0YWRhdGFPdmVycmlkZT8uZmRyIGFzIG51bWJlcikgfHwgY29uZmlnLmRnZV90aHJlc2hvbGRzLmZkcixcbiAgICAgIGxvZzJmYzogKG1ldGFkYXRhT3ZlcnJpZGU/LmxvZzJmYyBhcyBudW1iZXIpIHx8IGNvbmZpZy5kZ2VfdGhyZXNob2xkcy5sb2cyZmNcbiAgICB9O1xuXG4gICAgY29uc3QgZGdlRGF0YSA9IGF3YWl0IGdldERHRUNvbWJpbmVkRGF0YShpbnB1dERpciwgZGdlVGhyZXNob2xkcyk7XG4gICAgZGlmZl9leHByX3N0YXRzID0gZGdlRGF0YS5zdGF0cztcbiAgICBkZ2VfY2hhcnRfbGFiZWxzID0gZGdlRGF0YS5sYWJlbHM7XG4gICAgZGdlX2NoYXJ0X3VwID0gZGdlRGF0YS51cF9jb3VudHM7XG4gICAgZGdlX2NoYXJ0X2Rvd24gPSBkZ2VEYXRhLmRvd25fY291bnRzO1xuICAgIGRnZV9maWd1cmVzID0gZGdlRGF0YS5maWd1cmVzO1xuXG4gICAgcGF0aHdheV9zdGF0cyA9IGF3YWl0IGdldFBhdGh3YXlTdGF0cyhpbnB1dERpciwgY29uZmlnKTtcbiAgICBnb19kaXN0cmlidXRpb24gPSBhd2FpdCBnZXRHT0Rpc3RyaWJ1dGlvbihpbnB1dERpcik7XG5cbiAgICBjb25zdCB0YWJsZXMgPSBhd2FpdCBnZXRER0VDb21wYXJpc29uVGFibGVzKGlucHV0RGlyLCBzdGF0aWNfc25pcHBldHMsIG1ldGFkYXRhT3ZlcnJpZGUpO1xuICAgIGRnZV9jb21wYXJpc29uX3RhYmxlID0gdGFibGVzLmRnZV9jb21wYXJpc29uX3RhYmxlO1xuICAgIGRnZV9ncm91cF90YWJsZSA9IHRhYmxlcy5kZ2VfZ3JvdXBfdGFibGU7XG5cbiAgICBmdW5jX2Fzc2V0cyA9IGF3YWl0IGV4dHJhY3RGdW5jdGlvbmFsQXNzZXRzKGlucHV0RGlyKTtcbiAgICBjb25zdCBwY2FDb3JyID0gYXdhaXQgZXh0cmFjdFBjYUFuZENvcnJlbGF0aW9uQXNzZXRzKGlucHV0RGlyKTtcbiAgICBwY2FfcGxvdHMgPSBwY2FDb3JyLnBjYV9wbG90cztcbiAgICBjb3JyZWxhdGlvbl9wbG90cyA9IHBjYUNvcnIuY29ycmVsYXRpb25fcGxvdHM7XG4gICAgY29uc29sZS5sb2coY2hhbGsuY3lhbihgICAgIFtTdGF0cyBEZWJ1Z10gc2VxdWVuY2luZ19zdGF0cyBjb3VudDogJHtzZXF1ZW5jaW5nX3N0YXRzLmxlbmd0aH1gKSk7XG4gICAgY29uc29sZS5sb2coY2hhbGsuY3lhbihgICAgIFtTdGF0cyBEZWJ1Z10gbWFwcGluZ19zdGF0cyBjb3VudDogJHttYXBwaW5nX3N0YXRzLmxlbmd0aH1gKSk7XG4gICAgY29uc29sZS5sb2coY2hhbGsuY3lhbihgICAgIFtTdGF0cyBEZWJ1Z10gYXNzZW1ibHlfc3RhdHMgY291bnQ6ICR7YXNzZW1ibHlfc3RhdHMubGVuZ3RofWApKTtcbiAgICBjb25zb2xlLmxvZyhjaGFsay5jeWFuKGAgICAgW1N0YXRzIERlYnVnXSBkaWZmX2V4cHJfc3RhdHMgY291bnQ6ICR7ZGlmZl9leHByX3N0YXRzLmxlbmd0aH1gKSk7XG4gICAgY29uc29sZS5sb2coY2hhbGsuY3lhbihgICAgIFtTdGF0cyBEZWJ1Z10gZGdlX2ZpZ3VyZXMgY291bnQ6ICR7ZGdlX2ZpZ3VyZXMubGVuZ3RofWApKTtcbiAgICBkZWxpdmVyYWJsZXNfdHJlZSA9IGF3YWl0IGdldERlbGl2ZXJhYmxlc1RyZWUoaW5wdXREaXIpO1xuICAgIHFjX2lzc3VlcyA9IHJ1blFjQ2hlY2tzKHNlcXVlbmNpbmdfc3RhdHMsIG1hcHBpbmdfc3RhdHMsIGNvbmZpZyk7XG4gIH1cblxuICBjb25zdCBjb21wb25lbnRzRGlyID0gZ2V0Q29tcG9uZW50c0RpcigpO1xuICBjb25zdCBnZmZjb21wYXJlX2NvZGVzX3NyYyA9IGlzSW50ZXJpbSA/ICcnIDogYXdhaXQgZmluZENvbXBvbmVudEFzc2V0KGNvbXBvbmVudHNEaXIsICdnZmZjb21wYXJlX2NvZGVzLnBuZycpO1xuICBjb25zdCBlZGdlUldvcmtmbG93ID0gcGF0aC5qb2luKGdldEFzc2V0c0RpcigpLCAnd29ya2Zsb3dlZGdlci5qcGcnKTtcbiAgY29uc3Qgd29ya2Zsb3dfZmlndXJlX3NyYyA9IGlzSW50ZXJpbSA/ICcnIDogKFxuICAgIChpc0VkZ2VSICYmIGF3YWl0IGZzLnBhdGhFeGlzdHMoZWRnZVJXb3JrZmxvdykpXG4gICAgICA/IGVkZ2VSV29ya2Zsb3dcbiAgICAgIDogYXdhaXQgZmluZENvbXBvbmVudEFzc2V0KGNvbXBvbmVudHNEaXIsIFsnd29ya2Zsb3cucG5nJywgJ3dvcmtmbG93LnN2ZyddKVxuICApO1xuICBjb25zdCBzdHJpbmd0aWVfbWVyZ2VfZmlndXJlX3NyYyA9IGlzSW50ZXJpbSA/ICcnIDogYXdhaXQgZmluZENvbXBvbmVudEFzc2V0KGNvbXBvbmVudHNEaXIsICdzdHJpbmd0aWVfbWVyZ2VfaWxsdXN0cmF0aW9uLnN2ZycpO1xuICBjb25zdCBpc29mb3Jtc19maWd1cmVfc3JjID0gaXNJbnRlcmltID8gJycgOiBhd2FpdCBmaW5kQ29tcG9uZW50QXNzZXQoY29tcG9uZW50c0RpciwgJ2lzb2Zvcm1zLnBuZycpO1xuICBjb25zdCBwYXRod2F5X2V4X2ZpZ3VyZV9zcmMgPSBpc0ludGVyaW0gPyAnJyA6IGF3YWl0IGZpbmRDb21wb25lbnRBc3NldChjb21wb25lbnRzRGlyLCAncGF0aHdheV9leC5wbmcnKTtcblxuICBjb25zdCBsb2dvRGVmYXVsdCA9IHBhdGguam9pbihnZXRBc3NldHNEaXIoKSwgJ2xvZ28ucG5nJyk7XG4gIGNvbnN0IGxvZ29fcGF0aCA9XG4gICAgKG1ldGFkYXRhT3ZlcnJpZGU/LmxvZ28gYXMgc3RyaW5nKSB8fFxuICAgICgoYXdhaXQgZnMucGF0aEV4aXN0cyhsb2dvRGVmYXVsdCkpID8gbG9nb0RlZmF1bHQgOiAnJyk7XG5cbiAgY29uc3QgdW5pcGF0aERlZmF1bHQgPSBwYXRoLmpvaW4oZ2V0QXNzZXRzRGlyKCksICd1bmlwYXRoLnBuZycpO1xuICBjb25zdCB1bmlwYXRoX2xvZ29fcGF0aCA9IChhd2FpdCBmcy5wYXRoRXhpc3RzKHVuaXBhdGhEZWZhdWx0KSkgPyB1bmlwYXRoRGVmYXVsdCA6ICcnO1xuXG4gIGNvbnN0IHJlZmVyZW5jZV9vcmdhbmlzbSA9IGlzSW50ZXJpbSA/ICcnIDogKFxuICAgIChyZWZfc3RhdHM/Lm9yZ2FuaXNtIGFzIHN0cmluZyAmJiByZWZfc3RhdHMub3JnYW5pc20gIT09ICdSZWZlcmVuY2Ugb3JnYW5pc20nKSA/IChyZWZfc3RhdHMub3JnYW5pc20gYXMgc3RyaW5nKSA6XG4gICAgKChtZXRhZGF0YU92ZXJyaWRlPy5yZWZlcmVuY2Vfb3JnYW5pc20gYXMgc3RyaW5nKSB8fFxuICAgICAobWV0YWRhdGFPdmVycmlkZT8ub3JnYW5pc20gYXMgc3RyaW5nKSB8fFxuICAgICAocHJvamVjdF9kZXRhaWxzLnJlZmVyZW5jZV9vcmdhbmlzbSBhcyBzdHJpbmcpIHx8XG4gICAgIChyZWFkbWVEYXRhLnJlZmVyZW5jZV9vcmdhbmlzbSBhcyBzdHJpbmcpIHx8XG4gICAgICh3ZXRMYWJEYXRhLnJlZmVyZW5jZV9vcmdhbmlzbSBhcyBzdHJpbmcpIHx8XG4gICAgICdSZWZlcmVuY2UgT3JnYW5pc20nKVxuICApO1xuXG4gIC8vIE9OTFkgZmV0Y2ggcmVmTGluayBmcm9tIDAyX3JlZmVyZW5jZV9nZW5vbWVfYW5kX2dmZi9SZWFkbWUudHh0IG9yIENMSSBtZXRhZGF0YSBvdmVycmlkZS5cbiAgLy8gQ29tcGxldGVseSBpZ25vcmUgd2V0TGFiRGF0YS5yZWZfZ2Vub21lX2xpbmsgYW5kIGxlZ2FjeSBkZWZhdWx0IFVSTHMuXG4gIGNvbnN0IHJlZkxpbmsgPSAocmVmX3N0YXRzPy5yZWZfZ2Vub21lX2xpbmsgYXMgc3RyaW5nKSB8fFxuICAgIChtZXRhZGF0YU92ZXJyaWRlPy5yZWZfZ2Vub21lX2xpbmsgYXMgc3RyaW5nKSB8fFxuICAgIChwcm9qZWN0X2RldGFpbHMucmVmX2dlbm9tZV9saW5rIGFzIHN0cmluZykgfHxcbiAgICAocmVhZG1lRGF0YS5yZWZfZ2Vub21lX2xpbmsgYXMgc3RyaW5nKSB8fFxuICAgICcnO1xuXG4gIGlmICghc3RhdGljX3NuaXBwZXRzLnJlZmVyZW5jZSkge1xuICAgIChzdGF0aWNfc25pcHBldHMgYXMgYW55KS5yZWZlcmVuY2UgPSB7fTtcbiAgfVxuXG4gIGNvbnN0IGxpbmtIdG1sID0gcmVmTGluayBcbiAgICA/IGBkb3dubG9hZGVkIGZyb20gPGEgaHJlZj1cIiR7cmVmTGlua31cIiB0YXJnZXQ9XCJfYmxhbmtcIiByZWw9XCJub29wZW5lciBub3JlZmVycmVyXCIgY2xhc3M9XCJnZW5vbWUtbGlua1wiPiR7cmVmTGlua308L2E+YFxuICAgIDogYHVzZWRgO1xuXG4gIChzdGF0aWNfc25pcHBldHMucmVmZXJlbmNlIGFzIGFueSkuZ2Vub21lX3NvdXJjZSA9IGBCYXNlZCBvbiBpbmZvcm1hdGlvbiByZWNlaXZlZCBmcm9tIGNsaWVudCwgdGhlIHJlZmVyZW5jZSBnZW5vbWUgb2YgPHN0cm9uZz4ke3JlZmVyZW5jZV9vcmdhbmlzbX08L3N0cm9uZz4gd2FzICR7bGlua0h0bWx9IGFuZCBjb25zaWRlcmVkIGZvciBhbmFseXNpcy5gO1xuXG4gIHJldHVybiB7XG4gICAgcHJvamVjdF9pZDpcbiAgICAgIChtZXRhZGF0YU92ZXJyaWRlPy5wcm9qZWN0SWQgYXMgc3RyaW5nKSB8fFxuICAgICAgd2V0TGFiRGF0YS5wcm9qZWN0X2lkIHx8XG4gICAgICBwcm9qZWN0X2RldGFpbHMucHJvamVjdF9pZCB8fFxuICAgICAgcmVhZG1lRGF0YS5wcm9qZWN0X2lkIHx8XG4gICAgICBwYXRoLmJhc2VuYW1lKGlucHV0RGlyKSxcbiAgICByZXBvcnRfZGF0ZTpcbiAgICAgIChtZXRhZGF0YU92ZXJyaWRlPy5yZXBvcnRfZGF0ZSBhcyBzdHJpbmcpIHx8XG4gICAgICAobWV0YWRhdGFPdmVycmlkZT8uZGF0ZSBhcyBzdHJpbmcpIHx8XG4gICAgICAod2V0TGFiRGF0YS5yZXBvcnRfZGF0ZSBhcyBzdHJpbmcpIHx8XG4gICAgICAod2V0TGFiRGF0YS5kYXRlIGFzIHN0cmluZykgfHxcbiAgICAgICh3ZXRMYWJEYXRhLnJlcG9ydERhdGUgYXMgc3RyaW5nKSB8fFxuICAgICAgKHdldExhYkRhdGEucHJvamVjdF9kYXRlIGFzIHN0cmluZykgfHxcbiAgICAgICh3ZXRMYWJEYXRhLkRhdGUgYXMgc3RyaW5nKSB8fFxuICAgICAgKHByb2plY3RfZGV0YWlscy5yZXBvcnRfZGF0ZSBhcyBzdHJpbmcpIHx8XG4gICAgICAocHJvamVjdF9kZXRhaWxzLmRhdGUgYXMgc3RyaW5nKSB8fFxuICAgICAgKHJlYWRtZURhdGEucmVwb3J0X2RhdGUgYXMgc3RyaW5nKSB8fFxuICAgICAgKHJlYWRtZURhdGEuZGF0ZSBhcyBzdHJpbmcpIHx8XG4gICAgICBuZXcgRGF0ZSgpLnRvTG9jYWxlRGF0ZVN0cmluZygpLFxuICAgIGNsaWVudF9uYW1lOlxuICAgICAgKG1ldGFkYXRhT3ZlcnJpZGU/LmNsaWVudF9uYW1lIGFzIHN0cmluZykgfHxcbiAgICAgIChtZXRhZGF0YU92ZXJyaWRlPy5jbGllbnROYW1lIGFzIHN0cmluZykgfHxcbiAgICAgIHdldExhYkRhdGEuY2xpZW50X25hbWUgfHxcbiAgICAgIHByb2plY3RfZGV0YWlscy5jbGllbnRfbmFtZSB8fFxuICAgICAgJ1Vua25vd24nLFxuICAgIGNsaWVudF9vcmc6IChtZXRhZGF0YU92ZXJyaWRlPy5jbGllbnRfb3JnIGFzIHN0cmluZykgfHwgd2V0TGFiRGF0YS5jbGllbnRfb3JnIHx8IHByb2plY3RfZGV0YWlscy5jbGllbnRfb3JnIHx8ICdVbmtub3duJyxcbiAgICBwcm9qZWN0X3BpOlxuICAgICAgKG1ldGFkYXRhT3ZlcnJpZGU/LnBpTmFtZSBhcyBzdHJpbmcpIHx8XG4gICAgICB3ZXRMYWJEYXRhLnByb2plY3RfcGkgfHxcbiAgICAgIHByb2plY3RfZGV0YWlscy5wcm9qZWN0X3BpIHx8XG4gICAgICByZWFkbWVEYXRhLnByb2plY3RfcGkgfHxcbiAgICAgICcnLFxuICAgIHN1Ym1pdHRlZF90bzogd2V0TGFiRGF0YS5zdWJtaXR0ZWRfdG8gfHwgKG1ldGFkYXRhT3ZlcnJpZGU/LnN1Ym1pdHRlZF90byBhcyBzdHJpbmcpIHx8ICdEci4gQW1pdCBHdXB0YScsXG4gICAgcmVmX2dlbm9tZV9saW5rOiByZWZMaW5rLFxuICAgIGFwcGxpY2F0aW9uOiB3ZXRMYWJEYXRhLmFwcGxpY2F0aW9uIHx8IHByb2plY3RfZGV0YWlscy5hcHBsaWNhdGlvbiB8fCByZWFkbWVEYXRhLmFwcGxpY2F0aW9uIHx8ICcnLFxuICAgIG5vX29mX3NhbXBsZXM6IHdldExhYkRhdGEubm9fb2Zfc2FtcGxlcyB8fCBwcm9qZWN0X2RldGFpbHMubm9fb2Zfc2FtcGxlcyB8fCByZWFkbWVEYXRhLm5vX29mX3NhbXBsZXMgfHwgU3RyaW5nKHNhbXBsZV9jb3VudCksXG4gICAgc2FtcGxlX2NvdW50OiB3ZXRMYWJEYXRhLnNhbXBsZV9jb3VudCAhPT0gdW5kZWZpbmVkXG4gICAgICA/IE51bWJlcih3ZXRMYWJEYXRhLnNhbXBsZV9jb3VudClcbiAgICAgIDogKHdldExhYkRhdGEubm9fb2Zfc2FtcGxlcyAhPT0gdW5kZWZpbmVkICYmICFpc05hTihOdW1iZXIod2V0TGFiRGF0YS5ub19vZl9zYW1wbGVzKSlcbiAgICAgICAgPyBOdW1iZXIod2V0TGFiRGF0YS5ub19vZl9zYW1wbGVzKVxuICAgICAgICA6IHNhbXBsZV9jb3VudCksXG4gICAgc2FtcGxlczogKHdldExhYkRhdGEuc2FtcGxlcyAmJiB3ZXRMYWJEYXRhLnNhbXBsZXMubGVuZ3RoID4gMCkgPyB3ZXRMYWJEYXRhLnNhbXBsZXMgOiBzYW1wbGVzLFxuICAgIHF1Yml0X2RhdGE6ICgoKSA9PiB7XG4gICAgICBpZiAod2V0TGFiRGF0YS5xdWJpdF9kYXRhKSB7XG4gICAgICAgIGlmICh3ZXRMYWJEYXRhLnF1Yml0X2RhdGEuaGVhZGVycyAmJiB3ZXRMYWJEYXRhLnF1Yml0X2RhdGEucm93cykge1xuICAgICAgICAgIHJldHVybiB3ZXRMYWJEYXRhLnF1Yml0X2RhdGE7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkod2V0TGFiRGF0YS5xdWJpdF9kYXRhKSAmJiB3ZXRMYWJEYXRhLnF1Yml0X2RhdGEubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNvbnN0IHNhdmVkSGFzRGF0YSA9IHdldExhYkRhdGEucXViaXRfZGF0YS5zb21lKChxOiBhbnkpID0+IHEuY29uYyAhPT0gJ04vQScgJiYgcS5jb25jICE9PSAnJyk7XG4gICAgICAgICAgY29uc3QgcGFyc2VkSGFzRGF0YSA9IHF1Yml0X2RhdGEgJiYgcXViaXRfZGF0YS5sZW5ndGggPiAwICYmIHF1Yml0X2RhdGEuc29tZSgocTogYW55KSA9PiBxLmNvbmMgIT09ICdOL0EnICYmIHEuY29uYyAhPT0gJycpO1xuICAgICAgICAgIGlmICghc2F2ZWRIYXNEYXRhICYmIHBhcnNlZEhhc0RhdGEpIHtcbiAgICAgICAgICAgIHJldHVybiBxdWJpdF9kYXRhO1xuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm4gd2V0TGFiRGF0YS5xdWJpdF9kYXRhLm1hcCgoc2F2ZWRSb3c6IGFueSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgcGFyc2VkUm93ID0gcXViaXRfZGF0YS5maW5kKChwKSA9PiBwLnNhbXBsZV9pZC50b0xvd2VyQ2FzZSgpID09PSBzYXZlZFJvdy5zYW1wbGVfaWQudG9Mb3dlckNhc2UoKSk7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICBzYW1wbGVfaWQ6IHNhdmVkUm93LnNhbXBsZV9pZCxcbiAgICAgICAgICAgICAgY29uYzogKHNhdmVkUm93LmNvbmMgPT09ICdOL0EnIHx8IHNhdmVkUm93LmNvbmMgPT09ICcnKSAmJiBwYXJzZWRSb3cgJiYgcGFyc2VkUm93LmNvbmMgIT09ICdOL0EnID8gcGFyc2VkUm93LmNvbmMgOiBzYXZlZFJvdy5jb25jLFxuICAgICAgICAgICAgICB2b2w6IChzYXZlZFJvdy52b2wgPT09ICdOL0EnIHx8IHNhdmVkUm93LnZvbCA9PT0gJycpICYmIHBhcnNlZFJvdyAmJiBwYXJzZWRSb3cudm9sICE9PSAnTi9BJyA/IHBhcnNlZFJvdy52b2wgOiBzYXZlZFJvdy52b2wsXG4gICAgICAgICAgICAgIHlpZWxkOiAoc2F2ZWRSb3cueWllbGQgPT09ICdOL0EnIHx8IHNhdmVkUm93LnlpZWxkID09PSAnJykgJiYgcGFyc2VkUm93ICYmIHBhcnNlZFJvdy55aWVsZCAhPT0gJ04vQScgPyBwYXJzZWRSb3cueWllbGQgOiBzYXZlZFJvdy55aWVsZCxcbiAgICAgICAgICAgICAgcmVtYXJrczogc2F2ZWRSb3cucmVtYXJrcyB8fCAocGFyc2VkUm93ID8gcGFyc2VkUm93LnJlbWFya3MgOiAnJylcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJldHVybiBxdWJpdF9kYXRhO1xuICAgIH0pKCksXG4gICAgbGlicmFyeV9zaXplczogKHdldExhYkRhdGEubGlicmFyeV9zaXplcyAmJiB3ZXRMYWJEYXRhLmxpYnJhcnlfc2l6ZXMubGVuZ3RoID4gMCkgPyB3ZXRMYWJEYXRhLmxpYnJhcnlfc2l6ZXMgOiBsaWJyYXJ5X3NpemVzLFxuICAgIHNlcXVlbmNpbmdfc3RhdHMsXG4gICAgcmVmZXJlbmNlX29yZ2FuaXNtLFxuICAgIHRvdGFsX2dlbmVzLFxuICAgIHJlZl9zdGF0cyxcbiAgICBtYXBwaW5nX3N0YXRzLFxuICAgIHRvdGFsX3RyYW5zY3JpcHRzLFxuICAgIG1lYW5fdHJhbnNjcmlwdF9zaXplLFxuICAgIGFzc2VtYmx5X3N0YXRzLFxuICAgIGRpZmZfZXhwcl9zdGF0cyxcbiAgICBkZ2VfY2hhcnRfbGFiZWxzLFxuICAgIGRnZV9jaGFydF91cCxcbiAgICBkZ2VfY2hhcnRfZG93bixcbiAgICBwYXRod2F5X3N0YXRzLFxuICAgIGdvX2Rpc3RyaWJ1dGlvbixcbiAgICBwYXRod2F5X2ltYWdlX3NyYzogJycsXG4gICAgZGdlX2ZpZ3VyZXMsXG4gICAgZGdlX2NvbXBhcmlzb25fdGFibGUsXG4gICAgcmF3X3NlcXVlbmNpbmdfdGFibGUsXG4gICAgZGdlX2dyb3VwX3RhYmxlLFxuICAgIGZ1bmNfYXNzZXRzLFxuICAgIGRlbGl2ZXJhYmxlc190cmVlLFxuICAgIGdmZmNvbXBhcmVfY29kZXNfc3JjLFxuICAgIHdvcmtmbG93X2ZpZ3VyZV9zcmMsXG4gICAgc3RyaW5ndGllX21lcmdlX2ZpZ3VyZV9zcmMsXG4gICAgaXNvZm9ybXNfZmlndXJlX3NyYyxcbiAgICBwYXRod2F5X2V4X2ZpZ3VyZV9zcmMsXG4gICAgbG9nb19wYXRoLFxuICAgIHVuaXBhdGhfbG9nb19wYXRoLFxuICAgIHdhcm5pbmdzOiBpc0ludGVyaW0gPyBbXSA6IFsuLi53YXJuaW5ncywgLi4ucWNfaXNzdWVzXSxcbiAgICBxY19pc3N1ZXMsXG4gICAgcGNhX3Bsb3RzLFxuICAgIGNvcnJlbGF0aW9uX3Bsb3RzLFxuICAgIHN0YXRpY19jb250ZW50LFxuICAgIHN0YXRpY19zbmlwcGV0cyxcbiAgICBkZ2VNZXRob2QsXG4gICAgbm92ZWxfaXNvZm9ybXNfY291bnQsXG4gICAgLy8gV2V0IGxhYiBvdmVycmlkZXNcbiAgICBzZXJ2aWNlX3R5cGU6IHdldExhYkRhdGEuc2VydmljZV90eXBlIHx8IChpczE2UyA/ICcxNlMgTWV0YWdlbm9tZSBTZXF1ZW5jaW5nICYgQW5hbHlzaXMnIDogJ1RyYW5zY3JpcHRvbWUgU2VxdWVuY2luZycpLFxuICAgIHBsYXRmb3JtOiB3ZXRMYWJEYXRhLnBsYXRmb3JtIHx8IChpczE2UyA/ICdJbGx1bWluYSBNaXNlcSBwbGF0Zm9ybScgOiAnSWxsdW1pbmEgTm92YXNlcSBYIFBsdXMnKSxcbiAgICByZWFkX2xlbmd0aDogd2V0TGFiRGF0YS5yZWFkX2xlbmd0aCB8fCAoaXMxNlMgPyAnMiBYIDMwMCBQRScgOiAnMiBYIDE1MCBQRScpLFxuICAgIGRhdGFfdGhyb3VnaHB1dDogd2V0TGFiRGF0YS5kYXRhX3Rocm91Z2hwdXQgfHwgKGlzMTZTID8gJ34xLDAwLDAwMCByZWFkcy9zYW1wbGUnIDogJ34wNkdCIC8gU2FtcGxlJyksXG4gICAgc2FtcGxlX3R5cGU6IHdldExhYkRhdGEuc2FtcGxlX3R5cGUgfHwgKGlzMTZTID8gJ1Jvb3QnIDogJ0xlYWYnKSxcbiAgICBzaGlwcGluZ19jb25kaXRpb246IHdldExhYkRhdGEuc2hpcHBpbmdfY29uZGl0aW9uIHx8ICdOQScsXG4gICAgbm9fb2ZfbGlicmFyaWVzX3ByZXBhcmVkOiB3ZXRMYWJEYXRhLm5vX29mX2xpYnJhcmllc19wcmVwYXJlZCB8fCB3ZXRMYWJEYXRhLm5vX29mX3NhbXBsZXMgfHwgU3RyaW5nKHNhbXBsZV9jb3VudCksXG4gICAgZ2VsX2ltYWdlX3NyYyxcbiAgICBnZWxfaW1hZ2Vfc3JjMixcbiAgICBsYW5lX21hcHBpbmcsXG4gICAgdGFwZXN0YXRpb25faW1hZ2VzOiB0YXBlc3RhdGlvbl9pbWFnZXMgPyB0YXBlc3RhdGlvbl9pbWFnZXMubWFwKChpbWc6IGFueSkgPT4ge1xuICAgICAgbGV0IHNyYyA9IGltZy5zcmM7XG4gICAgICB0cnkge1xuICAgICAgICBpZiAoc3JjICYmICFzcmMuc3RhcnRzV2l0aCgnZGF0YTonKSAmJiAhc3JjLnN0YXJ0c1dpdGgoJ2h0dHAnKSkge1xuICAgICAgICAgICBsZXQgZGVjb2RlZFNyYyA9IHNyYztcbiAgICAgICAgICAgdHJ5IHsgZGVjb2RlZFNyYyA9IGRlY29kZVVSSUNvbXBvbmVudChzcmMpOyB9IGNhdGNoKGUpIHt9XG4gICAgICAgICAgIGlmIChkZWNvZGVkU3JjLnN0YXJ0c1dpdGgoJ2ZpbGU6Ly8vJykpIGRlY29kZWRTcmMgPSBkZWNvZGVkU3JjLnJlcGxhY2UoJ2ZpbGU6Ly8vJywgJy8nKTtcbiAgICAgICAgICAgaWYgKGRlY29kZWRTcmMuc3RhcnRzV2l0aCgnZmlsZTovLycpKSBkZWNvZGVkU3JjID0gZGVjb2RlZFNyYy5yZXBsYWNlKCdmaWxlOi8vJywgJycpO1xuICAgICAgICAgICBcbiAgICAgICAgICAgLy8gVHJ5IDE6IHJlc29sdmUgYWdhaW5zdCBpbnB1dERpclxuICAgICAgICAgICBsZXQgcmVzb2x2ZWQgPSBwYXRoLmlzQWJzb2x1dGUoZGVjb2RlZFNyYykgPyBkZWNvZGVkU3JjIDogcGF0aC5qb2luKGlucHV0RGlyLCBkZWNvZGVkU3JjKTtcbiAgICAgICAgICAgXG4gICAgICAgICAgIC8vIFRyeSAyOiByZXNvbHZlIGFnYWluc3QgY3dkICh3aGVyZSBub2RlIGlzIHJ1biBmcm9tKVxuICAgICAgICAgICBpZiAoIWZzLmV4aXN0c1N5bmMocmVzb2x2ZWQpKSB7XG4gICAgICAgICAgICAgcmVzb2x2ZWQgPSBwYXRoLmlzQWJzb2x1dGUoZGVjb2RlZFNyYykgPyBkZWNvZGVkU3JjIDogcGF0aC5qb2luKHByb2Nlc3MuY3dkKCksIGRlY29kZWRTcmMpO1xuICAgICAgICAgICB9XG4gICAgICAgICAgIFxuICAgICAgICAgICAvLyBUcnkgMzogc2VhcmNoIGZvciBqdXN0IHRoZSBmaWxlbmFtZSBhbnl3aGVyZSBpbnNpZGUgaW5wdXREaXJcbiAgICAgICAgICAgaWYgKCFmcy5leGlzdHNTeW5jKHJlc29sdmVkKSkge1xuICAgICAgICAgICAgIGNvbnN0IGJhc2VuYW1lID0gcGF0aC5iYXNlbmFtZShkZWNvZGVkU3JjKTtcbiAgICAgICAgICAgICBjb25zdCBmaW5kRmlsZSA9IChkaXI6IHN0cmluZyk6IHN0cmluZyB8IG51bGwgPT4ge1xuICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgY29uc3QgZW50cmllcyA9IGZzLnJlYWRkaXJTeW5jKGRpcik7XG4gICAgICAgICAgICAgICAgIGZvciAoY29uc3QgZW50cnkgb2YgZW50cmllcykge1xuICAgICAgICAgICAgICAgICAgIGNvbnN0IGZ1bGwgPSBwYXRoLmpvaW4oZGlyLCBlbnRyeSk7XG4gICAgICAgICAgICAgICAgICAgaWYgKGVudHJ5ID09PSBiYXNlbmFtZSkgcmV0dXJuIGZ1bGw7XG4gICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgIGlmIChmcy5zdGF0U3luYyhmdWxsKS5pc0RpcmVjdG9yeSgpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGZvdW5kID0gZmluZEZpbGUoZnVsbCk7XG4gICAgICAgICAgICAgICAgICAgICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kO1xuICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgIH0gY2F0Y2gge31cbiAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgfSBjYXRjaCB7fVxuICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICBjb25zdCBmb3VuZCA9IGZpbmRGaWxlKGlucHV0RGlyKTtcbiAgICAgICAgICAgICBpZiAoZm91bmQpIHJlc29sdmVkID0gZm91bmQ7XG4gICAgICAgICAgIH1cbiAgICAgICAgICAgXG4gICAgICAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYFtUYXBlU3RhdGlvbl0gc2FtcGxlPVwiJHtpbWcuc2FtcGxlX2lkfVwiIHNyYz1cIiR7c3JjLnN1YnN0cmluZygwLDgwKX1cIiByZXNvbHZlZD1cIiR7cmVzb2x2ZWR9XCIgZXhpc3RzPSR7ZnMuZXhpc3RzU3luYyhyZXNvbHZlZCl9YCkpO1xuICAgICAgICAgICBcbiAgICAgICAgICAgaWYgKGZzLmV4aXN0c1N5bmMocmVzb2x2ZWQpKSB7XG4gICAgICAgICAgICAgY29uc3QgZXh0ID0gcGF0aC5leHRuYW1lKHJlc29sdmVkKS50b0xvd2VyQ2FzZSgpLnN1YnN0cmluZygxKSB8fCAncG5nJztcbiAgICAgICAgICAgICBjb25zdCBiYXNlNjQgPSBmcy5yZWFkRmlsZVN5bmMocmVzb2x2ZWQpLnRvU3RyaW5nKCdiYXNlNjQnKTtcbiAgICAgICAgICAgICBzcmMgPSBgZGF0YTppbWFnZS8ke2V4dH07YmFzZTY0LCR7YmFzZTY0fWA7XG4gICAgICAgICAgICAgY29uc29sZS5sb2coY2hhbGsuZ3JlZW4oYFtUYXBlU3RhdGlvbl0gXHUyNzEzIENvbnZlcnRlZCAke3BhdGguYmFzZW5hbWUocmVzb2x2ZWQpfSB0byBiYXNlNjRgKSk7XG4gICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgY29uc29sZS5sb2coY2hhbGsucmVkKGBbVGFwZVN0YXRpb25dIFx1MjcxNyBGaWxlIG5vdCBmb3VuZCBhbnl3aGVyZTogJHtkZWNvZGVkU3JjfWApKTtcbiAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHNyYyAmJiBzcmMuc3RhcnRzV2l0aCgnZGF0YTonKSkge1xuICAgICAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGBbVGFwZVN0YXRpb25dIFx1MjcxMyBBbHJlYWR5IGJhc2U2NCBmb3Igc2FtcGxlPVwiJHtpbWcuc2FtcGxlX2lkfVwiYCkpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoKGUpIHsgY29uc29sZS5sb2coY2hhbGsucmVkKGBbVGFwZVN0YXRpb25dIGVycm9yOiAke2V9YCkpOyB9XG4gICAgICByZXR1cm4geyAuLi5pbWcsIHNyYyB9O1xuICAgIH0pIDogW10sXG4gICAgY29uY2x1c2lvbnM6ICgoKSA9PiB7XG4gICAgICBjb25zdCByYXdDb25jbHVzaW9ucyA9IHdldExhYkRhdGEuY29uY2x1c2lvbnMgfHwgd2V0TGFiRGF0YS53ZXRfbGFiX2luZmVyZW5jZXMgfHwgd2V0TGFiRGF0YS5pbmZlcmVuY2VzIHx8IHdldExhYkRhdGEuY29uY2x1c2lvbiB8fCAod2V0TGFiTm90ZXMgJiYgd2V0TGFiTm90ZXMuY29uY2x1c2lvbnMpO1xuICAgICAgY29uc3QgY2xlYW5MaXN0OiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaWYgKHJhd0NvbmNsdXNpb25zKSB7XG4gICAgICAgIGZvciAoY29uc3QgYyBvZiByYXdDb25jbHVzaW9ucykge1xuICAgICAgICAgIGlmICh0eXBlb2YgYyA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgICAgIGNvbnN0IHBhcnRzID0gYy5zcGxpdCgvW1x1MjAyMipcXG5dKy8pO1xuICAgICAgICAgICAgZm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSB7XG4gICAgICAgICAgICAgIGNvbnN0IGNsZWFuZWQgPSBwYXJ0LnJlcGxhY2UoL15bLVxcdTIwMTNcXHUyMDE0XFx1MjAyMipcXHNdKy8sICcnKS50cmltKCk7XG4gICAgICAgICAgICAgIGlmIChjbGVhbmVkKSB7XG4gICAgICAgICAgICAgICAgY2xlYW5MaXN0LnB1c2goY2xlYW5lZCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2UgaWYgKGMpIHtcbiAgICAgICAgICAgIGNvbnN0IGNsZWFuZWQgPSBTdHJpbmcoYykucmVwbGFjZSgvXlstXFx1MjAxM1xcdTIwMTRcXHUyMDIyKlxcc10rLywgJycpLnRyaW0oKTtcbiAgICAgICAgICAgIGlmIChjbGVhbmVkKSB7XG4gICAgICAgICAgICAgIGNsZWFuTGlzdC5wdXNoKGNsZWFuZWQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIGNsZWFuTGlzdDtcbiAgICB9KSgpLFxuICAgIGxpYnJhcnlfa2l0OiB3ZXRMYWJEYXRhLmxpYnJhcnlfa2l0IHx8ICcnLFxuICAgIHNpemVfcmFuZ2U6IHdldExhYkRhdGEuc2l6ZV9yYW5nZSB8fCAnJyxcbiAgICBjaGVtaXN0cnk6IHdldExhYkRhdGEuY2hlbWlzdHJ5IHx8ICcnLFxuICAgIGFjdGl2ZVBhZ2VzOiB3ZXRMYWJEYXRhLmFjdGl2ZVBhZ2VzIHx8IFtdLFxuICAgIHJuYV9pc29sYXRpb25fcWM6IHdldExhYkRhdGEucm5hX2lzb2xhdGlvbl9xYyB8fCAod2V0TGFiTm90ZXMgJiYgd2V0TGFiTm90ZXMucm5hX2lzb2xhdGlvbl9xYykgfHwgJycsXG4gICAgcm5hX2lzb2xhdGlvbl9xY19oZWFkZXI6IHdldExhYkRhdGEucm5hX2lzb2xhdGlvbl9xY19oZWFkZXIgfHwgJ0lzb2xhdGlvbiBhbmQgUXVhbnRpdGF0aXZlIGFuYWx5c2lzIG9mIEROQTonLFxuICAgIHJhd193ZXRfbGFiX2RhdGE6IHdldExhYkRhdGEsXG4gICAgLi4ubWV0YWdlbm9tZURhdGFcbiAgfTtcbn1cblxuZnVuY3Rpb24gcnVuUWNDaGVja3MoXG4gIHNlcXVlbmNpbmc6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PixcbiAgbWFwcGluZzogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+LFxuICBjb25maWc6IEFwcENvbmZpZ1xuKTogc3RyaW5nW10ge1xuICBjb25zdCBpc3N1ZXM6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IHsgbWFwcGluZ19yYXRlLCBxMzBfcmF0ZSwgbWluX3JlYWRzIH0gPSBjb25maWcucWNfdGhyZXNob2xkcztcblxuICBmb3IgKGNvbnN0IHJvdyBvZiBzZXF1ZW5jaW5nKSB7XG4gICAgY29uc3Qgc2FtcGxlID0gU3RyaW5nKHJvdy5zYW1wbGUgPz8gJ1Vua25vd24nKTtcbiAgICBjb25zdCByZWFkcyA9IGFzRmxvYXQocm93LnJhd19yZWFkcyk7XG4gICAgY29uc3QgcTMwID0gYXNGbG9hdChyb3cucTMwKTtcbiAgICBpZiAocmVhZHMgIT09IG51bGwgJiYgcmVhZHMgPCBtaW5fcmVhZHMpIHtcbiAgICAgIGlzc3Vlcy5wdXNoKGBRQzogJHtzYW1wbGV9IHJhdyByZWFkcyAoJHtyZWFkc30pIGJlbG93IG1pbmltdW0gKCR7bWluX3JlYWRzfSlgKTtcbiAgICB9XG4gICAgaWYgKHEzMCAhPT0gbnVsbCAmJiBxMzAgPCBxMzBfcmF0ZSkge1xuICAgICAgaXNzdWVzLnB1c2goYFFDOiAke3NhbXBsZX0gUTMwICgke3EzMH0lKSBiZWxvdyB0aHJlc2hvbGQgKCR7cTMwX3JhdGV9JSlgKTtcbiAgICB9XG4gIH1cblxuICBmb3IgKGNvbnN0IHJvdyBvZiBtYXBwaW5nKSB7XG4gICAgY29uc3Qgc2FtcGxlID0gU3RyaW5nKHJvdy5zYW1wbGVfbmFtZSA/PyAnVW5rbm93bicpO1xuICAgIGNvbnN0IHBjdCA9IGFzRmxvYXQocm93LnBlcmNlbnRfbWFwcGVkKTtcbiAgICBpZiAocGN0ICE9PSBudWxsICYmIHBjdCA8IG1hcHBpbmdfcmF0ZSkge1xuICAgICAgaXNzdWVzLnB1c2goYFFDOiAke3NhbXBsZX0gbWFwcGluZyByYXRlICgke3BjdH0lKSBiZWxvdyB0aHJlc2hvbGQgKCR7bWFwcGluZ19yYXRlfSUpYCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGlzc3Vlcztcbn1cblxuYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRpY0NvbnRlbnQoKTogUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4ge1xuICBjb25zdCBzdGF0aWNDb250ZW50UGF0aCA9IGdldFN0YXRpY0NvbnRlbnRQYXRoKCk7XG4gIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKHN0YXRpY0NvbnRlbnRQYXRoKSkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gSlNPTi5wYXJzZShhd2FpdCBmcy5yZWFkRmlsZShzdGF0aWNDb250ZW50UGF0aCwgJ3V0Zi04JykpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdygnV2FybmluZzogQ291bGQgbm90IGxvYWQgc3RhdGljIGNvbnRlbnQgSlNPTicpKTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHt9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBwYXJzZVJlYWRtZShpbnB1dERpcjogc3RyaW5nKTogUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+PiB7XG4gIGZvciAoY29uc3QgcmVhZG1lRmlsZSBvZiBbJ1JlYWRtZS50eHQnLCAnUkVBRE1FLnR4dCcsICdyZWFkbWUudHh0J10pIHtcbiAgICBjb25zdCByZWFkbWVQYXRoID0gcGF0aC5qb2luKGlucHV0RGlyLCByZWFkbWVGaWxlKTtcbiAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhyZWFkbWVQYXRoKSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY29udGVudCA9IGF3YWl0IGZzLnJlYWRGaWxlKHJlYWRtZVBhdGgsICd1dGYtOCcpO1xuICAgICAgICBjb25zdCBkZXRhaWxzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge307XG4gICAgICAgIGNvbnN0IHBhdHRlcm5zOiBSZWNvcmQ8c3RyaW5nLCBSZWdFeHA+ID0ge1xuICAgICAgICAgIHByb2plY3RfaWQ6IC9Qcm9qZWN0XFxzKklEXFxzKjpcXHMqKC4rKS9pLFxuICAgICAgICAgIHByb2plY3RfcGk6IC9Qcm9qZWN0XFxzKlBJXFxzKjpcXHMqKC4rKS9pLFxuICAgICAgICAgIGFwcGxpY2F0aW9uOiAvQXBwbGljYXRpb25cXHMqOlxccyooLispL2ksXG4gICAgICAgICAgbm9fb2Zfc2FtcGxlczogL05vXFxzKm9mXFxzKlNhbXBsZXNcXHMqOlxccyooLispL2lcbiAgICAgICAgfTtcbiAgICAgICAgZm9yIChjb25zdCBba2V5LCBwYXR0ZXJuXSBvZiBPYmplY3QuZW50cmllcyhwYXR0ZXJucykpIHtcbiAgICAgICAgICBjb25zdCBtYXRjaCA9IGNvbnRlbnQubWF0Y2gocGF0dGVybik7XG4gICAgICAgICAgaWYgKG1hdGNoKSBkZXRhaWxzW2tleV0gPSBtYXRjaFsxXS50cmltKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGRldGFpbHM7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdygnV2FybmluZzogQ291bGQgbm90IHBhcnNlIFJFQURNRScpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHt9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBnZXRQcm9qZWN0RGV0YWlscyhpbnB1dERpcjogc3RyaW5nKTogUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+PiB7XG4gIGNvbnN0IG1ldGFkYXRhUGF0aCA9IHBhdGguam9pbihpbnB1dERpciwgJ21ldGFkYXRhLmpzb24nKTtcbiAgbGV0IG1ldGFkYXRhOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhtZXRhZGF0YVBhdGgpKSB7XG4gICAgdHJ5IHtcbiAgICAgIG1ldGFkYXRhID0gSlNPTi5wYXJzZShhd2FpdCBmcy5yZWFkRmlsZShtZXRhZGF0YVBhdGgsICd1dGYtOCcpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnNvbGUud2FybihjaGFsay55ZWxsb3coJ1dhcm5pbmc6IENvdWxkIG5vdCBwYXJzZSBtZXRhZGF0YS5qc29uJykpO1xuICAgIH1cbiAgfVxuICByZXR1cm4ge1xuICAgIHByb2plY3RfaWQ6IFN0cmluZyhtZXRhZGF0YS5wcm9qZWN0X2lkID8/ICcnKSxcbiAgICBwcm9qZWN0X3BpOiBTdHJpbmcobWV0YWRhdGEucHJvamVjdF9waSA/PyAnJyksXG4gICAgY2xpZW50X25hbWU6IFN0cmluZyhtZXRhZGF0YS5jbGllbnRfbmFtZSA/PyAnJyksXG4gICAgY2xpZW50X29yZzogU3RyaW5nKG1ldGFkYXRhLmNsaWVudF9vcmcgPz8gJycpLFxuICAgIGFwcGxpY2F0aW9uOiBTdHJpbmcobWV0YWRhdGEuYXBwbGljYXRpb24gPz8gJycpLFxuICAgIG5vX29mX3NhbXBsZXM6IFN0cmluZyhtZXRhZGF0YS5ub19vZl9zYW1wbGVzID8/ICcnKSxcbiAgICByZWZlcmVuY2Vfb3JnYW5pc206IFN0cmluZyhtZXRhZGF0YS5yZWZlcmVuY2Vfb3JnYW5pc20gPz8gbWV0YWRhdGEub3JnYW5pc20gPz8gJycpLFxuICAgIHJlcG9ydF9kYXRlOiBTdHJpbmcobWV0YWRhdGEucmVwb3J0X2RhdGUgPz8gbWV0YWRhdGEuZGF0ZSA/PyAnJylcbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gdmFsaWRhdGVEZWxpdmVyYWJsZXNTdHJ1Y3R1cmUoaW5wdXREaXI6IHN0cmluZywgY29uZmlnOiBBcHBDb25maWcpOiBQcm9taXNlPHN0cmluZ1tdPiB7XG4gIGNvbnN0IHdhcm5pbmdzOiBzdHJpbmdbXSA9IFtdO1xuICBmb3IgKGNvbnN0IGRpciBvZiBjb25maWcucmVxdWlyZWRfZGlyZWN0b3JpZXMpIHtcbiAgICBpZiAoIShhd2FpdCBmcy5wYXRoRXhpc3RzKHBhdGguam9pbihpbnB1dERpciwgZGlyKSkpKSB7XG4gICAgICB3YXJuaW5ncy5wdXNoKGBNaXNzaW5nIHJlcXVpcmVkIGRpcmVjdG9yeTogJHtkaXJ9YCk7XG4gICAgfVxuICB9XG4gIGNvbnN0IGdyb3VwcyA9IGNvbmZpZy5vcHRpb25hbF9kaXJlY3RvcnlfZ3JvdXBzIHx8IHt9O1xuICBmb3IgKGNvbnN0IFtsYWJlbCwgb3B0aW9uc10gb2YgT2JqZWN0LmVudHJpZXMoZ3JvdXBzKSkge1xuICAgIGNvbnN0IGRpcnMgPSBBcnJheS5pc0FycmF5KG9wdGlvbnMpID8gb3B0aW9ucyA6IFtdO1xuICAgIGNvbnN0IGZvdW5kID0gYXdhaXQgUHJvbWlzZS5hbGwoZGlycy5tYXAoKGQpID0+IGZzLnBhdGhFeGlzdHMocGF0aC5qb2luKGlucHV0RGlyLCBkKSkpKTtcbiAgICBpZiAoIWZvdW5kLnNvbWUoQm9vbGVhbikpIHtcbiAgICAgIHdhcm5pbmdzLnB1c2goYE1pc3NpbmcgJHtsYWJlbH0gZGF0YSBmb2xkZXIgKGV4cGVjdGVkIG9uZSBvZjogJHtvcHRpb25zLmpvaW4oJywgJyl9KWApO1xuICAgIH1cbiAgfVxuICByZXR1cm4gd2FybmluZ3M7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRFeGNlbFJvd3MoZmlsZVBhdGg6IHN0cmluZyk6IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj5bXT4ge1xuICBpZiAoZmlsZVBhdGgudG9Mb3dlckNhc2UoKS5lbmRzV2l0aCgnLnR4dCcpIHx8IGZpbGVQYXRoLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoJy50c3YnKSkge1xuICAgIGNvbnN0IGNvbnRlbnQgPSBhd2FpdCBmcy5yZWFkRmlsZShmaWxlUGF0aCwgJ3V0Zi04Jyk7XG4gICAgY29uc3QgbGluZXMgPSBjb250ZW50LnNwbGl0KC9cXHI/XFxuLykuZmlsdGVyKChsKSA9PiBsLnRyaW0oKSk7XG4gICAgaWYgKGxpbmVzLmxlbmd0aCA8IDEpIHJldHVybiBbXTtcbiAgICBjb25zdCBoZWFkZXJzID0gbGluZXNbMF0uc3BsaXQoJ1xcdCcpLm1hcCgoaCkgPT4gaC50cmltKCkpO1xuICAgIGNvbnN0IHJlc3VsdHM6IFJlY29yZDxzdHJpbmcsIHVua25vd24+W10gPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IGxpbmVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBjb2xzID0gbGluZXNbaV0uc3BsaXQoJ1xcdCcpO1xuICAgICAgY29uc3Qgb2JqOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuICAgICAgbGV0IGhhc1ZhbHVlID0gZmFsc2U7XG4gICAgICBoZWFkZXJzLmZvckVhY2goKGgsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCB2YWwgPSBjb2xzW2lkeF0gPyBjb2xzW2lkeF0udHJpbSgpIDogJyc7XG4gICAgICAgIG9ialtoXSA9IHZhbDtcbiAgICAgICAgaWYgKHZhbCAhPT0gJycpIGhhc1ZhbHVlID0gdHJ1ZTtcbiAgICAgIH0pO1xuICAgICAgaWYgKGhhc1ZhbHVlKSB7XG4gICAgICAgIHJlc3VsdHMucHVzaChvYmopO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVzdWx0cztcbiAgfVxuICBjb25zdCBidWYgPSBhd2FpdCBmcy5yZWFkRmlsZShmaWxlUGF0aCk7XG4gIGNvbnN0IHdvcmtib29rID0gWExTWC5yZWFkKGJ1Ziwge1xuICAgIHR5cGU6ICdidWZmZXInLFxuICAgIGNlbGxGb3JtdWxhOiBmYWxzZSxcbiAgICBjZWxsSFRNTDogZmFsc2UsXG4gICAgY2VsbFRleHQ6IGZhbHNlLFxuICAgIGNlbGxTdHlsZXM6IGZhbHNlXG4gIH0pO1xuICBjb25zdCBzaGVldE5hbWUgPSB3b3JrYm9vay5TaGVldE5hbWVzWzBdO1xuICBjb25zdCBzaGVldCA9IHdvcmtib29rLlNoZWV0c1tzaGVldE5hbWVdO1xuICBjb25zdCByb3dzID0gWExTWC51dGlscy5zaGVldF90b19qc29uKHNoZWV0KSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPltdO1xuICByZXR1cm4gcm93cy5maWx0ZXIoKHIpID0+IHtcbiAgICByZXR1cm4gT2JqZWN0LnZhbHVlcyhyKS5zb21lKFxuICAgICAgKHYpID0+IHYgIT09IG51bGwgJiYgdiAhPT0gdW5kZWZpbmVkICYmIFN0cmluZyh2KS50cmltKCkgIT09ICcnXG4gICAgKTtcbiAgfSk7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGZpbmRFeGNlbEZpbGVzKGRpcjogc3RyaW5nLCBwcmVkaWNhdGU6IChuYW1lOiBzdHJpbmcpID0+IGJvb2xlYW4pOiBQcm9taXNlPHN0cmluZ1tdPiB7XG4gIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGlyKSkpIHJldHVybiBbXTtcbiAgY29uc3QgZmlsZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGRpcik7XG4gIHJldHVybiBmaWxlc1xuICAgIC5maWx0ZXIoKGYpID0+IHByZWRpY2F0ZShmLnRvTG93ZXJDYXNlKCkpICYmIC9cXC4oeGxzeHx4bHN8Y3N2fHR4dHx0c3YpJC9pLnRlc3QoZikpXG4gICAgLm1hcCgoZikgPT4gcGF0aC5qb2luKGRpciwgZikpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBnZXRTYW1wbGVzKGlucHV0RGlyOiBzdHJpbmcsIGNvbmZpZzogQXBwQ29uZmlnKTogUHJvbWlzZTxzdHJpbmdbXT4ge1xuICBjb25zdCBtZXRhZGF0YVBhdGggPSBwYXRoLmpvaW4oaW5wdXREaXIsICdtZXRhZGF0YS5qc29uJyk7XG4gIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKG1ldGFkYXRhUGF0aCkpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgbWV0YSA9IEpTT04ucGFyc2UoYXdhaXQgZnMucmVhZEZpbGUobWV0YWRhdGFQYXRoLCAndXRmLTgnKSk7XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShtZXRhLnNhbXBsZXMpICYmIG1ldGEuc2FtcGxlcy5sZW5ndGgpIHtcbiAgICAgICAgcmV0dXJuIG1ldGEuc2FtcGxlcy5tYXAoKHM6IHVua25vd24pID0+IFN0cmluZyhzKSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7IC8qIGZhbGwgdGhyb3VnaCAqLyB9XG4gIH1cblxuICBjb25zdCBzaGVldFBhdGggPSBwYXRoLmpvaW4oaW5wdXREaXIsICdzYW1wbGVfc2hlZXQueGxzeCcpO1xuICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhzaGVldFBhdGgpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJvd3MgPSBhd2FpdCByZWFkRXhjZWxSb3dzKHNoZWV0UGF0aCk7XG4gICAgICBjb25zdCBuYW1lcyA9IHJvd3NcbiAgICAgICAgLm1hcCgocikgPT4gcGlja0NvbHVtbihyLCBbJ1NhbXBsZScsICdTYW1wbGUgTmFtZScsICdzYW1wbGUnLCAnU2FtcGxlSUQnXSkpXG4gICAgICAgIC5maWx0ZXIoQm9vbGVhbilcbiAgICAgICAgLm1hcChTdHJpbmcpO1xuICAgICAgaWYgKG5hbWVzLmxlbmd0aCkgcmV0dXJuIFsuLi5uZXcgU2V0KG5hbWVzKV07XG4gICAgfSBjYXRjaCB7IC8qIGZhbGwgdGhyb3VnaCAqLyB9XG4gIH1cblxuICBjb25zdCBzYW1wbGVzOiBzdHJpbmdbXSA9IFtdO1xuICBjb25zdCByYXdEYXRhRGlyID0gcGF0aC5qb2luKGlucHV0RGlyLCAnMDFfUmF3X0RhdGEnKTtcbiAgY29uc3QgYWxpYXNlcyA9IGNvbmZpZy5jb2x1bW5fbWFwcGluZy5yYXdfc3RhdHMuc2FtcGxlX2NvbDtcblxuICBjb25zdCBzdGF0c0ZpbGVzID0gYXdhaXQgZmluZEV4Y2VsRmlsZXMocmF3RGF0YURpciwgKG4pID0+IG4uaW5jbHVkZXMoJ3JhdycpIHx8IG4uaW5jbHVkZXMoJ3N0YXRzJykpO1xuICBmb3IgKGNvbnN0IGZpbGVQYXRoIG9mIHN0YXRzRmlsZXMpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlYWRFeGNlbFJvd3MoZmlsZVBhdGgpO1xuICAgICAgaWYgKGRhdGEubGVuZ3RoID09PSAwKSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgc2FtcGxlTmFtZXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICAgIGZvciAoY29uc3Qgcm93IG9mIGRhdGEpIHtcbiAgICAgICAgY29uc3QgdmFsID0gU3RyaW5nKHBpY2tDb2x1bW4ocm93LCBhbGlhc2VzKSA/PyAnJyk7XG4gICAgICAgIGlmICghdmFsKSBjb250aW51ZTtcblxuICAgICAgICAvLyBTdHJpcCBzdWZmaXhlcyBsaWtlIF9SMSwgX0wwMDEsIGV0Yy5cbiAgICAgICAgY29uc3QgbWF0Y2ggPSB2YWwubWF0Y2goL14oW15fLl0rKS8pO1xuICAgICAgICBpZiAobWF0Y2gpIHNhbXBsZU5hbWVzLmFkZChtYXRjaFsxXSk7XG4gICAgICAgIGVsc2Ugc2FtcGxlTmFtZXMuYWRkKHZhbCk7XG4gICAgICB9XG4gICAgICBzYW1wbGVzLnB1c2goLi4uc2FtcGxlTmFtZXMpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGNvbnNvbGUud2FybihjaGFsay55ZWxsb3coYFdhcm5pbmc6IENvdWxkIG5vdCBwYXJzZSBzYW1wbGVzIGZyb20gJHtwYXRoLmJhc2VuYW1lKGZpbGVQYXRoKX06ICR7ZX1gKSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIFsuLi5uZXcgU2V0KHNhbXBsZXMpXTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0UXViaXREYXRhKFxuICBpbnB1dERpcjogc3RyaW5nLFxuICBzYW1wbGVzOiBzdHJpbmdbXVxuKTogUHJvbWlzZTxBcnJheTx7IHNhbXBsZV9pZDogc3RyaW5nOyBjb25jOiBzdHJpbmc7IHZvbDogc3RyaW5nOyB5aWVsZDogc3RyaW5nOyByZW1hcmtzOiBzdHJpbmcgfT4+IHtcbiAgY29uc3QgcmVzdWx0czogQXJyYXk8eyBzYW1wbGVfaWQ6IHN0cmluZzsgY29uYzogc3RyaW5nOyB2b2w6IHN0cmluZzsgeWllbGQ6IHN0cmluZzsgcmVtYXJrczogc3RyaW5nIH0+ID0gW107XG4gIGNvbnN0IHNlYXJjaERpcnMgPSBbaW5wdXREaXIsIHBhdGguam9pbihpbnB1dERpciwgJzAxX1Jhd19EYXRhJyldO1xuXG4gIGZvciAoY29uc3QgZGlyIG9mIHNlYXJjaERpcnMpIHtcbiAgICBmb3IgKGNvbnN0IGZpbGVQYXRoIG9mIGF3YWl0IGZpbmRFeGNlbEZpbGVzKGRpciwgKG4pID0+IG4uaW5jbHVkZXMoJ3F1Yml0JykpKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCByb3dzID0gYXdhaXQgcmVhZEV4Y2VsUm93cyhmaWxlUGF0aCk7XG4gICAgICAgIGZvciAoY29uc3Qgcm93IG9mIHJvd3MpIHtcbiAgICAgICAgICBjb25zdCBzYW1wbGUgPSBTdHJpbmcocGlja0NvbHVtbihyb3csIFsnU2FtcGxlJywgJ1NhbXBsZSBOYW1lJywgJ3NhbXBsZScsICdTYW1wbGVJRCddKSA/PyAnJyk7XG4gICAgICAgICAgY29uc3QgY29uYyA9IHBpY2tDb2x1bW4ocm93LCBbJ0NvbmNlbnRyYXRpb24nLCAnUXViaXQnLCAnbmcvdWwnLCAnbmcvdUwnLCAnVmFsdWUnLCAnY29uYyddKTtcbiAgICAgICAgICBjb25zdCB2b2wgPSBwaWNrQ29sdW1uKHJvdywgWydWb2x1bWUnLCAndm9sJywgJ1ZvbCddKTtcbiAgICAgICAgICBjb25zdCB5bGQgPSBwaWNrQ29sdW1uKHJvdywgWydZaWVsZCcsICd5aWVsZCddKTtcbiAgICAgICAgICBjb25zdCByZW0gPSBwaWNrQ29sdW1uKHJvdywgWydSZW1hcmtzJywgJ3JlbWFya3MnLCAnTm90ZSddKTtcblxuICAgICAgICAgIGlmIChzYW1wbGUgfHwgY29uYyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICByZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICBzYW1wbGVfaWQ6IHNhbXBsZSB8fCBgU2FtcGxlICR7cmVzdWx0cy5sZW5ndGggKyAxfWAsXG4gICAgICAgICAgICAgIGNvbmM6IGNvbmMgIT09IHVuZGVmaW5lZCA/IFN0cmluZyhjb25jKSA6ICdOL0EnLFxuICAgICAgICAgICAgICB2b2w6IHZvbCAhPT0gdW5kZWZpbmVkID8gU3RyaW5nKHZvbCkgOiAnTi9BJyxcbiAgICAgICAgICAgICAgeWllbGQ6IHlsZCAhPT0gdW5kZWZpbmVkID8gU3RyaW5nKHlsZCkgOiAnTi9BJyxcbiAgICAgICAgICAgICAgcmVtYXJrczogcmVtICE9PSB1bmRlZmluZWQgPyBTdHJpbmcocmVtKSA6ICcnXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggeyAvKiBpZ25vcmUgKi8gfVxuICAgIH1cbiAgfVxuXG4gIGlmIChyZXN1bHRzLmxlbmd0aCA9PT0gMCAmJiBzYW1wbGVzLmxlbmd0aCkge1xuICAgIHJldHVybiBzYW1wbGVzLm1hcCgocykgPT4gKHtcbiAgICAgIHNhbXBsZV9pZDogcyxcbiAgICAgIGNvbmM6ICdOL0EnLFxuICAgICAgdm9sOiAnTi9BJyxcbiAgICAgIHlpZWxkOiAnTi9BJyxcbiAgICAgIHJlbWFya3M6ICcnXG4gICAgfSkpO1xuICB9XG4gIHJldHVybiByZXN1bHRzO1xufVxuXG5hc3luYyBmdW5jdGlvbiBnZXRMaWJyYXJ5U2l6ZXMoaW5wdXREaXI6IHN0cmluZywgc2FtcGxlczogc3RyaW5nW10sIHNhbXBsZUNvdW50OiBudW1iZXIpOiBQcm9taXNlPG51bWJlcltdPiB7XG4gIGNvbnN0IHNpemVzOiBudW1iZXJbXSA9IFtdO1xuICBjb25zdCBzZWFyY2hEaXJzID0gW2lucHV0RGlyLCBwYXRoLmpvaW4oaW5wdXREaXIsICcwMV9SYXdfRGF0YScpXTtcblxuICBmb3IgKGNvbnN0IGRpciBvZiBzZWFyY2hEaXJzKSB7XG4gICAgZm9yIChjb25zdCBmaWxlUGF0aCBvZiBhd2FpdCBmaW5kRXhjZWxGaWxlcyhkaXIsIChuKSA9PlxuICAgICAgbi5pbmNsdWRlcygndGFwZScpIHx8IG4uaW5jbHVkZXMoJ2xpYnJhcnknKSB8fCBuLmluY2x1ZGVzKCdiaW9hbmFseXplcicpXG4gICAgKSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgcm93cyA9IGF3YWl0IHJlYWRFeGNlbFJvd3MoZmlsZVBhdGgpO1xuICAgICAgICBmb3IgKGNvbnN0IHJvdyBvZiByb3dzKSB7XG4gICAgICAgICAgY29uc3Qgc2l6ZSA9IGFzRmxvYXQoXG4gICAgICAgICAgICBwaWNrQ29sdW1uKHJvdywgWydTaXplJywgJ01lYW4gU2l6ZScsICdQZWFrIFNpemUnLCAnTGlicmFyeSBTaXplJywgJ2JwJ10pXG4gICAgICAgICAgKTtcbiAgICAgICAgICBpZiAoc2l6ZSAhPT0gbnVsbCkgc2l6ZXMucHVzaChNYXRoLnJvdW5kKHNpemUpKTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCB7IC8qIGlnbm9yZSAqLyB9XG4gICAgfVxuICB9XG5cbiAgaWYgKHNpemVzLmxlbmd0aCA+PSBzYW1wbGVDb3VudCAmJiBzYW1wbGVDb3VudCA+IDApIHtcbiAgICByZXR1cm4gc2l6ZXMuc2xpY2UoMCwgc2FtcGxlQ291bnQpO1xuICB9XG4gIGNvbnN0IGZhbGxiYWNrID0gNDUwO1xuICByZXR1cm4gQXJyYXkoTWF0aC5tYXgoc2FtcGxlQ291bnQsIDEpKS5maWxsKHNpemVzWzBdID8/IGZhbGxiYWNrKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0U2VxdWVuY2luZ1N0YXRzKGlucHV0RGlyOiBzdHJpbmcsIGNvbmZpZzogQXBwQ29uZmlnKTogUHJvbWlzZTxBcnJheTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4+IHtcbiAgY29uc3Qgc3RhdHM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiA9IFtdO1xuICBjb25zdCBjb2xzID0gY29uZmlnLmNvbHVtbl9tYXBwaW5nLnJhd19zdGF0cztcblxuICBjb25zdCB3b3JrYm9va1BhdGggPSBhd2FpdCBmaW5kU3RhdHNXb3JrYm9vayhpbnB1dERpciwgUkFXX1NUQVRTX1BBVFRFUk5TLCBSQVdfU1RBVFNfRElSUyk7XG4gIGlmICghd29ya2Jvb2tQYXRoKSB7XG4gICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdygnV2FybmluZzogTm8gcmF3L3NlcXVlbmNpbmcgc3RhdHMgd29ya2Jvb2sgZm91bmQnKSk7XG4gICAgcmV0dXJuIHN0YXRzO1xuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgIFJhdyBzdGF0czogJHtwYXRoLmJhc2VuYW1lKHdvcmtib29rUGF0aCl9YCkpO1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkRXhjZWxSb3dzKHdvcmtib29rUGF0aCk7XG4gICAgZm9yIChjb25zdCByb3cgb2YgZGF0YSkge1xuICAgICAgY29uc3Qgc2FtcGxlID0gcGlja0NvbHVtbihyb3csIGNvbHMuc2FtcGxlX2NvbCk7XG4gICAgICBjb25zdCB0b3RhbFJlYWRzID0gcGlja0NvbHVtbihyb3csIGNvbHMucmVhZHNfY29sKTtcblxuICAgICAgaWYgKCFpc1NhbXBsZU5hbWVWYWxpZChzYW1wbGUpKSB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBzdGF0cy5wdXNoKHtcbiAgICAgICAgc2FtcGxlOiBzYW1wbGUgPz8gJ1Vua25vd24nLFxuICAgICAgICB0b3RhbF9yZWFkc19yMTogcGlja0NvbHVtbihyb3csIGNvbHMucmVhZHNfcjFfY29sID8/IFtdKSA/PyAnTi9BJyxcbiAgICAgICAgdG90YWxfcmVhZHNfcjI6IHBpY2tDb2x1bW4ocm93LCBjb2xzLnJlYWRzX3IyX2NvbCA/PyBbXSkgPz8gJ04vQScsXG4gICAgICAgIHRvdGFsX3JlYWRzOiB0b3RhbFJlYWRzID8/ICdOL0EnLFxuICAgICAgICB0b3RhbF9iYXNlczogcGlja0NvbHVtbihyb3csIGNvbHMuYmFzZXNfY29sKSA/PyAnTi9BJyxcbiAgICAgICAgZGF0YV9nYjogcGlja0NvbHVtbihyb3csIGNvbHMuZ2JfY29sKSA/PyAnTi9BJyxcbiAgICAgICAgcmF3X3JlYWRzOiB0b3RhbFJlYWRzID8/ICdOL0EnLFxuICAgICAgICBjbGVhbl9yZWFkczogdG90YWxSZWFkcyA/PyAnTi9BJyxcbiAgICAgICAgcTMwOiBwaWNrQ29sdW1uKHJvdywgY29scy5xMzBfY29sKSA/PyAnTi9BJyxcbiAgICAgICAgZ2NfY29udGVudDogcGlja0NvbHVtbihyb3csIGNvbHMuZ2NfY29sID8/IFsnR0MlJywgJ0dDJ10pID8/ICdOL0EnXG4gICAgICB9KTtcbiAgICB9XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBjb25zb2xlLndhcm4oY2hhbGsueWVsbG93KGBXYXJuaW5nOiBDb3VsZCBub3QgcGFyc2Ugc2VxdWVuY2luZyBzdGF0czogJHtlfWApKTtcbiAgfVxuICByZXR1cm4gc3RhdHM7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGdldFJhd1NlcXVlbmNpbmdUYWJsZShpbnB1dERpcjogc3RyaW5nKTogUHJvbWlzZTxUYWJsZURhdGE+IHtcbiAgY29uc3QgZW1wdHk6IFRhYmxlRGF0YSA9IHsgaGVhZGVyczogW10sIHJvd3M6IFtdIH07XG4gIGNvbnN0IHdvcmtib29rUGF0aCA9IGF3YWl0IGZpbmRTdGF0c1dvcmtib29rKGlucHV0RGlyLCBSQVdfU1RBVFNfUEFUVEVSTlMsIFJBV19TVEFUU19ESVJTKTtcbiAgaWYgKCF3b3JrYm9va1BhdGgpIHJldHVybiBlbXB0eTtcblxuICB0cnkge1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkRXhjZWxSb3dzKHdvcmtib29rUGF0aCk7XG4gICAgaWYgKGRhdGEubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgaGVhZGVycyA9IE9iamVjdC5rZXlzKGRhdGFbMF0pO1xuICAgICAgY29uc3Qgcm93cyA9IGRhdGEubWFwKChyb3cpID0+IGhlYWRlcnMubWFwKChoKSA9PiB7XG4gICAgICAgIGNvbnN0IHZhbCA9IHJvd1toXTtcbiAgICAgICAgaWYgKHZhbCA9PT0gdW5kZWZpbmVkIHx8IHZhbCA9PT0gbnVsbCkgcmV0dXJuICcnO1xuICAgICAgICBpZiAodHlwZW9mIHZhbCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICBpZiAoTnVtYmVyLmlzSW50ZWdlcih2YWwpICYmIHZhbCA+IDEwMDApIHtcbiAgICAgICAgICAgIHJldHVybiB2YWwudG9Mb2NhbGVTdHJpbmcoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIFN0cmluZyh2YWwpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBTdHJpbmcodmFsKTtcbiAgICAgIH0pKTtcbiAgICAgIHJldHVybiB7IGhlYWRlcnMsIHJvd3MgfTtcbiAgICB9XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBjb25zb2xlLndhcm4oYFdhcm5pbmc6IENvdWxkIG5vdCBwYXJzZSByYXcgc2VxdWVuY2luZyB0YWJsZTogJHtlfWApO1xuICB9XG4gIHJldHVybiBlbXB0eTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0UmVmZXJlbmNlU3RhdHMoXG4gIGlucHV0RGlyOiBzdHJpbmcsXG4gIG1ldGFkYXRhT3ZlcnJpZGU/OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuKTogUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4ge1xuICBjb25zdCBzdGF0czogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7XG4gICAgdG90YWxfc2NhZmZvbGRzOiAnTi9BJyxcbiAgICBnZW5vbWVfbGVuZ3RoOiAnTi9BJyxcbiAgICBtZWFuX3NjYWZmb2xkX3NpemU6ICdOL0EnLFxuICAgIG1heF9zY2FmZm9sZF9zaXplOiAnTi9BJyxcbiAgICB0b3RhbF9nZW5lczogMCxcbiAgICBvcmdhbmlzbTogJ1JlZmVyZW5jZSBvcmdhbmlzbScsXG4gICAgc291cmNlOiAnTi9BJyxcbiAgICBmZWF0dXJlczoge30gYXMgUmVjb3JkPHN0cmluZywgbnVtYmVyPixcbiAgICByZWZfZ2Vub21lX2xpbms6ICcnXG4gIH07XG5cbiAgaWYgKG1ldGFkYXRhT3ZlcnJpZGU/LnRvdGFsX2dlbmVzIHx8IG1ldGFkYXRhT3ZlcnJpZGU/LnRvdGFsX2dlbmVzID09PSAwKSB7XG4gICAgc3RhdHMudG90YWxfZ2VuZXMgPSBOdW1iZXIobWV0YWRhdGFPdmVycmlkZS50b3RhbF9nZW5lcyk7XG4gICAgc3RhdHMub3JnYW5pc20gPSBTdHJpbmcobWV0YWRhdGFPdmVycmlkZS5yZWZlcmVuY2Vfb3JnYW5pc20gfHwgbWV0YWRhdGFPdmVycmlkZS5vcmdhbmlzbSB8fCAnJyk7XG4gICAgc3RhdHMuc291cmNlID0gJ21ldGFkYXRhLmpzb24nO1xuICAgIGlmIChtZXRhZGF0YU92ZXJyaWRlLnRvdGFsX3NjYWZmb2xkcykgc3RhdHMudG90YWxfc2NhZmZvbGRzID0gU3RyaW5nKG1ldGFkYXRhT3ZlcnJpZGUudG90YWxfc2NhZmZvbGRzKTtcbiAgICBpZiAobWV0YWRhdGFPdmVycmlkZS5nZW5vbWVfbGVuZ3RoKSBzdGF0cy5nZW5vbWVfbGVuZ3RoID0gU3RyaW5nKG1ldGFkYXRhT3ZlcnJpZGUuZ2Vub21lX2xlbmd0aCk7XG4gICAgaWYgKG1ldGFkYXRhT3ZlcnJpZGUubWVhbl9zY2FmZm9sZF9zaXplKSBzdGF0cy5tZWFuX3NjYWZmb2xkX3NpemUgPSBTdHJpbmcobWV0YWRhdGFPdmVycmlkZS5tZWFuX3NjYWZmb2xkX3NpemUpO1xuICAgIGlmIChtZXRhZGF0YU92ZXJyaWRlLm1heF9zY2FmZm9sZF9zaXplKSBzdGF0cy5tYXhfc2NhZmZvbGRfc2l6ZSA9IFN0cmluZyhtZXRhZGF0YU92ZXJyaWRlLm1heF9zY2FmZm9sZF9zaXplKTtcbiAgICBpZiAobWV0YWRhdGFPdmVycmlkZS5yZWZfZ2Vub21lX2xpbmspIHN0YXRzLnJlZl9nZW5vbWVfbGluayA9IFN0cmluZyhtZXRhZGF0YU92ZXJyaWRlLnJlZl9nZW5vbWVfbGluayk7XG4gICAgaWYgKG1ldGFkYXRhT3ZlcnJpZGUuc2tpcF9yZWZlcmVuY2Vfc2NhbiB8fCAobWV0YWRhdGFPdmVycmlkZS50b3RhbF9nZW5lcyAmJiBtZXRhZGF0YU92ZXJyaWRlLmdlbm9tZV9sZW5ndGggJiYgbWV0YWRhdGFPdmVycmlkZS5nZW5vbWVfbGVuZ3RoICE9PSAnTi9BJykpIHtcbiAgICAgIHJldHVybiBzdGF0cztcbiAgICB9XG4gIH1cblxuICBjb25zdCByZWZEaXJDYW5kaWRhdGVzID0gW1xuICAgIHBhdGguam9pbihpbnB1dERpciwgJzAyX1JlZmVyZW5jZV9HZW5vbWVfYW5kX0dGRicpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJzAyX3JlZmVyZW5jZV9nZW5vbWVfYW5kX2dmZicpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzJywgJzAyX1JlZmVyZW5jZV9HZW5vbWVfYW5kX0dGRicpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzJywgJzAyX3JlZmVyZW5jZV9nZW5vbWVfYW5kX2dmZicpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJzAyX1JlZmVyZW5jZScpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJzAyX3JlZmVyZW5jZScpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJ3JlZmVyZW5jZScpXG4gIF07XG5cbiAgbGV0IHJlZkRpcjogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBmb3IgKGNvbnN0IGNhbmQgb2YgcmVmRGlyQ2FuZGlkYXRlcykge1xuICAgIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKGNhbmQpKSB7XG4gICAgICByZWZEaXIgPSBjYW5kO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgaWYgKCFyZWZEaXIpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3Qgc2VhcmNoRGlycyA9IFtpbnB1dERpciwgcGF0aC5qb2luKGlucHV0RGlyLCAnRGF0YV9kZWxpdmVyYWJsZXMnKV07XG4gICAgICBmb3IgKGNvbnN0IHNEaXIgb2Ygc2VhcmNoRGlycykge1xuICAgICAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhzRGlyKSkge1xuICAgICAgICAgIGNvbnN0IGVudHJpZXMgPSBhd2FpdCBmcy5yZWFkZGlyKHNEaXIsIHsgd2l0aEZpbGVUeXBlczogdHJ1ZSB9KTtcbiAgICAgICAgICBjb25zdCBmb3VuZCA9IGVudHJpZXMuZmluZChlID0+IGUuaXNEaXJlY3RvcnkoKSAmJiAoZS5uYW1lLnN0YXJ0c1dpdGgoJzAyXycpIHx8IC9yZWZlcmVuY2UvaS50ZXN0KGUubmFtZSkpKTtcbiAgICAgICAgICBpZiAoZm91bmQpIHtcbiAgICAgICAgICAgIHJlZkRpciA9IHBhdGguam9pbihzRGlyLCBmb3VuZC5uYW1lKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge31cbiAgfVxuICBpZiAoIXJlZkRpcikgcmVmRGlyID0gcmVmRGlyQ2FuZGlkYXRlc1swXTtcblxuICAvLyBMb29rIGZvciBSZWFkTWUudHh0IG9yIGFueSAudHh0IGZpbGUgaW4gdGhlIHJlZmVyZW5jZSBkaXJlY3RvcnkgdG8gcGFyc2UgVVJML29yZ2FuaXNtIG5hbWVcbiAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMocmVmRGlyKSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBmaWxlcyA9IGF3YWl0IGZzLnJlYWRkaXIocmVmRGlyKTtcbiAgICAgIGNvbnN0IHR4dEZpbGUgPSBmaWxlcy5maW5kKGYgPT4gL3JlYWRtZS9pLnRlc3QoZikgJiYgZi50b0xvd2VyQ2FzZSgpLmVuZHNXaXRoKCcudHh0JykpIHx8XG4gICAgICAgICAgICAgICAgICAgICAgZmlsZXMuZmluZChmID0+IGYudG9Mb3dlckNhc2UoKS5lbmRzV2l0aCgnLnR4dCcpKTtcbiAgICAgIGlmICh0eHRGaWxlKSB7XG4gICAgICAgIGNvbnN0IHRleHRQYXRoID0gcGF0aC5qb2luKHJlZkRpciwgdHh0RmlsZSk7XG4gICAgICAgIGNvbnN0IHRleHRDb250ZW50ID0gYXdhaXQgZnMucmVhZEZpbGUodGV4dFBhdGgsICd1dGYtOCcpO1xuICAgICAgICBcbiAgICAgICAgLy8gMS4gRXh0cmFjdCBVUkwgKGh0dHA6Ly8sIGh0dHBzOi8vLCBmdHA6Ly8pXG4gICAgICAgIGNvbnN0IHVybE1hdGNoID0gdGV4dENvbnRlbnQubWF0Y2goLyhodHRwcz86XFwvXFwvW15cXHNcXClcXChcXDxcXD5cXFwiXSspL2kpIHx8IFxuICAgICAgICAgICAgICAgICAgICAgICAgIHRleHRDb250ZW50Lm1hdGNoKC8oZnRwOlxcL1xcL1teXFxzXFwpXFwoXFw8XFw+XFxcIl0rKS9pKTtcbiAgICAgICAgaWYgKHVybE1hdGNoKSB7XG4gICAgICAgICAgc3RhdHMucmVmX2dlbm9tZV9saW5rID0gdXJsTWF0Y2hbMV0udHJpbSgpLnJlcGxhY2UoL1tcXC5cXCxcXDtcXCldKyQvLCAnJyk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyAyLiBFeHRyYWN0IE9yZ2FuaXNtIE5hbWVcbiAgICAgICAgY29uc3Qgb3JnTWF0Y2ggPSB0ZXh0Q29udGVudC5tYXRjaCgvKD86cmVmZXJlbmNlXFxzKyk/b3JnYW5pc21bOlxcc10rKFteXFxuXFxyXSspL2kpIHx8IFxuICAgICAgICAgICAgICAgICAgICAgICAgIHRleHRDb250ZW50Lm1hdGNoKC9zcGVjaWVzWzpcXHNdKyhbXlxcblxccl0rKS9pKSB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgIHRleHRDb250ZW50Lm1hdGNoKC9nZW5vbWVbOlxcc10rKFteXFxuXFxyXSspL2kpO1xuICAgICAgICBpZiAob3JnTWF0Y2gpIHtcbiAgICAgICAgICBjb25zdCBleHRyYWN0ZWQgPSBvcmdNYXRjaFsxXS50cmltKCkucmVwbGFjZSgvXlsnXCJdfFsnXCJdJC9nLCAnJyk7XG4gICAgICAgICAgaWYgKGV4dHJhY3RlZC5sZW5ndGggPiAyICYmICFleHRyYWN0ZWQudG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKCdodHRwJykpIHtcbiAgICAgICAgICAgIHN0YXRzLm9yZ2FuaXNtID0gZXh0cmFjdGVkO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBUcnkgbWF0Y2hpbmcgYmlub21pYWwgbGF0aW4gbmFtZSAoZS5nLiBHYWxsdXMgZ2FsbHVzLCBIb21vIHNhcGllbnMsIFN0YXBoeWxvY29jY3VzIGF1cmV1cylcbiAgICAgICAgICBjb25zdCBiaW5vbWlhbE1hdGNoID0gdGV4dENvbnRlbnQubWF0Y2goL1xcYihbQS1aXVthLXpdK1xccytbYS16XSspXFxiLyk7XG4gICAgICAgICAgaWYgKGJpbm9taWFsTWF0Y2ggJiYgIVsnUmVmZXJlbmNlIE9yZ2FuaXNtJywgJ09yZ2FuaXNtIE5hbWUnLCAnUmVhZCBNZSddLmluY2x1ZGVzKGJpbm9taWFsTWF0Y2hbMV0pKSB7XG4gICAgICAgICAgICBzdGF0cy5vcmdhbmlzbSA9IGJpbm9taWFsTWF0Y2hbMV0udHJpbSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgV2FybmluZzogQ291bGQgbm90IHNjYW4gdGV4dCBmaWxlcyBpbiByZWZlcmVuY2UgZm9sZGVyICgke2Vycn0pYCkpO1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGd0ZlBhdGggPSBhd2FpdCBmaW5kUmVmZXJlbmNlR3RmKHJlZkRpcik7XG5cbiAgaWYgKGd0ZlBhdGggJiYgIXN0YXRzLnRvdGFsX2dlbmVzKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGd0ZlN0YXRzID0gYXdhaXQgcGFyc2VHdGZTdGF0cyhndGZQYXRoKTtcbiAgICAgIHN0YXRzLnRvdGFsX2dlbmVzID0gZ3RmU3RhdHMuZ2VuZUNvdW50O1xuICAgICAgc3RhdHMub3JnYW5pc20gPSBndGZTdGF0cy5vcmdhbmlzbSB8fCAoc3RhdHMub3JnYW5pc20gYXMgc3RyaW5nKTtcbiAgICAgIHN0YXRzLnNvdXJjZSA9IGd0ZlBhdGg7XG5cbiAgICAgIGNvbnN0IGZpbHRlcmVkRmVhdHVyZXM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fTtcbiAgICAgIGNvbnN0IHRhcmdldEtleXMgPSBbJ21STkEnLCAnQ0RTJywgJ2V4b24nLCAnZ2VuZSddO1xuICAgICAgaWYgKGd0ZlN0YXRzLmZlYXR1cmVzKSB7XG4gICAgICAgIGZvciAoY29uc3QgcmF3S2V5IG9mIE9iamVjdC5rZXlzKGd0ZlN0YXRzLmZlYXR1cmVzKSkge1xuICAgICAgICAgIGNvbnN0IG1hdGNoaW5nVGFyZ2V0ID0gdGFyZ2V0S2V5cy5maW5kKHRrID0+IHRrLnRvTG93ZXJDYXNlKCkgPT09IHJhd0tleS50b0xvd2VyQ2FzZSgpKTtcbiAgICAgICAgICBpZiAobWF0Y2hpbmdUYXJnZXQpIHtcbiAgICAgICAgICAgIGZpbHRlcmVkRmVhdHVyZXNbbWF0Y2hpbmdUYXJnZXRdID0gKGZpbHRlcmVkRmVhdHVyZXNbbWF0Y2hpbmdUYXJnZXRdIHx8IDApICsgZ3RmU3RhdHMuZmVhdHVyZXNbcmF3S2V5XTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHN0YXRzLmZlYXR1cmVzID0gZmlsdGVyZWRGZWF0dXJlcztcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zdCBtc2cgPSBlIGluc3RhbmNlb2YgRXJyb3IgPyBlLm1lc3NhZ2UgOiBTdHJpbmcoZSk7XG4gICAgICBjb25zb2xlLndhcm4oY2hhbGsueWVsbG93KGBXYXJuaW5nOiBDb3VsZCBub3QgcGFyc2UgcmVmZXJlbmNlIEdURiAoJHttc2d9KWApKTtcbiAgICB9XG4gIH1cblxuICBjb25zdCBmYXN0YVBhdGggPSBhd2FpdCBmaW5kUmVmZXJlbmNlRmFzdGEocmVmRGlyKTtcbiAgaWYgKGZhc3RhUGF0aCAmJiAoIXN0YXRzLmdlbm9tZV9sZW5ndGggfHwgc3RhdHMuZ2Vub21lX2xlbmd0aCA9PT0gJ04vQScpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgU2Nhbm5pbmcgcmVmZXJlbmNlIEZBU1RBOiAke3BhdGguYmFzZW5hbWUoZmFzdGFQYXRoKX1gKSk7XG4gICAgICBjb25zdCBmYXN0YVN0YXRzID0gYXdhaXQgZ2V0RmFzdGFHZW5vbWVTdGF0cyhmYXN0YVBhdGgpO1xuICAgICAgc3RhdHMudG90YWxfc2NhZmZvbGRzID0gZmFzdGFTdGF0cy50b3RhbC50b0xvY2FsZVN0cmluZygpO1xuICAgICAgc3RhdHMuZ2Vub21lX2xlbmd0aCA9IGZhc3RhU3RhdHMubGVuZ3RoLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgICBzdGF0cy5tZWFuX3NjYWZmb2xkX3NpemUgPSBmYXN0YVN0YXRzLm1lYW4udG9Mb2NhbGVTdHJpbmcoKTtcbiAgICAgIHN0YXRzLm1heF9zY2FmZm9sZF9zaXplID0gZmFzdGFTdGF0cy5tYXgudG9Mb2NhbGVTdHJpbmcoKTtcbiAgICAgIGlmICghc3RhdHMudG90YWxfZ2VuZXMpIHN0YXRzLnRvdGFsX2dlbmVzID0gZmFzdGFTdGF0cy50b3RhbDtcbiAgICAgIGlmIChzdGF0cy5zb3VyY2UgPT09ICdOL0EnKSBzdGF0cy5zb3VyY2UgPSBwYXRoLmJhc2VuYW1lKGZhc3RhUGF0aCk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgY29uc3QgbXNnID0gZSBpbnN0YW5jZW9mIEVycm9yID8gZS5tZXNzYWdlIDogU3RyaW5nKGUpO1xuICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgV2FybmluZzogQ291bGQgbm90IHNjYW4gcmVmZXJlbmNlIEZBU1RBICgke21zZ30pYCkpO1xuICAgIH1cbiAgfVxuXG4gIC8vIEZpbmFsIG1ldGFkYXRhIGNoZWNrIGZvciBvdmVycmlkZXNcbiAgY29uc3QgbWV0YWRhdGFQYXRoID0gcGF0aC5qb2luKGlucHV0RGlyLCAnbWV0YWRhdGEuanNvbicpO1xuICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhtZXRhZGF0YVBhdGgpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGZpbGVNZXRhID0gSlNPTi5wYXJzZShhd2FpdCBmcy5yZWFkRmlsZShtZXRhZGF0YVBhdGgsICd1dGYtOCcpKTtcbiAgICAgIGlmIChmaWxlTWV0YS5yZWZlcmVuY2Vfb3JnYW5pc20gfHwgZmlsZU1ldGEub3JnYW5pc20pIHtcbiAgICAgICAgc3RhdHMub3JnYW5pc20gPSBmaWxlTWV0YS5yZWZlcmVuY2Vfb3JnYW5pc20gfHwgZmlsZU1ldGEub3JnYW5pc207XG4gICAgICB9XG4gICAgICBpZiAoZmlsZU1ldGEudG90YWxfZ2VuZXMgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICBzdGF0cy50b3RhbF9nZW5lcyA9IE51bWJlcihmaWxlTWV0YS50b3RhbF9nZW5lcyk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7IC8qIGlnbm9yZSAqLyB9XG4gIH1cblxuICByZXR1cm4gc3RhdHM7XG59XG5cbmZ1bmN0aW9uIGlzU2FtcGxlTmFtZVZhbGlkKG5hbWU6IHVua25vd24pOiBib29sZWFuIHtcbiAgaWYgKG5hbWUgPT09IG51bGwgfHwgbmFtZSA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IHMgPSBTdHJpbmcobmFtZSkudHJpbSgpO1xuICBpZiAocyA9PT0gJycgfHwgcy50b0xvd2VyQ2FzZSgpID09PSAndW5rbm93bicgfHwgcy50b0xvd2VyQ2FzZSgpID09PSAnbi9hJyB8fCBzLnRvTG93ZXJDYXNlKCkgPT09ICdzYW1wbGVfbmFtZScgfHwgcy50b0xvd2VyQ2FzZSgpID09PSAnc2FtcGxlIG5hbWUnIHx8IHMudG9Mb3dlckNhc2UoKSA9PT0gJ3NhbXBsZScgfHwgcy50b0xvd2VyQ2FzZSgpID09PSAnc2FtcGxlIGlkJyB8fCBzLnRvTG93ZXJDYXNlKCkgPT09ICdzYW1wbGVpZCcgfHwgcy50b0xvd2VyQ2FzZSgpID09PSAnaWQnKSB7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG4gIHJldHVybiB0cnVlO1xufVxuXG5hc3luYyBmdW5jdGlvbiBnZXRNYXBwaW5nU3RhdHMoaW5wdXREaXI6IHN0cmluZywgY29uZmlnOiBBcHBDb25maWcpOiBQcm9taXNlPEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+Pj4ge1xuICBjb25zdCBzdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+ID0gW107XG4gIGNvbnN0IGNvbHMgPSBjb25maWcuY29sdW1uX21hcHBpbmcubWFwcGluZ19zdGF0cztcblxuICBsZXQgd29ya2Jvb2tQYXRoID0gYXdhaXQgZmluZFN0YXRzV29ya2Jvb2soaW5wdXREaXIsIE1BUFBJTkdfU1RBVFNfUEFUVEVSTlMsIE1BUFBJTkdfU1RBVFNfRElSUyk7XG4gIGlmICghd29ya2Jvb2tQYXRoKSB7XG4gICAgLy8gRmFsbGJhY2s6IGxvb2sgZm9yIEFOWSAudHh0IG9yIC54bHN4IGZpbGUgaW4gMDFfUmF3X0RhdGEgdGhhdCBtaWdodCBjb250YWluIG1hcHBpbmcgaW5mb1xuICAgIGNvbnN0IHJhd0RpciA9IHBhdGguam9pbihpbnB1dERpciwgJzAxX1Jhd19EYXRhJyk7XG4gICAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMocmF3RGlyKSkge1xuICAgICAgY29uc3QgY2FuZGlkYXRlcyA9IGF3YWl0IGZpbmRFeGNlbEZpbGVzKHJhd0RpciwgKG4pID0+IG4uaW5jbHVkZXMoJ21hcHBpbmcnKSB8fCBuLmluY2x1ZGVzKCdhbGlnbm1lbnQnKSk7XG4gICAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPiAwKSB3b3JrYm9va1BhdGggPSBjYW5kaWRhdGVzWzBdO1xuICAgIH1cbiAgfVxuXG4gIGlmICghd29ya2Jvb2tQYXRoKSB7XG4gICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdygnV2FybmluZzogTm8gbWFwcGluZyBzdGF0cyB3b3JrYm9vayBmb3VuZCcpKTtcbiAgICByZXR1cm4gc3RhdHM7XG4gIH1cblxuICB0cnkge1xuICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgTWFwcGluZyBzdGF0czogJHtwYXRoLmJhc2VuYW1lKHdvcmtib29rUGF0aCl9YCkpO1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkRXhjZWxSb3dzKHdvcmtib29rUGF0aCk7XG4gICAgZm9yIChjb25zdCByb3cgb2YgZGF0YSkge1xuICAgICAgY29uc3Qgc2FtcGxlX25hbWUgPSBwaWNrQ29sdW1uKHJvdywgY29scy5zYW1wbGVfY29sKTtcbiAgICAgIGNvbnN0IHRvdGFsX3JlYWRzID0gcGlja0NvbHVtbihyb3csIGNvbHMudG90YWxfcmVhZHNfY29sKTtcbiAgICAgIFxuICAgICAgLy8gU2tpcCByb3cgaWYgaXQgZG9lc24ndCBjb250YWluIGEgdmFsaWQgc2FtcGxlIG5hbWVcbiAgICAgIGlmICghaXNTYW1wbGVOYW1lVmFsaWQoc2FtcGxlX25hbWUpKSB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgXG4gICAgICBzdGF0cy5wdXNoKHtcbiAgICAgICAgc2FtcGxlX25hbWU6IHNhbXBsZV9uYW1lID8/ICdVbmtub3duJyxcbiAgICAgICAgdG90YWxfcmVhZHM6IHRvdGFsX3JlYWRzID8/ICdOL0EnLFxuICAgICAgICBtYXBwZWRfcmVhZHM6IHBpY2tDb2x1bW4ocm93LCBjb2xzLm1hcHBlZF9yZWFkc19jb2wpID8/ICdOL0EnLFxuICAgICAgICBwZXJjZW50X21hcHBlZDogcGlja0NvbHVtbihyb3csIGNvbHMucGN0X21hcHBlZF9jb2wpID8/ICdOL0EnLFxuICAgICAgICB1bmlxdWVfcmVhZHM6IHBpY2tDb2x1bW4ocm93LCBjb2xzLnVuaXF1ZV9yZWFkc19jb2wpID8/ICdOL0EnLFxuICAgICAgICBwZXJjZW50X3VuaXF1ZTogcGlja0NvbHVtbihyb3csIGNvbHMucGN0X3VuaXF1ZV9jb2wpID8/ICdOL0EnXG4gICAgICB9KTtcbiAgICB9XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICBjb25zb2xlLndhcm4oY2hhbGsueWVsbG93KGBXYXJuaW5nOiBDb3VsZCBub3QgcGFyc2UgbWFwcGluZyBzdGF0czogJHtlfWApKTtcbiAgfVxuICByZXR1cm4gc3RhdHM7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGdldEFzc2VtYmx5U3RhdHMoaW5wdXREaXI6IHN0cmluZywgY29uZmlnOiBBcHBDb25maWcpOiBQcm9taXNlPEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+Pj4ge1xuICBjb25zdCBzdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+ID0gW107XG4gIGNvbnN0IGNvbHMgPSBjb25maWcuY29sdW1uX21hcHBpbmcuYXNzZW1ibHlfc3RhdHM7XG5cbiAgY29uc3Qgd29ya2Jvb2tQYXRoID0gYXdhaXQgZmluZFN0YXRzV29ya2Jvb2soaW5wdXREaXIsIEFTU0VNQkxZX1NUQVRTX1BBVFRFUk5TLCBBU1NFTUJMWV9TVEFUU19ESVJTKTtcbiAgaWYgKHdvcmtib29rUGF0aCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KGAgIEFzc2VtYmx5IHN0YXRzOiAke3BhdGguYmFzZW5hbWUod29ya2Jvb2tQYXRoKX1gKSk7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgcmVhZEV4Y2VsUm93cyh3b3JrYm9va1BhdGgpO1xuICAgICAgZm9yIChjb25zdCByb3cgb2YgZGF0YSkge1xuICAgICAgICBjb25zdCBzYW1wbGUgPSBwaWNrQ29sdW1uKHJvdywgY29scy5zYW1wbGVfY29sKTtcbiAgICAgICAgXG4gICAgICAgIC8vIFNraXAgcm93IGlmIGl0IGRvZXNuJ3QgY29udGFpbiBhIHZhbGlkIHNhbXBsZSBuYW1lXG4gICAgICAgIGlmICghaXNTYW1wbGVOYW1lVmFsaWQoc2FtcGxlKSkge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIFxuICAgICAgICBzdGF0cy5wdXNoKHtcbiAgICAgICAgICBzYW1wbGU6IHNhbXBsZSA/PyAnVW5rbm93bicsXG4gICAgICAgICAgbnVtX3RyYW5zY3JpcHRzOiBwaWNrQ29sdW1uKHJvdywgY29scy50cmFuc2NyaXB0c19jb2wpID8/ICcwJyxcbiAgICAgICAgICB0b3RhbF9icDogcGlja0NvbHVtbihyb3csIGNvbHMudG90YWxfYnBfY29sKSA/PyAnTi9BJyxcbiAgICAgICAgICBtZWFuX3NpemU6IHBpY2tDb2x1bW4ocm93LCBjb2xzLm1lYW5fc2l6ZV9jb2wpID8/ICcwJyxcbiAgICAgICAgICBtYXhfc2l6ZTogcGlja0NvbHVtbihyb3csIGNvbHMubWF4X3NpemVfY29sKSA/PyAnMCdcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm4gc3RhdHM7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgV2FybmluZzogQ291bGQgbm90IHBhcnNlIGFzc2VtYmx5IHdvcmtib29rOiAke2V9YCkpO1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGZhc3RhRGlycyA9IFtcbiAgICAnMDRfdHJhbnNjcmlwdF9zZXF1ZW5jZXNfZmFzdGEnLFxuICAgICcwNF9UcmFuc2NyaXB0X1NlcXVlbmNlc19GQVNUQScsXG4gICAgJzAzX3RyYW5zY3JpcHRfYXNzZW1ibHlfZ3RmJyxcbiAgICAnMDNfVHJhbnNjcmlwdF9Bc3NlbWJseV9HVEYnLFxuICAgICcwNF90cmFuc2NyaXB0X2Fzc2VtYmx5X2d0ZidcbiAgXTtcbiAgZm9yIChjb25zdCByZWwgb2YgZmFzdGFEaXJzKSB7XG4gICAgY29uc3QgZGlyID0gcGF0aC5qb2luKGlucHV0RGlyLCByZWwpO1xuICAgIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGlyKSkpIGNvbnRpbnVlO1xuXG4gICAgY29uc3QgZmlsZXMgPSAoYXdhaXQgZnMucmVhZGRpcihkaXIpKVxuICAgICAgLmZpbHRlcigoZikgPT4gL1xcLihmYXN0YXxmYSkkL2kudGVzdChmKSlcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBhLmxvY2FsZUNvbXBhcmUoYikpO1xuXG4gICAgZm9yIChjb25zdCBmaWxlIG9mIGZpbGVzKSB7XG4gICAgICBpZiAoL2dmZmNvbXBhcmV8bm92ZWx8bWVyZ2VkX3RyYW5zY3JpcHRzL2kudGVzdChmaWxlKSAmJiAhL15tZXJnZWRcXC5mYXN0YSQvaS50ZXN0KGZpbGUpKSB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY29uc3QgZmlsZVBhdGggPSBwYXRoLmpvaW4oZGlyLCBmaWxlKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJvdyA9IGF3YWl0IHBhcnNlRmFzdGFBc3NlbWJseVN0YXRzKGZpbGVQYXRoKTtcbiAgICAgICAgY29uc3Qgc2FtcGxlTGFiZWwgPSAvXm1lcmdlZC9pLnRlc3QoZmlsZSlcbiAgICAgICAgICA/ICdtZXJnZWQuZmFzdGEnXG4gICAgICAgICAgOiByb3cuc2FtcGxlLnJlcGxhY2UoL0FsaWduZWRfdHJhbnNjcmlwdCQvaSwgJycpLnJlcGxhY2UoL0FsaWduZWRfPy9pLCAnJykgfHwgcm93LnNhbXBsZTtcbiAgICAgICAgc3RhdHMucHVzaCh7XG4gICAgICAgICAgc2FtcGxlOiBzYW1wbGVMYWJlbCxcbiAgICAgICAgICBudW1fdHJhbnNjcmlwdHM6IHJvdy5udW1fdHJhbnNjcmlwdHMsXG4gICAgICAgICAgdG90YWxfYnA6IHJvdy50b3RhbF9icCxcbiAgICAgICAgICBtZWFuX3NpemU6IHJvdy5tZWFuX3NpemUsXG4gICAgICAgICAgbWF4X3NpemU6IHJvdy5tYXhfc2l6ZVxuICAgICAgICB9KTtcbiAgICAgICAgY29uc29sZS5sb2coY2hhbGsuZ3JheShgICBBc3NlbWJseSBmcm9tIEZBU1RBOiAke2ZpbGV9ICgke3Jvdy5udW1fdHJhbnNjcmlwdHN9IHRyYW5zY3JpcHRzKWApKTtcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgV2FybmluZzogQ291bGQgbm90IHBhcnNlICR7ZmlsZX06ICR7ZX1gKSk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChzdGF0cy5sZW5ndGgpIGJyZWFrO1xuICB9XG5cbiAgaWYgKHN0YXRzLmxlbmd0aCA9PT0gMCkge1xuICAgIGNvbnNvbGUud2FybihjaGFsay55ZWxsb3coJ1dhcm5pbmc6IE5vIGFzc2VtYmx5IHN0YXRpc3RpY3MgZm91bmQgKHdvcmtib29rIG9yIHBlci1zYW1wbGUgRkFTVEEvR1RGKScpKTtcbiAgfVxuICByZXR1cm4gc3RhdHM7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBhcnNlTm92ZWxJc29mb3Jtc0luZm8oaW5wdXREaXI6IHN0cmluZyk6IFByb21pc2U8eyBjb3VudDogbnVtYmVyOyBmaWxlTmFtZTogc3RyaW5nIH0gfCBudWxsPiB7XG4gIGNvbnN0IHBvc3NpYmxlRGlycyA9IFtcbiAgICBwYXRoLmpvaW4oaW5wdXREaXIsICcwM190cmFuc2NyaXB0X2Fzc2VtYmx5X2d0ZicpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJ0RhdGFfZGVsaXZlcmFibGVzJywgJzAzX3RyYW5zY3JpcHRfYXNzZW1ibHlfZ3RmJyksXG4gICAgcGF0aC5qb2luKGlucHV0RGlyLCAnMDNfYXNzZW1ibHlfZ3RmJyksXG4gICAgcGF0aC5qb2luKGlucHV0RGlyLCAnMDNfYXNzZW1ibHknKSxcbiAgICBpbnB1dERpclxuICBdO1xuXG4gIGZvciAoY29uc3QgZGlyIG9mIHBvc3NpYmxlRGlycykge1xuICAgIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGlyKSkpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGZpbGVzID0gYXdhaXQgZnMucmVhZGRpcihkaXIpO1xuXG4gICAgY29uc3QgdGFyZ2V0RmlsZSA9IGZpbGVzLmZpbmQoZiA9PlxuICAgICAgL25vdmVsL2kudGVzdChmKSAmJiAvXFwuKGd0ZnxnZmZ8Z2ZmM3xmYXxmYXN0YXx0eHQpJC9pLnRlc3QoZilcbiAgICApO1xuXG4gICAgaWYgKHRhcmdldEZpbGUpIHtcbiAgICAgIGNvbnN0IGZpbGVQYXRoID0gcGF0aC5qb2luKGRpciwgdGFyZ2V0RmlsZSk7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBjb250ZW50ID0gYXdhaXQgZnMucmVhZEZpbGUoZmlsZVBhdGgsICd1dGY4Jyk7XG4gICAgICAgIGNvbnN0IGxpbmVzID0gY29udGVudC5zcGxpdCgvXFxyP1xcbi8pLm1hcChsID0+IGwudHJpbSgpKS5maWx0ZXIobCA9PiBsLmxlbmd0aCA+IDApO1xuICAgICAgICBjb25zdCBub25Db21tZW50TGluZXMgPSBsaW5lcy5maWx0ZXIobCA9PiAhbC5zdGFydHNXaXRoKCcjJykpO1xuXG4gICAgICAgIGxldCBjb3VudCA9IDA7XG4gICAgICAgIGlmICgvXFwuKGZhfGZhc3RhKSQvaS50ZXN0KHRhcmdldEZpbGUpKSB7XG4gICAgICAgICAgY291bnQgPSBub25Db21tZW50TGluZXMuZmlsdGVyKGwgPT4gbC5zdGFydHNXaXRoKCc+JykpLmxlbmd0aDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBHVEYvR0ZGIHBhcnNpbmdcbiAgICAgICAgICBjb25zdCB0cmFuc2NyaXB0TGluZXMgPSBub25Db21tZW50TGluZXMuZmlsdGVyKGwgPT4ge1xuICAgICAgICAgICAgY29uc3QgcGFydHMgPSBsLnNwbGl0KCdcXHQnKTtcbiAgICAgICAgICAgIHJldHVybiBwYXJ0cy5sZW5ndGggPj0gMyAmJiAvXih0cmFuc2NyaXB0fG1STkEpJC9pLnRlc3QocGFydHNbMl0pO1xuICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgaWYgKHRyYW5zY3JpcHRMaW5lcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBjb3VudCA9IHRyYW5zY3JpcHRMaW5lcy5sZW5ndGg7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGNvbnN0IHRyYW5zY3JpcHRJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICAgICAgICAgIGZvciAoY29uc3QgbGluZSBvZiBub25Db21tZW50TGluZXMpIHtcbiAgICAgICAgICAgICAgY29uc3QgbWF0Y2ggPSBsaW5lLm1hdGNoKC90cmFuc2NyaXB0X2lkXFxzK1tcIiddPyhbXlwiJztdKylbXCInXT8vaSk7XG4gICAgICAgICAgICAgIGlmIChtYXRjaCkge1xuICAgICAgICAgICAgICAgIHRyYW5zY3JpcHRJZHMuYWRkKG1hdGNoWzFdKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRyYW5zY3JpcHRJZHMuc2l6ZSA+IDApIHtcbiAgICAgICAgICAgICAgY291bnQgPSB0cmFuc2NyaXB0SWRzLnNpemU7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBjb3VudCA9IG5vbkNvbW1lbnRMaW5lcy5sZW5ndGg7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc29sZS5sb2coY2hhbGsuZ3JlZW4oYCAgUGFyc2VkIG5vdmVsIGlzb2Zvcm1zIGNvdW50OiAke2NvdW50LnRvTG9jYWxlU3RyaW5nKCl9IGZyb20gJHt0YXJnZXRGaWxlfWApKTtcbiAgICAgICAgcmV0dXJuIHsgY291bnQsIGZpbGVOYW1lOiB0YXJnZXRGaWxlIH07XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgV2FybmluZzogQ291bGQgbm90IHBhcnNlIG5vdmVsIGlzb2Zvcm1zIGZpbGUgJHt0YXJnZXRGaWxlfTogJHtlcnJ9YCkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG5mdW5jdGlvbiBmaW5kTnVtZXJpY0NvbHVtbihkYXRhOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPltdLCBhbGlhc2VzOiBzdHJpbmdbXSk6IHN0cmluZyB8IG51bGwge1xuICBpZiAoIWRhdGE/Lmxlbmd0aCkgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGNvbHVtbnMgPSBPYmplY3Qua2V5cyhkYXRhWzBdKTtcbiAgY29uc3Qgbm9ybU1hcDogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHt9O1xuICBmb3IgKGNvbnN0IGNvbCBvZiBjb2x1bW5zKSB7XG4gICAgbm9ybU1hcFtub3JtQ29sKGNvbCldID0gY29sO1xuICB9XG5cbiAgZm9yIChjb25zdCBhbGlhcyBvZiBhbGlhc2VzKSB7XG4gICAgY29uc3QgbmMgPSBub3JtQ29sKGFsaWFzKTtcbiAgICBjb25zdCBtYXRjaGVkQ29sID0gbm9ybU1hcFtuY107XG4gICAgaWYgKG1hdGNoZWRDb2wpIHtcbiAgICAgIGxldCBudW1lcmljQ291bnQgPSAwO1xuICAgICAgbGV0IHRvdGFsQ2hlY2tlZCA9IDA7XG4gICAgICBmb3IgKGNvbnN0IHJvdyBvZiBkYXRhLnNsaWNlKDAsIDE1KSkge1xuICAgICAgICBjb25zdCB2YWwgPSByb3dbbWF0Y2hlZENvbF07XG4gICAgICAgIGlmICh2YWwgIT09IHVuZGVmaW5lZCAmJiB2YWwgIT09IG51bGwgJiYgdmFsICE9PSAnJykge1xuICAgICAgICAgIHRvdGFsQ2hlY2tlZCsrO1xuICAgICAgICAgIGNvbnN0IG51bSA9IGFzRmxvYXQodmFsKTtcbiAgICAgICAgICBpZiAobnVtICE9PSBudWxsICYmICFOdW1iZXIuaXNOYU4obnVtKSkge1xuICAgICAgICAgICAgbnVtZXJpY0NvdW50Kys7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAodG90YWxDaGVja2VkID09PSAwIHx8IChudW1lcmljQ291bnQgLyB0b3RhbENoZWNrZWQpID49IDAuNSkge1xuICAgICAgICByZXR1cm4gbWF0Y2hlZENvbDtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGZpbmRFeGNlbEZpbGVzUmVjdXJzaXZlKGRpcjogc3RyaW5nLCBwcmVkaWNhdGU6IChuYW1lOiBzdHJpbmcpID0+IGJvb2xlYW4pOiBQcm9taXNlPHN0cmluZ1tdPiB7XG4gIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGlyKSkpIHJldHVybiBbXTtcbiAgY29uc3QgcmVzdWx0czogc3RyaW5nW10gPSBbXTtcblxuICBhc3luYyBmdW5jdGlvbiBzY2FuKGN1cnJlbnREaXI6IHN0cmluZywgZGVwdGg6IG51bWJlcikge1xuICAgIGlmIChkZXB0aCA+IDMpIHJldHVybjsgLy8gU2FmZWd1YXJkXG4gICAgY29uc3QgbmFtZSA9IHBhdGguYmFzZW5hbWUoY3VycmVudERpcikudG9Mb3dlckNhc2UoKTtcbiAgICBpZiAobmFtZS5pbmNsdWRlcygncmF3X2RhdGEnKSB8fCBuYW1lLmluY2x1ZGVzKCdmYXN0YScpIHx8IG5hbWUuaW5jbHVkZXMoJ2d0ZicpKSByZXR1cm47IC8vIFNraXAgbGFyZ2UgZm9sZGVyc1xuXG4gICAgY29uc3QgZW50cmllcyA9IGF3YWl0IGZzLnJlYWRkaXIoY3VycmVudERpciwgeyB3aXRoRmlsZVR5cGVzOiB0cnVlIH0pO1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgZW50cmllcykge1xuICAgICAgY29uc3QgZnVsbFBhdGggPSBwYXRoLmpvaW4oY3VycmVudERpciwgZW50cnkubmFtZSk7XG4gICAgICBpZiAoZW50cnkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICBhd2FpdCBzY2FuKGZ1bGxQYXRoLCBkZXB0aCArIDEpO1xuICAgICAgfSBlbHNlIGlmIChlbnRyeS5pc0ZpbGUoKSAmJiAvXFwuKHhsc3h8eGxzfGNzdikkL2kudGVzdChlbnRyeS5uYW1lKSAmJiBwcmVkaWNhdGUoZW50cnkubmFtZS50b0xvd2VyQ2FzZSgpKSkge1xuICAgICAgICByZXN1bHRzLnB1c2goZnVsbFBhdGgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGF3YWl0IHNjYW4oZGlyLCAwKTtcbiAgcmV0dXJuIHJlc3VsdHM7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGNob29zZUZpbGUoZmlsZXM6IHN0cmluZ1tdKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGlmICghZmlsZXMgfHwgZmlsZXMubGVuZ3RoID09PSAwKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgZXhpc3Rpbmc6IHN0cmluZ1tdID0gW107XG4gIGZvciAoY29uc3QgZiBvZiBmaWxlcykge1xuICAgIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKGYpKSB7XG4gICAgICBleGlzdGluZy5wdXNoKGYpO1xuICAgIH1cbiAgfVxuICBpZiAoZXhpc3RpbmcubGVuZ3RoID09PSAwKSByZXR1cm4gbnVsbDtcblxuICBjb25zdCBzdGF0cyA9IGF3YWl0IFByb21pc2UuYWxsKFxuICAgIGV4aXN0aW5nLm1hcChhc3luYyAoZikgPT4ge1xuICAgICAgY29uc3QgcyA9IGF3YWl0IGZzLnN0YXQoZik7XG4gICAgICByZXR1cm4geyBmaWxlOiBmLCBtdGltZTogcy5tdGltZU1zLCBzaXplOiBzLnNpemUgfTtcbiAgICB9KVxuICApO1xuXG4gIHN0YXRzLnNvcnQoKGEsIGIpID0+IGIubXRpbWUgLSBhLm10aW1lIHx8IGIuc2l6ZSAtIGEuc2l6ZSk7XG4gIHJldHVybiBzdGF0c1swXS5maWxlO1xufVxuXG5mdW5jdGlvbiBlbnN1cmVSb3dzSGF2ZUtleXMoXG4gIHJvd3M6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PixcbiAga2V5czogc3RyaW5nW10sXG4gIHdhcm5pbmdNZXNzYWdlOiBzdHJpbmcsXG4gIGV4dHJhPzogUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbik6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiB7XG4gIGlmICghcm93cyB8fCByb3dzLmxlbmd0aCA9PT0gMCkge1xuICAgIGNvbnN0IHI6IFJlY29yZDxzdHJpbmcsIHVua25vd24+ID0ge307XG4gICAgZm9yIChjb25zdCBrIG9mIGtleXMpIHtcbiAgICAgIHJba10gPSAnJztcbiAgICB9XG4gICAgY29uc3QgZmlyc3QgPSBrZXlzWzBdO1xuICAgIGlmIChmaXJzdCkge1xuICAgICAgcltmaXJzdF0gPSB3YXJuaW5nTWVzc2FnZTtcbiAgICB9XG4gICAgaWYgKGV4dHJhKSB7XG4gICAgICBPYmplY3QuYXNzaWduKHIsIGV4dHJhKTtcbiAgICB9XG4gICAgcmV0dXJuIFtyXTtcbiAgfVxuXG4gIGxldCBiYWQgPSBmYWxzZTtcbiAgZm9yIChjb25zdCByIG9mIHJvd3MpIHtcbiAgICBpZiAoIXIgfHwgdHlwZW9mIHIgIT09ICdvYmplY3QnKSB7XG4gICAgICBiYWQgPSB0cnVlO1xuICAgICAgYnJlYWs7XG4gICAgfVxuICAgIGZvciAoY29uc3QgayBvZiBrZXlzKSB7XG4gICAgICBpZiAoIShrIGluIHIpKSB7XG4gICAgICAgIGJhZCA9IHRydWU7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYmFkKSBicmVhaztcbiAgfVxuXG4gIGlmICghYmFkKSByZXR1cm4gcm93cztcblxuICBjb25zdCByOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuICBmb3IgKGNvbnN0IGsgb2Yga2V5cykge1xuICAgIHJba10gPSAnJztcbiAgfVxuICBjb25zdCBmaXJzdCA9IGtleXNbMF07XG4gIGlmIChmaXJzdCkge1xuICAgIHJbZmlyc3RdID0gd2FybmluZ01lc3NhZ2U7XG4gIH1cbiAgaWYgKGV4dHJhKSB7XG4gICAgT2JqZWN0LmFzc2lnbihyLCBleHRyYSk7XG4gIH1cbiAgcmV0dXJuIFtyXTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0UGF0aHdheVN0YXRzKGlucHV0RGlyOiBzdHJpbmcsIGNvbmZpZzogQXBwQ29uZmlnKTogUHJvbWlzZTxBcnJheTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4+IHtcbiAgbGV0IHN0YXRzOiBBcnJheTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPj4gPSBbXTtcbiAgY29uc3QgY29scyA9IGNvbmZpZy5jb2x1bW5fbWFwcGluZy5wYXRod2F5X3N0YXRzO1xuICBjb25zdCBwYXRod2F5RGlyID0gcGF0aC5qb2luKGlucHV0RGlyLCAnMDdfU2lnbmlmaWNhbnRfREdFX3BhdGh3YXlzJyk7XG5cbiAgbGV0IGZpbGVzOiBzdHJpbmdbXSA9IFtdO1xuICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhwYXRod2F5RGlyKSkge1xuICAgIGZpbGVzID0gYXdhaXQgZmluZEV4Y2VsRmlsZXMocGF0aHdheURpciwgKG4pID0+IG4uZW5kc1dpdGgoJy54bHN4JykgfHwgbi5lbmRzV2l0aCgnLnhscycpKTtcbiAgfVxuICBpZiAoZmlsZXMubGVuZ3RoID09PSAwKSB7XG4gICAgZmlsZXMgPSBhd2FpdCBmaW5kRXhjZWxGaWxlc1JlY3Vyc2l2ZShpbnB1dERpciwgKG4pID0+XG4gICAgICBuLmluY2x1ZGVzKCdzaWduaWZpY2FudCcpICYmIG4uaW5jbHVkZXMoJ2RnZScpICYmIG4uaW5jbHVkZXMoJ3BhdGh3YXknKVxuICAgICk7XG4gIH1cbiAgaWYgKGZpbGVzLmxlbmd0aCA9PT0gMCkge1xuICAgIGZpbGVzID0gYXdhaXQgZmluZEV4Y2VsRmlsZXNSZWN1cnNpdmUoaW5wdXREaXIsIChuKSA9PiBuLmluY2x1ZGVzKCdkZ2UnKSAmJiBuLmluY2x1ZGVzKCdwYXRod2F5JykpO1xuICB9XG4gIGlmIChmaWxlcy5sZW5ndGggPT09IDApIHtcbiAgICBmaWxlcyA9IGF3YWl0IGZpbmRFeGNlbEZpbGVzUmVjdXJzaXZlKGlucHV0RGlyLCAobikgPT4gbi5pbmNsdWRlcygna2VnZycpKTtcbiAgfVxuXG4gIGZpbGVzID0gQXJyYXkuZnJvbShuZXcgU2V0KGZpbGVzKSk7XG4gIGNvbnN0IGZpbGVQYXRoID0gYXdhaXQgY2hvb3NlRmlsZShmaWxlcyk7XG4gIGlmIChmaWxlUGF0aCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zb2xlLmxvZyhjaGFsay5jeWFuKGAgICAgW1BhdGh3YXlzXSBQcm9jZXNzaW5nOiAke3BhdGguYmFzZW5hbWUoZmlsZVBhdGgpfWApKTtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkRXhjZWxSb3dzKGZpbGVQYXRoKTtcbiAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICAgIFBhcnNlZCAke2RhdGEubGVuZ3RoLnRvTG9jYWxlU3RyaW5nKCl9IHJvd3NgKSk7XG5cbiAgICAgIGNvbnN0IGxldmVsMUNvbCA9IGZpbmRDb2x1bW4oZGF0YSwgY29scy5sZXZlbDFfY29sKTtcbiAgICAgIGNvbnN0IGxldmVsMkNvbCA9IGZpbmRDb2x1bW4oZGF0YSwgY29scy5sZXZlbDJfY29sKTtcbiAgICAgIGNvbnN0IGNvdW50Q29sID0gZmluZE51bWVyaWNDb2x1bW4oZGF0YSwgY29scy5jb3VudF9jb2wpO1xuXG4gICAgICBpZiAoIWxldmVsMUNvbCAmJiAhbGV2ZWwyQ29sICYmICFjb3VudENvbCkge1xuICAgICAgICByZXR1cm4gZW5zdXJlUm93c0hhdmVLZXlzKFxuICAgICAgICAgIFtdLFxuICAgICAgICAgIFsnbGV2ZWwxJywgJ2xldmVsMicsICdjb3VudCddLFxuICAgICAgICAgICdQYXRod2F5IGNvbHVtbnMgbm90IHJlY29nbml6ZWQnLFxuICAgICAgICAgIHsgbGV2ZWwyOiBgRmlsZTogJHtwYXRoLnJlbGF0aXZlKGlucHV0RGlyLCBmaWxlUGF0aCkucmVwbGFjZSgvXFxcXC9nLCAnLycpfWAgfVxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBmb3IgKGNvbnN0IHJvdyBvZiBkYXRhKSB7XG4gICAgICAgIGNvbnN0IGxldmVsMSA9IGxldmVsMUNvbCA/IFN0cmluZyhwaWNrQ29sdW1uKHJvdywgW2xldmVsMUNvbF0pID8/ICcnKS50cmltKCkgOiAnJztcbiAgICAgICAgY29uc3QgbGV2ZWwyID0gbGV2ZWwyQ29sID8gU3RyaW5nKHBpY2tDb2x1bW4ocm93LCBbbGV2ZWwyQ29sXSkgPz8gJycpLnRyaW0oKSA6ICcnO1xuICAgICAgICBjb25zdCBjb3VudCA9IGNvdW50Q29sID8gYXNJbnQocGlja0NvbHVtbihyb3csIFtjb3VudENvbF0pKSA/PyAwIDogMDtcblxuICAgICAgICBpZiAobGV2ZWwxIHx8IGxldmVsMikge1xuICAgICAgICAgIHN0YXRzLnB1c2goe1xuICAgICAgICAgICAgbGV2ZWwxOiBsZXZlbDEgfHwgJ1Vua25vd24nLFxuICAgICAgICAgICAgbGV2ZWwyOiBsZXZlbDIgfHwgJ1Vua25vd24nLFxuICAgICAgICAgICAgcGF0aHdheTogbGV2ZWwyIHx8ICdVbmtub3duJyxcbiAgICAgICAgICAgIGNvdW50XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUud2FybihjaGFsay55ZWxsb3coYFdhcm5pbmc6IENvdWxkIG5vdCBwYXJzZSBwYXRod2F5IHN0YXRzIGZyb20gJHtmaWxlUGF0aH06ICR7ZXJyfWApKTtcbiAgICB9XG4gIH1cblxuICBzdGF0cy5zb3J0KChhLCBiKSA9PiAoYi5jb3VudCBhcyBudW1iZXIpIC0gKGEuY291bnQgYXMgbnVtYmVyKSk7XG4gIHN0YXRzID0gc3RhdHMuc2xpY2UoMCwgNTApO1xuXG4gIGlmIChmaWxlcy5sZW5ndGggPT09IDApIHtcbiAgICByZXR1cm4gZW5zdXJlUm93c0hhdmVLZXlzKFxuICAgICAgW10sXG4gICAgICBbJ2xldmVsMScsICdsZXZlbDInLCAnY291bnQnXSxcbiAgICAgICdObyBwYXRod2F5IGZpbGUgZm91bmQnLFxuICAgICAgeyBsZXZlbDI6ICdFeHBlY3RlZCBpbiAwN19TaWduaWZpY2FudF9ER0VfcGF0aHdheXMgb3IgbWF0Y2hpbmcgKlBhdGh3YXkqLnhsc3gnIH1cbiAgICApO1xuICB9XG5cbiAgaWYgKHN0YXRzLmxlbmd0aCA+IDAgJiYgIXN0YXRzLnNvbWUocyA9PiBzLmxldmVsMSAmJiBzLmxldmVsMSAhPT0gJ1Vua25vd24nICYmIHMubGV2ZWwxICE9PSAnJykpIHtcbiAgICByZXR1cm4gZW5zdXJlUm93c0hhdmVLZXlzKFxuICAgICAgW10sXG4gICAgICBbJ2xldmVsMScsICdsZXZlbDInLCAnY291bnQnXSxcbiAgICAgICdQYXRod2F5IGNvbHVtbnMgbm90IHJlY29nbml6ZWQnLFxuICAgICAgeyBsZXZlbDI6IFwiRm91bmQgZmlsZSBidXQgJ2xldmVsMScgY29sdW1uIHdhcyBtaXNzaW5nIG9yIGVtcHR5LlwiIH1cbiAgICApO1xuICB9XG5cbiAgcmV0dXJuIGVuc3VyZVJvd3NIYXZlS2V5cyhzdGF0cywgWydsZXZlbDEnLCAnbGV2ZWwyJywgJ2NvdW50J10sICdQYXRod2F5IHN0YXRzIHVuYXZhaWxhYmxlJyk7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGdldEdPRGlzdHJpYnV0aW9uKGlucHV0RGlyOiBzdHJpbmcpOiBQcm9taXNlPEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+Pj4ge1xuICBjb25zb2xlLmxvZyhjaGFsay5ncmF5KCcgIEdPIGRpc3RyaWJ1dGlvbjogbG9va2luZyBmb3IgejJfc2lnREdFX0dPX1N0YXRpc3RpY3MudHh0Li4uJykpO1xuICBjb25zdCBnb0RpciA9IHBhdGguam9pbihpbnB1dERpciwgJzA2X1NpZ25pZmljYW50X0RHRV9HTycpO1xuICBsZXQgdGFyZ2V0RmlsZSA9IHBhdGguam9pbihnb0RpciwgJ3oyX3NpZ0RHRV9HT19TdGF0aXN0aWNzLnR4dCcpO1xuXG4gIGxldCBzdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+ID0gW107XG5cbiAgLy8gSGVscGVyIHNlYXJjaCBmdW5jdGlvbiB0byBzY2FuIGZvciB0aGUgdGFyZ2V0IGZpbGUgcmVjdXJzaXZlbHkgaWYgbm90IGZvdW5kIGluIDA2X1NpZ25pZmljYW50X0RHRV9HT1xuICBhc3luYyBmdW5jdGlvbiBzZWFyY2goZGlyOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgICBpZiAoIShhd2FpdCBmcy5wYXRoRXhpc3RzKGRpcikpKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBlbnRyaWVzID0gYXdhaXQgZnMucmVhZGRpcihkaXIsIHsgd2l0aEZpbGVUeXBlczogdHJ1ZSB9KTtcbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIHtcbiAgICAgIGlmIChlbnRyeS5uYW1lLnN0YXJ0c1dpdGgoJy4nKSB8fCBlbnRyeS5uYW1lID09PSAnbm9kZV9tb2R1bGVzJyB8fCBlbnRyeS5uYW1lID09PSAnLnZlbnYnKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGZ1bGxQYXRoID0gcGF0aC5qb2luKGRpciwgZW50cnkubmFtZSk7XG4gICAgICBpZiAoZW50cnkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICBjb25zdCBmb3VuZCA9IGF3YWl0IHNlYXJjaChmdWxsUGF0aCk7XG4gICAgICAgIGlmIChmb3VuZCkgcmV0dXJuIGZvdW5kO1xuICAgICAgfSBlbHNlIGlmIChlbnRyeS5uYW1lID09PSAnejJfc2lnREdFX0dPX1N0YXRpc3RpY3MudHh0Jykge1xuICAgICAgICByZXR1cm4gZnVsbFBhdGg7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgaWYgKCEoYXdhaXQgZnMucGF0aEV4aXN0cyh0YXJnZXRGaWxlKSkpIHtcbiAgICBjb25zdCBmb3VuZFBhdGggPSBhd2FpdCBzZWFyY2goaW5wdXREaXIpO1xuICAgIGlmIChmb3VuZFBhdGgpIHtcbiAgICAgIHRhcmdldEZpbGUgPSBmb3VuZFBhdGg7XG4gICAgfVxuICB9XG5cbiAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHModGFyZ2V0RmlsZSkpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgY29udGVudCA9IGF3YWl0IGZzLnJlYWRGaWxlKHRhcmdldEZpbGUsICd1dGYtOCcpO1xuICAgICAgY29uc3QgbGluZXMgPSBjb250ZW50LnNwbGl0KC9cXHI/XFxuLykubWFwKGwgPT4gbC50cmltKCkpLmZpbHRlcihsID0+IGwubGVuZ3RoID4gMCk7XG4gICAgICBpZiAobGluZXMubGVuZ3RoID4gMSkge1xuICAgICAgICBsZXQgaGVhZGVycyA9IGxpbmVzWzBdLnNwbGl0KCdcXHQnKS5tYXAoaCA9PiBoLnRyaW0oKSkuZmlsdGVyKGggPT4gaC5sZW5ndGggPiAwKTtcbiAgICAgICAgaWYgKGhlYWRlcnMubGVuZ3RoIDwgMykge1xuICAgICAgICAgIGhlYWRlcnMgPSBsaW5lc1swXS5zcGxpdCgvXFxzKy8pLm1hcChoID0+IGgudHJpbSgpKS5maWx0ZXIoaCA9PiBoLmxlbmd0aCA+IDApO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgY29tYklkeCA9IGhlYWRlcnMuZmluZEluZGV4KGggPT4gWydDT01CSU5BVElPTicsICdTQU1QTEUnLCAnU0FNUExFIE5BTUUnXS5pbmNsdWRlcyhoLnRvVXBwZXJDYXNlKCkpKTtcbiAgICAgICAgY29uc3Qgc2lnRGdlSWR4ID0gaGVhZGVycy5maW5kSW5kZXgoaCA9PiBbJ1NJR0RHRScsICdTSUdOSUZJQ0FOVCBER0UnXS5pbmNsdWRlcyhoLnRvVXBwZXJDYXNlKCkpKTtcbiAgICAgICAgY29uc3Qgc3FHb0lkeCA9IGhlYWRlcnMuZmluZEluZGV4KGggPT4gWydTUUdPJywgJ1NFUSBXSVRIIEdPJywgJyMgU0VRIFdJVEggR08nXS5pbmNsdWRlcyhoLnRvVXBwZXJDYXNlKCkpKTtcbiAgICAgICAgY29uc3QgYnBJZHggPSBoZWFkZXJzLmZpbmRJbmRleChoID0+IFsnQlAnLCAnQklPTE9HSUNBTCBQUk9DRVNTJ10uaW5jbHVkZXMoaC50b1VwcGVyQ2FzZSgpKSk7XG4gICAgICAgIGNvbnN0IGNjSWR4ID0gaGVhZGVycy5maW5kSW5kZXgoaCA9PiBbJ0NDJywgJ0NFTExVTEFSIENPTVBPTkVOVCddLmluY2x1ZGVzKGgudG9VcHBlckNhc2UoKSkpO1xuICAgICAgICBjb25zdCBtZklkeCA9IGhlYWRlcnMuZmluZEluZGV4KGggPT4gWydNRicsICdNT0xFQ1VMQVIgRlVOQ1RJT04nXS5pbmNsdWRlcyhoLnRvVXBwZXJDYXNlKCkpKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8IGxpbmVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgbGV0IHBhcnRzID0gbGluZXNbaV0uc3BsaXQoJ1xcdCcpLm1hcChwID0+IHAudHJpbSgpKTtcbiAgICAgICAgICBpZiAocGFydHMubGVuZ3RoIDwgaGVhZGVycy5sZW5ndGgpIHtcbiAgICAgICAgICAgIHBhcnRzID0gbGluZXNbaV0uc3BsaXQoL1xccysvKS5tYXAocCA9PiBwLnRyaW0oKSkuZmlsdGVyKHAgPT4gcC5sZW5ndGggPiAwKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHBhcnRzLmxlbmd0aCA+PSBoZWFkZXJzLmxlbmd0aCkge1xuICAgICAgICAgICAgc3RhdHMucHVzaCh7XG4gICAgICAgICAgICAgIGNvbWJpbmF0aW9uOiBjb21iSWR4ICE9PSAtMSA/IHBhcnRzW2NvbWJJZHhdIDogYENvbXBhcmlzb24ke2l9YCxcbiAgICAgICAgICAgICAgc2lnX2RnZTogc2lnRGdlSWR4ICE9PSAtMSA/IGFzSW50KHBhcnRzW3NpZ0RnZUlkeF0pIDogMCxcbiAgICAgICAgICAgICAgc3FfZ286IHNxR29JZHggIT09IC0xID8gYXNJbnQocGFydHNbc3FHb0lkeF0pIDogMCxcbiAgICAgICAgICAgICAgYnA6IGJwSWR4ICE9PSAtMSA/IGFzSW50KHBhcnRzW2JwSWR4XSkgOiAwLFxuICAgICAgICAgICAgICBjYzogY2NJZHggIT09IC0xID8gYXNJbnQocGFydHNbY2NJZHhdKSA6IDAsXG4gICAgICAgICAgICAgIG1mOiBtZklkeCAhPT0gLTEgPyBhc0ludChwYXJ0c1ttZklkeF0pIDogMFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm4gc3RhdHM7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zb2xlLndhcm4oY2hhbGsueWVsbG93KGBXYXJuaW5nOiBDb3VsZCBub3QgcGFyc2UgR08gc3RhdGlzdGljcyBmcm9tICR7dGFyZ2V0RmlsZX06ICR7ZXJyfWApKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZW5zdXJlUm93c0hhdmVLZXlzKFxuICAgIHN0YXRzLFxuICAgIFsnY29tYmluYXRpb24nLCAnc2lnX2RnZScsICdzcV9nbycsICdicCcsICdjYycsICdtZiddLFxuICAgICdHTyBzdGF0aXN0aWNzIHVuYXZhaWxhYmxlJyxcbiAgICB7IGNvbWJpbmF0aW9uOiAnRXhwZWN0ZWQgaW4gejJfc2lnREdFX0dPX1N0YXRpc3RpY3MudHh0JyB9XG4gICk7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGV4dHJhY3RIZWF0bWFwRGF0YShmaWxlUGF0aDogc3RyaW5nKTogUHJvbWlzZTx7IHNhbXBsZXM6IHN0cmluZ1tdOyBnZW5lczogc3RyaW5nW107IGV4cHJlc3Npb25NYXRyaXg6IG51bWJlcltdW10gfSB8IG51bGw+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBidWYgPSBhd2FpdCBmcy5yZWFkRmlsZShmaWxlUGF0aCk7XG4gICAgY29uc3Qgd29ya2Jvb2sgPSBYTFNYLnJlYWQoYnVmLCB7XG4gICAgICB0eXBlOiAnYnVmZmVyJyxcbiAgICAgIGNlbGxGb3JtdWxhOiBmYWxzZSxcbiAgICAgIGNlbGxIVE1MOiBmYWxzZSxcbiAgICAgIGNlbGxUZXh0OiBmYWxzZSxcbiAgICAgIGNlbGxTdHlsZXM6IGZhbHNlXG4gICAgfSk7XG5cbiAgICBsZXQgc2hlZXROYW1lID0gd29ya2Jvb2suU2hlZXROYW1lcy5maW5kKHMgPT4gcy50b0xvd2VyQ2FzZSgpID09PSAnaGVhdG1hcF9pbnB1dCcgfHwgcy50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKCdoZWF0bWFwJykpO1xuICAgIGxldCByb3dzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPltdID0gW107XG4gICAgbGV0IGlzRmFsbGJhY2sgPSBmYWxzZTtcblxuICAgIGlmIChzaGVldE5hbWUpIHtcbiAgICAgIGNvbnN0IHNoZWV0ID0gd29ya2Jvb2suU2hlZXRzW3NoZWV0TmFtZV07XG4gICAgICByb3dzID0gWExTWC51dGlscy5zaGVldF90b19qc29uKHNoZWV0KSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPltdO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzaGVldCA9IHdvcmtib29rLlNoZWV0c1t3b3JrYm9vay5TaGVldE5hbWVzWzBdXTtcbiAgICAgIHJvd3MgPSBYTFNYLnV0aWxzLnNoZWV0X3RvX2pzb24oc2hlZXQpIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+W107XG4gICAgICBpc0ZhbGxiYWNrID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAocm93cy5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgZmlyc3RSb3cgPSByb3dzWzBdO1xuICAgIGNvbnN0IGtleXMgPSBPYmplY3Qua2V5cyhmaXJzdFJvdyk7XG5cbiAgICAvLyBGaW5kIGdlbmUgY29sdW1uXG4gICAgbGV0IGdlbmVDb2wgPSBrZXlzLmZpbmQoayA9PiBbJ3NlcXVlbmNlX25hbWUnLCAnc2VxdWVuY2UnLCAnZ2VuZScsICdnZW5lX25hbWUnLCAnZ2VuZV9pZCcsICdpZCcsICdzeW1ib2wnLCAnbmFtZSddLmluY2x1ZGVzKGsudG9Mb3dlckNhc2UoKSkpO1xuICAgIGlmICghZ2VuZUNvbCkgZ2VuZUNvbCA9IGtleXNbMF07XG5cbiAgICAvLyBGaW5kIHNhbXBsZSBjb2x1bW5zXG4gICAgY29uc3Qgbm9uU2FtcGxlQ29scyA9IFtcbiAgICAgICdzZXF1ZW5jZV9uYW1lJywgJ3NlcXVlbmNlIG5hbWUnLCAnZ2VuZScsICdnZW5lIG5hbWUnLCAnZ2VuZV9uYW1lJywgJ2dlbmVfaWQnLCAndHJhbnNjcmlwdF9pZCcsICdpZCcsICdzeW1ib2wnLCAnZ2VuZXN5bWJvbCcsICduYW1lJyxcbiAgICAgICdzYW1wbGVhJywgJ3NhbXBsZWInLFxuICAgICAgJ2xvZ2ZjJywgJ2xvZzJmYycsICdsb2cyZm9sZGNoYW5nZScsICdsZmMnLCAnbG9nMihmb2xkX2NoYW5nZSknLCAnbG9nZm9sZGNoYW5nZScsXG4gICAgICAnbG9nY3BtJywgJ2xvZ19jcG0nLCAnY3BtJywgJ2xvZzJjcG0nLCAnbG9nMl9jcG0nLFxuICAgICAgJ3B2YWx1ZScsICdwLXZhbHVlJywgJ3BfdmFsdWUnLCAncHZhbCcsICdwdmFsdWUnLFxuICAgICAgJ2ZkcicsICdwYWRqJywgJ3F2YWx1ZScsICdxLXZhbHVlJywgJ3FfdmFsdWUnLCAncC1hZGonLCAncF92YWx1ZScsXG4gICAgICAnYmFzZW1lYW4nLCAnYXZlZXhwcicsICdtZWFuJywgJ2Jhc2VfbWVhbicsICdhdmVyYWdlX2V4cHJlc3Npb24nLFxuICAgICAgJ3NlcXVlbmNlIGxlbmd0aCcsICdzZXF1ZW5jZSBkZXNjcmlwdGlvbicsICdibGFzdCB0b3AgaGl0IGRlc2NyaXB0aW9uIChoc3ApJywgJ2JsYXN0IHRvcCBoaXQgYWNjZXNzaW9uJyxcbiAgICAgICdibGFzdCBtaW4gZS12YWx1ZScsICdibGFzdCB0b3AgaGl0IHNpbWlsYXJpdHknLCAnYmxhc3QgdG9wIGhpdCBzY29yZScsICdibGFzdCBoaXQgYWxpZ25tZW50IGxlbmd0aCcsICdibGFzdCB0b3AgaGl0IHBvc2l0aXZlcydcbiAgICBdO1xuICAgIGxldCBzYW1wbGVzID0ga2V5cy5maWx0ZXIoayA9PiBrICE9PSBnZW5lQ29sICYmICFub25TYW1wbGVDb2xzLmluY2x1ZGVzKGsudG9Mb3dlckNhc2UoKSkpO1xuXG4gICAgY29uc3QgZmRyQ29sID0ga2V5cy5maW5kKGsgPT4gWydmZHInLCAncGFkaicsICdxdmFsdWUnLCAncS12YWx1ZScsICdwdmFsdWUnLCAncHZhbCddLmluY2x1ZGVzKGsudG9Mb3dlckNhc2UoKSkpO1xuICAgIGlmIChmZHJDb2wpIHtcbiAgICAgIHJvd3Muc29ydCgoYSwgYikgPT4ge1xuICAgICAgICBjb25zdCB2YWxBID0gYXNGbG9hdChhW2ZkckNvbF0pID8/IDE7XG4gICAgICAgIGNvbnN0IHZhbEIgPSBhc0Zsb2F0KGJbZmRyQ29sXSkgPz8gMTtcbiAgICAgICAgcmV0dXJuIHZhbEEgLSB2YWxCO1xuICAgICAgfSk7XG4gICAgfVxuICAgIFxuICAgIC8vIENhcCB0aGUgaGVhdG1hcCByb3dzIHRvIGF2b2lkIEVKUyBzdHJpbmcgbGltaXQgYW5kIGJyb3dzZXIgY2x1c3RlcmluZyBmcmVlemVzXG4gICAgY29uc3QgbWF4SGVhdG1hcFJvd3MgPSBpc0ZhbGxiYWNrID8gMzAgOiAyMDA7XG4gICAgaWYgKHJvd3MubGVuZ3RoID4gbWF4SGVhdG1hcFJvd3MpIHtcbiAgICAgIHJvd3MgPSByb3dzLnNsaWNlKDAsIG1heEhlYXRtYXBSb3dzKTtcbiAgICB9XG5cbiAgICBjb25zdCBnZW5lczogc3RyaW5nW10gPSBbXTtcbiAgICBjb25zdCBleHByZXNzaW9uTWF0cml4OiBudW1iZXJbXVtdID0gW107XG5cbiAgICBmb3IgKGNvbnN0IHJvdyBvZiByb3dzKSB7XG4gICAgICBjb25zdCBnZW5lTmFtZSA9IFN0cmluZyhyb3dbZ2VuZUNvbF0gfHwgJycpLnRyaW0oKTtcbiAgICAgIGlmICghZ2VuZU5hbWUpIGNvbnRpbnVlO1xuXG4gICAgICBnZW5lcy5wdXNoKGdlbmVOYW1lKTtcbiAgICAgIGNvbnN0IGdlbmVWYWx1ZXM6IG51bWJlcltdID0gW107XG4gICAgICBmb3IgKGNvbnN0IHNhbXBsZSBvZiBzYW1wbGVzKSB7XG4gICAgICAgIGNvbnN0IHZhbCA9IGFzRmxvYXQocm93W3NhbXBsZV0pO1xuICAgICAgICBnZW5lVmFsdWVzLnB1c2godmFsICE9PSBudWxsID8gdmFsIDogMCk7XG4gICAgICB9XG4gICAgICBleHByZXNzaW9uTWF0cml4LnB1c2goZ2VuZVZhbHVlcyk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNhbXBsZXMsXG4gICAgICBnZW5lcyxcbiAgICAgIGV4cHJlc3Npb25NYXRyaXhcbiAgICB9O1xuICB9IGNhdGNoIChlKSB7XG4gICAgY29uc29sZS5lcnJvcihgRXJyb3IgZXh0cmFjdGluZyBoZWF0bWFwIGRhdGEgZnJvbSAke2ZpbGVQYXRofTpgLCBlKTtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBnZXRER0VDb21iaW5lZERhdGEoXG4gIGlucHV0RGlyOiBzdHJpbmcsXG4gIHRocmVzaG9sZHM6IHsgZmRyOiBudW1iZXI7IGxvZzJmYzogbnVtYmVyIH1cbik6IFByb21pc2U8e1xuICBzdGF0czogQXJyYXk8UmVjb3JkPHN0cmluZywgdW5rbm93bj4+O1xuICBsYWJlbHM6IHN0cmluZ1tdO1xuICB1cF9jb3VudHM6IG51bWJlcltdO1xuICBkb3duX2NvdW50czogbnVtYmVyW107XG4gIGZpZ3VyZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+Pjtcbn0+IHtcbiAgY29uc3Qgc3RhdHM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiA9IFtdO1xuICBjb25zdCBsYWJlbHM6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IHVwX2NvdW50czogbnVtYmVyW10gPSBbXTtcbiAgY29uc3QgZG93bl9jb3VudHM6IG51bWJlcltdID0gW107XG4gIGNvbnN0IGZpZ3VyZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIHVua25vd24+PiA9IFtdO1xuXG4gIGNvbnN0IGRnZURpciA9IHBhdGguam9pbihpbnB1dERpciwgJzA1X2RpZmZlcmVudGlhbF9leHByZXNzaW9uX2FuYWx5c2lzJyk7XG4gIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZGdlRGlyKSkpIHtcbiAgICByZXR1cm4geyBzdGF0cywgbGFiZWxzLCB1cF9jb3VudHMsIGRvd25fY291bnRzLCBmaWd1cmVzIH07XG4gIH1cblxuICBjb25zdCBhbGxGaWxlcyA9IGF3YWl0IGZzLnJlYWRkaXIoZGdlRGlyKTtcbiAgY29uc3QgeGxzeEZpbGVzID0gYWxsRmlsZXMuZmlsdGVyKChmKSA9PiBmLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ2RnZScpICYmIC9cXC4oeGxzeHx4bHMpJC9pLnRlc3QoZikpO1xuXG4gIGZ1bmN0aW9uIG5vcm1hbGl6ZUNvbXAobmFtZTogc3RyaW5nKTogc3RyaW5nIHtcbiAgICByZXR1cm4gbmFtZS50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL1tfXFwtXFxzXSsvZywgJycpO1xuICB9XG5cbiAgZnVuY3Rpb24gY29tcGFyZU5vcm0oYTogc3RyaW5nLCBiOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICByZXR1cm4gbm9ybWFsaXplQ29tcChhKSA9PT0gbm9ybWFsaXplQ29tcChiKTtcbiAgfVxuXG4gIC8vIFBhcnNlIHoxX0RHRV9TdGF0aXN0aWNzLnR4dCBpZiBpdCBleGlzdHMgdG8gZ2V0IGV4YWN0IHByZS1jYWxjdWxhdGVkIHN0YXRpc3RpY3NcbiAgY29uc3QgejFQYXRoID0gcGF0aC5qb2luKGRnZURpciwgJ3oxX0RHRV9TdGF0aXN0aWNzLnR4dCcpO1xuICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyh6MVBhdGgpKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHoxQ29udGVudCA9IGF3YWl0IGZzLnJlYWRGaWxlKHoxUGF0aCwgJ3V0ZjgnKTtcbiAgICAgIGNvbnN0IGxpbmVzID0gejFDb250ZW50LnNwbGl0KC9cXHI/XFxuLykubWFwKGwgPT4gbC50cmltKCkpLmZpbHRlcihsID0+IGwubGVuZ3RoID4gMCk7XG4gICAgICBpZiAobGluZXMubGVuZ3RoID4gMSkge1xuICAgICAgICBsZXQgaGVhZGVycyA9IGxpbmVzWzBdLnNwbGl0KCdcXHQnKS5tYXAoaCA9PiBoLnRyaW0oKSkuZmlsdGVyKGggPT4gaC5sZW5ndGggPiAwKTtcbiAgICAgICAgaWYgKGhlYWRlcnMubGVuZ3RoIDwgMykge1xuICAgICAgICAgIGhlYWRlcnMgPSBsaW5lc1swXS5zcGxpdCgvXFxzKy8pLm1hcChoID0+IGgudHJpbSgpKS5maWx0ZXIoaCA9PiBoLmxlbmd0aCA+IDApO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgY29tcElkeCA9IGhlYWRlcnMuZmluZEluZGV4KGggPT4ge1xuICAgICAgICAgIGNvbnN0IG5vcm0gPSBoLnRvVXBwZXJDYXNlKCk7XG4gICAgICAgICAgcmV0dXJuIFsnQ09NQklOQVRJT04nLCAnQ09NUEFSSVNPTicsICdTQU1QTEUnXS5pbmNsdWRlcyhub3JtKSB8fCBub3JtLmluY2x1ZGVzKCdDT01QQVJJU09OJykgfHwgbm9ybS5pbmNsdWRlcygnQ09NQklOQVRJT04nKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgdG90YWxJZHggPSBoZWFkZXJzLmZpbmRJbmRleChoID0+IHtcbiAgICAgICAgICBjb25zdCBub3JtID0gaC50b1VwcGVyQ2FzZSgpO1xuICAgICAgICAgIHJldHVybiBub3JtID09PSAnVE9UJyB8fCBub3JtID09PSAnVE9UQUwnIHx8IG5vcm0gPT09ICdHRU5FUycgfHwgbm9ybS5pbmNsdWRlcygnVE9UQUwnKSB8fCBub3JtLmluY2x1ZGVzKCdHRU5FUycpO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyBVcCAocmF3IHVwcmVndWxhdGVkKVxuICAgICAgICBjb25zdCByYXdVcElkeCA9IGhlYWRlcnMuZmluZEluZGV4KGggPT4gaC50b1VwcGVyQ2FzZSgpID09PSAnVVAnKTtcblxuICAgICAgICAvLyBEd24gKHJhdyBkb3ducmVndWxhdGVkKVxuICAgICAgICBjb25zdCByYXdEb3duSWR4ID0gaGVhZGVycy5maW5kSW5kZXgoaCA9PiBoLnRvVXBwZXJDYXNlKCkgPT09ICdEV04nIHx8IGgudG9VcHBlckNhc2UoKSA9PT0gJ0RPV04nKTtcblxuICAgICAgICAvLyBTaWd1cCAoc2lnbmlmaWNhbnRseSB1cHJlZ3VsYXRlZClcbiAgICAgICAgbGV0IHNpZ1VwSWR4ID0gaGVhZGVycy5maW5kSW5kZXgoaCA9PiB7XG4gICAgICAgICAgY29uc3Qgbm9ybSA9IGgudG9VcHBlckNhc2UoKTtcbiAgICAgICAgICByZXR1cm4gbm9ybSA9PT0gJ1NJR1VQJyB8fCBub3JtID09PSAnU0lHX1VQJyB8fCBub3JtID09PSAnU0lHTklGSUNBTlRMWSBVUCcgfHwgbm9ybSA9PT0gJ1NJR05JRklDQU5UTFkgVVBSRUdVTEFURUQnO1xuICAgICAgICB9KTtcbiAgICAgICAgaWYgKHNpZ1VwSWR4ID09PSAtMSkge1xuICAgICAgICAgIHNpZ1VwSWR4ID0gaGVhZGVycy5maW5kSW5kZXgoaCA9PiBoLnRvVXBwZXJDYXNlKCkuaW5jbHVkZXMoJ1VQJykpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2lnZHduIChzaWduaWZpY2FudGx5IGRvd25yZWd1bGF0ZWQpXG4gICAgICAgIGxldCBzaWdEb3duSWR4ID0gaGVhZGVycy5maW5kSW5kZXgoaCA9PiB7XG4gICAgICAgICAgY29uc3Qgbm9ybSA9IGgudG9VcHBlckNhc2UoKTtcbiAgICAgICAgICByZXR1cm4gbm9ybSA9PT0gJ1NJR0RXTicgfHwgbm9ybSA9PT0gJ1NJR19ET1dOJyB8fCBub3JtID09PSAnU0lHTklGSUNBTlRMWSBET1dOJyB8fCBub3JtID09PSAnU0lHTklGSUNBTlRMWSBET1dOUkVHVUxBVEVEJyB8fCBub3JtID09PSAnU0lHX0RXTic7XG4gICAgICAgIH0pO1xuICAgICAgICBpZiAoc2lnRG93bklkeCA9PT0gLTEpIHtcbiAgICAgICAgICBzaWdEb3duSWR4ID0gaGVhZGVycy5maW5kSW5kZXgoaCA9PiB7XG4gICAgICAgICAgICBjb25zdCBub3JtID0gaC50b1VwcGVyQ2FzZSgpO1xuICAgICAgICAgICAgcmV0dXJuIG5vcm0gPT09ICdEV04nIHx8IG5vcm0uaW5jbHVkZXMoJ0RPV04nKSB8fCBub3JtLmluY2x1ZGVzKCdEV04nKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNpZ0RHRVxuICAgICAgICBsZXQgdG90YWxTaWdJZHggPSBoZWFkZXJzLmZpbmRJbmRleChoID0+IHtcbiAgICAgICAgICBjb25zdCBub3JtID0gaC50b1VwcGVyQ2FzZSgpO1xuICAgICAgICAgIHJldHVybiBub3JtID09PSAnU0lHREdFJyB8fCBub3JtID09PSAnVE9UQUxfU0lHJyB8fCBub3JtID09PSAnVE9UQUwgU0lHTklGSUNBTlQnIHx8IG5vcm0gPT09ICdTSUdOSUZJQ0FOVCc7XG4gICAgICAgIH0pO1xuICAgICAgICBpZiAodG90YWxTaWdJZHggPT09IC0xKSB7XG4gICAgICAgICAgdG90YWxTaWdJZHggPSBoZWFkZXJzLmZpbmRJbmRleChoID0+IGgudG9VcHBlckNhc2UoKS5pbmNsdWRlcygnU0lHTklGSUNBTlQnKSk7XG4gICAgICAgIH1cblxuICAgICAgICBmb3IgKGxldCBpID0gMTsgaSA8IGxpbmVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgbGV0IHBhcnRzID0gbGluZXNbaV0uc3BsaXQoJ1xcdCcpLm1hcChwID0+IHAudHJpbSgpKTtcbiAgICAgICAgICBpZiAocGFydHMubGVuZ3RoIDwgaGVhZGVycy5sZW5ndGgpIHtcbiAgICAgICAgICAgIHBhcnRzID0gbGluZXNbaV0uc3BsaXQoL1xccysvKS5tYXAocCA9PiBwLnRyaW0oKSkuZmlsdGVyKHAgPT4gcC5sZW5ndGggPiAwKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHBhcnRzLmxlbmd0aCA+PSBoZWFkZXJzLmxlbmd0aCkge1xuICAgICAgICAgICAgY29uc3QgY29tcGFyaXNvbiA9IGNvbXBJZHggIT09IC0xID8gcGFydHNbY29tcElkeF0gOiBgQ29tcGFyaXNvbiR7aX1gO1xuICAgICAgICAgICAgY29uc3QgdG90YWwgPSB0b3RhbElkeCAhPT0gLTEgPyAoYXNJbnQocGFydHNbdG90YWxJZHhdKSA/PyAwKSA6IDA7XG4gICAgICAgICAgICBjb25zdCByYXdfdXAgPSByYXdVcElkeCAhPT0gLTEgPyAoYXNJbnQocGFydHNbcmF3VXBJZHhdKSA/PyAwKSA6IDA7XG4gICAgICAgICAgICBjb25zdCByYXdfZG93biA9IHJhd0Rvd25JZHggIT09IC0xID8gKGFzSW50KHBhcnRzW3Jhd0Rvd25JZHhdKSA/PyAwKSA6IDA7XG4gICAgICAgICAgICBjb25zdCBzaWdfdXAgPSBzaWdVcElkeCAhPT0gLTEgPyAoYXNJbnQocGFydHNbc2lnVXBJZHhdKSA/PyAwKSA6IDA7XG4gICAgICAgICAgICBjb25zdCBzaWdfZG93biA9IHNpZ0Rvd25JZHggIT09IC0xID8gKGFzSW50KHBhcnRzW3NpZ0Rvd25JZHhdKSA/PyAwKSA6IDA7XG4gICAgICAgICAgICBjb25zdCB0b3RhbFNpZyA9IHRvdGFsU2lnSWR4ICE9PSAtMSA/IChhc0ludChwYXJ0c1t0b3RhbFNpZ0lkeF0pID8/IChzaWdfdXAgKyBzaWdfZG93bikpIDogKHNpZ191cCArIHNpZ19kb3duKTtcblxuICAgICAgICAgICAgc3RhdHMucHVzaCh7XG4gICAgICAgICAgICAgIGNvbXBhcmlzb24sXG4gICAgICAgICAgICAgIHRvdGFsX2dlbmVzOiB0b3RhbCxcbiAgICAgICAgICAgICAgcmF3X3VwLFxuICAgICAgICAgICAgICByYXdfZG93bixcbiAgICAgICAgICAgICAgc2lnX3VwLFxuICAgICAgICAgICAgICBzaWdfZG93bixcbiAgICAgICAgICAgICAgdG90YWxfc2lnOiB0b3RhbFNpZ1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHN0YXRzLnNvcnQoKGEsIGIpID0+IFN0cmluZyhhLmNvbXBhcmlzb24pLmxvY2FsZUNvbXBhcmUoU3RyaW5nKGIuY29tcGFyaXNvbiksIHVuZGVmaW5lZCwgeyBudW1lcmljOiB0cnVlLCBzZW5zaXRpdml0eTogJ2Jhc2UnIH0pKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUud2FybihgV2FybmluZzogQ291bGQgbm90IHBhcnNlIERHRSBzdGF0aXN0aWNzIGZyb20gejE6ICR7ZXJyfWApO1xuICAgIH1cbiAgfVxuXG4gIHhsc3hGaWxlcy5zb3J0KChhLCBiKSA9PiBhLmxvY2FsZUNvbXBhcmUoYiwgdW5kZWZpbmVkLCB7IG51bWVyaWM6IHRydWUsIHNlbnNpdGl2aXR5OiAnYmFzZScgfSkpO1xuICBjb25zdCBhY3RpdmVYbHN4RmlsZXMgPSB4bHN4RmlsZXMuc2xpY2UoMCwgNSk7XG5cbiAgZm9yIChjb25zdCBmaWxlIG9mIGFjdGl2ZVhsc3hGaWxlcykge1xuICAgIGNvbnN0IGZpbGVQYXRoID0gcGF0aC5qb2luKGRnZURpciwgZmlsZSk7XG4gICAgY29uc3QgYmFzZSA9IHBhdGgucGFyc2UoZmlsZSkubmFtZTtcbiAgICAvLyBDb21wYXJpc29uIG5hbWU6IHN0cmlwIFwiREdFXCIgYW5kIGV2ZXJ5dGhpbmcgYWZ0ZXIgaXRcbiAgICBjb25zdCBjb21wYXJpc29uID0gYmFzZS5yZXBsYWNlKC9fP2RnZS4qJC9pLCAnJykudHJpbSgpIHx8IGJhc2U7XG4gICAgY29uc3QgY29tcE5vcm0gPSBub3JtYWxpemVDb21wKGNvbXBhcmlzb24pO1xuXG4gICAgLy8gQ2hlY2sgaWYgd2UgaGF2ZSBwcmUtcGFyc2VkIHN0YXRzIGZvciB0aGlzIGNvbXBhcmlzb24gZnJvbSB6MVxuICAgIGNvbnN0IHoxRW50cnkgPSBzdGF0cy5maW5kKHMgPT4gY29tcGFyZU5vcm0oU3RyaW5nKHMuY29tcGFyaXNvbiksIGNvbXBhcmlzb24pKTtcblxuICAgIHRyeSB7XG4gICAgICBjb25zb2xlLmxvZyhjaGFsay5jeWFuKGAgICAgW0RHRSBDb21iaW5lZF0gUHJvY2Vzc2luZzogJHtmaWxlfWApKTtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZWFkRXhjZWxSb3dzKGZpbGVQYXRoKTtcbiAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyYXkoYCAgICAgIFBhcnNlZCAke2RhdGEubGVuZ3RoLnRvTG9jYWxlU3RyaW5nKCl9IHJvd3NgKSk7XG5cbiAgICAgIGNvbnN0IGZjQ29sID0gZmluZENvbHVtbihkYXRhLCBbJ2xvZ2ZjJywgJ2xvZzJmYycsICdsb2cyZm9sZGNoYW5nZScsICdsZmMnLCAnbG9nMihmb2xkX2NoYW5nZSknLCAnbG9nZm9sZGNoYW5nZSddKTtcbiAgICAgIGNvbnN0IHNpZ0NvbCA9IGZpbmRDb2x1bW4oZGF0YSwgWydwYWRqJywgJ2ZkcicsICdxdmFsdWUnLCAncHZhbHVlJywgJ3B2YWwnLCAncC1hZGonLCAncC12YWx1ZScsICdxX3ZhbHVlJywgJ3BfdmFsdWUnLCAncS12YWx1ZSddKTtcbiAgICAgIGNvbnN0IGNwbUNvbCA9IGZpbmRDb2x1bW4oZGF0YSwgWydsb2djcG0nLCAnbG9nX2NwbScsICdjcG0nLCAnbG9nMmNwbScsICdsb2cyX2NwbSddKTtcbiAgICAgIGNvbnN0IG1lYW5Db2wgPSBmaW5kQ29sdW1uKGRhdGEsIFsnYmFzZW1lYW4nLCAnYXZlZXhwcicsICdtZWFuJywgJ2Jhc2VfbWVhbicsICdhdmVyYWdlX2V4cHJlc3Npb24nXSk7XG5cbiAgICAgIC8vIERlZmF1bHQgdG8gdGhlIGZpcnN0IGNvbHVtbiBhcyB0aGUgZ2VuZSBpZGVudGlmaWVyIHVubGVzcyBpdCBjb250YWlucyBudW1lcmljIHN0YXRzIGNvbHVtbnNcbiAgICAgIGNvbnN0IGNvbHVtbnMgPSBPYmplY3Qua2V5cyhkYXRhWzBdIHx8IHt9KTtcbiAgICAgIGNvbnN0IGZpcnN0Q29sID0gY29sdW1uc1swXSB8fCBudWxsO1xuICAgICAgbGV0IGdlbmVDb2wgPSBmaXJzdENvbDtcbiAgICAgIGlmICghZ2VuZUNvbCB8fCBnZW5lQ29sID09PSBmY0NvbCB8fCBnZW5lQ29sID09PSBzaWdDb2wgfHwgZ2VuZUNvbCA9PT0gY3BtQ29sIHx8IGdlbmVDb2wgPT09IG1lYW5Db2wpIHtcbiAgICAgICAgZ2VuZUNvbCA9IGZpbmRDb2x1bW4oZGF0YSwgWydnZW5lJywgJ2dlbmVfbmFtZScsICdnZW5lX2lkJywgJ3N5bWJvbCcsICdnZW5lc3ltYm9sJywgJ25hbWUnLCAndHJhbnNjcmlwdF9pZCcsICd0cmFuc2NyaXB0JywgJ2lkJ10pO1xuICAgICAgfVxuXG4gICAgICBsZXQgcmF3X3VwID0gMDtcbiAgICAgIGxldCByYXdfZG93biA9IDA7XG4gICAgICBsZXQgc2lnX3VwID0gMDtcbiAgICAgIGxldCBzaWdfZG93biA9IDA7XG5cbiAgICAgIGNvbnN0IHBsb3REYXRhID0ge1xuICAgICAgICBtYTogeyB1cDogW10gYXMgYW55W10sIGRvd246IFtdIGFzIGFueVtdLCBuczogW10gYXMgYW55W10gfSxcbiAgICAgICAgdm9sY2FubzogeyB1cDogW10gYXMgYW55W10sIGRvd246IFtdIGFzIGFueVtdLCBuczogW10gYXMgYW55W10gfVxuICAgICAgfTtcblxuICAgICAgZm9yIChjb25zdCByb3cgb2YgZGF0YSkge1xuICAgICAgICBjb25zdCBmYyA9IGFzRmxvYXQocm93W2ZjQ29sID8/ICcnXSk7XG4gICAgICAgIGNvbnN0IHB2YWwgPSBzaWdDb2wgPyBhc0Zsb2F0KHJvd1tzaWdDb2xdKSA6IG51bGw7XG4gICAgICAgIGNvbnN0IGZkciA9IHB2YWwgPz8gMTtcblxuICAgICAgICBjb25zdCBpc1NpZyA9IHB2YWwgIT09IG51bGwgJiYgcHZhbCA+IDAgJiYgcHZhbCA8IHRocmVzaG9sZHMuZmRyO1xuICAgICAgICBsZXQgYnVja2V0OiAnbnMnIHwgJ3VwJyB8ICdkb3duJyA9ICducyc7XG5cbiAgICAgICAgaWYgKGZjICE9PSBudWxsKSB7XG4gICAgICAgICAgaWYgKGZjID4gMCkgcmF3X3VwKys7XG4gICAgICAgICAgaWYgKGZjIDwgMCkgcmF3X2Rvd24rKztcblxuICAgICAgICAgIGlmIChpc1NpZyAmJiBmYyA+PSB0aHJlc2hvbGRzLmxvZzJmYykge1xuICAgICAgICAgICAgc2lnX3VwKys7XG4gICAgICAgICAgICBidWNrZXQgPSAndXAnO1xuICAgICAgICAgIH0gZWxzZSBpZiAoaXNTaWcgJiYgZmMgPD0gLXRocmVzaG9sZHMubG9nMmZjKSB7XG4gICAgICAgICAgICBzaWdfZG93bisrO1xuICAgICAgICAgICAgYnVja2V0ID0gJ2Rvd24nO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IGdlbmVOYW1lID0gZ2VuZUNvbCAmJiByb3dbZ2VuZUNvbF0gPyBTdHJpbmcocm93W2dlbmVDb2xdKS50cmltKCkgOiAnJztcblxuICAgICAgICAgIC8vIFBsb3QgZGF0YVxuICAgICAgICAgIGNvbnN0IGNwbSA9IGNwbUNvbCA/IGFzRmxvYXQocm93W2NwbUNvbF0pIDogbnVsbDtcbiAgICAgICAgICBjb25zdCBtZWFuRXhwciA9IG1lYW5Db2wgPyBhc0Zsb2F0KHJvd1ttZWFuQ29sXSkgOiBudWxsO1xuXG4gICAgICAgICAgbGV0IG1hWCA9IGNwbTtcbiAgICAgICAgICBpZiAobWFYID09PSBudWxsICYmIG1lYW5FeHByICE9PSBudWxsICYmIG1lYW5FeHByID49IDApIHtcbiAgICAgICAgICAgIG1hWCA9IE1hdGgubG9nMTAobWVhbkV4cHIgKyAxKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAobWFYICE9PSBudWxsKSB7XG4gICAgICAgICAgICBwbG90RGF0YS5tYVtidWNrZXRdLnB1c2goeyB4OiBtYVgsIHk6IGZjLCBsYWJlbDogZ2VuZU5hbWUgfSk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChwdmFsICE9PSBudWxsICYmIHB2YWwgPiAwKSB7XG4gICAgICAgICAgICBwbG90RGF0YS52b2xjYW5vW2J1Y2tldF0ucHVzaCh7IHg6IGZjLCB5OiAtTWF0aC5sb2cxMChwdmFsKSwgbGFiZWw6IGdlbmVOYW1lIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBJZiB3ZSBoYXZlIHoxIGNvdW50cywgb3ZlcndyaXRlIHRoZW1cbiAgICAgIGlmICh6MUVudHJ5KSB7XG4gICAgICAgIHNpZ191cCA9IE51bWJlcih6MUVudHJ5LnNpZ191cCkgfHwgMDtcbiAgICAgICAgc2lnX2Rvd24gPSBOdW1iZXIoejFFbnRyeS5zaWdfZG93bikgfHwgMDtcbiAgICAgICAgcmF3X3VwID0gTnVtYmVyKHoxRW50cnkucmF3X3VwKSB8fCAwO1xuICAgICAgICByYXdfZG93biA9IE51bWJlcih6MUVudHJ5LnJhd19kb3duKSB8fCAwO1xuICAgICAgfVxuXG4gICAgICAvLyBEb3duc2FtcGxlIGZvciBjaGFydHNcbiAgICAgIGNvbnN0IG1heFBvaW50cyA9IDIwMDA7XG4gICAgICBmb3IgKGNvbnN0IGtleSBvZiBbJ21hJywgJ3ZvbGNhbm8nXSBhcyBjb25zdCkge1xuICAgICAgICBmb3IgKGNvbnN0IGJ1Y2tldCBvZiBbJ3VwJywgJ2Rvd24nLCAnbnMnXSBhcyBjb25zdCkge1xuICAgICAgICAgIHBsb3REYXRhW2tleV1bYnVja2V0XSA9IGRvd25zYW1wbGUocGxvdERhdGFba2V5XVtidWNrZXRdLCBtYXhQb2ludHMpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGhhc01BRGF0YSA9IE9iamVjdC52YWx1ZXMocGxvdERhdGEubWEpLnNvbWUoKGEpID0+IGEubGVuZ3RoID4gMCk7XG4gICAgICBjb25zdCBoYXNWb2xjYW5vRGF0YSA9IE9iamVjdC52YWx1ZXMocGxvdERhdGEudm9sY2Fubykuc29tZSgoYSkgPT4gYS5sZW5ndGggPiAwKTtcblxuICAgICAgLy8gRmluZCBhc3NldHMgKGhlYXRtYXAsIHBkZilcbiAgICAgIC8vIFVzZSBleGFjdCBwcmVmaXggbWF0Y2ggKGZvbGxvd2VkIGJ5IG5vbi1kaWdpdCBvciBlbmQpIHRvIHByZXZlbnRcbiAgICAgIC8vIENvbXBhcmlzb24xIGZyb20gbWF0Y2hpbmcgQ29tcGFyaXNvbjEwMCwgQ29tcGFyaXNvbjEwLCBldGMuXG4gICAgICBjb25zdCBleGFjdENvbXBNYXRjaCA9IChmaWxlbmFtZTogc3RyaW5nLCBub3JtOiBzdHJpbmcpOiBib29sZWFuID0+IHtcbiAgICAgICAgY29uc3QgZm4gPSBub3JtYWxpemVDb21wKGZpbGVuYW1lKTtcbiAgICAgICAgY29uc3QgaWR4ID0gZm4uaW5kZXhPZihub3JtKTtcbiAgICAgICAgaWYgKGlkeCA9PT0gLTEpIHJldHVybiBmYWxzZTtcbiAgICAgICAgY29uc3QgY2hhckFmdGVyID0gZm5baWR4ICsgbm9ybS5sZW5ndGhdO1xuICAgICAgICAvLyBNdXN0IGJlIGVuZCBvZiB0aGF0IHRva2VuIG9yIGZvbGxvd2VkIGJ5IG5vbi1kaWdpdFxuICAgICAgICByZXR1cm4gY2hhckFmdGVyID09PSB1bmRlZmluZWQgfHwgL1xcRC8udGVzdChjaGFyQWZ0ZXIpO1xuICAgICAgfTtcblxuICAgICAgY29uc3QgaGVhdG1hcCA9IGFsbEZpbGVzLmZpbmQoKGYpID0+IHtcbiAgICAgICAgaWYgKCEvXFwucG5nJC9pLnRlc3QoZikgfHwgIS9oZWF0bWFwL2kudGVzdChmKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgICByZXR1cm4gZXhhY3RDb21wTWF0Y2goZiwgY29tcE5vcm0pO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IG1hVm9sY2FubyA9IGFsbEZpbGVzLmZpbmQoKGYpID0+IHtcbiAgICAgICAgaWYgKCEvXFwucGRmJC9pLnRlc3QoZikgfHwgIS8odm9sY2Fub3xtYSkvaS50ZXN0KGYpKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHJldHVybiBleGFjdENvbXBNYXRjaChmLCBjb21wTm9ybSk7XG4gICAgICB9KTtcblxuICAgICAgaWYgKCF6MUVudHJ5KSB7XG4gICAgICAgIHN0YXRzLnB1c2goe1xuICAgICAgICAgIGNvbXBhcmlzb24sXG4gICAgICAgICAgdG90YWxfZ2VuZXM6IGRhdGEubGVuZ3RoLFxuICAgICAgICAgIHJhd191cCxcbiAgICAgICAgICByYXdfZG93bixcbiAgICAgICAgICBzaWdfdXAsXG4gICAgICAgICAgc2lnX2Rvd24sXG4gICAgICAgICAgdG90YWxfc2lnOiBzaWdfdXAgKyBzaWdfZG93blxuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgbGFiZWxzLnB1c2goY29tcGFyaXNvbik7XG4gICAgICB1cF9jb3VudHMucHVzaChzaWdfdXApO1xuICAgICAgZG93bl9jb3VudHMucHVzaChzaWdfZG93bik7XG5cbiAgICAgIGNvbnN0IGhlYXRtYXBEYXRhID0gYXdhaXQgZXh0cmFjdEhlYXRtYXBEYXRhKGZpbGVQYXRoKTtcblxuICAgICAgLy8gR2V0IHRvcCAxMDAgREVHcyAoc29ydGVkIGJ5IHNpZ25pZmljYW5jZSlcbiAgICAgIGNvbnN0IHRvcERlZ3MgPSBkYXRhXG4gICAgICAgIC5tYXAocm93ID0+IHtcbiAgICAgICAgICBjb25zdCBmYyA9IGFzRmxvYXQocm93W2ZjQ29sID8/ICcnXSk7XG4gICAgICAgICAgY29uc3QgcHZhbCA9IHNpZ0NvbCA/IGFzRmxvYXQocm93W3NpZ0NvbF0pIDogbnVsbDtcbiAgICAgICAgICBjb25zdCBjcG0gPSBjcG1Db2wgPyBhc0Zsb2F0KHJvd1tjcG1Db2xdKSA6IG51bGw7XG4gICAgICAgICAgY29uc3QgZ2VuZU5hbWUgPSBnZW5lQ29sICYmIHJvd1tnZW5lQ29sXSA/IFN0cmluZyhyb3dbZ2VuZUNvbF0pLnRyaW0oKSA6ICcnO1xuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBnZW5lX2lkOiBnZW5lTmFtZSxcbiAgICAgICAgICAgIGxvZzJmYzogZmMgIT09IG51bGwgPyBmYy50b0ZpeGVkKDQpIDogJzAuMDAwMCcsXG4gICAgICAgICAgICBsb2djcG06IGNwbSAhPT0gbnVsbCA/IGNwbS50b0ZpeGVkKDQpIDogJzAuMDAwMCcsXG4gICAgICAgICAgICBmZHI6IHB2YWwgIT09IG51bGwgPyBwdmFsIDogMSxcbiAgICAgICAgICAgIHNpZ25pZmljYW5jZTogcHZhbCAhPT0gbnVsbCAmJiBwdmFsIDwgdGhyZXNob2xkcy5mZHIgJiYgZmMgIT09IG51bGwgPyAoZmMgPj0gdGhyZXNob2xkcy5sb2cyZmMgPyAnVXAnIDogKGZjIDw9IC10aHJlc2hvbGRzLmxvZzJmYyA/ICdEb3duJyA6ICdObycpKSA6ICdObydcbiAgICAgICAgICB9O1xuICAgICAgICB9KVxuICAgICAgICAuc29ydCgoYSwgYikgPT4gYS5mZHIgLSBiLmZkcilcbiAgICAgICAgLnNsaWNlKDAsIDEwMClcbiAgICAgICAgLm1hcChnID0+ICh7XG4gICAgICAgICAgZ2VuZV9pZDogZy5nZW5lX2lkLFxuICAgICAgICAgIGxvZzJmYzogZy5sb2cyZmMsXG4gICAgICAgICAgbG9nY3BtOiBnLmxvZ2NwbSxcbiAgICAgICAgICBmZHI6IGcuZmRyIDwgMC4wMDAxID8gZy5mZHIudG9FeHBvbmVudGlhbCgyKSA6IGcuZmRyLnRvRml4ZWQoNCksXG4gICAgICAgICAgc2lnbmlmaWNhbmNlOiBnLnNpZ25pZmljYW5jZVxuICAgICAgICB9KSk7XG5cbiAgICAgIGZpZ3VyZXMucHVzaCh7XG4gICAgICAgIGNvbXBhcmlzb24sXG4gICAgICAgIGhlYXRtYXBfcG5nX3NyYzogaGVhdG1hcCA/IHBhdGguam9pbihkZ2VEaXIsIGhlYXRtYXApIDogJycsXG4gICAgICAgIG1hX3ZvbGNhbm9fcGRmX3NyYzogbWFWb2xjYW5vID8gcGF0aC5qb2luKGRnZURpciwgbWFWb2xjYW5vKSA6ICcnLFxuICAgICAgICBkZ2VfeGxzeF9zcmM6IGZpbGVQYXRoLFxuICAgICAgICBwbG90X2RhdGFfanNvbjogSlNPTi5zdHJpbmdpZnkocGxvdERhdGEpLFxuICAgICAgICBtYV9wbG90X2RhdGE6IGhhc01BRGF0YSxcbiAgICAgICAgdm9sY2Fub19wbG90X2RhdGE6IGhhc1ZvbGNhbm9EYXRhLFxuICAgICAgICBoZWF0bWFwX2RhdGFfanNvbjogaGVhdG1hcERhdGEgPyBKU09OLnN0cmluZ2lmeShoZWF0bWFwRGF0YSkgOiAnJyxcbiAgICAgICAgdG9wX2RlZ3M6IHRvcERlZ3NcbiAgICAgIH0pO1xuXG4gICAgICBpZiAoaGFzTUFEYXRhIHx8IGhhc1ZvbGNhbm9EYXRhKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGAgICAgICBTVUNDRVNTOiBHZW5lcmF0ZWQgcGxvdCBkYXRhIGZvciAke2NvbXBhcmlzb259IChNQSBwb2ludHM6ICR7cGxvdERhdGEubWEudXAubGVuZ3RoICsgcGxvdERhdGEubWEuZG93bi5sZW5ndGggKyBwbG90RGF0YS5tYS5ucy5sZW5ndGh9LCBWb2xjYW5vIHBvaW50czogJHtwbG90RGF0YS52b2xjYW5vLnVwLmxlbmd0aCArIHBsb3REYXRhLnZvbGNhbm8uZG93bi5sZW5ndGggKyBwbG90RGF0YS52b2xjYW5vLm5zLmxlbmd0aH0pYCkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgICAgICAgV0FSTklORzogTm8gcGxvdCBkYXRhIGdlbmVyYXRlZCBmb3IgJHtjb21wYXJpc29ufS4gQ2hlY2sgaWYgY29sdW1ucyBsaWtlIExvZ0ZDIGFuZCBQLXZhbHVlIGFyZSBwcmVzZW50LmApKTtcbiAgICAgIH1cblxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc29sZS53YXJuKGNoYWxrLnllbGxvdyhgICAgICAgV2FybmluZzogQ291bGQgbm90IHByb2Nlc3MgREdFIGZpbGUgJHtmaWxlfTogJHtlcnJ9YCkpO1xuICAgIH1cbiAgfVxuXG4gIC8vIElmIG5vIEV4Y2VsIGZpbGVzIHdlcmUgcHJvY2Vzc2VkIGJ1dCB3ZSBoYXZlIHN0YXRzIGZyb20gejEsIHBvcHVsYXRlIGxhYmVscy91cC9kb3duIGNvdW50c1xuICBpZiAobGFiZWxzLmxlbmd0aCA9PT0gMCAmJiBzdGF0cy5sZW5ndGggPiAwKSB7XG4gICAgZm9yIChjb25zdCBzIG9mIHN0YXRzKSB7XG4gICAgICBsYWJlbHMucHVzaChTdHJpbmcocy5jb21wYXJpc29uKSk7XG4gICAgICB1cF9jb3VudHMucHVzaChOdW1iZXIocy5zaWdfdXApIHx8IDApO1xuICAgICAgZG93bl9jb3VudHMucHVzaChOdW1iZXIocy5zaWdfZG93bikgfHwgMCk7XG4gICAgfVxuICB9XG5cbiAgLy8gU29ydCBzdGF0cyBhbmQgZmlndXJlcyBuYXR1cmFsbHkgYnkgY29tcGFyaXNvbiBuYW1lXG4gIGNvbnN0IG5hdHVyYWxDb21wYXJlID0gKGE6IHN0cmluZywgYjogc3RyaW5nKSA9PiBhLmxvY2FsZUNvbXBhcmUoYiwgdW5kZWZpbmVkLCB7IG51bWVyaWM6IHRydWUsIHNlbnNpdGl2aXR5OiAnYmFzZScgfSk7XG4gIHN0YXRzLnNvcnQoKGEsIGIpID0+IG5hdHVyYWxDb21wYXJlKFN0cmluZyhhLmNvbXBhcmlzb24pLCBTdHJpbmcoYi5jb21wYXJpc29uKSkpO1xuICBmaWd1cmVzLnNvcnQoKGEsIGIpID0+IG5hdHVyYWxDb21wYXJlKFN0cmluZyhhLmNvbXBhcmlzb24pLCBTdHJpbmcoYi5jb21wYXJpc29uKSkpO1xuXG4gIC8vIFJlLWFsaWduIGxhYmVscywgdXBfY291bnRzLCBkb3duX2NvdW50cyBiYXNlZCBvbiB0aGUgc29ydGVkIGZpZ3VyZXMvc3RhdHNcbiAgY29uc3QgZmluYWxMYWJlbHM6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IGZpbmFsVXA6IG51bWJlcltdID0gW107XG4gIGNvbnN0IGZpbmFsRG93bjogbnVtYmVyW10gPSBbXTtcbiAgaWYgKGZpZ3VyZXMubGVuZ3RoID4gMCkge1xuICAgIGZvciAoY29uc3QgZmlnIG9mIGZpZ3VyZXMpIHtcbiAgICAgIGZpbmFsTGFiZWxzLnB1c2goU3RyaW5nKGZpZy5jb21wYXJpc29uKSk7XG4gICAgICBjb25zdCBzdGF0ID0gc3RhdHMuZmluZChzID0+IFN0cmluZyhzLmNvbXBhcmlzb24pID09PSBTdHJpbmcoZmlnLmNvbXBhcmlzb24pKTtcbiAgICAgIGZpbmFsVXAucHVzaChzdGF0ID8gTnVtYmVyKHN0YXQuc2lnX3VwKSB8fCAwIDogMCk7XG4gICAgICBmaW5hbERvd24ucHVzaChzdGF0ID8gTnVtYmVyKHN0YXQuc2lnX2Rvd24pIHx8IDAgOiAwKTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yIChjb25zdCBzIG9mIHN0YXRzKSB7XG4gICAgICBmaW5hbExhYmVscy5wdXNoKFN0cmluZyhzLmNvbXBhcmlzb24pKTtcbiAgICAgIGZpbmFsVXAucHVzaChOdW1iZXIocy5zaWdfdXApIHx8IDApO1xuICAgICAgZmluYWxEb3duLnB1c2goTnVtYmVyKHMuc2lnX2Rvd24pIHx8IDApO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7IHN0YXRzLCBsYWJlbHM6IGZpbmFsTGFiZWxzLCB1cF9jb3VudHM6IGZpbmFsVXAsIGRvd25fY291bnRzOiBmaW5hbERvd24sIGZpZ3VyZXMgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0REdFQ29tcGFyaXNvblRhYmxlcyhcbiAgaW5wdXREaXI6IHN0cmluZyxcbiAgc3RhdGljX3NuaXBwZXRzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPixcbiAgbWV0YWRhdGFPdmVycmlkZT86IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4pOiBQcm9taXNlPHsgZGdlX2NvbXBhcmlzb25fdGFibGU6IFRhYmxlRGF0YTsgZGdlX2dyb3VwX3RhYmxlOiBUYWJsZURhdGEgfT4ge1xuICBjb25zdCBlbXB0eTogVGFibGVEYXRhID0geyBoZWFkZXJzOiBbXSwgcm93czogW10gfTtcbiAgY29uc3QgbWV0YWRhdGFQYXRoID0gcGF0aC5qb2luKGlucHV0RGlyLCAnbWV0YWRhdGEuanNvbicpO1xuICBsZXQgbWV0YWRhdGE6IFJlY29yZDxzdHJpbmcsIHVua25vd24+ID0ge307XG5cbiAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMobWV0YWRhdGFQYXRoKSkge1xuICAgIHRyeSB7XG4gICAgICBtZXRhZGF0YSA9IEpTT04ucGFyc2UoYXdhaXQgZnMucmVhZEZpbGUobWV0YWRhdGFQYXRoLCAndXRmLTgnKSk7XG4gICAgfSBjYXRjaCB7IC8qIGlnbm9yZSAqLyB9XG4gIH1cblxuICBsZXQgY21wID1cbiAgICAobWV0YWRhdGFPdmVycmlkZT8uZGdlX2NvbXBhcmlzb25fdGFibGUgYXMgVGFibGVEYXRhKSB8fFxuICAgIChtZXRhZGF0YS5kZ2VfY29tcGFyaXNvbl90YWJsZSBhcyBUYWJsZURhdGEpO1xuICBsZXQgZ3JwID1cbiAgICAobWV0YWRhdGFPdmVycmlkZT8uZGdlX2dyb3VwX3RhYmxlIGFzIFRhYmxlRGF0YSkgfHxcbiAgICAobWV0YWRhdGEuZGdlX2dyb3VwX3RhYmxlIGFzIFRhYmxlRGF0YSk7XG5cbiAgLy8gSGVscGVyIHRvIGZpbmQgZmlsZSByZWN1cnNpdmVseSBvciBsb2NhbGx5XG4gIGFzeW5jIGZ1bmN0aW9uIGZpbmRGaWxlKGZpbGVuYW1lOiBzdHJpbmcpOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcbiAgICBjb25zdCBsb2NhbCA9IHBhdGguam9pbihpbnB1dERpciwgZmlsZW5hbWUpO1xuICAgIGlmIChhd2FpdCBmcy5wYXRoRXhpc3RzKGxvY2FsKSkgcmV0dXJuIGxvY2FsO1xuXG4gICAgLy8gQ2hlY2sgaW4gc3ViZm9sZGVyc1xuICAgIGFzeW5jIGZ1bmN0aW9uIHNlYXJjaChkaXI6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICAgICAgY29uc3QgZW50cmllcyA9IGF3YWl0IGZzLnJlYWRkaXIoZGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSk7XG4gICAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIHtcbiAgICAgICAgaWYgKGVudHJ5Lm5hbWUuc3RhcnRzV2l0aCgnLicpIHx8IGVudHJ5Lm5hbWUgPT09ICdub2RlX21vZHVsZXMnIHx8IGVudHJ5Lm5hbWUgPT09ICcudmVudicpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBmdWxsUGF0aCA9IHBhdGguam9pbihkaXIsIGVudHJ5Lm5hbWUpO1xuICAgICAgICBpZiAoZW50cnkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICAgIGNvbnN0IGZvdW5kID0gYXdhaXQgc2VhcmNoKGZ1bGxQYXRoKTtcbiAgICAgICAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcbiAgICAgICAgfSBlbHNlIGlmIChlbnRyeS5uYW1lLnRvTG93ZXJDYXNlKCkgPT09IGZpbGVuYW1lLnRvTG93ZXJDYXNlKCkpIHtcbiAgICAgICAgICByZXR1cm4gZnVsbFBhdGg7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IHNlYXJjaChpbnB1dERpcik7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICAvLyBBdXRvbWF0ZSBwYXJzaW5nIHRhYi1zZXBhcmF0ZWQgY29tYmluYXRpb25zLnR4dCBpZiBmb3VuZFxuICBpZiAoIWNtcCB8fCAhY21wLnJvd3MgfHwgY21wLnJvd3MubGVuZ3RoID09PSAwKSB7XG4gICAgY29uc3QgY29tYkZpbGUgPSBhd2FpdCBmaW5kRmlsZSgnY29tYmluYXRpb25zLnR4dCcpO1xuICAgIGlmIChjb21iRmlsZSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc29sZS5sb2coYEF1dG8tZmlsbGluZyBER0UgY29tcGFyaXNvbiB0YWJsZSBmcm9tOiAke2NvbWJGaWxlfWApO1xuICAgICAgICBjb25zdCB0ZXh0ID0gYXdhaXQgZnMucmVhZEZpbGUoY29tYkZpbGUsICd1dGYtOCcpO1xuICAgICAgICBjb25zdCBsaW5lcyA9IHRleHQuc3BsaXQoL1xccj9cXG4vKS5tYXAobCA9PiBsLnRyaW0oKSkuZmlsdGVyKGwgPT4gbC5sZW5ndGggPiAwKTtcbiAgICAgICAgaWYgKGxpbmVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICBjb25zdCByb3dzOiBzdHJpbmdbXVtdID0gW107XG4gICAgICAgICAgY29uc3QgaGVhZGVycyA9IFsnQ09NUEFSSVNPTicsICdERVNDUklQVElPTiddO1xuICAgICAgICAgIGxldCBjb21wSW5kZXggPSAxO1xuXG4gICAgICAgICAgbGluZXMuZm9yRWFjaCgobGluZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgcGFydHMgPSBsaW5lLnNwbGl0KCdcXHQnKS5tYXAocCA9PiBwLnRyaW0oKSkuZmlsdGVyKHAgPT4gcC5sZW5ndGggPiAwKTtcbiAgICAgICAgICAgIGlmIChwYXJ0cy5sZW5ndGggPj0gMikge1xuICAgICAgICAgICAgICBjb25zdCBjb25kQSA9IHBhcnRzWzBdO1xuICAgICAgICAgICAgICBjb25zdCBjb25kQiA9IHBhcnRzWzFdO1xuICAgICAgICAgICAgICBpZiAoY29uZEEudG9Mb3dlckNhc2UoKSA9PT0gJ2NvbXBhcmlzb24nIHx8IGNvbmRBLnRvTG93ZXJDYXNlKCkgPT09ICdncm91cCcgfHwgY29uZEEudG9Mb3dlckNhc2UoKSA9PT0gJ3Rlc3QnKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuOyAvLyBza2lwIHBvdGVudGlhbCBoZWFkZXJcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBjb25zdCBjb21wTmFtZSA9IGBDb21wYXJpc29uICR7Y29tcEluZGV4fWA7XG4gICAgICAgICAgICAgIGNvbnN0IGNvbXBEZXNjID0gYCR7Y29uZEF9IChUZXN0KSB2cyAke2NvbmRCfSAoQ29udHJvbClgO1xuICAgICAgICAgICAgICByb3dzLnB1c2goW2NvbXBOYW1lLCBjb21wRGVzY10pO1xuICAgICAgICAgICAgICBjb21wSW5kZXgrKztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcblxuICAgICAgICAgIGlmIChyb3dzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgIGNtcCA9IHsgaGVhZGVycywgcm93cyB9O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUud2FybihgRXJyb3IgcGFyc2luZyBjb21iaW5hdGlvbnMudHh0OiAke2Vycn1gKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBOb3JtYWxpemUgZXhpc3Rpbmcgb3IgcGFyc2VkIGNtcCB0YWJsZSByb3dzIHRvIHN0cmljdGx5IGVuZm9yY2U6XG4gIC8vIENvbHVtbiAwOiBDb21wYXJpc29uIE5cbiAgLy8gQ29sdW1uIDE6IFRlc3QgKFRlc3QpIHZzIENvbnRyb2wgKENvbnRyb2wpXG4gIGlmIChjbXAgJiYgY21wLnJvd3MgJiYgY21wLnJvd3MubGVuZ3RoID4gMCkge1xuICAgIGNtcC5oZWFkZXJzID0gWydDT01QQVJJU09OJywgJ0RFU0NSSVBUSU9OJ107XG4gICAgY21wLnJvd3MgPSBjbXAucm93cy5tYXAoKHJvdywgaWR4KSA9PiB7XG4gICAgICBpZiAocm93Lmxlbmd0aCA8IDIpIHJldHVybiByb3c7XG4gICAgICBjb25zdCBjb2wwID0gcm93WzBdO1xuICAgICAgY29uc3QgY29sMSA9IHJvd1sxXTtcblxuICAgICAgLy8gSWYgYWxyZWFkeSBmb3JtYXR0ZWQgbGlrZSBcIkNQTCAoVGVzdCkgdnMgU0hBTSAoQ29udHJvbClcIiwgZW5mb3JjZSBDb21wYXJpc29uIE4gaW4gY29sMFxuICAgICAgaWYgKGNvbDEuaW5jbHVkZXMoJyhUZXN0KScpICYmIGNvbDEuaW5jbHVkZXMoJyhDb250cm9sKScpKSB7XG4gICAgICAgIGNvbnN0IGNvbXBObyA9IC9eQ29tcGFyaXNvblxccytcXGQrL2kudGVzdChjb2wwKSA/IGNvbDAgOiBgQ29tcGFyaXNvbiAke2lkeCArIDF9YDtcbiAgICAgICAgcmV0dXJuIFtjb21wTm8sIGNvbDFdO1xuICAgICAgfVxuXG4gICAgICBsZXQgY29uZEEgPSAnJztcbiAgICAgIGxldCBjb25kQiA9ICcnO1xuXG4gICAgICBjb25zdCBtYXRjaERlc2MgPSBjb2wxLm1hdGNoKC9cXFsoLio/KVxccyooPzp2c3x2XFwvc3xWc3xWUylcXHMqKC4qPylcXF0vaSk7XG4gICAgICBjb25zdCBtYXRjaENvbXAgPSBjb2wwLm1hdGNoKC9eKC4qPylcXHMqKD86dlxcL3N8dnN8VnN8VlN8XFxzK3ZzXFxzKylcXHMqKC4qPykkL2kpO1xuXG4gICAgICBpZiAobWF0Y2hEZXNjKSB7XG4gICAgICAgIGNvbmRBID0gbWF0Y2hEZXNjWzFdLnRyaW0oKTtcbiAgICAgICAgY29uZEIgPSBtYXRjaERlc2NbMl0udHJpbSgpO1xuICAgICAgfSBlbHNlIGlmIChtYXRjaENvbXApIHtcbiAgICAgICAgY29uZEEgPSBtYXRjaENvbXBbMV0udHJpbSgpO1xuICAgICAgICBjb25kQiA9IG1hdGNoQ29tcFsyXS50cmltKCk7XG4gICAgICB9XG5cbiAgICAgIGlmIChjb25kQSAmJiBjb25kQikge1xuICAgICAgICByZXR1cm4gW2BDb21wYXJpc29uICR7aWR4ICsgMX1gLCBgJHtjb25kQX0gKFRlc3QpIHZzICR7Y29uZEJ9IChDb250cm9sKWBdO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBjb21wTm8gPSAvXkNvbXBhcmlzb25cXHMrXFxkKy9pLnRlc3QoY29sMCkgPyBjb2wwIDogYENvbXBhcmlzb24gJHtpZHggKyAxfWA7XG4gICAgICByZXR1cm4gW2NvbXBObywgY29sMV07XG4gICAgfSk7XG4gIH1cblxuICAvLyBBdXRvbWF0ZSBwYXJzaW5nIHRhYi1zZXBhcmF0ZWQgc2FtcGxlc19kZXNjcmliZWQudHh0IGlmIGZvdW5kXG4gIGlmICghZ3JwIHx8ICFncnAucm93cyB8fCBncnAucm93cy5sZW5ndGggPT09IDApIHtcbiAgICBjb25zdCBzYW1wbGVzRmlsZSA9IGF3YWl0IGZpbmRGaWxlKCdzYW1wbGVzX2Rlc2NyaWJlZC50eHQnKTtcbiAgICBpZiAoc2FtcGxlc0ZpbGUpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnNvbGUubG9nKGBBdXRvLWZpbGxpbmcgREdFIGdyb3VwIHRhYmxlIGZyb206ICR7c2FtcGxlc0ZpbGV9YCk7XG4gICAgICAgIGNvbnN0IHRleHQgPSBhd2FpdCBmcy5yZWFkRmlsZShzYW1wbGVzRmlsZSwgJ3V0Zi04Jyk7XG4gICAgICAgIGNvbnN0IGxpbmVzID0gdGV4dC5zcGxpdCgvXFxyP1xcbi8pLm1hcChsID0+IGwudHJpbSgpKS5maWx0ZXIobCA9PiBsLmxlbmd0aCA+IDApO1xuICAgICAgICBpZiAobGluZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgIGNvbnN0IHJvd3M6IHN0cmluZ1tdW10gPSBbXTtcbiAgICAgICAgICBjb25zdCBoZWFkZXJzID0gWydHUk9VUCBOQU1FJywgJ1NBTVBMRSBOQU1FJ107XG5cbiAgICAgICAgICBsaW5lcy5mb3JFYWNoKChsaW5lKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBwYXJ0cyA9IGxpbmUuc3BsaXQoJ1xcdCcpLm1hcChwID0+IHAudHJpbSgpKS5maWx0ZXIocCA9PiBwLmxlbmd0aCA+IDApO1xuICAgICAgICAgICAgaWYgKHBhcnRzLmxlbmd0aCA+PSAyKSB7XG4gICAgICAgICAgICAgIGlmIChwYXJ0c1swXS50b0xvd2VyQ2FzZSgpLnN0YXJ0c1dpdGgoJ2dyb3VwJykgfHwgcGFydHNbMF0udG9Mb3dlckNhc2UoKS5zdGFydHNXaXRoKCd0ZXN0JykpIHtcbiAgICAgICAgICAgICAgICBpZiAocGFydHNbMF0udG9Mb3dlckNhc2UoKSA9PT0gJ2dyb3VwIG5hbWUnIHx8IHBhcnRzWzBdLnRvTG93ZXJDYXNlKCkgPT09ICdncm91cCcpIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICByb3dzLnB1c2goW3BhcnRzWzBdLCBwYXJ0c1sxXV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgaWYgKHJvd3MubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgZ3JwID0geyBoZWFkZXJzLCByb3dzIH07XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS53YXJuKGBFcnJvciBwYXJzaW5nIHNhbXBsZXNfZGVzY3JpYmVkLnR4dDogJHtlcnJ9YCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgZGdlU25pcHBldCA9IHN0YXRpY19zbmlwcGV0cy5kZ2UgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmRlZmluZWQ7XG5cbiAgcmV0dXJuIHtcbiAgICBkZ2VfY29tcGFyaXNvbl90YWJsZTpcbiAgICAgIGNtcD8ucm93cz8ubGVuZ3RoID8gY21wIDpcbiAgICAgICAgKGRnZVNuaXBwZXQ/LmNvbXBhcmlzb25faW5mb190YWJsZSBhcyBUYWJsZURhdGEpIHx8IHtcbiAgICAgICAgICBoZWFkZXJzOiBbJ0NPTVBBUklTT04nLCAnREVTQ1JJUFRJT04nXSxcbiAgICAgICAgICByb3dzOiBbXVxuICAgICAgICB9LFxuICAgIGRnZV9ncm91cF90YWJsZTpcbiAgICAgIGdycD8ucm93cz8ubGVuZ3RoID8gZ3JwIDpcbiAgICAgICAgKGRnZVNuaXBwZXQ/Lmdyb3VwX3NhbXBsZV90YWJsZSBhcyBUYWJsZURhdGEpIHx8IHtcbiAgICAgICAgICBoZWFkZXJzOiBbJ0dST1VQIE5BTUUnLCAnU0FNUExFIE5BTUUnXSxcbiAgICAgICAgICByb3dzOiBbXVxuICAgICAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGV4dHJhY3RGdW5jdGlvbmFsQXNzZXRzKGlucHV0RGlyOiBzdHJpbmcpOiBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+PiB7XG4gIGNvbnN0IGFzc2V0czogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7XG4gICAgZ29fcmVzdWx0c194bHN4OiAnJyxcbiAgICBrZWdnX3Jlc3VsdHNfeGxzeDogJycsXG4gICAgZ29fcmVzdWx0c19wcmV2aWV3OiBbXSBhcyB1bmtub3duW10sXG4gICAga2VnZ19yZXN1bHRzX3ByZXZpZXc6IFtdIGFzIHVua25vd25bXSxcbiAgICBrZWdnX3BhdGh3YXlfaW1hZ2Vfc3JjOiAnJyxcbiAgICBlbnJpY2htZW50X2ltYWdlX3NyYzogJycsXG4gICAgYmFycGxvdF9pbWFnZV9zcmM6ICcnLFxuICAgIGRvdHBsb3RfaW1hZ2Vfc3JjOiAnJyxcbiAgICBlbnJpY2htZW50X3Bsb3RzOiBbXSBhcyBBcnJheTx7IGNvbXBhcmlzb246IHN0cmluZzsgdHlwZTogc3RyaW5nOyBwbG90VHlwZTogc3RyaW5nOyBzcmM6IHN0cmluZyB9PlxuICB9O1xuXG4gIGFzeW5jIGZ1bmN0aW9uIGZpbmRGaWxlc1JlY3Vyc2l2ZShwYXR0ZXJuOiBzdHJpbmcsIGV4dGVuc2lvbnM6IHN0cmluZ1tdKTogUHJvbWlzZTxzdHJpbmdbXT4ge1xuICAgIGNvbnN0IGZvdW5kOiBzdHJpbmdbXSA9IFtdO1xuICAgIGFzeW5jIGZ1bmN0aW9uIHNlYXJjaChkaXI6IHN0cmluZykge1xuICAgICAgaWYgKCEoYXdhaXQgZnMucGF0aEV4aXN0cyhkaXIpKSkgcmV0dXJuO1xuICAgICAgY29uc3QgZW50cmllcyA9IGF3YWl0IGZzLnJlYWRkaXIoZGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSk7XG4gICAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIHtcbiAgICAgICAgaWYgKGVudHJ5Lm5hbWUuc3RhcnRzV2l0aCgnLicpIHx8IGVudHJ5Lm5hbWUgPT09ICdub2RlX21vZHVsZXMnIHx8IGVudHJ5Lm5hbWUgPT09ICcudmVudicpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBmdWxsUGF0aCA9IHBhdGguam9pbihkaXIsIGVudHJ5Lm5hbWUpO1xuICAgICAgICBpZiAoZW50cnkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICAgIGF3YWl0IHNlYXJjaChmdWxsUGF0aCk7XG4gICAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgICAgZW50cnkubmFtZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKHBhdHRlcm4udG9Mb3dlckNhc2UoKSkgJiZcbiAgICAgICAgICBleHRlbnNpb25zLnNvbWUoKGV4dCkgPT4gZW50cnkubmFtZS50b0xvd2VyQ2FzZSgpLmVuZHNXaXRoKGV4dCkpXG4gICAgICAgICkge1xuICAgICAgICAgIGZvdW5kLnB1c2goZnVsbFBhdGgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGF3YWl0IHNlYXJjaChpbnB1dERpcik7XG4gICAgcmV0dXJuIGZvdW5kO1xuICB9XG5cbiAgLy8gMS4gRmluZCBHTyBhbmQgS0VHRyBleGNlbCBmaWxlcyByZWN1cnNpdmVseVxuICBjb25zdCBnb0ZpbGVzID0gYXdhaXQgZmluZEZpbGVzUmVjdXJzaXZlKCdnbycsIFsnLnhsc3gnLCAnLnhscyddKTtcbiAgZ29GaWxlcy5zb3J0KChhLCBiKSA9PiB7XG4gICAgY29uc3QgYU5hbWUgPSBwYXRoLmJhc2VuYW1lKGEpLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgYk5hbWUgPSBwYXRoLmJhc2VuYW1lKGIpLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgYVNjb3JlID0gKGFOYW1lLmluY2x1ZGVzKCdlbnJpY2htZW50JykgPyAyIDogMCkgKyAoYU5hbWUuaW5jbHVkZXMoJ3Jlc3VsdHMnKSA/IDEgOiAwKTtcbiAgICBjb25zdCBiU2NvcmUgPSAoYk5hbWUuaW5jbHVkZXMoJ2VucmljaG1lbnQnKSA/IDIgOiAwKSArIChiTmFtZS5pbmNsdWRlcygncmVzdWx0cycpID8gMSA6IDApO1xuICAgIHJldHVybiBiU2NvcmUgLSBhU2NvcmU7XG4gIH0pO1xuXG4gIGlmIChnb0ZpbGVzLmxlbmd0aCkge1xuICAgIGFzc2V0cy5nb19yZXN1bHRzX3hsc3ggPSBnb0ZpbGVzWzBdO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB3YiA9IFhMU1gucmVhZEZpbGUoZ29GaWxlc1swXSk7XG4gICAgICBjb25zdCBkYXRhID0gWExTWC51dGlscy5zaGVldF90b19qc29uKHdiLlNoZWV0c1t3Yi5TaGVldE5hbWVzWzBdXSwgeyBoZWFkZXI6IDEgfSkgYXMgdW5rbm93bltdW107XG4gICAgICBhc3NldHMuZ29fcmVzdWx0c19wcmV2aWV3ID0gZGF0YS5zbGljZSgwLCAxNik7IC8vIHNsaWNlIDE2IHRvIGdldCB0b3AgMTUgcm93cyArIGhlYWRlclxuICAgIH0gY2F0Y2ggeyAvKiBpZ25vcmUgKi8gfVxuICB9XG5cbiAgY29uc3QgcGF0aHdheURpckNhbmRpZGF0ZXMgPSBbXG4gICAgcGF0aC5qb2luKGlucHV0RGlyLCAnMDdfU2lnbmlmaWNhbnRfREdFX3BhdGh3YXlzJyksXG4gICAgcGF0aC5qb2luKGlucHV0RGlyLCAnMDdfc2lnbmlmaWNhbnRfZGdlX3BhdGh3YXlzJyksXG4gICAgcGF0aC5qb2luKGlucHV0RGlyLCAnMDdfU2lnbmlmaWNhbnRfUGF0aHdheXMnKSxcbiAgICBwYXRoLmpvaW4oaW5wdXREaXIsICcwN19zaWduaWZpY2FudF9wYXRod2F5cycpLFxuICAgIHBhdGguam9pbihpbnB1dERpciwgJzA3X1BhdGh3YXlzJyksXG4gICAgcGF0aC5qb2luKGlucHV0RGlyLCAnMDdfcGF0aHdheXMnKSxcbiAgICBwYXRoLmpvaW4oaW5wdXREaXIsICdwYXRod2F5cycpXG4gIF07XG5cbiAgbGV0IGtlZ2dGaWxlczogc3RyaW5nW10gPSBbXTtcbiAgZm9yIChjb25zdCBjYW5kIG9mIHBhdGh3YXlEaXJDYW5kaWRhdGVzKSB7XG4gICAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMoY2FuZCkpIHtcbiAgICAgIGNvbnN0IGZpbGVzID0gYXdhaXQgZmluZEV4Y2VsRmlsZXMoY2FuZCwgKG4pID0+IG4udG9Mb3dlckNhc2UoKS5pbmNsdWRlcygna2VnZycpICYmIChuLmVuZHNXaXRoKCcueGxzeCcpIHx8IG4uZW5kc1dpdGgoJy54bHMnKSkpO1xuICAgICAga2VnZ0ZpbGVzLnB1c2goLi4uZmlsZXMpO1xuICAgICAgaWYgKGtlZ2dGaWxlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY29uc3QgYW55RXhjZWwgPSBhd2FpdCBmaW5kRXhjZWxGaWxlcyhjYW5kLCAobikgPT4gbi5lbmRzV2l0aCgnLnhsc3gnKSB8fCBuLmVuZHNXaXRoKCcueGxzJykpO1xuICAgICAgICBrZWdnRmlsZXMucHVzaCguLi5hbnlFeGNlbCk7XG4gICAgICB9XG4gICAgICBpZiAoa2VnZ0ZpbGVzLmxlbmd0aCA+IDApIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIGtlZ2dGaWxlcy5zb3J0KChhLCBiKSA9PiB7XG4gICAgY29uc3QgYU5hbWUgPSBwYXRoLmJhc2VuYW1lKGEpLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgYk5hbWUgPSBwYXRoLmJhc2VuYW1lKGIpLnRvTG93ZXJDYXNlKCk7XG5cbiAgICBjb25zdCBhSW4wNyA9IGEuaW5jbHVkZXMoJzA3X1NpZ25pZmljYW50X0RHRV9wYXRod2F5cycpID8gMSA6IDA7XG4gICAgY29uc3QgYkluMDcgPSBiLmluY2x1ZGVzKCcwN19TaWduaWZpY2FudF9ER0VfcGF0aHdheXMnKSA/IDEgOiAwO1xuICAgIGlmIChhSW4wNyAhPT0gYkluMDcpIHJldHVybiBiSW4wNyAtIGFJbjA3O1xuXG4gICAgY29uc3QgYUNvbXAgPSBhTmFtZS5tYXRjaCgvY29tcGFyaXNvbl8oXFxkKykvaSk7XG4gICAgY29uc3QgYkNvbXAgPSBiTmFtZS5tYXRjaCgvY29tcGFyaXNvbl8oXFxkKykvaSk7XG4gICAgaWYgKGFDb21wICYmIGJDb21wKSB7XG4gICAgICByZXR1cm4gcGFyc2VJbnQoYUNvbXBbMV0sIDEwKSAtIHBhcnNlSW50KGJDb21wWzFdLCAxMCk7XG4gICAgfVxuXG4gICAgY29uc3QgYVNjb3JlID0gKGFOYW1lLmluY2x1ZGVzKCdlbnJpY2htZW50JykgPyAyIDogMCkgKyAoYU5hbWUuaW5jbHVkZXMoJ3Jlc3VsdHMnKSA/IDEgOiAwKTtcbiAgICBjb25zdCBiU2NvcmUgPSAoYk5hbWUuaW5jbHVkZXMoJ2VucmljaG1lbnQnKSA/IDIgOiAwKSArIChiTmFtZS5pbmNsdWRlcygncmVzdWx0cycpID8gMSA6IDApO1xuICAgIGlmIChhU2NvcmUgIT09IGJTY29yZSkgcmV0dXJuIGJTY29yZSAtIGFTY29yZTtcblxuICAgIHJldHVybiBhTmFtZS5sb2NhbGVDb21wYXJlKGJOYW1lKTtcbiAgfSk7XG5cbiAgaWYgKGtlZ2dGaWxlcy5sZW5ndGgpIHtcbiAgICBhc3NldHMua2VnZ19yZXN1bHRzX3hsc3ggPSBrZWdnRmlsZXNbMF07XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHdiID0gWExTWC5yZWFkRmlsZShrZWdnRmlsZXNbMF0pO1xuICAgICAgY29uc3QgZGF0YSA9IFhMU1gudXRpbHMuc2hlZXRfdG9fanNvbih3Yi5TaGVldHNbd2IuU2hlZXROYW1lc1swXV0sIHsgaGVhZGVyOiAxIH0pIGFzIHVua25vd25bXVtdO1xuICAgICAgYXNzZXRzLmtlZ2dfcmVzdWx0c19wcmV2aWV3ID0gZGF0YTsgLy8gdXNlIHRoZSB3aG9sZSB0YWJsZSBpbnN0ZWFkIG9mIHRvcCAxNSByb3dzXG4gICAgfSBjYXRjaCB7IC8qIGlnbm9yZSAqLyB9XG4gIH1cblxuICAvLyAyLiBGaW5kIEtFR0cgcmVwcmVzZW50YXRpdmUgcGF0aHdheSBpbWFnZVxuICBsZXQgcGF0aHdheUltZ0RpciA9ICcnO1xuICBmb3IgKGNvbnN0IGNhbmQgb2YgcGF0aHdheURpckNhbmRpZGF0ZXMpIHtcbiAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhjYW5kKSkge1xuICAgICAgcGF0aHdheUltZ0RpciA9IGNhbmQ7XG4gICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICBsZXQga2VnZ1BhdGh3YXlJbWc6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBpZiAocGF0aHdheUltZ0Rpcikge1xuICAgIGNvbnN0IHBhdGh3YXlJbWFnZXM6IHN0cmluZ1tdID0gW107XG4gICAgYXN5bmMgZnVuY3Rpb24gc2VhcmNoSW1hZ2VzKGRpcjogc3RyaW5nKSB7XG4gICAgICBjb25zdCBlbnRyaWVzID0gYXdhaXQgZnMucmVhZGRpcihkaXIsIHsgd2l0aEZpbGVUeXBlczogdHJ1ZSB9KTtcbiAgICAgIGZvciAoY29uc3QgZW50cnkgb2YgZW50cmllcykge1xuICAgICAgICBpZiAoZW50cnkubmFtZS5zdGFydHNXaXRoKCcuJykgfHwgZW50cnkubmFtZSA9PT0gJ25vZGVfbW9kdWxlcycpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBmdWxsUGF0aCA9IHBhdGguam9pbihkaXIsIGVudHJ5Lm5hbWUpO1xuICAgICAgICBpZiAoZW50cnkuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICAgIGF3YWl0IHNlYXJjaEltYWdlcyhmdWxsUGF0aCk7XG4gICAgICAgIH0gZWxzZSBpZiAoL1xcLihwbmd8anBnfGpwZWd8c3ZnKSQvaS50ZXN0KGVudHJ5Lm5hbWUpKSB7XG4gICAgICAgICAgcGF0aHdheUltYWdlcy5wdXNoKGZ1bGxQYXRoKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBhd2FpdCBzZWFyY2hJbWFnZXMocGF0aHdheUltZ0RpcikuY2F0Y2goKCkgPT4geyB9KTtcbiAgICBpZiAocGF0aHdheUltYWdlcy5sZW5ndGggPiAwKSB7XG4gICAgICBwYXRod2F5SW1hZ2VzLnNvcnQoKGEsIGIpID0+IGEubG9jYWxlQ29tcGFyZShiLCB1bmRlZmluZWQsIHsgbnVtZXJpYzogdHJ1ZSwgc2Vuc2l0aXZpdHk6ICdiYXNlJyB9KSk7XG4gICAgICBrZWdnUGF0aHdheUltZyA9IHBhdGh3YXlJbWFnZXNbMF07XG4gICAgfVxuICB9XG5cbiAgaWYgKGtlZ2dQYXRod2F5SW1nKSB7XG4gICAgYXNzZXRzLmtlZ2dfcGF0aHdheV9pbWFnZV9zcmMgPSBrZWdnUGF0aHdheUltZztcbiAgfVxuXG4gIC8vIDMuIEZpbmQgZW5yaWNobWVudCBiYXJwbG90cyBhbmQgZG90cGxvdHMgcmVjdXJzaXZlbHlcbiAgY29uc3QgYWxsUG5ncyA9IGF3YWl0IGZpbmRGaWxlc1JlY3Vyc2l2ZSgnJywgWycucG5nJywgJy5qcGcnLCAnLmpwZWcnLCAnLnN2ZyddKTtcbiAgY29uc3QgZW5yaWNobWVudF9wbG90czogQXJyYXk8eyBjb21wYXJpc29uOiBzdHJpbmc7IHR5cGU6IHN0cmluZzsgcGxvdFR5cGU6IHN0cmluZzsgc3JjOiBzdHJpbmcgfT4gPSBbXTtcblxuICBmb3IgKGNvbnN0IGltZ1BhdGggb2YgYWxsUG5ncykge1xuICAgIGNvbnN0IGZpbGVuYW1lID0gcGF0aC5iYXNlbmFtZShpbWdQYXRoKS50b0xvd2VyQ2FzZSgpO1xuICAgIGlmIChmaWxlbmFtZS5pbmNsdWRlcygnYmFycGxvdCcpIHx8IGZpbGVuYW1lLmluY2x1ZGVzKCdkb3RwbG90JykpIHtcbiAgICAgIGxldCBjb21wYXJpc29uID0gJ0NvbXBhcmlzb24nO1xuICAgICAgY29uc3QgY29tcE1hdGNoID0gZmlsZW5hbWUubWF0Y2goL2NcXGQrX3NpZ18odXB8ZG93bikvaSk7XG4gICAgICBpZiAoY29tcE1hdGNoKSB7XG4gICAgICAgIGNvbXBhcmlzb24gPSBjb21wTWF0Y2hbMF0udG9VcHBlckNhc2UoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IHNpbXBsZUNvbXAgPSBmaWxlbmFtZS5tYXRjaCgvY1xcZCsvaSk7XG4gICAgICAgIGNvbnN0IHVwRG93biA9IGZpbGVuYW1lLmluY2x1ZGVzKCd1cCcpID8gJ1NpZ191cCcgOiBmaWxlbmFtZS5pbmNsdWRlcygnZG93bicpID8gJ1NpZ19kb3duJyA6ICcnO1xuICAgICAgICBjb21wYXJpc29uID0gc2ltcGxlQ29tcCA/IGAke3NpbXBsZUNvbXBbMF0udG9VcHBlckNhc2UoKX1fJHt1cERvd259YCA6IGZpbGVuYW1lLnNwbGl0KCdfJylbMF07XG4gICAgICB9XG4gICAgICBjb25zdCB0eXBlID0gZmlsZW5hbWUuaW5jbHVkZXMoJ2tlZ2cnKSA/ICdLRUdHJyA6IGZpbGVuYW1lLmluY2x1ZGVzKCdnbycpID8gJ0dPJyA6ICdFbnJpY2htZW50JztcbiAgICAgIGNvbnN0IHBsb3RUeXBlID0gZmlsZW5hbWUuaW5jbHVkZXMoJ2JhcnBsb3QnKSA/ICdiYXJwbG90JyA6ICdkb3RwbG90JztcbiAgICAgIGVucmljaG1lbnRfcGxvdHMucHVzaCh7XG4gICAgICAgIGNvbXBhcmlzb24sXG4gICAgICAgIHR5cGUsXG4gICAgICAgIHBsb3RUeXBlLFxuICAgICAgICBzcmM6IGltZ1BhdGhcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIGVucmljaG1lbnRfcGxvdHMuc29ydCgoYSwgYikgPT4ge1xuICAgIGlmIChhLmNvbXBhcmlzb24gIT09IGIuY29tcGFyaXNvbikgcmV0dXJuIGEuY29tcGFyaXNvbi5sb2NhbGVDb21wYXJlKGIuY29tcGFyaXNvbik7XG4gICAgaWYgKGEudHlwZSAhPT0gYi50eXBlKSByZXR1cm4gYS50eXBlLmxvY2FsZUNvbXBhcmUoYi50eXBlKTtcbiAgICByZXR1cm4gYS5wbG90VHlwZS5sb2NhbGVDb21wYXJlKGIucGxvdFR5cGUpO1xuICB9KTtcblxuICBhc3NldHMuZW5yaWNobWVudF9wbG90cyA9IGVucmljaG1lbnRfcGxvdHM7XG5cbiAgLy8gU2V0IHJlcHJlc2VudGF0aXZlIGJhcnBsb3QgYW5kIGRvdHBsb3RcbiAgY29uc3QgYmFycGxvdCA9IGVucmljaG1lbnRfcGxvdHMuZmluZCgocCkgPT4gcC5wbG90VHlwZSA9PT0gJ2JhcnBsb3QnKTtcbiAgY29uc3QgZG90cGxvdCA9IGVucmljaG1lbnRfcGxvdHMuZmluZCgocCkgPT4gcC5wbG90VHlwZSA9PT0gJ2RvdHBsb3QnKTtcbiAgaWYgKGJhcnBsb3QpIGFzc2V0cy5iYXJwbG90X2ltYWdlX3NyYyA9IGJhcnBsb3Quc3JjO1xuICBpZiAoZG90cGxvdCkgYXNzZXRzLmRvdHBsb3RfaW1hZ2Vfc3JjID0gZG90cGxvdC5zcmM7XG5cbiAgY29uc3QgZW5yaWNoID0gW1xuICAgIC4uLihhd2FpdCBmaW5kRmlsZXNSZWN1cnNpdmUoJ2VucmljaCcsIFsnLnBuZycsICcuanBnJywgJy5qcGVnJywgJy5zdmcnXSkpLFxuICAgIC4uLihhd2FpdCBmaW5kRmlsZXNSZWN1cnNpdmUoJ2RvdHBsb3QnLCBbJy5wbmcnLCAnLmpwZycsICcuanBlZycsICcuc3ZnJ10pKVxuICBdO1xuICBpZiAoZW5yaWNoLmxlbmd0aCkgYXNzZXRzLmVucmljaG1lbnRfaW1hZ2Vfc3JjID0gZW5yaWNoWzBdO1xuXG4gIHJldHVybiBhc3NldHM7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGV4dHJhY3RQY2FBbmRDb3JyZWxhdGlvbkFzc2V0cyhpbnB1dERpcjogc3RyaW5nKTogUHJvbWlzZTx7XG4gIHBjYV9wbG90czogQXJyYXk8eyBzcmM6IHN0cmluZzsgdGl0bGU6IHN0cmluZyB9PjtcbiAgY29ycmVsYXRpb25fcGxvdHM6IEFycmF5PHsgc3JjOiBzdHJpbmc7IHRpdGxlOiBzdHJpbmcgfT47XG59PiB7XG4gIGNvbnN0IHBjYV9wbG90czogQXJyYXk8eyBzcmM6IHN0cmluZzsgdGl0bGU6IHN0cmluZyB9PiA9IFtdO1xuICBjb25zdCBjb3JyZWxhdGlvbl9wbG90czogQXJyYXk8eyBzcmM6IHN0cmluZzsgdGl0bGU6IHN0cmluZyB9PiA9IFtdO1xuXG4gIGNvbnN0IGVudHJpZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGlucHV0RGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSkuY2F0Y2goKCkgPT4gW10pO1xuICBmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIHtcbiAgICBpZiAoIWVudHJ5LmlzRGlyZWN0b3J5KCkpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGRpck5hbWUgPSBlbnRyeS5uYW1lLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgZnVsbFBhdGggPSBwYXRoLmpvaW4oaW5wdXREaXIsIGVudHJ5Lm5hbWUpO1xuXG4gICAgaWYgKFxuICAgICAgZGlyTmFtZS5pbmNsdWRlcygncGNhJykgfHxcbiAgICAgIGRpck5hbWUuaW5jbHVkZXMoJ3Bjb2EnKSB8fFxuICAgICAgZGlyTmFtZS5pbmNsdWRlcygncGVhcnNvbicpIHx8XG4gICAgICBkaXJOYW1lLmluY2x1ZGVzKCdjb3JyZWxhdGlvbicpXG4gICAgKSB7XG4gICAgICBjb25zdCBmaWxlcyA9IGF3YWl0IGZzLnJlYWRkaXIoZnVsbFBhdGgpLmNhdGNoKCgpID0+IFtdKTtcbiAgICAgIGZvciAoY29uc3QgZmlsZSBvZiBmaWxlcykge1xuICAgICAgICBjb25zdCBsb3dlckZpbGUgPSBmaWxlLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIGNvbnN0IGlzSW1hZ2UgPSAvXFwuKHBuZ3xqcGd8anBlZ3xzdmcpJC9pLnRlc3QoZmlsZSk7XG4gICAgICAgIGNvbnN0IGlzUGRmID0gbG93ZXJGaWxlLmVuZHNXaXRoKCcucGRmJyk7XG5cbiAgICAgICAgaWYgKGlzSW1hZ2UgfHwgaXNQZGYpIHtcbiAgICAgICAgICAvLyBDbGFzc2lmeSBieSBmaWxlbmFtZSBmaXJzdFxuICAgICAgICAgIGlmIChsb3dlckZpbGUuaW5jbHVkZXMoJ3BlYXJzb24nKSB8fCBsb3dlckZpbGUuaW5jbHVkZXMoJ3NwZWFybWFuJykgfHwgbG93ZXJGaWxlLmluY2x1ZGVzKCdjb3JyZWxhdGlvbicpKSB7XG4gICAgICAgICAgICBsZXQgdGl0bGUgPSAnQ29ycmVsYXRpb24gSGVhdG1hcCc7XG4gICAgICAgICAgICBpZiAobG93ZXJGaWxlLmluY2x1ZGVzKCdwZWFyc29uJykpIHtcbiAgICAgICAgICAgICAgdGl0bGUgPSAnUGVhcnNvbiBDb3JyZWxhdGlvbiBIZWF0bWFwJztcbiAgICAgICAgICAgIH0gZWxzZSBpZiAobG93ZXJGaWxlLmluY2x1ZGVzKCdzcGVhcm1hbicpKSB7XG4gICAgICAgICAgICAgIHRpdGxlID0gJ1NwZWFybWFuIENvcnJlbGF0aW9uIEhlYXRtYXAnO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGlzUGRmKSB0aXRsZSArPSAnIChQREYpJztcblxuICAgICAgICAgICAgaWYgKCFjb3JyZWxhdGlvbl9wbG90cy5zb21lKHAgPT4gcC5zcmMuZW5kc1dpdGgoZmlsZSkpKSB7XG4gICAgICAgICAgICAgIGNvcnJlbGF0aW9uX3Bsb3RzLnB1c2goe1xuICAgICAgICAgICAgICAgIHNyYzogcGF0aC5qb2luKGZ1bGxQYXRoLCBmaWxlKSxcbiAgICAgICAgICAgICAgICB0aXRsZVxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2UgaWYgKGxvd2VyRmlsZS5pbmNsdWRlcygncGNhJykgfHwgbG93ZXJGaWxlLmluY2x1ZGVzKCdwY29hJykpIHtcbiAgICAgICAgICAgIGxldCB0aXRsZSA9ICdQQ0EgUGxvdCc7XG4gICAgICAgICAgICBpZiAobG93ZXJGaWxlLmluY2x1ZGVzKCdwY29hJykpIHtcbiAgICAgICAgICAgICAgdGl0bGUgPSAnUENvQSBQbG90JztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChpc1BkZikgdGl0bGUgKz0gJyAoUERGKSc7XG5cbiAgICAgICAgICAgIGlmICghcGNhX3Bsb3RzLnNvbWUocCA9PiBwLnNyYy5lbmRzV2l0aChmaWxlKSkpIHtcbiAgICAgICAgICAgICAgcGNhX3Bsb3RzLnB1c2goe1xuICAgICAgICAgICAgICAgIHNyYzogcGF0aC5qb2luKGZ1bGxQYXRoLCBmaWxlKSxcbiAgICAgICAgICAgICAgICB0aXRsZVxuICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gRmFsbGJhY2sgdG8gZGlyZWN0b3J5IG5hbWUgY2xhc3NpZmljYXRpb25cbiAgICAgICAgICAgIGlmIChkaXJOYW1lLmluY2x1ZGVzKCdwY2EnKSB8fCBkaXJOYW1lLmluY2x1ZGVzKCdwY29hJykpIHtcbiAgICAgICAgICAgICAgbGV0IHRpdGxlID0gaXNQZGYgPyAnUENBIFBsb3QgKFBERiknIDogJ1BDQSBQbG90JztcbiAgICAgICAgICAgICAgaWYgKGRpck5hbWUuaW5jbHVkZXMoJ3Bjb2EnKSkge1xuICAgICAgICAgICAgICAgIHRpdGxlID0gaXNQZGYgPyAnUENvQSBQbG90IChQREYpJyA6ICdQQ29BIFBsb3QnO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIGlmICghcGNhX3Bsb3RzLnNvbWUocCA9PiBwLnNyYy5lbmRzV2l0aChmaWxlKSkpIHtcbiAgICAgICAgICAgICAgICBwY2FfcGxvdHMucHVzaCh7XG4gICAgICAgICAgICAgICAgICBzcmM6IHBhdGguam9pbihmdWxsUGF0aCwgZmlsZSksXG4gICAgICAgICAgICAgICAgICB0aXRsZVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBsZXQgdGl0bGUgPSBpc1BkZiA/ICdDb3JyZWxhdGlvbiBIZWF0bWFwIChQREYpJyA6ICdDb3JyZWxhdGlvbiBIZWF0bWFwJztcbiAgICAgICAgICAgICAgaWYgKCFjb3JyZWxhdGlvbl9wbG90cy5zb21lKHAgPT4gcC5zcmMuZW5kc1dpdGgoZmlsZSkpKSB7XG4gICAgICAgICAgICAgICAgY29ycmVsYXRpb25fcGxvdHMucHVzaCh7XG4gICAgICAgICAgICAgICAgICBzcmM6IHBhdGguam9pbihmdWxsUGF0aCwgZmlsZSksXG4gICAgICAgICAgICAgICAgICB0aXRsZVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gRGVkdXBsaWNhdGUgYW5kIGZpbHRlciBQREYgaWYgUE5HL2ltYWdlIGV4aXN0cyBmb3IgdGhlIHNhbWUgYmFzZSBuYW1lXG4gIGNvbnN0IGZpbHRlclBkZnNJZkltYWdlRXhpc3RzID0gKHBsb3RzOiBBcnJheTx7IHNyYzogc3RyaW5nOyB0aXRsZTogc3RyaW5nIH0+KSA9PiB7XG4gICAgY29uc3QgaW1hZ2VzID0gcGxvdHMuZmlsdGVyKHAgPT4gL1xcLihwbmd8anBnfGpwZWd8c3ZnKSQvaS50ZXN0KHAuc3JjKSk7XG4gICAgY29uc3QgcGRmcyA9IHBsb3RzLmZpbHRlcihwID0+IHAuc3JjLmVuZHNXaXRoKCcucGRmJykpO1xuICAgIGNvbnN0IGZpbHRlcmVkUGRmcyA9IHBkZnMuZmlsdGVyKHBkZiA9PiB7XG4gICAgICBjb25zdCBwZGZCYXNlID0gcGF0aC5iYXNlbmFtZShwZGYuc3JjLCAnLnBkZicpLnRvTG93ZXJDYXNlKCk7XG4gICAgICByZXR1cm4gIWltYWdlcy5zb21lKGltZyA9PiB7XG4gICAgICAgIGNvbnN0IGltZ0V4dCA9IHBhdGguZXh0bmFtZShpbWcuc3JjKTtcbiAgICAgICAgY29uc3QgaW1nQmFzZSA9IHBhdGguYmFzZW5hbWUoaW1nLnNyYywgaW1nRXh0KS50b0xvd2VyQ2FzZSgpO1xuICAgICAgICByZXR1cm4gaW1nQmFzZSA9PT0gcGRmQmFzZSB8fCBpbWdCYXNlLmluY2x1ZGVzKHBkZkJhc2UpIHx8IHBkZkJhc2UuaW5jbHVkZXMoaW1nQmFzZSk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgICByZXR1cm4gWy4uLmltYWdlcywgLi4uZmlsdGVyZWRQZGZzXTtcbiAgfTtcblxuICByZXR1cm4ge1xuICAgIHBjYV9wbG90czogZmlsdGVyUGRmc0lmSW1hZ2VFeGlzdHMocGNhX3Bsb3RzKSxcbiAgICBjb3JyZWxhdGlvbl9wbG90czogZmlsdGVyUGRmc0lmSW1hZ2VFeGlzdHMoY29ycmVsYXRpb25fcGxvdHMpXG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGdldERlbGl2ZXJhYmxlc1RyZWUoaW5wdXREaXI6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nPiB7XG4gIGNvbnN0IHBvc3NpYmxlRGlycyA9IFtcbiAgICBpbnB1dERpcixcbiAgICBwYXRoLmpvaW4oaW5wdXREaXIsICdkZWxpdmVyYWJsZXMnKSxcbiAgICBwYXRoLmpvaW4oaW5wdXREaXIsICcwMF9kZWxpdmVyYWJsZXMnKSxcbiAgICBwYXRoLmpvaW4oaW5wdXREaXIsICdkYXRhX2RlbGl2ZXJhYmxlcycpXG4gIF07XG5cbiAgZm9yIChjb25zdCBkaXIgb2YgcG9zc2libGVEaXJzKSB7XG4gICAgZm9yIChjb25zdCByZWFkbWVGaWxlIG9mIFsnUmVhZG1lLnR4dCcsICdSRUFETUUudHh0JywgJ3JlYWRtZS50eHQnXSkge1xuICAgICAgY29uc3QgcmVhZG1lUGF0aCA9IHBhdGguam9pbihkaXIsIHJlYWRtZUZpbGUpO1xuICAgICAgaWYgKGF3YWl0IGZzLnBhdGhFeGlzdHMocmVhZG1lUGF0aCkpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICByZXR1cm4gKGF3YWl0IGZzLnJlYWRGaWxlKHJlYWRtZVBhdGgsICd1dGYtOCcpKS50cmltKCk7XG4gICAgICAgIH0gY2F0Y2ggeyAvKiBpZ25vcmUgKi8gfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gYnVpbGREZWxpdmVyYWJsZXNUcmVlRnJvbUZTKGlucHV0RGlyKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYnVpbGREZWxpdmVyYWJsZXNUcmVlRnJvbUZTKGlucHV0RGlyOiBzdHJpbmcsIG1heERlcHRoID0gNCk6IFByb21pc2U8c3RyaW5nPiB7XG4gIGNvbnN0IG91dDogc3RyaW5nW10gPSBbYCR7cGF0aC5iYXNlbmFtZShpbnB1dERpcil9L2BdO1xuXG4gIGFzeW5jIGZ1bmN0aW9uIHdhbGsoZGlyOiBzdHJpbmcsIGRlcHRoOiBudW1iZXIpIHtcbiAgICBpZiAoZGVwdGggPj0gbWF4RGVwdGgpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZW50cmllcyA9IGF3YWl0IGZzLnJlYWRkaXIoZGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSk7XG4gICAgICBjb25zdCBkaXJzID0gZW50cmllcy5maWx0ZXIoKGUpID0+IGUuaXNEaXJlY3RvcnkoKSkuc29ydCgoYSwgYikgPT4gYS5uYW1lLmxvY2FsZUNvbXBhcmUoYi5uYW1lKSk7XG4gICAgICBjb25zdCBmaWxlcyA9IGVudHJpZXMuZmlsdGVyKChlKSA9PiBlLmlzRmlsZSgpICYmICFlLm5hbWUuc3RhcnRzV2l0aCgnLicpKS5zb3J0KChhLCBiKSA9PiBhLm5hbWUubG9jYWxlQ29tcGFyZShiLm5hbWUpKTtcbiAgICAgIGZvciAoY29uc3QgZCBvZiBkaXJzKSB7XG4gICAgICAgIGNvbnN0IHJlbCA9IHBhdGgucmVsYXRpdmUoaW5wdXREaXIsIHBhdGguam9pbihkaXIsIGQubmFtZSkpO1xuICAgICAgICBvdXQucHVzaChgJHsnICAnLnJlcGVhdChyZWwuc3BsaXQocGF0aC5zZXApLmxlbmd0aCl9JHtkLm5hbWV9L2ApO1xuICAgICAgICBhd2FpdCB3YWxrKHBhdGguam9pbihkaXIsIGQubmFtZSksIGRlcHRoICsgMSk7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IGYgb2YgZmlsZXMuc2xpY2UoMCwgMjUpKSB7XG4gICAgICAgIGNvbnN0IHJlbCA9IHBhdGgucmVsYXRpdmUoaW5wdXREaXIsIHBhdGguam9pbihkaXIsIGYubmFtZSkpO1xuICAgICAgICBvdXQucHVzaChgJHsnICAnLnJlcGVhdChyZWwuc3BsaXQocGF0aC5zZXApLmxlbmd0aCl9JHtmLm5hbWV9YCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7IC8qIGlnbm9yZSAqLyB9XG4gIH1cblxuICBhd2FpdCB3YWxrKGlucHV0RGlyLCAwKTtcbiAgcmV0dXJuIG91dC5qb2luKCdcXG4nKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZmluZENvbXBvbmVudEFzc2V0KGNvbXBvbmVudHNEaXI6IHN0cmluZywgYXNzZXROYW1lOiBzdHJpbmcgfCBzdHJpbmdbXSk6IFByb21pc2U8c3RyaW5nPiB7XG4gIGNvbnN0IG5hbWVzID0gQXJyYXkuaXNBcnJheShhc3NldE5hbWUpID8gYXNzZXROYW1lIDogW2Fzc2V0TmFtZV07XG4gIGZvciAoY29uc3QgbmFtZSBvZiBuYW1lcykge1xuICAgIGNvbnN0IGFzc2V0UGF0aCA9IHBhdGguam9pbihjb21wb25lbnRzRGlyLCBuYW1lKTtcbiAgICBpZiAoYXdhaXQgZnMucGF0aEV4aXN0cyhhc3NldFBhdGgpKSByZXR1cm4gYXNzZXRQYXRoO1xuICB9XG4gIHJldHVybiAnJztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBXZXRMYWJOb3RlcyB7XG4gIHJuYV9pc29sYXRpb25fcWM6IHN0cmluZztcbiAgbGlicmFyeV9wcmVwYXJhdGlvbjogc3RyaW5nO1xuICBjbHVzdGVyX2dlbmVyYXRpb246IHN0cmluZztcbiAgY29uY2x1c2lvbnM6IHN0cmluZ1tdO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGFyc2VXZXRMYWJOb3RlcyhmaWxlUGF0aDogc3RyaW5nKTogUHJvbWlzZTxXZXRMYWJOb3Rlcz4ge1xuICBjb25zdCBkZWZhdWx0Tm90ZXM6IFdldExhYk5vdGVzID0ge1xuICAgIHJuYV9pc29sYXRpb25fcWM6ICdSTkEgc2FtcGxlIHdhcyBleHRyYWN0ZWQgZnJvbSB0aXNzdWUgc2FtcGxlIHVzaW5nIFFJQUdFTiBSTmVhc3kgbWluaSBraXQgKENBVC5OTzo3NDEwNikuIFJOQSBxdWFudGl0eSB3YXMgbWVhc3VyZWQgdXNpbmcgUXViaXRcdTAwQUUgNC4wIGZsdW9yb21ldGVyIGFuZCBxdWFsaXR5IHdlcmUgYW5hbHl6ZWQgYnkgdXNpbmcgMSUgYWdhcm9zZSBnZWwuJyxcbiAgICBsaWJyYXJ5X3ByZXBhcmF0aW9uOiAnVGhlIHBhaXJlZC1lbmQgc2VxdWVuY2luZyBsaWJyYXJ5IHdhcyBwcmVwYXJlZCB1c2luZyBORUJOZXh0XHUwMEFFIFVsdHJhXHUyMTIyIFJOQSBMaWJyYXJ5IFByZXAgS2l0IGZvciBJbGx1bWluYS4gKE5FQiAjRTc3NzApLiBUaGUgbGlicmFyeSBwcmVwYXJhdGlvbiBwcm9jZXNzIHdhcyBpbml0aWF0ZWQgd2l0aCAxMDAgbmcgaW5wdXQuIFJpYm9zb21hbCBSTkEgd2FzIHJlbW92ZWQgdXNpbmcgZGVwbGV0aW9uIHdhcyBjYXJyaWVkIG91dCB1c2luZyByaWJvZGVwbGV0aW9uIGtpdCBLQVBBIFJOQSBIeXBlclByZXAgS2l0IHdpdGggUmlib0VyYXNlIChITVIpLCBDYXQgbm86IEtLODU2MSkgYXMgcGVyIHVzZXIgbWFudWFsLiBSaWJvLWRlcGxldGVkIFJOQSB3YXMgc3ViamVjdGVkIHRvIGZyYWdtZW50YXRpb24sIGZpcnN0ICYgc2Vjb25kLXN0cmFuZCBjRE5BIHN5bnRoZXNpcywgZW5kLXJlcGFpciwgM1x1MDBCNCBhZGFwdGVyIGxpZ2F0aW9uLCBzZWxlY3RpdmUgZW5yaWNobWVudCBvZiBhZGFwdGVyLWxpZ2F0ZWQgRE5BIGZyYWdtZW50cyB0aHJvdWdoIFBDUiBhbXBsaWZpY2F0aW9uLCBmb2xsb3dlZCBieSB2YWxpZGF0aW9uIG9mIExpYnJhcnkgb24gQWdpbGVudCA0MTUwIHRhcGUgc3RhdGlvbi4gVGhlIGZpbmFsIGxpYnJhcnkgd2FzIHBvb2xlZCB3aXRoIG90aGVyIHNhbXBsZXMsIGRlbmF0dXJlZCAmIGxvYWRlZCBvbiB0byBmbG93IGNlbGwuIE9uIHRoZSBmbG93Y2VsbCwgY2x1c3RlciBnZW5lcmF0aW9uICYgc2VxdWVuY2luZyB3YXMgcGVyZm9ybWVkIHVzaW5nIElsbHVtaW5hIE5vdmFzZXEgWCBwbHVzIHBsYXRmb3JtIHRvIGdlbmVyYXRlIDJcdTAwRDcxNTBicCBwYWlyZWQtZW5kIChQRSkgcmVhZHMuJyxcbiAgICBjbHVzdGVyX2dlbmVyYXRpb246ICdBZnRlciBvYnRhaW5pbmcgdGhlIFF1Yml0IGNvbmNlbnRyYXRpb24gZm9yIHRoZSBsaWJyYXJ5IGFuZCB0aGUgbWVhbiBwZWFrIHNpemUgZnJvbSBUYXBlIFN0YXRpb24gcHJvZmlsZSwgbGlicmFyeSB3aWxsIGJlIGxvYWRlZCBvbnRvIElsbHVtaW5hIE5vdmFzZXEgWCBQbHVzIGZvciBjbHVzdGVyIGdlbmVyYXRpb24gYW5kIHNlcXVlbmNpbmcuIFBhaXJlZC1FbmQgc2VxdWVuY2luZyBhbGxvd3MgdGhlIHRlbXBsYXRlIGZyYWdtZW50cyB0byBiZSBzZXF1ZW5jZWQgaW4gYm90aCB0aGUgZm9yd2FyZCBhbmQgcmV2ZXJzZSBkaXJlY3Rpb25zLiBUaGUgbGlicmFyeSBtb2xlY3VsZXMgd2lsbCBiaW5kIHRvIGNvbXBsZW1lbnRhcnkgYWRhcHRlciBvbGlnb3Mgb24gcGFpcmVkLWVuZCBmbG93IGNlbGwuIFRoZSBhZGFwdGVycyBhcmUgZGVzaWduZWQgdG8gYWxsb3cgc2VsZWN0aXZlIGNsZWF2YWdlIG9mIHRoZSBmb3J3YXJkIHN0cmFuZHMgYWZ0ZXIgcmUtc3ludGhlc2lzIG9mIHRoZSByZXZlcnNlIHN0cmFuZCBkdXJpbmcgc2VxdWVuY2luZy4gVGhlIGNvcGllZCByZXZlcnNlIHN0cmFuZCBpcyB0aGVuIHVzZWQgdG8gc2VxdWVuY2UgZnJvbSB0aGUgb3Bwb3NpdGUgZW5kIG9mIHRoZSBmcmFnbWVudC4nLFxuICAgIGNvbmNsdXNpb25zOiBbXG4gICAgICAnVGhlIGxpYnJhcmllcyB3ZXJlIHByZXBhcmVkIGZyb20gdGhlIHNhbXBsZXMgYnkgS0FQQSBtUk5BIEh5cGVyUHJlcCBLaXQgZm9yIElsbHVtaW5hIChDQVQgI0tLODU4MSkuJyxcbiAgICAgICdUaGUgYXZlcmFnZSBzaXplIG9mIGxpYnJhcmllcyBpcyBpbiByYW5nZSBvZiAzMzBicCB0byAzNjBicCogZm9yIGFsbCBzYW1wbGVzLicsXG4gICAgICAnVGhlIGxpYnJhcmllcyB3aWxsIGJlIHNlcXVlbmNlZCBvbiBJbGx1bWluYSBOb3Zhc2VxIFggUGx1cyBwbGF0Zm9ybSB1c2luZyAyLXggMTUwIGJwIGNoZW1pc3RyeSB0byBnZW5lcmF0ZSB+MDZHQi9TYW1wbGUuJ1xuICAgIF1cbiAgfTtcblxuICAvLyBUcnkgLmRvY3ggZmlyc3QsIHRoZW4gZmFsbCBiYWNrIHRvIC50eHRcbiAgY29uc3QgZG9jeFBhdGggPSBmaWxlUGF0aC5yZXBsYWNlKC9cXC50eHQkL2ksICcuZG9jeCcpO1xuICBjb25zdCBoYXNEb2N4ID0gYXdhaXQgZnMucGF0aEV4aXN0cyhkb2N4UGF0aCk7XG4gIGNvbnN0IGhhc1R4dCA9IGF3YWl0IGZzLnBhdGhFeGlzdHMoZmlsZVBhdGgpO1xuXG4gIGlmICghaGFzRG9jeCAmJiAhaGFzVHh0KSB7XG4gICAgcmV0dXJuIGRlZmF1bHROb3RlcztcbiAgfVxuXG4gIC8vIC0tLSBQYXJzZSAuZG9jeCB1c2luZyBtYW1tb3RoIHJhdyB0ZXh0IChubyBtYXJrZG93biBlc2NhcGluZyBpc3N1ZXMpIC0tLVxuICBpZiAoaGFzRG9jeCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBidWYgPSBhd2FpdCBmcy5yZWFkRmlsZShkb2N4UGF0aCk7XG4gICAgICAvLyBleHRyYWN0UmF3VGV4dCBnaXZlcyBjbGVhbiBwbGFpbiB0ZXh0IFx1MjAxNCBubyBiYWNrc2xhc2ggZXNjYXBpbmcgbGlrZSBjb252ZXJ0VG9NYXJrZG93blxuICAgICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgbWFtbW90aC5leHRyYWN0UmF3VGV4dCh7IGJ1ZmZlcjogYnVmIH0pO1xuICAgICAgY29uc3QgcmF3VGV4dCA9IHJlc3VsdC52YWx1ZTtcblxuICAgICAgLy8gVGhlIGRvY3ggaGFzIFdvcmQgSGVhZGluZyAxIHBhcmFncmFwaHMgYXMgc2VjdGlvbiBuYW1lcy5cbiAgICAgIC8vIEluIHJhdyB0ZXh0IHRoZXkgYXBwZWFyIGFzIHN0YW5kYWxvbmUgbGluZXMgKHByZWNlZGVkL2ZvbGxvd2VkIGJ5IGJsYW5rIGxpbmVzKS5cbiAgICAgIC8vIFdlIGRldGVjdCB0aGVtIGJ5IGxvb2tpbmcgZm9yIGtub3duIGhlYWRpbmcga2V5d29yZHMgb24gdGhlaXIgb3duIGxpbmUuXG4gICAgICBjb25zdCBIRUFESU5HX1BBVFRFUk5TOiBBcnJheTx7IGtleTogc3RyaW5nOyBwYXR0ZXJuOiBSZWdFeHAgfT4gPSBbXG4gICAgICAgIHsga2V5OiAncm5hX2lzb2xhdGlvbicsIHBhdHRlcm46IC9eUk5BIElzb2xhdGlvbi9pIH0sXG4gICAgICAgIHsga2V5OiAnbGlicmFyeV9wcmVwYXJhdGlvbicsIHBhdHRlcm46IC9eTGlicmFyeSBQcmVwYXJhdGlvbi9pIH0sXG4gICAgICAgIHsga2V5OiAnY2x1c3Rlcl9nZW5lcmF0aW9uJywgcGF0dGVybjogL15DbHVzdGVyIEdlbmVyYXRpb24vaSB9LFxuICAgICAgICB7IGtleTogJ2NvbmNsdXNpb25zJywgcGF0dGVybjogL14oQ29uY2x1c2lvbnM/fFdldCBMYWIgSW5mZXJlbmNlcz98SW5mZXJlbmNlcz8pL2kgfSxcbiAgICAgICAgLy8gU2tpcCBkb2N1bWVudCB0aXRsZSAvIGludHJvIHBhcmFncmFwaHNcbiAgICAgICAgeyBrZXk6ICdfdGl0bGUnLCBwYXR0ZXJuOiAvXk5HUyBXZXQgTGFiIE5vdGVzL2kgfSxcbiAgICAgICAgeyBrZXk6ICdfaW50cm8nLCBwYXR0ZXJuOiAvXlRoaXMgZG9jdW1lbnQgY29udGFpbnMvaSB9LFxuICAgICAgXTtcblxuICAgICAgY29uc3Qgc2VjdGlvbnM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcbiAgICAgIGxldCBjdXJyZW50U2VjdGlvbiA9ICcnO1xuICAgICAgbGV0IGN1cnJlbnRDb250ZW50OiBzdHJpbmdbXSA9IFtdO1xuXG4gICAgICBmb3IgKGNvbnN0IGxpbmUgb2YgcmF3VGV4dC5zcGxpdCgvXFxyP1xcbi8pKSB7XG4gICAgICAgIGNvbnN0IHRyaW1tZWQgPSBsaW5lLnRyaW0oKTtcbiAgICAgICAgLy8gQ2hlY2sgaWYgdGhpcyBsaW5lIGlzIGEgaGVhZGluZ1xuICAgICAgICBjb25zdCBtYXRjaCA9IEhFQURJTkdfUEFUVEVSTlMuZmluZChoID0+IGgucGF0dGVybi50ZXN0KHRyaW1tZWQpKTtcbiAgICAgICAgaWYgKG1hdGNoKSB7XG4gICAgICAgICAgaWYgKGN1cnJlbnRTZWN0aW9uICYmICFjdXJyZW50U2VjdGlvbi5zdGFydHNXaXRoKCdfJykpIHtcbiAgICAgICAgICAgIHNlY3Rpb25zW2N1cnJlbnRTZWN0aW9uXSA9IGN1cnJlbnRDb250ZW50LmpvaW4oJ1xcbicpLnRyaW0oKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY3VycmVudFNlY3Rpb24gPSBtYXRjaC5rZXk7XG4gICAgICAgICAgY3VycmVudENvbnRlbnQgPSBbXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjdXJyZW50Q29udGVudC5wdXNoKGxpbmUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoY3VycmVudFNlY3Rpb24gJiYgIWN1cnJlbnRTZWN0aW9uLnN0YXJ0c1dpdGgoJ18nKSkge1xuICAgICAgICBzZWN0aW9uc1tjdXJyZW50U2VjdGlvbl0gPSBjdXJyZW50Q29udGVudC5qb2luKCdcXG4nKS50cmltKCk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHJuYV9pc29sYXRpb25fcWMgPSBzZWN0aW9uc1sncm5hX2lzb2xhdGlvbiddIHx8IGRlZmF1bHROb3Rlcy5ybmFfaXNvbGF0aW9uX3FjO1xuICAgICAgY29uc3QgbGlicmFyeV9wcmVwYXJhdGlvbiA9IHNlY3Rpb25zWydsaWJyYXJ5X3ByZXBhcmF0aW9uJ10gfHwgZGVmYXVsdE5vdGVzLmxpYnJhcnlfcHJlcGFyYXRpb247XG4gICAgICBjb25zdCBjbHVzdGVyX2dlbmVyYXRpb24gPSBzZWN0aW9uc1snY2x1c3Rlcl9nZW5lcmF0aW9uJ10gfHwgZGVmYXVsdE5vdGVzLmNsdXN0ZXJfZ2VuZXJhdGlvbjtcblxuICAgICAgbGV0IGNvbmNsdXNpb25zID0gZGVmYXVsdE5vdGVzLmNvbmNsdXNpb25zO1xuICAgICAgaWYgKHNlY3Rpb25zWydjb25jbHVzaW9ucyddKSB7XG4gICAgICAgIGNvbnN0IGJ1bGxldHMgPSBzZWN0aW9uc1snY29uY2x1c2lvbnMnXS5zcGxpdCgnXFxuJylcbiAgICAgICAgICAubWFwKGwgPT4gbC50cmltKCkpXG4gICAgICAgICAgLmZpbHRlcihsID0+IGwubGVuZ3RoID4gMClcbiAgICAgICAgICAubWFwKGwgPT4gbC5yZXBsYWNlKC9eWy0qXHUyMDIyXVxccyovLCAnJykpO1xuICAgICAgICBpZiAoYnVsbGV0cy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgY29uY2x1c2lvbnMgPSBidWxsZXRzO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnNvbGUubG9nKGNoYWxrLmdyZWVuKGBMb2FkZWQgd2V0IGxhYiBub3RlcyBmcm9tOiAke3BhdGguYmFzZW5hbWUoZG9jeFBhdGgpfWApKTtcbiAgICAgIHJldHVybiB7IHJuYV9pc29sYXRpb25fcWMsIGxpYnJhcnlfcHJlcGFyYXRpb24sIGNsdXN0ZXJfZ2VuZXJhdGlvbiwgY29uY2x1c2lvbnMgfTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zb2xlLndhcm4oY2hhbGsueWVsbG93KCdXYXJuaW5nOiBjb3VsZCBub3QgcGFyc2Ugd2V0X2xhYl9ub3Rlcy5kb2N4LCB0cnlpbmcgLnR4dCcpLCBlKTtcbiAgICB9XG4gIH1cblxuXG4gIC8vIC0tLSBQYXJzZSBsZWdhY3kgLnR4dCBmb3JtYXQgLS0tXG4gIGlmICghaGFzVHh0KSByZXR1cm4gZGVmYXVsdE5vdGVzO1xuXG4gIHRyeSB7XG4gICAgY29uc3QgdGV4dCA9IGF3YWl0IGZzLnJlYWRGaWxlKGZpbGVQYXRoLCAndXRmLTgnKTtcbiAgICBjb25zdCBzZWN0aW9uczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHt9O1xuICAgIGxldCBjdXJyZW50U2VjdGlvbiA9ICcnO1xuICAgIGxldCBjdXJyZW50Q29udGVudDogc3RyaW5nW10gPSBbXTtcblxuICAgIGNvbnN0IGxpbmVzID0gdGV4dC5zcGxpdCgvXFxyP1xcbi8pO1xuICAgIGZvciAoY29uc3QgbGluZSBvZiBsaW5lcykge1xuICAgICAgY29uc3QgdHJpbW1lZCA9IGxpbmUudHJpbSgpO1xuICAgICAgaWYgKHRyaW1tZWQuc3RhcnRzV2l0aCgnWycpICYmIHRyaW1tZWQuZW5kc1dpdGgoJ10nKSkge1xuICAgICAgICBpZiAoY3VycmVudFNlY3Rpb24pIHtcbiAgICAgICAgICBzZWN0aW9uc1tjdXJyZW50U2VjdGlvbl0gPSBjdXJyZW50Q29udGVudC5qb2luKCdcXG4nKS50cmltKCk7XG4gICAgICAgIH1cbiAgICAgICAgY3VycmVudFNlY3Rpb24gPSB0cmltbWVkLnNsaWNlKDEsIC0xKS50b0xvd2VyQ2FzZSgpLnJlcGxhY2UoL1teYS16MC05XSsvZywgJ18nKTtcbiAgICAgICAgY3VycmVudENvbnRlbnQgPSBbXTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGN1cnJlbnRDb250ZW50LnB1c2gobGluZSk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChjdXJyZW50U2VjdGlvbikge1xuICAgICAgc2VjdGlvbnNbY3VycmVudFNlY3Rpb25dID0gY3VycmVudENvbnRlbnQuam9pbignXFxuJykudHJpbSgpO1xuICAgIH1cblxuICAgIGNvbnN0IHJuYV9rZXkgPSBPYmplY3Qua2V5cyhzZWN0aW9ucykuZmluZChrID0+IGsuaW5jbHVkZXMoJ3JuYScpIHx8IGsuaW5jbHVkZXMoJ2lzb2xhdGlvbicpIHx8IGsuaW5jbHVkZXMoJ3FjJykpO1xuICAgIGNvbnN0IGxpYl9rZXkgPSBPYmplY3Qua2V5cyhzZWN0aW9ucykuZmluZChrID0+IGsuaW5jbHVkZXMoJ2xpYnJhcnknKSB8fCBrLmluY2x1ZGVzKCdwcmVwJykpO1xuICAgIGNvbnN0IGNsdXN0X2tleSA9IE9iamVjdC5rZXlzKHNlY3Rpb25zKS5maW5kKGsgPT4gay5pbmNsdWRlcygnY2x1c3RlcicpIHx8IGsuaW5jbHVkZXMoJ3NlcScpIHx8IGsuaW5jbHVkZXMoJ2dlbmVyYXRpb24nKSk7XG4gICAgY29uc3QgY29uY19rZXkgPSBPYmplY3Qua2V5cyhzZWN0aW9ucykuZmluZChrID0+IGsuaW5jbHVkZXMoJ2NvbmNsdXNpb24nKSk7XG5cbiAgICBjb25zdCBybmFfaXNvbGF0aW9uX3FjID0gcm5hX2tleSAmJiBzZWN0aW9uc1tybmFfa2V5XSA/IHNlY3Rpb25zW3JuYV9rZXldIDogZGVmYXVsdE5vdGVzLnJuYV9pc29sYXRpb25fcWM7XG4gICAgY29uc3QgbGlicmFyeV9wcmVwYXJhdGlvbiA9IGxpYl9rZXkgJiYgc2VjdGlvbnNbbGliX2tleV0gPyBzZWN0aW9uc1tsaWJfa2V5XSA6IGRlZmF1bHROb3Rlcy5saWJyYXJ5X3ByZXBhcmF0aW9uO1xuICAgIGNvbnN0IGNsdXN0ZXJfZ2VuZXJhdGlvbiA9IGNsdXN0X2tleSAmJiBzZWN0aW9uc1tjbHVzdF9rZXldID8gc2VjdGlvbnNbY2x1c3Rfa2V5XSA6IGRlZmF1bHROb3Rlcy5jbHVzdGVyX2dlbmVyYXRpb247XG5cbiAgICBsZXQgY29uY2x1c2lvbnMgPSBkZWZhdWx0Tm90ZXMuY29uY2x1c2lvbnM7XG4gICAgaWYgKGNvbmNfa2V5ICYmIHNlY3Rpb25zW2NvbmNfa2V5XSkge1xuICAgICAgY29uc3QgYnVsbGV0cyA9IHNlY3Rpb25zW2NvbmNfa2V5XS5zcGxpdCgnXFxuJylcbiAgICAgICAgLm1hcChsID0+IGwudHJpbSgpKVxuICAgICAgICAuZmlsdGVyKGwgPT4gbC5sZW5ndGggPiAwKVxuICAgICAgICAubWFwKGwgPT4gbC5yZXBsYWNlKC9eWy0qXHUyMDIyXVxccyovLCAnJykpO1xuICAgICAgaWYgKGJ1bGxldHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25jbHVzaW9ucyA9IGJ1bGxldHM7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc29sZS5sb2coY2hhbGsuZ3JlZW4oYExvYWRlZCB3ZXQgbGFiIG5vdGVzIGZyb206ICR7cGF0aC5iYXNlbmFtZShmaWxlUGF0aCl9YCkpO1xuICAgIHJldHVybiB7IHJuYV9pc29sYXRpb25fcWMsIGxpYnJhcnlfcHJlcGFyYXRpb24sIGNsdXN0ZXJfZ2VuZXJhdGlvbiwgY29uY2x1c2lvbnMgfTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUud2FybignV2FybmluZzogY291bGQgbm90IHBhcnNlIHdldF9sYWJfbm90ZXMudHh0LCB1c2luZyBkZWZhdWx0cycsIGUpO1xuICAgIHJldHVybiBkZWZhdWx0Tm90ZXM7XG4gIH1cbn1cblxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxzcmNcXFxcY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9wb29qYS9Eb2N1bWVudHMvbm9kcmVwb3J0L3NyYy9jb25maWcudHNcIjtpbXBvcnQgZnMgZnJvbSAnZnMtZXh0cmEnO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5pbXBvcnQgeyBnZXRDb25maWdQYXRoIH0gZnJvbSAnLi9wYXRocy5qcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQXBwQ29uZmlnIHtcbiAgY29sdW1uX21hcHBpbmc6IHtcbiAgICByYXdfc3RhdHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPjtcbiAgICBtYXBwaW5nX3N0YXRzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmdbXT47XG4gICAgYXNzZW1ibHlfc3RhdHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPjtcbiAgICBkZ2Vfc3RhdHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPjtcbiAgICBwYXRod2F5X3N0YXRzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmdbXT47XG4gIH07XG4gIG9wdGlvbmFsX2RpcmVjdG9yeV9ncm91cHM/OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmdbXT47XG4gIHFjX3RocmVzaG9sZHM6IHtcbiAgICBtYXBwaW5nX3JhdGU6IG51bWJlcjtcbiAgICBxMzBfcmF0ZTogbnVtYmVyO1xuICAgIG1pbl9yZWFkczogbnVtYmVyO1xuICB9O1xuICBkZ2VfdGhyZXNob2xkczoge1xuICAgIGZkcjogbnVtYmVyO1xuICAgIGxvZzJmYzogbnVtYmVyO1xuICB9O1xuICByZXF1aXJlZF9kaXJlY3Rvcmllczogc3RyaW5nW107XG4gIG5vdGlmaWNhdGlvbnM6IHtcbiAgICBlbmFibGVkOiBib29sZWFuO1xuICAgIHdlYmhvb2tfdXJsOiBzdHJpbmc7XG4gIH07XG59XG5cbmNvbnN0IERFRkFVTFRfQ09ORklHOiBBcHBDb25maWcgPSB7XG4gIGNvbHVtbl9tYXBwaW5nOiB7XG4gICAgcmF3X3N0YXRzOiB7XG4gICAgICBzYW1wbGVfY29sOiBbJ1NhbXBsZScsICdTYW1wbGVJRCcsICdTYW1wbGUgTmFtZScsICdmaWxlJywgJ1NhbXBsZV9OYW1lJywgJ0ZpbGVuYW1lJ10sXG4gICAgICByZWFkc19yMV9jb2w6IFsnVG90YWwgUmVhZHMgaW4gUjEnLCAnVG90YWxfUmVhZHNfUjEnLCAnVG90YWwgUmVhZHMgUjEnLCAnUmVhZDFfQ291bnQnXSxcbiAgICAgIHJlYWRzX3IyX2NvbDogWydUb3RhbCBSZWFkcyBpbiBSMicsICdUb3RhbF9SZWFkc19SMicsICdUb3RhbCBSZWFkcyBSMicsICdSZWFkMl9Db3VudCddLFxuICAgICAgcmVhZHNfY29sOiBbJ1RvdGFsIFJlYWRzIChSMStSMiknLCAnVG90YWxfUmVhZHMnLCAnVG90YWwgUmVhZHMoUjErUjIpJywgJ1RvdGFsIFJlYWRzJywgJ251bV9zZXFzJywgJ1RvdGFsX1JlYWRfQ291bnQnXSxcbiAgICAgIGJhc2VzX2NvbDogWydUb3RhbF9CYXNlcycsICdUb3RhbCBCYXNlcyAoUjErUjIpJywgJ1RvdGFsIEJhc2VzJywgJ1RvdGFsX0Jhc2VfQ291bnQnXSxcbiAgICAgIGdiX2NvbDogWydEYXRhIChHQiknLCAnVG90YWxfRGF0YV9HQicsICdUb3RhbCBEYXRhKEdCKScsICdEYXRhKEdCKScsICdUb3RhbF9EYXRhX2luX0dCJ10sXG4gICAgICBxMzBfY29sOiBbJ1EzMCcsICdRMzBfUGVyY2VudCcsICclUTMwJywgJ1EzMF9SYXRlJ10sXG4gICAgICBnY19jb2w6IFsnR0MlJywgJ0dDJywgJ0dDX0NvbnRlbnQnLCAnR0NfUGVyY2VudCddXG4gICAgfSxcbiAgICBtYXBwaW5nX3N0YXRzOiB7XG4gICAgICBzYW1wbGVfY29sOiBbJ3NhbXBsZScsICdTYW1wbGUnLCAnU2FtcGxlIE5hbWUnLCAnU2FtcGxlSUQnLCAnU2FtcGxlX05hbWUnXSxcbiAgICAgIHRvdGFsX3JlYWRzX2NvbDogWyd0b3RhbCByZWFkcycsICdUb3RhbCBSZWFkcycsICdUb3RhbCBDbGVhbiBSZWFkcycsICdUb3RhbF9SZWFkcycsICdSZWFkQ291bnQnXSxcbiAgICAgIG1hcHBlZF9yZWFkc19jb2w6IFsnbWFwcGVkIHJlYWRzJywgJ01hcHBlZCBSZWFkcycsICdOby4gb2YgTWFwcGVkIHJlYWRzJywgJ01hcHBlZF9SZWFkcycsICdOb19vZl9NYXBwZWRfcmVhZHMnXSxcbiAgICAgIHBjdF9tYXBwZWRfY29sOiBbJ21hcHBlZCByZWFkcyAlJywgJyUgTWFwcGVkJywgJyUgb2YgbWFwcGVkIHJlYWRzJywgJ1BlcmNlbnRfTWFwcGVkJywgJ01hcHBlZF9QZXJjZW50J10sXG4gICAgICB1bmlxdWVfcmVhZHNfY29sOiBbJ3VuaXF1ZWx5IG1hcHBlZCcsICd1bmlxdWVseSBtYXBwZWQgcmVhZHMnLCAnVW5pcXVlbHkgTWFwcGVkJywgJ1VuaXF1ZWx5X01hcHBlZF9SZWFkcyddLFxuICAgICAgcGN0X3VuaXF1ZV9jb2w6IFsndW5pcXVlJScsICclIFVuaXF1ZScsICclIHVuaXF1ZWx5IG1hcHBlZCByZWFkcycsICdQZXJjZW50X1VuaXF1ZScsICdVbmlxdWVfUGVyY2VudCddXG4gICAgfSxcbiAgICBhc3NlbWJseV9zdGF0czoge1xuICAgICAgc2FtcGxlX2NvbDogWydTYW1wbGUnLCAnU2FtcGxlIE5hbWUnLCAnc2FtcGxlJ10sXG4gICAgICB0cmFuc2NyaXB0c19jb2w6IFsnTnVtYmVyIG9mIFRyYW5zY3JpcHRzJywgJ1RyYW5zY3JpcHRzJ10sXG4gICAgICB0b3RhbF9icF9jb2w6IFsnVG90YWwgKGJwKScsICdUb3RhbCBicCcsICdUb3RhbCBCYXNlcyddLFxuICAgICAgbWVhbl9zaXplX2NvbDogWydNZWFuIFNpemUnLCAnTWVhbiBUcmFuc2NyaXB0IFNpemUnXSxcbiAgICAgIG1heF9zaXplX2NvbDogWydNYXggU2l6ZScsICdNYXggVHJhbnNjcmlwdCBTaXplJywgJ01heCBTaXplIChicCknLCAnTWF4IHRyYW5zY3JpcHQgc2l6ZSAoYnApJywgJ01heCBzaXplIChicCknLCAnbWF4X3NpemUnXVxuICAgIH0sXG4gICAgZGdlX3N0YXRzOiB7XG4gICAgICBmY19jb2w6IFsnbG9nZmMnLCAnbG9nMmZjJywgJ2xvZzJmb2xkY2hhbmdlJywgJ2xvZ2ZvbGRjaGFuZ2UnLCAnbGZjJ10sXG4gICAgICBwX2NvbDogWydwYWRqJywgJ2FkanAnLCAnYWRqcHZhbCcsICdmZHInLCAncXZhbHVlJywgJ3F2YWwnLCAncHZhbHVlJywgJ3B2YWwnXSxcbiAgICAgIGNwbV9jb2w6IFsnbG9nY3BtJywgJ2xvZ19jcG0nXSxcbiAgICAgIG1lYW5fY29sOiBbJ2Jhc2VtZWFuJywgJ2F2ZWV4cHInXVxuICAgIH0sXG4gICAgcGF0aHdheV9zdGF0czoge1xuICAgICAgbGV2ZWwxX2NvbDogWydsZXZlbDEnLCAnbGV2ZWwxY2F0ZWdvcnknLCAnY2F0ZWdvcnknLCAnY2xhc3MnXSxcbiAgICAgIGxldmVsMl9jb2w6IFsnbGV2ZWwyJywgJ3BhdGh3YXknLCAnUGF0aHdheScsICdQYXRod2F5IE5hbWUnXSxcbiAgICAgIGNvdW50X2NvbDogWydjb3VudCcsICdDb3VudCcsICdHZW5lIENvdW50JywgJ2dlbmVzJ11cbiAgICB9XG4gIH0sXG4gIHFjX3RocmVzaG9sZHM6IHtcbiAgICBtYXBwaW5nX3JhdGU6IDcwLFxuICAgIHEzMF9yYXRlOiA4MCxcbiAgICBtaW5fcmVhZHM6IDVfMDAwXzAwMFxuICB9LFxuICBkZ2VfdGhyZXNob2xkczoge1xuICAgIGZkcjogMC4wNSxcbiAgICBsb2cyZmM6IDFcbiAgfSxcbiAgcmVxdWlyZWRfZGlyZWN0b3JpZXM6IFtcbiAgICAnMDFfUmF3X0RhdGEnLFxuICAgICcwMl9yZWZlcmVuY2VfZ2Vub21lX2FuZF9nZmYnLFxuICAgICcwNV9kaWZmZXJlbnRpYWxfZXhwcmVzc2lvbl9hbmFseXNpcycsXG4gICAgJzA2X1NpZ25pZmljYW50X0RHRV9HTydcbiAgXSxcbiAgb3B0aW9uYWxfZGlyZWN0b3J5X2dyb3Vwczoge1xuICAgIG1hcHBpbmc6IFsnMDNfTWFwcGluZycsICcwMV9SYXdfRGF0YSddLFxuICAgIGFzc2VtYmx5OiBbJzA0X3RyYW5zY3JpcHRfYXNzZW1ibHlfZ3RmJywgJzAzX3RyYW5zY3JpcHRfYXNzZW1ibHlfZ3RmJywgJzA0X3RyYW5zY3JpcHRfc2VxdWVuY2VzX2Zhc3RhJ11cbiAgfSxcbiAgbm90aWZpY2F0aW9uczoge1xuICAgIGVuYWJsZWQ6IGZhbHNlLFxuICAgIHdlYmhvb2tfdXJsOiAnJ1xuICB9XG59O1xuXG5sZXQgY2FjaGVkQ29uZmlnOiBBcHBDb25maWcgfCBudWxsID0gbnVsbDtcblxuLyoqIE1pbmltYWwgWUFNTCBwYXJzZXIgZm9yIHRoaXMgcHJvamVjdCdzIGNvbmZpZyBzaGFwZSAobm8gZXh0ZXJuYWwgZGVwZW5kZW5jeSkuICovXG5mdW5jdGlvbiBwYXJzZVNpbXBsZVlhbWwodGV4dDogc3RyaW5nKTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4ge1xuICBjb25zdCByb290OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuICBjb25zdCBzdGFjazogQXJyYXk8eyBpbmRlbnQ6IG51bWJlcjsgb2JqOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB9PiA9IFt7IGluZGVudDogLTEsIG9iajogcm9vdCB9XTtcblxuICBjb25zdCBsaW5lcyA9IHRleHQuc3BsaXQoL1xccj9cXG4vKTtcbiAgZm9yIChjb25zdCByYXcgb2YgbGluZXMpIHtcbiAgICBjb25zdCBsaW5lID0gcmF3LnJlcGxhY2UoL1xcdC9nLCAnICAnKTtcbiAgICBpZiAoIWxpbmUudHJpbSgpIHx8IGxpbmUudHJpbSgpLnN0YXJ0c1dpdGgoJyMnKSkgY29udGludWU7XG5cbiAgICBjb25zdCBpbmRlbnQgPSBsaW5lLnNlYXJjaCgvXFxTLyk7XG4gICAgY29uc3QgdHJpbW1lZCA9IGxpbmUudHJpbSgpO1xuXG4gICAgd2hpbGUgKHN0YWNrLmxlbmd0aCA+IDEgJiYgaW5kZW50IDw9IHN0YWNrW3N0YWNrLmxlbmd0aCAtIDFdLmluZGVudCkge1xuICAgICAgc3RhY2sucG9wKCk7XG4gICAgfVxuICAgIGNvbnN0IHBhcmVudCA9IHN0YWNrW3N0YWNrLmxlbmd0aCAtIDFdLm9iajtcblxuICAgIGlmICh0cmltbWVkLnN0YXJ0c1dpdGgoJy0gJykpIHtcbiAgICAgIGNvbnN0IHZhbCA9IHBhcnNlWWFtbFZhbHVlKHRyaW1tZWQuc2xpY2UoMikudHJpbSgpKTtcbiAgICAgIGNvbnN0IGxhc3RLZXkgPSBPYmplY3Qua2V5cyhwYXJlbnQpLnBvcCgpO1xuICAgICAgaWYgKCFsYXN0S2V5KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGFyciA9IHBhcmVudFtsYXN0S2V5XTtcbiAgICAgIGlmICghQXJyYXkuaXNBcnJheShhcnIpKSB7XG4gICAgICAgIHBhcmVudFtsYXN0S2V5XSA9IFt2YWxdO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgKGFyciBhcyB1bmtub3duW10pLnB1c2godmFsKTtcbiAgICAgIH1cbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGNvbnN0IGNvbG9uID0gdHJpbW1lZC5pbmRleE9mKCc6Jyk7XG4gICAgaWYgKGNvbG9uID09PSAtMSkgY29udGludWU7XG4gICAgY29uc3Qga2V5ID0gdHJpbW1lZC5zbGljZSgwLCBjb2xvbikudHJpbSgpO1xuICAgIGNvbnN0IHJlc3QgPSB0cmltbWVkLnNsaWNlKGNvbG9uICsgMSkudHJpbSgpO1xuXG4gICAgaWYgKHJlc3QgPT09ICcnKSB7XG4gICAgICBjb25zdCBjaGlsZDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7fTtcbiAgICAgIHBhcmVudFtrZXldID0gY2hpbGQ7XG4gICAgICBzdGFjay5wdXNoKHsgaW5kZW50LCBvYmo6IGNoaWxkIH0pO1xuICAgIH0gZWxzZSBpZiAocmVzdC5zdGFydHNXaXRoKCdbJykgJiYgcmVzdC5lbmRzV2l0aCgnXScpKSB7XG4gICAgICBwYXJlbnRba2V5XSA9IHJlc3RcbiAgICAgICAgLnNsaWNlKDEsIC0xKVxuICAgICAgICAuc3BsaXQoJywnKVxuICAgICAgICAubWFwKChzKSA9PiBzLnRyaW0oKS5yZXBsYWNlKC9eW1wiJ118W1wiJ10kL2csICcnKSlcbiAgICAgICAgLmZpbHRlcihCb29sZWFuKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcGFyZW50W2tleV0gPSBwYXJzZVlhbWxWYWx1ZShyZXN0KTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJvb3Q7XG59XG5cbmZ1bmN0aW9uIHBhcnNlWWFtbFZhbHVlKHY6IHN0cmluZyk6IHN0cmluZyB8IG51bWJlciB8IGJvb2xlYW4ge1xuICBpZiAodiA9PT0gJ3RydWUnKSByZXR1cm4gdHJ1ZTtcbiAgaWYgKHYgPT09ICdmYWxzZScpIHJldHVybiBmYWxzZTtcbiAgaWYgKC9eLT9cXGQrKFxcLlxcZCspPyQvLnRlc3QodikpIHJldHVybiBOdW1iZXIodik7XG4gIHJldHVybiB2LnJlcGxhY2UoL15bXCInXXxbXCInXSQvZywgJycpO1xufVxuXG5mdW5jdGlvbiBkZWVwTWVyZ2U8VCBleHRlbmRzIFJlY29yZDxzdHJpbmcsIHVua25vd24+PihiYXNlOiBULCBwYXRjaDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pOiBUIHtcbiAgY29uc3Qgb3V0ID0geyAuLi5iYXNlIH0gYXMgVDtcbiAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMocGF0Y2gpKSB7XG4gICAgaWYgKHYgJiYgdHlwZW9mIHYgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KHYpICYmIHR5cGVvZiAoYmFzZSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilba10gPT09ICdvYmplY3QnKSB7XG4gICAgICAob3V0IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVtrXSA9IGRlZXBNZXJnZShcbiAgICAgICAgKGJhc2UgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pW2tdIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+LFxuICAgICAgICB2IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAodiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAob3V0IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVtrXSA9IHY7XG4gICAgfVxuICB9XG4gIHJldHVybiBvdXQ7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkQ29uZmlnKCk6IFByb21pc2U8QXBwQ29uZmlnPiB7XG4gIGlmIChjYWNoZWRDb25maWcpIHJldHVybiBjYWNoZWRDb25maWc7XG5cbiAgY29uc3QgY29uZmlnUGF0aCA9IGdldENvbmZpZ1BhdGgoKTtcbiAgaWYgKCEoYXdhaXQgZnMucGF0aEV4aXN0cyhjb25maWdQYXRoKSkpIHtcbiAgICBjYWNoZWRDb25maWcgPSBERUZBVUxUX0NPTkZJRztcbiAgICByZXR1cm4gY2FjaGVkQ29uZmlnO1xuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCB0ZXh0ID0gYXdhaXQgZnMucmVhZEZpbGUoY29uZmlnUGF0aCwgJ3V0Zi04Jyk7XG4gICAgY29uc3QgcGFyc2VkID0gcGFyc2VTaW1wbGVZYW1sKHRleHQpIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICAgIGNhY2hlZENvbmZpZyA9IGRlZXBNZXJnZShcbiAgICAgIERFRkFVTFRfQ09ORklHIGFzIHVua25vd24gYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4sXG4gICAgICBwYXJzZWRcbiAgICApIGFzIHVua25vd24gYXMgQXBwQ29uZmlnO1xuXG4gICAgaWYgKCFjYWNoZWRDb25maWcucmVxdWlyZWRfZGlyZWN0b3JpZXM/Lmxlbmd0aCkge1xuICAgICAgY2FjaGVkQ29uZmlnLnJlcXVpcmVkX2RpcmVjdG9yaWVzID0gREVGQVVMVF9DT05GSUcucmVxdWlyZWRfZGlyZWN0b3JpZXM7XG4gICAgfVxuICAgIGlmICghY2FjaGVkQ29uZmlnLmRnZV90aHJlc2hvbGRzKSB7XG4gICAgICBjYWNoZWRDb25maWcuZGdlX3RocmVzaG9sZHMgPSBERUZBVUxUX0NPTkZJRy5kZ2VfdGhyZXNob2xkcztcbiAgICB9XG4gICAgaWYgKFxuICAgICAgIWNhY2hlZENvbmZpZy5vcHRpb25hbF9kaXJlY3RvcnlfZ3JvdXBzIHx8XG4gICAgICAhQXJyYXkuaXNBcnJheShjYWNoZWRDb25maWcub3B0aW9uYWxfZGlyZWN0b3J5X2dyb3Vwcy5tYXBwaW5nKVxuICAgICkge1xuICAgICAgY2FjaGVkQ29uZmlnLm9wdGlvbmFsX2RpcmVjdG9yeV9ncm91cHMgPSBERUZBVUxUX0NPTkZJRy5vcHRpb25hbF9kaXJlY3RvcnlfZ3JvdXBzO1xuICAgIH1cbiAgICAvLyBFbnN1cmUgYWxsIGRlZmF1bHQgYWxpYXNlcyBhcmUgcHJlc2VudCBhbmQgbWVyZ2VkIGluIHRoZSBjb2x1bW4gbWFwcGluZ3NcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhERUZBVUxUX0NPTkZJRy5jb2x1bW5fbWFwcGluZykpIHtcbiAgICAgIGNvbnN0IHRhcmdldE1hcCA9IChjYWNoZWRDb25maWcuY29sdW1uX21hcHBpbmcgYXMgYW55KVtrZXldO1xuICAgICAgY29uc3QgZGVmYXVsdE1hcCA9IChERUZBVUxUX0NPTkZJRy5jb2x1bW5fbWFwcGluZyBhcyBhbnkpW2tleV07XG4gICAgICBpZiAoIXRhcmdldE1hcCkge1xuICAgICAgICAoY2FjaGVkQ29uZmlnLmNvbHVtbl9tYXBwaW5nIGFzIGFueSlba2V5XSA9IGRlZmF1bHRNYXA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmb3IgKGNvbnN0IHN1YktleSBvZiBPYmplY3Qua2V5cyhkZWZhdWx0TWFwKSkge1xuICAgICAgICAgIGNvbnN0IHZhbCA9IHRhcmdldE1hcFtzdWJLZXldO1xuICAgICAgICAgIGlmICghQXJyYXkuaXNBcnJheSh2YWwpKSB7XG4gICAgICAgICAgICB0YXJnZXRNYXBbc3ViS2V5XSA9IGRlZmF1bHRNYXBbc3ViS2V5XTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGFyZ2V0TWFwW3N1YktleV0gPSBBcnJheS5mcm9tKG5ldyBTZXQoWy4uLmRlZmF1bHRNYXBbc3ViS2V5XSwgLi4udmFsXSkpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgY2FjaGVkQ29uZmlnID0gREVGQVVMVF9DT05GSUc7XG4gIH1cblxuICByZXR1cm4gY2FjaGVkQ29uZmlnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzZXRDb25maWdDYWNoZSgpOiB2b2lkIHtcbiAgY2FjaGVkQ29uZmlnID0gbnVsbDtcbn1cbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxzcmNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXFxcXHBhdGhzLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9wb29qYS9Eb2N1bWVudHMvbm9kcmVwb3J0L3NyYy9wYXRocy50c1wiO2ltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xuaW1wb3J0IGZzIGZyb20gJ2ZzJztcbmltcG9ydCB7IGZpbGVVUkxUb1BhdGggfSBmcm9tICd1cmwnO1xuXG5jb25zdCBfX2ZpbGVuYW1lID0gZmlsZVVSTFRvUGF0aChpbXBvcnQubWV0YS51cmwpO1xuY29uc3QgX19kaXJuYW1lID0gcGF0aC5kaXJuYW1lKF9fZmlsZW5hbWUpO1xuXG4vKiogUm9vdCBvZiB0aGUgbmdzLXJlcG9ydC1jbGkgcGFja2FnZSAocGFyZW50IG9mIGRpc3QvIG9yIHNyYy8pLiAqL1xuZXhwb3J0IGNvbnN0IFBBQ0tBR0VfUk9PVCA9IHBhdGguam9pbihfX2Rpcm5hbWUsICcuLicpO1xuXG4vKiogRGVkaWNhdGVkIGZvbGRlciB0aGF0IGhvdXNlcyBhbGwgaW50ZXJpbS1zcGVjaWZpYyBhcHAgc291cmNlIGZpbGVzLiAqL1xuZXhwb3J0IGNvbnN0IElOVEVSSU1fQVBQX0RJUiA9IHBhdGguam9pbihQQUNLQUdFX1JPT1QsICdpbnRlcmltX2FwcCcpO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9URU1QTEFURSA9ICdyZXBvcnQtY29tcHJlaGVuc2l2ZS1yZWZhY3RvcmVkJztcbmV4cG9ydCBjb25zdCBNVUxUSVFDX1JOQVNFUV9URU1QTEFURSA9ICdtdWx0aXFjX3JuYXNlcSc7XG5leHBvcnQgY29uc3QgTVVMVElRQ18xNlNfVEVNUExBVEUgPSAnbXVsdGlxY18xNnMnO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VGVtcGxhdGVEaXIoKTogc3RyaW5nIHtcbiAgcmV0dXJuIHBhdGguam9pbihQQUNLQUdFX1JPT1QsICd0ZW1wbGF0ZXMnKTtcbn1cblxuLyoqXG4gKiBSZXR1cm5zIHRoZSBkaXJlY3RvcnkgdGhhdCBjb250YWlucyByZXBvcnRfaW50ZXJpbS5lanMuXG4gKiBQcmVmZXJzIGludGVyaW1fYXBwL3RlbXBsYXRlcy8gaWYgaXQgZXhpc3RzIChjYW5vbmljYWwgbG9jYXRpb24pLFxuICogZmFsbHMgYmFjayB0byB0aGUgc2hhcmVkIHRlbXBsYXRlcy8gZm9sZGVyLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0SW50ZXJpbVRlbXBsYXRlRGlyKCk6IHN0cmluZyB7XG4gIGNvbnN0IGludGVyaW1EaXIgPSBwYXRoLmpvaW4oSU5URVJJTV9BUFBfRElSLCAndGVtcGxhdGVzJyk7XG4gIGlmIChmcy5leGlzdHNTeW5jKGludGVyaW1EaXIpKSByZXR1cm4gaW50ZXJpbURpcjtcbiAgcmV0dXJuIHBhdGguam9pbihQQUNLQUdFX1JPT1QsICd0ZW1wbGF0ZXMnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldENvbmZpZ1BhdGgoKTogc3RyaW5nIHtcbiAgcmV0dXJuIHBhdGguam9pbihQQUNLQUdFX1JPT1QsICdjb25maWcueWFtbCcpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U3RhdGljQ29udGVudFBhdGgoKTogc3RyaW5nIHtcbiAgcmV0dXJuIHBhdGguam9pbihQQUNLQUdFX1JPT1QsICdyZXBvcnRfc3RhdGljX2NvbnRlbnQuanNvbicpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Q29tcG9uZW50c0RpcigpOiBzdHJpbmcge1xuICByZXR1cm4gcGF0aC5qb2luKFBBQ0tBR0VfUk9PVCwgJ2NvbXBvbmVudHMnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEFzc2V0c0RpcigpOiBzdHJpbmcge1xuICByZXR1cm4gcGF0aC5qb2luKFBBQ0tBR0VfUk9PVCwgJ2Fzc2V0cycpO1xufVxuXG4vKipcbiAqIFJldHVybnMgdGhlIGNhbm9uaWNhbCB3ZXRfbGFiX25vdGVzLmRvY3ggcGF0aC5cbiAqIFdoZW4gY2FsbGVkIGZyb20gYW4gaW50ZXJpbSBwcm9qZWN0IGZvbGRlciwgcHJlZmVycyB0aGUgZmlsZSBpbnNpZGUgdGhhdCBmb2xkZXIuXG4gKiBPdGhlcndpc2UgZmFsbHMgYmFjayB0byBpbnRlcmltX2FwcC93ZXRfbGFiX25vdGVzLmRvY3gsIHRoZW4gcm9vdCB3ZXRfbGFiX25vdGVzLmRvY3guXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRXZXRMYWJOb3Rlc0RvY3gocHJvamVjdERpcj86IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmIChwcm9qZWN0RGlyKSB7XG4gICAgY29uc3QgbG9jYWwgPSBwYXRoLmpvaW4ocHJvamVjdERpciwgJ3dldF9sYWJfbm90ZXMuZG9jeCcpO1xuICAgIGlmIChmcy5leGlzdHNTeW5jKGxvY2FsKSkgcmV0dXJuIGxvY2FsO1xuICB9XG4gIGNvbnN0IGludGVyaW1EZWZhdWx0ID0gcGF0aC5qb2luKElOVEVSSU1fQVBQX0RJUiwgJ3dldF9sYWJfbm90ZXMuZG9jeCcpO1xuICBpZiAoZnMuZXhpc3RzU3luYyhpbnRlcmltRGVmYXVsdCkpIHJldHVybiBpbnRlcmltRGVmYXVsdDtcbiAgcmV0dXJuIHBhdGguam9pbihQQUNLQUdFX1JPT1QsICd3ZXRfbGFiX25vdGVzLmRvY3gnKTtcbn1cblxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxzcmNcXFxcY29sdW1uVXRpbHMudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL3Bvb2phL0RvY3VtZW50cy9ub2RyZXBvcnQvc3JjL2NvbHVtblV0aWxzLnRzXCI7ZXhwb3J0IGZ1bmN0aW9uIG5vcm1Db2woYzogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIGNcbiAgICAudG9Mb3dlckNhc2UoKVxuICAgIC5yZXBsYWNlKC8lL2csICdwY3QnKVxuICAgIC5yZXBsYWNlKC9bXmEtejAtOV0rL2csICcnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFzRmxvYXQodjogdW5rbm93bik6IG51bWJlciB8IG51bGwge1xuICBpZiAodiA9PT0gbnVsbCB8fCB2ID09PSB1bmRlZmluZWQpIHJldHVybiBudWxsO1xuICBpZiAodHlwZW9mIHYgPT09ICdudW1iZXInKSByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gdiA6IG51bGw7XG4gIGNvbnN0IHMgPSBTdHJpbmcodikudHJpbSgpLnJlcGxhY2UoLywvZywgJycpO1xuICBpZiAocyA9PT0gJycgfHwgL14obmF8bmFufG5vbmV8bnVsbCkkL2kudGVzdChzKSkgcmV0dXJuIG51bGw7XG4gIGNvbnN0IGYgPSBwYXJzZUZsb2F0KHMpO1xuICByZXR1cm4gTnVtYmVyLmlzTmFOKGYpID8gbnVsbCA6IGY7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhc0ludCh2OiB1bmtub3duKTogbnVtYmVyIHwgbnVsbCB7XG4gIGNvbnN0IGYgPSBhc0Zsb2F0KHYpO1xuICByZXR1cm4gZiA9PT0gbnVsbCA/IG51bGwgOiBNYXRoLnJvdW5kKGYpO1xufVxuXG4vKiogUmVzb2x2ZSBhIHJvdyB2YWx1ZSB1c2luZyBjb25maWcgY29sdW1uIGFsaWFzIGxpc3RzIChmaXJzdCBtYXRjaCB3aW5zKS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwaWNrQ29sdW1uKHJvdzogUmVjb3JkPHN0cmluZywgdW5rbm93bj4sIGFsaWFzZXM6IHN0cmluZ1tdKTogdW5rbm93biB7XG4gIGlmICghcm93IHx8IGFsaWFzZXMubGVuZ3RoID09PSAwKSByZXR1cm4gdW5kZWZpbmVkO1xuICBjb25zdCBub3JtTWFwOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge307XG4gIGZvciAoY29uc3QgY29sIG9mIE9iamVjdC5rZXlzKHJvdykpIHtcbiAgICBub3JtTWFwW25vcm1Db2woY29sKV0gPSBjb2w7XG4gIH1cbiAgLy8gRmlyc3QgcGFzczogZXhhY3Qgbm9ybWFsaXplZCBtYXRjaFxuICBmb3IgKGNvbnN0IGFsaWFzIG9mIGFsaWFzZXMpIHtcbiAgICBjb25zdCBrZXkgPSBub3JtTWFwW25vcm1Db2woYWxpYXMpXTtcbiAgICBpZiAoa2V5ICE9PSB1bmRlZmluZWQgJiYgcm93W2tleV0gIT09IHVuZGVmaW5lZCAmJiByb3dba2V5XSAhPT0gJycpIHtcbiAgICAgIHJldHVybiByb3dba2V5XTtcbiAgICB9XG4gIH1cbiAgLy8gU2Vjb25kIHBhc3M6IG5vcm1hbGl6ZWQgc3Vic3RyaW5nIG1hdGNoXG4gIGZvciAoY29uc3QgYWxpYXMgb2YgYWxpYXNlcykge1xuICAgIGNvbnN0IG5jID0gbm9ybUNvbChhbGlhcyk7XG4gICAgY29uc3QgbWF0Y2hlZEtleSA9IE9iamVjdC5rZXlzKHJvdykuZmluZCgoYykgPT4ge1xuICAgICAgY29uc3QgbktleSA9IG5vcm1Db2woYyk7XG4gICAgICBpZiAoKG5jLmluY2x1ZGVzKCdyMScpIHx8IG5jLmluY2x1ZGVzKCdyMicpKSAmJiBuS2V5LmluY2x1ZGVzKCdyMXIyJykpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgcmV0dXJuIG5LZXkuaW5jbHVkZXMobmMpO1xuICAgIH0pO1xuICAgIGlmIChtYXRjaGVkS2V5ICE9PSB1bmRlZmluZWQgJiYgcm93W21hdGNoZWRLZXldICE9PSB1bmRlZmluZWQgJiYgcm93W21hdGNoZWRLZXldICE9PSAnJykge1xuICAgICAgcmV0dXJuIHJvd1ttYXRjaGVkS2V5XTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHVuZGVmaW5lZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZpbmRDb2x1bW4oZGF0YTogUmVjb3JkPHN0cmluZywgdW5rbm93bj5bXSwgYWxpYXNlczogc3RyaW5nW10pOiBzdHJpbmcgfCBudWxsIHtcbiAgaWYgKCFkYXRhPy5sZW5ndGgpIHJldHVybiBudWxsO1xuICBjb25zdCBjb2x1bW5zID0gT2JqZWN0LmtleXMoZGF0YVswXSk7XG4gIGNvbnN0IG5vcm1NYXA6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcbiAgZm9yIChjb25zdCBjb2wgb2YgY29sdW1ucykge1xuICAgIG5vcm1NYXBbbm9ybUNvbChjb2wpXSA9IGNvbDtcbiAgfVxuICBmb3IgKGNvbnN0IGFsaWFzIG9mIGFsaWFzZXMpIHtcbiAgICBjb25zdCBuYyA9IG5vcm1Db2woYWxpYXMpO1xuICAgIGlmIChuYyBpbiBub3JtTWFwKSByZXR1cm4gbm9ybU1hcFtuY107XG4gIH1cblxuICAvLyBGYWxsYmFjazogc3Vic3RyaW5nIG1hdGNoXG4gIGZvciAoY29uc3QgYWxpYXMgb2YgYWxpYXNlcykge1xuICAgIGNvbnN0IG5jID0gbm9ybUNvbChhbGlhcyk7XG4gICAgY29uc3QgZm91bmQgPSBjb2x1bW5zLmZpbmQoKGMpID0+IG5vcm1Db2woYykuaW5jbHVkZXMobmMpKTtcbiAgICBpZiAoZm91bmQpIHJldHVybiBmb3VuZDtcbiAgfVxuXG4gIHJldHVybiBudWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZG93bnNhbXBsZTxUPihwb2ludHM6IFRbXSwgbWF4UG9pbnRzID0gODAwMCk6IFRbXSB7XG4gIGlmICghcG9pbnRzIHx8IHBvaW50cy5sZW5ndGggPD0gbWF4UG9pbnRzKSByZXR1cm4gcG9pbnRzO1xuICBjb25zdCBzdGVwID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihwb2ludHMubGVuZ3RoIC8gbWF4UG9pbnRzKSk7XG4gIGNvbnN0IHJlc3VsdDogVFtdID0gW107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aDsgaSArPSBzdGVwKSB7XG4gICAgcmVzdWx0LnB1c2gocG9pbnRzW2ldKTtcbiAgfVxuICByZXR1cm4gcmVzdWx0O1xufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxzcmNcXFxcZ3RmUGFyc2VyLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9wb29qYS9Eb2N1bWVudHMvbm9kcmVwb3J0L3NyYy9ndGZQYXJzZXIudHNcIjtpbXBvcnQgZnMgZnJvbSAnZnMtZXh0cmEnO1xuaW1wb3J0IHsgY3JlYXRlUmVhZFN0cmVhbSB9IGZyb20gJ2ZzJztcbmltcG9ydCB7IGNyZWF0ZUludGVyZmFjZSB9IGZyb20gJ3JlYWRsaW5lJztcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEd0ZlN0YXRzIHtcbiAgZ2VuZUNvdW50OiBudW1iZXI7XG4gIHRyYW5zY3JpcHRDb3VudDogbnVtYmVyO1xuICBvcmdhbmlzbTogc3RyaW5nO1xuICBzb3VyY2U6IHN0cmluZztcbiAgZmVhdHVyZXM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj47XG59XG5cbi8qKiBTa2lwIGxvYWRpbmcgbXVsdGlcdTIwMTFHQiByZWZlcmVuY2UgZmlsZXMgaW50byBhIHNpbmdsZSBzdHJpbmcgKE5vZGUgc3RyaW5nIGxpbWl0IH41MTJNQikuICovXG5jb25zdCBNQVhfRlVMTF9SRUFEX0JZVEVTID0gNjQgKiAxMDI0ICogMTAyNDtcblxuZnVuY3Rpb24gZXh0cmFjdEF0dHIoYXR0cnM6IHN0cmluZywga2V5OiBzdHJpbmcpOiBzdHJpbmcge1xuICAvLyBUcnkgR0ZGMyBmb3JtYXQgZmlyc3Q6IGtleT12YWx1ZTsgb3Iga2V5PXZhbHVlXG4gIGNvbnN0IGdmZjNQYXR0ZXJuID0gbmV3IFJlZ0V4cChgJHtrZXl9PShbXjtdKylgKTtcbiAgY29uc3QgZ2ZmM01hdGNoID0gYXR0cnMubWF0Y2goZ2ZmM1BhdHRlcm4pO1xuICBpZiAoZ2ZmM01hdGNoKSByZXR1cm4gZ2ZmM01hdGNoWzFdLnJlcGxhY2UoL1wiL2csICcnKTtcblxuICAvLyBGYWxsYmFjayB0byBHVEYgZm9ybWF0OiBrZXkgXCJ2YWx1ZVwiO1xuICBjb25zdCBpZHggPSBhdHRycy5pbmRleE9mKGtleSk7XG4gIGlmIChpZHggPT09IC0xKSByZXR1cm4gJyc7XG4gIGNvbnN0IGZpcnN0UXVvdGUgPSBhdHRycy5pbmRleE9mKCdcIicsIGlkeCArIGtleS5sZW5ndGgpO1xuICBpZiAoZmlyc3RRdW90ZSA9PT0gLTEpIHJldHVybiAnJztcbiAgY29uc3Qgc2Vjb25kUXVvdGUgPSBhdHRycy5pbmRleE9mKCdcIicsIGZpcnN0UXVvdGUgKyAxKTtcbiAgaWYgKHNlY29uZFF1b3RlID09PSAtMSkgcmV0dXJuICcnO1xuICByZXR1cm4gYXR0cnMuc3Vic3RyaW5nKGZpcnN0UXVvdGUgKyAxLCBzZWNvbmRRdW90ZSk7XG59XG5cbi8qKiBTdHJlYW0tY291bnQgZ2VuZXMvdHJhbnNjcmlwdHMgZnJvbSBHVEYvR0ZGIChzYWZlIGZvciBsYXJnZSBhbm5vdGF0aW9uIGZpbGVzKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwYXJzZUd0ZlN0YXRzKGd0ZlBhdGg6IHN0cmluZyk6IFByb21pc2U8R3RmU3RhdHM+IHtcbiAgY29uc3Qgc3RhdCA9IGF3YWl0IGZzLnN0YXQoZ3RmUGF0aCk7XG4gIGlmIChzdGF0LnNpemUgPiA1ICogMTAyNCAqIDEwMjQgKiAxMDI0KSB7IC8vIEluY3JlYXNlZCBsaW1pdCB0byA1R0JcbiAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICBgQW5ub3RhdGlvbiBmaWxlIHRvbyBsYXJnZSB0byBzY2FuICgkeyhzdGF0LnNpemUgLyAxZTkpLnRvRml4ZWQoMSl9IEdCKS4gU2V0IHRvdGFsX2dlbmVzIGluIG1ldGFkYXRhLmpzb24uYFxuICAgICk7XG4gIH1cblxuICBjb25zdCBnZW5lcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCB0cmFuc2NyaXB0cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBsZXQgb3JnYW5pc20gPSAnJztcbiAgY29uc3QgZmVhdHVyZXM6IFJlY29yZDxzdHJpbmcsIG51bWJlcj4gPSB7fTtcblxuICBjb25zdCBybCA9IGNyZWF0ZUludGVyZmFjZSh7XG4gICAgaW5wdXQ6IGNyZWF0ZVJlYWRTdHJlYW0oZ3RmUGF0aCwgeyBlbmNvZGluZzogJ3V0ZjgnIH0pLFxuICAgIGNybGZEZWxheTogSW5maW5pdHlcbiAgfSk7XG5cbiAgbGV0IGxpbmVDb3VudCA9IDA7XG4gIGNvbnN0IHN0YXJ0ID0gRGF0ZS5ub3coKTtcblxuICBmb3IgYXdhaXQgKGNvbnN0IGxpbmUgb2YgcmwpIHtcbiAgICBsaW5lQ291bnQrKztcbiAgICBpZiAobGluZUNvdW50ICUgMTAwMDAwID09PSAwKSB7XG4gICAgICBjb25zdCBlbGFwc2VkID0gKERhdGUubm93KCkgLSBzdGFydCkgLyAxMDAwO1xuICAgICAgcHJvY2Vzcy5zdGRvdXQud3JpdGUoYFxcciAgUGFyc2luZyBhbm5vdGF0aW9uOiAke2xpbmVDb3VudC50b0xvY2FsZVN0cmluZygpfSBsaW5lcy4uLiAoJHtlbGFwc2VkLnRvRml4ZWQoMSl9cylgKTtcbiAgICB9XG5cbiAgICBpZiAoIWxpbmUgfHwgbGluZS5zdGFydHNXaXRoKCcjJykpIHtcbiAgICAgIGlmIChsaW5lPy5zdGFydHNXaXRoKCcjJykpIHtcbiAgICAgICAgY29uc3Qgb3JnTWF0Y2ggPSBsaW5lLm1hdGNoKC9vcmdhbmlzbVs6XFxzXSsoW15cXHM7XSspL2kpO1xuICAgICAgICBpZiAob3JnTWF0Y2gpIG9yZ2FuaXNtID0gb3JnTWF0Y2hbMV07XG4gICAgICB9XG4gICAgICBjb250aW51ZTtcbiAgICB9XG4gICAgY29uc3QgcGFydHMgPSBsaW5lLnNwbGl0KCdcXHQnKTtcbiAgICBpZiAocGFydHMubGVuZ3RoIDwgOSkgY29udGludWU7XG4gICAgY29uc3QgcmF3RmVhdHVyZSA9IHBhcnRzWzJdPy50cmltKCk7XG4gICAgY29uc3QgZmVhdHVyZSA9IHJhd0ZlYXR1cmU/LnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgYXR0cnMgPSBwYXJ0c1s4XSB8fCAnJztcblxuICAgIGlmIChyYXdGZWF0dXJlKSB7XG4gICAgICBmZWF0dXJlc1tyYXdGZWF0dXJlXSA9IChmZWF0dXJlc1tyYXdGZWF0dXJlXSB8fCAwKSArIDE7XG4gICAgfVxuICAgIFxuICAgIC8vIFN1cHBvcnQgY29tbW9uIEdGRjMvR1RGIGF0dHJpYnV0ZSBrZXlzXG4gICAgY29uc3QgZ2VuZUlkID0gZXh0cmFjdEF0dHIoYXR0cnMsICdnZW5lX2lkJykgfHwgZXh0cmFjdEF0dHIoYXR0cnMsICdJRCcpIHx8IGV4dHJhY3RBdHRyKGF0dHJzLCAnZ2VuZScpO1xuICAgIGNvbnN0IHR4SWQgPSBleHRyYWN0QXR0cihhdHRycywgJ3RyYW5zY3JpcHRfaWQnKSB8fCBleHRyYWN0QXR0cihhdHRycywgJ0lEJykgfHwgZXh0cmFjdEF0dHIoYXR0cnMsICd0cmFuc2NyaXB0Jyk7XG4gICAgaWYgKGdlbmVJZCkgZ2VuZXMuYWRkKGdlbmVJZCk7XG4gICAgaWYgKHR4SWQpIHRyYW5zY3JpcHRzLmFkZCh0eElkKTtcbiAgfVxuXG4gIHByb2Nlc3Muc3Rkb3V0LndyaXRlKCdcXG4nKTtcblxuICByZXR1cm4ge1xuICAgIGdlbmVDb3VudDogZ2VuZXMuc2l6ZSB8fCB0cmFuc2NyaXB0cy5zaXplLFxuICAgIHRyYW5zY3JpcHRDb3VudDogdHJhbnNjcmlwdHMuc2l6ZSxcbiAgICBvcmdhbmlzbSxcbiAgICBzb3VyY2U6IGd0ZlBhdGgsXG4gICAgZmVhdHVyZXNcbiAgfTtcbn1cblxuLyoqIENvdW50IEZBU1RBL0ZOQSBzZXF1ZW5jZXMgYW5kIGNhbGN1bGF0ZSBnZW5vbWUgc3RhdHMgd2l0aG91dCBsb2FkaW5nIHRoZSB3aG9sZSBmaWxlLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldEZhc3RhR2Vub21lU3RhdHMoZmFzdGFQYXRoOiBzdHJpbmcpOiBQcm9taXNlPHsgdG90YWw6IG51bWJlcjsgbGVuZ3RoOiBudW1iZXI7IG1heDogbnVtYmVyOyBtZWFuOiBudW1iZXIgfT4ge1xuICBsZXQgdG90YWwgPSAwO1xuICBsZXQgdG90YWxMZW5ndGggPSAwO1xuICBsZXQgbWF4TGVuZ3RoID0gMDtcbiAgbGV0IGN1cnJlbnRMZW5ndGggPSAwO1xuXG4gIGNvbnN0IHJsID0gY3JlYXRlSW50ZXJmYWNlKHtcbiAgICBpbnB1dDogY3JlYXRlUmVhZFN0cmVhbShmYXN0YVBhdGgsIHsgZW5jb2Rpbmc6ICd1dGY4JyB9KSxcbiAgICBjcmxmRGVsYXk6IEluZmluaXR5XG4gIH0pO1xuXG4gIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiBybCkge1xuICAgIGlmIChsaW5lLnN0YXJ0c1dpdGgoJz4nKSkge1xuICAgICAgaWYgKGN1cnJlbnRMZW5ndGggPiAwKSB7XG4gICAgICAgIHRvdGFsTGVuZ3RoICs9IGN1cnJlbnRMZW5ndGg7XG4gICAgICAgIGlmIChjdXJyZW50TGVuZ3RoID4gbWF4TGVuZ3RoKSBtYXhMZW5ndGggPSBjdXJyZW50TGVuZ3RoO1xuICAgICAgICB0b3RhbCsrO1xuICAgICAgfVxuICAgICAgY3VycmVudExlbmd0aCA9IDA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGN1cnJlbnRMZW5ndGggKz0gbGluZS50cmltKCkubGVuZ3RoO1xuICAgIH1cbiAgfVxuICBpZiAoY3VycmVudExlbmd0aCA+IDApIHtcbiAgICB0b3RhbExlbmd0aCArPSBjdXJyZW50TGVuZ3RoO1xuICAgIGlmIChjdXJyZW50TGVuZ3RoID4gbWF4TGVuZ3RoKSBtYXhMZW5ndGggPSBjdXJyZW50TGVuZ3RoO1xuICAgIHRvdGFsKys7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHRvdGFsLFxuICAgIGxlbmd0aDogdG90YWxMZW5ndGgsXG4gICAgbWF4OiBtYXhMZW5ndGgsXG4gICAgbWVhbjogdG90YWwgPiAwID8gTWF0aC5yb3VuZCh0b3RhbExlbmd0aCAvIHRvdGFsKSA6IDBcbiAgfTtcbn1cblxuLyoqIENvdW50IEZBU1RBL0ZOQSBzZXF1ZW5jZXMgYnkgaGVhZGVyIGxpbmVzIHdpdGhvdXQgbG9hZGluZyB0aGUgd2hvbGUgZmlsZS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjb3VudEZhc3RhU2VxdWVuY2VzKGZhc3RhUGF0aDogc3RyaW5nKTogUHJvbWlzZTxudW1iZXI+IHtcbiAgbGV0IGNvdW50ID0gMDtcbiAgY29uc3QgcmwgPSBjcmVhdGVJbnRlcmZhY2Uoe1xuICAgIGlucHV0OiBjcmVhdGVSZWFkU3RyZWFtKGZhc3RhUGF0aCwgeyBlbmNvZGluZzogJ3V0ZjgnIH0pLFxuICAgIGNybGZEZWxheTogSW5maW5pdHlcbiAgfSk7XG4gIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiBybCkge1xuICAgIGlmIChsaW5lLnN0YXJ0c1dpdGgoJz4nKSkgY291bnQrKztcbiAgfVxuICByZXR1cm4gY291bnQ7XG59XG5cbi8qKiBQaWNrIHRoZSBiZXN0IGFubm90YXRpb24gZmlsZSBpbiB0aGUgcmVmZXJlbmNlIGZvbGRlciAocHJlZmVyIC5ndGYsIGF2b2lkIGh1Z2UgYmFja3VwcykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZFJlZmVyZW5jZUd0ZihyZWZEaXI6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBpZiAoIShhd2FpdCBmcy5wYXRoRXhpc3RzKHJlZkRpcikpKSByZXR1cm4gbnVsbDtcblxuICBjb25zdCBlbnRyaWVzID0gYXdhaXQgZnMucmVhZGRpcihyZWZEaXIpO1xuICBjb25zdCBjYW5kaWRhdGVzOiBBcnJheTx7IHBhdGg6IHN0cmluZzsgc2l6ZTogbnVtYmVyOyBzY29yZTogbnVtYmVyIH0+ID0gW107XG5cbiAgZm9yIChjb25zdCBuYW1lIG9mIGVudHJpZXMpIHtcbiAgICBpZiAoIS9cXC4oZ3RmfGdmZjM/fGdmZikkL2kudGVzdChuYW1lKSkgY29udGludWU7XG4gICAgY29uc3QgZnVsbFBhdGggPSBwYXRoLmpvaW4ocmVmRGlyLCBuYW1lKTtcbiAgICBjb25zdCBzdGF0ID0gYXdhaXQgZnMuc3RhdChmdWxsUGF0aCk7XG4gICAgaWYgKCFzdGF0LmlzRmlsZSgpKSBjb250aW51ZTtcblxuICAgIGxldCBzY29yZSA9IDA7XG4gICAgaWYgKC9cXC5ndGYkL2kudGVzdChuYW1lKSkgc2NvcmUgKz0gMTA7XG4gICAgaWYgKC9nZmYzL2kudGVzdChuYW1lKSkgc2NvcmUgKz0gNTtcbiAgICBpZiAoL21lcmdlZHxiYWNrdXB8cmF3fHdob2xlfGdlbm9tZS9pLnRlc3QobmFtZSkpIHNjb3JlIC09IDU7XG4gICAgY2FuZGlkYXRlcy5wdXNoKHsgcGF0aDogZnVsbFBhdGgsIHNpemU6IHN0YXQuc2l6ZSwgc2NvcmUgfSk7XG4gIH1cblxuICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuXG4gIGNhbmRpZGF0ZXMuc29ydCgoYSwgYikgPT4gYi5zY29yZSAtIGEuc2NvcmUgfHwgYS5zaXplIC0gYi5zaXplKTtcbiAgY29uc3QgY2hvc2VuID0gY2FuZGlkYXRlc1swXTtcbiAgaWYgKGNob3Nlbi5zaXplID4gTUFYX0ZVTExfUkVBRF9CWVRFUykge1xuICAgIGNvbnNvbGUud2FybihcbiAgICAgIGBVc2luZyBsYXJnZSBhbm5vdGF0aW9uIGZpbGUgKCR7KGNob3Nlbi5zaXplIC8gMWU2KS50b0ZpeGVkKDApfSBNQik7IHN0cmVhbWluZyBwYXJzZXIgd2lsbCBiZSB1c2VkLmBcbiAgICApO1xuICB9XG4gIHJldHVybiBjaG9zZW4ucGF0aDtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZpbmRSZWZlcmVuY2VGYXN0YShyZWZEaXI6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBpZiAoIShhd2FpdCBmcy5wYXRoRXhpc3RzKHJlZkRpcikpKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgZW50cmllcyA9IGF3YWl0IGZzLnJlYWRkaXIocmVmRGlyKTtcbiAgY29uc3QgZmFzdGFGaWxlczogQXJyYXk8eyBwYXRoOiBzdHJpbmc7IHNpemU6IG51bWJlciB9PiA9IFtdO1xuXG4gIGZvciAoY29uc3QgbmFtZSBvZiBlbnRyaWVzKSB7XG4gICAgaWYgKCEvXFwuKGZhc3RhfGZhfGZuYSkkL2kudGVzdChuYW1lKSkgY29udGludWU7XG4gICAgY29uc3QgZnVsbFBhdGggPSBwYXRoLmpvaW4ocmVmRGlyLCBuYW1lKTtcbiAgICBjb25zdCBzdGF0ID0gYXdhaXQgZnMuc3RhdChmdWxsUGF0aCk7XG4gICAgaWYgKHN0YXQuaXNGaWxlKCkpIGZhc3RhRmlsZXMucHVzaCh7IHBhdGg6IGZ1bGxQYXRoLCBzaXplOiBzdGF0LnNpemUgfSk7XG4gIH1cblxuICBpZiAoZmFzdGFGaWxlcy5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuICAvLyBTb3J0IGJ5IHNpemUgZGVzY2VuZGluZzogdGhlIGFjdHVhbCBnZW5vbWUgaXMgdXN1YWxseSB0aGUgbGFyZ2VzdCBGQVNUQSBpbiB0aGUgZm9sZGVyLlxuICBmYXN0YUZpbGVzLnNvcnQoKGEsIGIpID0+IGIuc2l6ZSAtIGEuc2l6ZSk7XG4gIHJldHVybiBmYXN0YUZpbGVzWzBdLnBhdGg7XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1xcXFxmYXN0YVN0YXRzLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9wb29qYS9Eb2N1bWVudHMvbm9kcmVwb3J0L3NyYy9mYXN0YVN0YXRzLnRzXCI7aW1wb3J0IHsgY3JlYXRlUmVhZFN0cmVhbSB9IGZyb20gJ2ZzJztcbmltcG9ydCB7IGNyZWF0ZUludGVyZmFjZSB9IGZyb20gJ3JlYWRsaW5lJztcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEZhc3RhQXNzZW1ibHlTdGF0cyB7XG4gIHNhbXBsZTogc3RyaW5nO1xuICBudW1fdHJhbnNjcmlwdHM6IG51bWJlcjtcbiAgdG90YWxfYnA6IG51bWJlcjtcbiAgbWVhbl9zaXplOiBudW1iZXI7XG4gIG1heF9zaXplOiBudW1iZXI7XG59XG5cbi8qKiBTdHJlYW0tY29tcHV0ZSB0cmFuc2NyaXB0IGNvdW50IGFuZCBsZW5ndGggc3RhdHMgZnJvbSBhIEZBU1RBIGZpbGUuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGFyc2VGYXN0YUFzc2VtYmx5U3RhdHMoZmFzdGFQYXRoOiBzdHJpbmcpOiBQcm9taXNlPEZhc3RhQXNzZW1ibHlTdGF0cz4ge1xuICBjb25zdCBzYW1wbGUgPVxuICAgIHBhdGguYmFzZW5hbWUoZmFzdGFQYXRoLCBwYXRoLmV4dG5hbWUoZmFzdGFQYXRoKSlcbiAgICAgIC5yZXBsYWNlKC9BbGlnbmVkX3RyYW5zY3JpcHQkL2ksICcnKVxuICAgICAgLnJlcGxhY2UoL190cmFuc2NyaXB0JC9pLCAnJylcbiAgICAgIC5yZXBsYWNlKC9cXC5mYXN0YSQvaSwgJycpIHx8IHBhdGguYmFzZW5hbWUoZmFzdGFQYXRoKTtcblxuICBsZXQgbnVtX3RyYW5zY3JpcHRzID0gMDtcbiAgbGV0IHRvdGFsX2JwID0gMDtcbiAgbGV0IG1heF9zaXplID0gMDtcbiAgbGV0IGN1cnJlbnRMZW4gPSAwO1xuXG4gIGNvbnN0IHJsID0gY3JlYXRlSW50ZXJmYWNlKHtcbiAgICBpbnB1dDogY3JlYXRlUmVhZFN0cmVhbShmYXN0YVBhdGgsIHsgZW5jb2Rpbmc6ICd1dGY4JyB9KSxcbiAgICBjcmxmRGVsYXk6IEluZmluaXR5XG4gIH0pO1xuXG4gIGZvciBhd2FpdCAoY29uc3QgbGluZSBvZiBybCkge1xuICAgIGlmIChsaW5lLnN0YXJ0c1dpdGgoJz4nKSkge1xuICAgICAgaWYgKGN1cnJlbnRMZW4gPiAwKSB7XG4gICAgICAgIG51bV90cmFuc2NyaXB0cysrO1xuICAgICAgICB0b3RhbF9icCArPSBjdXJyZW50TGVuO1xuICAgICAgICBpZiAoY3VycmVudExlbiA+IG1heF9zaXplKSB7XG4gICAgICAgICAgbWF4X3NpemUgPSBjdXJyZW50TGVuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjdXJyZW50TGVuID0gMDtcbiAgICB9IGVsc2Uge1xuICAgICAgY3VycmVudExlbiArPSBsaW5lLnRyaW0oKS5sZW5ndGg7XG4gICAgfVxuICB9XG4gIGlmIChjdXJyZW50TGVuID4gMCkge1xuICAgIG51bV90cmFuc2NyaXB0cysrO1xuICAgIHRvdGFsX2JwICs9IGN1cnJlbnRMZW47XG4gICAgaWYgKGN1cnJlbnRMZW4gPiBtYXhfc2l6ZSkge1xuICAgICAgbWF4X3NpemUgPSBjdXJyZW50TGVuO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB7XG4gICAgc2FtcGxlLFxuICAgIG51bV90cmFuc2NyaXB0cyxcbiAgICB0b3RhbF9icCxcbiAgICBtZWFuX3NpemU6IG51bV90cmFuc2NyaXB0cyA+IDAgPyBNYXRoLnJvdW5kKHRvdGFsX2JwIC8gbnVtX3RyYW5zY3JpcHRzKSA6IDAsXG4gICAgbWF4X3NpemVcbiAgfTtcbn1cbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxccG9vamFcXFxcRG9jdW1lbnRzXFxcXG5vZHJlcG9ydFxcXFxzcmNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXFxcXHN0YXRzRGlzY292ZXJ5LnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9wb29qYS9Eb2N1bWVudHMvbm9kcmVwb3J0L3NyYy9zdGF0c0Rpc2NvdmVyeS50c1wiO2ltcG9ydCBmcyBmcm9tICdmcy1leHRyYSc7XG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJztcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVQYXRoQ2FzZUluc2Vuc2l0aXZlKGJhc2VEaXI6IHN0cmluZywgcmVsUGF0aDogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IHBhcnRzID0gcmVsUGF0aC5zcGxpdCgvWy9cXFxcXS8pO1xuICBsZXQgY3VycmVudCA9IGJhc2VEaXI7XG4gIGZvciAoY29uc3QgcGFydCBvZiBwYXJ0cykge1xuICAgIGlmICghcGFydCkgY29udGludWU7XG4gICAgdHJ5IHtcbiAgICAgIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoY3VycmVudCkpKSByZXR1cm4gbnVsbDtcbiAgICAgIGNvbnN0IGVudHJpZXMgPSBhd2FpdCBmcy5yZWFkZGlyKGN1cnJlbnQpO1xuICAgICAgY29uc3QgcGFydExvd2VyID0gcGFydC50b0xvd2VyQ2FzZSgpO1xuICAgICAgY29uc3QgbWF0Y2ggPSBlbnRyaWVzLmZpbmQoZSA9PiBlLnRvTG93ZXJDYXNlKCkgPT09IHBhcnRMb3dlcik7XG4gICAgICBpZiAoIW1hdGNoKSByZXR1cm4gbnVsbDtcbiAgICAgIGN1cnJlbnQgPSBwYXRoLmpvaW4oY3VycmVudCwgbWF0Y2gpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG4gIHJldHVybiBjdXJyZW50O1xufVxuXG4vKiogTG9jYXRlIGEgc3RhdHMgc3ByZWFkc2hlZXQgdW5kZXIgY29tbW9uIGRlbGl2ZXJhYmxlIGxheW91dHMuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZmluZFN0YXRzV29ya2Jvb2soXG4gIGlucHV0RGlyOiBzdHJpbmcsXG4gIG1hdGNoZXJzOiBSZWdFeHBbXSxcbiAgc2VhcmNoRGlyczogc3RyaW5nW11cbik6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICBmb3IgKGNvbnN0IHJlbCBvZiBzZWFyY2hEaXJzKSB7XG4gICAgbGV0IGRpciA9IHJlbDtcbiAgICBpZiAoIXBhdGguaXNBYnNvbHV0ZShyZWwpKSB7XG4gICAgICBjb25zdCByZXNvbHZlZCA9IGF3YWl0IHJlc29sdmVQYXRoQ2FzZUluc2Vuc2l0aXZlKGlucHV0RGlyLCByZWwpO1xuICAgICAgaWYgKCFyZXNvbHZlZCkgY29udGludWU7XG4gICAgICBkaXIgPSByZXNvbHZlZDtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKCEoYXdhaXQgZnMucGF0aEV4aXN0cyhkaXIpKSkgY29udGludWU7XG4gICAgfVxuXG4gICAgbGV0IGVudHJpZXM6IHN0cmluZ1tdID0gW107XG4gICAgdHJ5IHtcbiAgICAgIGlmICgoYXdhaXQgZnMuc3RhdChkaXIpKS5pc0ZpbGUoKSAmJiAvXFwuKHhsc3h8eGxzfGNzdikkL2kudGVzdChkaXIpKSB7XG4gICAgICAgIHJldHVybiBkaXI7XG4gICAgICB9XG4gICAgICBlbnRyaWVzID0gYXdhaXQgZnMucmVhZGRpcihkaXIpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBuYW1lIG9mIGVudHJpZXMpIHtcbiAgICAgIGlmICghL1xcLih4bHN4fHhsc3xjc3YpJC9pLnRlc3QobmFtZSkpIGNvbnRpbnVlO1xuICAgICAgaWYgKG1hdGNoZXJzLnNvbWUoKHJlKSA9PiByZS50ZXN0KG5hbWUpKSkge1xuICAgICAgICByZXR1cm4gcGF0aC5qb2luKGRpciwgbmFtZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBudWxsO1xufVxuXG5leHBvcnQgY29uc3QgUkFXX1NUQVRTX0RJUlMgPSBbJzAxX1Jhd19EYXRhJywgJy4nXTtcbmV4cG9ydCBjb25zdCBSQVdfU1RBVFNfUEFUVEVSTlMgPSBbL3Jhdy4qc3RhdC9pLCAvc3RhdC4qcmF3L2ksIC9ecmF3X3N0YXRzL2ldO1xuXG5leHBvcnQgY29uc3QgTUFQUElOR19TVEFUU19ESVJTID0gWycwM19NYXBwaW5nJywgJzAxX1Jhd19EYXRhJywgJy4nXTtcbmV4cG9ydCBjb25zdCBNQVBQSU5HX1NUQVRTX1BBVFRFUk5TID0gWy9ebWFwcGluZy9pLCAvbWFwLipzdGF0L2ksIC9zdGFyLipzdGF0L2ldO1xuXG5leHBvcnQgY29uc3QgQVNTRU1CTFlfU1RBVFNfRElSUyA9IFtcbiAgJzA0X3RyYW5zY3JpcHRfYXNzZW1ibHlfZ3RmJyxcbiAgJzAzX3RyYW5zY3JpcHRfYXNzZW1ibHlfZ3RmJyxcbiAgJzA0X3RyYW5zY3JpcHRfc2VxdWVuY2VzX2Zhc3RhJyxcbiAgJzAzX01hcHBpbmcnXG5dO1xuZXhwb3J0IGNvbnN0IEFTU0VNQkxZX1NUQVRTX1BBVFRFUk5TID0gWy9hc3NlbWJseS9pLCAvc3RyaW5ndGllL2ksIC90cmFuc2NyaXB0LipzdGF0L2ldO1xuXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1xcXFxlbWJlZEFzc2V0cy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvcG9vamEvRG9jdW1lbnRzL25vZHJlcG9ydC9zcmMvZW1iZWRBc3NldHMudHNcIjtpbXBvcnQgZnMgZnJvbSAnZnMtZXh0cmEnO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5pbXBvcnQgcGFrbyBmcm9tICdwYWtvJztcblxuY29uc3QgSU1BR0VfRVhUID0gbmV3IFNldChbJy5wbmcnLCAnLmpwZycsICcuanBlZycsICcuZ2lmJywgJy53ZWJwJywgJy5zdmcnLCAnLmJtcCddKTtcbmNvbnN0IE1BWF9FTUJFRF9CWVRFUyA9IDggKiAxMDI0ICogMTAyNDtcblxuY29uc3QgUEFUSF9LRVlTID0gbmV3IFNldChbXG4gICdsb2dvX3BhdGgnLFxuICAndW5pcGF0aF9sb2dvX3BhdGgnLFxuICAncGF0aHdheV9pbWFnZV9zcmMnLFxuICAnZ2ZmY29tcGFyZV9jb2Rlc19zcmMnLFxuICAnd29ya2Zsb3dfZmlndXJlX3NyYycsXG4gICdzdHJpbmd0aWVfbWVyZ2VfZmlndXJlX3NyYycsXG4gICdpc29mb3Jtc19maWd1cmVfc3JjJyxcbiAgJ3BhdGh3YXlfZXhfZmlndXJlX3NyYycsXG4gICdoZWF0bWFwX3BuZ19zcmMnLFxuICAnbWFfdm9sY2Fub19wZGZfc3JjJyxcbiAgJ2tlZ2dfcGF0aHdheV9pbWFnZV9zcmMnLFxuICAnZW5yaWNobWVudF9pbWFnZV9zcmMnLFxuICAnZ29fcmVzdWx0c194bHN4JyxcbiAgJ2tlZ2dfcmVzdWx0c194bHN4JyxcbiAgJ2RnZV94bHN4X3NyYycsXG4gICdiYXJwbG90X2ltYWdlX3NyYycsXG4gICdkb3RwbG90X2ltYWdlX3NyYycsXG4gICdnZWxfaW1hZ2Vfc3JjJyxcbiAgJ2dlbF9pbWFnZV9zcmMyJyxcbiAgJ3NyYycsXG4gICdtZXRhZ2Vub21lX3BoeWx1bV9jaGFydF9zcmMnLFxuICAnbWV0YWdlbm9tZV9oZWF0bWFwX3NyYycsXG4gICdtZXRhZ2Vub21lX2FscGhhX3Bsb3Rfc3JjJyxcbiAgJ21ldGFnZW5vbWVfcmFyZWZhY3Rpb25fc3JjJyxcbiAgJ21ldGFnZW5vbWVfcGNvYV9zcmMnLFxuICAnbWV0YWdlbm9tZV9rcm9uYV9zcmMnLFxuICAnbWV0YWdlbm9tZV9jdXRhZGFwdF9mb3J3YXJkX3NyYycsXG4gICdtZXRhZ2Vub21lX2N1dGFkYXB0X3JldmVyc2Vfc3JjJyxcbiAgJ21ldGFnZW5vbWVfam9pbmVkX2ZvcndhcmRfc3JjJyxcbiAgJ21ldGFnZW5vbWVfZGVub2lzZWRfZmVhdHVyZV9zcmMnLFxuICAnbWV0YWdlbm9tZV9kZW5vaXNlZF9zYW1wbGVfc3JjJyxcbiAgJ21ldGFnZW5vbWVfZmlsdGVyZWRfZmVhdHVyZV9zcmMnLFxuICAnbWV0YWdlbm9tZV9maWx0ZXJlZF9zYW1wbGVfc3JjJ1xuXSk7XG5cbmZ1bmN0aW9uIGlzTG9jYWxGaWxlUGF0aCh2OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgaWYgKCF2IHx8IHYuc3RhcnRzV2l0aCgnZGF0YTonKSB8fCB2LnN0YXJ0c1dpdGgoJ2h0dHA6Ly8nKSB8fCB2LnN0YXJ0c1dpdGgoJ2h0dHBzOi8vJykpIHtcbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGZpbGVUb0RhdGFVcmkoZmlsZVBhdGg6IHN0cmluZyk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xuICB0cnkge1xuICAgIGlmICghKGF3YWl0IGZzLnBhdGhFeGlzdHMoZmlsZVBhdGgpKSkgcmV0dXJuIG51bGw7XG4gICAgY29uc3Qgc3RhdCA9IGF3YWl0IGZzLnN0YXQoZmlsZVBhdGgpO1xuICAgIGlmICghc3RhdC5pc0ZpbGUoKSkgcmV0dXJuIG51bGw7XG5cbiAgICBjb25zdCBleHQgPSBwYXRoLmV4dG5hbWUoZmlsZVBhdGgpLnRvTG93ZXJDYXNlKCk7XG4gICAgaWYgKCFJTUFHRV9FWFQuaGFzKGV4dCkpIHJldHVybiBudWxsO1xuXG4gICAgaWYgKHN0YXQuc2l6ZSA+IE1BWF9FTUJFRF9CWVRFUykge1xuICAgICAgY29uc29sZS53YXJuKGBTa2lwcGluZyBlbWJlZCAoaW1hZ2UgdG9vIGxhcmdlKTogJHtwYXRoLmJhc2VuYW1lKGZpbGVQYXRoKX1gKTtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGZzLnJlYWRGaWxlKGZpbGVQYXRoKTtcbiAgICBpZiAoZXh0ID09PSAnLnN2ZycpIHtcbiAgICAgIGNvbnN0IGVuY29kZWQgPSBlbmNvZGVVUklDb21wb25lbnQoYnVmLnRvU3RyaW5nKCd1dGYtOCcpKTtcbiAgICAgIHJldHVybiBgZGF0YTppbWFnZS9zdmcreG1sO2NoYXJzZXQ9dXRmLTgsJHtlbmNvZGVkfWA7XG4gICAgfVxuICAgIGNvbnN0IG1pbWUgPVxuICAgICAgZXh0ID09PSAnLnBuZycgPyAnaW1hZ2UvcG5nJyA6XG4gICAgICBleHQgPT09ICcuZ2lmJyA/ICdpbWFnZS9naWYnIDpcbiAgICAgIGV4dCA9PT0gJy53ZWJwJyA/ICdpbWFnZS93ZWJwJyA6XG4gICAgICAnaW1hZ2UvanBlZyc7XG4gICAgcmV0dXJuIGBkYXRhOiR7bWltZX07YmFzZTY0LCR7YnVmLnRvU3RyaW5nKCdiYXNlNjQnKX1gO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG4vKiogQ29udmVydCBsb2NhbCBpbWFnZSBwYXRocyBpbiByZXBvcnQgZGF0YSB0byBkYXRhIFVSSXMgZm9yIHJlbGlhYmxlIFBERiByZW5kZXJpbmcuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZW1iZWRBc3NldHNJbkRhdGE8VD4oZGF0YTogVCwgYmFzZURpcj86IHN0cmluZyk6IFByb21pc2U8VD4ge1xuICByZXR1cm4gKGF3YWl0IGVtYmVkVmFsdWUoZGF0YSwgYmFzZURpciwgbmV3IFdlYWtTZXQoKSkpIGFzIFQ7XG59XG5cbi8qKiBDcmVhdGUgdGhlIGd6aXBwZWRcdTIwMTFiYXNlNjQgYmxvYiB0aGF0IE11bHRpUUMgZXhwZWN0cyBpbiBgbXFjX2NvbXByZXNzZWRfcGxvdGRhdGFgLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNvbXByZXNzUGxvdERhdGEocHJvamVjdERhdGE6IGFueSk6IFByb21pc2U8c3RyaW5nPiB7XG4gIC8vIENvbGxlY3Qgb25seSBQbG90bHlcdTIwMTFyZWFkeSBmaWd1cmVzIGZyb20gcHJvamVjdERhdGFcbiAgY29uc3QgcGxvdE9iaiA9IHtcbiAgICAvLyBFeGFtcGxlIHN0cnVjdHVyZSBcdTIwMTMgYWRhcHQgdG8gYWN0dWFsIGtleXMgeW91IHN0b3JlXG4gICAgdGF4b25vbXlfYmFyOiBwcm9qZWN0RGF0YS50YXhvbm9teV9iYXJwbG90LFxuICAgIGFscGhhX2JveDogcHJvamVjdERhdGEuYWxwaGFfYm94cGxvdCxcbiAgICBiZXRhX3Bjb2E6IHByb2plY3REYXRhLmJldGFfcGNvYSxcbiAgICBrcm9uYV91cmw6IHByb2plY3REYXRhLmtyb25hX2lmcmFtZV9zcmNcbiAgfTtcbiAgY29uc3QganNvbiA9IEpTT04uc3RyaW5naWZ5KHBsb3RPYmopO1xuICBjb25zdCBjb21wcmVzc2VkID0gcGFrby5kZWZsYXRlKGpzb24pOyAvLyByZXR1cm5zIFVpbnQ4QXJyYXlcbiAgLy8gQ29udmVydCBVaW50OEFycmF5IHRvIGJhc2U2NFxuICByZXR1cm4gQnVmZmVyLmZyb20oY29tcHJlc3NlZCkudG9TdHJpbmcoJ2Jhc2U2NCcpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBlbWJlZFZhbHVlKHZhbHVlOiB1bmtub3duLCBiYXNlRGlyOiBzdHJpbmcgfCB1bmRlZmluZWQsIHNlZW46IFdlYWtTZXQ8b2JqZWN0Pik6IFByb21pc2U8dW5rbm93bj4ge1xuICBpZiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCkgcmV0dXJuIHZhbHVlO1xuXG4gIGlmIChBcnJheS5pc0FycmF5KHZhbHVlKSkge1xuICAgIHJldHVybiBQcm9taXNlLmFsbCh2YWx1ZS5tYXAoKGl0ZW0pID0+IGVtYmVkVmFsdWUoaXRlbSwgYmFzZURpciwgc2VlbikpKTtcbiAgfVxuXG4gIGlmICh0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnKSB7XG4gICAgaWYgKHNlZW4uaGFzKHZhbHVlIGFzIG9iamVjdCkpIHJldHVybiB2YWx1ZTtcbiAgICBzZWVuLmFkZCh2YWx1ZSBhcyBvYmplY3QpO1xuXG4gICAgY29uc3Qgb3V0OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9IHt9O1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKHZhbHVlIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHR5cGVvZiB2ID09PSAnc3RyaW5nJyAmJiBQQVRIX0tFWVMuaGFzKGspICYmIGlzTG9jYWxGaWxlUGF0aCh2KSkge1xuICAgICAgICBjb25zdCByZXNvbHZlZFBhdGggPSBiYXNlRGlyICYmICFwYXRoLmlzQWJzb2x1dGUodikgPyBwYXRoLnJlc29sdmUoYmFzZURpciwgdikgOiB2O1xuICAgICAgICBjb25zdCBlbWJlZGRlZCA9IGF3YWl0IGZpbGVUb0RhdGFVcmkocmVzb2x2ZWRQYXRoKTtcbiAgICAgICAgb3V0W2tdID0gZW1iZWRkZWQgPz8gdjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG91dFtrXSA9IGF3YWl0IGVtYmVkVmFsdWUodiwgYmFzZURpciwgc2Vlbik7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBvdXQ7XG4gIH1cblxuICByZXR1cm4gdmFsdWU7XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHBvb2phXFxcXERvY3VtZW50c1xcXFxub2RyZXBvcnRcXFxcc3JjXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxwb29qYVxcXFxEb2N1bWVudHNcXFxcbm9kcmVwb3J0XFxcXHNyY1xcXFxyZXBvcnRNb2RlbC50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvcG9vamEvRG9jdW1lbnRzL25vZHJlcG9ydC9zcmMvcmVwb3J0TW9kZWwudHNcIjtpbXBvcnQgdHlwZSB7IFByb2plY3REYXRhIH0gZnJvbSAnLi9kYXRhUGFyc2VyLmpzJztcblxuLyoqIFRlbXBsYXRlLWZhY2luZyB2aWV3IHdpdGggbGVnYWN5IGFsaWFzZXMgdXNlZCBieSBvbGRlciB0ZW1wbGF0ZXMuICovXG5leHBvcnQgaW50ZXJmYWNlIFRlbXBsYXRlQ29udGV4dCBleHRlbmRzIFByb2plY3REYXRhIHtcbiAgcGlfbmFtZTogc3RyaW5nO1xuICBkYXRlOiBzdHJpbmc7XG4gIGdlbm9tZTogc3RyaW5nO1xuICB0aGVtZT86ICdsaWdodCcgfCAnZGFyayc7XG4gIHNlY3Rpb25PcmRlcj86IEFycmF5PHtpZDpzdHJpbmc7IHRpdGxlOnN0cmluZzsgaWNvbjpzdHJpbmd9PjtcbiAgbXFjX2NvbXByZXNzZWRfcGxvdGRhdGE/OiBzdHJpbmc7XG4gIG1xY19jb25maWc/OiBSZWNvcmQ8c3RyaW5nLCBhbnk+O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdG9UZW1wbGF0ZUNvbnRleHQoZGF0YTogUHJvamVjdERhdGEpOiBUZW1wbGF0ZUNvbnRleHQge1xuICByZXR1cm4ge1xuICAgIC4uLmRhdGEsXG4gICAgcGlfbmFtZTogZGF0YS5wcm9qZWN0X3BpLFxuICAgIGRhdGU6IGRhdGEucmVwb3J0X2RhdGUsXG4gICAgZ2Vub21lOiBkYXRhLnJlZmVyZW5jZV9vcmdhbmlzbVxuICB9O1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUNBLFNBQVMsb0JBQW9CO0FBQzdCLE9BQU8sV0FBVztBQUNsQixPQUFPQSxXQUFVOzs7QUNIK1EsT0FBT0MsU0FBUTtBQUMvUyxPQUFPQyxXQUFVO0FBQ2pCLE9BQU9DLFdBQVU7QUFDakIsU0FBUyxnQkFBZ0I7OztBQ0grUixTQUFTLGNBQXVCO0FBQ3hWLE9BQU8sU0FBUztBQUNoQixPQUFPQyxTQUFRO0FBQ2YsT0FBT0MsV0FBVTtBQUNqQjtBQUFBLEVBQ0U7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFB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LE1BQUssU0FBUyxRQUFRLENBQUM7QUFBQSxRQUN6RSxDQUFDO0FBQ0QsWUFBSSxJQUFJLFVBQVU7QUFBQSxNQUNwQixTQUFTLEtBQUs7QUFDWixZQUFJLFVBQVUsR0FBRztBQUNqQixZQUFJLElBQUksb0JBQW9CO0FBQUEsTUFDOUI7QUFDQTtBQUFBLElBQ0Y7QUFFQSxRQUFJLFVBQVUsS0FBSyxFQUFFLGdCQUFnQixtQkFBbUIsQ0FBQztBQUFBLEVBQzNELFNBQVMsS0FBVTtBQUNqQixZQUFRLE1BQU0sY0FBYyxHQUFHO0FBQy9CLFFBQUksVUFBVSxLQUFLLEVBQUUsZ0JBQWdCLG1CQUFtQixDQUFDO0FBQ3pELFFBQUksSUFBSSxLQUFLLFVBQVUsRUFBRSxPQUFPLElBQUksUUFBUSxDQUFDLENBQUM7QUFBQSxFQUNoRDtBQUNGOzs7QUR0b0JBLElBQU0sbUNBQW1DO0FBV3pDLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLE1BQU1HLE1BQUssUUFBUSxnQ0FBUztBQUFBLEVBQzVCLFNBQVM7QUFBQSxJQUNQLE1BQU07QUFBQSxJQUNOO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixnQkFBZ0IsUUFBUTtBQUN0QixlQUFPLFlBQVksSUFBSSxDQUFDLEtBQVUsS0FBVSxTQUFjO0FBQ3hELGNBQUksSUFBSSxLQUFLLFdBQVcsT0FBTyxHQUFHO0FBQ2hDLHNCQUFVLEtBQUssS0FBSyxJQUFJO0FBQUEsVUFDMUIsT0FBTztBQUNMLGlCQUFLO0FBQUEsVUFDUDtBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sTUFBTTtBQUFBO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixjQUFjO0FBQUEsRUFDaEI7QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLEtBQUtBLE1BQUssUUFBUSxrQ0FBVyxHQUFHO0FBQUEsSUFDbEM7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFsicGF0aCIsICJmcyIsICJwYXRoIiwgIlhMU1giLCAiZnMiLCAicGF0aCIsICJmcyIsICJwYXRoIiwgImZzIiwgIl9fZGlybmFtZSIsICJmcyIsICJmcyIsICJwYXRoIiwgImZzIiwgImZzIiwgInBhdGgiLCAiY3JlYXRlUmVhZFN0cmVhbSIsICJjcmVhdGVJbnRlcmZhY2UiLCAicGF0aCIsICJwYXRoIiwgImNyZWF0ZUludGVyZmFjZSIsICJjcmVhdGVSZWFkU3RyZWFtIiwgImZzIiwgInBhdGgiLCAiZnMiLCAicGF0aCIsICJmcyIsICJwYXRoIiwgImRpcnNUb1NlYXJjaCIsICJkYXRhIiwgImZvdW5kIiwgInIiLCAiZmlyc3QiLCAiY29tcE5vIiwgImZzIiwgInBhdGgiLCAiZnMiLCAicGF0aCIsICJwYXRoIiwgImZzIiwgImNyZWF0ZUhlYWRpbmciLCAiY3JlYXRlUGFyYWdyYXBoIiwgImNyZWF0ZVN0eWxlZFRhYmxlIiwgInBhdGgiLCAiZnMiLCAiWExTWCIsICJwYXRoIl0KfQo=
