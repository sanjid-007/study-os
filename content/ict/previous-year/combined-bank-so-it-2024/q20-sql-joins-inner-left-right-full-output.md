---
id: cb-so-it-2024-q20
title: SQL Joins Explained (INNER, LEFT, RIGHT & FULL OUTER JOIN) With Exact Result Sets
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Relational Algebra & SQL Join Operations
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 20
hasErrata: false
inMistakeVault: true
quickSummary: "1. Joining Customers (IDs 1..5) and Orders (Customer_ids 10, 3, 6, 5, 8) on Customers.ID = Orders.Customer_id matches ONLY two pairs: ID 3 (Belal -> Order 2, Amount 500) and ID 5 (Helal -> Order 4, Amount 800).\n2. Exact row counts: INNER JOIN = 2 rows (matches only); LEFT JOIN = 5 rows (all 5 Customers, NULL order fields for Rahim/Karim/Rony); RIGHT JOIN = 5 rows (all 5 Orders, NULL customer fields for Orders 1/3/5); FULL OUTER JOIN = 8 rows (2 matched + 3 left-only + 3 right-only).\n3. Remember: FULL OUTER JOIN is NOT a Cartesian product (5 x 5 = 25); it keeps each match once plus unmatched rows from both sides padded with NULLs."
memoryHook: "Matches = Belal(3) & Helal(5). INNER = 2 twins only; LEFT = all 5 Customers (3 get NULL orders); RIGHT = all 5 Orders (3 get NULL buyers); FULL = 2 matched + 3 left orphans + 3 right orphans = 8 rows!"
version: 1
tags:
  - dbms
  - sql
  - sql-joins
  - inner-join
  - outer-join
  - combined-bank
  - written
---

## Problem Statement

**Let a database have two tables, `Customers` and `Orders`. The tables below show partial data from these two tables. Based on this partial data, explain `INNER`, `LEFT`, `RIGHT`, and `FULL` joins, and show the exact result set of each join operation.**

**Table: `Customers`**

| `ID` | `First_name` |
|---|---|
| 1 | Rahim |
| 2 | Karim |
| 3 | Belal |
| 4 | Rony |
| 5 | Helal |

**Table: `Orders`**

| `Order_id` | `Amount` | `Customer_id` |
|---|---|---|
| 1 | 200 | 10 |
| 2 | 500 | 3 |
| 3 | 300 | 6 |
| 4 | 800 | 5 |
| 5 | 150 | 8 |

## Story Analogy: Matching Wedding Guests to Gift Envelopes

Imagine you have two clipboards after a wedding:
- **Left Clipboard (`Customers`):** 5 invited guests (`1: Rahim`, `2: Karim`, `3: Belal`, `4: Rony`, `5: Helal`).
- **Right Clipboard (`Orders`):** 5 gift envelopes labeled with guest numbers (`#10`, `#3`, `#6`, `#5`, `#8`).

Notice that **only two people appear on BOTH clipboards**: **Belal (`ID = 3`, gift `500`)** and **Helal (`ID = 5`, gift `800`)**!
- Rahim, Karim, and Rony came empty-handed (Left-only).
- Envelopes `#10`, `#6`, and `#8` came from guests not on our partial list (Right-only).

Now every SQL Join is simply a rule for which clipboard entries make it onto your final summary sheet:
- **INNER JOIN:** Only guests who matched an envelope (**2 rows**).
- **LEFT JOIN:** **Every** invited guest on the left list -- fill `NULL` if they brought no envelope (**5 rows**).
- **RIGHT JOIN:** **Every** gift envelope on the right list -- fill `NULL` if the sender isn't on the guest list (**5 rows**).
- **FULL OUTER JOIN:** **Everybody AND every envelope** combined -- matches paired together, and loners from both sides padded with `NULL` (**8 rows**)!

## Quick Visual Venn Map

```
   Customers (Left: 1,2,3,4,5)          Orders (Right: cust 10,3,6,5,8)
        +---------------+                 +---------------+
        |  1: Rahim     |                 | Ord 1 (c=10)  |
        |  2: Karim     |   MATCHED (2)   | Ord 3 (c=6)   |
        |  4: Rony      | [3:Belal->Ord2] | Ord 5 (c=8)   |
        |  (Left-only:3)| [5:Helal->Ord4] |(Right-only:3) |
        +---------------+                 +---------------+
```

- **Matches (`Customers.ID = Orders.Customer_id`):**
  - `ID = 3` (Belal) $\leftrightarrow$ `Order_id = 2, Amount = 500`
  - `ID = 5` (Helal) $\leftrightarrow$ `Order_id = 4, Amount = 800`

---

## 1. INNER JOIN

**Explanation:** Returns **only** the rows where the join condition (`Customers.ID = Orders.Customer_id`) matches in **both** tables. Unmatched customers and unmatched orders are completely excluded.

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
INNER JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Result Set (2 rows):**

| `ID` | `First_name` | `Order_id` | `Amount` |
|---|---|---|---|
| 3 | Belal | 2 | 500 |
| 5 | Helal | 4 | 800 |

---

## 2. LEFT JOIN (LEFT OUTER JOIN)

**Explanation:** Returns **all rows from the left table (`Customers`)**, along with matched rows from the right table (`Orders`). Whenever a customer has no matching order (`Rahim`, `Karim`, `Rony`), SQL fills the right-table columns (`Order_id`, `Amount`) with `NULL`.

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
LEFT JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Result Set (5 rows):**

| `ID` | `First_name` | `Order_id` | `Amount` |
|---|---|---|---|
| 1 | Rahim | `NULL` | `NULL` |
| 2 | Karim | `NULL` | `NULL` |
| 3 | Belal | 2 | 500 |
| 4 | Rony | `NULL` | `NULL` |
| 5 | Helal | 4 | 800 |

---

## 3. RIGHT JOIN (RIGHT OUTER JOIN)

**Explanation:** Returns **all rows from the right table (`Orders`)**, along with matched rows from the left table (`Customers`). Whenever an order's `Customer_id` (`10`, `6`, `8`) has no match in `Customers`, SQL fills the left-table columns (`ID`, `First_name`) with `NULL`.

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
RIGHT JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Result Set (5 rows):**

| `ID` | `First_name` | `Order_id` | `Amount` |
|---|---|---|---|
| `NULL` | `NULL` | 1 | 200 |
| 3 | Belal | 2 | 500 |
| `NULL` | `NULL` | 3 | 300 |
| 5 | Helal | 4 | 800 |
| `NULL` | `NULL` | 5 | 150 |

---

## 4. FULL JOIN (FULL OUTER JOIN)

**Explanation:** Returns **all rows from BOTH tables**. Matching rows are combined into a single row (`Belal` + Order `2`, `Helal` + Order `4`), unmatched rows from `Customers` get `NULL` on the right (`Rahim`, `Karim`, `Rony`), and unmatched rows from `Orders` get `NULL` on the left (Orders `1`, `3`, `5`).

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
FULL OUTER JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Result Set (8 rows = 2 matched + 3 left-only + 3 right-only):**

| `ID` | `First_name` | `Order_id` | `Amount` |
|---|---|---|---|
| 1 | Rahim | `NULL` | `NULL` |
| 2 | Karim | `NULL` | `NULL` |
| 3 | Belal | 2 | 500 |
| 4 | Rony | `NULL` | `NULL` |
| 5 | Helal | 4 | 800 |
| `NULL` | `NULL` | 1 | 200 |
| `NULL` | `NULL` | 3 | 300 |
| `NULL` | `NULL` | 5 | 150 |

## Row-Count Summary Check

| Join Type | Formula on This Dataset | Exact Row Count |
|---|---|---|
| **INNER JOIN** | Matched only (`3`, `5`) | **2 rows** |
| **LEFT JOIN** | Matched (`2`) + Left-only (`3`) | **5 rows** |
| **RIGHT JOIN** | Matched (`2`) + Right-only (`3`) | **5 rows** |
| **FULL OUTER JOIN** | Matched (`2`) + Left-only (`3`) + Right-only (`3`) | **8 rows** |

## Written Exam Angle (Full-Marks Structure)

1. Always find the **matching keys first** (`ID = 3` and `ID = 5`) before drawing a single table -- that prevents careless row omissions under exam pressure.
2. For each of the 4 joins, write: **(a) 2-line definition**, **(b) exact SQL query with `ON Customers.ID = Orders.Customer_id`**, and **(c) exact tabular Result Set with explicit `NULL` cells**.
3. Double-check row counts at the end: `FULL = LEFT + RIGHT - INNER = 5 + 5 - 2 = 8`!

## Exam Tips & Common MCQ Traps

- **MySQL `FULL OUTER JOIN` Trap:** Standard SQL, PostgreSQL, Oracle, and SQL Server support `FULL OUTER JOIN` directly, whereas **MySQL does NOT** -- in MySQL you emulate it using `LEFT JOIN ... UNION RIGHT JOIN ...`!
- **`ON` vs. `WHERE` Filter Trap in `LEFT JOIN`:** Putting `WHERE o.Amount > 100` on a `LEFT JOIN` filters out all the `NULL` rows and silently turns your `LEFT JOIN` into an `INNER JOIN`! Conditions on the right table that should preserve unmatched left rows belong inside the `ON` clause.
- **Finding Unmatched Rows (Anti-Join):** To find customers who have **never placed an order**, run a `LEFT JOIN` followed by `WHERE o.Order_id IS NULL` -> returns Rahim, Karim, and Rony!
