import { ProjectState } from '../types';
import { FileText, Maximize2 } from 'lucide-react';

export default function ReportPreviewFrame({ projectData }: { projectData: ProjectState }) {
  return (
    <div className="h-full flex flex-col bg-slate-100 border-l border-slate-300/50 shadow-2xl z-20">
      <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shrink-0 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <FileText className="w-4 h-4 text-indigo-600" />
          Live Preview
        </div>
        <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors">
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-8 flex justify-center">
        {/* Mock A4 Paper */}
        <div className="bg-white w-full max-w-[500px] h-fit min-h-[700px] shadow-lg rounded-sm border border-slate-200 p-8 flex flex-col gap-6 font-serif">
          <div className="border-b-2 border-slate-800 pb-4 text-center">
            <h1 className="text-xl font-bold uppercase tracking-widest text-slate-900">Interim Wet Lab Report</h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{projectData.date}</p>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-3 text-xs gap-4">
              <div className="col-span-1 font-bold text-slate-600 uppercase tracking-wider border-b border-slate-100 pb-1">Project</div>
              <div className="col-span-2 text-slate-800 border-b border-slate-100 pb-1">{projectData.projectName || '—'}</div>
              
              <div className="col-span-1 font-bold text-slate-600 uppercase tracking-wider border-b border-slate-100 pb-1">Researcher</div>
              <div className="col-span-2 text-slate-800 border-b border-slate-100 pb-1">{projectData.researcher || '—'}</div>
            </div>

            <div className="pt-4 space-y-2">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-l-2 border-indigo-600 pl-2">Extraction Summary</h2>
              <p className="text-sm text-slate-600 leading-relaxed text-justify">
                {projectData.notes || 'No extraction notes provided.'}
              </p>
            </div>

            <div className="pt-4 space-y-2">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-l-2 border-indigo-600 pl-2">Qubit Quantification</h2>
              <table className="w-full text-xs text-left border-collapse mt-2">
                <thead>
                  <tr className="bg-slate-100 text-slate-700">
                    <th className="p-2 font-bold border border-slate-200">Sample ID</th>
                    <th className="p-2 font-bold border border-slate-200 text-right">ng/uL</th>
                    <th className="p-2 font-bold border border-slate-200 text-center">QC</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-slate-200">SMP-001</td>
                    <td className="p-2 border border-slate-200 text-right">45.2</td>
                    <td className="p-2 border border-slate-200 text-center font-bold text-emerald-600">PASS</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-slate-200">SMP-002</td>
                    <td className="p-2 border border-slate-200 text-right">38.9</td>
                    <td className="p-2 border border-slate-200 text-center font-bold text-emerald-600">PASS</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
