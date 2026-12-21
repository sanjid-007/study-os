---
id: bnmpc-2024-q3
title: HTML Code for a Complex Table (rowspan & colspan)
track: ict
trackLabel: ICT & Computer
subject: web-dev
subjectLabel: Web Development
topic: HTML Tables (rowspan & colspan)
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Structure complex HTML5 tables semantically with <thead>, <tbody>, and <tfoot>, and style crisp single borders using CSS border-collapse: collapse.\n2. Use rowspan='2' to stretch side headers vertically across 2 rows, and colspan='2' / colspan='4' to stretch grouped headers and full-width footers horizontally.\n3. Golden Grid Rule: every row's explicit cells + cells inherited from rowspan above must sum to the exact same grid width (4 columns here)."
memoryHook: "Tile a 4-column noticeboard: rowspan stands tall pillars downward across rows, colspan lays wide planks sideways across columns, and Row 2 only places 2 tiles because the 2 tall pillars already fill the left and right corners!"
version: 2
tags:
  - html
  - tables
  - rowspan
  - colspan
  - web-dev
  - bnmpc
  - written
---

## Problem Statement

Write complete HTML5 code (with embedded CSS styling) to create a complex 4-column table using `<thead>`, `<tbody>`, `<tfoot>`, `rowspan`, and `colspan` (featuring grouped sub-headers and a spanning footer).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Designing a Four-Column Exhibition Noticeboard.**
Imagine a master tile-setter building a neat, rectangular display board for a community science fair. The frame is strictly **four tiles wide**, split into three clear horizontal bands: a shaded **top title band**, a **middle entries section** holding three neat rows of items, and a single **bottom summary bar**.

**Scene 2: Standing Tall Corner Pillars and Laying Wide Planks.**
The fair organizer asks for a fancy two-row title band at the top. The left title (`Header 1`) and the right title (`Header 3`) must stand **two rows tall** like sturdy corner pillars. Between those two tall pillars, the top middle title (`Header 2`) must stretch **two columns wide** like a wide roof plank sitting neatly above two smaller side-by-side labels (`Sub-Header 1` and `Sub-Header 2`) on the second row. Down at the very bottom, one extra-long footer plank must stretch cleanly across **all four columns**.

**Scene 3: The Apprentice's Classic Mistake.**
When the apprentice reaches the second row of the top title band, he grabs four tiles out of habit — until the master builder stops his hand! *"Look closely at the left and right corners,"* the master says. *"Those two tall corner pillars from Row 1 are already standing inside those slots! You only have room for **two** middle tiles on Row 2 (`1 pillar + 1 tile + 1 tile + 1 pillar = 4`). If you cram four tiles into Row 2, the extra two will bust straight out past the right wooden frame!"*

**Scene 4: Pressing the Seams Flush.**
Finally, instead of leaving clunky double cracks between every pair of tiles, the master presses adjacent tile edges cleanly into crisp, single dark lines so the finished board looks sharp and effortless to read.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Three horizontal bands (title, middle entries, summary bar) | **`<thead>`, `<tbody>`, and `<tfoot>`** — semantic HTML5 table sections for header, data rows, and footer |
| Tall corner pillars stretching downward across 2 rows | **`rowspan="2"`** — merges one cell vertically across 2 consecutive `<tr>` rows |
| Wide roof plank across 2 columns & bottom plank across all 4 | **`colspan="2"` and `colspan="4"`** — merges one cell horizontally across multiple columns |
| Leaving out left/right tiles on Row 2 because pillars occupy them | **Grid-Width Conservation** — Row 2 writes only 2 `<th>` cells because 2 slots are already occupied by `rowspan="2"` cells from Row 1 |
| Shaded bold titles vs. regular entry tiles | **`<th>` (Table Header cell)** vs. **`<td>` (Table Data cell)** — semantic distinction for styling and accessibility |
| Pressing clunky double tile edges into crisp single lines | **CSS `border-collapse: collapse;`** — merges adjacent cell borders into a single unified 1px border |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Layout of the Target 4-Column Complex Table

```text
+---------------+-------------------------------+---------------+
|               |           Header 2            |               |
|   Header 1    +---------------+---------------+   Header 3    |
|  (rowspan=2)  | Sub-Header 1  | Sub-Header 2  |  (rowspan=2)  |
+---------------+---------------+---------------+---------------+
| Row 1, Col 1  | Row 1, Col 2  | Row 1, Col 3  | Row 1, Col 4  |
+---------------+---------------+---------------+---------------+
| Row 2, Col 1  | Row 2, Col 2  | Row 2, Col 3  | Row 2, Col 4  |
+---------------+---------------+---------------+---------------+
| Row 3, Col 1  | Row 3, Col 2  | Row 3, Col 3  | Row 3, Col 4  |
+---------------+---------------+---------------+---------------+
|                      Footer (colspan=4)                       |
+---------------------------------------------------------------+
```

### Complete Verified HTML5 Code (With Embedded CSS)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Complex HTML5 Table</title>
  <style>
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      border: 1px solid #000000;
      padding: 8px;
      text-align: center;
    }
    th {
      background-color: #f2f2f2;
    }
    tfoot td {
      font-weight: bold;
      background-color: #fafafa;
    }
  </style>
</head>
<body>
  <table>
    <thead>
      <tr>
        <th rowspan="2">Header 1</th>
        <th colspan="2">Header 2</th>
        <th rowspan="2">Header 3</th>
      </tr>
      <tr>
        <th>Sub-Header 1</th>
        <th>Sub-Header 2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Row 1, Column 1</td>
        <td>Row 1, Column 2</td>
        <td>Row 1, Column 3</td>
        <td>Row 1, Column 4</td>
      </tr>
      <tr>
        <td>Row 2, Column 1</td>
        <td>Row 2, Column 2</td>
        <td>Row 2, Column 3</td>
        <td>Row 2, Column 4</td>
      </tr>
      <tr>
        <td>Row 3, Column 1</td>
        <td>Row 3, Column 2</td>
        <td>Row 3, Column 3</td>
        <td>Row 3, Column 4</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td colspan="4">Footer</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>
```

### Concrete Row-by-Row Grid-Width Dry-Run Audit

Verify every single `<tr>` against the fixed 4-column grid:

| Table Section & Row | Explicit Tags Written in That `<tr>` | Slots Already Occupied From Above (`rowspan`) | Total Effective Width |
|---|---|---|---|
| `<thead>` Row 1 | `Header 1` (`1`) + `Header 2` (`colspan="2"` = `2`) + `Header 3` (`1`) | `0` | $1 + 2 + 1 = \mathbf{4}$ |
| `<thead>` Row 2 | `Sub-Header 1` (`1`) + `Sub-Header 2` (`1`) | `2` (`Header 1` in Col 1 & `Header 3` in Col 4) | $2 + 2 = \mathbf{4}$ |
| `<tbody>` Row 1 | `4` standard `<td>` cells | `0` | $4 + 0 = \mathbf{4}$ |
| `<tbody>` Row 2 | `4` standard `<td>` cells | `0` | $4 + 0 = \mathbf{4}$ |
| `<tbody>` Row 3 | `4` standard `<td>` cells | `0` | $4 + 0 = \mathbf{4}$ |
| `<tfoot>` Row 1 | `Footer` (`colspan="4"` = `4`) | `0` | $4 + 0 = \mathbf{4}$ |

Every single row equals **4** — guaranteeing pixel-perfect alignment across all modern browsers!

### Why This Works & Why Not

- **Why Semantic `<thead>`, `<tbody>`, and `<tfoot>` Matter:** Grouping rows semantically allows browsers to repeat `<thead>` and `<tfoot>` automatically across multi-page printouts, enables independent CSS targeting (`tfoot td`), and helps screen readers announce column context cleanly.
- **Why CSS `border-collapse: collapse;` Beats Legacy `border="1" cellspacing="0"`:** By default (`border-collapse: separate`), browsers draw separate borders around the `<table>` and around every individual `<th>`/`<td>`, creating ugly double lines. Legacy HTML attributes like `cellspacing` and `border="1"` are obsolete in HTML5; CSS `border-collapse: collapse` is the clean standard.
- **Why Not Add Empty Placeholder `<th></th>` Cells in Row 2 Under `rowspan="2"`:** HTML's table layout engine automatically reserves Column 1 and Column 4 on Row 2 for the downward-spanning `rowspan="2"` cells from Row 1. Adding extra `<th>` tags pushes columns out to 6 columns wide and corrupts the right border!

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Start with a clean HTML5 boilerplate** (`<!DOCTYPE html>`, `<html lang="en">`, `<head>`, `<style>`, `<body>`).
2. **Include `border-collapse: collapse;` and `border: 1px solid black;`** in `<style>` so borders render cleanly.
3. **Write `<thead>`, `<tbody>`, and `<tfoot>` explicitly**, using `<th>` for header labels and `<td>` for body/footer cells.
4. **Do a 5-second column-sum check on every `<tr>`** (especially the row right below any `rowspan`) before turning in the script.

### High-Yield Exam Traps
1. **Extra-Cell-After-`rowspan` Bug:** Writing 4 `<th>` tags in `<thead>` Row 2 when Row 1 already used two `rowspan="2"` attributes breaks the table into 6 misaligned columns.
2. **Swapping `rowspan` and `colspan`:** Remember **`rowspan` = vertical (downward across rows)** and **`colspan` = horizontal (sideways across columns)**.
3. **Unclosed Tag Slips:** Forgetting a closing `</tr>`, `</thead>`, or `</table>` causes browsers to repair the DOM unpredictably and costs easy written-exam marks.
