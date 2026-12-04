export type Step = 'init' | 'info' | 'qubit' | 'lanes' | 'method' | 'qc' | 'export';

export interface ProjectState {
  projectName: string;
  researcher: string;
  date: string;
  notes: string;
}

export interface Sample {
  id: string;
  name: string;
  concentration: number;
  status: 'PASS' | 'WARN' | 'FAIL';
}

export interface UploadedFile {
  id: string;
  name: string;
  type: 'spreadsheet' | 'image' | 'document';
  status: 'Auto-Imported' | 'Mapped' | 'Pending Review';
}
