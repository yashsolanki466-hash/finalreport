/**
 * MultiQC Core JS
 * - Theme toggle (persisted in localStorage)
 * - Sidebar collapse / mobile drawer
 * - Simple tablesorter
 * - Chart.js helpers
 * - Scrollspy (highlight active section in sidebar)
 */
(function () {
  'use strict';

  const THEME_KEY = 'mqc_theme';

  // ─── Theme ───
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.body.dataset.bsTheme = theme;
  }

  function toggleTheme() {
    const next = document.body.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    document.body.dataset.bsTheme = next;
    localStorage.setItem(THEME_KEY, next);
  }

  // ─── Sidebar ───
  function initSidebar() {
    var collapseBtn = document.getElementById('mqc-sidebar-collapse');
    if (collapseBtn) {
      collapseBtn.addEventListener('click', function () {
        document.body.classList.toggle('mqc-sidebar-collapsed');
      });
    }

    var toggleBtn = document.getElementById('mqc-sidebar-toggle');
    var sidebar = document.getElementById('mqc-sidebar');
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', function () {
        sidebar.classList.toggle('mqc-open');
      });
    }

    // Close sidebar on link click (mobile)
    if (sidebar) {
      sidebar.querySelectorAll('.mqc-nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          if (window.innerWidth < 992) sidebar.classList.remove('mqc-open');
        });
      });
    }
  }

  // ─── Simple tablesorter ───
  function initTables() {
    document.querySelectorAll('.mqc-table[data-sortable="true"]').forEach(function (table) {
      var headers = table.querySelectorAll('thead th');
      headers.forEach(function (th, colIndex) {
        var asc = true;
        th.addEventListener('click', function () {
          var tbody = table.querySelector('tbody');
          var rows = Array.from(tbody.querySelectorAll('tr'));
          rows.sort(function (a, b) {
            var aVal = a.children[colIndex] ? a.children[colIndex].textContent.trim() : '';
            var bVal = b.children[colIndex] ? b.children[colIndex].textContent.trim() : '';
            var aNum = parseFloat(aVal.replace(/,/g, ''));
            var bNum = parseFloat(bVal.replace(/,/g, ''));
            if (!isNaN(aNum) && !isNaN(bNum)) {
              return asc ? aNum - bNum : bNum - aNum;
            }
            return asc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
          });
          rows.forEach(function (row) { tbody.appendChild(row); });
          // Update sort indicator
          headers.forEach(function (h) { h.classList.remove('sorting_asc', 'sorting_desc'); });
          th.classList.add(asc ? 'sorting_asc' : 'sorting_desc');
          asc = !asc;
        });
      });
    });
  }

  // ─── Scrollspy ───
  function initScrollspy() {
    var sections = document.querySelectorAll('.mqc-section-card[id]');
    var navLinks = document.querySelectorAll('.mqc-nav-link');
    if (!sections.length || !navLinks.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(function (sec) { observer.observe(sec); });
  }

  // ─── Compressed plot data ───
  function decompressPlotData() {
    try {
      var el = document.getElementById('mqc_compressed_plotdata');
      if (!el || !el.innerHTML.trim()) return {};
      var b64 = el.innerHTML.trim();
      var binary = atob(b64);
      var bytes = new Uint8Array(binary.length);
      for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      var json = pako.inflate(bytes, { to: 'string' });
      return JSON.parse(json);
    } catch (e) {
      console.warn('MultiQC: Failed to decompress plot data', e);
      return {};
    }
  }

  // ─── Iframes Auto-Resizer & QIIME2 Plot Scaler ───
  function initIframes() {
    function setupIframe(iframe) {
      function adjust() {
        try {
          var iframeDoc = iframe.contentWindow && iframe.contentWindow.document;
          if (!iframeDoc || !iframeDoc.body) return;

          // Inject scaling CSS into QIIME2 iframes
          if (!iframeDoc.getElementById('custom-qiime2-mqc-style')) {
            var styleEl = iframeDoc.createElement('style');
            styleEl.id = 'custom-qiime2-mqc-style';
            styleEl.textContent = `
              body { font-family: system-ui, -apple-system, sans-serif !important; padding: 12px !important; margin: 0 !important; overflow-y: auto !important; }
              svg { max-width: 100% !important; height: auto !important; }
              .viz.row { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; width: 100% !important; }
              .viz.row > div:first-child { flex: 1 1 auto !important; max-width: calc(100% - 280px) !important; }
              .viz.row > div:nth-child(2) { width: 280px !important; min-width: 280px !important; }
            `;
            if (iframeDoc.head) iframeDoc.head.appendChild(styleEl);
          }

          var height = Math.max(
            iframeDoc.body.scrollHeight,
            iframeDoc.documentElement.scrollHeight,
            iframeDoc.body.offsetHeight,
            iframeDoc.documentElement.offsetHeight
          );
          if (height > 100) {
            var targetHeight = Math.min(Math.max(height + 30, 600), 1400);
            if (Math.abs(iframe.offsetHeight - targetHeight) > 10) {
              iframe.style.height = targetHeight + 'px';
            }
          }
        } catch (e) {}
      }
      iframe.addEventListener('load', adjust);
      try { if (iframe.contentWindow) setInterval(adjust, 600); } catch (e) {}
    }
    document.querySelectorAll('iframe').forEach(setupIframe);
  }

  // ─── Public API ───
  window.MultiQC = {
    init: function () {
      initTheme();
      initSidebar();
      initTables();
      initScrollspy();
      initIframes();

      // Decompress and expose plot data for chart partials
      window.mqcPlotData = decompressPlotData();

      // Theme toggle button
      var themeBtn = document.getElementById('mqc-theme-toggle');
      if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    },
    toggleTheme: toggleTheme
  };

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { window.MultiQC.init(); });
  } else {
    window.MultiQC.init();
  }
})();
