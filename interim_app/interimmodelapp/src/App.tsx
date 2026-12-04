import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, FileText, LayoutDashboard, List, Settings, FileSpreadsheet, Beaker, RotateCcw, RefreshCw, Eye, EyeOff, FileArchive, UploadCloud, FolderOpen, ArrowRight, ArrowLeft } from 'lucide-react';
import * as XLSX from 'xlsx';
import FileManager from './components/FileManager';
import { 
  QubitRow, LaneRow, TapeStationImage, CustomPage, ReportPage, 
  StaticContentTemplate, STATIC_TEMPLATES 
} from './types';
import { 
  pickColumn, fileStem, fileBase, isQubitFilename, isLaneFilename, 
  pickQubitFile, pickLaneFile, classifyAndOrderImages, cn 
} from './utils';

export default function App() {
  const tabsList = ['init', 'project', 'lanes', 'samples', 'static', 'qc', 'preview', 'export', 'archive'] as const;
  type TabType = typeof tabsList[number];

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<TabType>('init');
  const [projectPath, setProjectPath] = useState('');
  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [dragOver, setDragOver] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [generatingButton, setGeneratingButton] = useState<string | null>(null);
  const [generationSuccess, setGenerationSuccess] = useState(false);
  const [downloadableFiles, setDownloadableFiles] = useState<any[]>([]);

  // Project Details
  const [projectId, setProjectId] = useState('');
  const [submittedTo, setSubmittedTo] = useState('Dr. Amit Gupta');
  const [refGenomeLink, setRefGenomeLink] = useState('https://ftp.ncbi.nlm.nih.gov/genomes/all/GCF/');
  const [institution, setInstitution] = useState('Unigenome Bioinformatics Lab');
  const [reportDate, setReportDate] = useState(new Date().toLocaleDateString('en-GB').replace(/\//g, '-'));
  const [serviceType, setServiceType] = useState('Transcriptome Sequencing');
  const [platform, setPlatform] = useState('Illumina Novaseq X Plus');
  const [readLength, setReadLength] = useState('2 X 150 PE');
  const [noOfSamples, setNoOfSamples] = useState('0');
  const [noOfLibrariesPrepared, setNoOfLibrariesPrepared] = useState('0');
  const [samplesPreparedText, setSamplesPreparedText] = useState('');
  const [dataOutput, setDataOutput] = useState('~06GB / Sample');
  const [sampleType, setSampleType] = useState('Leaf');
  const [shippingCondition, setShippingCondition] = useState('Dry Ice');

  // Samples Info
  const [qubitHeaders, setQubitHeaders] = useState<string[]>(['Sample ID', 'Concentration (ng/µl)', 'Volume (µl)', 'Yield (µg)', 'Remarks']);
  const [qubitRows, setQubitRows] = useState<string[][]>([]);

  // Static Content
  const [useStandardTemplate, setUseStandardTemplate] = useState(true);
  const [selectedTemplateId, setSelectedTemplateId] = useState<'kapa' | 'bacteria' | 'hmr' | '16s' | 'wgs'>('kapa');
  const [rnaExtractionHeader, setRnaExtractionHeader] = useState(STATIC_TEMPLATES[0].rnaExtractionHeader);
  const [rnaExtractionMethod, setRnaExtractionMethod] = useState(STATIC_TEMPLATES[0].rnaExtractionContent);
  const [libraryPrepHeader, setLibraryPrepHeader] = useState(STATIC_TEMPLATES[0].libraryPrepHeader);
  const [libraryPrepMethod, setLibraryPrepMethod] = useState(STATIC_TEMPLATES[0].libraryPrepContent);
  const [sequencingHeader, setSequencingHeader] = useState(STATIC_TEMPLATES[0].sequencingHeader);
  const [sequencingMethod, setSequencingMethod] = useState(STATIC_TEMPLATES[0].sequencingContent);
  const [qcDescriptionHeader, setQcDescriptionHeader] = useState(STATIC_TEMPLATES[0].qcDescriptionHeader);
  const [qcDescription, setQcDescription] = useState(STATIC_TEMPLATES[0].qcDescriptionContent);
  const [conclusionHeader, setConclusionHeader] = useState(STATIC_TEMPLATES[0].conclusionHeader);
  const [conclusionSection, setConclusionSection] = useState(STATIC_TEMPLATES[0].conclusionContent);

  const applyTemplate = (tplId: 'kapa' | 'bacteria' | 'hmr' | '16s' | 'wgs') => {
    setSelectedTemplateId(tplId);
    const tpl = STATIC_TEMPLATES.find(t => t.id === tplId);
    if (tpl) {
      setRnaExtractionHeader(tpl.rnaExtractionHeader);
      setRnaExtractionMethod(tpl.rnaExtractionContent);
      setLibraryPrepHeader(tpl.libraryPrepHeader);
      setLibraryPrepMethod(tpl.libraryPrepContent);
      setSequencingHeader(tpl.sequencingHeader);
      setSequencingMethod(tpl.sequencingContent);
      setQcDescriptionHeader(tpl.qcDescriptionHeader);
      setQcDescription(tpl.qcDescriptionContent);
      setConclusionHeader(tpl.conclusionHeader);
      setConclusionSection(tpl.conclusionContent);

      if (tplId === '16s') {
        setServiceType('16s V3-V4 Metagenome Sequencing & Analysis');
        setPlatform('Illumina Miseq');
        setReadLength('2 X 300 bp PE');
        setDataOutput('~0.1 M reads / sample');
        setSampleType('Soil');
      } else if (tplId === 'wgs') {
        setServiceType('Whole Genome Sequencing & Analysis');
        setPlatform('Illumina Novaseq X Plus Platform');
        setSampleType('DNA (Fungus)');
      } else {
        setServiceType('Transcriptome Sequencing');
        setSampleType('Tissue');
      }
    }
  };

  // Images
  const [detectedImages, setDetectedImages] = useState({ rnaQc: [], tapestation: [], bioanalyzer: [], gel: [], qubit: [] } as any);
  const [laneHeaders, setLaneHeaders] = useState<string[]>(['Lane ID', 'Sample Name']);
  const [laneRows, setLaneRows] = useState<string[][]>([]);
  const [selectedGelImage, setSelectedGelImage] = useState('');
  const [selectedGelImage2, setSelectedGelImage2] = useState('');
  const [tapestationImages, setTapestationImages] = useState<TapeStationImage[]>([]);

  // Report structure
  const [reportPages, setReportPages] = useState<ReportPage[]>([
    { id: 'cover', title: '1. Cover Page', hidden: false, type: 'cover' },
    { id: 'project', title: '2. Project details', hidden: false, type: 'project' },
    { id: 'samples', title: '3. QC Quantification', hidden: false, type: 'samples' },
    { id: 'gel', title: '4. Agarose Gel Analysis', hidden: false, type: 'gel' },
    { id: 'tapestation', title: '5. TapeStation Profile', hidden: false, type: 'tapestation' },
    { id: 'conclusions', title: '6. Conclusion', hidden: false, type: 'conclusions' },
  ]);

  const [headerText, setHeaderText] = useState('UNIGENOME BIOTECH - INTERIM REPORT');
  const [footerText, setFooterText] = useState('Page {page} of {total}');

  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    const saved = localStorage.getItem('ngs_project_path');
    if (saved) setProjectPath(saved);
  }, []);

  const resolveImageSrc = (src: string) => {
    if (!src) return '';
    if (src.startsWith('data:') || src.startsWith('blob:') || src.startsWith('http')) return src;
    return `/api/file?path=${encodeURIComponent(src)}&projectPath=${encodeURIComponent(projectPath)}`;
  };

  const handleDirectorySelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setSelectedFiles(files);
      setProjectPath((files[0] as any).webkitRelativePath?.split(/[\\/]/)[0] || 'Selected Folder');
    }
  };

  const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });

  const uploadAndProcessFiles = async (files: File[]) => {
    setLoading(true);
    try {
      const payloadFiles = await Promise.all(files.slice(0, 50).map(async (f: any) => ({
        name: f.name,
        path: f.webkitRelativePath || f.name,
        content: await toBase64(f)
      })));

      const response = await fetch('/api/upload-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ files: payloadFiles })
      });
      const res = await response.json();
      if (res.success) {
        setScanResult(res.scanResult);
        setActiveTab('project');
        showToast('Workspace initialized!', 'success');
      } else {
        showToast(res.error || 'Failed', 'error');
      }
    } catch (err: any) {
      showToast('Error: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleScanFromPath = async (path: string) => {
    setLoading(true);
    try {
      localStorage.setItem('ngs_project_path', path);
      const response = await fetch('/api/scan-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectPath: path })
      });
      const res = await response.json();
      if (res.success) {
        setScanResult(res);
        if (res.wetLabData?.project_id) setProjectId(res.wetLabData.project_id);
        setActiveTab('project');
        showToast('Workspace mapped successfully!', 'success');
      }
    } catch (e: any) {
      showToast('Scan error: ' + e.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const triggerGenerate = async (type: string, format: string) => {
    setGeneratingButton(`${type}_${format}`);
    try {
      const response = await fetch('/api/generate-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectPath, type, format })
      });
      const res = await response.json();
      if (res.success) {
        setGenerationSuccess(true);
        setDownloadableFiles(res.files || []);
        showToast(`Generated ${format.toUpperCase()} report!`, 'success');
      }
    } catch (e) {
      showToast('Generation failed', 'error');
    } finally {
      setTimeout(() => {
        setGeneratingButton(null);
        setGenerationSuccess(false);
      }, 2000);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col font-heading text-slate-900 bg-slate-50 overflow-hidden">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50"
          >
            <div className={cn(
              "px-5 py-3.5   border font-medium flex items-center gap-3 backdrop-blur-md",
              toast.type === 'success' ? 'bg-transparent/90 border-slate-200 text-slate-900' :
              toast.type === 'error' ? 'bg-rose-50/90 border-rose-200 text-rose-800' :
              'bg-blue-50/90 border-blue-200 text-blue-800'
            )}>
              <span className={cn(
                "w-2 h-2 -full ", 
                toast.type === 'success' ? 'bg-emerald-500' : toast.type === 'error' ? 'bg-rose-500' : 'bg-blue-500'
              )}></span>
              {toast.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation */}
      <header className="flex justify-between items-baseline h-16 border-b border-slate-200 shrink-0 z-30 flex items-center justify-between px-6 bg-white">
        <div className="flex items-center gap-3 font-heading text-xl font-bold tracking-tight text-slate-900">
          <Beaker className="w-6 h-6 text-slate-900" />
          Unigenome
        </div>
        
        <nav className="hidden lg:flex items-center gap-8 overflow-x-auto font-sans text-[10px] uppercase tracking-[0.2em] font-semibold">
          {[
            { id: 'init', label: 'Start', icon: FolderOpen },
            { id: 'project', label: 'Project', icon: FileText },
            { id: 'lanes', label: 'Lanes', icon: List },
            { id: 'samples', label: 'Quant', icon: FileSpreadsheet },
            { id: 'static', label: 'Method', icon: Settings },
            { id: 'qc', label: 'Media', icon: Beaker },
            { id: 'preview', label: 'Preview', icon: LayoutDashboard },
            { id: 'export', label: 'Export', icon: CheckCircle2 },
            { id: 'archive', label: 'Archive', icon: FileArchive },
          ].map((step) => {
            const isActive = activeTab === step.id;
            const Icon = step.icon;
            return (
              <button
                key={step.id}
                onClick={() => setActiveTab(step.id as TabType)}
                className={cn(
                  "flex items-center gap-2 hover:opacity-70 transition-opacity",
                  isActive ? "text-slate-900 border-b border-slate-200 pb-1" : "text-slate-600 hover:text-slate-900"
                )}
              >
                <Icon className={cn("w-4 h-4", isActive ? "text-slate-900" : "text-slate-500")} />
                {step.label}
              </button>
            );
          })}
        </nav>
        
        <div className="flex items-center gap-4">
          <span className="font-sans text-[10px] font-medium">
            {projectId ? `PROJ: ${projectId}` : 'No active project'}
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative pb-24 scroll-smooth">
        <div className="max-w-6xl mx-auto space-y-8">
          
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-sans uppercase text-[11px] tracking-[0.3em] text-slate-500 mb-4">Workspace</p>
              <h1 className="text-3xl font-heading text-slate-900">
                {activeTab === 'init' ? 'Project Initialization' :
                 activeTab === 'project' ? 'Project Specifications' :
                 activeTab === 'lanes' ? 'Gel Lane Mapping' :
                 activeTab === 'samples' ? 'Sample Quantification' :
                 activeTab === 'static' ? 'Methodologies' :
                 activeTab === 'qc' ? 'Quality Control Imagery' :
                 activeTab === 'preview' ? 'Report Preview' :
                 activeTab === 'export' ? 'Generate & Export' : 'Report Archive'}
              </h1>
            </div>
            
            {scanResult && activeTab !== 'init' && activeTab !== 'archive' && (
              <button 
                onClick={() => setScanResult(null)}
                className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-2 bg-transparent px-4 py-2 border border-slate-200  "
              >
                <RotateCcw className="w-4 h-4" />
                Reset Workspace
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              
              {/* TAB 1: INITIALIZATION */}
              {activeTab === 'init' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-10 text-center">
                    <div className="w-16 h-16  bg-white rounded-xl border border-slate-200 shadow-sm text-slate-900 flex items-center justify-center mx-auto mb-6 ">
                      <FolderOpen className="w-8 h-8" />
                    </div>
                    <h2 className="text-xl font-heading mb-2">Select a Project Directory</h2>
                    <p className="text-slate-500 max-w-md mx-auto mb-10 text-sm">
                      Connect a folder containing your raw sequencing data, Qubit spreadsheets, and Gel/TapeStation imagery to begin assembling your report.
                    </p>

                    <div
                      className={cn(
                        "relative border-2 border-dashed  p-12 transition-all max-w-2xl mx-auto flex flex-col items-center",
                        dragOver ? "border-slate-500 bg-transparent/50" : "border-slate-200 bg-transparent/50 hover:bg-transparent hover:border-slate-300",
                        loading && "opacity-50 pointer-events-none"
                      )}
                      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={(e) => { e.preventDefault(); setDragOver(false); uploadAndProcessFiles(Array.from(e.dataTransfer.files)); }}
                    >
                      <input
                        type="file" {...({ webkitdirectory: "true", directory: "true", multiple: true } as any)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleDirectorySelect}
                        disabled={loading}
                        title=""
                      />
                      
                      {selectedFiles.length > 0 ? (
                        <div className="space-y-4 pointer-events-none text-center">
                          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                          <div>
                            <p className="text-slate-900 font-medium">Folder Ready</p>
                            <p className="text-slate-500 text-sm mt-1 bg-white rounded-xl border border-slate-200 shadow-sm px-3 py-1   font-mono inline-block">
                              {projectPath}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 pointer-events-none text-center">
                          <UploadCloud className="w-10 h-10 text-slate-500 mx-auto" />
                          <p className="text-slate-900 font-medium">Drag & Drop Folder Here</p>
                          <p className="text-slate-500 text-sm">or click to browse filesystem</p>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
                      <div className="flex-1 w-full flex relative">
                        <input
                          type="text"
                          placeholder="Or paste server path (e.g. /data/run_2309)"
                          value={projectPath}
                          onChange={(e) => setProjectPath(e.target.value)}
                          className="w-full bg-white rounded-xl border border-slate-200 shadow-sm -l-lg px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-slate-200 focus:ring-1 focus:ring-slate-900"
                        />
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="px-4 py-3 bg-transparent border-y border-r border-slate-200 -r-lg text-sm font-medium text-slate-600 hover:bg-slate-200 transition-colors"
                        >
                          Browse
                        </button>
                      </div>
                      <button
                        onClick={() => selectedFiles.length > 0 ? uploadAndProcessFiles(selectedFiles) : handleScanFromPath(projectPath)}
                        disabled={loading || (!projectPath && selectedFiles.length === 0)}
                        className="w-full sm:w-auto px-8 py-3 bg-slate-900 hover:bg-slate-900 text-white  text-sm font-medium transition-colors  disabled:opacity-50 flex items-center justify-center gap-2 shrink-0"
                      >
                        {loading ? (
                          <><RefreshCw className="w-4 h-4 animate-spin" /> Processing...</>
                        ) : 'Initialize Workspace'}
                      </button>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 2: PROJECT INFO */}
              {activeTab === 'project' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                    <h3 className="text-lg font-heading mb-6 border-b border-slate-100 pb-4">General Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                      {[
                        { label: 'Project ID', val: projectId, set: setProjectId },
                        { label: 'Submitted To', val: submittedTo, set: setSubmittedTo },
                        { label: 'Institution', val: institution, set: setInstitution },
                        { label: 'Service Type', val: serviceType, set: setServiceType },
                        { label: 'Platform', val: platform, set: setPlatform },
                        { label: 'Read Length', val: readLength, set: setReadLength },
                        { label: 'No. of Samples', val: noOfSamples, set: setNoOfSamples },
                        { label: 'Data Output Target', val: dataOutput, set: setDataOutput },
                        { label: 'Sample Type', val: sampleType, set: setSampleType },
                      ].map((field, i) => (
                        <div key={i}>
                          <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">{field.label}</label>
                          <input
                            type="text"
                            value={field.val}
                            onChange={(e) => field.set(e.target.value)}
                            className="w-full bg-white rounded-xl border border-slate-200 shadow-sm  px-4 py-2.5 text-sm focus:outline-none focus:bg-transparent focus:ring-2 focus:ring-slate-900/10 focus:border-slate-200 transition-all"
                          />
                        </div>
                      ))}
                      <div className="md:col-span-2 lg:col-span-3">
                        <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Sample IDs (Comma Separated)</label>
                        <textarea
                          value={samplesPreparedText}
                          onChange={(e) => setSamplesPreparedText(e.target.value)}
                          rows={2}
                          className="w-full bg-white rounded-xl border border-slate-200 shadow-sm  px-4 py-3 text-sm focus:outline-none focus:bg-transparent focus:ring-2 focus:ring-slate-900/10 focus:border-slate-200 transition-all"
                          placeholder="S1, S2, WT1, etc."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: LANES */}
              {activeTab === 'lanes' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-transparent/50">
                    <div>
                      <h3 className="text-lg font-heading">Gel Lane Mapping</h3>
                      <p className="text-sm text-slate-500 mt-1">Map physical gel lanes to sample identifiers.</p>
                    </div>
                    <button onClick={() => setLaneRows([...laneRows, [String(laneRows.length + 1), '']])} className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-slate-400 hover:text-slate-900  text-sm font-medium transition-colors ">
                      + Add Row
                    </button>
                  </div>
                  <div className="p-6 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr>
                          {laneHeaders.map((header, colIdx) => (
                            <th key={colIdx} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                              <input
                                type="text"
                                value={header}
                                onChange={(e) => {
                                  const n = [...laneHeaders];
                                  n[colIdx] = e.target.value;
                                  setLaneHeaders(n);
                                }}
                                className="bg-transparent border-none focus:outline-none w-full"
                              />
                            </th>
                          ))}
                          <th className="px-4 py-3 border-b border-slate-200"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {laneRows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-transparent/50 transition-colors">
                            {row.map((cell, colIdx) => (
                              <td key={colIdx} className="px-4 py-2">
                                <input
                                  type="text"
                                  value={cell}
                                  onChange={(e) => {
                                    const n = [...laneRows];
                                    n[rowIdx] = [...n[rowIdx]];
                                    n[rowIdx][colIdx] = e.target.value;
                                    setLaneRows(n);
                                  }}
                                  className="w-full bg-white rounded-xl border border-slate-200 shadow-sm  px-3 py-1.5 text-sm focus:outline-none focus:border-slate-500"
                                />
                              </td>
                            ))}
                            <td className="px-4 py-2 text-right">
                              <button onClick={() => setLaneRows(laneRows.filter((_, i) => i !== rowIdx))} className="text-slate-500 hover:text-red-500 transition-colors text-sm font-medium">Remove</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 4: SAMPLES */}
              {activeTab === 'samples' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-transparent/50">
                    <div>
                      <h3 className="text-lg font-heading">Quantification Data</h3>
                      <p className="text-sm text-slate-500 mt-1">Concentration and yield metrics from Qubit/Nanodrop.</p>
                    </div>
                    <button onClick={() => setQubitRows([...qubitRows, Array(qubitHeaders.length).fill('')])} className="px-4 py-2 bg-slate-900 text-white  text-sm font-medium transition-colors ">
                      + Add Sample
                    </button>
                  </div>
                  <div className="p-6 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr>
                          <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200 w-12 text-center">#</th>
                          {qubitHeaders.map((header, colIdx) => (
                            <th key={colIdx} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                              <input
                                type="text"
                                value={header}
                                onChange={(e) => {
                                  const n = [...qubitHeaders];
                                  n[colIdx] = e.target.value;
                                  setQubitHeaders(n);
                                }}
                                className="bg-transparent border-none focus:outline-none w-full"
                              />
                            </th>
                          ))}
                          <th className="px-4 py-3 border-b border-slate-200"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {qubitRows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-transparent/50 transition-colors">
                            <td className="px-4 py-2 text-center text-xs font-mono text-slate-500">{rowIdx + 1}</td>
                            {row.map((cell, colIdx) => (
                              <td key={colIdx} className="px-4 py-2">
                                <input
                                  type="text"
                                  value={cell}
                                  onChange={(e) => {
                                    const n = [...qubitRows];
                                    n[rowIdx] = [...n[rowIdx]];
                                    n[rowIdx][colIdx] = e.target.value;
                                    setQubitRows(n);
                                  }}
                                  className="w-full bg-white rounded-xl border border-slate-200 shadow-sm  px-3 py-1.5 text-sm focus:outline-none focus:border-slate-500"
                                />
                              </td>
                            ))}
                            <td className="px-4 py-2 text-right">
                              <button onClick={() => setQubitRows(qubitRows.filter((_, i) => i !== rowIdx))} className="text-slate-500 hover:text-red-500 transition-colors text-sm font-medium">Remove</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 5: STATIC */}
              {activeTab === 'static' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {STATIC_TEMPLATES.map(tpl => (
                      <div 
                        key={tpl.id} 
                        onClick={() => applyTemplate(tpl.id as any)}
                        className={cn(
                          "p-6  border transition-all cursor-pointer",
                          selectedTemplateId === tpl.id 
                            ? "bg-transparent border-slate-300 " 
                            : "bg-transparent border-slate-200 hover:border-slate-200 hover:bg-transparent"
                        )}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className={cn("font-medium", selectedTemplateId === tpl.id ? "text-slate-900" : "text-slate-900")}>{tpl.name}</h4>
                          {selectedTemplateId === tpl.id && <CheckCircle2 className="w-5 h-5 text-slate-900 shrink-0" />}
                        </div>
                        <p className={cn("text-xs leading-relaxed", selectedTemplateId === tpl.id ? "text-slate-900/80" : "text-slate-500")}>
                          {tpl.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-8">
                    {[
                      { title: 'RNA Extraction Method', val: rnaExtractionMethod, set: setRnaExtractionMethod },
                      { title: 'Library Preparation', val: libraryPrepMethod, set: setLibraryPrepMethod },
                      { title: 'Cluster Generation & Sequencing', val: sequencingMethod, set: setSequencingMethod },
                      { title: 'Conclusions', val: conclusionSection, set: setConclusionSection }
                    ].map((section, idx) => (
                      <div key={idx}>
                        <label className="block text-sm font-semibold text-slate-900 mb-3">{section.title}</label>
                        <textarea
                          value={section.val}
                          onChange={(e) => section.set(e.target.value)}
                          rows={4}
                          className="w-full bg-white rounded-xl border border-slate-200 shadow-sm  p-4 text-sm text-slate-600 leading-relaxed focus:outline-none focus:bg-transparent focus:ring-2 focus:ring-slate-900/10 focus:border-slate-200 transition-all"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: QC */}
              {activeTab === 'qc' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                    <h3 className="text-lg font-heading mb-6 border-b border-slate-100 pb-4">Gel Imagery</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div>
                        <label className="block text-sm font-medium text-slate-600 mb-2">Primary Gel Image</label>
                        <select 
                          value={selectedGelImage} 
                          onChange={(e) => setSelectedGelImage(e.target.value)}
                          className="w-full bg-white rounded-xl border border-slate-200 shadow-sm  px-4 py-2.5 text-sm mb-4 focus:outline-none focus:border-slate-200"
                        >
                          <option value="">Select image...</option>
                          {(scanResult?.imageFiles || []).map((f: string) => <option key={f} value={f}>{fileBase(f)}</option>)}
                        </select>
                        {selectedGelImage && (
                          <div className="h-48  border border-slate-200 bg-transparent flex items-center justify-center p-2 overflow-hidden ">
                            <img src={resolveImageSrc(selectedGelImage)} className="max-h-full object-contain mix-blend-multiply" alt="Gel 1" />
                          </div>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-600 mb-2">Secondary Gel Image</label>
                        <select 
                          value={selectedGelImage2} 
                          onChange={(e) => setSelectedGelImage2(e.target.value)}
                          className="w-full bg-white rounded-xl border border-slate-200 shadow-sm  px-4 py-2.5 text-sm mb-4 focus:outline-none focus:border-slate-200"
                        >
                          <option value="">Select image...</option>
                          {(scanResult?.imageFiles || []).map((f: string) => <option key={f} value={f}>{fileBase(f)}</option>)}
                        </select>
                        {selectedGelImage2 && (
                          <div className="h-48  border border-slate-200 bg-transparent flex items-center justify-center p-2 overflow-hidden ">
                            <img src={resolveImageSrc(selectedGelImage2)} className="max-h-full object-contain mix-blend-multiply" alt="Gel 2" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 7: PREVIEW */}
              {activeTab === 'preview' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 h-[600px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <LayoutDashboard className="w-12 h-12 text-slate-300 mx-auto" />
                    <h3 className="text-xl font-heading text-slate-900">HTML Preview Disabled in Fast Mode</h3>
                    <p className="text-slate-500 text-sm max-w-md">Proceed to the export tab to generate the final PDF or DOCX using the compiled assets.</p>
                  </div>
                </div>
              )}

              {/* TAB 8: EXPORT */}
              {activeTab === 'export' && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center max-w-3xl mx-auto">
                  <div className="w-20 h-20 -full bg-transparent flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-slate-900" />
                  </div>
                  <h2 className="text-2xl font-heading mb-3 text-slate-900">Generate Final Reports</h2>
                  <p className="text-slate-500 mb-10 max-w-lg mx-auto">
                    Your workspace is fully mapped. Choose a format below to compile the static content, tables, and QC imagery into the final deliverable.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button 
                      onClick={() => triggerGenerate('interim', 'pdf')}
                      disabled={generatingButton !== null}
                      className="px-8 py-4 bg-slate-900 text-white  text-sm font-medium hover:bg-slate-900 transition-colors  flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      {generatingButton === 'interim_pdf' ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                      Generate PDF Report
                    </button>
                    
                    <button 
                      onClick={() => triggerGenerate('interim', 'docx')}
                      disabled={generatingButton !== null}
                      className="px-8 py-4 bg-white rounded-xl border border-slate-200 shadow-sm text-slate-600  text-sm font-medium hover:bg-transparent transition-colors  flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      {generatingButton === 'interim_docx' ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                      Generate DOCX File
                    </button>
                  </div>

                  {downloadableFiles.length > 0 && (
                    <div className="mt-10 p-6 bg-transparent  border border-slate-100 text-left">
                      <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" /> Ready for Download
                      </h4>
                      <div className="space-y-3">
                        {downloadableFiles.map((f, i) => (
                          <a 
                            key={i} 
                            href={f.downloadUrl} 
                            download 
                            className="flex items-center justify-between px-4 py-3 bg-transparent  border border-slate-200 hover:border-slate-300  transition-colors"
                          >
                            <span className="font-medium text-slate-900">{f.path}</span>
                            <span className="text-xs text-slate-600 font-semibold uppercase">Download ↓</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 9: ARCHIVE */}
              {activeTab === 'archive' && (
                <div className="h-[600px]">
                  <FileManager />
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="mt-8 flex justify-between items-center text-[10px] font-sans uppercase tracking-[0.4em] opacity-40 shrink-0 border-t border-slate-200 pt-8">
        <div>
          {tabsList.indexOf(activeTab) > 0 && (
            <button 
              onClick={() => setActiveTab(tabsList[tabsList.indexOf(activeTab) - 1])}
              className="flex items-center gap-2 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Previous Step
            </button>
          )}
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            {tabsList.map((tab, i) => (
              <div key={tab} className={cn("h-1.5 -full transition-all duration-300", activeTab === tab ? "w-6 bg-slate-900" : "w-1.5 bg-slate-200", i < tabsList.indexOf(activeTab) && "bg-indigo-200")} />
            ))}
          </div>
          {tabsList.indexOf(activeTab) < tabsList.length - 1 && (
            <button 
              onClick={() => setActiveTab(tabsList[tabsList.indexOf(activeTab) + 1])}
              className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 font-sans text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>

    </div>
  );
}
