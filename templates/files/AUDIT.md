# RNA-Seq Report Template - Architectural Audit

**File Size:** 4,548 lines (single monolithic EJS file)  
**Current State:** Fully functional but unmaintainable  
**Key Issues:** Severe code duplication, mixed concerns, poor modularity

---

## 1. CRITICAL FINDINGS

### 1.1 Monolithic Architecture
- **Problem:** All HTML, CSS, JavaScript, and EJS logic in a single 4,548-line file
- **Impact:** Impossible to maintain, edit, or automate
- **Ripple Effects:** 
  - Any content change requires reading entire file
  - Scientists cannot edit sections without understanding full structure
  - No reusable components
  - Difficult to test

### 1.2 Massive Code Duplication

#### CSS Duplication (≈2,500 lines of styles):
- **Typography:** `h1`, `h2`, `h3`, `h4`, `p` defined multiple times with variations
- **Spacing:** `margin`, `padding` repeated across components
- **Borders/Shadows:** `.card-shadow`, `.radius-*` defined but values hardcoded in many places
- **Colors:** Color values hardcoded instead of using CSS variables consistently
- **Tables:** Table styling appears 3+ times in different contexts
- **Cards:** `.tapestation-card`, `.figure`, `.info-box` share 80% styling
- **Print Media:** Repeated `@media print` rules for similar elements

#### HTML Duplication:
- **Figure Layout:** Repeated `<div class="figure"><img><div class="caption">` pattern
- **Cards:** Same wrapper pattern in `tapestation-grid`, tab-panels, and component sections
- **Tables:** Repeated `<div class="table-wrapper"><table>` pattern
- **Section Headers:** Multiple variations of heading patterns (h2, h2 with numbers, etc.)
- **Status Badges:** Repeated badge markup with different classes
- **Info Boxes:** Repeated alert/info-box pattern

#### EJS Duplication:
- **Conditional Rendering:** `<% if (...) %>` patterns repeated for novel_isoforms_count, DGE sections, etc.
- **Section Numbering:** Manual calculation of section numbers (hasNovel ? 8 : 7) scattered throughout
- **Navigation Links:** TOC constructed manually with inline numbering logic
- **Chart Rendering:** DGE chart has hardcoded logic; other charts would need duplication
- **Table Rendering:** Each table is hand-constructed; no reusable table component
- **Image Rendering:** Tapestation images, QC images, enrichment plots all have unique markup

### 1.3 JavaScript Issues

#### Repeated Logic:
- **Event Listeners:** TOC toggle and link click handlers have duplicated selectors and logic
- **Scroll Spy:** Active link highlighting implemented twice (click and scroll)
- **Submenu Toggle:** `toggleSubmenu` function logic repeated in multiple places
- **Chart Initialization:** Only one chart (DGE) is rendered; adding others requires duplication

#### Poor Modularity:
- 500+ lines of inline JavaScript in `<script>` tag
- No helper functions for common DOM operations
- No separation of concerns (TOC, charts, scroll spy all mixed)
- Event delegation not used; direct element selectors repeated

### 1.4 EJS Variables and Conditionals

**Variables requiring documentation:**
```
- project_id, logo_path, report_date
- client_name, client_org, submitted_to
- novel_isoforms_count (boolean flag affecting section numbering!)
- dge_chart_labels, dge_chart_up, dge_chart_down
- tapestation_images, qc_images
- func_assets (kegg_results_xlsx, kegg_pathway_image_src, enrichment_plots)
- correlation_plots, pca_plots
- dge_data, go_results_xlsx, qc_statistics
```

**Problematic Conditional Logic:**
- `hasNovel` flag forces renumbering of sections 7-9 (brittle)
- Multiple nested `<% if %>` statements for optional sections
- No centralized feature flags or configuration

### 1.5 CSS Architecture Issues

#### Organizational Problems:
- CSS variables defined at :root but not consistently used
- Mix of utility classes, component styles, and state styles
- Responsive rules scattered throughout instead of grouped
- Print styles mixed with screen styles instead of separated
- No clear naming convention for related styles

#### Specific Redundancies:
```
Typography scattered:
- h1, h2, h3, h4 (lines 91-99, 431-437, 461-490, 528-537) 
- .title, .subtitle (lines 432-446)
- Various font-size/weight combinations repeated

Spacing patterns repeated:
- margin-bottom patterns (12px, 18px, 22px, 28px, 30px, etc.)
- padding patterns (12px, 14px, 18px, 22px, etc.)
- gap patterns (6px, 8px, 24px, 32px, etc.)

Shadows hardcoded multiple places instead of using variables
Radius values hardcoded in many selectors

Colors hardcoded:
- #0F2547, #2B6CB0, #E06D1B used directly in some places
- Others use variables inconsistently
```

---

## 2. REPORT STRUCTURE ANALYSIS

### Current Sections (must all be preserved):
1. **Cover Page** - Dynamic project details, client info
2. **Inline TOC** - Static TOC with manual page numbers
3. **Sidebar TOC** - Interactive navigation (fixed, collapsible)
4. **Project Details** - Project metadata
5. **Sample Details** - Sample information
6. **Methods** - 6 subsections with detailed explanations
7. **QC & TapeStation** - Lab equipment results with images
8. **Bioinformatics Analysis**:
   - Workflow overview
   - Software details (table)
   - **Data Statistics** (dynamic section)
   - **Reference Genome** (dynamic section)
   - **Mapping Results** (dynamic charts/tables)
   - **Transcript Assembly** (conditional on novel_isoforms_count)
   - **Novel Isoforms** (conditional)
   - **DGE Analysis** (section numbering depends on novel flag)
   - **Correlation Analysis** (conditional)
   - **PCA Analysis** (conditional)
   - **Enrichment Analysis** (conditional)
9. **Deliverables** - Terminal-style file tree

### Dynamic/Conditional Sections:
- Novel isoforms section (appears/disappears based on `novel_isoforms_count`)
- DGE, Correlation, PCA, Enrichment sections (appear if data exists)
- Chart rendering (DGE bar chart currently; enrichment plots as images)

### Content That Cannot Be Removed:
- All method descriptions
- All explanatory text
- All captions
- All section headings
- All report logic
- All data variables
- All conditional rendering

---

## 3. AUTOMATION BOTTLENECKS

### Current Pain Points:
1. **Section Numbering:** Manual, error-prone, breaks when adding optional sections
2. **TOC Generation:** Built manually into HTML; should be generated from sections
3. **Chart Rendering:** Only DGE chart implemented; adding others requires code duplication
4. **Image Paths:** Hardcoded in multiple places; brittle to changes
5. **Table Construction:** Each table is unique HTML; no standard component
6. **Data Mapping:** No clear separation between data and presentation
7. **Content Updates:** Scientist must find text in 4,548-line file

### Automation Opportunities:
- Extract section data into JSON-like structures
- Generate TOC dynamically from sections array
- Create reusable chart renderer
- Standardize table component
- Parametrize repeated HTML patterns
- Centralize configuration

---

## 4. MANUAL EDITING PAIN POINTS

### For a Non-Developer (Scientist):
1. **Finding Content:** 4,548 lines, no organization
   - "Where is the Methods section?" → Have to search and read HTML
   - "Where is the PCA explanation?" → Scattered across multiple HTML blocks

2. **Editing Text:** Must find exact HTML tags
   - Changing a caption requires finding `<div class="caption">`
   - Removing a sentence requires understanding HTML nesting
   - Adding emphasis requires HTML markup knowledge

3. **Adding Figures:** No clear pattern
   - Each figure type (tapestation, QC, enrichment) has different markup
   - Must copy-paste and modify existing markup
   - Risk of breaking styles

4. **Updating Tables:** Highly inefficient
   - Manual HTML `<table>` construction
   - Adding rows means adding `<tr><td>` pairs
   - Alignment and formatting scattered in CSS

5. **Understanding Conditionals:** Complex logic
   - `<% if (hasNovel) %>` affects numbering; unclear impact
   - `<% if (func_assets && func_assets.kegg_results_xlsx) %>` conditions buried in markup
   - No documentation of when sections appear/disappear

---

## 5. MAINTAINABILITY ISSUES

### Technical Debt:
- **No Component Abstraction:** Every similar element rebuilt from scratch
- **No Data Layer:** Variables directly embedded in template logic
- **No Configuration:** Hardcoded values, no settings object
- **No Validation:** No checks that required variables exist
- **No Error Handling:** Missing data silently produces bad output
- **No Testing:** Impossible to unit test; entire file is template

### Knowledge Silos:
- How section numbering works → Must read lines 2-5 and trace through
- How TOC synchronizes with sections → Must read entire JavaScript section
- How conditionals affect page structure → Must trace multiple files mentally
- How responsive design works → Must understand media queries scattered across file

---

## 6. SCALABILITY ISSUES

### Adding New Features:
1. **New Chart Type:** Requires modifying JavaScript chart initialization (1 place), HTML template (1+ places), CSS styling (multiple places)
2. **New Section:** Requires updating TOC (sidebar + inline), section numbering logic, and adding HTML content
3. **New Conditional Section:** Requires adding feature flag, updating section numbering, updating TOC construction
4. **New Status Badge Style:** Requires adding CSS class (searching for existing badges), understanding naming pattern, possibly updating HTML

### Growing Codebase:
- File is already unmaintainable at 4,548 lines
- Adding 20% more content makes it 5,458 lines (worse)
- Adding templates for other report types means duplicating large portions

---

## 7. SPECIFIC CODE PATTERNS TO REFACTOR

### Pattern 1: Repeated Card Markup
```html
<!-- Appears 3+ times with variations -->
<div class="tapestation-card">
  <img src="...">
  <span>...</span>
  <div class="mono">...</div>
</div>
```
**Refactor to:** `<%- renderCard(data) %>` helper

### Pattern 2: Repeated Table Wrapper
```html
<!-- Every table wrapped like this -->
<div class="table-wrapper">
  <div class="table-title">...</div>
  <table>...
</div>
```
**Refactor to:** `<%- renderTable(title, data) %>` helper

### Pattern 3: Repeated Figure Pattern
```html
<!-- Every figure follows this -->
<div class="figure">
  <img src="...">
  <div class="caption">...</div>
</div>
```
**Refactor to:** `<%- renderFigure(src, caption) %>` helper

### Pattern 4: Repeated Section Headers
```html
<!-- Different variations of headers -->
<h2>5.1. Section Name</h2>
<h2 id="section-id">5.2. Another Section</h2>
```
**Refactor to:** `<%- renderSectionHeader(num, title, id) %>` helper

### Pattern 5: Repeated Conditional Section Blocks
```ejs
<% if (typeof data !== 'undefined' && data && data.length > 0) %>
<% if (func_assets && (func_assets.kegg_results_xlsx || func_assets.kegg_pathway_image_src)) %>
```
**Refactor to:** Helper that checks safely

### Pattern 6: Repeated CSS Variable Overrides
Multiple selectors repeating the same color/spacing tweaks
**Refactor to:** Utility classes + CSS variables

### Pattern 7: Repeated JavaScript Selectors
```js
document.querySelectorAll('#TOC a').forEach(...) // appears 5+ times
document.querySelectorAll('#TOC .toc-submenu') // appears 4+ times
```
**Refactor to:** Cached selectors + event delegation

---

## 8. SUMMARY: CRITICAL CHANGES NEEDED

### Priority 1 (Structure):
- [ ] Break monolithic file into modules
- [ ] Extract CSS into logical groups with imports
- [ ] Separate HTML components into reusable partials
- [ ] Extract JavaScript into modular functions

### Priority 2 (Duplication):
- [ ] Create helper functions for repeated EJS patterns
- [ ] Create component templates for cards, figures, tables, sections
- [ ] Consolidate CSS into variables and utility classes
- [ ] Centralize JavaScript event handling and DOM utilities

### Priority 3 (Configuration):
- [ ] Create data configuration object
- [ ] Extract hardcoded values to variables
- [ ] Document feature flags
- [ ] Create section registry for automatic numbering

### Priority 4 (Maintainability):
- [ ] Add comments explaining complex logic
- [ ] Create README for extending template
- [ ] Document variable requirements
- [ ] Create migration guide

### Priority 5 (Automation):
- [ ] Generate TOC from sections array
- [ ] Implement modular chart rendering
- [ ] Parametrize section construction
- [ ] Create template for adding new sections

---

## 9. WHAT MUST REMAIN UNCHANGED

✅ All written content (paragraphs, explanations, captions)  
✅ All variables used (data-binding patterns)  
✅ All conditional rendering logic (must work identically)  
✅ All section numbering (must compute same way)  
✅ All charts, tables, figures (must render same)  
✅ All report outputs (PDF, print, screen view)  
✅ Print layout and page breaks  
✅ Responsive behavior  
✅ Dynamic TOC navigation  
✅ Scroll spy highlighting  

---

## 10. RECOMMENDED ARCHITECTURE

**Target Structure:**
```
refactored-report/
├── layout/
│   ├── header.ejs          # Cover page, title, branding
│   ├── sidebar-toc.ejs     # Fixed TOC sidebar
│   └── inline-toc.ejs      # TOC page
├── components/
│   ├── card.ejs            # Reusable card component
│   ├── figure.ejs          # Reusable figure component
│   ├── table.ejs           # Reusable table component
│   ├── section.ejs         # Section wrapper with numbering
│   ├── chart.ejs           # Chart container
│   ├── info-box.ejs        # Info/alert box
│   └── badge.ejs           # Status badge
├── sections/
│   ├── 1-project-details.ejs
│   ├── 2-sample-details.ejs
│   ├── 3-methods.ejs
│   ├── 4-wetlab-qc.ejs
│   ├── 5-bioinformatics.ejs
│   ├── 5-dge.ejs
│   ├── 5-correlation.ejs
│   ├── 5-pca.ejs
│   ├── 5-enrichment.ejs
│   └── 6-deliverables.ejs
├── styles/
│   ├── _variables.css      # CSS variables only
│   ├── _base.css           # Base typography, resets
│   ├── _layout.css         # Layout (sidebar, container, spacing)
│   ├── _components.css     # Component styles (card, table, etc.)
│   ├── _utilities.css      # Utility classes
│   ├── _responsive.css     # Media queries
│   └── _print.css          # Print-specific styles
├── helpers/
│   ├── numbering.js        # Section numbering logic
│   ├── toc-builder.js      # TOC generation
│   ├── chart-renderer.js   # Chart initialization
│   ├── dom-utils.js        # DOM manipulation utilities
│   └── validators.js       # Data validation
├── data/
│   ├── sections.json       # Section configuration (optional, for future automation)
│   └── config.js           # Global configuration
├── report-comprehensive.ejs  # Main template (simplified)
└── README.md               # Documentation
```

This structure provides:
- **Clarity:** Each file has a clear purpose
- **Modularity:** Components are reusable
- **Maintainability:** Scientists can edit sections independently
- **Automation:** Sections can be generated from config
- **Scalability:** Adding new features doesn't bloat single file

---

## NEXT STEPS

1. **Phase 1:** Extract CSS into modular files
2. **Phase 2:** Create reusable EJS components
3. **Phase 3:** Refactor JavaScript into helpers
4. **Phase 4:** Reorganize sections into separate files
5. **Phase 5:** Centralize configuration
6. **Phase 6:** Add documentation and helpers for automation

**Goal:** Reduce complexity while maintaining 100% functional parity.
