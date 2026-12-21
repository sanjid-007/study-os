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
quickSummary: "Build complex HTML tables cleanly with semantic sections (<thead>, <tbody>, <tfoot>), CSS border-collapse: collapse, rowspan='2' to stretch tall side headers vertically, and colspan='2' / colspan='4' to span grouped headers and full-width footers horizontally.\nAlways verify that every row's effective column count adds up to the exact same grid width (4 columns here)."
memoryHook: "rowspan stretches DOWN across rows; colspan stretches ACROSS columns -- and every row's occupied slots must total the exact same grid width!"
version: 1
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

## Real-Life Story Analogy

Think of an HTML table like laying tiles on a rectangular floor that is **4 tiles wide**:
- **`colspan="2"`** is like laying one extra-wide double tile across **2 horizontal columns** (so `Header 2` sits neatly above both `Sub-Header 1` and `Sub-Header 2`).
- **`rowspan="2"`** is like standing one tall pillar tile vertically across **2 stacked rows** (so `Header 1` and `Header 3` stay tall on the left and right edges).
- **Golden Rule of Tiling:** On the second header row, the left and right corners are *already occupied* by those tall `rowspan="2"` pillars from Row 1 -- so Row 2 only needs **2 tiles** (`Sub-Header 1` and `Sub-Header 2`) to make `1 (pillar) + 1 + 1 + 1 (pillar) = 4`!

## Visual Layout of the Target Complex Table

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

## Complete Verified HTML5 Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Complex Table</title>
  <style>
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      border: 1px solid black;
      padding: 8px;
      text-align: left;
    }
    th {
      background-color: #f2f2f2;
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

## Grid-Width Audit (Why Every Row Aligns Perfectly)

| Section & Row | Explicit Cells Written | Inherited From Above (`rowspan`) | Effective Columns |
|---|---|---|---|
| `thead` Row 1 | `1` (`Header 1`) + `2` (`colspan="2"`) + `1` (`Header 3`) | `0` | **4** |
| `thead` Row 2 | `1` (`Sub-Header 1`) + `1` (`Sub-Header 2`) | `2` (`Header 1` & `Header 3`) | **4** |
| `tbody` Rows 1–3 | `4` `<td>` cells each | `0` | **4** |
| `tfoot` Row 1 | `4` (`colspan="4"`) | `0` | **4** |

## Written Exam Angle

- Always include `border-collapse: collapse;` in `<style>` so adjacent cell borders merge into crisp single lines instead of ugly double-framed boxes.
- Use `<th>` for header cells (bold and semantically meaningful for screen readers) and `<td>` for body/footer data cells.
- Double-check every opening tag (`<table>`, `<thead>`, `<tr>`, `<th>`, `<td>`) has a matching closing tag.

## Exam-Ready MCQ Traps

1. **Over-Adding Cells After `rowspan`:** Putting 4 `<th>` tags in `thead` Row 2 when Row 1 already had two `rowspan="2"` cells shifts the extra cells outside the table border and creates a 6-column broken layout!
2. **`cellspacing` vs. `border-collapse`:** Deprecated HTML attributes like `border="1"` and `cellspacing="0"` are replaced in HTML5 by CSS `border` and `border-collapse: collapse`.
3. **Semantic Sections:** `<thead>`, `<tbody>`, and `<tfoot>` let browsers repeat table headers/footers cleanly across printed pages and allow independent CSS styling.
