---
id: bpdb-2024-q8
title: SQL Join Cardinality -- Row Counts for Inner, Left, Right & Full Outer Join
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Joins & Cardinality
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 8
hasErrata: false
inMistakeVault: true
quickSummary: "For Table A {1:Alice, 2:Bob, 3:Carol} (3 rows) and Table B {1:Engineer, 2:Designer, 4:Manager} (3 rows) joined ON A.id = B.id (2 matching keys: 1 and 2):\nINNER JOIN = 2 rows, LEFT OUTER JOIN = 3 rows (Carol + NULL), RIGHT OUTER JOIN = 3 rows (NULL + Manager), FULL OUTER JOIN = 4 rows (all matched + both unmatched).\nGeneral unique-key formula: Inner = k, Left = m, Right = n, Full = m + n - k."
memoryHook: "Inner = overlap only (2); Left = all of A (3); Right = all of B (3); Full = everyone from both sides padded with NULL where unmatched (3 + 3 - 2 = 4)!"
version: 1
tags:
  - sql-joins
  - inner-join
  - outer-join
  - cardinality
  - dbms
  - bpdb
  - buet
  - written
---

## Problem Statement

Given two tables `A` and `B`, determine how many rows are returned (with exact SQL queries and result tables) when performing:
- **(i)** `INNER JOIN`
- **(ii)** `LEFT OUTER JOIN`
- **(iii)** `RIGHT OUTER JOIN`
- **(iv)** `FULL OUTER JOIN`

*(Illustrate with concrete tables `A(id, name)` and `B(id, job)` joined on `A.id = B.id`, and state the general cardinality rule.)*

## Real-Life Story Analogy

Imagine matching a **Guest List (`Table A`: Alice #1, Bob #2, Carol #3)** with a **Seat Assignment List (`Table B`: #1 Engineer, #2 Designer, #4 Manager)**:
- **`INNER JOIN` (VIP Matched Couples Only):** Only people appearing on **both** lists get in -> `#1 Alice` and `#2 Bob` (**2 rows**).
- **`LEFT OUTER JOIN` (Never Leave a Guest Behind):** Keep **everybody** from the Guest List (`Table A`). `#3 Carol` has no seat assignment yet, so she still gets a row with `job = NULL` (**3 rows**).
- **`RIGHT OUTER JOIN` (Never Waste a Reserved Seat):** Keep **every** seat from `Table B`. Seat `#4 Manager` has no matching guest in `A`, so it still appears with `name = NULL` (**3 rows**).
- **`FULL OUTER JOIN` (Include Everyone From Both Lists):** Show all matched pairs (`#1, #2`), plus unmatched Carol (`#3`, `job = NULL`), plus unmatched Manager (`#4`, `name = NULL`) -> **4 rows**!

## Input Tables

**`Table A` ($m = 3$ rows):**

| `id` | `name` |
|---|---|
| `1` | `Alice` |
| `2` | `Bob` |
| `3` | `Carol` |

**`Table B` ($n = 3$ rows):**

| `id` | `job` |
|---|---|
| `1` | `Engineer` |
| `2` | `Designer` |
| `4` | `Manager` |

*(Unique join key matches: $k = 2$, namely `id = 1` and `id = 2`.)*

## Verified Queries, Output Tables & Row Counts

### (i) `INNER JOIN` -> **2 Rows**

Returns **only** rows whose join key matches in **both** `A` and `B`.

```sql
SELECT A.id, A.name, B.job
FROM A
INNER JOIN B ON A.id = B.id;
```

| `id` | `name` | `job` |
|---|---|---|
| `1` | `Alice` | `Engineer` |
| `2` | `Bob` | `Designer` |

---

### (ii) `LEFT OUTER JOIN` (`LEFT JOIN`) -> **3 Rows**

Returns **all** rows from `A`, plus matching columns from `B` (`NULL` when no match exists in `B`).

```sql
SELECT A.id, A.name, B.job
FROM A
LEFT OUTER JOIN B ON A.id = B.id;
```

| `id` | `name` | `job` |
|---|---|---|
| `1` | `Alice` | `Engineer` |
| `2` | `Bob` | `Designer` |
| `3` | `Carol` | `NULL` |

---

### (iii) `RIGHT OUTER JOIN` (`RIGHT JOIN`) -> **3 Rows**

Returns **all** rows from `B`, plus matching columns from `A` (`NULL` when no match exists in `A`).

```sql
SELECT B.id, A.name, B.job
FROM A
RIGHT OUTER JOIN B ON A.id = B.id;
```

| `id` | `name` | `job` |
|---|---|---|
| `1` | `Alice` | `Engineer` |
| `2` | `Bob` | `Designer` |
| `4` | `NULL` | `Manager` |

---

### (iv) `FULL OUTER JOIN` -> **4 Rows**

Returns **all** rows from both `A` and `B`, matching where possible and padding non-matching sides with `NULL`.

```sql
SELECT COALESCE(A.id, B.id) AS id, A.name, B.job
FROM A
FULL OUTER JOIN B ON A.id = B.id;
```

| `id` | `name` | `job` |
|---|---|---|
| `1` | `Alice` | `Engineer` |
| `2` | `Bob` | `Designer` |
| `3` | `Carol` | `NULL` |
| `4` | `NULL` | `Manager` |

## General Join Cardinality Formulas (High-Value Exam Reference)

Suppose `Table A` has $m$ rows and `Table B` has $n$ rows:

| Join Type | Unique Keys ($k$ matches) | General Bounds (With Duplicate Keys Allowed!) |
|---|---|---|
| `INNER JOIN` | $k$ | Min: `0`, Max: $m \times n$ |
| `LEFT OUTER JOIN` | $m$ | Min: $m$, Max: $m \times n$ |
| `RIGHT OUTER JOIN` | $n$ | Min: $n$, Max: $m \times n$ |
| `FULL OUTER JOIN` | $m + n - k$ | Min: $\max(m, n)$, Max: $\max(m + n,\; m \times n)$ |

## Written Exam Angle

- Always show a crisp small example (`3` rows each with `2` matches) so you can draw **all 4 output tables** cleanly and state the exact row counts (`2, 3, 3, 4`).
- Adding the 4-line general cardinality formula table (`k`, `m`, `n`, `m + n - k`) guarantees full marks even when the question gives no fixed tables!

## Exam-Ready MCQ Traps

1. **Duplicate Keys Trap (BIG BUET TRAP!):** If `Table A` has `3` rows ALL with `id = 1` and `Table B` has `4` rows ALL with `id = 1`, then `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, and `FULL OUTER JOIN` ALL return **$3 \times 4 = 12$ rows** (NOT `3` or `4`)!
2. **MySQL `FULL OUTER JOIN` Syntax Trap:** MySQL does NOT natively support the `FULL OUTER JOIN` keyword -- you simulate it using `LEFT JOIN ... UNION RIGHT JOIN ...`!
3. **`NULL = NULL` Join Trap:** In SQL, `NULL` NEVER equals `NULL` in an `ON A.id = B.id` join condition! Two rows both having `id = NULL` will **NOT** match in an `INNER JOIN` and will appear as **two separate rows** in a `FULL OUTER JOIN`.
