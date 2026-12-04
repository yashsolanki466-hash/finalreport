import React, { useState } from 'react';
import {
  Download,
  CheckCircle2,
  AlertTriangle,
  FileText,
  FileCode,
  FileCheck,
  Printer,
  Sparkles,
  Loader2,
  FileSpreadsheet,
  ArrowDownToLine,
  ExternalLink
} from 'lucide-react';

interface PreFlightIssue {
  type: 'warn' | 'info';
  message: string;
}

export interface DownloadableFile {
  name?: string;
  url?: string;
  downloadUrl?: string;
  path?: string;
  size?: number | string;
}

interface ExportScreenProps {
  projectId: string;
  serviceType: string;
  submittedTo: string;
  laneRows: string[][];
  qubitRows: string[][];
  selectedGelImage: string;
  tapestationImages: Array<{ sample_id: string; src: string }>;
  isWebMode: boolean;
  handleBrowserPrint: () => void;
  triggerGenerate: (type: 'interim' | 'comprehensive', format?: 'html' | 'pdf' | 'docx' | 'all', templateOverride?: string) => Promise<void>;
  generatingButton: string | null;
  downloadWetLabJson: () => void;
  showToast: (text: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  generateLivePreviewHtml?: () => string;
  downloadableFiles?: DownloadableFile[];
}

export default function ExportScreen({
  projectId,
  serviceType,
  submittedTo,
  laneRows,
  qubitRows,
  selectedGelImage,
  tapestationImages,
  isWebMode,
  handleBrowserPrint,
  triggerGenerate,
  generatingButton,
  downloadWetLabJson,
  showToast,
  generateLivePreviewHtml,
  downloadableFiles = [],
}: ExportScreenProps) {
  const [formatPdf, setFormatPdf] = useState(true);
  const [formatHtml, setFormatHtml] = useState(true);
  const [formatDocx, setFormatDocx] = useState(false);
  const [ignoreWarnings, setIgnoreWarnings] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadingFormat, setDownloadingFormat] = useState<string | null>(null);

  // Collect pre-flight issues
  const preFlightIssues: PreFlightIssue[] = [];

  const unmappedLanes = laneRows.filter(r => !r[1] || r[1].trim() === '' || r[1] === 'Unassigned').length;
  if (unmappedLanes > 0) {
    preFlightIssues.push({
      type: 'warn',
      message: `${unmappedLanes} lane${unmappedLanes === 1 ? '' : 's'} unmapped: include unassigned lanes anyway?`
    });
  }

  const failedQc = qubitRows.filter(r => (r[4] || '').toUpperCase().includes('FAIL')).length;
  if (failedQc > 0) {
    preFlightIssues.push({
      type: 'warn',
      message: `${failedQc} sample${failedQc === 1 ? '' : 's'} failed QC: include in report anyway?`
    });
  }

  const missingConc = qubitRows.filter(r => !r[1] || r[1].trim() === '' || isNaN(parseFloat(r[1]))).length;
  if (missingConc > 0) {
    preFlightIssues.push({
      type: 'warn',
      message: `${missingConc} sample${missingConc === 1 ? '' : 's'} missing concentration value.`
    });
  }

  if (!selectedGelImage || selectedGelImage.trim() === '') {
    preFlightIssues.push({
      type: 'warn',
      message: 'No agarose gel electrophoresis image attached.'
    });
  }

  // 1. Direct Instant HTML Download
  const handleDownloadHtml = () => {
    try {
      setDownloadingFormat('html');
      const htmlContent = generateLivePreviewHtml ? generateLivePreviewHtml() : '<html><body>Report preview unavailable</body></html>';
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(projectId || 'NGS').replace(/[^a-zA-Z0-9_-]/g, '_')}_interim_report.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('HTML Report downloaded successfully!', 'success');
    } catch (err) {
      showToast('Failed to download HTML report', 'error');
    } finally {
      setDownloadingFormat(null);
    }
  };

  // 2. Direct PDF Print / Save Download
  const handleDownloadPdf = async () => {
    try {
      setDownloadingFormat('pdf');
      if (isWebMode) {
        handleBrowserPrint();
        showToast('Print dialog opened â€” select "Save as PDF" to save file', 'info');
      } else {
        await triggerGenerate('interim', 'pdf');
      }
    } catch (err) {
      showToast('Failed to prepare PDF download', 'error');
    } finally {
      setDownloadingFormat(null);
    }
  };

  // 3. Direct Word DOCX Download
  const handleDownloadDocx = async () => {
    try {
      setDownloadingFormat('docx');
      await triggerGenerate('interim', 'docx');
      showToast('Word report generated and downloading...', 'success');
    } catch (err) {
      showToast('Failed to generate Word report', 'error');
    } finally {
      setDownloadingFormat(null);
    }
  };

  // 4. Combined Batch Generator
  const handleGenerateAll = async () => {
    if (!formatPdf && !formatHtml && !formatDocx) {
      showToast('Please select at least one format (PDF, HTML, or Word)', 'warning');
      return;
    }

    setIsGenerating(true);
    try {
      const generated: string[] = [];

      // If HTML requested, do instant direct download
      if (formatHtml) {
        handleDownloadHtml();
        generated.push('HTML');
      }

      // If Word requested, compile via backend
      if (formatDocx) {
        await triggerGenerate('interim', 'docx');
        generated.push('Word (.docx)');
      }

      // If PDF requested
      if (formatPdf) {
        if (isWebMode) {
          handleBrowserPrint();
          generated.push('PDF');
        } else {
          await triggerGenerate('interim', 'pdf');
          generated.push('PDF');
        }
      }

      showToast(`Processed: ${generated.join(', ')}`, 'success');
    } catch (err) {
      showToast('Failed to compile all formats', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  // 5. Alternate A4 Template Generation (Test button)
  const handleGenerateAlternateA4 = async () => {
    setIsGenerating(true);
    try {
      await triggerGenerate('interim', 'all', 'report_interim_creative');
      showToast('Generating Alternate A4 Report (HTML, PDF & Word)...', 'info');
    } catch (err) {
      showToast('Failed to compile Alternate A4 report', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* 1. Header Card */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-xs text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-2xs">
          <Download className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-on-surface tracking-tight">Export & Download Reports</h2>
        <p className="text-xs text-outline max-w-md mx-auto">
          Download individual report formats directly below, or run the full pipeline to compile all deliverables.
        </p>
      </div>

      {/* 2. DEDICATED SEPARATE DOWNLOAD BUTTONS (DIRECT ACCESS) */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
          <div>
            <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
              <ArrowDownToLine className="w-4 h-4 text-primary" />
              <span>Download Deliverables (Direct Buttons)</span>
            </h3>
            <p className="text-xs text-outline mt-0.5">Click any button to download the corresponding deliverable file immediately</p>
          </div>
          <span className="text-[11px] font-mono text-primary font-semibold bg-primary/10 px-2 py-0.5 rounded">
            {projectId || 'Standalone Run'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {/* Download HTML Button */}
          <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0">
                <FileCode className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-on-surface">Web Dossier (.html)</span>
                  <span className="px-1.5 py-0.2 rounded bg-teal-100 text-teal-800 text-[9px] font-mono font-bold">INSTANT</span>
                </div>
                <p className="text-[11px] text-outline mt-0.5">Standalone interactive report with search, plots & QC tables</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={downloadingFormat === 'html'}
              className="w-full py-2.5 px-4 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
            >
              {downloadingFormat === 'html' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Preparing HTML...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download HTML Report</span>
                </>
              )}
            </button>
          </div>

          {/* Download PDF Button */}
          <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Printer className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-on-surface">PDF Document (.pdf)</span>
                  <span className="px-1.5 py-0.2 rounded bg-primary/10 text-primary text-[9px] font-mono font-bold">PRINT / SAVE</span>
                </div>
                <p className="text-[11px] text-outline mt-0.5">High-resolution vector document ready for client presentation</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingFormat === 'pdf'}
              className="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-secondary text-white text-xs font-bold flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
            >
              {downloadingFormat === 'pdf' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Preparing PDF...</span>
                </>
              ) : (
                <>
                  <Printer className="w-4 h-4" />
                  <span>Download / Print PDF</span>
                </>
              )}
            </button>
          </div>

          {/* Download Word DOCX Button */}
          <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-on-surface">Microsoft Word (.docx)</span>
                  <span className="px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 text-[9px] font-mono font-bold">EDITABLE</span>
                </div>
                <p className="text-[11px] text-outline mt-0.5">Fully editable formatted Word document with all tables</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadDocx}
              disabled={downloadingFormat === 'docx' || generatingButton === 'interim_docx'}
              className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
            >
              {downloadingFormat === 'docx' || generatingButton === 'interim_docx' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Compiling Word DOCX...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Word (.docx)</span>
                </>
              )}
            </button>
          </div>

          {/* Download Wet Lab JSON Button */}
          <div className="p-4 rounded-xl border border-outline-variant/30 bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-on-surface">Wet Lab Data (.json)</span>
                  <span className="px-1.5 py-0.2 rounded bg-purple-100 text-purple-800 text-[9px] font-mono font-bold">RAW DATA</span>
                </div>
                <p className="text-[11px] text-outline mt-0.5">Standardized JSON data payload for downstream bioinformatics parsing</p>
              </div>
            </div>
            <button
              type="button"
              onClick={downloadWetLabJson}
              className="w-full py-2.5 px-4 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-bold flex items-center justify-center gap-2 border border-outline-variant/40 shadow-2xs transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-purple-600" />
              <span>Download Wet Lab JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Server Generated Deliverables Tray (if files exist) */}
      {downloadableFiles.length > 0 && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Compiled Files Ready for Download ({downloadableFiles.length})</span>
            </div>
            <span className="text-[10px] text-emerald-700 font-mono">Storage archived</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {downloadableFiles.map((file, idx) => {
              const fileName = file.name || file.path?.split(/[\\/]/).pop() || 'Deliverable';
              return (
                <a
                  key={idx}
                  href={file.downloadUrl || file.url || '#'}
                  download={fileName}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-lowest hover:bg-emerald-600 hover:text-white text-on-surface border border-emerald-300 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download {fileName}</span>
                  {file.size && <span className="text-[10px] opacity-70 font-mono">({typeof file.size === 'number' ? Math.round(file.size / 1024) + ' KB' : file.size})</span>}
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Pre-flight Verification Checklist */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
          <h3 className="text-xs font-bold text-on-surface uppercase tracking-wider flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-primary" />
            <span>Pre-flight Checklist</span>
          </h3>
          <span className="text-[11px] font-mono text-outline">
            {preFlightIssues.length === 0 ? 'All checks passed' : `${preFlightIssues.length} item(s) to verify`}
          </span>
        </div>

        {/* Readiness Summary Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-xs">
            <span className="text-outline block text-[10px] uppercase font-semibold">Project ID</span>
            <span className="font-mono font-bold text-on-surface truncate block mt-0.5">{projectId || 'Standby'}</span>
          </div>
          <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-xs">
            <span className="text-outline block text-[10px] uppercase font-semibold">Gel Lanes</span>
            <span className="font-semibold text-on-surface block mt-0.5">
              {laneRows.length} mapped {unmappedLanes > 0 && <span className="text-amber-600 font-bold">({unmappedLanes} unassigned)</span>}
            </span>
          </div>
          <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-xs">
            <span className="text-outline block text-[10px] uppercase font-semibold">Qubit Samples</span>
            <span className="font-semibold text-on-surface block mt-0.5">
              {qubitRows.length} samples {failedQc > 0 && <span className="text-error font-bold">({failedQc} failed)</span>}
            </span>
          </div>
          <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-xs">
            <span className="text-outline block text-[10px] uppercase font-semibold">QC Images</span>
            <span className="font-semibold text-on-surface block mt-0.5">
              {selectedGelImage ? 'Gel attached' : 'No gel'} â€¢ {tapestationImages.length} TS
            </span>
          </div>
        </div>

        {/* Pre-flight Warnings list */}
        {preFlightIssues.length > 0 ? (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Pre-flight notice ({preFlightIssues.length})</span>
            </div>
            <ul className="text-xs text-amber-800 space-y-1 pl-6 list-disc">
              {preFlightIssues.map((issue, i) => (
                <li key={i}>{issue.message}</li>
              ))}
            </ul>
            <div className="pt-2 border-t border-amber-300/40 flex items-center gap-2">
              <input
                type="checkbox"
                id="preflight-ignore"
                checked={ignoreWarnings}
                onChange={(e) => setIgnoreWarnings(e.target.checked)}
                className="rounded text-primary focus:ring-primary cursor-pointer accent-primary"
              />
              <label htmlFor="preflight-ignore" className="text-xs text-amber-900 font-medium cursor-pointer">
                I have reviewed these items. Proceed with report generation.
              </label>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-xs text-emerald-800 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Pre-flight checks verified cleanly. All required metrics and media are accounted for.</span>
          </div>
        )}
      </div>

      {/* 5. Combined Batch Generation Option */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-xs text-center space-y-3">
        <h3 className="text-xs font-bold text-outline uppercase tracking-wider">Batch Pipeline Generation</h3>
        <p className="text-xs text-outline max-w-md mx-auto">
          Need to compile and archive multiple formats simultaneously? Select desired formats and trigger a combined run:
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 py-2">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={formatHtml}
              onChange={e => setFormatHtml(e.target.checked)}
              className="accent-primary rounded"
            />
            <span>HTML Dossier</span>
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={formatPdf}
              onChange={e => setFormatPdf(e.target.checked)}
              className="accent-primary rounded"
            />
            <span>PDF Report</span>
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={formatDocx}
              onChange={e => setFormatDocx(e.target.checked)}
              className="accent-primary rounded"
            />
            <span>Word DOCX</span>
          </label>
        </div>

        <button
          type="button"
          onClick={handleGenerateAll}
          disabled={isGenerating || generatingButton !== null || (preFlightIssues.length > 0 && !ignoreWarnings)}
          className={`py-3 px-6 rounded-xl font-bold text-xs shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer ${
            isGenerating || generatingButton !== null
              ? 'bg-slate-400 text-white cursor-not-allowed'
              : preFlightIssues.length > 0 && !ignoreWarnings
              ? 'bg-amber-500 text-white hover:bg-amber-600'
              : 'bg-primary hover:bg-secondary text-white shadow-xs'
          }`}
        >
          {isGenerating || generatingButton !== null ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Processing All Deliverables...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate All Selected Deliverables</span>
            </>
          )}
        </button>

        {/* Alternate A4 Creative Template Testing Button */}
        <div className="pt-4 mt-2 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-on-surface">
              <Sparkles className="w-3.5 h-3.5 text-secondary" />
              <span>Alternate A4 Paged Template</span>
              <span className="px-1.5 py-0.5 rounded bg-secondary/10 text-secondary text-[9px] font-mono font-bold">TEST MODE</span>
            </div>
            <p className="text-[11px] text-outline">
              Compact 3-page fixed A4 layout matching QC report styling. Compiles HTML, PDF & Word (.docx).
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerateAlternateA4}
            disabled={isGenerating || generatingButton !== null}
            className="px-3.5 py-2 rounded-xl border border-primary/40 bg-surface-container-high hover:bg-primary hover:text-white text-primary text-xs font-semibold shadow-2xs transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
          >
            {generatingButton === 'alt_a4' ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Compiling A4...</span>
              </>
            ) : (
              <>
                <FileText className="w-3.5 h-3.5" />
                <span>Generate Alternate A4 (Test)</span>
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
}
