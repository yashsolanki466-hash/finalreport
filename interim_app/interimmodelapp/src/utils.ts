import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normCol(c: string): string {
  return c
    .toLowerCase()
    .replace(/%/g, 'pct')
    .replace(/[^a-z0-9]+/g, '');
}

export function pickColumn(row: Record<string, unknown>, aliases: string[]): unknown {
  if (!row || aliases.length === 0) return undefined;
  const normMap: Record<string, string> = {};
  for (const col of Object.keys(row)) {
    normMap[normCol(col)] = col;
  }
  for (const alias of aliases) {
    const key = normMap[normCol(alias)];
    if (key !== undefined && row[key] !== undefined && row[key] !== '') {
      return row[key];
    }
  }
  for (const alias of aliases) {
    const nc = normCol(alias);
    const matchedKey = Object.keys(row).find((c) => normCol(c).includes(nc));
    if (matchedKey !== undefined && row[matchedKey] !== undefined && row[matchedKey] !== '') {
      return row[matchedKey];
    }
  }
  return undefined;
}

export function fileStem(name: string): string {
  return name.split(/[/\\]/).pop()!.toLowerCase().replace(/\.(xlsx|xls|csv|png|jpg|jpeg)$/i, '');
}

export function fileBase(name: string): string {
  return name.split(/[/\\]/).pop()!.toLowerCase();
}

export function isQubitFilename(name: string): boolean {
  const stem = fileStem(name);
  return stem === 'qubit' || stem.startsWith('qubit') || stem.includes('qubit') || stem.includes('quant');
}

export function isLaneFilename(name: string): boolean {
  const stem = fileStem(name);
  return stem === 'lane' || stem.startsWith('lane') || stem.includes('lane');
}

export function pickQubitFile(files: string[]): string[] {
  const exact = files.filter(f => fileStem(f) === 'qubit');
  return exact.length > 0 ? exact : files.filter(isQubitFilename);
}

export function pickLaneFile(files: string[]): string[] {
  const exact = files.filter(f => fileStem(f) === 'lane');
  return exact.length > 0 ? exact : files.filter(isLaneFilename);
}

export function classifyAndOrderImages(images: string[]): {
  gel: string[];
  tapestation: string[];
  rnaQc: string[];
  bioanalyzer: string[];
  qubit: string[];
  ordered: string[];
} {
  const byBase = (a: string, b: string) => fileBase(a).localeCompare(fileBase(b));

  const sortedAll = [...images].sort(byBase);

  const gel = sortedAll.length > 0 ? [sortedAll[0]] : [];
  const tapestation = sortedAll.length > 1 ? sortedAll.slice(1) : [];

  return { gel, tapestation, rnaQc: [], bioanalyzer: [], qubit: [], ordered: sortedAll };
}
