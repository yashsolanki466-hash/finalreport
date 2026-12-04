import { useState } from 'react';
import { ProjectState } from '../types';

export default function ProjectInfoForm({ projectData, setProjectData }: { projectData: ProjectState, setProjectData: (data: ProjectState) => void }) {
  return (
    <div className="flex flex-col gap-6 p-2">
      <div>
        <h2 className="heading-clinical text-2xl mb-1">Project Metadata</h2>
        <p className="text-sm text-slate-500">Configure report headers and tracking details.</p>
      </div>

      <div className="glass-panel p-6 rounded-2xl space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">Project Name</label>
            <input 
              type="text" 
              value={projectData.projectName}
              onChange={(e) => setProjectData({...projectData, projectName: e.target.value})}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              placeholder="e.g. Seq-Run-2024-001"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">Lead Researcher</label>
            <input 
              type="text" 
              value={projectData.researcher}
              onChange={(e) => setProjectData({...projectData, researcher: e.target.value})}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">Extraction Notes</label>
          <textarea 
            rows={4}
            value={projectData.notes}
            onChange={(e) => setProjectData({...projectData, notes: e.target.value})}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
            placeholder="Brief summary of extraction method..."
          />
        </div>
      </div>
    </div>
  );
}
