# WGS Final Report — HTML/EJS Specification Document
### `report_wgs.ejs` — Master Build Blueprint
**Prepared for:** Unigenome, a life sciences division of Unipath Specialty Laboratory Ltd., Ahmedabad, India
**Pipeline scope:** Eukaryotic (fungal) de novo Whole Genome Sequencing & Annotation — CTAB-extracted cell pellet samples, SPAdes assembly, BUSCO completeness, MISA SSR mining, Augustus gene prediction, NR/Uniprot/Pfam/KOG annotation, Blast2GO, KEGG KAAS, comparative Venn analysis, ABRicate AMR screening
**Reference report:** NGS_260091 (ImmuGenix Biosciences; 3 samples: SPCA-2, SPCA-3, SPCA-4)
**Spec version:** 2.0 — supersedes v1.0, which was built against a bacterial-annotation pipeline description that does not match Unigenome's actual report structure.

---

## SECTION 1 — Document Purpose & Overview

### 1.1 What this document covers
This specification is the single source of truth for building — or substantially upgrading — the `report_wgs.ejs` template that renders Unigenome's de novo WGS Final Report as a modern, self-contained HTML document, matching the actual content structure of report NGS_260091. It replaces the current LaTeX/Word-converted export, which is functional but visually plain, repetitive in its per-page headers, and lacks interactivity, responsive layout, and narrative depth.

The spec defines: page layout and structure, cover page design, the full design system (color, type, spacing), every reusable component (tables, figures, note boxes, deliverables tree, charts, BUSCO stacked bars, Venn diagrams), the section-by-section content contract for all 8 top-level report sections (including the 12 bioinformatics subsections 7.1–7.12), the complete EJS variable contract, the sidebar TOC structure, the bioinformatics workflow diagram, full publication-quality narrative copy for every bioinformatics subsection, explicit quality/style rules, and a concrete list of improvements over the current report.

### 1.2 Target audience
A front-end/full-stack developer (or an EJS+Node.js report-generation engineer) who will implement this template without further clarification from the report design team. Assume the developer has the wet-lab and bioinformatics result data already available as structured JSON/JS objects — they need this document only to know how to lay it out and style it.

### 1.3 Output format
- Single self-contained HTML file per report (no external asset dependencies at render time).
- All images (gel photo, TapeStation profiles, bioinformatics workflow diagram, BUSCO bar plots, scaffold/gene length distribution charts, top-hit species distribution charts, KOG functional classification charts, GO Level-2 distribution charts, representative KEGG pathway map, Venn diagrams) embedded as **base64 data URIs**.
- All CSS and JS inlined or bundled into the single HTML file (Chart.js may be loaded from a CDN in the browser-viewing context, but a static/no-JS fallback must still render correctly for print/PDF — see Section 11, rule 12).
- Must print cleanly to PDF directly from the browser's print dialog, preserving section pagination and stripping interactive-only chrome (sidebar, scroll progress bar).

### 1.4 Template name
`report_wgs.ejs` (partial includes, if used, should live alongside it, e.g. `_cover.ejs`, `_toc.ejs`, `_section-bioinfo.ejs` — naming left to the developer's project conventions, but the rendered output must be a single flattened HTML file).

---

## SECTION 2 — Layout & Page Structure

### 2.1 Overall grid
- **Two-column app shell**: fixed-position left sidebar (TOC) + scrollable right main content pane.
- Sidebar width: `280px` desktop, collapses to an off-canvas drawer triggered by a hamburger icon below `900px` viewport width.
- Main content max-width: `960px`, centered within its column, with `40px` horizontal gutters on wide viewports.

### 2.2 Sidebar TOC
- Fixed (`position: fixed; top: 0; left: 0; height: 100vh;`), independently scrollable if content overflows.
- Logo (small Unigenome mark) pinned at top of sidebar, above the nav list.
- Nav items generated from a `toc` data structure (see Section 8) — never hardcoded strings in the template; loop over the structure with EJS.
- **Scroll-spy**: as the user scrolls main content, the nav item whose section is currently in viewport gets an `.active` class (secondary-color left-bar indicator + bolded text). Implemented via `IntersectionObserver` in inline JS.
- **Accordion sub-menus**: top-level items with children (e.g., "7. Bioinformatics Analysis" — which has 12 children) are collapsible; clicking the parent toggles visibility of children with a chevron rotation. The section containing the currently active sub-item auto-expands on load/scroll.
- Collapse toggle (desktop): a pin/collapse icon that shrinks the sidebar to icon-only rail (`64px`) for more reading room; state does not need to persist across reloads.

### 2.3 Main content area
- Scrollable, offset by sidebar width (`margin-left: 280px` desktop, `0` when sidebar is collapsed to hamburger on mobile).
- Composed of stacked **section cards** (see 2.5) in document order.

### 2.4 Cover page
- Full-viewport-height (`min-height: 100vh`) first section, rendered **outside** the sidebar+main layout (no sidebar visible, no scroll progress bar visible while cover is in view).
- Scrolling past the cover reveals the sidebar (it becomes `position: fixed` once the cover's bottom edge passes the top of the viewport — implement via a scroll listener toggling a `sidebar-visible` class on `<body>`, or simply render the sidebar as fixed from the start and give the cover a higher `z-index` so it visually covers the sidebar until scrolled past).

### 2.5 Section cards
Every numbered section (Project Details, Sample Details, Methods, Results, Bioinformatics Analysis, etc.) is wrapped in a `.section-card`:
```html
<section id="section-<id>" class="section-card">
  <div class="section-header">
    <h2><span class="section-number"><%= sectionNumber %></span> <%= sectionTitle %></h2>
    <span class="date-badge">Date: <%= report_date %></span>
  </div>
  <div class="section-header-accent"></div>
  <div class="section-body"> ... </div>
</section>
```
- `padding: 32px 40px`, `margin-bottom: 32px`, `background: var(--card-bg)`, `border-radius: var(--radius-md)`, subtle `box-shadow`.
- The **date badge** is right-aligned in the header row (`display:flex; justify-content:space-between; align-items:baseline;`), `12px`, `color: var(--border-color)`-adjacent gray, monospace.
- The **accent underline** sits directly beneath the header row: `height: 3px; width: 56px; background: var(--secondary-color); border-radius: 2px; margin: 8px 0 20px;`.
- **Section numbering** is never hardcoded in text; it is produced by an EJS counter (e.g., a `sectionCounter` object incremented per call, or numbers passed pre-computed in the data model) so renumbering the report (adding/removing a section, or a subsection like 7.5 BUSCO or 7.6 SSR) never requires manual template edits.

### 2.6 Scroll progress bar
- `position: fixed; top: 0; left: 0; height: 4px; background: var(--secondary-color); z-index: 999;` width driven by `scrollY / (scrollHeight - viewportHeight) * 100%` via inline JS scroll listener. Hidden while the cover page is in view.

### 2.7 Mobile responsiveness
- `< 900px`: sidebar becomes an off-canvas drawer (`transform: translateX(-100%)` by default), toggled by a hamburger button fixed top-left; a semi-transparent overlay closes it on tap-outside.
- Section card padding reduces to `20px 16px`; tables and images fall back to the responsive rules in Section 5.1/5.2.
- Three-sample TapeStation and BUSCO figure grids collapse from N columns to a single column (see 5.2, 11.9).

### 2.8 Print layout (`@media print`)
- Sidebar, hamburger button, and scroll progress bar: `display: none`.
- Main content: `margin-left: 0`, `max-width: 100%`.
- Each **major** section (Project Details, Methods, Results, Bioinformatics Analysis top-level, Deliverables) starts on a new page (`break-before: page`); each bioinformatics subsection (7.1–7.12) also starts on a new page given their length and figure density. Subsections do not otherwise force page breaks unless they contain a large table/figure that would otherwise split awkwardly (`break-inside: avoid` on figures, tables, and note boxes).
- Terminal-style deliverables tree retains its dark background in print (`-webkit-print-color-adjust: exact; print-color-adjust: exact;` must be set globally) since it's a core piece of information, not decoration.

---

## SECTION 3 — Cover Page Design

Top-to-bottom element order:

1. **Logo row** — `display:flex; justify-content:space-between; align-items:center; padding: 24px 48px;`. Unigenome logo (`<img src="<%= logo_path %>">`, max-height `56px`) left; Unipath Specialty Laboratory Ltd. logo (`<img src="<%= unipath_logo_path %>">`, max-height `56px`) right.
2. **Report type badge** — centered pill/label: `"FINAL REPORT"`, `font-size: 14px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--primary-color); border: 1.5px solid var(--secondary-color); border-radius: 999px; padding: 6px 20px; margin: 48px auto 24px;` displayed as inline-block, centered.
3. **Title block** — centered, stacked:
   - Line 1: `"Whole Genome Sequencing & Analysis"` — `h1`, `42px`, `700`, `color: var(--primary-color)`, `line-height: 1.25`.
   - Line 2 (subtitle): `"on Illumina Novaseq X Plus Platform"` — `20px`, `500`, `color: var(--secondary-color)`, `margin-top: 8px`.
4. **Project ID** — `"<%= project_id %>"`, centered, `18px`, `700`, monospace, `color: var(--secondary-color)`, `margin: 32px 0`, optionally in a light bordered pill for emphasis.
5. **Submitted to / Submitted by block** — two-column (`display:flex; justify-content:center; gap:64px;` collapsing to stacked on mobile) centered text blocks:
   - *Submitted to:* client name (bold), client organization, client country.
   - *Submitted by:* "Unigenome", "A life sciences division of Unipath Specialty Laboratory Ltd.", full address block, tel, email, website — each on its own line, `13px`, `color:#374151`, links (`email`, `website`) in `var(--secondary-color)`.
6. **Footer bar** — pinned to the bottom of the cover viewport (`position:absolute; bottom:0; width:100%;`), `background: var(--primary-color); color:#fff; font-size:11px; padding: 10px 48px; display:flex; justify-content:space-between;`. Left: confidentiality notice (`"Unigenome | Confidential — Restricted Use Only"`). Right: `"<%= project_id %> | <%= report_date %>"`.

Font sizing/weight summary for the cover only (body report typography is in Section 4):
| Element | Size | Weight | Color |
|---|---|---|---|
| Report type badge | 14px | 700 | primary |
| H1 title | 42px | 700 | primary |
| Subtitle | 20px | 500 | secondary |
| Project ID | 18px | 700 | secondary |
| Submitted blocks — name | 14px | 700 | `#111827` |
| Submitted blocks — org/address | 13px | 400 | `#374151` |
| Footer bar | 11px | 400 | white on primary |

---

## SECTION 4 — Typography & Design System

### 4.1 Color palette (CSS custom properties, declared on `:root`)
```css
:root {
  --primary-color: #0F2547;      /* deep navy — headings, TOC active state, table headers */
  --secondary-color: #E06D1B;    /* brand orange — accents, links, active states, badges */
  --primary-soft: #FDEEE2;       /* light tint of secondary — note/inference backgrounds */
  --bg-color: #F5F6F8;           /* page background */
  --card-bg: #FFFFFF;            /* section card background */
  --border-color: #E5E7EB;       /* subtle borders */
  --text-body: #374151;
  --text-muted: #6B7280;
  --busco-complete: #3FA9F5;     /* BUSCO "Complete/single-copy" bar segment */
  --busco-duplicated: #1B6FB5;   /* BUSCO "Complete/duplicated" bar segment */
  --busco-fragmented: #F2D544;   /* BUSCO "Fragmented" bar segment */
  --busco-missing: #E5484D;      /* BUSCO "Missing" bar segment */
  --radius-sm: 4px;
  --radius-md: 8px;
  --font-sans: 'Inter', 'Outfit', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'Roboto Mono', SFMono-Regular, monospace;
}
```

### 4.2 Typography
- **Primary font**: `Inter` (fallback `Outfit`) from Google Fonts — weights `400, 500, 600, 700` loaded via `<link>` or embedded `@font-face` base64 if full offline portability is required for PDF/email use.
- **Heading hierarchy**:
  - `h1` (cover title): `42px / 700 / var(--primary-color)`
  - `h2` (section): `18px / 700 / uppercase / var(--primary-color)`, with the bottom-accent underline described in 2.5
  - `h3` (subsection, e.g. "7.6 SSR Identification"): `15px / 600 / var(--primary-color)`
  - `h4` (sub-subsection, e.g. "Identification of tRNAs" inside 7.7): `13.5px / 600 / var(--secondary-color)`
- **Body text**: `13px / 400`, `line-height: 1.75`, `color: var(--text-body)`.
- **Table cell text**: `12.5px`.
- **Captions**: `12px / italic / centered / var(--text-muted)`.
- **Directory names / quoted terms**: always `<strong>` + `font-family: var(--font-mono)` — see Section 11 rule 1–2.

### 4.3 Spacing
- Section cards: `padding: 32px 40px; margin-bottom: 32px;`
- Paragraph spacing: `margin-bottom: 16px;`
- Table outer margin: `margin: 20px 0;`
- Figure block margin: `margin: 24px 0;`

---

## SECTION 5 — Component Specifications

### 5.1 Tables
- Header row: `background: var(--primary-color); color: #fff; text-transform: uppercase; font-size: 11px; letter-spacing: 0.06em; font-weight: 600;`
- Body rows: alternating background `#FFFFFF` / `#F9FAFB` (`nth-child(even)`); `:hover { background: #F3F4F6; }`
- Numeric columns: `text-align: right; font-family: var(--font-mono);`
- Table title above the table: `"TABLE X.X: TITLE"` in small-caps styling — `font-variant: small-caps; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; color: var(--secondary-color); margin-bottom: 6px;`
- Wrap every table in `<div class="table-scroll">` with `overflow-x: auto;` for small screens; the `<table>` itself gets `min-width: 480px` (adjust per table — the KEGG pathway table (7.10) especially, at ~50 rows × N sample columns, needs `min-width` scaled to `sample_count`) so it doesn't crush on mobile — it scrolls instead.
- No outer border on the table; only `border-bottom: 1px solid var(--border-color)` on `<tr>`.

### 5.2 Figures / images
- Centered (`margin: 0 auto; display:block;`), `max-width: 700px` (or `100%` if the image's natural width is narrower than 700px).
- `border: 1px solid var(--border-color); border-radius: var(--radius-md); box-shadow: 0 1px 3px rgba(0,0,0,0.06);`
- Caption directly below: `"Figure X.X: [Description]"` — italic, centered, `12px`, `var(--text-muted)`.
- **Gel image**: single agarose gel figure (`gel_image_src`) with a lane-ID legend table (Lane ID → Sample Name, including the ladder lane, e.g. `"L" → "Lambda HIND III DNA Ladder"`) rendered beside or below the image on desktop (`display:flex; gap:32px; align-items:flex-start;`, stacking on mobile).
- **TapeStation images**: `display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));` (naturally yields N columns matching `sample_count`), each image in its own card (`border` + padding) with the sample name printed below the image inside the card, `13px/600`.
- **BUSCO result plots**: one stacked horizontal bar chart image per sample (`busco_image_srcs[]`), rendered full-width (`max-width: 700px`) and stacked vertically (one per sample, in sample order) rather than gridded, since each bar is wide and single-row.
- **Top-hit species distribution / KOG functional classification / GO Level-2 distribution**: one figure per sample, rendered full-width, stacked vertically per sample in order — these are wide, legend-heavy horizontal bar charts that do not compress well into a grid.
- **Venn diagrams**: one per sample; render in a `display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));` grid (2–3 per row depending on `sample_count` and viewport), each captioned with the sample name.

### 5.3 Note / info boxes
Two variants:

1. **Inline note** — `border-left: 3px solid var(--secondary-color); background: #F8FAFC; font-style: italic; padding: 12px 16px; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; font-size: 12.5px;` Always begins with `<strong>Note:</strong>` before the note text.
2. **Inference / conclusion block** — used for Wetlab Inference and any bulleted "so what" summary: `background: var(--primary-soft); border-radius: var(--radius-md); padding: 20px 24px;` containing a `<ul>` whose `<li>` items lead with a bolded key phrase, e.g. `<li><strong>Library preparation:</strong> performed using ...</li>`.

### 5.4 Deliverables tree
- Terminal/CLI-style card: `background: #1E293B; border-radius: var(--radius-md); overflow: hidden;`
- Top bar (`background: #0F172A; padding: 10px 16px; display:flex; align-items:center; gap:8px;`): three colored dots (`#EF4444` red, `#F59E0B` yellow, `#22C55E` green, each `10px` circle) followed by the centered/left-aligned project ID as the "window title" (`color:#94A3B8; font-family: var(--font-mono); font-size:12px;`).
- Body: `<pre class="deliverables-pre">` preserving the tree's original indentation/box-drawing characters, `font-family: var(--font-mono); font-size:12.5px; color:#E2E8F0; padding:20px 24px; line-height:1.6; overflow-x:auto;`
- Directory names within the tree: `color: var(--secondary-color); font-weight:600;` File names: `color:#CBD5E1;` (muted white). This can be done either by pre-formatting the string server-side with `<span>` wraps, or by passing a structured array and looping in EJS (preferred — see `deliverables_tree` variable note in Section 7).
- The tree must render exactly the number of top-level folders present in `deliverables_tree` for the given report — 13 in the reference report (`01_Raw_data` … `13_SSR_Identification`); a report where no AMR hits are found still lists no dedicated AMR folder unless the pipeline produced one, so **the folder list must be data-driven, never a fixed hardcoded 13/14/N-folder template** (see Section 11 rule 13).

### 5.5 Software / methods tables
Same base styling as 5.1, plus a **version column** rendered as a pill badge: `display:inline-block; background: var(--secondary-color); color:#fff; font-family: var(--font-mono); font-size:11px; padding:2px 8px; border-radius:999px;` (for the `Blastp` row, the version pill shows `"2.13.0+"`; for `KAAS`, which has no version number, the pill instead reads `"Webserver"`).

### 5.6 Bar charts (Chart.js)
- Used for: scaffold length distribution (7.4), gene length distribution (7.8).
- **Horizontal bar chart** (`indexAxis: 'y'`) for readability with long bucket-range labels (e.g., `"Length > 1000 && <=5000"`).
- One dataset per sample (grouped bars when comparing multiple samples on one chart is desired), or one chart per sample matching the source report's convention (a separate figure per sample, e.g. Figure 6/7/8 for scaffold distribution of SPCA-2/3/4) — **default to one chart per sample**, consistent with the reference report, rather than a single combined grouped chart, since bucket counts vary widely by sample and combining obscures small-sample bars.
- Bar color: `var(--secondary-color)` (matplotlib-blue in the source PDF should be restyled to the brand palette).
- `height: 350px;`, `responsive: true, maintainAspectRatio: false`.
- Chart title rendered as an `h4` immediately above the `<canvas>`; a standard figure caption below it (`"Figure X.X: [description]"`).
- Every `<canvas>` must carry a **unique `id`**, e.g. `id="chart-scaffold-<%= sample.id %>"` — never reuse an id across charts (see Section 11 rule 10).
- No-JS/print fallback: since Chart.js renders to `<canvas>`, which does not print reliably in all browsers, also render a `<noscript>` static table of the same bucket/count data immediately after the canvas, hidden via `.no-print-hide { display:none; } @media print { .no-print-hide { display:block; } canvas { display:none; } }` — i.e., swap chart for table only at print time. (See Section 11 rule 12.)

### 5.7 BUSCO stacked bar component
- One horizontal 100%-stacked bar per sample, segments ordered left-to-right: Complete & single-copy (`var(--busco-complete)`) → Complete & duplicated (`var(--busco-duplicated)`) → Fragmented (`var(--busco-fragmented)`) → Missing (`var(--busco-missing)`).
- A legend row above the chart (`display:flex; gap:16px; font-size:11px;`) with a colored swatch + label per segment, matching the reference report's legend order.
- The bar itself is annotated inline (centered text overlay or adjacent label) with the summary string, e.g. `"C:719 [S:718, D:1], F:6, M:33, n:758"`, generated from the underlying `busco_stats[]` data rather than hardcoded.
- Sample label (e.g. `"SPCA-2_Busco_genome"`) sits to the left of its bar, monospace, `12px`.
- Can be implemented as a Chart.js horizontal stacked bar (`indexAxis:'y', scales:{x:{stacked:true}, y:{stacked:true}}`) for interactivity, with the same static-table print fallback pattern as 5.6, OR as a pre-rendered image (`busco_image_srcs[]`) if the analysis pipeline already emits PNG plots — either is acceptable, but the two must not be mixed inconsistently across samples within one report.

---

## SECTION 6 — Section-by-Section Content Specification

> For every section below: **heading text** is fixed; **narrative paragraphs** are supplied in full in Section 10 and must be reproduced verbatim (developer should not paraphrase); **loop targets** name the EJS array/object driving repetition; **tables/figures/notes** define exact structure.

### Section 1 — Project Details
- Heading: `"1. Project Details"`
- Table (2-column, key/value), sourced from `project_details{}`: Service Type, Platform, Read Length, Data (throughput).
- No narrative paragraph — table only.

### Section 2 — Sample Details
- Heading: `"2. Sample Details"`
- Table (2-column, key/value), sourced from `sample_details{}`: Type of Sample, No. of Samples, Sample Name(s) (join `samples[]` with `", "` and `"and"` before the last item), Shipping Condition, No. of Libraries Prepared.

### Section 3.1 — Extraction and Quantitative Analysis of DNA
- Heading: `"3.1 Extraction and Quantitative Analysis of DNA"`
- One narrative paragraph naming the extraction method used (data-driven — e.g. CTAB for cell pellet samples), Qubit 4.0 Fluorometer quantification, and 1.0% agarose gel QC.

### Section 3.2 — Preparation of Library
- Heading: `"3.2 Preparation of Library"`
- Narrative paragraph describing the Twist NGS Library Preparation Kit workflow (50 ng input, enzymatic shearing, end-repair/A-tailing, Illumina adapter ligation, HiFi PCR amplification).

### Section 3.3 — Library QC
- Heading: `"3.3 Quantity and Quality Check (QC) of Library on Agilent TapeStation 4150"`
- Short narrative paragraph (TapeStation 4150, High Sensitivity D1000 ScreenTape, manufacturer's protocol).

### Section 3.4 — Cluster Generation & Sequencing
- Heading: `"3.4 Cluster Generation and Sequencing"`
- Narrative paragraph (Illumina NovaSeq X Plus, 2×150 bp PE chemistry, paired-end flow cell chemistry description).

### Section 4.1 — DNA QC (gel image)
- Heading: `"4.1 DNA QC on 1.0% Agarose Gel"`
- Figure: `gel_image_src` per 5.2. Caption: `"Figure 1: QC on 1.0% agarose gel."`
- Lane-ID legend table (Lane ID, Sample Name), looped over `gel_lanes[]`, including the ladder lane.

### Section 4.2 — Qubit Quantification
- Heading: `"4.2 Quantification by Using Qubit® 4.0 Fluorometer"`
- Table title: `"TABLE 4.2: QUBIT QUANTIFICATION"`. Columns: `S.N.`, `Sample ID`, `Concentration (ng/µl)`, `Volume (µl)`, `Yield (µg)`, `Remarks`. Loop over `qubit_data[]`. Remarks column renders `"QC PASS"` values with a small green success-tinted pill rather than plain text (visually distinguishing pass/fail/attention states) — see Section 11 rule 14.

### Section 5 — TapeStation Library QC
- Heading: `"5. Quantity and Quality Check (QC) of Library on Agilent TapeStation 4150"`
- Subheading `5.1`: `"TapeStation 4150 Profiles of Library Loaded in Agilent High Sensitivity D1000ScreenTape®"` — grid of `tapestation_images[]` per 5.2.

### Section 6 — Wetlab Inference
- Heading: `"6. Wetlab Inference"`
- Inference block (5.3 variant 2) looping `conclusions[]` — bullets on kit used, average library size(s) per sample, sequencing platform/chemistry/throughput.

### Section 7 — Bioinformatics Analysis (intro)
- Heading: `"7. Bioinformatics Analysis"`
- No standalone intro paragraph in the reference report — 7.1 (Workflow) opens the section directly.

### Section 7.1 — Bioinformatics Workflow
- Heading: `"7.1 Bioinformatics Workflow"`
- Inline SVG diagram per Section 9 spec, embedded via `workflow_figure_src` (or inlined raw SVG markup for crisper print rendering — preferred over a rasterized image).
- Caption: `"Figure 5: Bioinformatics Analysis Workflow."` (figure numbering continues the report-wide sequential count established by the wet-lab figures, per the reference report's convention — see Section 11 rule 15.)

### Section 7.2 — Detail of Software Used for Analysis
- Heading: `"7.2 Detail of Software Used for Analysis"`
- Table per 5.5 (with version pill column). Columns: Software, Version, Application. Rows sourced from `software[]` — reference set: TrimGalore 0.6.4, SPAdes v3.15.4, tRNAscan-SE 2.0, Barrnap 0.9, Misa.pl 1.0, Augustus 3.3.3, Blastp 2.13.0+, Blast2GO 1.5.1, KAAS (Webserver) — but must always render from the data array, never hardcode.

### Section 7.3 — Data Statistics
- Heading: `"7.3 Data Statistics"`
- Narrative paragraph (full text in Section 10).
- Table title: `"TABLE 1: RAW DATA STATISTICS"`. Columns: Sample, Total Reads in R1, Total Reads in R2, Total Reads, Total Bases (R1+R2), Total Data (Gb). Loop `sequencing_stats[]`.
- Inline note pointing to `"01_Raw_Data"`.

### Section 7.4 — Denovo Assembly
- Heading: `"7.4 Denovo Assembly"`
- Narrative paragraph (SPAdes, in-house PERL script for computing final assembly stats — full text in Section 10).
- Table title: `"TABLE 2: ASSEMBLY STATS"`. Columns: Description, then one column per sample. Rows: Total no. of Scaffolds, Total genome size incl. gaps ('Ns') (bp), Total genome size w/o gaps ('Ns') (bp), Scaffolds N50 (bp), Average scaffold length (bp), Maximum scaffold length (bp), Minimum scaffold length (bp). Loop `assembly_stats[]`.
- **Contaminant-screening note** (conditional — render only when `contaminant_screening.performed === true`): a bold inline note stating that primary assemblies were screened against the NCBI Nucleotide (NT) database and scaffolds matching `contaminant_screening.excluded_species` (e.g. *Micrococcus luteus*) were excluded, and that the reported assembly stats reflect the assembly **after** removal of those sequences. This note must be data-driven (species name(s) interpolated, not hardcoded) since it will vary or be entirely absent per project.
- Scaffold length distribution table (`"TABLE 3: SCAFFOLDS LENGTH DISTRIBUTION"`, rows = length-range buckets, columns = samples) + one bar chart per sample (5.6) from `scaffolds_length_distribution[]`.
- Inline note pointing to `"02_Denovo_Assembly"`.

### Section 7.5 — Assembly Completeness Check
- Heading: `"7.5 Assembly Completeness Check"`
- Narrative paragraph (BUSCO methodology and interpretation — full text Section 10).
- Table title: `"TABLE 4: BUSCO ANALYSIS"`. Rows: Complete BUSCOs (C), Complete and single-copy BUSCOs (S), Complete and duplicated BUSCOs (D), Fragmented BUSCOs (F), Missing BUSCOs (M), Total BUSCO groups searched — each with a count and a `(xx.x%)` figure per sample. Loop `busco_stats[]`. Columns = samples, sourced dynamically from `samples[]` (never hardcoded to 2 or 3 columns).
- One BUSCO stacked-bar figure per sample (5.7), captioned `"Figure X: BUSCO result plot for [sample]."`
- This section has **no dedicated deliverables-folder note** in the reference report (BUSCO output is not shipped as its own numbered folder) — do not fabricate one; only add a note here if the underlying data model indicates a BUSCO output folder actually exists for a given project.

### Section 7.6 — SSR (Simple Sequence Repeats) Identification
- Heading: `"7.6 SSR (Simple Sequence Repeats) Identification"`
- Opening narrative paragraph (what SSRs are, MISA methodology — full text Section 10).
- **Criteria list** — unordered list, static methodological text (not sample-dependent): di-nucleotide pattern ≥ 6 repeats; tri-, tetra-, penta-, hexa-nucleotide patterns ≥ 5 repeats each. Render as a plain `<ul>`, not an inference box (these are input parameters, not conclusions).
- Table title: `"TABLE 5: SUMMARY OF SSR IDENTIFIED"`. Rows: Total number of sequences examined, Total size of examined sequences (bp), Total number of identified SSRs, Number of SSR containing sequences, Number of sequences containing more than 1 SSR, Number of SSRs present in compound formation. Columns = samples. Loop `ssr_summary[]`.
- Table title: `"TABLE 6: SUMMARY OF SSR"` (unit-size class distribution). Rows: Di-, Tri-, Tetra-, Penta-, Hexa-nucleotide. Columns = samples. Loop `ssr_unit_distribution[]`.
- **SSR flanking-region diagram** — a simple inline SVG/HTML schematic: `|---150bp---|SSR|---150bp---|`, rendered as a labeled horizontal bar (three segments: flank / SSR / flank, `SSR` segment highlighted in `var(--secondary-color)` background), not as a rasterized image — this is decorative/explanatory, so build it directly in HTML+CSS (flex row of three bordered spans) rather than embedding a screenshot.
- Table title: `"TABLE 7: SSR DISTRIBUTION"`. Rows: Total number of identified SSRs, SSRs with 150bp flanking regions. Columns = samples. Loop `ssr_flanking_stats[]`.
- Narrative paragraph on Primer3 usage for primer design, including the parameter list (PRIMER_OPT_SIZE, PRIMER_MIN_SIZE, PRIMER_MAX_SIZE, PRIMER_PRODUCT_SIZE_RANGE, PRIMER_MIN_TM, PRIMER_OPT_TM, PRIMER_MAX_TM) rendered as a compact key-value list or small 2-column table, sourced from `primer3_params{}` — never hardcode the parameter values in prose, since they are pipeline configuration and may change between projects.
- Closing sentence reporting how many SSR sequences (per sample) were ultimately used for primer design, interpolated from `ssr_primers_designed[]`.
- Inline note pointing to `"13_SSR_Identification"` (also noting the CAPITAL/lowercase convention used in the flanking FASTA files).

### Section 7.7 — Non-coding RNA Prediction
- Heading: `"7.7 Non-coding RNA Prediction"`
- **Identification of tRNAs** (`h4` sub-subheading, not separately numbered 7.7.1) — narrative paragraph (tRNAscan-SE, bacterial-mode flag `–omf` — full text Section 10); table title `"TABLE 8: tRNAs STATISTICS"`, rows: tRNAs decoding Standard 20 AA, Selenocysteine tRNAs (TCA), Possible suppressor tRNAs (CTA, TTA, TCA), tRNAs with undetermined/unknown isotypes, Predicted pseudogenes, Total tRNAs; columns = samples; loop `trna_stats[]`; inline note → `"03_tRNAs"`.
- **Identification of rRNAs** (`h4` sub-subheading) — narrative paragraph (Barrnap, bacterial mode — full text Section 10); table title `"TABLE 9: rRNAs IDENTIFICATION"`, rows: 18S_rRNA, 28S_rRNA, 5S_rRNA, 5.8S_rRNA, Total; columns = samples; loop `rrna_stats[]`; inline note → `"04_rRNAs"`.

### Section 7.8 — Coding Gene Prediction
- Heading: `"7.8 Coding Gene Prediction"`
- **Augustus prediction** narrative paragraph (data-driven gene model name, e.g. *Candida albicans* — full text Section 10); table title `"TABLE 10: GENE STATS"`, rows: Total no. of genes, Total gene length in bp, Average gene length in bp, Maximum gene length in bp; columns = samples; loop `gene_stats[]`; inline note → `"05_Gene_Sequences"`.
- Gene length distribution table (`"TABLE 11: GENE LENGTH DISTRIBUTION"`, rows = length buckets, columns = samples) + one bar chart per sample (5.6) from `gene_length_distribution[]`.
- **BLAST vs NR** subsection: narrative paragraph (e-value threshold 1e-5 — data-driven, not hardcoded — and top-hit interpretation); table title `"TABLE 12: BLAST STATISTICS AGAINST NR DATABASE"` (columns: Sample Name, Total Protein, No. of Proteins with Hits, No. of Proteins with No Hits) from `blast_nr_stats[]`; inline note → `"06_Gene_Annotation_NR"`; top-hit species distribution figure, one per sample, from `blast_nr_species_image_srcs[]`, each preceded by a one-line narrative sentence naming the dominant top-hit species per sample (interpolated from `blast_nr_top_species[]`, not hardcoded prose).
- **BLAST vs Pfam / Uniprot / KOG** subsection: combined narrative paragraph (why three databases — full text Section 10); per-sample stats table (`"TABLE 13/14/15: BLAST STATISTICS AGAINST PFAM, UNIPROT AND KOG DATABASE FOR [sample]"`, columns: Database, Total Proteins, No. of Proteins with Hits, No. of Proteins with No Hits, rows = Pfam/Uniprot/KOG) — one table per sample, looped from `blast_other_stats_[sample][]`; inline notes → `"07_Gene_Annotation_Uniprot"`, `"08_Gene_Annotation_Pfam"`, `"09_Gene_Annotation_KOG"`.
- KOG functional classification figure, one per sample, from `kog_image_srcs[]`, captioned `"Figure X: KOG functional classification of [sample]."`
- Top-10 Pfam domains tables: render as a **responsive CSS grid** (`display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));`, so 2 or 3 per row depending on `sample_count` and viewport, collapsing to one column on mobile) rather than the broken multi-table side-by-side markdown layout of the old report; one small 2-column table (Pfam Domain, Count) per sample, looped from `pfam_[sample][]`.

### Section 7.9 — GO Sequence Distribution
- Heading: `"7.9 GO Sequence Distribution"`
- Narrative paragraph (Blast2GO, BP/CC/MF domains — full text Section 10).
- Table title: `"TABLE 19: GO CLASSIFICATION FOR THE SAMPLE"`. Columns: Sample, # seq with GO, BP, CC, MF. Loop `go_classification[]`.
- GO Level-2 distribution figure(s), one per sample, from `go_image_srcs[]`, captioned `"Figure X: GO distribution at level 2 of [sample]."`
- Inline note pointing to `"10_Gene_ontology_for_NR"`.

### Section 7.10 — Pathway Analysis
- Heading: `"7.10 Pathway Analysis"`
- Narrative paragraph (KEGG KAAS, ortholog assignment, default bit-score threshold — full text Section 10).
- Table title: `"TABLE 20: PATHWAY DISTRIBUTION"`. Hierarchical columns: Level 1 Category, Level 2 Category, one count column per sample. Loop `pathway_distribution[]`; render as a **single scrollable table** (`table-scroll` wrapper, `min-width` scaled by sample count, never split across print pages via `break-inside: avoid` on the wrapper — see Section 11/12) rather than fragmenting across pages as in the current LaTeX export.
- Representative pathway image: `pathway_image_src` (one representative pathway per report, e.g. Glycolysis/Gluconeogenesis), captioned with the full descriptive caption pattern from the reference report, e.g. `"Figure X: Representative [pathway name] pathway for [sample]. Purple color entry has been assigned to at least one gene entry whereas a pink color entry corresponds to an ortholog table entry, which corresponds to a gene that is a part of a functional unit on the pathway."` — the color-legend sentence is itself data-independent boilerplate and can be treated as fixed caption text, but the pathway name and sample name must be interpolated.
- **Two required notes** (Section 11 rule 6): (a) note that non-specific-organism KEGG pathway hits arise from the lenient bit-score threshold (value interpolated from `kaas_params.bitscore_threshold`, default `60`) applied in the KAAS webserver; (b) deliverables note → `"11_Gene_Pathways"` (and its `kegg_pathway_images` subfolder).

### Section 7.11 — Comparative Analysis
- Heading: `"7.11 Comparative Analysis"`
- Narrative paragraph (Venn diagram interpretation — full text Section 10).
- Venn diagram figure(s), one per sample, from `venn_image_srcs[]` (5.2 grid), captioned `"Figure X: Venn diagram for [sample] gene annotation."`
- Inline note → `"12_Comparative_Annotations"`.

### Section 7.12 — AMR (Anti-Microbial Resistance) Gene Identification Analysis
- Heading: `"7.12 AMR (Anti-Microbial Resistance) Gene Identification Analysis"`
- Narrative paragraph (ABRicate methodology, list of databases screened, default 80%/80% identity-coverage criteria — full text Section 10).
- **Conditional results block**:
  - If `abricate_results[]` contains at least one non-zero hit count: render the standard results table (`"TABLE X: AMR GENE SCREENING RESULTS"`, rows = samples, columns = databases screened) exactly as in the bacterial-pipeline spec pattern.
  - If **no hits were found across any database** (as in the reference report, where empty output files were generated for all three samples): **do not render an empty table**. Instead render a single inline note (5.3 variant 1) stating plainly that no significant matches were found against the screened databases — matching the reference report's `"Note: No significant matches were found against the screened databases."` This conditional behavior must be driven by checking whether `abricate_results[]` has any non-zero cell, not by a hardcoded flag.
- Inline note pointing to the deliverables folder, **only if** a dedicated AMR output folder exists in `deliverables_tree` for the given project (the reference report generated no such folder since all screens were empty — see Section 5.4).

### Section 8 — Deliverables
- Heading: `"8. Deliverables"`
- Terminal-style tree component (5.4) rendered from `deliverables_tree`. Reference folder set (13 folders): `01_Raw_data`, `02_Denovo_Assembly`, `03_tRNAs`, `04_rRNAs`, `05_Gene_Sequences`, `06_Gene_Annotation_NR`, `07_Gene_Annotation_Uniprot`, `08_Gene_Annotation_Pfam`, `09_Gene_Annotation_KOG`, `10_Gene_ontology_for_NR`, `11_Gene_Pathways`, `12_Comparative_Annotations`, `13_SSR_Identification`, plus a top-level `Readme.txt` and the source PDF filename — **this list must always be rendered from data, never hardcoded**, since the folder set (and its numbering) is a function of which pipeline steps actually ran and produced output for a given project (e.g., an AMR-positive project would add a `14_AMR_Annotations` folder that is entirely absent here).

---

## SECTION 7 (of this spec) — EJS Variable Contract

> Note: this numbering matches the outer spec sections; it is Section 7 of *this document*, distinct from report Section 7 ("Bioinformatics Analysis") described above.

### Project & Client Info
| Variable | Type | Description | Default |
|---|---|---|---|
| `project_id` | string | Project/report identifier, e.g. `"NGS_XXXXXX"` | `""` |
| `report_date` | string | Report issue date, display format `DD-MM-YY` | current date |
| `client_name` | string | Contact person at client org | `""` |
| `client_org` | string | Client company/institution name | `""` |
| `client_country` | string | Client country | `""` |
| `submitted_to` | object | `{ name, org, country }` convenience wrapper (optional; may be derived from the three fields above) | `null` |
| `logo_path` | string | Base64 data URI or path to Unigenome logo | required |
| `unipath_logo_path` | string | Base64 data URI or path to Unipath logo | required |

### Wet Lab Data
| Variable | Type | Description | Default |
|---|---|---|---|
| `extraction_method` | string | e.g. `"CTAB"`, `"Trizol"` — drives the 3.1 narrative | `""` |
| `sample_matrix` | string | Source material, e.g. `"Cell pellet"`, `"Plasmid DNA"` | `""` |
| `qubit_data[]` | array\<object\> | `{ sn, sample_id, concentration_ng_ul, volume_ul, yield_ug, remarks }` | `[]` |
| `library_sizes[]` | array\<object\> | `{ sample_id, avg_size_bp }` | `[]` |
| `gel_image_src` | string | Base64 data URI, agarose gel image | required |
| `gel_lanes[]` | array\<object\> | `{ lane_id, sample_name }` — including the ladder lane | `[]` |
| `tapestation_images[]` | array\<object\> | `{ sample_id, image_src }` | `[]` |
| `conclusions[]` | array\<string\> | Wetlab inference bullet points | `[]` |
| `platform` | string | Sequencing platform name | `"Illumina NovaSeq X Plus"` |
| `read_length` | string | e.g. `"2 × 150 bp PE"` | `""` |
| `data_throughput` | string | e.g. `"~1–2 Gb/sample"` | `""` |
| `no_of_libraries_prepared` | number | Count of libraries | `0` |
| `shipping_condition` | string | e.g. `"Dry ice"` / `"NA"` | `"NA"` |

### Project & Sample Details
| Variable | Type | Description | Default |
|---|---|---|---|
| `project_details{}` | object | `{ service_type, platform, read_length, data }` | `{}` |
| `sample_details{}` | object | `{ sample_type, no_of_samples, sample_names, shipping_condition, no_of_libraries }` | `{}` |
| `samples[]` | array\<object\> | `{ id, name }` — canonical sample list all per-sample loops should key off | `[]` |
| `sample_count` | number | `samples.length` convenience | `0` |

### Bioinformatics Data
| Variable | Type | Description | Default |
|---|---|---|---|
| `sequencing_stats[]` | array\<object\> | `{ sample, reads_r1, reads_r2, total_reads, total_bases, total_data_gb }` | `[]` |
| `assembly_stats[]` | array\<object\> | `{ sample, scaffolds, genome_size_incl_gaps, genome_size_excl_gaps, n50, avg_scaffold_len, max_scaffold_len, min_scaffold_len }` | `[]` |
| `contaminant_screening{}` | object | `{ performed: boolean, excluded_species: string[] }` — drives the conditional note in 7.4 | `{ performed: false, excluded_species: [] }` |
| `scaffolds_length_distribution[]` | array\<object\> | `{ bucket_label, [sample_id]: count, ... }` | `[]` |
| `busco_stats[]` | array\<object\> | `{ sample, complete, complete_pct, single_copy, single_copy_pct, duplicated, duplicated_pct, fragmented, fragmented_pct, missing, missing_pct, total_searched, reference_db }` | `[]` |
| `busco_image_srcs[]` | array\<object\> | `{ sample, image_src }` | `[]` |
| `busco_reference_db` | string | e.g. `"fungi_odb10"` — used in the 7.5 narrative | `""` |
| `ssr_summary[]` | array\<object\> | `{ description_row, [sample_id]: value, ... }` — Table 5 rows | `[]` |
| `ssr_unit_distribution[]` | array\<object\> | `{ unit_size, [sample_id]: count, ... }` — Table 6 rows | `[]` |
| `ssr_flanking_stats[]` | array\<object\> | `{ description_row, [sample_id]: value, ... }` — Table 7 rows | `[]` |
| `primer3_params{}` | object | `{ opt_size, min_size, max_size, product_size_range, min_tm, opt_tm, max_tm }` | `{}` |
| `ssr_primers_designed[]` | array\<object\> | `{ sample, count }` | `[]` |
| `trna_stats[]` | array\<object\> | `{ sample, standard_20aa, selenocysteine, suppressor, undetermined, pseudogenes, total }` | `[]` |
| `rrna_stats[]` | array\<object\> | `{ sample, s18, s28, s5, s5_8, total }` | `[]` |
| `gene_prediction_model` | string | Gene model organism used by Augustus, e.g. `"Candida albicans"` | `""` |
| `gene_stats[]` | array\<object\> | `{ sample, total_genes, total_length_bp, avg_len, max_len }` | `[]` |
| `gene_length_distribution[]` | array\<object\> | `{ bucket_label, [sample_id]: count, ... }` | `[]` |
| `blast_nr_evalue` | string | e-value threshold used for NR/Pfam/Uniprot/KOG searches, e.g. `"1e-5"` | `"1e-5"` |
| `blast_nr_stats[]` | array\<object\> | `{ sample, total_protein, with_hits, no_hits }` | `[]` |
| `blast_nr_top_species[]` | array\<object\> | `{ sample, top_species: string[] }` | `[]` |
| `blast_nr_species_image_srcs[]` | array\<object\> | `{ sample, image_src }` | `[]` |
| `blast_other_stats_[sample][]` | array\<object\> (dynamic key per sample) | `{ database: 'Pfam'|'Uniprot'|'KOG', total_protein, with_hits, no_hits }` | `[]` |
| `kog_image_srcs[]` | array\<object\> | `{ sample, image_src }` | `[]` |
| `pfam_[sample][]` | array\<object\> (dynamic key per sample) | Top-10 `{ rank, pfam_domain, count }` | `[]` |
| `go_classification[]` | array\<object\> | `{ sample, seq_with_go, bp, cc, mf }` | `[]` |
| `go_image_srcs[]` | array\<object\> | `{ sample, image_src }` | `[]` |
| `kaas_params{}` | object | `{ bitscore_threshold }` — default `60`, drives the 7.10 threshold note | `{ bitscore_threshold: 60 }` |
| `pathway_distribution[]` | array\<object\> | `{ level1, level2, [sample_id]: count, ... }` | `[]` |
| `pathway_image_src` | string | Representative KEGG pathway map (base64) | `null` |
| `pathway_representative_name` | string | e.g. `"Glycolysis / Gluconeogenesis"` | `""` |
| `venn_image_srcs[]` | array\<object\> | `{ sample, image_src }` | `[]` |
| `abricate_databases[]` | array\<string\> | Databases screened, e.g. `["argannot","card","ecoh","ecoli_vf","megares","ncbi","plasmidfinder","resfinder","vfdb"]` | `[]` |
| `abricate_identity_threshold` | number | Default `80` (%) | `80` |
| `abricate_coverage_threshold` | number | Default `80` (%) | `80` |
| `abricate_results[]` | array\<object\> | `{ sample, [database]: hit_count, ... }` — empty/all-zero array signals the no-hits note path in 7.12 | `[]` |
| `workflow_figure_src` | string | Base64 or inline SVG string for the workflow diagram | required |
| `deliverables_tree` | string \| array | Pre-formatted string (rendered verbatim in `<pre>`) **or**, preferably, a nested array/object the template walks to apply directory/file coloring programmatically (5.4) | required |

---

## SECTION 8 — TOC Structure

```
1. Project Details                            #section-1
2. Sample Details                             #section-2
3. Methods                                    #section-3
   3.1 Extraction & Quantitative Analysis      #section-3-1
   3.2 Preparation of Library                  #section-3-2
   3.3 Library QC                              #section-3-3
   3.4 Cluster Generation & Sequencing         #section-3-4
4. Results                                     #section-4
   4.1 DNA QC (Agarose Gel)                    #section-4-1
   4.2 Qubit Quantification                    #section-4-2
5. Library QC (TapeStation)                    #section-5
6. Wetlab Inference                            #section-6
7. Bioinformatics Analysis                     #section-7
   7.1 Bioinformatics Workflow                 #section-7-1
   7.2 Software                                #section-7-2
   7.3 Data Statistics                         #section-7-3
   7.4 Denovo Assembly                         #section-7-4
   7.5 Assembly Completeness Check             #section-7-5
   7.6 SSR Identification                      #section-7-6
   7.7 Non-coding RNA Prediction               #section-7-7
   7.8 Coding Gene Prediction                  #section-7-8
   7.9 GO Sequence Distribution                #section-7-9
   7.10 Pathway Analysis                       #section-7-10
   7.11 Comparative Analysis                   #section-7-11
   7.12 AMR Gene Identification Analysis       #section-7-12
8. Deliverables                                #section-8
```
This hierarchy should be modeled as a JS/JSON tree passed into the template (not hand-authored HTML), so the sidebar `<nav>`, the accordion behavior, and the scroll-spy target list are all generated from one data structure — e.g.:
```js
const toc = [
  { id: 'section-1', label: '1. Project Details' },
  { id: 'section-2', label: '2. Sample Details' },
  { id: 'section-3', label: '3. Methods', children: [
      { id: 'section-3-1', label: '3.1 Extraction & Quantitative Analysis' },
      { id: 'section-3-2', label: '3.2 Preparation of Library' },
      { id: 'section-3-3', label: '3.3 Library QC' },
      { id: 'section-3-4', label: '3.4 Cluster Generation & Sequencing' },
  ]},
  { id: 'section-7', label: '7. Bioinformatics Analysis', children: [
      { id: 'section-7-1', label: '7.1 Bioinformatics Workflow' },
      { id: 'section-7-2', label: '7.2 Software' },
      { id: 'section-7-3', label: '7.3 Data Statistics' },
      { id: 'section-7-4', label: '7.4 Denovo Assembly' },
      { id: 'section-7-5', label: '7.5 Assembly Completeness Check' },
      { id: 'section-7-6', label: '7.6 SSR Identification' },
      { id: 'section-7-7', label: '7.7 Non-coding RNA Prediction' },
      { id: 'section-7-8', label: '7.8 Coding Gene Prediction' },
      { id: 'section-7-9', label: '7.9 GO Sequence Distribution' },
      { id: 'section-7-10', label: '7.10 Pathway Analysis' },
      { id: 'section-7-11', label: '7.11 Comparative Analysis' },
      { id: 'section-7-12', label: '7.12 AMR Gene Identification Analysis' },
  ]},
  // ...
];
```

---

## SECTION 9 — Workflow Diagram Specification

The reference report's own workflow figure (Figure 5) already establishes the canonical node set and connections; the rebuilt inline-SVG version must preserve this exact topology while restyling to the brand palette:

1. **Input** — *HQ Data* → data node (rounded rect, dark-filled anchor per Section 9 convention)
2. ↓ *SPAdes* → **De novo Assembly** → process node
3. From **De novo Assembly**, the diagram forks into **two simultaneous paths**:
   - **Left branch** — *Misa, tRNAscan-SE, Barrnap* (tool label on the connecting arrow) → **SSRs, tRNAs, rRNAs** (single combined output node, matching the reference figure's compact grouping)
   - **Down branch** — *BUSCO* (tool label on the arrow) → **Completeness Analysis** → process node
4. ↓ *Augustus* → **Gene Prediction** → process node
5. From **Gene Prediction**, the diagram forks into **two parallel branches**:
   - **Branch A** — *Blastp* (tool label) → **Functional Annotation** → process node, which itself fans out into four database output nodes: **NR**, **Uniprot**, **KOG**, **Pfam** (data nodes, evenly spaced in a row beneath Functional Annotation)
     - From **NR** specifically: ↓ *Blast2GO* (tool label) → **Gene Ontology** → data node
   - **Branch B** — *KEGG-KAAS Server* (tool label) → **Pathway Analysis** → process node (drawn to the right of Functional Annotation, at the same vertical level)
6. (Not depicted as a node in the reference figure, but present in the report body and should be added as two additional trailing nodes for completeness in the rebuilt diagram, connected from Functional Annotation/Gene Ontology): **Comparative Analysis** (Venn across NR/Pfam/Uniprot/KOG) → **AMR Screening** (ABRicate) → **Deliverables**

**Node shape/color conventions:**
- **Rounded rectangles** (`rx:8`) = process/stage nodes (HQ Data, De novo Assembly, Completeness Analysis, Gene Prediction, Functional Annotation, Pathway Analysis) — fill `var(--primary-color)` at reduced opacity (~85%) with white text, matching the reference figure's lavender-blue process boxes restyled to brand navy.
- **Rounded rectangles, lighter fill** = terminal data/output nodes (SSRs/tRNAs/rRNAs, NR, Uniprot, KOG, Pfam, Gene Ontology, Comparative Analysis, AMR Screening, Deliverables) — fill `var(--secondary-color)` at ~15% opacity with `var(--secondary-color)` border/text, matching the reference figure's green output boxes restyled to brand orange.
- **Arrows**: `stroke: var(--border-color); stroke-width:2; marker-end:url(#arrowhead);` with the arrowhead in `var(--primary-color)`. Tool-name arrow labels (SPAdes, Misa/tRNAscan-SE/Barrnap, BUSCO, Augustus, Blastp, KEGG-KAAS Server, Blast2GO) are **required**, not optional, since the reference figure uses them as the primary way of communicating which tool performs each transition — bold, `12px`, positioned just above/beside the arrow they label.
- Deliver as raw inline `<svg>` (preferred, for crisp print/zoom) sized to a `viewBox` around `900×760` (taller than the bacterial-pipeline diagram, to accommodate the extra Completeness/SSR branch), or as a rasterized `workflow_figure_src` base64 PNG if the diagram is produced by an external tool — inline SVG is strongly preferred per Section 11.

---

## SECTION 10 — Per-Section Scientific Narrative Templates

> Full, publication-quality copy. Reproduce verbatim in the corresponding section body; do not paraphrase. `{{placeholder}}`-style markers indicate where sample names/counts/data-driven values should be interpolated by EJS — everything else is fixed prose.

### 7.3 Data Statistics
> Next-generation sequencing of the submitted samples was carried out on the Illumina platform, generating high-throughput paired-end reads for each library. Raw sequencing reads were first assessed for base-call quality, adapter contamination, and per-cycle quality distribution. The raw data statistics presented in Table 1 summarize, for each sample, the total number of forward (R1) and reverse (R2) reads, the combined total read count, the total number of bases sequenced, and the overall data yield in gigabases. These metrics provide a first checkpoint on sequencing depth and library complexity ahead of downstream assembly and annotation. Prior to any further analysis, raw reads were subjected to stringent quality filtering to remove low-quality bases and residual adapter sequences; only the resulting high-quality (HQ), filtered reads were carried forward into de novo assembly and all subsequent bioinformatics steps. The raw sequencing data for all samples is provided in the data deliverables folder **"01_Raw_Data"**.

### 7.4 Denovo Assembly
> Filtered, high-quality paired-end reads for each sample were assembled de novo using the SPAdes assembler. Assembly summary elements reported for the final assembly — scaffold counts, genome size, and length statistics — were computed from the resulting scaffold set using an in-house Perl script. A scaffold is a contiguous sequence block in which gaps between adjoining, order- and orientation-supported contigs are represented by runs of "N" characters; assembly contiguity is summarized by the N50 statistic, defined as the sequence length at which 50% of the total assembled genome is contained in scaffolds of that length or longer. Table 2 reports, per sample, the total number of scaffolds, genome size both including and excluding gap ("N") characters, the scaffold N50 value, and the average, maximum, and minimum scaffold lengths.{{#if contaminant_screening.performed}} The primary assemblies were additionally screened for similarity against the NCBI Nucleotide (NT) database, and scaffolds showing matches to {{contaminant_screening.excluded_species}} were excluded from the assembly; the statistics presented above reflect the assembly after removal of these contaminant sequences.{{/if}} The accompanying scaffold length distribution table and bar chart, generated per sample, group scaffolds into size bins and plot the number of scaffolds falling into each bin, offering a visual complement to the summary statistics and highlighting whether the assembly is dominated by a small number of large scaffolds or fragmented across many shorter pieces. Assembly output files (scaffold FASTA sequences and length-distribution data) are provided in the data deliverables folder **"02_Denovo_Assembly"**.

### 7.5 Assembly Completeness Check
> Genome assembly completeness was assessed using BUSCO (Benchmarking Universal Single-Copy Orthologs) against the **{{busco_reference_db}}** reference lineage database. BUSCO provides a quantitative estimate of assembly completeness by searching for a curated set of single-copy orthologous genes that are expected to be present, in a single copy, across essentially all genomes within the chosen lineage; each searched ortholog is classified as Complete and single-copy, Complete and duplicated, Fragmented, or Missing in the assembly. Table 4 reports these counts and percentages per sample, alongside the total number of BUSCO groups searched, and the accompanying stacked-bar figures visualize the same breakdown for each sample. A high proportion of Complete, single-copy BUSCOs supports both the completeness and the correctness of the assembly, whereas an elevated proportion of Fragmented or Missing BUSCOs can indicate incomplete genome recovery — often attributable to insufficient sequencing depth/coverage relative to genome size or complexity — and should be interpreted alongside the raw data yield and assembly statistics reported in the preceding sections.

### 7.6 SSR (Simple Sequence Repeats) Identification
> Simple sequence repeats (SSRs), also known as microsatellites, are tandem repeats of short nucleotide motifs (2–6 bp) that are highly polymorphic and ubiquitously distributed across known genomes, making them valuable markers for genotyping, population genetics, and marker-assisted studies. SSRs were identified in the assembled scaffold sequences of each sample using the MISA Perl script, applying the standard repeat-count criteria listed above. Table 5 summarizes, per sample, the total number and size of sequences examined, the total number of SSRs identified, the number of SSR-containing sequences, the number of sequences containing more than one SSR, and the number of SSRs occurring in compound formation (i.e., two or more SSRs positioned close enough together to be treated as a single compound locus). Table 6 further breaks down the identified SSRs by repeat unit size (di- through hexa-nucleotide). To support downstream marker development, each identified SSR was extracted together with 150 bp of flanking sequence on both the upstream and downstream sides, as illustrated in the schematic above, using an in-house Python script; Table 7 reports how many of the total identified SSRs carried the full 150 bp of flanking sequence on both sides and were therefore suitable for primer design. Primer3 was used to design primers against these flanking sequences using the parameters listed above, and the number of SSR loci for which primers were successfully designed is reported per sample. Detailed SSR identification results, flanking-sequence FASTA files (in which SSR repeat regions are represented in CAPITAL letters and flanking sequence in lowercase), and the designed primer sequences are provided in the data deliverables folder **"13_SSR_Identification"**.

### 7.7 Non-coding RNA
**Identification of tRNAs:**
> Transfer RNA (tRNA) genes were identified using tRNAscan-SE, run in bacterial search mode with the `–omf` output-format parameter, which combines covariance-model and sequence-based scanning to detect tRNA genes with high sensitivity, including selenocysteine tRNAs and tRNA-derived pseudogenes, and to classify each detected tRNA by its decoded amino acid. A complete, appropriately diverse complement of tRNA genes is a basic requirement for accurate and efficient translation. Table 8 summarizes the tRNA genes detected per sample, including tRNAs decoding the standard 20 amino acids, selenocysteine tRNAs, any possible suppressor tRNAs, tRNAs of undetermined isotype, predicted tRNA-derived pseudogenes, and the overall total. Detailed tRNA prediction results are provided in the data deliverables folder **"03_tRNAs"**.

**Identification of rRNAs:**
> Ribosomal RNA (rRNA) genes were predicted using the Barrnap software package, run in bacterial mode, which identifies rRNA genes by homology to curated reference rRNA sequence models. Table 9 reports the number of 18S, 28S, 5S, and 5.8S rRNA genes identified per sample, along with the total. Detailed rRNA prediction results are provided in the data deliverables folder **"04_rRNAs"**.

### 7.8 Coding Gene Prediction
**Augustus prediction:**
> The assembled scaffolds from each sample were subjected to coding gene prediction using AUGUSTUS. Because Augustus is a eukaryotic gene-prediction tool, it was run using the **{{gene_prediction_model}}** trained gene model, selected as the closest well-characterized reference available for the organism under study. Table 10 reports, per sample, the total number of predicted coding genes, the total and average predicted gene length, and the maximum gene length observed. Predicted gene FASTA sequences (CDS, coding, and protein) are provided in the data deliverables folder **"05_Gene_Sequences"**, and the accompanying gene length distribution table and per-sample bar charts summarize how predicted gene lengths are distributed across size bins.

**BLAST vs NR:**
> Predicted protein sequences from each sample were queried against the NCBI non-redundant (NR) protein database using BLASTP, applying an e-value threshold of **{{blast_nr_evalue}}** to retain only statistically significant hits. Table 12 reports, per sample, the total number of predicted proteins searched, the number returning at least one significant hit, and the number with no hit. Aggregating the top BLAST hit for every annotated gene produces a top-hit species distribution, summarized in the accompanying figures for each sample; a distribution concentrated on the expected organism (or its closest relatives) supports the integrity of the assembly and gene predictions, while an unexpected or broadly scattered distribution can flag possible contamination or mis-assembly. Complete NR annotation output is provided in the data deliverables folder **"06_Gene_Annotation_NR"**.

**BLAST vs Pfam/Uniprot/KOG:**
> To complement NR annotation with domain-level and orthology-based functional context, predicted proteins were additionally searched, using BLASTP at the same e-value threshold, against the Pfam domain database, the manually curated UniProt/Swiss-Prot database, and the KOG (eukaryotic Orthologous Groups) database. Querying multiple, independently curated databases increases confidence in functional assignments and captures complementary facets of gene function: Pfam identifies conserved protein domains and structural/functional motifs, UniProt provides high-quality, experimentally supported functional annotation, and KOG assigns genes to broad, evolutionarily conserved eukaryotic functional categories spanning information storage and processing, cellular processes and signaling, and metabolism. Per-sample statistics for all three databases are reported in Tables 13–15, and the accompanying KOG functional classification figures summarize, per sample, the number of genes assigned to each KOG functional category, giving an at-a-glance functional profile of the genome. The Top-10 Pfam domains tables list the most frequently observed Pfam domains per sample together with their hit counts, highlighting the dominant functional/structural themes present in the predicted proteome. Output from these searches is provided in the data deliverables folders **"07_Gene_Annotation_Uniprot"**, **"08_Gene_Annotation_Pfam"**, and **"09_Gene_Annotation_KOG"**.

### 7.9 GO Sequence Distribution
> Gene Ontology (GO) annotation was obtained for NR-annotated proteins using Blast2GO, which maps BLAST hit information onto the GO term hierarchy to assign functionally informative terms to each gene. GO sequence distribution specifies, for each of the three independent GO domains — Biological Process (BP), Cellular Component (CC), and Molecular Function (MF) — the annotated functional groups to which genes with similar functions are assigned; a single gene may carry more than one GO term across these categories. Table 19 summarizes, per sample, the number of sequences successfully assigned at least one GO term, along with counts broken down across the BP, CC, and MF domains. The accompanying GO Level-2 distribution figures present the second-level GO categories represented in each sample's annotation set, offering a broad functional snapshot of the genome and supporting comparative functional characterization across samples. The full list of genes annotated in each GO category is provided in the data deliverables folder **"10_Gene_ontology_for_NR"**.

### 7.10 Pathway Analysis
> Pathway analysis, ortholog assignment, and mapping of predicted genes to biological pathways were performed using the KEGG Automatic Annotation Server (KAAS). All predicted gene sequences from each sample were compared against the KEGG reference gene sets using BLASTP, applying the KAAS webserver's default bit-score threshold of **{{kaas_params.bitscore_threshold}}**. The mapped proteins represent metabolic pathways for major biomolecule classes — carbohydrates, lipids, nucleotides, amino acids, glycans, cofactors, vitamins, terpenoids, and polyketides, among others — as well as genes involved in genetic information processing, environmental information processing, and cellular processes. Table 20 presents this mapping as a hierarchy of KEGG Level 1 categories and their constituent Level 2 sub-categories, together with the number of genes assigned to each, per sample. The representative pathway figure illustrates one such mapped pathway in detail, with genes identified in the sample's genome highlighted directly on the standard KEGG pathway diagram. Detail of the genes falling within each particular pathway, along with the full set of pathway images, is provided in the data deliverables folder **"11_Gene_Pathways"**.
>
> **Note (threshold):** Non-specific-organism KEGG pathway hits are obtained in the pathway results as a consequence of the lenient bit-score threshold (bit score: {{kaas_params.bitscore_threshold}}) applied by the KAAS webserver; pathway assignments should therefore be treated as putative and are best used for broad functional context rather than as definitive, organism-specific evidence of a particular metabolic capability.
> **Note (deliverables):** Pathway statistics and the related KEGG pathway images are provided in the data deliverables folder **"11_Gene_Pathways/kegg_pathway_images"**.

### 7.11 Comparative Analysis
> To assess the degree of consistency and complementarity across the functional annotation databases used in this analysis (NR, Pfam, UniProt, and KOG), a Venn diagram was generated per sample summarizing the overlap in gene annotation coverage across the four database searches. Genes falling within the shared, central region of the diagram received a consistent functional signal across multiple independent databases, lending higher confidence to their assigned function; genes unique to a single database's annotated set typically reflect either database-specific detection sensitivity or genes whose functional signal is only captured by that database's particular reference content. Reviewing this overlap supports a more complete picture of overall functional annotation coverage and highlights which portion of the predicted gene set carries the strongest multi-database functional support. Venn diagram output and the underlying comparative annotation data are provided in the data deliverables folder **"12_Comparative_Annotations"**.

### 7.12 AMR Analysis
> Antimicrobial resistance (AMR) and virulence gene content was screened using ABRicate, a bioinformatics tool designed for rapid, efficient screening of nucleotide sequences — such as assembled genomes or metagenomic datasets — against curated databases of AMR genes, virulence factors, plasmids, and other genetic elements. For this analysis, de novo assembled scaffolds for each sample were used as input and screened against the following databases: **{{abricate_databases}}**. By default, ABRicate reports a hit only where a query sequence meets or exceeds a minimum DNA identity of **{{abricate_identity_threshold}}%** and a minimum DNA coverage of **{{abricate_coverage_threshold}}%** relative to the reference gene — a threshold intended to balance sensitivity with confidence in the gene-level match.{{#if no_hits}} Result statistics obtained for all screened databases are summarized below; no hits were obtained against any of the databases for any sample, and empty result files were therefore generated for each database.{{else}} Table X summarizes, per sample and per database, the number of genes detected meeting this criterion; a non-zero count in a given database column indicates that the corresponding resistance or virulence determinant(s) were identified in that sample's assembly and warrants closer inspection of the underlying per-hit report (gene identity, coverage, and flanking context) for further interpretation.{{/if}}

---

## SECTION 11 — Quality & Style Rules

1. Every directory/folder name appearing in body text must be wrapped as `<strong class="dir">"folder_name"</strong>` with `font-family: var(--font-mono)`.
2. Any text delimited by double quotes in source copy (`"..."`) renders as `<strong>` bold — this includes quoted kit names, folder names, gene-model names, and emphasized terms.
3. Figure captions always follow the exact format used by the reference report: `Figure [n]: [Description]` — note that the reference report numbers figures **sequentially across the entire document** (Figure 1 = gel, Figure 2–4 = TapeStation, Figure 5 = workflow, Figure 6–8 = scaffold distributions, Figure 9–11 = BUSCO plots, etc.), **not** per-subsection (`Figure 7.4.x`) as in some other Unigenome report types — the template must maintain a single running figure counter across the whole document, incremented via an EJS counter variable, never hardcoded per-section numbers.
4. Table titles follow the reference report's own numbering convention (`Table 1`, `Table 2`, ... `Table 20`, sequential across the document, not `TABLE [section].[n]`) — again driven by a single running EJS table counter, matching Section 3 rule above; do not reintroduce a per-section table-numbering scheme from other report templates.
5. Note boxes always use the standard inline-note style (left border, italic, `Note:` prefix) — never ad hoc styling.
6. The Pathway Analysis section (7.10) must always include **two** notes: (a) the lenient-threshold warning, (b) the deliverables folder reference. Never combine them into one note.
7. Every section referencing a deliverables folder must carry an inline note pointing to it — no folder reference should appear as unstyled body text. Conversely (see rule 13), a section must **not** fabricate a deliverables-folder note if no such folder exists in the actual `deliverables_tree` for the given project (e.g., Assembly Completeness Check / BUSCO, and AMR when no hits are found).
8. TapeStation images must always be displayed with the sample ID label directly beneath the image, inside its card.
9. Bulky multi-sample image sets (BUSCO plots, top-hit species distribution, KOG classification, GO Level-2 distribution) stack vertically one-per-sample rather than gridding, since these are wide, legend-heavy horizontal charts that lose legibility when compressed side-by-side; Venn diagrams and Pfam tables, which are compact, use the responsive grid layout instead (5.2, 6 §7.8, §7.11).
10. Every chart `<canvas>` must have a globally unique `id` attribute to prevent Chart.js instance conflicts.
11. All images are embedded as base64 data URIs — no external/relative image `src` references — to guarantee the exported HTML is fully portable and offline-viewable.
12. The report must degrade gracefully and remain legible/printable as a PDF with JavaScript disabled: interactive Chart.js canvases (bar charts, BUSCO stacked bars) need a static table fallback (5.6, 5.7); scroll-spy/accordion/hamburger behavior is purely progressive enhancement and their absence must not hide any content (accordions should default to **expanded** in a no-JS context, e.g., via a `<noscript>` stylesheet override).
13. The deliverables tree (5.4, Section 6 §8) and every inline deliverables-folder note (rule 7) must be generated from the actual `deliverables_tree` data for the given project — never hardcode a fixed 13-folder (or any other fixed-count) template, since the folder set varies by pipeline outcome (e.g., a project with AMR hits would add a numbered AMR folder that the reference project, with no hits, entirely lacks).
14. Status/remarks values in QC tables (e.g., `"QC PASS"` in the Qubit table) should render as a small colored status pill (green for pass-like values, amber/red for flagged values such as `"Client confirmation required"`) rather than plain text, so pass/attention states are visually scannable — the color mapping should be driven by a small allow-list of known status strings, defaulting to neutral gray styling for any unrecognized value rather than guessing intent.
15. The workflow diagram (7.1) and its caption participate in the same running figure counter as rule 3 — it is not exempt from sequential numbering just because it sits at the top of the Bioinformatics Analysis section.

---

## SECTION 12 — What's Missing from the Current Report (Improvements to Make)

- **No sidebar navigation** in the current report → add a sticky, collapsible sidebar TOC covering all 8 top-level sections and all 12 bioinformatics subsections (Section 2.2).
- **No scroll-spy** → add active-link highlighting driven by `IntersectionObserver` (Section 2.2).
- **No interactive charts** — scaffold length distribution, gene length distribution, and BUSCO completeness are static matplotlib-style images → replace with responsive Chart.js bar/stacked-bar charts (Sections 5.6, 5.7), each with a static-table print fallback.
- **No styled/dark-header tables** — current tables are plain, unstyled Word/LaTeX exports (including the 20-row pathway table and the multi-column BUSCO/SSR tables) → upgrade to the full styled table system (dark header, zebra striping, hover state, right-aligned numerics) in Section 5.1.
- **No note/callout components** — cautionary or contextual remarks (e.g., the contaminant-screening note in 7.4, the AMR no-hits note in 7.12, the KAAS lenient-threshold note in 7.10) are indistinguishable from body text → introduce the two standardized note/inference box variants (Section 5.3).
- **No cover page branding** — the current cover is plain centered text → add the dual-logo header row, report-type badge, and structured submitted-to/submitted-by block (Section 3).
- **Redundant page headers on every page** — the lab's full address is reprinted at the top of every LaTeX-exported page → remove entirely; retain the address only once, in the cover page's "Submitted by" block.
- **No mobile layout** — the current report is a fixed-width print export → make the entire template fully responsive (Section 2.7), including the 3-sample TapeStation, BUSCO, and Venn diagram grids.
- **Hardcoded sample names and hardcoded pipeline outputs** — sample-specific rows/figures (three BUSCO plots, three scaffold-distribution charts, three Pfam tables, three KOG figures, etc.) and even structural elements like the AMR result presence/absence and the deliverables folder count are manually authored per project in the source → refactor every sample-specific block to loop dynamically over `samples[]`, and make all conditional content (contaminant-screening note, AMR results-vs-no-hits branching, deliverables folder list) fully data-driven so the same template renders correctly whether a project has 1 sample or 6, and whether AMR screening found hits or not.
- **No deliverables tree styling** — the folder tree is plain monospaced text → implement the terminal-style component (Section 5.4), generated from data rather than a fixed folder count (Section 11 rule 13).
- **Fragmented pathway table** — the 40+-row KEGG pathway distribution table currently splits awkwardly across printed pages → render it as a single horizontally-scrollable table with `break-inside: avoid` guarding (Section 11, Section 6 §7.10).
- **Misformatted, disconnected Pfam tables** — the current report's three per-sample Pfam tables are laid out inconsistently (two side by side, one below) → replace with a uniform, responsive CSS grid two-or-three-column layout (Section 6 §7.8).
- **Sequential figure/table numbering is not systematized** — the current report numbers figures and tables sequentially by hand (up to Figure 27 / Table 20), which is fragile to edit and easy to get wrong when regenerating with different sample counts or omitted sections (e.g., AMR with no hits) → drive both counters from EJS running counters (Section 11 rules 3–4).
- **Narrative copy quality** — existing methodology/interpretation text is terse, inconsistent in tense, and thin on transitions, and several sections (BUSCO, SSR) have no interpretive narrative at all beyond raw tables → replaced/added throughout with the polished, publication-quality paragraphs supplied verbatim in Section 10.

---

*End of specification.*