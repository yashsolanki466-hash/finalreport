import React, { useState, useEffect, useMemo, useRef } from 'react';

export interface ArchiveFile {
  name: string;
  ext: string;
  path: string;
  downloadUrl: string;
  previewUrl: string;
  size: string;
  sizeBytes: number;
  date: string;
  mtimeMs: number;
  reportType?: 'interim' | 'qc';
}

export interface ArchiveProject {
  id: string; // unique key: service___ngsId
  service: string;
  ngsId: string;
  files: ArchiveFile[];
  fileCount: number;
  formats: string[];
  latestDate: string;
  latestMtimeMs: number;
  totalSizeBytes: number;
  totalSize: string;
  reportType?: 'interim' | 'qc' | 'both';
}

export type ServiceCategory = 
  | 'All Services'
  | 'RNA & Transcriptome'
  | 'Whole Genome (WGS)'
  | 'Whole Exome (WES)'
  | '16S & ITS Metagenome'
  | 'Microbial & Viral'
  | 'Mitochondrial'
  | 'Other Services';

export function getCategoryForService(service: string): ServiceCategory {
  const s = service.toLowerCase();
  if (s.includes('bacterial') || s.includes('becterial') || s.includes('viral') || s.includes('microb')) {
    return 'Microbial & Viral';
  }
  if (s.includes('16s') || s.includes('its') || s.includes('metagenome') || s.includes('metagnome')) {
    return '16S & ITS Metagenome';
  }
  if (s.includes('exome') || s.includes('wes')) {
    return 'Whole Exome (WES)';
  }
  if (s.includes('rna') || s.includes('transcriptome') || s.includes('mrna') || s.includes('mirna')) {
    return 'RNA & Transcriptome';
  }
  if (s.includes('genome') && !s.includes('mitochondrial')) {
    return 'Whole Genome (WGS)';
  }
  if (s.includes('mitochondrial')) {
    return 'Mitochondrial';
  }
  return 'Other Services';
}

export function cleanServiceName(service: string): string {
  return service
    .replace(/___/g, ' & ')
    .replace(/__/g, ' - ')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getProjectReportType(project: ArchiveProject): 'interim' | 'qc' | 'both' {
  if (project.reportType) return project.reportType;
  const hasQc = project.files.some(f => 
    f.reportType === 'qc' || 
    f.name?.toLowerCase().includes('_qc_') || 
    f.name?.toLowerCase().includes('qc_report') ||
    f.path?.includes('qc_reports')
  );
  const hasInterim = project.files.some(f => 
    f.reportType === 'interim' || 
    f.name?.toLowerCase().includes('_interim_') || 
    f.name?.toLowerCase().includes('interim_report') ||
    f.path?.includes('interim_reports')
  );
  if (hasQc && hasInterim) return 'both';
  if (hasQc) return 'qc';
  return 'interim';
}

export function getCategoryBadge(category: ServiceCategory) {
  switch (category) {
    case 'RNA & Transcriptome':
      return {
        badge: 'bg-tertiary-fixed text-on-tertiary-fixed border border-tertiary-fixed-dim/60',
        dot: 'bg-tertiary',
        activeBtn: 'bg-tertiary-fixed text-on-tertiary-fixed shadow-sm font-semibold',
        countPill: 'bg-tertiary-fixed-dim text-on-tertiary-fixed font-bold',
        icon: 'biotech'
      };
    case 'Whole Genome (WGS)':
      return {
        badge: 'bg-secondary-fixed text-on-secondary-fixed border border-secondary-fixed-dim/60',
        dot: 'bg-secondary',
        activeBtn: 'bg-secondary-fixed text-on-secondary-fixed shadow-sm font-semibold',
        countPill: 'bg-secondary-fixed-dim text-on-secondary-fixed font-bold',
        icon: 'strikethrough_s'
      };
    case 'Whole Exome (WES)':
      return {
        badge: 'bg-amber-100 text-amber-900 border border-amber-200/80',
        dot: 'bg-amber-500',
        activeBtn: 'bg-amber-100 text-amber-900 shadow-sm font-semibold',
        countPill: 'bg-amber-200 text-amber-900 font-bold',
        icon: 'hub'
      };
    case '16S & ITS Metagenome':
      return {
        badge: 'bg-teal-100 text-teal-800 border border-teal-200/80',
        dot: 'bg-teal-500',
        activeBtn: 'bg-teal-100 text-teal-800 shadow-sm font-semibold',
        countPill: 'bg-teal-200 text-teal-800 font-bold',
        icon: 'coronavirus'
      };
    case 'Microbial & Viral':
      return {
        badge: 'bg-surface-variant text-on-surface border border-outline-variant/40',
        dot: 'bg-outline',
        activeBtn: 'bg-surface-variant text-on-surface shadow-sm font-semibold',
        countPill: 'bg-surface-container-high text-on-surface font-bold',
        icon: 'pest_control'
      };
    case 'Mitochondrial':
      return {
        badge: 'bg-error-container text-on-error-container border border-error/20',
        dot: 'bg-error',
        activeBtn: 'bg-error-container text-on-error-container shadow-sm font-semibold',
        countPill: 'bg-error text-on-error font-bold',
        icon: 'bubble_chart'
      };
    default:
      return {
        badge: 'bg-surface-container-high text-on-surface-variant border border-outline-variant/40',
        dot: 'bg-outline',
        activeBtn: 'bg-primary text-white shadow-xs font-semibold',
        countPill: 'bg-white/20 text-white font-bold',
        icon: 'folder_zip'
      };
  }
}

export default function FileManager() {
  const [archive, setArchive] = useState<ArchiveProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [reportTypeFilter, setReportTypeFilter] = useState<'all' | 'interim' | 'qc'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All Services');
  const [selectedSpecificService, setSelectedSpecificService] = useState<string>('all');
  const [formatFilter, setFormatFilter] = useState<'all' | 'PDF' | 'HTML' | 'DOCX'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'id-asc' | 'id-desc' | 'files'>('newest');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const moreFiltersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreFiltersRef.current && !moreFiltersRef.current.contains(e.target as Node)) {
        setShowMoreFilters(false);
      }
    };
    if (showMoreFilters) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMoreFilters]);

  const activeFilterCount = (formatFilter !== 'all' ? 1 : 0) +
    (selectedSpecificService !== 'all' ? 1 : 0) +
    (sortBy !== 'newest' ? 1 : 0) +
    (reportTypeFilter !== 'all' ? 1 : 0);
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Drill-down selected project
  const [selectedProject, setSelectedProject] = useState<ArchiveProject | null>(null);

  // In-app HTML / PDF Report preview modal
  const [previewModal, setPreviewModal] = useState<{ url: string; title: string; project: string } | null>(null);

  // Keyboard shortcut Ctrl+K / Cmd+K to jump to search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const fetchArchive = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/archive/interim');
      const data = await res.json();
      if (data.success && Array.isArray(data.archive)) {
        const normalized: ArchiveProject[] = data.archive.map((p: any) => {
          const files: ArchiveFile[] = (p.files || []).map((f: any) => {
            const isQcFile = f.reportType === 'qc' || 
              f.name?.toLowerCase().includes('_qc_') || 
              f.name?.toLowerCase().includes('qc_report') || 
              f.path?.includes('qc_reports');
            const fileReportType: 'interim' | 'qc' = isQcFile ? 'qc' : 'interim';

            return {
              name: f.name || 'unnamed',
              ext: (f.name?.split('.').pop() || 'file').toUpperCase(),
              path: f.path || '',
              downloadUrl: f.downloadUrl || `/api/download-report?path=${encodeURIComponent(f.path || '')}`,
              previewUrl: f.previewUrl || `/api/download-report?inline=1&path=${encodeURIComponent(f.path || '')}`,
              size: f.size || 'N/A',
              sizeBytes: f.sizeBytes || 0,
              date: f.date || 'N/A',
              mtimeMs: f.mtimeMs || 0,
              reportType: fileReportType
            };
          });

          const formats = Array.from(new Set(files.map(f => f.ext)));
          const totalSizeBytes = files.reduce((acc, f) => acc + (f.sizeBytes || 0), 0);
          
          let totalSizeStr = '';
          if (totalSizeBytes > 1024 * 1024) {
            totalSizeStr = (totalSizeBytes / (1024 * 1024)).toFixed(1) + ' MB';
          } else if (totalSizeBytes > 1024) {
            totalSizeStr = Math.round(totalSizeBytes / 1024) + ' KB';
          } else {
            totalSizeStr = totalSizeBytes + ' B';
          }

          const latestMtimeMs = p.latestMtimeMs || Math.max(0, ...files.map(f => f.mtimeMs));
          const latestDate = p.latestDate || (latestMtimeMs > 0 ? new Date(latestMtimeMs).toISOString().slice(0, 16).replace('T', ' ') : 'N/A');

          const hasQc = files.some(f => f.reportType === 'qc') || p.reportType === 'qc' || p.service?.toLowerCase().includes('qc');
          const hasInterim = files.some(f => f.reportType === 'interim') || p.reportType === 'interim';
          const projReportType: 'interim' | 'qc' | 'both' = p.reportType || (
            hasQc && hasInterim ? 'both' : (hasQc ? 'qc' : 'interim')
          );

          return {
            id: p.id || `${p.service}___${p.ngsId}`,
            service: p.service || 'Unknown Service',
            ngsId: p.ngsId || 'Unknown ID',
            files,
            fileCount: files.length,
            formats,
            reportType: projReportType,
            latestDate,
            latestMtimeMs,
            totalSizeBytes,
            totalSize: totalSizeStr
          };
        });

        setArchive(normalized);

        if (selectedProject) {
          const updated = normalized.find(p => p.id === selectedProject.id);
          setSelectedProject(updated || null);
        }
      }
    } catch (err: any) {
      console.error('Failed to load archive:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArchive();
  }, []);

  // Compute report type counts across all projects
  const reportTypeCounts = useMemo(() => {
    let interim = 0;
    let qc = 0;
    archive.forEach(p => {
      const rt = getProjectReportType(p);
      if (rt === 'interim' || rt === 'both') interim++;
      if (rt === 'qc' || rt === 'both') qc++;
    });
    return { all: archive.length, interim, qc };
  }, [archive]);

  // Base projects filtered by selected report type (All, Interim, or QC)
  const projectsForReportType = useMemo(() => {
    if (reportTypeFilter === 'all') return archive;
    return archive.filter(p => {
      const rt = getProjectReportType(p);
      return rt === reportTypeFilter || rt === 'both';
    });
  }, [archive, reportTypeFilter]);

  // Compute category statistics based on active report type selection
  const categoryStats = useMemo(() => {
    const stats: Record<string, number> = {
      'All Services': projectsForReportType.length,
      'RNA & Transcriptome': 0,
      'Whole Genome (WGS)': 0,
      'Whole Exome (WES)': 0,
      '16S & ITS Metagenome': 0,
      'Microbial & Viral': 0,
      'Mitochondrial': 0,
      'Other Services': 0,
    };

    projectsForReportType.forEach(p => {
      const cat = getCategoryForService(p.service);
      if (stats[cat] !== undefined) {
        stats[cat]++;
      } else {
        stats['Other Services']++;
      }
    });

    return stats;
  }, [projectsForReportType]);

  // Compute format counts based on active report type selection
  const formatCounts = useMemo(() => {
    const counts = { PDF: 0, HTML: 0, DOCX: 0 };
    projectsForReportType.forEach(p => {
      p.files.forEach(f => {
        if (f.ext === 'PDF') counts.PDF++;
        if (f.ext === 'HTML') counts.HTML++;
        if (f.ext === 'DOCX') counts.DOCX++;
      });
    });
    return counts;
  }, [projectsForReportType]);

  // Unique service folder names present in projectsForReportType
  const uniqueServices = useMemo(() => {
    const map = new Map<string, { raw: string; clean: string; count: number; category: ServiceCategory }>();
    projectsForReportType.forEach(p => {
      const existing = map.get(p.service);
      if (existing) {
        existing.count++;
      } else {
        map.set(p.service, {
          raw: p.service,
          clean: cleanServiceName(p.service),
          count: 1,
          category: getCategoryForService(p.service)
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.clean.localeCompare(b.clean));
  }, [projectsForReportType]);

  // Overall deliverable count & total size string
  const totalDeliverablesCount = useMemo(() => {
    return projectsForReportType.reduce((acc, p) => acc + p.fileCount, 0);
  }, [projectsForReportType]);

  const totalStorageStr = useMemo(() => {
    const totalBytes = projectsForReportType.reduce((acc, p) => acc + p.totalSizeBytes, 0);
    if (totalBytes > 1024 * 1024 * 1024) {
      return (totalBytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
    } else if (totalBytes > 1024 * 1024) {
      return (totalBytes / (1024 * 1024)).toFixed(1) + ' MB';
    } else if (totalBytes > 1024) {
      return Math.round(totalBytes / 1024) + ' KB';
    }
    return totalBytes + ' B';
  }, [projectsForReportType]);

  // Filtered & Sorted Projects
  const filteredProjects = useMemo(() => {
    let result = [...projectsForReportType];

    // 1. Service Category Filter
    if (selectedCategory !== 'All Services') {
      result = result.filter(p => getCategoryForService(p.service) === selectedCategory);
    }

    // 2. Specific Service Subdirectory Filter
    if (selectedSpecificService !== 'all') {
      result = result.filter(p => p.service === selectedSpecificService);
    }

    // 3. Format Filter
    if (formatFilter !== 'all') {
      result = result.filter(p => p.formats.includes(formatFilter));
    }

    // 4. Search Query (matches NGS ID, service name, or file names)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p => {
        const matchId = p.ngsId.toLowerCase().includes(q);
        const matchService = cleanServiceName(p.service).toLowerCase().includes(q) || p.service.toLowerCase().includes(q);
        const matchFiles = p.files.some(f => f.name.toLowerCase().includes(q));
        return matchId || matchService || matchFiles;
      });
    }

    // 5. Sorting
    result.sort((a, b) => {
      if (sortBy === 'newest') {
        return (b.latestMtimeMs || 0) - (a.latestMtimeMs || 0);
      }
      if (sortBy === 'oldest') {
        return (a.latestMtimeMs || 0) - (b.latestMtimeMs || 0);
      }
      if (sortBy === 'id-asc') {
        return a.ngsId.localeCompare(b.ngsId, undefined, { numeric: true });
      }
      if (sortBy === 'id-desc') {
        return b.ngsId.localeCompare(a.ngsId, undefined, { numeric: true });
      }
      if (sortBy === 'files') {
        return b.fileCount - a.fileCount;
      }
      return 0;
    });

    return result;
  }, [projectsForReportType, selectedCategory, selectedSpecificService, formatFilter, searchQuery, sortBy]);

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory('All Services');
    setSelectedSpecificService('all');
    setFormatFilter('all');
    setSearchQuery('');
    setReportTypeFilter('all');
  };

  return (
    <div className="w-full h-full flex flex-col bg-surface text-on-surface overflow-hidden select-text font-sans">
      
      {/* Scrollable Container for Entire Report Archive */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">

        {/* 1. PAGE HEADER AREA (matching code.html) */}
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-1">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            {selectedProject ? (
              <button
                onClick={() => setSelectedProject(null)}
                className="w-11 h-11 rounded-xl bg-surface-container-high hover:bg-surface-container text-primary flex items-center justify-center shrink-0 shadow-sm border border-outline-variant/30 transition-colors cursor-pointer"
                title="Back to all projects"
              >
                <span className="material-symbols-outlined text-2xl">arrow_back</span>
              </button>
            ) : (
              <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  folder_special
                </span>
              </div>
            )}

            <div className="flex flex-col min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-bold text-2xl text-on-surface tracking-tight">
                  {selectedProject ? 'Project Deliverables' : 'Report Archive'}
                </h1>
                
                {!selectedProject ? (
                  <div className="flex items-center gap-1.5 ml-1">
                    <span className="px-2 py-0.5 rounded bg-surface-container-high font-mono text-xs font-semibold text-primary">
                      {archive.length} Projects
                    </span>
                    <span className="px-2 py-0.5 rounded bg-surface-container-low font-mono text-xs text-on-surface-variant">
                      {totalDeliverablesCount} Files
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 ml-1">
                    <span className="font-mono text-xs font-bold text-primary bg-primary-fixed px-2 py-0.5 rounded">
                      {selectedProject.ngsId}
                    </span>
                    <span className="text-outline-variant text-xs">•</span>
                    <span className="px-2 py-0.5 rounded bg-surface-container-low font-mono text-xs text-on-surface-variant">
                      {selectedProject.fileCount} Deliverables
                    </span>
                  </div>
                )}
              </div>
              <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                {selectedProject 
                  ? `Clinical sequencing dossiers and run manifests for ${selectedProject.ngsId} (${cleanServiceName(selectedProject.service)})`
                  : 'Search, filter, preview and download clinical sequencing dossiers & run manifests'}
              </p>
            </div>
          </div>

          {/* Quick auxiliary actions */}
          <div className="flex items-center gap-2.5 shrink-0 self-start lg:self-center">
            {selectedProject && (
              <button
                onClick={() => setSelectedProject(null)}
                className="h-9 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-medium text-on-surface flex items-center gap-1.5 shadow-sm border border-outline-variant/30 transition-colors cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-base text-outline">view_cozy</span>
                <span>View All Projects</span>
              </button>
            )}

            <button
              onClick={fetchArchive}
              disabled={loading}
              className="h-9 px-3.5 rounded-lg bg-primary hover:bg-secondary text-xs font-semibold text-white flex items-center gap-1.5 shadow-sm transition-all duration-150 cursor-pointer disabled:opacity-50"
              type="button"
            >
              <span className={`material-symbols-outlined text-base ${loading ? 'animate-spin' : ''}`}>
                cloud_sync
              </span>
              <span>{loading ? 'Syncing...' : 'Sync Storage'}</span>
            </button>
          </div>
        </section>

        {/* 2. TOOLBAR CONTROL PANEL (REPORT TYPE SWITCHER + SEARCH + MORE FILTERS + CATEGORY CHIPS) */}
        {!selectedProject && (
          <section className="bg-surface-container-lowest rounded-xl p-3 shadow-xs border border-outline-variant/30 space-y-3">
            {/* Row 0: Segmented Switcher for Report Types: All / Interim / QC */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2 border-b border-outline-variant/20">
              <div className="inline-flex items-center p-1 rounded-xl bg-surface-container-low border border-outline-variant/30 gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setReportTypeFilter('all');
                    setSelectedCategory('All Services');
                    setSelectedSpecificService('all');
                  }}
                  className={`h-8 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    reportTypeFilter === 'all'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">apps</span>
                  <span>All Reports</span>
                  <span className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] ${
                    reportTypeFilter === 'all' ? 'bg-white/20 text-white font-bold' : 'bg-surface-container-high text-on-surface-variant'
                  }`}>
                    {reportTypeCounts.all}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setReportTypeFilter('interim');
                    setSelectedCategory('All Services');
                    setSelectedSpecificService('all');
                  }}
                  className={`h-8 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    reportTypeFilter === 'interim'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">biotech</span>
                  <span>Interim Reports</span>
                  <span className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] ${
                    reportTypeFilter === 'interim' ? 'bg-white/20 text-white font-bold' : 'bg-surface-container-high text-on-surface-variant'
                  }`}>
                    {reportTypeCounts.interim}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setReportTypeFilter('qc');
                    setSelectedCategory('All Services');
                    setSelectedSpecificService('all');
                  }}
                  className={`h-8 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    reportTypeFilter === 'qc'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">verified</span>
                  <span>QC Reports</span>
                  <span className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] ${
                    reportTypeFilter === 'qc' ? 'bg-white/20 text-white font-bold' : 'bg-surface-container-high text-emerald-700 dark:text-emerald-300 font-bold'
                  }`}>
                    {reportTypeCounts.qc}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-outline">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${reportTypeFilter === 'qc' ? 'bg-emerald-500' : reportTypeFilter === 'interim' ? 'bg-primary' : 'bg-secondary'}`} />
                  <span className="text-on-surface-variant font-medium">
                    {reportTypeFilter === 'all' ? 'All Dossiers & Reports' : reportTypeFilter === 'interim' ? 'Interim Sequencing Dossiers' : 'QC Intake & Sample Check Dossiers'}
                  </span>
                </span>
              </div>
            </div>

            {/* Row 1: Search Box + More Filters Menu + Refresh */}
            <div className="flex items-center gap-3">
              {/* Primary Search Field */}
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-3 top-2 text-base text-outline pointer-events-none">
                  search
                </span>
                <input
                  ref={searchInputRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-14 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-xs focus:outline-none focus:bg-surface-container transition-all border border-outline-variant/30 focus:border-primary"
                  placeholder="Search by NGS ID (e.g. 260207), service, run code... (Ctrl+K)"
                  type="text"
                />
                <kbd className="absolute right-2.5 top-2 font-mono text-[10px] text-outline px-1.5 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/30 shadow-xs select-none">
                  Ctrl+K
                </kbd>
              </div>

              {/* More Filters Popover Menu */}
              <div className="relative shrink-0" ref={moreFiltersRef}>
                <button
                  type="button"
                  onClick={() => setShowMoreFilters(v => !v)}
                  className={`h-9 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
                    activeFilterCount > 0
                      ? 'bg-primary text-white border-primary shadow-xs'
                      : 'bg-surface-container-low hover:bg-surface-container text-on-surface border-outline-variant/30'
                  }`}
                  title="Filter formats, exact service folders, sort order and layout"
                >
                  <span className="material-symbols-outlined text-base">tune</span>
                  <span className="hidden sm:inline">More filters</span>
                  {activeFilterCount > 0 && (
                    <span className="w-4 h-4 rounded-full bg-white text-primary font-bold text-[10px] flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                  <span className="material-symbols-outlined text-sm">expand_more</span>
                </button>

                {showMoreFilters && (
                  <div className="absolute right-0 top-11 z-40 w-72 sm:w-80 p-4 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 space-y-4 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
                      <span className="text-xs font-bold text-on-surface flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-base text-primary">tune</span>
                        <span>Archive Display & Filters</span>
                      </span>
                      {activeFilterCount > 0 && (
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>

                    {/* Report Type Selector in More Filters */}
                    <div>
                      <label className="text-[11px] font-semibold text-outline uppercase tracking-wider block mb-1.5">
                        Report Type
                      </label>
                      <div className="grid grid-cols-3 gap-1 bg-surface-container-low p-1 rounded-lg text-center text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setReportTypeFilter('all');
                            setSelectedCategory('All Services');
                            setSelectedSpecificService('all');
                          }}
                          className={`py-1 rounded font-medium transition-colors cursor-pointer ${
                            reportTypeFilter === 'all'
                              ? 'bg-primary text-white shadow-2xs font-semibold'
                              : 'text-on-surface hover:text-primary'
                          }`}
                        >
                          All ({reportTypeCounts.all})
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setReportTypeFilter('interim');
                            setSelectedCategory('All Services');
                            setSelectedSpecificService('all');
                          }}
                          className={`py-1 rounded font-medium transition-colors cursor-pointer ${
                            reportTypeFilter === 'interim'
                              ? 'bg-primary text-white shadow-2xs font-semibold'
                              : 'text-on-surface hover:text-primary'
                          }`}
                        >
                          Interim ({reportTypeCounts.interim})
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setReportTypeFilter('qc');
                            setSelectedCategory('All Services');
                            setSelectedSpecificService('all');
                          }}
                          className={`py-1 rounded font-medium transition-colors cursor-pointer ${
                            reportTypeFilter === 'qc'
                              ? 'bg-emerald-600 text-white shadow-2xs font-semibold'
                              : 'text-on-surface hover:text-emerald-600'
                          }`}
                        >
                          QC ({reportTypeCounts.qc})
                        </button>
                      </div>
                    </div>

                    {/* Format Filter */}
                    <div>
                      <label className="text-[11px] font-semibold text-outline uppercase tracking-wider block mb-1.5">
                        Format
                      </label>
                      <div className="grid grid-cols-4 gap-1 bg-surface-container-low p-1 rounded-lg text-center text-xs">
                        {(['all', 'PDF', 'HTML', 'DOCX'] as const).map(fmt => (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setFormatFilter(fmt)}
                            className={`py-1 rounded font-medium transition-colors cursor-pointer ${
                              formatFilter === fmt
                                ? 'bg-primary text-white shadow-2xs font-semibold'
                                : 'text-on-surface hover:text-primary'
                            }`}
                          >
                            {fmt === 'all' ? 'All' : fmt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Specific Service / Subfolder */}
                    <div>
                      <label className="text-[11px] font-semibold text-outline uppercase tracking-wider block mb-1.5">
                        Specific Subfolder
                      </label>
                      <select
                        value={selectedSpecificService}
                        onChange={e => setSelectedSpecificService(e.target.value)}
                        className="w-full h-8 px-2.5 rounded-lg bg-surface-container-low text-xs text-on-surface border border-outline-variant/30 focus:outline-none appearance-none cursor-pointer"
                      >
                        <option value="all">All subfolders ({uniqueServices.length})</option>
                        {uniqueServices
                          .filter(s => selectedCategory === 'All Services' || s.category === selectedCategory)
                          .map(s => (
                            <option key={s.raw} value={s.raw}>
                              {s.clean} ({s.count})
                            </option>
                          ))}
                      </select>
                    </div>

                    {/* Sort Order */}
                    <div>
                      <label className="text-[11px] font-semibold text-outline uppercase tracking-wider block mb-1.5">
                        Sort Order
                      </label>
                      <select
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value as any)}
                        className="w-full h-8 px-2.5 rounded-lg bg-surface-container-low text-xs text-on-surface border border-outline-variant/30 focus:outline-none appearance-none cursor-pointer"
                      >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="id-asc">Project ID A → Z</option>
                        <option value="id-desc">Project ID Z → A</option>
                        <option value="files">Most Files</option>
                      </select>
                    </div>

                    {/* Layout View Toggle */}
                    <div className="pt-2 border-t border-outline-variant/20 flex items-center justify-between">
                      <span className="text-xs text-on-surface font-medium">Layout:</span>
                      <div className="flex items-center gap-1 bg-surface-container-low p-0.5 rounded-lg">
                        <button
                          type="button"
                          onClick={() => setViewMode('grid')}
                          className={`px-2.5 py-1 rounded text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                            viewMode === 'grid' ? 'bg-primary text-white font-semibold shadow-2xs' : 'text-on-surface'
                          }`}
                        >
                          <span className="material-symbols-outlined text-sm">grid_view</span>
                          <span>Grid</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode('list')}
                          className={`px-2.5 py-1 rounded text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                            viewMode === 'list' ? 'bg-primary text-white font-semibold shadow-2xs' : 'text-on-surface'
                          }`}
                        >
                          <span className="material-symbols-outlined text-sm">table_rows</span>
                          <span>Table</span>
                        </button>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-outline-variant/20 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setShowMoreFilters(false)}
                        className="text-xs font-semibold text-primary px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Refresh Button */}
              <button
                onClick={fetchArchive}
                disabled={loading}
                className="w-9 h-9 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50 shrink-0 border border-outline-variant/30"
                title="Refresh Storage"
                type="button"
              >
                <span className={`material-symbols-outlined text-base ${loading ? 'animate-spin text-primary' : ''}`}>
                  refresh
                </span>
              </button>
            </div>

            {/* Row 2: Service Category Chips (One clean row) */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-outline-variant/20">
              {(
                [
                  'All Services',
                  'RNA & Transcriptome',
                  'Whole Genome (WGS)',
                  'Whole Exome (WES)',
                  '16S & ITS Metagenome',
                  'Microbial & Viral',
                  'Mitochondrial',
                  'Other Services'
                ] as ServiceCategory[]
              ).map(cat => {
                const count = categoryStats[cat] || 0;
                const isSelected = selectedCategory === cat;
                const badgeStyle = getCategoryBadge(cat);

                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedSpecificService('all');
                    }}
                    className={`h-7 px-2.5 rounded-lg text-xs flex items-center gap-1.5 shrink-0 transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? badgeStyle.activeBtn
                        : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                    type="button"
                  >
                    {cat !== 'All Services' && (
                      <span className={`w-1.5 h-1.5 rounded-full ${badgeStyle.dot}`} />
                    )}
                    <span>{cat}</span>
                    <span className={`px-1 rounded text-[10px] ${
                      isSelected ? badgeStyle.countPill : 'opacity-60'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* 3. SUMMARY STRIP / APPLIED CONSTRAINTS */}
        {!selectedProject && (
          <section className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 rounded-lg bg-surface-container-low text-on-surface">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-on-surface-variant">
                Showing <span className="font-semibold text-on-surface">{filteredProjects.length}</span> of{' '}
                <span className="font-semibold text-on-surface">{projectsForReportType.length}</span> {reportTypeFilter === 'qc' ? 'QC dossiers' : reportTypeFilter === 'interim' ? 'interim dossiers' : 'dossiers'}
              </span>

              {reportTypeFilter !== 'all' && (
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-mono text-xs font-semibold shadow-xs">
                  <span className={`w-1.5 h-1.5 rounded-full ${reportTypeFilter === 'qc' ? 'bg-emerald-500' : 'bg-primary'}`} />
                  <span>{reportTypeFilter === 'qc' ? 'QC Reports' : 'Interim Reports'}</span>
                  <button
                    onClick={() => {
                      setReportTypeFilter('all');
                      setSelectedCategory('All Services');
                      setSelectedSpecificService('all');
                    }}
                    aria-label="Dismiss report type filter"
                    className="hover:text-error ml-0.5 flex items-center cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </div>
              )}

              {selectedCategory !== 'All Services' && (
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-lowest text-tertiary font-mono text-xs font-semibold shadow-xs">
                  <span>{selectedCategory}</span>
                  <button
                    onClick={() => setSelectedCategory('All Services')}
                    aria-label="Dismiss category filter"
                    className="hover:text-error ml-0.5 flex items-center cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </div>
              )}

              {selectedSpecificService !== 'all' && (
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface-variant font-mono text-xs shadow-xs">
                  <span>Folder: {cleanServiceName(selectedSpecificService)}</span>
                  <button
                    onClick={() => setSelectedSpecificService('all')}
                    aria-label="Dismiss folder filter"
                    className="hover:text-error ml-0.5 flex items-center cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </div>
              )}

              {searchQuery && (
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-mono text-xs shadow-xs">
                  <span>"{searchQuery}"</span>
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Dismiss search filter"
                    className="hover:text-error ml-0.5 flex items-center cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </div>
              )}

              {formatFilter !== 'all' && (
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-lowest text-primary font-mono text-xs font-semibold shadow-xs">
                  <span>Format: {formatFilter}</span>
                  <button
                    onClick={() => setFormatFilter('all')}
                    aria-label="Dismiss format filter"
                    className="hover:text-error ml-0.5 flex items-center cursor-pointer"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 text-on-surface-variant font-mono text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span>Storage: {totalDeliverablesCount} Files ({totalStorageStr})</span>
              </span>
              <span className="hidden sm:inline opacity-40">•</span>
              <span className="hidden sm:inline">Preserved safely</span>
            </div>
          </section>
        )}

        {/* 4. MAIN CONTENT AREA */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-80 text-on-surface-variant">
            <span className="material-symbols-outlined text-4xl animate-spin text-primary mb-3">
              sync
            </span>
            <p className="font-semibold text-on-surface text-sm">Scanning interim report archive...</p>
            <p className="text-xs text-on-surface-variant mt-1">Reading projects and deliverables safely from storage</p>
          </div>
        ) : selectedProject ? (
          /* ============================================================== */
          /* PROJECT DETAIL VIEW                                            */
          /* ============================================================== */
          <div className="max-w-6xl mx-auto flex flex-col gap-5 py-2">
            
            {/* Project Header Banner */}
            <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-xl bg-surface-container-high flex items-center justify-center text-primary shrink-0 shadow-xs">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {getCategoryBadge(getCategoryForService(selectedProject.service)).icon}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <h2 className="text-2xl font-bold text-on-surface tracking-tight font-mono">
                      {selectedProject.ngsId}
                    </h2>
                    {(() => {
                      const cat = getCategoryForService(selectedProject.service);
                      const style = getCategoryBadge(cat);
                      const pType = getProjectReportType(selectedProject);
                      return (
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${style.badge}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                            {cat}
                          </span>
                          {pType === 'qc' ? (
                            <span className="px-2 py-0.5 rounded-full font-mono text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              QC Report
                            </span>
                          ) : pType === 'both' ? (
                            <span className="px-2 py-0.5 rounded-full font-mono text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                              Interim & QC
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full font-mono text-xs font-semibold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
                              Interim Report
                            </span>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                  <p className="text-sm font-medium text-on-surface">
                    {cleanServiceName(selectedProject.service)}
                  </p>
                  <p className="text-xs text-outline font-mono mt-0.5">
                    Storage: {selectedProject.files[0]?.path ? selectedProject.files[0].path.split('/').slice(0, -1).join('/') : `storage/interim_reports/${selectedProject.service}/${selectedProject.ngsId}`}
                  </p>
                </div>
              </div>

              {/* Stats Box */}
              <div className="flex items-center gap-4 bg-surface-container-low px-4 py-3 rounded-xl border border-outline-variant/30 text-xs">
                <div>
                  <span className="text-outline block text-[10px] font-mono font-semibold uppercase">Deliverables</span>
                  <span className="font-bold text-on-surface text-sm font-mono">{selectedProject.fileCount} Files</span>
                </div>
                <div className="w-px h-8 bg-outline-variant/30" />
                <div>
                  <span className="text-outline block text-[10px] font-mono font-semibold uppercase">Total Size</span>
                  <span className="font-bold text-on-surface text-sm font-mono">{selectedProject.totalSize}</span>
                </div>
                <div className="w-px h-8 bg-outline-variant/30" />
                <div>
                  <span className="text-outline block text-[10px] font-mono font-semibold uppercase">Updated</span>
                  <span className="font-bold text-on-surface text-sm font-mono">{selectedProject.latestDate}</span>
                </div>
              </div>
            </div>

            {/* Deliverables Cards Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-primary">description</span>
                  <span>Available Dossiers & Reports ({selectedProject.files.length})</span>
                </h3>
                <span className="text-xs text-on-surface-variant font-mono">Preserved untouched on disk</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedProject.files.map((file, idx) => {
                  const ext = file.ext;
                  const isHtml = ext === 'HTML';
                  const isPdf = ext === 'PDF';
                  const isDocx = ext === 'DOCX';
                  const isJson = ext === 'JSON';

                  return (
                    <div
                      key={idx}
                      className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/30 shadow-xs hover:shadow-md hover:border-primary/40 transition-all flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                          isPdf ? 'bg-error-container text-on-error-container' :
                          isDocx ? 'bg-surface-container-high text-primary' :
                          isHtml ? 'bg-secondary-fixed text-on-secondary-fixed' :
                          isJson ? 'bg-tertiary-fixed text-on-tertiary-fixed' :
                          'bg-surface-container-low text-on-surface-variant'
                        }`}>
                          <span className="material-symbols-outlined text-2xl">
                            {isPdf ? 'picture_as_pdf' : isHtml ? 'code' : isDocx ? 'description' : 'data_object'}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase ${
                              isPdf ? 'bg-error-container text-on-error-container' :
                              isDocx ? 'bg-surface-container-low text-on-surface-variant' :
                              isHtml ? 'bg-surface-container-high text-on-surface' :
                              'bg-tertiary-fixed text-on-tertiary-fixed'
                            }`}>
                              {ext}
                            </span>
                            {file.reportType === 'qc' ? (
                              <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                                QC
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
                                Interim
                              </span>
                            )}
                            <span className="font-mono text-xs text-outline">{file.size}</span>
                          </div>
                          
                          <p className="font-bold text-on-surface text-sm truncate mt-1" title={file.name}>
                            {file.name}
                          </p>
                          <p className="text-[11px] text-outline flex items-center gap-1 mt-0.5 font-mono">
                            <span className="material-symbols-outlined text-xs">schedule</span>
                            <span>{file.date}</span>
                          </p>
                        </div>
                      </div>

                      {/* Action Buttons: Preview + Solid High Contrast Download */}
                      <div className="flex items-center gap-2 pt-2 border-t border-outline-variant/20">
                        {isHtml && (
                          <button
                            onClick={() => setPreviewModal({
                              url: file.previewUrl,
                              title: file.name,
                              project: selectedProject.ngsId
                            })}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                            type="button"
                          >
                            <span className="material-symbols-outlined text-sm">visibility</span>
                            <span>Preview</span>
                          </button>
                        )}

                        {isPdf && (
                          <a
                            href={file.previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">open_in_new</span>
                            <span>Open PDF</span>
                          </a>
                        )}

                        {/* STUNNING, HIGH CONTRAST DOWNLOAD BUTTON */}
                        <a
                          href={file.downloadUrl}
                          download={file.name}
                          
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">download</span>
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : filteredProjects.length === 0 ? (
          /* ============================================================== */
          /* EMPTY STATE                                                    */
          /* ============================================================== */
          <div className="flex flex-col items-center justify-center h-80 text-center">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-center text-outline mb-3 border border-outline-variant/30">
              <span className="material-symbols-outlined text-3xl text-primary">folder_off</span>
            </div>
            <h3 className="font-bold text-on-surface text-base">No Matching Reports Found</h3>
            <p className="text-on-surface-variant text-xs max-w-sm mt-1">
              No interim report projects match your search query or selected service category.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 bg-primary hover:bg-primary-container text-on-primary text-xs font-bold rounded-xl shadow-sm transition-all cursor-pointer"
              type="button"
            >
              Reset All Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* ============================================================== */
          /* GRID VIEW (PROJECT ID, SERVICE, LAST UPDATED, OPEN LATEST PDF) */
          /* ============================================================== */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
            {filteredProjects.map(project => {
              const category = getCategoryForService(project.service);
              const badgeStyle = getCategoryBadge(category);
              const latestPdf = project.files.filter(f => f.ext === 'PDF').sort((a, b) => b.mtimeMs - a.mtimeMs)[0];
              const latestHtml = project.files.filter(f => f.ext === 'HTML').sort((a, b) => b.mtimeMs - a.mtimeMs)[0];

              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group relative flex flex-col justify-between rounded-xl bg-surface-container-lowest p-4 shadow-xs hover:shadow-md transition-all duration-200 border border-outline-variant/30 hover:border-secondary/60 cursor-pointer"
                >
                  <div className="space-y-3">
                    {/* Top Row: Category Pill Badge + Report Type Badge + Date */}
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                        <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-semibold ${badgeStyle.badge}`}>
                          {category}
                        </span>
                        {(() => {
                          const pType = getProjectReportType(project);
                          if (pType === 'qc') {
                            return (
                              <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                QC
                              </span>
                            );
                          }
                          if (pType === 'both') {
                            return (
                              <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                Interim & QC
                              </span>
                            );
                          }
                          return (
                            <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
                              Interim
                            </span>
                          );
                        })()}
                      </div>
                      <span className="font-mono text-[11px] text-on-surface-variant shrink-0">
                        {project.latestDate.split(' ')[0]}
                      </span>
                    </div>

                    {/* Main Identity: Biotech Icon + NGS ID + Service Name */}
                    <div className="flex items-start gap-2.5 pt-1">
                      <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:text-secondary group-hover:bg-secondary/10 shrink-0 transition-colors">
                        <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                          {badgeStyle.icon}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-base font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors truncate">
                          {project.ngsId}
                        </div>
                        <div className="text-xs text-on-surface-variant font-medium line-clamp-1">
                          {cleanServiceName(project.service)}
                        </div>
                      </div>
                    </div>

                    {/* Meta info: Last updated & file count */}
                    <div className="flex items-center justify-between text-[11px] text-outline font-mono pt-1">
                      <span>Updated: {project.latestDate.split(' ')[0]}</span>
                      <span>{project.fileCount} {project.fileCount === 1 ? 'file' : 'files'}</span>
                    </div>
                  </div>

                  {/* Card Actions: Open latest PDF button (Primary) */}
                  <div className="pt-3 mt-3 border-t border-outline-variant/20 flex flex-col gap-2" onClick={e => e.stopPropagation()}>
                    {latestPdf ? (
                      <button
                        type="button"
                        onClick={() => setPreviewModal({
                          url: latestPdf.previewUrl,
                          title: latestPdf.name,
                          project: project.ngsId
                        })}
                        className="w-full py-2 px-3 rounded-lg bg-primary hover:bg-secondary text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-all duration-150 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                        <span>Open latest PDF</span>
                      </button>
                    ) : latestHtml ? (
                      <button
                        type="button"
                        onClick={() => setPreviewModal({
                          url: latestHtml.previewUrl,
                          title: latestHtml.name,
                          project: project.ngsId
                        })}
                        className="w-full py-2 px-3 rounded-lg bg-surface-container-low hover:bg-primary-container text-on-surface hover:text-primary text-xs font-semibold flex items-center justify-center gap-1.5 border border-outline-variant/30 hover:border-primary/40 transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm text-primary">description</span>
                        <span>Open latest HTML</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-2 px-3 rounded-lg bg-surface-container-low hover:bg-secondary-container text-on-surface hover:text-secondary text-xs font-semibold flex items-center justify-center gap-1.5 border border-outline-variant/30 hover:border-secondary/40 transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">folder_open</span>
                        <span>View Deliverables</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* ============================================================== */
          /* TABLE VIEW                                                     */
          /* ============================================================== */
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-xs overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-mono text-[10px] uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-5 py-3">Project ID</th>
                  <th className="px-5 py-3">Service Category</th>
                  <th className="px-5 py-3">Service Full Name</th>
                  <th className="px-5 py-3">Deliverables</th>
                  <th className="px-5 py-3">Files & Size</th>
                  <th className="px-5 py-3">Last Updated</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {filteredProjects.map(project => {
                  const category = getCategoryForService(project.service);
                  const badgeStyle = getCategoryBadge(category);
                  const hasHtml = project.formats.includes('HTML');
                  const htmlFile = hasHtml ? project.files.find(f => f.ext === 'HTML') : null;

                  return (
                    <tr
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className="hover:bg-surface-container-low/50 cursor-pointer transition-colors group"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-base">
                            {badgeStyle.icon}
                          </span>
                          <span className="font-mono font-bold text-on-surface text-sm group-hover:text-primary transition-colors">
                            {project.ngsId}
                          </span>
                          {(() => {
                            const pType = getProjectReportType(project);
                            if (pType === 'qc') {
                              return (
                                <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                                  QC
                                </span>
                              );
                            }
                            if (pType === 'both') {
                              return (
                                <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                                  Interim & QC
                                </span>
                              );
                            }
                            return (
                              <span className="px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
                                Interim
                              </span>
                            );
                          })()}
                        </div>
                      </td>

                      <td className="px-5 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-[10px] font-semibold ${badgeStyle.badge}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${badgeStyle.dot}`} />
                          {category}
                        </span>
                      </td>

                      <td className="px-5 py-3 max-w-sm">
                        <span className="font-medium text-on-surface truncate block" title={cleanServiceName(project.service)}>
                          {cleanServiceName(project.service)}
                        </span>
                      </td>

                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1">
                          {project.formats.map(fmt => (
                            <span
                              key={fmt}
                              className={`px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold ${
                                fmt === 'PDF' ? 'bg-error-container text-on-error-container' :
                                fmt === 'HTML' ? 'bg-surface-container-high text-on-surface' :
                                fmt === 'DOCX' ? 'bg-surface-container-low text-on-surface-variant' :
                                'bg-tertiary-fixed text-on-tertiary-fixed'
                              }`}
                            >
                              {fmt}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-5 py-3 font-mono">
                        <span className="font-semibold text-on-surface">{project.fileCount} Files</span>
                        <span className="text-outline block text-[11px]">{project.totalSize}</span>
                      </td>

                      <td className="px-5 py-3 font-mono text-[11px] text-on-surface-variant">
                        {project.latestDate}
                      </td>

                      <td className="px-5 py-3 text-right" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          {hasHtml && htmlFile && (
                            <button
                              onClick={() => setPreviewModal({
                                url: htmlFile.previewUrl,
                                title: htmlFile.name,
                                project: project.ngsId
                              })}
                              className="px-2.5 py-1 bg-surface-container-low hover:bg-surface-container text-primary font-semibold rounded-lg text-xs transition-colors cursor-pointer"
                              type="button"
                            >
                              Preview
                            </button>
                          )}

                          <button
                            onClick={() => setSelectedProject(project)}
                            className="px-3 py-1 bg-primary hover:bg-secondary text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer shadow-xs"
                            type="button"
                          >
                            Open
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 5. IN-APP REPORT PREVIEW MODAL */}
      {previewModal && (
        <div className="fixed inset-0 z-50 bg-on-surface/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/40 w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-5 py-3 bg-surface-container-lowest text-on-surface flex items-center justify-between border-b border-outline-variant/30">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary font-bold">
                  <span className="material-symbols-outlined text-lg">preview</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight flex items-center gap-2 text-on-surface">
                    <span>Interim Report Preview:</span>
                    <span className="font-mono text-primary font-bold">{previewModal.project}</span>
                  </h3>
                  <p className="text-[11px] text-on-surface-variant truncate max-w-xl">{previewModal.title}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold rounded-lg transition-colors border border-outline-variant/30"
                >
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                  <span>Open in Tab</span>
                </a>

                <button
                  onClick={() => setPreviewModal(null)}
                  className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer"
                  title="Close preview"
                  type="button"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 w-full bg-surface-container-lowest overflow-hidden relative">
              <iframe
                src={previewModal.url}
                className="w-full h-full border-none bg-surface-container-lowest"
                title="Report Preview Frame"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
