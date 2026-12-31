---
id: desco-ae-2023-q3
title: Different Types of JOIN in SQL
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Joins (Inner, Left, Right, Full, Cross, Self)
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-ae-2023
examInstitute: DESCO
examPost: Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  SQL JOIN combines rows from two or more tables using related columns: INNER JOIN keeps only matches, LEFT/RIGHT/FULL OUTER JOIN preserve unmatched rows from one or both sides (filling gaps with NULL), CROSS JOIN produces every possible pair (Cartesian product), and SELF JOIN joins a table to itself.
memoryHook: "INNER = overlap only; LEFT = all left + matches; RIGHT = all right + matches; FULL = everyone; CROSS = every combo; SELF = employee-to-manager inside one table!"
tags:
  - sql
  - joins
  - dbms
---

## Problem Statement

What are the different types of `JOIN` in SQL? Explain each briefly.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a company has two separate spreadsheets: **`Employees`** (left sheet) and **`Departments`** (right sheet). Some new hires don't have a department yet, and one brand-new department has no staff yet. Depending on what the boss asks, you combine those two sheets in **6 different ways**:

1. **Matches Only:** Show ONLY employees who belong to an existing department — drop everyone unmatched.
2. **Keep All Staff (Left Priority):** Keep EVERY employee on the left sheet; if they have no department yet, leave the department cell blank.
3. **Keep All Departments (Right Priority):** Keep EVERY department on the right sheet; if a department is empty, leave the employee cell blank.
4. **Keep Everybody (Full Master List):** Keep ALL matched pairs PLUS unmatched employees PLUS empty departments!
5. **Every Possible Combination:** Pair every single employee with every single department (e.g., 5 staff × 3 departments = 15 pairs — like a menu pairing every starter with every drink).
6. **Look Inside the Same Sheet:** Compare the `Employees` sheet against *itself* to place every employee side-by-side with their own Manager (who is ALSO listed in `Employees`)!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Matches only | **`INNER JOIN`** |
| Keep all left rows + matching right rows | **`LEFT OUTER JOIN`** (`LEFT JOIN`) |
| Keep all right rows + matching left rows | **`RIGHT OUTER JOIN`** (`RIGHT JOIN`) |
| Keep every row from both sides | **`FULL OUTER JOIN`** (`FULL JOIN`) |
| Every left row paired with every right row | **`CROSS JOIN`** (Cartesian Product, $M \times N$ rows) |
| Joining a table to itself using two aliases | **`SELF JOIN`** (`FROM Emp e JOIN Emp m ON e.mgr_id = m.id`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Join Type | Matching Rows | Unmatched Left | Unmatched Right | Common Use Case |
| --- | :---: | :---: | :---: | --- |
| **`INNER JOIN`** | Yes | No | No | Standard relational lookups (Orders + Customers) |
| **`LEFT JOIN`** | Yes | **Yes (`NULL`)** | No | Find customers even if they have 0 orders |
| **`RIGHT JOIN`** | Yes | No | **Yes (`NULL`)** | Find departments even if they have 0 employees |
| **`FULL OUTER JOIN`** | Yes | **Yes (`NULL`)** | **Yes (`NULL`)** | Full audit/reconciliation across two lists |
| **`CROSS JOIN`** | All $M \times N$ pairs | N/A | N/A | Generating size × color product matrices |
| **`SELF JOIN`** | Same-table matches | Depends on inner/left | Depends | Employee -> Manager hierarchies, finding duplicates |

### Quick Syntax Snippet (`LEFT JOIN`)
```sql
SELECT e.name, d.dept_name
FROM Employees e
LEFT JOIN Departments d
  ON e.dept_id = d.dept_id;
```

### Why This Works & Why Not
- **Why forgetting the `ON` condition turns a join into a disaster:** Joining two 10,000-row tables without an `ON` clause creates a **100,000,000-row Cartesian product (`CROSS JOIN`)** that can freeze the database!

## 4. Written Exam Blueprint & Common Traps

1. **List all 6 join types cleanly** (`INNER`, `LEFT OUTER`, `RIGHT OUTER`, `FULL OUTER`, `CROSS`, `SELF`) in a table or bullet list with a 1-line SQL snippet.
2. **Common Trap:** Forgetting that **`SELF JOIN`** is NOT a special SQL keyword — it's a normal `INNER` or `LEFT JOIN` where the same table appears twice with two different aliases (`e` and `m`)!
