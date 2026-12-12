---
id: nwpgcl-2024-q2
title: Product & Purchase ER Schema + Correlated SQL Queries
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: dbms
subjectLabel: DBMS & SQL
topic: Relational Schema, EXISTS & GROUP BY Aggregation
itemType: written
category: previous-year
examSlug: nwpgcl-am-ict-2024
examInstitute: NWPGCL
examPost: Assistant Manager (ICT)
examYear: 2024
examDate: "2024-01-12"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: true
memoryHook: "Always join matching foreign-key domains (Purchase.pname = Product.pname), use EXISTS or DISTINCT to avoid duplicate buyer names, and GROUP BY every non-aggregated SELECT column."
version: 3
tags:
  - sql
  - dbms
  - er-diagram
  - nwpgcl
  - buet
  - written
---

## Problem Statement

Consider a retail database with four entities:
- `Company(cname, country)` -- PK: `cname`
- `Product(pname, price, category, maker)` -- PK: `pname`; FK: `maker -> Company.cname`
- `Person(per_name, address, phone)` -- PK: `per_name`
- `Purchase(buyer, seller, pname, stock, sales_price)` -- FK: `buyer -> Person.per_name`, `seller -> Person.per_name`, `pname -> Product.pname`

1. Draw the **Entity-Relationship (ER) Diagram** linking the four tables.
2. **(a)** Write an SQL query to select the names of persons who bought an `'American'`-category product.
3. **(b)** Write an SQL query to find the sum of product prices and total sales grouped by each manufacturer's `country`.

## Plain-English Intuition

Trace the foreign keys like a chain of bridges:
- `Company` makes many `Product`s (`Company.cname -> Product.maker`).
- `Person` participates in `Purchase` transactions as either a `buyer` or a `seller` (`Person.per_name -> Purchase.buyer / seller`).
- Each `Purchase` refers to a `Product` (`Product.pname -> Purchase.pname`).

To answer a multi-table question, simply walk across those exact bridges without ever connecting unrelated columns (like matching a product's name to a person's name).

## Entity-Relationship Diagram (ASCII)

```
+--------------------+          1    N          +--------------------+
|      Company       |------------------------->|      Product       |
|--------------------|          makes           |--------------------|
| PK cname           |                          | PK pname           |
|    country         |                          |    price           |
+--------------------+                          |    category        |
                                                | FK maker           |
                                                +--------------------+
                                                          | 1
                                                          |
                                                          | N (pname)
                                                          v
+--------------------+          1    N          +--------------------+
|       Person       |------------------------->|      Purchase      |
|--------------------|      buyer / seller      |--------------------|
| PK per_name        |                          | FK buyer           |
|    address         |                          | FK seller          |
|    phone           |                          | FK pname           |
+--------------------+                          |    stock           |
                                                |    sales_price     |
                                                +--------------------+
```

## Step-by-Step Verified SQL Solutions

### Part (a): Persons Who Bought American-Category Products

**Approach 1 -- Correlated `EXISTS` (cleanest, zero duplicates by construction):**

```sql
SELECT p.per_name
FROM Person AS p
WHERE EXISTS (
    SELECT 1
    FROM Purchase AS pu
    JOIN Product AS pr ON pu.pname = pr.pname
    WHERE pu.buyer = p.per_name
      AND pr.category = 'American'
);
```

**Approach 2 -- Explicit `INNER JOIN` with `DISTINCT`:**

```sql
SELECT DISTINCT p.per_name
FROM Person AS p
JOIN Purchase AS pu ON p.per_name = pu.buyer
JOIN Product AS pr ON pu.pname = pr.pname
WHERE pr.category = 'American';
```

### Part (b): Total Product Price & Total Sales Grouped by Company Country

If `Purchase` records a transaction `sales_price`:

```sql
SELECT
    c.country,
    SUM(pr.price) AS total_product_price,
    SUM(pu.sales_price) AS total_sales_price
FROM Product AS pr
JOIN Company AS c ON pr.maker = c.cname
LEFT JOIN Purchase AS pu ON pr.pname = pu.pname
GROUP BY c.country
ORDER BY c.country ASC;
```

*(If `Purchase` stores only unit quantity `stock` instead of `sales_price`, replace `SUM(pu.sales_price)` with `SUM(pr.price * pu.stock)`.)*

## Exam Tips & Common Traps

1. **Foreign-Key Domain Check:** Before writing `ON A.col = B.col`, confirm both columns store the same kind of thing (e.g., `Purchase.pname = Product.pname`, never `Purchase.seller = Product.pname`).
2. **Duplicate Buyer Trap in Part (a):** If one customer bought 4 American-category items, a plain `JOIN` returns their name 4 times unless you add `DISTINCT` or use `EXISTS`.
3. **`GROUP BY` Completeness:** Every non-aggregated column in `SELECT` (`c.country`) must appear in `GROUP BY`.
