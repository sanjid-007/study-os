# StudyOS Design Specification

- **Source Stitch Project:** `13493333787015587927` ("StudyOS Editorial Exam Dashboard")
- **Design System Asset:** `assets/canvas_node_node_14482878637992804605` ("StudyOS - Design System")
- **Reference Screens:**
  - `node_3460223810231112612` — **StudyOS — Dashboard** (`1280x1096`, Desktop)
  - `node_10177985634222724010` — **StudyOS — Study Card Reading View** (`1280x1408`, Desktop)

---

## 1. Visual Identity & Core Principles

StudyOS is a **pure monochrome Swiss-editorial dark design system** tailored for competitive exam preparation (Bangladesh Bank AD ICT and IELTS Academic). Its visual language draws from Swiss typographic grids, printed academic journals, and precision engineering tools (Linear, Vercel).

- **Strictly Achromatic (with 1 Functional Exception):** Obsidian black (`#000000`), near-black (`#09090B`), and elevated charcoal (`#121215` / `#18181B`) paired with chalk-white (`#FAFAFA`) and muted zinc (`#A1A1AA`).
- **Singular Crimson Role:** `#DC2626` (`errata`) is reserved **exclusively** for the `BOOK ERRATA` warning badge and alert strip. Never use crimson for general buttons, links, or decorative accents.
- **Zero Shadows / Zero Gradients / Zero Glassmorphism:** Depth is strictly flat and architectural, expressed through tonal shifts and crisp **1px solid `#27272A` hairline borders**.
- **Sharp Architectural Corners:** No puffy rounded cards (`rounded-xl`, `rounded-2xl`, `rounded-full` are forbidden). Use `0px` (`rounded-none`) for containers/cards/tables/grids and `2px` (`rounded-sm`) for buttons, badges, and nav items.
- **Voice & Numerals:** Academic, terse, authoritative, zero emojis. Sentence case for headlines/prose; strict `UPPERCASE` with `0.06em`–`0.08em` tracking for monospace micro-labels. Always apply `tabular-nums` to index numbers (`01`, `02`), Question IDs (`ICT-M-001`), versions (`v1`), page numbers (`P. 142`), and counts.

---

## 2. Color Palette

| Token | Hex | Role & Usage |
|---|---|---|
| `background` | `#000000` | True obsidian outer canvas and reading ground |
| `on-background` | `#FAFAFA` | Primary text on `#000000` canvas |
| `surface` | `#09090B` | Primary containers, 240px sidebar rail, card faces, table base, top nav strip |
| `on-surface` | `#FAFAFA` | Primary headings, body prose, active controls, card IDs |
| `surface-container` | `#121215` | Hover states on cards/nav, table header row (`<thead>`), status badges, formula blocks, `<kbd>` chips |
| `surface-container-high` | `#18181B` | Selected MCQ option, table row hover, button hover surface |
| `on-surface-variant` | `#A1A1AA` | Secondary metadata, micro-labels, inactive nav items, table headers, oversized index numbers (`01`, `02`), source citations |
| `primary` | `#FAFAFA` | High-contrast primary CTA fill (`Mark Card Reviewed`), focus outline, text selection background |
| `on-primary` | `#09090B` | Text on `primary` fill and text selection foreground |
| `secondary` | `#27272A` | Secondary surface / divider role |
| `on-secondary` | `#FAFAFA` | Text on `secondary` |
| `outline` | `#27272A` | Default 1px architectural hairline borders, grid rules, and row dividers |
| `outline-strong` | `#3F3F46` | Emphasized 1px borders (active nav item, Memory Hook box, `VERIFIED` tag, hover borders) |
| `errata` | `#DC2626` | **Exclusive** `BOOK ERRATA` badge background and alert strip 1px border |
| `on-errata` | `#FFFFFF` | Text/icon on `errata` crimson badge |
| `errata-container` | `#1C0707` | Tinted dark crimson fill for the `BOOK ERRATA` alert strip |
| `on-errata-container` | `#FCA5A5` | Body prose inside the `BOOK ERRATA` alert strip |

---

## 3. Typography

### Font Families
- **Display & Headlines (`font-display` / `font-headline`):** `"Instrument Serif"`, sans-serif (weights: `400`, normal & italic) — mastheads, brand wordmark, track titles, question headlines.
- **Body & UI Labels (`font-body`):** `"Geist"`, sans-serif (weights: `400`, `500`, `600`) — sustained reading prose, navigation labels, button text, table descriptions.
- **Technical & Micro-Labels (`font-mono` / `font-label`):** `"JetBrains Mono"`, monospace (weights: `400`, `500`) — uppercase micro-labels, Question IDs, oversized track numbers (`01`, `02`), badges, versions, source pages, code & math blocks.

### Type Scale

| Token | Family | Size | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|---|
| `display-lg` | Instrument Serif | `56px` | `400` | `60px` | `-0.02em` | Desktop editorial masthead (`Precision Examination Archive`) |
| `display-lg-mobile` | Instrument Serif | `32px` | `400` | `36px` | `-0.015em` | Mobile editorial masthead |
| `headline-lg` | Instrument Serif | `38px` | `400` | `44px` | `-0.015em` | Desktop track card titles & reading view question headline |
| `headline-lg-mobile` | Instrument Serif | `28px` | `400` | `34px` | `-0.01em` | Mobile track card titles & question headline |
| `headline-md` | Instrument Serif | `28px` | `400` | `34px` | `-0.01em` | Sidebar brand (`StudyOS`), secondary editorial headings |
| `headline-sm` | Geist | `18px` | `500` | `26px` | `-0.01em` | Sub-section headings |
| `body-lg` | Geist | `16px` | `400` | `26px` | `0px` | Masthead subtitle, Memory Hook takeaway prose, primary reading copy |
| `body-md` | Geist | `14px` | `400` | `22px` | `0px` | Track descriptions, MCQ options, ledger titles, search input |
| `body-sm` | Geist | `13px` | `400` | `20px` | `0px` | Sidebar view links, archive status, table cells, errata strip text |
| `label-lg` | Geist | `13px` | `500` | `18px` | `0.01em` | Track nav links, buttons (`Open Track →`, `Mark Card Reviewed`) |
| `label-md` | JetBrains Mono | `12px` | `500` | `16px` | `0.06em` | Section headers (`EXAM TRACKS`, `RECENT STUDY CARDS LEDGER`), Card IDs (`ICT-M-001`), MCQ option letters (`A.`), `MEMORY HOOK` header, `BACK TO LEDGER` |
| `label-sm` | JetBrains Mono | `11px` | `500` | `14px` | `0.08em` | Uppercase micro-labels, badges (`MCQ`, `WRITTEN`, `v1`, `BOOK ERRATA`), table column headers, source citations (`SOURCE: P. 142`), `⌘K` keycap |
| `mono-display` | JetBrains Mono | `48px` | `400` | `52px` | `-0.04em` | Desktop oversized track index (`01`, `02`) |
| `mono-display-mobile` | JetBrains Mono | `32px` | `400` | `36px` | `-0.03em` | Mobile oversized track index |
| `mono-code` | JetBrains Mono | `13px` | `400` | `22px` | `0px` | Formula blocks & inline/block code |

---

## 4. Spacing, Shapes, Hairline Rules & Motion

### Spacing Scale (8px Base Grid, 4px Half-Steps)
| Token | Value | Common Usage |
|---|---|---|
| `gutter-xs` | `4px` | Tight vertical label stacks, badge vertical padding, `VERIFIED` tag padding |
| `gutter-sm` | `8px` | Badge horizontal padding, button vertical padding, table header/cell vertical padding, nav item padding |
| `gutter-md` | `16px` | Button horizontal padding, table cell horizontal padding, errata strip padding, section inner gaps |
| `gutter-lg` | `24px` | Sidebar header/footer padding, card/MCQ option/formula/Memory Hook padding, mobile main horizontal padding |
| `gutter-xl` | `32px` | Track card padding (`32px`), major vertical section gaps (`32px`), masthead bottom padding |
| `section` | `48px` | Desktop main vertical padding (`py-section`) |
| `page-margin` | `48px` | Desktop main horizontal padding (`px-page-margin`) |

### Border Radius
| Token | Value | Usage |
|---|---|---|
| `none` | `0px` | Track grid, cards, tables, MCQ grid, errata alert strip, formula blocks, Memory Hook box |
| `sm` / `DEFAULT` | `2px` | Buttons, status/errata badges, sidebar nav items, `⌘K` keycap |
| `md` | `4px` | Maximum allowed radius (rarely needed) |

### 1px Architectural Hairline Border Rules
1. **Shared Hairline Grids (Zero Outer Floating Margins):** Adjacent cards and MCQ options use `gap-px bg-outline border border-outline` (`1px` `#27272A` grid seams via CSS Grid gap) with `#09090B` (`bg-surface`) cells—never floating cards with shadows or wide gaps.
2. **Structural Dividers:**
   - Sidebar right edge on desktop: `border-r border-outline` (`1px solid #27272A`); bottom edge on mobile: `border-b border-outline`.
   - Masthead bottom, section footers, table header bottom, and card metadata bar bottom: `border-b border-outline` or `border-t border-outline`.
   - Table body rows: `divide-y divide-outline` inside an outer `border border-outline bg-surface` wrapper.
3. **Emphasis Borders:** Active nav links, Memory Hook container, `VERIFIED` chip, and interactive hover states step up from `#27272A` (`outline`) to `#3F3F46` (`outline-strong`). Input focus steps up to `#FAFAFA` (`primary`).
4. **Errata Border:** Alert strip uses `border border-errata` (`1px solid #DC2626`) on `bg-errata-container` (`#1C0707`).

### Motion
- **State Change (`state-change`):** `100ms ease-out`, `0ms` delay — apply **only** to `color`, `background-color`, `border-color`, and `opacity` (`transition-colors duration-100 ease-out`).
- **Surface Enter (`surface-enter`):** `150ms cubic-bezier(0.2, 0, 0, 1)`, `0ms` delay.

---

## 5. Screen 1: StudyOS — Dashboard (`node_3460223810231112612`)

### Overall Shell Structure
- Outer wrapper: `min-h-screen flex flex-col lg:flex-row bg-background` (`#000000`).
- **Left Rail Sidebar (`<aside>`):**
  - Width: `w-full lg:w-60` (`240px` fixed on desktop), `shrink-0`, `bg-surface` (`#09090B`), `border-b lg:border-b-0 lg:border-r border-outline`, `flex flex-col justify-between`.
  - **Brand Header:** `px-6 py-6 border-b border-outline flex items-center justify-between` — left: `StudyOS` (`Instrument Serif`, `headline-md`), right: `ED. 2026` (`JetBrains Mono`, `label-sm`, uppercase, muted, `tabular-nums`).
  - **Primary Nav (`p-4 flex flex-col gap-6`):**
    - Group 1 (`EXAM TRACKS`, `label-sm` uppercase muted): Track links with title (`label-lg`) on left and `01` / `02` (`label-sm` `tabular-nums`) on right. Active state: `bg-surface-container border border-outline-strong text-on-surface rounded-sm`. Inactive state: `bg-surface border border-surface text-on-surface-variant hover:bg-surface-container hover:text-on-surface hover:border-outline rounded-sm`.
    - Group 2 (`VIEWS`, separated by `pt-4 border-t border-outline`): Links (`Recent Ledger`, `Flagged Errata`, `Memory Hooks`) in `body-sm` with right-aligned `tabular-nums` counts in `label-sm`.
  - **Sidebar Footer:** `p-6 border-t border-outline` — `ARCHIVE STATUS` (`label-sm` uppercase muted) + `<N> cards indexed` (`body-sm`, `tabular-nums`).

### Main Workspace (`<main>`)
- Fluid column: `flex-1 min-w-0 px-6 py-8 lg:px-12 lg:py-12 flex flex-col gap-8`.
- **1. Editorial Masthead (`<header>`):**
  - `flex flex-col gap-4 border-b border-outline pb-8`.
  - Top meta row: `CURRICULUM & STUDY LEDGER` (left) and session/date stamp (right), both `label-sm` uppercase muted.
  - Headline: `display-lg` (`56px` desktop / `32px` mobile, `Instrument Serif`, `text-balance`).
  - Subtitle: `body-lg` (`16px`, `Geist`, muted, `max-w-prose`).
- **2. Quick-Jump Search Bar (`⌘K`):**
  - Full-width sharp box: `bg-surface border border-outline hover:border-outline-strong focus-within:border-primary` (`rounded-none`).
  - Leading search icon (`pl-4 pr-2`), borderless `body-md` input (`py-4`), trailing `<kbd>` chip (`px-2 py-1 bg-surface-container border border-outline rounded-sm font-mono text-label-sm`).
- **3. Architectural Hairline Grid of Exam Tracks:**
  - Section header bar: `EXAM TRACKS` (`label-md` uppercase muted) on left, `02 ACTIVE` (`label-sm` `tabular-nums`) on right.
  - Grid container: `grid grid-cols-1 md:grid-cols-2 gap-px bg-outline border border-outline`.
  - Each Track Cell: `bg-surface p-8 flex flex-col justify-between gap-8 hover:bg-surface-container transition-colors duration-100`:
    - Header: eyebrow `TRACK · <DOMAIN>` (`label-sm` uppercase muted) + Track Title (`headline-lg`, `Instrument Serif`) on left; oversized index `01` / `02` (`mono-display`, `48px` desktop / `32px` mobile, `tabular-nums`, muted) on right.
    - Description: `body-md` muted prose.
    - Footer (`pt-4 border-t border-outline flex items-center justify-between`): card count (`<N> CARDS` in `label-sm` `on-surface`) + status metadata on left; `Open Track →` (`label-lg`, `on-surface`) on right.
- **4. Tabular Ledger of Recent Study Cards:**
  - Section header bar: `RECENT STUDY CARDS LEDGER` (`label-md` uppercase muted) on left, `SHOWING 05 OF <N>` (`label-sm` `tabular-nums`) on right.
  - Outer frame: `w-full border border-outline bg-surface overflow-x-auto`.
  - `<table class="w-full text-left border-collapse">`:
    - `<thead>`: `border-b border-outline bg-surface-container`, `th` cells `px-4 py-2 font-mono text-label-sm uppercase text-on-surface-variant`. Columns: `Card ID`, `Topic & Card Title`, `Format`, `Ver`, `Source`, `Flag` (right-aligned).
    - `<tbody>`: `divide-y divide-outline`, interactive rows `hover:bg-surface-container-high transition-colors duration-100 cursor-pointer`, cells `px-4 py-4`.
    - Cell tokens: Card ID (`label-md` mono `tabular-nums` `on-surface`), Title (`body-md` `on-surface`), Format badge (`px-2 py-1 bg-surface-container border border-outline rounded-sm font-mono text-label-sm uppercase`), Version & Source (`label-sm` mono muted `tabular-nums`), Flag (`BOOK ERRATA` crimson badge if `hasErrata`, otherwise `VERIFIED` in muted `label-sm`).

---

## 6. Screen 2: StudyOS — Study Card Reading View (`node_10177985634222724010`)

### Overall Shell Structure
- Distraction-free single-column journal layout on true obsidian `#000000` (`min-h-screen bg-background flex flex-col`). No persistent sidebar cluttering the reading column.
- **Minimalist Top Navigation Strip (`<header>`):**
  - `border-b border-outline bg-surface`.
  - Inner container: `mx-auto px-6 py-4 flex items-center justify-between` with `max-width: 740px`.
  - Left: `← BACK TO LEDGER` (`label-md` uppercase muted, hover `on-surface`).
  - Right: `TRACK 01 · <TRACK LABEL>` (`label-sm` uppercase muted).

### Centered Reading Column (`<main>`)
- `w-full mx-auto px-6 py-8 lg:py-12 flex flex-col gap-8` with `max-width: 740px`.
- **1. Metadata Bar & Conditional Crimson Errata Strip:**
  - Metadata row (`flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-outline`):
    - Left cluster: Card ID (`label-md` mono `tabular-nums`), `/` separator, item type badge (`MCQ` / `WRITTEN` / `CONCEPT` in `bg-surface-container border border-outline rounded-sm`), version badge (`v1` in `bg-surface border border-outline rounded-sm muted`).
    - Right: `SOURCE: <PAGE>` (`label-sm` uppercase muted `tabular-nums`).
  - **Book Errata Alert Strip** (rendered only when `hasErrata === true`):
    - `role="alert"`, `flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-errata-container border border-errata` (`#1C0707` fill, `1px solid #DC2626` border, sharp `0px` corners).
    - Leading `BOOK ERRATA` badge (`bg-errata text-on-errata rounded-sm px-2 py-1 font-mono text-label-sm uppercase` with warning icon) + errata explanation (`body-sm`, `text-on-errata-container` `#FCA5A5`).
- **2. Question Headline Block:**
  - Eyebrow: `<SUBJECT> · <TOPIC>` (`label-sm` uppercase muted).
  - Headline: `<h1>` in `Instrument Serif` (`headline-lg` `38px` desktop / `28px` mobile, `text-balance`).
- **3. 2x2 Monochrome MCQ Answer Grid** (for `mcq` cards):
  - Header row: `SELECT OPTION` (left) and `VERIFIED KEY: <X>` (right), both `label-sm` uppercase muted.
  - Grid: `grid grid-cols-1 sm:grid-cols-2 gap-px bg-outline border border-outline`.
  - Each option cell: `text-left p-6 flex flex-col justify-between gap-4 transition-colors duration-100`.
    - Verified / Active option: `bg-surface-container-high` (`#18181B`), `on-surface` text, top-right `VERIFIED` tag (`font-mono text-label-sm uppercase text-on-surface border border-outline-strong px-1 py-1`).
    - Unselected option: `bg-surface` (`#09090B`), hover `bg-surface-container`, muted option letter and text (`on-surface-variant`). If book errata applies to a wrong option, top-right muted `PRINT KEY` label.
- **4. Technical Analysis, Tables & Formula Blocks:**
  - Section headers in `label-md` uppercase muted (`PROTOCOL COMPARISON MATRIX`, etc.).
  - Markdown comparison tables use the exact `table-standard` frame: `w-full border border-outline bg-surface overflow-x-auto`, `thead` row `border-b border-outline bg-surface-container`, `th` in `label-sm` uppercase muted (`px-4 py-2`), `tbody` `divide-y divide-outline`, `td` `px-4 py-2`.
  - Formula / KaTeX / Code blocks: `bg-surface-container border border-outline p-6` (`#121215` fill, `1px solid #27272A` border, `0px` radius) with `mono-code` (`13px` / `22px` `JetBrains Mono`, `tabular-nums`).
- **5. Stark Monochrome "Memory Hook" Box:**
  - `<article>` with `bg-surface border border-outline-strong p-6 rounded-none` (`#09090B` fill, `1px solid #3F3F46` border).
  - Internal header (`flex items-center justify-between border-b border-outline pb-2 mb-4`): `MEMORY HOOK` (`label-md` uppercase `on-surface`) on left, `HIGH-YIELD TAKEAWAY` (`label-sm` uppercase muted) on right.
  - Body: `body-lg` (`16px` / `26px`, `Geist`, `on-surface`).
- **6. Footer Navigation Controls:**
  - `pt-6 border-t border-outline flex items-center justify-between gap-4`.
  - Secondary outline button (`← Previous Card` / `Next Card →`): `px-4 py-2 bg-surface text-on-surface rounded-sm border border-outline hover:bg-surface-container-high hover:border-outline-strong text-label-lg`.
  - Primary high-contrast button (`Mark Card Reviewed`): `px-4 py-2 bg-primary text-on-primary rounded-sm border border-primary hover:bg-surface-container-high hover:text-on-surface hover:border-outline-strong text-label-lg`.
