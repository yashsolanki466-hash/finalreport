/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Step, ProjectState } from './types';
import SidebarNavigation from './components/SidebarNavigation';
import WorkspaceInit from './components/WorkspaceInit';
import ProjectInfoForm from './components/ProjectInfoForm';
import SampleQubitBinder from './components/SampleQubitBinder';
import ReportPreviewFrame from './components/ReportPreviewFrame';

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>('init');
  const [showPreview, setShowPreview] = useState(true);
  const [projectData, setProjectData] = useState<ProjectState>({
    projectName: 'Seq-Run-2024-001',
    researcher: 'Dr. Sarah Jenkins',
    date: new Date().toLocaleDateString(),
    notes: 'Samples processed using standard solid tissue extraction protocol.'
  });

  const renderActiveStep = () => {
    switch (currentStep) {
      case 'init': return <WorkspaceInit />;
      case 'info': return <ProjectInfoForm projectData={projectData} setProjectData={setProjectData} />;
      case 'qubit': return <SampleQubitBinder />;
      // Fallback for mock tabs
      default: return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400">
          <p className="text-lg font-medium">{currentStep} configuration module</p>
          <p className="text-sm">Content coming soon.</p>
        </div>
      );
    }
  };

  return (
    <div className="h-screen w-full flex bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden">
      <SidebarNavigation currentStep={currentStep} setStep={setCurrentStep} />
      
      <main className="flex-1 flex overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-8 relative">
          {/* Main workspace area */}
          <div className="max-w-4xl mx-auto h-full relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                className="h-full absolute inset-0"
              >
                {renderActiveStep()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Split Pane - Live Preview */}
        <AnimatePresence>
          {showPreview && (
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '40%', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
              className="h-full shrink-0 relative overflow-hidden"
            >
              <ReportPreviewFrame projectData={projectData} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating toggle button for preview */}
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="absolute bottom-6 right-6 z-30 bg-slate-900 text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium hover:bg-slate-800 hover:scale-105 transition-all flex items-center gap-2"
        >
          {showPreview ? 'Hide Preview' : 'Show Live Preview'}
        </button>
      </main>
    </div>
  );
}
