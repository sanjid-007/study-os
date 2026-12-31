---
id: bcc-ap-2023-q39
title: SQL FULL OUTER JOIN for Including Non-Matching Records
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Joins (FULL OUTER JOIN)
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 39
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  FULL OUTER JOIN (or FULL JOIN) returns all matched rows PLUS all unmatched rows from BOTH the left and right tables, filling missing columns with NULL.
  In contrast, INNER JOIN drops unmatched rows, LEFT JOIN keeps only unmatched left rows, and RIGHT JOIN keeps only unmatched right rows.
memoryHook: "FULL OUTER JOIN = nobody gets left behind — keep matches, keep lonely left rows, and keep lonely right rows (with NULLs)."
tags:
  - sql
  - full-outer-join
  - joins
  - dbms
---

## Problem Statement

Which SQL join is used to include all non-matching records from both tables in the output?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is organizing a college reunion dinner with two guest lists: List A has **Students**, and List B has **Assigned Dinner Tables**.

- Most students match up cleanly with an assigned table.
- One late student (Karim) showed up without a table yet.
- One extra VIP table (#9) has no student sitting at it yet.

Now the principal asks for a **complete master sheet** where **nobody and no table gets dropped**:
- Every matched student sits next to their table.
- Karim still appears on the sheet with a blank dash under "Table".
- Empty VIP Table #9 still appears on the sheet with a blank dash under "Student".

Nothing from either list is thrown away!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Students list (Left) and Tables list (Right) | **Left Table (`A`)** and **Right Table (`B`)** |
| Keeping all matches + lonely students + empty tables | **`FULL OUTER JOIN`** (or **`FULL JOIN`**) |
| The blank dash where a match is missing | **`NULL`** value |
| Dropping anyone who doesn't have a match | **`INNER JOIN`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```sql
SELECT s.name, t.table_no
FROM Students s
FULL OUTER JOIN Tables t
  ON s.table_id = t.id;
```

### Quick Comparison of All 4 Standard SQL Joins

| Join Type | Matched Rows | Unmatched Left Rows | Unmatched Right Rows |
| --- | --- | --- | --- |
| **`INNER JOIN`** | Kept | Dropped | Dropped |
| **`LEFT OUTER JOIN`** | Kept | Kept (right = `NULL`) | Dropped |
| **`RIGHT OUTER JOIN`** | Kept | Dropped | Kept (left = `NULL`) |
| **`FULL OUTER JOIN`** | **Kept** | **Kept (right = `NULL`)** | **Kept (left = `NULL`)** |

### Why This Works & Why Not
- **Why `OUTER` is optional in standard SQL:** `FULL JOIN` and `FULL OUTER JOIN` mean the exact same thing in PostgreSQL, SQL Server, and Oracle.
- **Why MySQL needs a workaround:** MySQL does not support `FULL OUTER JOIN` directly — you simulate it with `LEFT JOIN ... UNION RIGHT JOIN ...`!

## 4. Written Exam Blueprint & Common Traps

1. **Exact Answer:** **`FULL OUTER JOIN`** (also written **`FULL JOIN`** or generally **Outer Join**).
2. **Classic Trap:** Writing `CROSS JOIN` — a `CROSS JOIN` creates the Cartesian product (every row paired with every row), NOT a key-based match with `NULL`s for non-matching rows!
