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
quickSummary: "1. For Table A {1:Alice, 2:Bob, 3:Carol} (m=3) and Table B {1:Engineer, 2:Designer, 4:Manager} (n=3) joined ON A.id = B.id (k=2 unique matches): INNER = 2, LEFT OUTER = 3, RIGHT OUTER = 3, FULL OUTER = 4.\n2. Unique-key cardinality formulas: INNER = k, LEFT = m, RIGHT = n, FULL = m + n - k.\n3. Watch duplicate keys (Cartesian product per matching key: 3 rows x 4 rows = 12 rows!) and NULL keys (NULL = NULL never matches in SQL joins)."
memoryHook: "Matching the Wedding Planner's Guest Clipboard (3) and Seat Clipboard (3) with 2 overlaps: Matched-Only = 2, Keep-Every-Guest = 3, Keep-Every-Seat = 3, and Keep-Everyone-and-Every-Seat = 3 + 3 - 2 = 4!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Banquet Clipboards:** Picture a wedding planner outside a dining hall holding two clipboards:
- **Left Clipboard (Guest List):** `#1 Alice`, `#2 Bob`, `#3 Carol`.
- **Right Clipboard (Reserved Seats):** `#1 Engineer`, `#2 Designer`, `#4 Manager`.
Tickets `#1` and `#2` match on both clipboards, while `#3 Carol` has no seat yet and seat `#4 Manager` has no guest yet.

**Scene 2 -- Four Combined Seating Sheets:** Pairing lines with identical ticket numbers, the head waiter asks for four different sheets:
1. **Matched Pairs Only:** Only guests with a confirmed seat—`#1 Alice (Engineer)` and `#2 Bob (Designer)` (**`2` lines**).
2. **Never Drop a Guest:** Keep *everybody* on the Guest List—Alice and Bob get seats, while `#3 Carol` stays listed with a blank seat (**`3` lines**).
3. **Never Drop a Reserved Seat:** Keep *every* seat card—Alice and Bob sit down, while `#4 Manager` stays listed with a blank guest name (**`3` lines**).
4. **Keep Everyone & Every Seat:** Combine both matched pairs (`#1, #2`), Carol with a blank seat (`#3`), and Manager with a blank name (`#4`)—**`4` lines**!

**Scene 3 -- Two Sneaky Banquet Disasters:** If a printing error gave `3` guests the exact same ticket `#1` while `4` seats also carried `#1`, every one of those `3` guests pairs with every one of those `4` seats—exploding into **`12` lines**! And if both clipboards hold unnumbered blank tickets, two blanks *never* pair up because "unknown" never proves a match!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Left Clipboard (`#1 Alice, #2 Bob, #3 Carol`) | **Left Table `A(id, name)`** ($m = 3$ rows). |
| Right Clipboard (`#1 Engineer, #2 Designer, #4 Manager`) | **Right Table `B(id, job)`** ($n = 3$ rows). |
| Matching identical ticket numbers | **Equi-Join Predicate (`ON A.id = B.id`)** — pairs rows whose join-column values are equal. |
| Matched Pairs Only (`2` lines) | **`INNER JOIN`** — returns only rows with matching keys in *both* `A` and `B` ($k$ rows for unique keys). |
| Never Drop a Guest (`3` lines) | **`LEFT OUTER JOIN` (`LEFT JOIN`)** — preserves all rows of `A`, padding unmatched `B` columns with `NULL`. |
| Never Drop a Reserved Seat (`3` lines) | **`RIGHT OUTER JOIN` (`RIGHT JOIN`)** — preserves all rows of `B`, padding unmatched `A` columns with `NULL`. |
| Keep Everyone & Every Seat (`4` lines) | **`FULL OUTER JOIN`** — union of matched rows plus unmatched rows from *both* `A` and `B`, padded with `NULL`. |
| Blank column when no partner exists | **`NULL` Marker** — represents missing/unknown attribute values in outer-join output. |
| `3` guests `#1` paired with `4` seats `#1` (`12` lines) | **Duplicate-Key Cartesian Multiplication** — $a_i \times b_i$ output rows for any key appearing $a_i$ times in `A` and $b_i$ times in `B`. |
| Blank tickets never matching each other | **SQL Three-Valued Logic (`NULL = NULL` is `UNKNOWN`, not `TRUE`)** — `NULL` join keys never satisfy `ON A.id = B.id`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Concrete Input Tables

**`Table A`** ($m = 3$ rows, unique `id`):

| `id` | `name` |
|---|---|
| `1` | `Alice` |
| `2` | `Bob` |
| `3` | `Carol` |

**`Table B`** ($n = 3$ rows, unique `id`):

| `id` | `job` |
|---|---|
| `1` | `Engineer` |
| `2` | `Designer` |
| `4` | `Manager` |

Unique key overlap: $k = 2$ matching keys (`id = 1` and `id = 2`).

---

### Verified SQL Queries, Output Tables & Exact Row Counts

#### (i) `INNER JOIN` -> **`2` Rows** ($k = 2$)

```sql
SELECT A.id, A.name, B.job
FROM A
INNER JOIN B ON A.id = B.id;
```

| `id` | `name` | `job` |
|---|---|---|
| `1` | `Alice` | `Engineer` |
| `2` | `Bob` | `Designer` |

#### (ii) `LEFT OUTER JOIN` (`LEFT JOIN`) -> **`3` Rows** ($m = 3$)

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

#### (iii) `RIGHT OUTER JOIN` (`RIGHT JOIN`) -> **`3` Rows** ($n = 3$)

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

#### (iv) `FULL OUTER JOIN` -> **`4` Rows** ($m + n - k = 3 + 3 - 2 = 4$)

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

---

### General Cardinality Formulas & Exact Bounds

Let `Table A` have $m$ rows and `Table B` have $n$ rows:

| Join Type | Unique Keys ($k$ matches, no `NULL`s) | General Min Rows (With Duplicates / `NULL`s) | General Max Rows (With Duplicates Allowed) |
|---|---|---|---|
| `INNER JOIN` | $k$ | `0` | $m \times n$ |
| `LEFT OUTER JOIN` | $m$ | $m$ | $\max(m,\; m \times n)$ |
| `RIGHT OUTER JOIN` | $n$ | $n$ | $\max(n,\; m \times n)$ |
| `FULL OUTER JOIN` | $m + n - k$ | $\max(m, n)$ | $\max(m + n,\; m \times n)$ |

*(For a key value $v$ appearing $a_v$ times in `A` and $b_v$ times in `B`, `INNER JOIN` produces $\sum_v a_v b_v$ rows; `LEFT JOIN` adds $\sum_{b_v = 0} a_v$; `RIGHT JOIN` adds $\sum_{a_v = 0} b_v$; and `FULL OUTER JOIN` adds both unmatched sums.)*

### Why This Works & Why Not

- **Why `FULL OUTER JOIN` equals $m + n - k$ (Inclusion-Exclusion Principle):** For unique non-null keys, the matched rows (`k`) belong to both `A` and `B`, `A` contributes $m - k$ unmatched rows, and `B` contributes $n - k$ unmatched rows. Total = $k + (m - k) + (n - k) = m + n - k$.
- **Why `LEFT JOIN` is NOT always capped at $m$ rows:** Many students assume `LEFT JOIN` always returns *exactly* $m$ rows. That holds **ONLY** when the join key in `B` is unique (e.g., primary key / unique key)! If `B` contains duplicate matching keys (many-to-one or many-to-many), each row of `A` duplicates once per matching row in `B`, scaling up to $m \times n$!
- **Why `WHERE B.col = ...` after a `LEFT JOIN` silently turns it into an `INNER JOIN`:** Putting a filter on the right table (`WHERE B.job = 'Engineer'`) eliminates every unmatched row where `B.job` is `NULL`! To filter `B` while preserving unmatched `A` rows, move the condition into the **`ON`** clause (`LEFT JOIN B ON A.id = B.id AND B.job = 'Engineer'`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define a compact, crystal-clear pair of example tables (`3` rows each with `2` matching IDs), then write all four SQL queries, their exact output tables, and bold row counts (`2, 3, 3, 4`).
2. Add the **General Cardinality Table** covering both unique-key exact counts (`k`, `m`, `n`, `m + n - k`) and duplicate-key min/max bounds—this earns distinction marks even when the prompt leaves tables generic!
3. Highlight the `NULL` padding behavior in `LEFT`, `RIGHT`, and `FULL` outer joins.

### High-Yield Exam Traps
1. **Duplicate-Keys Multiplication Trap:** If `Table A` has `3` rows all with `id = 1` and `Table B` has `4` rows all with `id = 1`, then **ALL FOUR joins** (`INNER`, `LEFT`, `RIGHT`, `FULL`) return **$3 \times 4 = 12$ rows**—NOT `3` or `4`!
2. **`NULL = NULL` Trap:** Two rows both having `id = NULL` do **NOT** match in `ON A.id = B.id`! They produce **`0` rows** in `INNER JOIN` and **`2` separate rows** in `FULL OUTER JOIN`.
3. **MySQL `FULL OUTER JOIN` Trap:** Standard ANSI SQL and PostgreSQL/Oracle/SQL Server support `FULL OUTER JOIN` natively, whereas **MySQL** does NOT—in MySQL you emulate it using `LEFT JOIN ... UNION RIGHT JOIN ...` (or `UNION ALL` with `WHERE A.id IS NULL` to preserve duplicates accurately).
