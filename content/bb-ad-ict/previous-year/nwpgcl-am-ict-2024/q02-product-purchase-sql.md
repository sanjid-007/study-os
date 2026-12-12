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
sourcePage: Compact IT p.291-292
hasErrata: true
errataNote: "Major SQL & schema errata on pp.291-292: The printed schema defines Purchase(buyer, seller, stock) with NO product FK and NO price column, yet the book's SQL joins Product.pname = Purchase.seller (equating a product name to a person's name) and aggregates SUM(Purchase.price) on a non-existent column. Below we note the omitted schema attributes and provide valid SQL."
inMistakeVault: true
memoryHook: "Never join mismatched domains (Product.pname != Purchase.seller); link Purchase to Product via a product FK (pname), deduplicate with EXISTS or DISTINCT, and GROUP BY every non-aggregated SELECT column."
version: 2
tags:
  - sql
  - dbms
  - er-diagram
  - nwpgcl
  - buet
  - written
---

## Printed vs. Corrected Relational Schema

The book on p. 291 prints:
- `Product(pname, price, category, maker)` -- `maker` references `Company(cname)`
- `Purchase(buyer, seller, stock)` -- `buyer` and `seller` reference `Person(per_name)`
- `Company(cname, country)`
- `Person(per_name, address, phone)`

> **Schema & SQL Errata Note (pp. 291-292):** As printed, `Purchase(buyer, seller, stock)` has **no product reference** (`pname`) and **no `price` column**. The book's solution on pp. 291-292 attempts `WHERE Product.pname = Purchase.seller` (joining a product name to a person's name!) and `SUM(Purchase.price)` (a column that does not exist in `Purchase`). To make both queries relationally valid, `Purchase` must include `pname` (FK -> `Product.pname`) -- and either `sales_price` or quantity `stock` multiplied by `Product.price`.

### Corrected Working Schema
- `Company(cname, country)` -- PK: `cname`
- `Product(pname, price, category, maker)` -- PK: `pname`; FK: `maker -> Company.cname`
- `Person(per_name, address, phone)` -- PK: `per_name`
- `Purchase(buyer, seller, pname, stock, sales_price)` -- FK: `buyer -> Person.per_name`, `seller -> Person.per_name`, `pname -> Product.pname`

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

## Part (a): Select Person Names Who Bought American-Category Products

### Option 1: Correlated `EXISTS` (No Duplicate Rows by Construction)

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

### Option 2: Explicit `INNER JOIN` with `DISTINCT`

```sql
SELECT DISTINCT p.per_name
FROM Person AS p
JOIN Purchase AS pu ON p.per_name = pu.buyer
JOIN Product AS pr ON pu.pname = pr.pname
WHERE pr.category = 'American';
```

## Part (b): Sum of All Product Prices & Total Sales by Country of Origin

### Variant 1: If `Purchase` Stores `sales_price` (Per Transaction)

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

### Variant 2: Using Only `Product.price` and `Purchase.stock` (Quantity Sold)

```sql
SELECT
    c.country,
    SUM(pr.price) AS total_product_price,
    SUM(pr.price * pu.stock) AS total_sales_price
FROM Product AS pr
JOIN Company AS c ON pr.maker = c.cname
JOIN Purchase AS pu ON pr.pname = pu.pname
GROUP BY c.country
ORDER BY c.country ASC;
```

## Exam Checklist

1. **Foreign-Key Domain Check:** Always verify join columns share the same domain (`Purchase.pname = Product.pname`, never `Purchase.seller = Product.pname`).
2. **Avoid Double-Counting Catalog Price:** If a product has multiple `Purchase` rows, joining `Product` to `Purchase` repeats `pr.price`; in production SQL, aggregate catalog prices in a separate subquery before joining sales totals.
3. **`GROUP BY` Rule:** Every non-aggregated column in `SELECT` (`c.country`) must appear in `GROUP BY`.
