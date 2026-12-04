# Best Practices for Report Automation (HTML-first, MultiQC-style)

Notes from the 16S report automation project (Unigenome, NGS\_260176): why HTML won over DOCX/PDF, what MultiQC does that is worth copying, and the practices worth adopting.

## Why HTML tends to win

DOCX and PDF are layout formats. DOCX makes you fight a layout engine through an API (python-docx, docx-js), and PDF is an output, not something you author. HTML gives you CSS, real tables, interactive embeds, easy diffs and templates that read like the page they produce.

The usual pattern is **HTML as the source of truth, PDF as a rendering of it**. Use headless Chromium (Playwright/Puppeteer) with print CSS, plus Paged.js if you want real page numbers and a TOC with correct pages. The existing `print-only` / `no-print` split for interactive iframes is the right idea.

If a client insists on editable Word, treat that as a separate, smaller deliverable. Converting HTML to DOCX with pandoc is lossy, and `docxtpl` is better for a Word template a non-developer can edit.

## What MultiQC does that's worth copying

- **Parsing is separate from rendering.** One module per tool finds its files by filename patterns, parses them, and writes into a normalized data structure. Rendering only reads that structure.
- **It exports the data next to the report** (`multiqc_data/`). The report is a view, and the numbers stay machine-readable.
- **Missing inputs don't break it.** Sections just don't appear, which matches presence-driven sections in the 16S template.
- **Configuration is data (YAML), not code.** Section order, thresholds and custom content all come from config.

## Practices to adopt

### 1. Put a JSON contract between parser and template

Parser → `report_data.json` → render. Validate it with a schema (JSON Schema or zod). You can then re-render without re-parsing, diff two report versions, and unit-test the parser and the template separately. The template's `typeof x !== 'undefined'` checks are a symptom of having no contract. Normalize and apply defaults in one `normalize()` step so the template only loops and prints.

### 2. Validate before rendering, and fail loudly

Check that sample sets match, and that counts fall monotonically (PE ≥ joined ≥ denoised ≥ filtered). Check that relative abundances sum to about 100%, and that no file is empty or duplicated across groups. Keep a warnings list for an internal QC page that doesn't go to the client.

### 3. Record provenance

Include the template version, report data schema version, input checksums, tool versions (QIIME2, SILVA release) and generation time. That lets you regenerate an old report identically and answer "what produced this number?". It matters more if you work under accreditation.

### 4. Share components across assays

The CSS already has "RNAseq sidebar variables", so a sibling template exists. Pull the cover, wet-lab sections, deliverables tree and design tokens into partials, and keep one assay-specific file per assay (16S, RNA-seq, WGS).

### 5. Test with golden fixtures

Keep two or three real projects (single-group, grouped, 2-sample) as fixtures, and snapshot the rendered HTML. Add Playwright screenshot comparison for layout regressions. This would have caught the Group 4/5 mix-ups in the manual PDF.

### 6. Make the output self-contained and pinned

The template loads Chart.js, Lucide (`unpkg.com/lucide@latest`) and Google Fonts from CDNs. `@latest` means the same data can render differently next year. It also fails offline and sends a request to third parties every time a client opens a confidential report. Vendor the libraries, pin versions and embed the fonts.

### 7. Choose how you deliver interactive pieces

Relative-path iframes (barplot, Emperor, Krona) break when someone emails the HTML on its own. Typical deliveries are the PDF plus a zip of the report and its folder, or inlining the small assets as data URIs.

### 8. Escape by default

The template uses `<%-` for fields like `rna_isolation_qc` and `library_qc`. If those come from a web form or LIMS, that is an injection route into the report, so sanitize them or restrict them to a safe tag allowlist.

### 9. Separate generated facts from interpretation

Auto-generate factual sentences ("C8 had the highest observed features, 9,267"), and leave scientific conclusions for a person to review. Add a draft/approved status, with a DRAFT watermark until someone signs off.

### 10. Tune print CSS against real data

A 60-row phylum table across four samples is where `break-inside`, repeating `thead` and `@page` margins show their problems. Test with the largest project, not a clean sample.

## Tooling alternatives

- **WeasyPrint** converts HTML to PDF with good paged-media support, with no browser and no JS.
- **Typst** is a modern typesetter that takes JSON data directly and gives excellent PDF control if the PDF becomes the main product.
- **Quarto or Jupyter** suit analyst-driven reports where code and prose mix.
- **MultiQC** itself could cover the read-QC section. It has modules for FastQC and cutadapt, and its report could ship as an extra deliverable.

## Highest-return picks

If only three things get done, make them these:

1. The JSON contract with validation.
2. Vendored and pinned assets.
3. Golden-fixture tests.
