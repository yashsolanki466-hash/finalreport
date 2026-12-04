import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  LayoutDashboard,
  List,
  Download,
  Table2,
  Wand2,
} from 'lucide-react';
import logo from '../assets/logo.png';

/**
 * Step ids are unchanged from the original file so App.tsx keeps working.
 * Only the labels and hints are rewritten in plain language.
 */
export const STEPS = [
  { id: 'project', label: 'Project', hint: 'ID, service and client', icon: FileText },
  { id: 'lanes', label: 'Match lanes', hint: 'Link lanes to samples', icon: List },
  { id: 'samples', label: 'Concentrations', hint: 'Qubit values per sample', icon: Table2 },
  { id: 'qc', label: 'QC images', hint: 'Gel and trace images', icon: ImageIcon },
  { id: 'static', label: 'Methods', hint: 'Standard text for this service', icon: FlaskConical },
  { id: 'preview', label: 'Preview', hint: 'Check the report', icon: LayoutDashboard },
  { id: 'export', label: 'Export', hint: 'PDF, HTML or Word', icon: Download },
] as const;

export type TabType = (typeof STEPS)[number]['id'];

/**
 * done      – the user confirmed or filled it in
 * auto      – filled automatically, nothing to do unless they want to edit
 * attention – something needs a human (missing value, unmapped lane, failed QC)
 * todo      – not started
 */
export type StepState = 'done' | 'auto' | 'attention' | 'todo';

export interface StepStatus {
  state: StepState;
  /** Short text shown under the label, e.g. "2 unmapped". Overrides the default hint. */
  note?: string;
}

interface SidebarNavigationProps {
  currentStep: TabType;
  setStep: (step: TabType) => void;
  projectId: string;
  /** Optional. Any step without an entry is treated as 'todo'. */
  statuses?: Partial<Record<TabType, StepStatus>>;
  /** Optional. Shown in the footer instead of the static connected message. */
  instrumentConnected?: boolean;
}

const STATE_LABEL: Record<StepState, string> = {
  done: 'Done',
  auto: 'Filled automatically',
  attention: 'Needs attention',
  todo: 'Not started',
};

function StatusIcon({ state }: { state: StepState }) {
  const common = 'w-4 h-4 shrink-0';
  switch (state) {
    case 'done':
    case 'auto':
      return <CheckCircle2 className={common} style={{ color: 'var(--sidebarOk)' }} aria-hidden="true" />;
    case 'attention':
      return <AlertTriangle className={common} style={{ color: 'var(--sidebarWarn)' }} aria-hidden="true" />;
    default:
      return <Circle className={common} style={{ color: 'var(--sidebarMuted)' }} aria-hidden="true" />;
  }
}

export default function SidebarNavigation({
  currentStep,
  setStep,
  projectId,
  statuses = {},
  instrumentConnected = true,
}: SidebarNavigationProps) {
  const reduceMotion = useReducedMotion();

  const stateOf = (id: TabType): StepState => statuses[id]?.state ?? 'todo';
  const ready = STEPS.filter((s) => ['done', 'auto'].includes(stateOf(s.id))).length;
  const attention = STEPS.filter((s) => stateOf(s.id) === 'attention').length;
  const pct = Math.round((ready / STEPS.length) * 100);

  return (
    <aside
      className="w-64 flex flex-col h-full shrink-0 z-10 relative border-r"
      style={{ backgroundColor: 'var(--sidebar)', borderColor: 'var(--sidebarBorder)' }}
    >
      {/* Brand */}
      <div className="p-6 border-b" style={{ borderColor: 'var(--sidebarBorder)' }}>
        <h1
          className="font-heading font-bold text-xl tracking-tight flex items-center gap-2"
          style={{ color: 'var(--sidebarForeground)' }}
        >
          {/* invert assumes a dark logo on a dark sidebar; remove if your logo is already light */}
          <img src={logo} alt="" className="w-8 h-8 object-contain invert opacity-90" />
          Unigenome
        </h1>
        <p className="text-xs mt-2" style={{ color: 'var(--sidebarMuted)' }}>
          Interim report builder
        </p>
      </div>

      {/* Progress summary: answers "how far along am I?" at a glance */}
      <div className="px-6 pt-5 pb-1">
        <div className="flex items-baseline justify-between text-xs" style={{ color: 'var(--sidebarMuted)' }}>
          <span>
            {ready} of {STEPS.length} ready
          </span>
          {attention > 0 && (
            <span style={{ color: 'var(--sidebarWarn)' }}>
              {attention} need{attention === 1 ? 's' : ''} attention
            </span>
          )}
        </div>
        <div
          className="mt-2 h-1.5 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--sidebarBorder)' }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={STEPS.length}
          aria-valuenow={ready}
          aria-label="Report readiness"
        >
          <div
            className="h-full rounded-full motion-safe:transition-[width] motion-safe:duration-300"
            style={{ width: `${pct}%`, backgroundColor: 'var(--sidebarOk)' }}
          />
        </div>
      </div>

      {/* Steps */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Report steps">
        {STEPS.map((step) => {
          const isActive = currentStep === step.id;
          // Bug fix: the old check compared against 'init', which is not a step.
          // Rule now: the Project step is always open; the rest unlock once a project exists.
          const isDisabled = !projectId && step.id !== 'project';
          const Icon = step.icon;
          const state = stateOf(step.id);
          const note = statuses[step.id]?.note ?? step.hint;

          return (
            <button
              key={step.id}
              type="button"
              disabled={isDisabled}
              onClick={() => setStep(step.id)}
              aria-current={isActive ? 'step' : undefined}
              className={`group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left relative isolate
                motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2
                ${isDisabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
              style={{
                color: isActive ? 'var(--sidebarPrimaryForeground)' : 'var(--sidebarMuted)',
                outlineColor: 'var(--sidebarPrimary)',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 -z-10 rounded-xl"
                  style={{ backgroundColor: 'var(--sidebarPrimary)' }}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}

              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />

              <span className="flex-1 min-w-0">
                <span className="block text-sm font-medium truncate">{step.label}</span>
                <span className="block text-xs truncate opacity-80">{note}</span>
              </span>

              <StatusIcon state={state} />
              {/* Status is never conveyed by colour alone */}
              <span className="sr-only">{STATE_LABEL[state]}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer: all colours now come from the same tokens as the rest of the sidebar */}
      <div className="p-4 border-t" style={{ borderColor: 'var(--sidebarBorder)' }}>
        <div
          className="rounded-lg p-3 text-xs border"
          style={{ borderColor: 'var(--sidebarBorder)', color: 'var(--sidebarMuted)' }}
        >
          <p className="font-medium mb-1" style={{ color: 'var(--sidebarForeground)' }}>
            Project <span className="font-mono">{projectId || 'not selected'}</span>
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`w-2 h-2 rounded-full ${instrumentConnected ? 'motion-safe:animate-pulse' : ''}`}
              style={{ backgroundColor: instrumentConnected ? 'var(--sidebarOk)' : 'var(--sidebarWarn)' }}
              aria-hidden="true"
            />
            {instrumentConnected ? 'Instrument connected' : 'Instrument not connected'}
          </div>
        </div>
      </div>
    </aside>
  );
}
