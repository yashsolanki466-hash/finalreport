import { motion } from 'motion/react';
import { CheckCircle2, FileText, LayoutDashboard, List, Settings, FileSpreadsheet, Beaker } from 'lucide-react';
import { Step } from '../types';

const STEPS: { id: Step; label: string; icon: any }[] = [
  { id: 'init', label: 'Workspace Init', icon: LayoutDashboard },
  { id: 'info', label: 'Project Info', icon: FileText },
  { id: 'qubit', label: 'Sample Qubit', icon: FileSpreadsheet },
  { id: 'lanes', label: 'Lane Mapper', icon: List },
  { id: 'method', label: 'Method Text', icon: Settings },
  { id: 'qc', label: 'QC Media', icon: Beaker },
  { id: 'export', label: 'Export Center', icon: CheckCircle2 },
];

export default function SidebarNavigation({ currentStep, setStep }: { currentStep: Step, setStep: (s: Step) => void }) {
  return (
    <aside className="w-64 glass-panel border-r border-slate-200/50 flex flex-col h-full shrink-0 z-10 relative">
      <div className="p-6 border-b border-slate-200/50">
        <h1 className="font-heading font-bold text-xl text-slate-800 tracking-tight flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-600/20">
            <div className="w-2.5 h-2.5 bg-white rounded-sm rotate-45" />
          </div>
          BioReport
        </h1>
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mt-2">Interim Builder</p>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {STEPS.map((step) => {
          const isActive = currentStep === step.id;
          const Icon = step.icon;
          return (
            <button
              key={step.id}
              onClick={() => setStep(step.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all relative overflow-hidden ${
                isActive ? 'text-indigo-700 bg-indigo-50/80 shadow-sm border border-indigo-100/50' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              {isActive && (
                <motion.div layoutId="active-nav-bg" className="absolute inset-0 bg-indigo-50/50" style={{ zIndex: -1 }} transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
              )}
              <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
              {step.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-200/50">
        <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-500 border border-slate-100">
          <p className="font-semibold text-slate-700 mb-1">Workspace Sync</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Connected
          </div>
        </div>
      </div>
    </aside>
  );
}
