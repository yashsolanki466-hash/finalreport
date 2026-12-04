import fs from 'fs-extra';
import path from 'path';
import pako from 'pako';
import chalk from 'chalk';
import { optimizeImageForWeb } from './imageOptimizer.js';

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.bmp']);
const MAX_EMBED_BYTES = 8 * 1024 * 1024;

const PATH_KEYS = new Set([
  'logo_path',
  'logo',
  'logo_src',
  'header_logo',
  'unipath_logo_path',
  'pathway_image_src',
  'gffcompare_codes_src',
  'workflow_figure_src',
  'stringtie_merge_figure_src',
  'isoforms_figure_src',
  'pathway_ex_figure_src',
  'heatmap_png_src',
  'ma_volcano_pdf_src',
  'kegg_pathway_image_src',
  'enrichment_image_src',
  'go_results_xlsx',
  'kegg_results_xlsx',
  'dge_xlsx_src',
  'barplot_image_src',
  'dotplot_image_src',
  'gel_image_src',
  'gel_image_src2',
  'gelImage',
  'gel_image',
  'file',
  'src',
  'image',
  'metagenome_phylum_chart_src',
  'metagenome_heatmap_src',
  'metagenome_alpha_plot_src',
  'metagenome_rarefaction_src',
  'metagenome_pcoa_src',
  'metagenome_krona_src',
  'metagenome_cutadapt_forward_src',
  'metagenome_cutadapt_reverse_src',
  'metagenome_joined_forward_src',
  'metagenome_denoised_feature_src',
  'metagenome_denoised_sample_src',
  'metagenome_filtered_feature_src',
  'metagenome_filtered_sample_src'
]);

function isLocalFilePath(v: string): boolean {
  if (!v || typeof v !== 'string' || v.startsWith('data:') || v.startsWith('http://') || v.startsWith('https://')) {
    return false;
  }
  return true;
}

async function fileToDataUri(filePath: string): Promise<string | null> {
  try {
    let cleanPath = filePath;
    if (cleanPath.startsWith('file:///')) {
      cleanPath = decodeURIComponent(cleanPath.replace('file:///', ''));
    } else if (cleanPath.startsWith('file://')) {
      cleanPath = decodeURIComponent(cleanPath.replace('file://', ''));
    }
    cleanPath = path.normalize(cleanPath);

    if (!(await fs.pathExists(cleanPath))) return null;
    const stat = await fs.stat(cleanPath);
    if (!stat.isFile()) return null;

    const ext = path.extname(cleanPath).toLowerCase();
    if (!IMAGE_EXT.has(ext)) return null;

    if (stat.size > MAX_EMBED_BYTES) {
      console.warn(`Skipping embed (image too large): ${path.basename(cleanPath)}`);
      return null;
    }

    const buf = await fs.readFile(cleanPath);
    if (ext === '.svg') {
      const encoded = encodeURIComponent(buf.toString('utf-8'));
      return `data:image/svg+xml;charset=utf-8,${encoded}`;
    }
    let mime =
      ext === '.png' ? 'image/png' :
      ext === '.gif' ? 'image/gif' :
      ext === '.webp' ? 'image/webp' :
      'image/jpeg';
      
    let finalBuf = buf;
    let finalExt = ext.replace('.', '');
    
    if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
      const optimized = await optimizeImageForWeb(buf, finalExt);
      finalBuf = optimized.buffer;
      finalExt = optimized.ext;
      mime = finalExt === 'png' ? 'image/png' : 'image/jpeg';
    }
    
    return `data:${mime};base64,${finalBuf.toString('base64')}`;
  } catch (e) {
    console.warn(`[embedAssets] Error embedding file ${filePath}:`, e);
    return null;
  }
}

/** Convert local image paths in report data to data URIs for reliable PDF rendering. */
export async function embedAssetsInData<T>(data: T, baseDir?: string): Promise<T> {
  return (await embedValue(data, baseDir, new WeakSet())) as T;
}

/** Create the gzipped‑base64 blob that MultiQC expects in `mqc_compressed_plotdata`. */
export async function compressPlotData(projectData: any): Promise<string> {
  // Collect only Plotly‑ready figures from projectData
  const plotObj = {
    // Example structure – adapt to actual keys you store
    taxonomy_bar: projectData.taxonomy_barplot,
    alpha_box: projectData.alpha_boxplot,
    beta_pcoa: projectData.beta_pcoa,
    krona_url: projectData.krona_iframe_src
  };
  const json = JSON.stringify(plotObj);
  const compressed = pako.deflate(json); // returns Uint8Array
  // Convert Uint8Array to base64
  return Buffer.from(compressed).toString('base64');
}

async function embedValue(value: unknown, baseDir: string | undefined, seen: WeakSet<object>): Promise<unknown> {
  if (value === null || value === undefined) return value;

  if (Array.isArray(value)) {
    return Promise.all(value.map((item) => embedValue(item, baseDir, seen)));
  }

  if (typeof value === 'object') {
    if (seen.has(value as object)) return value;
    seen.add(value as object);

    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (typeof v === 'string' && PATH_KEYS.has(k) && isLocalFilePath(v)) {
        const resolvedPath = baseDir && !path.isAbsolute(v) ? path.resolve(baseDir, v) : v;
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
