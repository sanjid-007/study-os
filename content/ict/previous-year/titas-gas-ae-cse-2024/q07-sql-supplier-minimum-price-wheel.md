---
id: titas-2024-q7
title: SQL Query -- Find Supplier Name Supplying 'wheel' at Minimum Price (Catalog, Supplier, Product)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Joins & Subquery Aggregation
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "1. Join Supplier S, Catalog C (on S.sid = C.sid), and Product P (on C.pid = P.pid), filter WHERE P.pname = 'wheel', AND match C.price to a scalar subquery computing SELECT MIN(C2.price) FROM Catalog C2 JOIN Product P2 ON C2.pid = P2.pid WHERE P2.pname = 'wheel'.\n2. Critical trap: You MUST filter P2.pname = 'wheel' INSIDE the MIN() subquery too -- otherwise MIN(C2.price) finds the cheapest ANY product in the entire store (like a 10 BDT bolt!) and returns 0 rows!\n3. Using WHERE C.price = (SELECT MIN(...)) handles ties properly (if two suppliers both offer the same lowest wheel price, BOTH are returned) and is 100% standard ANSI SQL, unlike ORDER BY ... LIMIT 1."
memoryHook: "Finding the cheapest wheel shop in a 3-folder market directory: first find the lowest 'wheel' price tag across ALL wheel listings (ignoring cheap bolts!), then look up EVERY supplier whose 'wheel' tag matches that exact winning minimum price!"
version: 1
tags:
  - sql
  - join
  - subquery
  - min-aggregation
  - dbms
  - titas-gas
  - buet
  - written
---

## Problem Statement

Given the following relational database schema:

- **`Catalog`** (`sid`, `pid`, `price`)
- **`Supplier`** (`sid`, `sname`, `address`)
- **`Product`** (`pid`, `pname`, `...`)

Write an **SQL query** to find the **`sname`** of the supplier(s) who supply the product **`pname = 'wheel'`** at the **minimum price**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Shopping for the Cheapest Car Wheel Across Three Binders.**
Imagine an auto-parts market keeps its records in three neat paper binders:
1. **Product Binder (`Product`):** Maps product names to IDs (e.g., `'wheel'` $\to$ `P10`, `'bolt'` $\to$ `P20`).
2. **Price List Binder (`Catalog`):** Lists which supplier (`sid`) sells which product (`pid`) and at what `price`.
3. **Supplier Directory (`Supplier`):** Maps each `sid` to the shop's name (`sname`) and street `address`.

**Scene 2: Two Clean Passes So You Never Fall for the "Cheap Bolt" Trap.**
Suppose you want the name of the shop selling **`'wheel'`** for the **lowest price**:
- **Pass 1 (Find the Winning Lowest Wheel Price):** Open the Price List Binder and cross-reference the Product Binder, looking **ONLY at `'wheel'` rows**! (Ignore `'bolt'` at `10 Taka`, because you don't want a bolt!) Suppose three shops sell `'wheel'` for `500`, `450`, and `450` Taka -> the winning lowest wheel price is **`450` Taka**!
- **Pass 2 (Find Every Shop Matching That Winning Price for `'wheel'`):** Now look for every row selling **`'wheel'`** at **`450` Taka**, grab their `sid`, and look up their **`sname`** in the Supplier Directory! Notice that if **two** shops tied at `450` Taka, this two-pass method fairly returns **both** shops instead of arbitrarily dropping one!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact SQL / DBMS Term & What It Does |
|---|---|
| Connecting Supplier Directory -> Price List -> Product Binder | **3-Way `INNER JOIN`:** Links `Supplier S` $\to$ `Catalog C` (`S.sid = C.sid`) $\to$ `Product P` (`C.pid = P.pid`) |
| Pass 1: Finding the lowest price **strictly among `'wheel'` rows** | **Scalar Subquery With `MIN()` + Filter:** `(SELECT MIN(C2.price) FROM Catalog C2 JOIN Product P2 ON C2.pid = P2.pid WHERE P2.pname = 'wheel')` |
| Pass 2: Matching suppliers whose `'wheel'` price equals that minimum | **Outer `WHERE` Filter:** `WHERE P.pname = 'wheel' AND C.price = (...)` |
| Returning ALL shops that tie for the minimum price | **Tie-Safe Subquery Comparison (`=` or `<= ALL`):** Strictly superior to `ORDER BY price ASC LIMIT 1` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Standard ANSI SQL Solution (Recommended Exam Answer)

```sql
SELECT DISTINCT S.sname
FROM Supplier S
JOIN Catalog C ON S.sid = C.sid
JOIN Product P ON C.pid = P.pid
WHERE P.pname = 'wheel'
  AND C.price = (
      SELECT MIN(C2.price)
      FROM Catalog C2
      JOIN Product P2 ON C2.pid = P2.pid
      WHERE P2.pname = 'wheel'
  );
```

*(Alternative equally valid ANSI SQL using `<= ALL`:)*
```sql
SELECT DISTINCT S.sname
FROM Supplier S
JOIN Catalog C ON S.sid = C.sid
JOIN Product P ON C.pid = P.pid
WHERE P.pname = 'wheel'
  AND C.price <= ALL (
      SELECT C2.price
      FROM Catalog C2
      JOIN Product P2 ON C2.pid = P2.pid
      WHERE P2.pname = 'wheel'
  );
```

---

### Concrete Sample Tables & Step-by-Step Dry-Run Trace

**`Product` Table:**
| `pid` | `pname` |
|---|---|
| `P1` | `'wheel'` |
| `P2` | `'bolt'` |

**`Supplier` Table:**
| `sid` | `sname` | `address` |
|---|---|---|
| `S1` | `'Apex Auto'` | `'Dhaka'` |
| `S2` | `'Bengal Parts'` | `'Chattogram'` |
| `S3` | `'City Motors'` | `'Sylhet'` |

**`Catalog` Table:**
| `sid` | `pid` | `price` |
|---|---|---|
| `S1` | `P1` (`wheel`) | `500` |
| `S2` | `P1` (`wheel`) | **`450`** |
| `S3` | `P1` (`wheel`) | **`450`** |
| `S1` | `P2` (`bolt`) | `15` |

**Step-by-Step Execution Trace:**
1. **Inner Subquery runs first:** Joins `Catalog C2` and `Product P2`, filters `P2.pname = 'wheel'` (yielding prices `{500, 450, 450}`, safely ignoring `bolt` at `15`!). Computes `MIN(C2.price) = 450`.
2. **Outer Query joins all 3 tables** and keeps rows where `P.pname = 'wheel'` AND `C.price = 450`:
   - `(S2, 'Bengal Parts', P1, 'wheel', 450)` -> **MATCH!**
   - `(S3, 'City Motors', P1, 'wheel', 450)` -> **MATCH!**
3. **Final Output (`S.sname`):**
   - `'Bengal Parts'`
   - `'City Motors'`

*(Notice how if we had forgotten `WHERE P2.pname = 'wheel'` inside the subquery, `MIN(C2.price)` would have returned **`15`** from `'bolt'`, and the outer query looking for a `'wheel'` priced at `15` would return **0 rows**!)*

### Why This Works & Why Not

- **Why `WHERE C.price = (SELECT MIN(...))` beats `ORDER BY C.price ASC LIMIT 1`:**
  1. **Handles Ties Correctly:** As seen in our trace above, both `'Bengal Parts'` and `'City Motors'` sell `'wheel'` at the exact minimum price `450`. `LIMIT 1` arbitrarily hides one winning supplier!
  2. **100% Portable ANSI SQL:** `LIMIT` is non-standard (Oracle uses `FETCH FIRST 1 ROW ONLY`, SQL Server uses `TOP 1`), whereas standard `MIN()` subqueries work identically on **MySQL, PostgreSQL, Oracle, SQL Server, and SQLite**!
- **Why `WHERE P.pname = 'wheel'` is ALSO required in the OUTER query (not just inside the subquery!):** Suppose `'Apex Auto'` sells `'mirror'` for `450` (same price as the cheapest `'wheel'`!). If you omit `WHERE P.pname = 'wheel'` in the outer query, `'Apex Auto'` would falsely sneak into your answer just because its mirror happens to cost `450`! Filtering `pname = 'wheel'` in **BOTH** outer and inner queries eliminates every false match!
- **Why `WHERE C.price = MIN(C.price)` directly without a subquery causes an SQL Syntax Error:** Aggregate functions like `MIN()` cannot appear directly inside a `WHERE` clause (because `WHERE` filters individual rows *before* aggregation happens!). Using a **scalar subquery** computes `MIN()` cleanly first.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Use clean explicit `JOIN ... ON`** across all 3 tables (`Supplier`, `Catalog`, `Product`) with readable table aliases (`S`, `C`, `P` and `C2`, `P2`).
2. **Filter `pname = 'wheel'` in BOTH the outer `WHERE` and the inner `MIN()` subquery** — BUET DBMS graders specifically check for BOTH filters!
3. **Avoid non-standard `LIMIT 1`** so ties are handled cleanly and ANSI SQL standards are honored!

### High-Yield Exam Traps
1. **Forgetting `WHERE P2.pname = 'wheel'` Inside the Subquery:** Computes global minimum price across *all* products (like a `15`-taka bolt), returning an **empty result set**!
2. **Forgetting `WHERE P.pname = 'wheel'` in the Outer Query:** Accidentally returns suppliers of *other* products whose price happens to equal the minimum wheel price!
3. **Writing `WHERE C.price = MIN(C.price)` Without a Subquery:** Invalid SQL — aggregate functions are illegal directly in `WHERE`!
