import React from 'react';
import { FileArchive, Download, Trash2, ExternalLink } from 'lucide-react';

export default function FileManager() {
  return (
    <div className="w-full h-full flex flex-col p-6 bg-transparent   border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold italic text-slate-900 tracking-tight">Report Archive</h2>
          <p className="font-sans text-[11px] font-medium text-slate-500 mt-2">Manage previously generated reports and JSON configuration payloads.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-900 hover:bg-slate-200  text-sm font-medium transition-colors">
          <FileArchive className="w-4 h-4" />
          Refresh Archive
        </button>
      </div>

      <div className="flex-1 overflow-auto border-t border-slate-200 mt-6">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="bg-slate-100 sticky top-0">
            <tr>
              <th className="px-4 py-4 font-sans text-[10px] font-medium text-slate-500 border-b border-slate-200">Project ID</th>
              <th className="px-4 py-4 font-sans text-[10px] font-medium text-slate-500 border-b border-slate-200">Date Generated</th>
              <th className="px-4 py-4 font-sans text-[10px] font-medium text-slate-500 border-b border-slate-200">File Type</th>
              <th className="px-4 py-4 font-sans text-[10px] font-medium text-slate-500 border-b border-slate-200">Size</th>
              <th className="px-4 py-4 font-sans text-[10px] font-medium text-slate-500 border-b border-slate-200 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { id: 'NGS-DEMO-001', date: '2026-08-28 14:30', type: 'PDF', size: '2.4 MB' },
              { id: 'NGS-DEMO-001', date: '2026-08-28 14:31', type: 'DOCX', size: '1.1 MB' },
              { id: 'PROJECT-OMEGA', date: '2026-08-25 09:15', type: 'JSON', size: '45 KB' }
            ].map((file, idx) => (
              <tr key={idx} className="hover:bg-slate-100 transition-colors">
                <td className="px-4 py-3 font-bold text-slate-900">{file.id}</td>
                <td className="px-4 py-3 font-sans text-xs text-slate-600">{file.date}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-1 font-sans text-[10px] font-medium font-bold border ${
                    file.type === 'PDF' ? 'bg-red-50 text-red-700' :
                    file.type === 'DOCX' ? 'bg-blue-50 text-blue-700' :
                    'bg-amber-50 text-amber-700'
                  }`}>
                    {file.type}
                  </span>
                </td>
                <td className="px-4 py-3 font-sans text-xs text-slate-600">{file.size}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-600 hover:text-slate-900 transition-colors" title="Download">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-slate-600 hover:text-slate-900 transition-colors" title="Open">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50  transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
