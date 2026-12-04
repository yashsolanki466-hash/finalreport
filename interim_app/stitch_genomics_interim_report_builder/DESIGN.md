---
name: Clinical Precision Instrument
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#464554'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#777586'
  outline-variant: '#c7c4d7'
  surface-tint: '#5148d7'
  primary: '#2a14b4'
  on-primary: '#ffffff'
  primary-container: '#4338ca'
  on-primary-container: '#c1beff'
  inverse-primary: '#c3c0ff'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#570097'
  on-tertiary: '#ffffff'
  tertiary-container: '#7700cc'
  on-tertiary-container: '#dbb5ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#100069'
  on-primary-fixed-variant: '#372abf'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#f0dbff'
  tertiary-fixed-dim: '#ddb8ff'
  on-tertiary-fixed: '#2c0051'
  on-tertiary-fixed-variant: '#6800b4'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: 1.75rem
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '600'
    lineHeight: 1.5rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: 1.5rem
  body-md:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.25rem
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.125rem
  label-mono-lg:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: '500'
    lineHeight: 1.25rem
    letterSpacing: -0.01em
  label-mono-md:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.01em
  label-mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '400'
    lineHeight: 0.875rem
    letterSpacing: 0.02em
  caption:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style

The design system establishes a high-density, analytical environment tailored for next-generation sequencing (NGS) researchers, bioinformaticians, and molecular diagnostics project leads. The personality is uncompromisingly rigorous, tranquil, and exact. It eliminates decorative ambiguity in favor of computational clarity, clinical legibility, and verifiable data integrity.

Visually, the style merges **modern precision engineering** with **laboratory-grade functional minimalism**. Spatial structures are anchored by precise hairline division rules, quiet cool-slate backdrops, and muted surface elevations that keep scientific data primary. High-saturation color is treated strictly as an intentional signal—reserved for diagnostic QC thresholds, protocol states, and categorical sequencing pipeline tags. The aesthetic prioritizes high-throughput comprehension, reducing visual fatigue during extended data analysis sessions.

## Colors

The system uses a calibrated dual-state clinical palette built to sustain dense multi-panel layouts without cognitive overload.

### Light Mode (Default)
- **App Canvas**: `#F8FAFC` (Slate 50)
- **Surface Elevation 1 (Cards, Workspaces)**: `#FFFFFF`
- **Surface Elevation 2 (Secondary toolbars, insets)**: `#F1F5F9` (Slate 100)
- **Dividers & Structural Borders**: `#E2E8F0` (Slate 200)
- **Subtle Hairlines**: `#CBD5E1` (Slate 300)

### Dark Mode
- **App Canvas**: `#0F172A` (Slate 900)
- **Surface Elevation 1 (Panels, Inspector)**: `#1E293B` (Slate 800)
- **Surface Elevation 2 (Grouped metrics, inputs)**: `#334155` (Slate 700)
- **Dividers & Structural Borders**: `#334155` (Slate 700)
- **Hairlines**: `#475569` (Slate 600)

### Core Semantic & Diagnostics
- **Primary Operational Accent**: `#4338CA` (Indigo 700, Light) / `#4F46E5` (Indigo 600, Dark / Focus state)
- **QC PASS / Active Feed**: `#059669` (Text/Icon), `#D1FAE5` (Light tint), `#064E3B` (Dark background)
- **QC FAIL / Error**: `#DC2626` (Text/Icon), `#FEE2E2` (Light tint), `#7F1D1D` (Dark background)
- **QC Warning / Ambiguous Run**: `#D97706` (Text/Icon), `#FEF3C7` (Light tint), `#78350F` (Dark background)

### Genomic Service Taxonomies
- **RNA & Transcriptome**: Text `#9333EA` / Tint `#F3E8FF`
- **Whole Genome (WGS)**: Text `#059669` / Tint `#D1FAE5`
- **Whole Exome (WES)**: Text `#0284C7` / Tint `#E0F2FE`
- **16S & ITS Metagenome**: Text `#0D9488` / Tint `#CCFBF1`
- **Microbial & Viral**: Text `#D97706` / Tint `#FEF3C7`
- **Mitochondrial**: Text `#E11D48` / Tint `#FFE4E6`
- **Other Pipelines**: Text `#64748B` / Tint `#F1F5F9`

### Deliverable Pipeline Badges
- **PDF**: `#DC2626` / `#FEE2E2`
- **DOCX**: `#2563EB` / `#DBEAFE`
- **HTML**: `#EA580C` / `#FFEDD5`
- **JSON**: `#7C3AED` / `#EDE9FE`

## Typography

Typography enforces a strict separation of human-authored language and machine-generated laboratory records.

1. **System Interface (Inter)**: Handles hierarchy, titles, workflow directives, and clinical descriptions. Font weights are bounded strictly between Regular (400), Medium (500), and Semi-Bold (600) to maintain crisp, non-distorting geometry on anti-aliased monitors.
2. **Deterministic Identifiers & Values (JetBrains Mono)**: Mandatory for sample barcodes, library run IDs (`NGS-889104`), project codes (`PRJ-2024-X4520`), FASTA/FASTQ file extensions, chromosomal coordinates, and numeric quantifications (e.g., Q30 percentages, mean read depth). Tabular figures prevent column drift across data tables.

## Layout & Spacing

The layout is built for high-information-density scientific desktop environments (1280px minimum width targets, optimized for 1440px+ and 4K displays).

- **Structure**: Multi-pane layout architecture consisting of a persistent 64px collapsed icon rail, a 280px collapsable navigation/filtering drawer, a dynamic primary workspace panel (multi-column sequencing runs, pipeline orchestration canvas), and an optional 360px collapsible context inspector.
- **Rhythm**: Compact 4px base increment (`0.25rem`). Component internal vertical padding never exceeds `0.5rem` on interactive rows, allowing tables to comfortably render 20–30 records in viewport without vertical paging.
- **Canvas Boundaries**: 1rem gutters define split views, ensuring distinct boundaries between interactive parameter forms and data visualizations.

## Elevation & Depth

Visual separation relies on sharp boundary definition and tonal layering rather than heavy ambient drop shadows.

- **Hairline Borders**: Primary cards, panels, and table shells use a 1px solid border (`#E2E8F0` light / `#334155` dark).
- **Surface Layering**: Inset metrics bars and embedded QC graphs sit directly on `#F1F5F9` (light) or `#0F172A` (dark) to create carved, sunken depth without drop shadows.
- **Elevation Layers**:
  - `Base`: Background canvas `#F8FAFC`.
  - `Raised (0px blur, 1px border)`: Cards, tables, data panels with `box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04)`.
  - `Overlay (Flyouts, Menus, Modals)`: `box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.06)`. Dark mode utilizes an indigo-tinted shadow floor: `0 8px 24px -4px rgba(0, 0, 0, 0.5)`.

## Shapes

The design system enforces a soft, structured, industrial form factor (Level 1):
- Default containers, cards, inputs, and tab triggers share a uniform corner radius of `0.25rem` (4px).
- Small badges, status dots, and deliverable chips utilize a constrained corner radius of `0.25rem` to avoid whimsical circular/pill distractions.
- Complex operational dialogs and multi-step pipeline builders use `0.375rem` (6px) maximum.
- Sharp transitions maintain high data alignment with Lucide-style 1.25px stroke technical iconography.

## Components

### Buttons
- **Primary**: Solid Indigo `#4338CA` background, `#FFFFFF` text, `4px` radius, `0.375rem 0.75rem` padding. Subtle top inset edge-light (`inset 0 1px 0 rgba(255,255,255,0.15)`). Hover: `#3730A3`. Active: `#312E81`.
- **Secondary / Outline**: Crisp 1px `#E2E8F0` border, white background, `#1E293B` text. Hover: `#F8FAFC` background, `#CBD5E1` border.
- **Destructive**: Outline with `#DC2626` text, `#FEE2E2` background on hover. For irrevocable sequence actions: solid `#DC2626` with confirmation step.
- **Icon Actions**: 28x28px square button, 14px Lucide hairline stroke icon, centered, transparent background, hover `#F1F5F9`.

### Chips & Taxonomies
- **Genomic Category Chips**: Flat tints with 1px hairline border matching tint value. JetBrains Mono or Inter Semi-Bold at `0.6875rem` (11px), uppercase with `0.02em` tracking. Padding: `0.125rem 0.375rem`.
- **Deliverable Format Indicators**: Compact monospace stamps (`PDF`, `DOCX`, `HTML`, `JSON`) enclosed in high-contrast solid status badges with micro-dot status indicators.
- **QC State Flags**: Inset badges with leading 6px circle: PASS (Green), FAIL (Red), WARN (Amber).

### Tables & Lists
- **Row Density**: 36px fixed row height for high density; 44px for detailed records.
- **Dividers**: 1px horizontal borders (`#E2E8F0` / `#334155`). No alternating zebra stripes—clarity is maintained using precise cell lines and hover highlights (`#F8FAFC` light / `#1E293B` dark).
- **Numeric & ID Columns**: Right-aligned, JetBrains Mono font variant.

### Input Fields & Controls
- **Inputs & Selects**: Height 32px, `4px` radius, `#FFFFFF` background, 1px `#CBD5E1` border. Focus: 1px `#4338CA` with subtle `0 0 0 2px rgba(67, 56, 202, 0.15)` focus ring.
- **Checkboxes & Radios**: 14x14px bounds with `2px` radius (checkbox) or circular (radio), `#CBD5E1` border. Checked: `#4338CA` fill with sharp white glyphs.

### Cards & Grouping Structures
- Header, body, and footer separated by hairline borders. Headers feature high-contrast 12px uppercase section indicators with an adjacent mono record counter (`08 / 12 SAMPLES READY`).