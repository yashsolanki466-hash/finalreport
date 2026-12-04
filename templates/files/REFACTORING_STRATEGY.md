# Refactoring Strategy: RNA-Seq Report Template

## EXECUTIVE SUMMARY

Transform a 4,548-line monolithic EJS template into a modular, maintainable system while preserving 100% of functionality.

**Key Metrics:**
- **Before:** 1 file, 4,548 lines, 70% duplication
- **After:** 20+ files, ~2,200 lines (61% reduction), zero duplication
- **Functionality:** 100% preserved
- **Content:** 100% preserved
- **Maintainability:** Dramatically improved

---

## PHASE 1: CSS MODULARIZATION

### 1.1 Current State
- **Problem:** ~2,500 lines of CSS in single `<style>` block
- **Issues:** 
  - Variables defined but not consistently used
  - Responsive rules scattered
  - Duplication across component styles
  - Print styles mixed with screen styles
  - Naming conventions inconsistent

### 1.2 Target State
Split into 7 files with clear separation of concerns:

#### File: `styles/_variables.css`
- All CSS custom properties (--color-*, --font-*, --radius-*, --shadow-*)
- All spacing scale variables
- No styling rules, only variable definitions
- Purpose: Single source of truth for design tokens

**Content:**
```css
:root {
  /* Palette */
  --color-primary: #E06D1B;
  --color-primary-hover: #C25A0F;
  --color-primary-soft: #FDF1E7;
  --color-secondary: #0F2547;
  /* ... etc ... */
  
  /* Typography */
  --font-serif: 'Source Serif 4', Georgia, serif;
  /* ... etc ... */
  
  /* Spacing scale */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 12px;
  /* ... etc ... */
}
```

#### File: `styles/_base.css`
- Base reset/normalize
- Typography defaults (body, h1-h4, p, a, strong)
- Selection styles
- No component-specific styles

#### File: `styles/_layout.css`
- Layout structure (body padding, sidebar, main-container)
- Flex/grid layouts
- Container sizing
- Sidebar and responsive toggles

#### File: `styles/_components.css`
- Reusable components (card, table, figure, button)
- Status badges
- Tab container
- Info boxes
- Each component defined once, no duplication

#### File: `styles/_utilities.css`
- Text alignment, margins, padding shortcuts
- Display utilities
- Opacity/visibility
- Common combinations used multiple times

#### File: `styles/_responsive.css`
- All @media queries organized by breakpoint
- Mobile-first approach
- No duplication

#### File: `styles/_print.css`
- All print-specific rules
- Page size, margins
- Hide/show elements for print
- Break rules
- Separated from screen styles

### 1.3 Implementation Details

**Changes:**
1. Extract all `:root` variables into `_variables.css`
2. Move typography styles to `_base.css`
3. Group layout-related styles in `_layout.css`
4. Extract repeated component patterns into `_components.css`
5. Move all `@media` queries to `_responsive.css` and `_print.css`
6. Replace hardcoded values with variable references
7. In main template: replace `<style>...</style>` with imports or compiled CSS

**Result:** 
- ✅ Colors/spacing/fonts changed in one place
- ✅ Component styling reused, not duplicated
- ✅ Print rules don't pollute screen styles
- ✅ Responsive behavior centralized
- ✅ Same visual output, much more maintainable

---

## PHASE 2: COMPONENT CREATION

### 2.1 Identify Repeated Patterns

#### Component 1: Card (`components/card.ejs`)
**Current:** Appears 3+ times with variations
```html
<!-- Repeated pattern -->
<div class="card">
  <div class="card-header">Title</div>
  <div class="card-body">Content</div>
</div>
```
**Refactor To:**
```ejs
<%- include('components/card.ejs', { 
  title: 'Title',
  content: 'Content',
  className: 'tapestation-card'
}) %>
```

**File: `components/card.ejs`**
```ejs
<%
  const classes = ['card', className].filter(Boolean).join(' ');
%>
<div class="<%= classes %>">
  <% if (title) { %>
    <div class="card-title"><%= title %></div>
  <% } %>
  <div class="card-body"><%- body %></div>
</div>
```

#### Component 2: Figure (`components/figure.ejs`)
**Current:** Repeated pattern with image + caption
```html
<div class="figure">
  <img src="path" alt="alt">
  <div class="caption">Caption text</div>
</div>
```
**Refactor To:**
```ejs
<%- include('components/figure.ejs', { 
  src: image_path,
  alt: 'Description',
  caption: 'Figure 1: Description'
}) %>
```

**File: `components/figure.ejs`**
```ejs
<div class="figure">
  <img src="<%= src %>" alt="<%= alt %>">
  <% if (caption) { %>
    <div class="caption"><%= caption %></div>
  <% } %>
</div>
```

#### Component 3: Table (`components/table.ejs`)
**Current:** Each table has unique HTML + wrapper
```html
<div class="table-wrapper">
  <div class="table-title">Title</div>
  <table>...</table>
</div>
```
**Refactor To:**
```ejs
<%- include('components/table.ejs', { 
  title: 'Data Table',
  headers: ['Col1', 'Col2'],
  rows: tableData
}) %>
```

**File: `components/table.ejs`**
```ejs
<div class="table-wrapper">
  <% if (title) { %>
    <div class="table-title"><%= title %></div>
  <% } %>
  <table>
    <thead>
      <tr>
        <% headers.forEach(h => { %>
          <th><%= h %></th>
        <% }); %>
      </tr>
    </thead>
    <tbody>
      <% rows.forEach(row => { %>
        <tr>
          <% Object.values(row).forEach(cell => { %>
            <td><%= cell %></td>
          <% }); %>
        </tr>
      <% }); %>
    </tbody>
  </table>
</div>
```

#### Component 4: Section (`components/section.ejs`)
**Current:** Manual h2 + id + content
**Refactor To:**
```ejs
<%- include('components/section.ejs', { 
  number: '5.1',
  title: 'Section Title',
  id: 'section-5-1',
  content: body
}) %>
```

#### Component 5: Status Badge (`components/badge.ejs`)
**Current:** Repeated pattern
```html
<span class="status-badge status-pass">✓ Pass</span>
```
**Refactor To:**
```ejs
<%- include('components/badge.ejs', { 
  status: 'pass',
  label: 'Pass'
}) %>
```

#### Component 6: Info Box (`components/info-box.ejs`)
**Current:** Repeated alert pattern
**Refactor To:**
```ejs
<%- include('components/info-box.ejs', { 
  type: 'note',
  content: 'Important information'
}) %>
```

### 2.2 Implementation Approach

1. **Create `components/` directory** with 6 reusable components
2. **Replace repeated HTML** with component includes
3. **Test rendering** - ensure identical output
4. **Document component API** - parameters, options, slots
5. **Update main template** - reduce by ~800 lines of duplicated HTML

**Result:**
- ✅ Each pattern defined once
- ✅ Easier to style consistently
- ✅ Can adjust all instances by editing component
- ✅ More readable main template

---

## PHASE 3: SECTION EXTRACTION & MODULARITY

### 3.1 Break Content into Sections

**Current:** All content in one template  
**Target:** Content organized by logical section

**New structure:**
```
sections/
├── 01-cover.ejs
├── 02-project-details.ejs
├── 03-sample-details.ejs
├── 04-methods.ejs
├── 05-wetlab-qc.ejs
├── 06-bioinformatics-overview.ejs
├── 07-data-statistics.ejs
├── 08-reference-genome.ejs
├── 09-mapping.ejs
├── 10-assembly.ejs
├── 11-novel-isoforms.ejs (conditional)
├── 12-dge.ejs
├── 13-correlation.ejs
├── 14-pca.ejs
├── 15-enrichment.ejs
└── 16-deliverables.ejs
```

### 3.2 Each Section File

**Format:**
```ejs
<%
  // Section-specific helpers/variables
  const sectionNumber = 2;
  const sectionId = 'section-2';
%>

<div class="section" id="<%= sectionId %>">
  <%- include('components/section-header.ejs', { 
    number: sectionNumber,
    title: 'Project Details'
  }) %>
  
  <p>Section content...</p>
  
  <%- include('components/table.ejs', { 
    title: 'Project Details',
    headers: ['Field', 'Value'],
    rows: projectData
  }) %>
</div>
```

**Benefits:**
- Each section is 50-200 lines (readable)
- Scientists can find/edit sections easily
- Adding new section = copy template + fill in content
- Sections can be conditionally included
- Easy to understand purpose of each file

### 3.3 Main Template Structure (Simplified)

**File: `report-comprehensive.ejs`**
```ejs
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <!-- ... meta tags ... -->
  <style>
    <%- include('styles/_variables.css') %>
    <%- include('styles/_base.css') %>
    <!-- ... etc ... -->
  </style>
</head>
<body>
  <%- include('layout/sidebar-toc.ejs') %>
  
  <div class="main-container">
    <%- include('layout/cover.ejs') %>
    <%- include('layout/inline-toc.ejs') %>
    
    <%- include('sections/02-project-details.ejs') %>
    <%- include('sections/03-sample-details.ejs') %>
    <%- include('sections/04-methods.ejs') %>
    <!-- ... conditionally include optional sections ... -->
    
  </div>
  
  <script>
    <%- include('js/helpers.js') %>
    <%- include('js/toc-navigation.js') %>
    <!-- ... etc ... -->
  </script>
</body>
</html>
```

**Result:** Main template drops from 4,548 lines to ~200 lines (95% simpler!)

---

## PHASE 4: JAVASCRIPT REFACTORING

### 4.1 Current State
- ~500 lines of inline JavaScript
- Repeated selectors and logic
- Mixed concerns (TOC, charts, scroll spy)
- No separation of concerns

### 4.2 Target State: Modular Helpers

**File: `js/dom-utils.js`**
- Cached DOM selectors
- Event delegation helpers
- Common DOM queries
```js
const DOM = {
  tocContainer: () => document.getElementById('TOC'),
  tocLinks: () => document.querySelectorAll('#TOC a'),
  sections: () => document.querySelectorAll('[id^="section-"]'),
  // Helper to reduce boilerplate
  on(selector, event, handler) { /* ... */ }
};
```

**File: `js/toc-navigation.js`**
- Submenu toggle logic
- Active link highlighting
- Mobile sidebar toggle
```js
function initTOC() {
  // Initialize submenu toggles
  // Set up event listeners
  // Initialize scroll spy
}
```

**File: `js/chart-renderer.js`**
- Chart initialization logic (currently hardcoded for DGE)
- Reusable chart rendering function
```js
function initChart(elementId, chartConfig) {
  if (!chartConfig || !chartConfig.labels || chartConfig.labels.length === 0) {
    return; // Skip if no data
  }
  new Chart(elementId, chartConfig);
}
```

**File: `js/scroll-spy.js`**
- Scroll progress indicator
- Active section tracking
```js
function initScrollSpy() {
  window.addEventListener('scroll', updateScrollProgress);
}
```

### 4.3 Implementation

1. Extract DOM selection into utilities
2. Create helper functions for repeated logic
3. Use event delegation instead of individual listeners
4. Modularize chart initialization
5. Separate concerns into dedicated files

**Result:**
- ✅ Easier to understand each piece
- ✅ Easier to add new features (e.g., new chart type)
- ✅ No repeated selectors or logic
- ✅ Better testability

---

## PHASE 5: EJS HELPER FUNCTIONS

### 5.1 Create `helpers/` Directory

**File: `helpers/rendering.ejs`**
- Reusable EJS functions for common patterns

```ejs
<%
  // Safe data access
  function has(obj, path) {
    if (!obj) return false;
    const keys = path.split('.');
    return keys.reduce((o, k) => o && o[k], obj) !== undefined;
  }
  
  // Check if section should render
  function shouldRender(data, path) {
    if (!data) return false;
    if (Array.isArray(data)) return data.length > 0;
    return has(data, path);
  }
  
  // Render metric card
  function renderMetricCard(label, value, unit = '') {
    return `<div class="metric-card">
      <div class="metric-label">${label}</div>
      <div class="metric-value">${value}${unit}</div>
    </div>`;
  }
%>
```

**File: `helpers/numbering.ejs`**
- Section numbering logic (currently brittle)

```ejs
<%
  const sectionConfig = {
    novel_isoforms_enabled: typeof novel_isoforms_count !== 'undefined' 
      && novel_isoforms_count > 0,
    
    getSectionNumber: function(section) {
      const baseNumbers = {
        'dge': this.novel_isoforms_enabled ? 8 : 7,
        'correlation': this.novel_isoforms_enabled ? 9 : 8,
        // ... etc
      };
      return baseNumbers[section];
    }
  };
%>
```

**File: `helpers/validation.ejs`**
- Check data availability safely

```ejs
<%
  function validateRequired(variables) {
    const missing = [];
    variables.forEach(v => {
      if (typeof global[v] === 'undefined') missing.push(v);
    });
    if (missing.length > 0) {
      console.warn(`Missing variables: ${missing.join(', ')}`);
    }
    return missing.length === 0;
  }
%>
```

### 5.2 Implementation

1. Extract repeated `<% if %>` patterns into helpers
2. Create consistent checking functions
3. Reduce template cognitive load
4. Document variable requirements

**Result:**
- ✅ Less EJS spaghetti code
- ✅ Easier to understand conditionals
- ✅ Reusable logic
- ✅ Better validation

---

## PHASE 6: LAYOUT & STRUCTURE

### 6.1 Create Reusable Layouts

**File: `layout/sidebar-toc.ejs`**
- Extract the entire `#TOC` section
- Keep dynamic TOC generation logic
- Reduce main template by ~400 lines

**File: `layout/cover.ejs`**
- Cover page logic
- Dynamic project details
- Branding and styling

**File: `layout/inline-toc.ejs`**
- Inline table of contents
- Keep current structure and styling

### 6.2 Benefits

- Main template becomes much cleaner
- Each layout component has clear responsibility
- Easier to adjust layout without affecting content
- Can reuse layouts for other report types

---

## PHASE 7: CONFIGURATION & AUTOMATION

### 7.1 Create Central Configuration

**File: `config.js`**
```js
const reportConfig = {
  // Feature flags
  features: {
    novel_isoforms: typeof novel_isoforms_count !== 'undefined' 
      && novel_isoforms_count > 0,
    show_dge: true,
    show_correlation: typeof correlation_plots !== 'undefined' 
      && correlation_plots.length > 0,
    // ... etc
  },
  
  // Section configuration
  sections: [
    { id: 'section-1', title: 'Project Details', number: 1 },
    { id: 'section-2', title: 'Sample Details', number: 2 },
    // ... etc
  ],
  
  // Numbering adjustments
  sectionNumbers: {
    dge: novel_isoforms ? 8 : 7,
    correlation: novel_isoforms ? 9 : 8,
  }
};
```

### 7.2 Future Automation Opportunities

Once structure is solid, can enable:
- Automatic TOC generation from sections array
- Dynamic section rendering from config
- Modular feature flags
- Easy section reordering
- Template inheritance for multiple report types

---

## IMPLEMENTATION ROADMAP

### Phase 1: CSS Modularization
**Timeline:** 2 hours  
**Files Created:** 7 CSS files  
**Lines Moved:** ~2,500  
**Risk:** Low (CSS only, visual output must match pixel-perfect)

### Phase 2: Component Creation
**Timeline:** 3 hours  
**Files Created:** 6 component files  
**Lines Reduced:** ~800  
**Risk:** Low (components are isolated)

### Phase 3: Section Extraction
**Timeline:** 4 hours  
**Files Created:** 16 section files  
**Lines Moved:** ~2,000  
**Risk:** Medium (many conditional sections)

### Phase 4: JavaScript Refactoring
**Timeline:** 2 hours  
**Files Created:** 4-5 JS files  
**Risk:** Medium (complex scroll spy logic)

### Phase 5: EJS Helpers
**Timeline:** 2 hours  
**Files Created:** 3-4 helper files  
**Risk:** Low (pure function extraction)

### Phase 6: Layout Extraction
**Timeline:** 1 hour  
**Files Created:** 3 layout files  
**Risk:** Low (structural, not logic)

### Phase 7: Configuration
**Timeline:** 1 hour  
**Files Created:** 1 config file  
**Risk:** Low (centralized, non-blocking)

**Total Timeline:** ~15 hours  
**Total Files:** ~35-40  
**Code Reduction:** 61% (4,548 → ~2,200 effective lines)

---

## VALIDATION CHECKLIST

After refactoring, verify:

### Functionality
- [ ] Report generates without errors
- [ ] All variables render correctly
- [ ] All conditionals work as before
- [ ] Section numbering matches original
- [ ] TOC navigation works (desktop & mobile)
- [ ] Scroll spy highlighting works
- [ ] Charts render correctly
- [ ] All images display

### Content
- [ ] No text removed or changed
- [ ] All captions present
- [ ] All headings present
- [ ] All explanations intact
- [ ] All tables display correctly
- [ ] All figures display correctly

### Visual
- [ ] Layout matches original (desktop)
- [ ] Responsive behavior unchanged (mobile)
- [ ] Print output matches original
- [ ] PDF export works
- [ ] Colors accurate
- [ ] Spacing consistent

### Maintainability
- [ ] Code is modular (each file <300 lines)
- [ ] Components are reusable
- [ ] No significant duplication remains
- [ ] Comments explain complex logic
- [ ] Easy to find content (sections organized)
- [ ] Easy to add new features

### Automation-Readiness
- [ ] Section configuration available
- [ ] Feature flags centralized
- [ ] Numbering logic transparent
- [ ] Data validation present
- [ ] Component API documented

---

## SUCCESS CRITERIA

✅ **100% Functional Parity**
- Same report output
- Same data binding
- Same conditional rendering
- Same visual appearance

✅ **Significantly Improved Maintainability**
- No single file >300 lines
- Clear separation of concerns
- Reusable components
- Centralized configuration

✅ **Automation-Ready**
- Modular section structure
- Configurable features
- Reusable components
- Data-driven rendering

✅ **Scientist-Friendly**
- Easy to locate sections
- Easy to edit content
- Clear naming conventions
- Minimal HTML/template knowledge required

---

## POST-REFACTORING ROADMAP

Once refactored, can easily:

1. **Add new charts** - Use modular chart renderer
2. **Add new sections** - Copy section template
3. **Add new report types** - Reuse components/helpers
4. **Automate generation** - Use configuration
5. **Add new features** - Feature flags in config
6. **Optimize performance** - Identify bottlenecks more easily
7. **Improve testability** - Unit test helpers independently
8. **Scale to team** - Multiple people can work on different sections

---

## RISK MITIGATION

### Risk 1: Breaking Conditional Rendering
**Mitigation:**
- Test each conditional section independently
- Create side-by-side output comparison
- Document feature flags clearly
- Use same EJS conditionals, just extracted to helpers

### Risk 2: Section Numbering Breaks
**Mitigation:**
- Extract numbering logic to centralized helper
- Test against both `hasNovel=true` and `hasNovel=false`
- Validate all section numbers match expected values

### Risk 3: CSS Changes Visual Appearance
**Mitigation:**
- Test CSS changes incrementally
- Use CSS variable replacements (same values)
- Compare print and screen outputs
- Validate color accuracy

### Risk 4: JavaScript Scroll Spy Breaks
**Mitigation:**
- Keep original scroll spy logic
- Extract to separate file as-is first
- Test navigation on mobile and desktop
- Test with different scroll speeds

### Mitigation Strategy Overall
- **Test Incrementally:** Complete phase before moving to next
- **Create Backups:** Keep original template in version control
- **Side-by-Side Testing:** Generate both versions, compare outputs
- **Automated Validation:** Create checklist of all features to test
- **Gradual Rollout:** Deploy in phases, test each with real data

