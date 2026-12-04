import { Sample } from '../types';
import { AlertCircle, CheckCircle2, AlertTriangle, Table as TableIcon } from 'lucide-react';

const MOCK_SAMPLES: Sample[] = [
  { id: 'SMP-001', name: 'Tumor_Core_A', concentration: 45.2, status: 'PASS' },
  { id: 'SMP-002', name: 'Tumor_Core_B', concentration: 38.9, status: 'PASS' },
  { id: 'SMP-003', name: 'Control_Tissue', concentration: 8.4, status: 'WARN' },
  { id: 'SMP-004', name: 'Plasma_cfDNA', concentration: 0.8, status: 'FAIL' },
];

export default function SampleQubitBinder() {
  return (
    <div className="flex flex-col gap-6 p-2 h-full">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="heading-clinical text-2xl mb-1">Qubit Integration</h2>
          <p className="text-sm text-slate-500">Map spreadsheet columns and validate sample concentrations.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-indigo-700 transition-colors flex items-center gap-2">
          <TableIcon className="w-4 h-4" />
          Paste Spreadsheet
        </button>
      </div>

      <div className="glass-panel rounded-2xl flex flex-col flex-1 overflow-hidden border border-slate-200">
        <div className="p-4 bg-slate-50/80 border-b border-slate-200/60 flex items-center gap-4">
          <div className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            Parsed 4 rows
          </div>
          <div className="h-4 w-px bg-slate-300"></div>
          <div className="flex gap-2">
            <select className="text-xs border border-emerald-300 bg-emerald-50 text-emerald-700 rounded-md px-2 py-1 outline-none font-medium">
              <option>Mapped to: Sample ID</option>
            </select>
            <select className="text-xs border border-emerald-300 bg-emerald-50 text-emerald-700 rounded-md px-2 py-1 outline-none font-medium">
              <option>Mapped to: Concentration (ng/uL)</option>
            </select>
          </div>
        </div>

        <div className="overflow-auto flex-1">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white sticky top-0 border-b border-slate-200/60 shadow-sm z-10 text-xs uppercase tracking-wider font-bold text-slate-400">
              <tr>
                <th className="px-6 py-4">Sample ID</th>
                <th className="px-6 py-4">Original Name</th>
                <th className="px-6 py-4 text-right">Concentration</th>
                <th className="px-6 py-4 text-center">QC Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {MOCK_SAMPLES.map(sample => (
                <tr key={sample.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-600">{sample.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{sample.name}</td>
                  <td className="px-6 py-4 text-right font-mono">{sample.concentration.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 w-fit
                        ${sample.status === 'PASS' ? 'bg-emerald-100 text-emerald-700' : 
                          sample.status === 'WARN' ? 'bg-amber-100 text-amber-700' : 
                          'bg-rose-100 text-rose-700'}`}>
                        {sample.status === 'PASS' && <CheckCircle2 className="w-3 h-3" />}
                        {sample.status === 'WARN' && <AlertTriangle className="w-3 h-3" />}
                        {sample.status === 'FAIL' && <AlertCircle className="w-3 h-3" />}
                        {sample.status}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
