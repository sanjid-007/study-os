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
quickSummary: "1. Joining Customers (IDs 1..5) and Orders (Customer_ids 10, 3, 6, 5, 8) on Customers.ID = Orders.Customer_id matches ONLY two pairs: ID 3 (Belal -> Order 2, Amount 500) and ID 5 (Helal -> Order 4, Amount 800).\n2. Exact output counts: INNER JOIN = 2 rows (matches only); LEFT JOIN = 5 rows (all 5 Customers, NULL order fields for Rahim/Karim/Rony); RIGHT JOIN = 5 rows (all 5 Orders, NULL customer fields for Orders 1/3/5); FULL OUTER JOIN = 8 rows (2 matched + 3 left-only + 3 right-only).\n3. Sanity identity: FULL = LEFT + RIGHT - INNER = 5 + 5 - 2 = 8 (never a 5 x 5 = 25 Cartesian product!)."
memoryHook: "Two wedding clipboards (5 guests on Left, 5 gift envelopes on Right) match ONLY on Belal(#3) and Helal(#5): INNER keeps just the 2 pairs; LEFT keeps all 5 guests; RIGHT keeps all 5 envelopes; FULL keeps both lists merged = 2 + 3 + 3 = 8 rows!"
version: 2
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

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine you are helping organize thank-you notes the morning after a big family wedding. You are holding **two separate paper clipboards** -- one in your left hand and one in your right hand:
- **Your Left Clipboard (The Partial Guest List):** Lists **5 invited guests**, each with a numbered invitation tag: `#1 Rahim`, `#2 Karim`, `#3 Belal`, `#4 Rony`, and `#5 Helal`.
- **Your Right Clipboard (The Gift Envelope Log):** Lists **5 cash gift envelopes** found in the wedding gift box, each labeled with an envelope serial number, the cash amount, and the sender's invitation tag:
  - Envelope #1: `200` taka from tag `#10`
  - Envelope #2: `500` taka from tag `#3`
  - Envelope #3: `300` taka from tag `#6`
  - Envelope #4: `800` taka from tag `#5`
  - Envelope #5: `150` taka from tag `#8`

Before writing a single thank-you card, you hold both clipboards side by side and compare the invitation tags. Look closely at what matches and what doesn't:
- **Only TWO people appear on BOTH clipboards!** Tag **`#3` (Belal)** matches Envelope `#2` (`500` taka), and Tag **`#5` (Helal)** matches Envelope `#4` (`800` taka)!
- **Three guests on the Left Clipboard have NO matching envelope:** `#1 Rahim`, `#2 Karim`, and `#4 Rony` did not drop an envelope into this box.
- **Three envelopes on the Right Clipboard have NO matching guest on your partial page:** Envelopes `#1` (from tag `#10`), `#3` (from tag `#6`), and `#5` (from tag `#8`) belong to guests whose names are on some other missing sheet!

Now four different family elders walk into the room, and **each elder asks you to compile a DIFFERENT combined master sheet** from those exact two clipboards:
1. **Elder 1 ("Strict Pairs Only"):** *"I only want guests whose names AND gift envelopes BOTH match up cleanly!"* You write down just the **2 matched pairs** (Belal with 500, Helal with 800) and ignore everyone else.
2. **Elder 2 ("Keep Every Guest on the Left Clipboard"):** *"Do NOT drop a single one of our 5 invited guests! Pair Belal and Helal with their envelopes, and for Rahim, Karim, and Rony, still list their names and simply leave the gift spaces blank!"* Your sheet has **all 5 guests** (2 with gift numbers, 3 with blank gift cells).
3. **Elder 3 ("Keep Every Envelope on the Right Clipboard"):** *"Account for every single taka in the gift box! List all 5 envelopes in order -- attach Belal and Helal's names to Envelopes #2 and #4, and for Envelopes #1, #3, and #5, still list the cash amounts and leave the guest-name spaces blank!"* Your sheet has **all 5 envelopes** (2 with names, 3 with blank name cells).
4. **Elder 4 ("Master Audit -- Leave NOTHING Out From Either Side!"):** *"Combine EVERYTHING onto one master ledger! Pair Belal and Helal once each, keep Rahim, Karim, and Rony with blank gift cells, AND keep Envelopes #1, #3, and #5 with blank guest cells!"* Count the lines: `2` paired + `3` guest-only + `3` envelope-only = **8 total lines**! Notice you did NOT pair every guest with every envelope blindly (`5 x 5 = 25` nonsensical combinations) -- you only merged true tag matches and padded the leftovers with blanks!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Left Clipboard (5 guests) & Right Clipboard (5 envelopes)** | **Left Table (`Customers`) & Right Table (`Orders`)** -- two relational tables being combined in a SQL `FROM ... JOIN ...` query. |
| **Comparing the invitation tag numbers across both clipboards** | **Join Condition (`ON c.ID = o.Customer_id`)** -- the equality predicate linking a customer row to its matching order row. |
| **Leaving a space empty when the other side has no match** | **`NULL` value** -- SQL's marker for missing/unknown column values in outer join output. |
| **Elder 1: "Strict Pairs Only" (2 lines)** | **`INNER JOIN`** -- returns only rows satisfying the `ON` condition in **both** tables. |
| **Elder 2: "Keep Every Guest on the Left Clipboard" (5 lines)** | **`LEFT JOIN` (`LEFT OUTER JOIN`)** -- preserves every row from `Customers`, padding unmatched `Orders` columns with `NULL`. |
| **Elder 3: "Keep Every Envelope on the Right Clipboard" (5 lines)** | **`RIGHT JOIN` (`RIGHT OUTER JOIN`)** -- preserves every row from `Orders`, padding unmatched `Customers` columns with `NULL`. |
| **Elder 4: "Leave NOTHING Out From Either Side" (8 lines)** | **`FULL JOIN` (`FULL OUTER JOIN`)** -- preserves all matched pairs plus all unmatched rows from both `Customers` and `Orders`, padded with `NULL`s. |
| **Blindly pairing every guest with every envelope (25 lines)** | **`CROSS JOIN` (Cartesian Product)** -- produces $5 \times 5 = 25$ rows with no `ON` condition (a completely different operation from `FULL OUTER JOIN`!). |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Venn Map & Match Identification

```
   Customers (Left: 1,2,3,4,5)          Orders (Right: Customer_id 10,3,6,5,8)
        +---------------+                 +---------------+
        |  1: Rahim     |                 | Ord 1 (c=10)  |
        |  2: Karim     |   MATCHED (2)   | Ord 3 (c=6)   |
        |  4: Rony      | [3:Belal->Ord2] | Ord 5 (c=8)   |
        | (Left-only: 3)| [5:Helal->Ord4] |(Right-only: 3)|
        +---------------+                 +---------------+
```

**Matching Key Audit (`Customers.ID = Orders.Customer_id`):**
- `c.ID = 1 (Rahim)`: Is `1` in `{10, 3, 6, 5, 8}`? **No** (Left-only).
- `c.ID = 2 (Karim)`: Is `2` in `{10, 3, 6, 5, 8}`? **No** (Left-only).
- `c.ID = 3 (Belal)`: Matches `Orders` row with `Order_id = 2, Amount = 500, Customer_id = 3` (**Match #1**).
- `c.ID = 4 (Rony)`: Is `4` in `{10, 3, 6, 5, 8}`? **No** (Left-only).
- `c.ID = 5 (Helal)`: Matches `Orders` row with `Order_id = 4, Amount = 800, Customer_id = 5` (**Match #2**).
- Remaining unmatched `Orders`: `Order_id = 1 (Customer_id = 10)`, `Order_id = 3 (Customer_id = 6)`, `Order_id = 5 (Customer_id = 8)` (Right-only).

---

### 1. INNER JOIN

**Formal Definition:** Returns **only** the combined rows where the join predicate (`c.ID = o.Customer_id`) evaluates to `TRUE` in **both** `Customers` and `Orders`. All unmatched rows on either side are discarded.

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
INNER JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Row-by-Row Walkthrough:**
- Scan `Customers` row `1 (Rahim)` -> no `Customer_id = 1` in `Orders` -> **discarded**.
- Scan `Customers` row `2 (Karim)` -> no `Customer_id = 2` in `Orders` -> **discarded**.
- Scan `Customers` row `3 (Belal)` -> matches `Orders` row `(2, 500, 3)` -> **emits `(3, Belal, 2, 500)`**.
- Scan `Customers` row `4 (Rony)` -> no `Customer_id = 4` in `Orders` -> **discarded**.
- Scan `Customers` row `5 (Helal)` -> matches `Orders` row `(4, 800, 5)` -> **emits `(5, Helal, 4, 800)`**.
- Unmatched `Orders` (`1`, `3`, `5`) -> **discarded**.

**Exact Result Set (2 rows):**

| `ID` | `First_name` | `Order_id` | `Amount` |
|---|---|---|---|
| 3 | Belal | 2 | 500 |
| 5 | Helal | 4 | 800 |

---

### 2. LEFT JOIN (`LEFT OUTER JOIN`)

**Formal Definition:** Returns **all rows from the left table (`Customers`)**, paired with matching rows from the right table (`Orders`). Whenever a left row finds zero matches on the right, SQL still keeps the left row and populates all right-table columns with `NULL`.

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
LEFT JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Row-by-Row Walkthrough:**
- `c.ID = 1 (Rahim)` -> no match in `Orders` -> kept with right columns `NULL`: **`(1, Rahim, NULL, NULL)`**.
- `c.ID = 2 (Karim)` -> no match in `Orders` -> kept with right columns `NULL`: **`(2, Karim, NULL, NULL)`**.
- `c.ID = 3 (Belal)` -> matches `Order_id = 2` -> **`(3, Belal, 2, 500)`**.
- `c.ID = 4 (Rony)` -> no match in `Orders` -> kept with right columns `NULL`: **`(4, Rony, NULL, NULL)`**.
- `c.ID = 5 (Helal)` -> matches `Order_id = 4` -> **`(5, Helal, 4, 800)`**.
- Unmatched `Orders` (`1`, `3`, `5`) -> **not included** (right-only rows are excluded by `LEFT JOIN`).

**Exact Result Set (5 rows):**

| `ID` | `First_name` | `Order_id` | `Amount` |
|---|---|---|---|
| 1 | Rahim | `NULL` | `NULL` |
| 2 | Karim | `NULL` | `NULL` |
| 3 | Belal | 2 | 500 |
| 4 | Rony | `NULL` | `NULL` |
| 5 | Helal | 4 | 800 |

---

### 3. RIGHT JOIN (`RIGHT OUTER JOIN`)

**Formal Definition:** Returns **all rows from the right table (`Orders`)**, paired with matching rows from the left table (`Customers`). Whenever an order's `Customer_id` does not exist in `Customers`, SQL still keeps the order row and populates all left-table columns with `NULL`.

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
RIGHT JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Row-by-Row Walkthrough:**
- `Order_id = 1 (Amount 200, Customer_id 10)` -> no `ID = 10` in `Customers` -> left columns `NULL`: **`(NULL, NULL, 1, 200)`**.
- `Order_id = 2 (Amount 500, Customer_id 3)` -> matches `Belal` -> **`(3, Belal, 2, 500)`**.
- `Order_id = 3 (Amount 300, Customer_id 6)` -> no `ID = 6` in `Customers` -> left columns `NULL`: **`(NULL, NULL, 3, 300)`**.
- `Order_id = 4 (Amount 800, Customer_id 5)` -> matches `Helal` -> **`(5, Helal, 4, 800)`**.
- `Order_id = 5 (Amount 150, Customer_id 8)` -> no `ID = 8` in `Customers` -> left columns `NULL`: **`(NULL, NULL, 5, 150)`**.
- Unmatched `Customers` (`Rahim`, `Karim`, `Rony`) -> **not included**.

**Exact Result Set (5 rows):**

| `ID` | `First_name` | `Order_id` | `Amount` |
|---|---|---|---|
| `NULL` | `NULL` | 1 | 200 |
| 3 | Belal | 2 | 500 |
| `NULL` | `NULL` | 3 | 300 |
| 5 | Helal | 4 | 800 |
| `NULL` | `NULL` | 5 | 150 |

---

### 4. FULL JOIN (`FULL OUTER JOIN`)

**Formal Definition:** Returns the union of `LEFT JOIN` and `RIGHT JOIN` -- keeping every matched pair once, every unmatched row from `Customers` (with `NULL`s on the right), AND every unmatched row from `Orders` (with `NULL`s on the left).

```sql
SELECT c.ID, c.First_name, o.Order_id, o.Amount
FROM Customers AS c
FULL OUTER JOIN Orders AS o
    ON c.ID = o.Customer_id;
```

**Row-by-Row Walkthrough:**
- First emit all 5 rows from the `LEFT JOIN` pass (`Rahim -> NULL`, `Karim -> NULL`, `Belal -> Order 2`, `Rony -> NULL`, `Helal -> Order 4`).
- Then emit the 3 remaining unmatched rows from `Orders` that were never paired (`Order 1`, `Order 3`, `Order 5`) with `NULL`s in `ID` and `First_name`.
- Total rows = `2 (matched) + 3 (left-only) + 3 (right-only) = 8 rows`.

**Exact Result Set (8 rows):**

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

*(Note: If you also select `o.Customer_id` in the `SELECT` list, rows 6-8 display `10`, `6`, and `8` in `o.Customer_id` while `c.ID` remains `NULL`!)*

### Row-Count Verification Table

| Join Type | Set Formula on This Dataset | Exact Row Count |
|---|---|---|
| **INNER JOIN** | Matched only (`3`, `5`) | **2 rows** |
| **LEFT JOIN** | Matched (`2`) + Left-only (`3`) | **5 rows** |
| **RIGHT JOIN** | Matched (`2`) + Right-only (`3`) | **5 rows** |
| **FULL OUTER JOIN** | Matched (`2`) + Left-only (`3`) + Right-only (`3`) | **8 rows** |

### Why This Works & Why Not Other Approaches

- **Why do real applications need all four joins instead of only `INNER JOIN`?** If a bank manager asks *"Show total order spending for EVERY registered customer, including inactive customers who spent 0"*, an `INNER JOIN` silently drops `Rahim`, `Karim`, and `Rony` from the report! Only a `LEFT JOIN` preserves inactive customers so you can compute accurate totals or spot inactive accounts (`WHERE o.Order_id IS NULL`). Similarly, `FULL OUTER JOIN` is essential for data-reconciliation audits catching *both* inactive customers AND orphan orders with missing customer IDs!
- **Why NOT put right-table filters inside `WHERE` on a `LEFT JOIN`?** Writing `LEFT JOIN Orders o ON c.ID = o.Customer_id WHERE o.Amount > 100` evaluates `NULL > 100` as `UNKNOWN` (falsy), accidentally wiping out `Rahim`, `Karim`, and `Rony` and silently converting your `LEFT JOIN` into an `INNER JOIN`! Filters that must preserve unmatched left rows belong inside the `ON` clause (`ON c.ID = o.Customer_id AND o.Amount > 100`).

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **First identify the exact matching keys (`ID = 3` and `ID = 5`)** before writing any result table so zero rows get misplaced.
2. For each of the 4 joins (`INNER`, `LEFT`, `RIGHT`, `FULL`), present: **(a) 2-line formal definition**, **(b) exact SQL query with `ON c.ID = o.Customer_id`**, and **(c) exact tabular Result Set showing explicit `NULL`s**.
3. Perform the **Inclusion-Exclusion Sanity Check** at the bottom: $\text{FULL} = \text{LEFT} + \text{RIGHT} - \text{INNER} = 5 + 5 - 2 = 8$.

### High-Yield Exam Traps
- **MySQL `FULL OUTER JOIN` Gotcha:** PostgreSQL, Oracle, and SQL Server natively support `FULL OUTER JOIN`, whereas **MySQL does NOT** -- in MySQL you emulate it with `SELECT ... LEFT JOIN ... UNION SELECT ... RIGHT JOIN ...`!
- **`FULL OUTER JOIN` vs. `CROSS JOIN`:** Never confuse `FULL OUTER JOIN` (`8` rows here) with `CROSS JOIN` (Cartesian product: $5 \times 5 = 25$ rows pairing every customer with every order regardless of ID).
- **Finding Unmatched Rows (Left Anti-Join):** To list customers who have **never ordered**, run `LEFT JOIN Orders o ON c.ID = o.Customer_id WHERE o.Order_id IS NULL` -> returns `Rahim`, `Karim`, and `Rony`!
- **Duplicate Matches Warning:** In this dataset every matched customer had only 1 order (`1-to-1`), so `LEFT JOIN` had exactly 5 rows. If Belal had **3 orders**, `LEFT JOIN` would return **7 rows** (Belal appearing 3 times)! Never assume `LEFT JOIN` always equals `COUNT(left_table)` when duplicates exist on the right.
