import { UploadCloud, FileSpreadsheet, Image as ImageIcon, FileText, CheckCircle2 } from 'lucide-react';
import { UploadedFile } from '../types';

const MOCK_FILES: UploadedFile[] = [
  { id: '1', name: 'qubit_results_run4.xlsx', type: 'spreadsheet', status: 'Mapped' },
  { id: '2', name: 'lane_map_v2.xlsx', type: 'spreadsheet', status: 'Auto-Imported' },
  { id: '3', name: 'gel_scan_B12.png', type: 'image', status: 'Pending Review' },
  { id: '4', name: 'wet_lab_notes.docx', type: 'document', status: 'Mapped' },
];

export default function WorkspaceInit() {
  return (
    <div className="flex flex-col gap-6 p-2">
      <div>
        <h2 className="heading-clinical text-2xl mb-1">Workspace Initialization</h2>
        <p className="text-sm text-slate-500">Scan and import raw data files from the local instrument directory.</p>
      </div>

      <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-2xl p-10 flex flex-col items-center justify-center text-center transition-all hover:bg-indigo-50/50">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
          <UploadCloud className="w-8 h-8 text-indigo-500" />
        </div>
        <h3 className="font-semibold text-slate-800 text-lg">Drop local path or files here</h3>
        <p className="text-sm text-slate-500 mt-2 max-w-sm">Supports .xlsx, .csv, .png, and .docx formats from Qubit and TapeStation exports.</p>
        <button className="mt-6 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg shadow-sm hover:bg-slate-50 transition-colors">
          Browse Files
        </button>
      </div>

      <div>
        <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase mb-4">Scanned Files</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_FILES.map(file => (
            <div key={file.id} className="glass-panel p-4 rounded-xl flex items-start gap-4 group cursor-pointer hover:scale-[1.01] transition-transform">
              <div className={`p-3 rounded-lg ${file.type === 'spreadsheet' ? 'bg-emerald-50 text-emerald-600' : file.type === 'image' ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600'}`}>
                {file.type === 'spreadsheet' && <FileSpreadsheet className="w-5 h-5" />}
                {file.type === 'image' && <ImageIcon className="w-5 h-5" />}
                {file.type === 'document' && <FileText className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 truncate">{file.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  {file.status === 'Mapped' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                  <span className={`text-xs font-medium ${file.status === 'Mapped' ? 'text-emerald-600' : file.status === 'Pending Review' ? 'text-amber-600' : 'text-slate-500'}`}>
                    {file.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
