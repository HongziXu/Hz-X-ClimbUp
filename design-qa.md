# ClimbUp Design QA

## Evidence

- Source visual truth: `/CodeRepo/Home/hzxu7/.codex/generated_images/019fc647-c655-7f93-917a-2ad61a41d299/exec-dd1d0764-3129-4db4-89bf-572c0893b850.png`
- Browser-rendered implementation: `qa-dashboard.png`
- Combined side-by-side comparison: `qa-compare.jpg`
- Supporting states: `qa-mobile.png`, `qa-personal-report.png`
- Desktop viewport: 1440 × 1000 CSS px, device scale factor 1; full-page capture 1440 × 1018 px.
- Mobile viewport: 390 × 844 CSS px, device scale factor 1; full-page capture 390 × 1523 px.
- Source pixels: 1487 × 1058. For the comparison board, source and implementation were normalized to 720 × 512 each, then placed side by side at 1440 × 512.
- State: authenticated-style dashboard prototype with the default sidebar, current-year route, two pathway cards, and right-side daily panel.

## Full-view comparison evidence

The implementation preserves the selected dark navy command-center direction: fixed left navigation, large flush-left headline, teal primary action, four-year route, two bordered future-path cards, and a narrow daily-action rail. The new profile strip is an intentional product extension requested by the user and uses the existing spacing, border, and color tokens.

## Focused-region comparison evidence

- Headline: “不止一条路” now begins on a separate flush-left line, matching the requested hierarchy.
- Four-year route: node spacing, teal current state, muted future states, and rule alignment remain consistent with the source.
- Path cards: teal/blue route distinction, score hierarchy, evidence, and next-action areas retain the source structure.
- Navigation and right rail: proportions, dark surfaces, icon family, dividers, and active states remain visually consistent.
- Added overseas, data, recruitment, onboarding, and report screens were checked independently for token consistency, alignment, density, and responsive behavior.

## Findings and comparison history

### Iteration 1

- [P2] The requested headline initially remained on one line.
  - Fix: split the second phrase into a block-level span while preserving the original heading.
  - Post-fix evidence: `qa-dashboard.png` and `qa-compare.jpg` show the required two-line, flush-left title.
- [P2] New data-heavy pages needed responsive table/card behavior.
  - Fix: added bounded tables, mobile horizontal containment, one-column program cards, and responsive filter grids.
  - Post-fix evidence: browser measurements report `scrollWidth === clientWidth` at 390 px; `qa-mobile.png` shows no page-level horizontal overflow.
- [P2] Small metadata text failed WCAG AA contrast by a narrow margin, and the brand label used an unsupported ARIA attribute on a generic div.
  - Fix: raised muted token contrast and gave the brand a valid image role with a concise accessible label.
  - Post-fix evidence: axe-core returned 0 WCAG A/AA violations; the only incomplete checks were indeterminate contrast caused by timeline pseudo-elements.

## Required fidelity surfaces

- Fonts and typography: DM Sans + Noto Sans SC preserved; display weight, line breaks, metadata hierarchy, and bilingual UI labels are consistent. Passed.
- Spacing and layout rhythm: dashboard columns, card gaps, content padding, borders, radii, and route spacing track the source. Passed.
- Colors and visual tokens: dark navy, teal, blue, and restrained gold are reused across every added screen. Contrast fix applied. Passed.
- Image quality and asset fidelity: original generated logo and avatar are retained at correct crop and scale; Tabler remains the icon library. No placeholder or handcrafted SVG assets were introduced. Passed.
- Copy and content: the requested slogans are placed on separate screens, official/aggregator sources are labeled, and changing the profile changes the report scores and risk copy. Passed.

## Primary interactions tested

- Sidebar navigation across dashboard, overseas, jobs, tasks, and data.
- QS program/ranking tab switch; 200 ranking records rendered plus the table header.
- National university search; “西湖大学” returned as 浙江省 / 本科 / 民办 / 浙江省教育厅.
- Five-step onboarding: identity, national university, major, metrics, and multi-path direction.
- Personalized report: a low-score test profile produced 54% / 48% / 30% and a GPA-specific risk warning; school and major persisted to localStorage.
- Mobile layout at 390 px, including zero page-level horizontal overflow.
- Vite error overlay and browser page errors: none detected.
- WCAG A/AA automated audit: 0 violations.

## Follow-up polish

- [P3] Long ranking and university directories could use virtualized rows when the production database grows beyond the current static catalogs.
- [P3] Program requirements should be synchronized on a schedule before accepting real applications.

## Final result

final result: passed
