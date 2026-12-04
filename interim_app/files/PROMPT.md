# Prompt: simplify the Unigenome interim report builder

Paste this into your coding assistant, and attach `App.tsx`, `FileManager.tsx`, `main.tsx`, and the new `SidebarNavigation.tsx` and `index.css`.

---

## Context

I have a React + TypeScript + Tailwind v4 app (Vite, `motion/react`, `lucide-react`) that automates interim reports for bioinformatics services (RNA-Seq, WES, WGS, 16S/ITS, microbial, mitochondrial). It exports HTML, PDF and Word.

The users are lab and project staff, not developers. The UI is too complex: it has 7 wizard steps with internal jargon, and the archive browser has too many filters. I want it simpler without losing function.

## Goal

Make a routine report possible in three moves: **Start** (pick project and service, drop the data folder), **Review** (fix only what needs attention), **Export** (one button).

## Principles

1. Auto-detect first, ask for exceptions only. Show "Everything matched" by default and surface only problems.
2. Defaults come from the service template (method text, platform, boilerplate). Show them read-only with an "Edit for this report only" option.
3. Preview is the editor. The live preview stays visible beside the form.
4. Status over destination. The sidebar shows what is done and what needs attention.
5. Plain-language labels. No internal terms like "Lane Mapper" or "Static Content". Sentence case. Buttons say exactly what they do ("Generate report", not "Submit").
6. Advanced options exist but are tucked away (an "Advanced" drawer), not in the main flow.

## Tasks (do them in this order, one at a time, and show me the diff for each)

1. **Navigation.** Use the new `SidebarNavigation.tsx` as the base. Wire its `statuses` prop in the parent component so each step reports `done`, `auto`, `attention` or `todo`, with a short note such as "2 unmapped". Remove the duplicate sidebar markup inside `App.tsx` so there is one navigation only.
2. **Review screen.** Combine lanes, concentrations and QC images into one Review screen using the split-pane layout already in `App.tsx` (inputs left, live preview right). At the top, add a "Needs attention (n)" list; each item jumps to the exact row or image to fix. If nothing needs attention, show a single confirmation state.
3. **Service templates.** When the service type changes, load its method text and defaults. Show them collapsed under "Methods" with an edit toggle. Remove the "Standard Templates" footer switch (it becomes the default behaviour).
4. **Export.** One primary "Generate report" button. PDF, HTML and Word as checkboxes (PDF on by default). Before generating, show a short pre-flight list ("1 sample failed QC: include anyway?").
5. **FileManager.** Keep one search box (Ctrl/Cmd+K stays) and one row of service-category chips. Move format, specific service, sort and grid/list into a "More filters" menu. Cards show project ID, service, last updated and an "Open latest PDF" button; other formats appear in the detail view.

## Constraints

- Keep existing step ids (`project`, `lanes`, `samples`, `static`, `qc`, `preview`, `export`) and API routes (`/api/archive/interim`, `/api/download-report`) unchanged.
- Use the CSS tokens in `index.css` (`--sidebar*`). Do not hard-code Tailwind colour classes in the sidebar.
- Accessibility: visible keyboard focus, status never shown by colour alone, respect `prefers-reduced-motion`, usable down to a 1024px-wide laptop.
- No new dependencies unless you explain why.
- Do not rewrite files I did not ask about. Tell me if a change in one file requires a change in another.

## Done when

- A new user can produce a PDF from a clean folder without reading instructions.
- The sidebar shows accurate status for every step.
- There is no `'init'`-style reference to a step that does not exist.
- `tsc --noEmit` passes.

## Before you start

List any assumptions you are making about data shapes (for example, how lanes and samples are represented) and ask me about anything that would change the design. Then begin with task 1.
