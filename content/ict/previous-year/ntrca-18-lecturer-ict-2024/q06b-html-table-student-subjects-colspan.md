---
id: ntrca18-lec-2024-q6b
title: HTML Code for Student Subjects Table Using colspan="3" (Compulsory & Optional)
track: ict
trackLabel: ICT & Computer
subject: web-dev
subjectLabel: Web Development
topic: HTML Tables & Cell Merging (colspan)
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "1. The table has 3 rows and 5 visual columns in its data rows (Std name + 3 Compulsory subjects + 1 Optional subject).\n2. In Row 1 (header), 'Compulsory' stretches horizontally across 3 columns using <th colspan=\"3\">Compulsory</th>, so Row 1 needs only 3 <th> tags summing to 1 + 3 + 1 = 5 columns.\n3. Row 2 lists Hasan (Bangla, English, ICT, Math) and Row 3 lists Nafis (Bangla, English, ICT, Biology) -- each using 5 <td> cells inside <tr>."
memoryHook: "Count columns like brick width on every row! Data rows have 5 single-wide bricks (1+1+1+1+1 = 5), so the header row puts 1 wide 'Compulsory' beam spanning 3 bricks (1 + 3 + 1 = 5) so the table edges line up razor-straight!"
version: 1
tags:
  - html-table
  - colspan
  - web-dev
  - ntrca
  - written
---

## Problem Statement

Write the complete **HTML code** to generate the following student subjects table exactly as shown:

| Std name | Compulsory *(merged across 3 columns)* | | | Optional |
|---|---|---|---|---|
| Hasan | Bangla | English | ICT | Math |
| Nafis | Bangla | English | ICT | Biology |

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Stacking Wooden Bricks to Build a Neat Grid Wall.**
Imagine building a small 3-row decorative brick wall that is **5 bricks wide** from left to right:
- On **Row 3 (Bottom)** and **Row 2 (Middle)**, you lay **5 normal 1-unit bricks** side by side (`Name`, `Subject 1`, `Subject 2`, `Subject 3`, `Optional`). Total width = `1 + 1 + 1 + 1 + 1 = 5` bricks!
- On **Row 1 (Top Header)**, you want one big wide signboard reading **`Compulsory`** sitting neatly across all three middle subjects (`Bangla`, `English`, `ICT`)! So you lay:
  - One normal `1`-unit brick (`Std name`),
  - One extra-long **`3`-unit brick** (`Compulsory`),
  - One normal `1`-unit brick (`Optional`).
  Check the total width of Row 1: `1 + 3 + 1 = 5` bricks — it matches the 5 bricks below **to the exact millimeter**!

**Scene 2: What Happens If You Miscount the Bricks?**
If you forget to make `Compulsory` 3 bricks wide, Row 1 only reaches width `3`, leaving two ugly blank holes hanging out on the right side! In HTML tables, **`colspan="3"`** is the exact command that tells the browser: *"Make this one header brick stretch horizontally across 3 columns!"*

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact HTML Term & What It Does |
|---|---|
| Outer wooden frame holding the whole grid | **`<table>` ... `</table>`** (with `border="1"` or CSS borders to display grid lines) |
| Each horizontal row of bricks (`Row 1`, `Row 2`, `Row 3`) | **`<tr>` ... `</tr>`** (Table Row) |
| Bold, centered signboard bricks on the top row | **`<th>` ... `</th>`** (Table Header cell -- bold and centered by default) |
| Regular data bricks (`Hasan`, `Bangla`, `Biology`) | **`<td>` ... `</td>`** (Table Data cell) |
| Extra-long 3-unit horizontal signboard (`Compulsory`) | **`colspan="3"`** (Column Span attribute merging 3 adjacent columns horizontally) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Grid Width Verification (Before Writing a Single Tag!)

| Row # | Cells Inside `<tr>` | Column Span Sum | Matches Grid Width (5)? |
|---|---|---|---|
| **Row 1 (Header)** | `Std name` (`1`) + `Compulsory` (`colspan="3"`) + `Optional` (`1`) | $1 + 3 + 1 = 5$ | **Yes!** |
| **Row 2 (Data)** | `Hasan` (`1`) + `Bangla` (`1`) + `English` (`1`) + `ICT` (`1`) + `Math` (`1`) | $1 + 1 + 1 + 1 + 1 = 5$ | **Yes!** |
| **Row 3 (Data)** | `Nafis` (`1`) + `Bangla` (`1`) + `English` (`1`) + `ICT` (`1`) + `Biology` (`1`) | $1 + 1 + 1 + 1 + 1 = 5$ | **Yes!** |

### Complete Valid HTML5 Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Student Subjects Table</title>
    <style>
        table {
            border-collapse: collapse;
            text-align: center;
        }
        th, td {
            border: 1px solid #000;
            padding: 6px 14px;
        }
    </style>
</head>
<body>
    <table border="1">
        <tr>
            <th>Std name</th>
            <th colspan="3">Compulsory</th>
            <th>Optional</th>
        </tr>
        <tr>
            <td>Hasan</td>
            <td>Bangla</td>
            <td>English</td>
            <td>ICT</td>
            <td>Math</td>
        </tr>
        <tr>
            <td>Nafis</td>
            <td>Bangla</td>
            <td>English</td>
            <td>ICT</td>
            <td>Biology</td>
        </tr>
    </table>
</body>
</html>
```

### Rendered Visual Dry-Run Check

```text
+----------+--------+---------+-----+---------+
| Std name |        Compulsory      | Optional|
+----------+--------+---------+-----+---------+
|  Hasan   | Bangla | English | ICT |  Math   |
+----------+--------+---------+-----+---------+
|  Nafis   | Bangla | English | ICT | Biology |
+----------+--------+---------+-----+---------+
```

Check every single cell against the problem prompt:
- Header cells: `Std name` (col 1), `Compulsory` (cols 2–4 via `colspan="3"`), `Optional` (col 5). Exact match!
- Hasan's row: `Hasan`, `Bangla`, `English`, `ICT`, `Math`. Exact match!
- Nafis's row: `Nafis`, `Bangla`, `English`, `ICT`, `Biology`. Exact match!

### Why This Works & Why Not

- **Why `colspan="3"` is used instead of `rowspan="3"`:** `Compulsory` merges **3 vertical columns side-by-side horizontally** (covering Bangla, English, and ICT), which is **column-spanning (`colspan`)**. `rowspan` is only used when a single cell stretches **downward vertically across multiple rows**!
- **Why `<th>` is used in Row 1 instead of `<td>`:** `<th>` automatically renders header text **bold and centered** (matching the exact look of the prompt table) AND tells screen readers and search engines which cells are semantic column headers.
- **Why `border-collapse: collapse` is a great modern touch alongside `border="1"`:** Plain `<table border="1">` draws double borders around every cell; adding `border-collapse: collapse` turns them into the crisp single-line borders shown in printed tables!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Write the full HTML skeleton** (`<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>`, `<table border="1">`).
2. **Double-check column sum on every `<tr>`:** Row 1 = `1 + 3 + 1 = 5`; Row 2 = `5`; Row 3 = `5`.
3. **Use `<th>` for the header row** with **`<th colspan="3">Compulsory</th>`** and **`<td>`** for both student rows.
4. **Close every single tag cleanly** (`</tr>`, `</table>`, `</body>`, `</html>`) and verify every single cell value matches the printed table (`Math` for Hasan, **`Biology` for Nafis**!).

### High-Yield Exam Traps
1. **Copy-Paste Slip on Row 3 (`Math` instead of `Biology`):** Always re-read every cell of the last row carefully! Hasan's Optional subject is **`Math`**, while Nafis's Optional subject is **`Biology`**!
2. **Confusing `colspan` and `rowspan`:** Horizontal merge across columns = **`colspan`**; vertical merge across rows = **`rowspan`**.
3. **Adding Extra Empty `<th></th>` Cells After `colspan="3"`:** Once you write `<th colspan="3">Compulsory</th>`, that single tag already occupies columns 2, 3, and 4 — do NOT add extra blank `<th>` tags for columns 3 and 4, or you'll push `Optional` out into a broken 7th column!
