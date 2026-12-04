import fs from 'fs-extra';
import path from 'path';

export async function validateProjectDirectory(inputDir: string): Promise<{ valid: boolean; error?: string }> {
  try {
    const stats = await fs.stat(inputDir);
    
    if (!stats.isDirectory()) {
      return { valid: false, error: `Path is not a directory: ${inputDir}` };
    }

    // Check for expected NGS project structure
    const expectedFolders = [
      '01_Raw_Data',
      '05_differential_expression_analysis'
    ];

    const contents = await fs.readdir(inputDir);
    const hasExpectedStructure = expectedFolders.some(folder => 
      contents.includes(folder)
    );

    if (!hasExpectedStructure) {
      console.warn(`Warning: Directory doesn't have standard NGS structure, but will attempt to process anyway.`);
    }

    return { valid: true };
  } catch (error) {
    return { valid: false, error: `Cannot access directory: ${inputDir}` };
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

export async function findProjects(rootDir: string, maxDepth: number = 2, pattern: string = '*'): Promise<string[]> {
  const projects: string[] = [];

  async function scan(dir: string, depth: number): Promise<void> {
    if (depth > maxDepth) return;

    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      
      for (const entry of entries) {
        if (entry.isDirectory()) {
          const fullPath = path.join(dir, entry.name);
          
          // Check if this looks like a project directory
          const hasProjectStructure = await checkProjectStructure(fullPath);
          
          if (hasProjectStructure) {
            projects.push(fullPath);
          } else {
            // Recurse into subdirectories
            await scan(fullPath, depth + 1);
          }
        }
      }
    } catch (error) {
      // Skip directories we can't read
    }
  }

  await scan(rootDir, 0);
  return projects;
}

async function checkProjectStructure(dir: string): Promise<boolean> {
  try {
    const contents = await fs.readdir(dir);
    
    // Check for characteristic NGS folders
    const ngsMarkers = [
      '01_Raw_Data',
      '05_differential_expression_analysis',
      '06_Significant_DGE_GO',
      'Readme.txt'
    ];

    return ngsMarkers.some(marker => contents.includes(marker));
  } catch {
    return false;
  }
}

/**
 * Formats organism names according to biological nomenclature standards:
 * Scientific name / Latin binomial is italicized (<em>Genus species</em>),
 * while common names in parentheses (e.g. "(Snubnose pompano)") remain regular font.
 *
 * Examples:
 * "Trachinotus blochii (Snubnose pompano)" -> "<em>Trachinotus blochii</em> (Snubnose pompano)"
 * "Homo sapiens (Human)" -> "<em>Homo sapiens</em> (Human)"
 * "Mus musculus" -> "<em>Mus musculus</em>"
 */
export function formatScientificName(name: string): string {
  if (!name || typeof name !== 'string') return '';
  const trimmed = name.trim();
  if (!trimmed || /^(n\/?a|unknown|reference organism)$/i.test(trimmed)) {
    return trimmed;
  }

  // If already formatted with HTML tags, don't double wrap
  if (/<(em|i)\b/i.test(trimmed)) {
    return trimmed;
  }

  // Match: scientific name before the first '(' followed by common name / accession in parentheses
  const parenIdx = trimmed.indexOf('(');
  if (parenIdx > 0) {
    const sciPart = trimmed.substring(0, parenIdx).trim();
    const commonPart = trimmed.substring(parenIdx).trim();
    return `<em>${sciPart}</em> ${commonPart}`;
  }

  return `<em>${trimmed}</em>`;
}

