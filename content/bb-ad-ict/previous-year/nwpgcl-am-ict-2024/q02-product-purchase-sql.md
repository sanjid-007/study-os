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
sourcePage: Compact IT p.291
hasErrata: false
inMistakeVault: false
memoryHook: "To filter across 3+ tables cleanly without duplicate rows, link them via EXISTS or explicit JOIN + DISTINCT, and always GROUP BY every non-aggregated SELECT column."
version: 1
tags:
  - sql
  - dbms
  - er-diagram
  - nwpgcl
  - buet
  - written
---

## Relational Schema

Consider the following four relations modeling products, manufacturers, buyers, and purchase transactions:

- `Product(pname, price, category, manufacturer)` -- PK: `pname`; FK: `manufacturer -> Company.cname`
- `Company(cname, stockPrice, country)` -- PK: `cname`
- `Person(name, phoneNumber, city)` -- PK: `name`
- `Purchase(buyer, seller, store, product, salesPrice)` -- FK: `buyer -> Person.name`, `seller -> Person.name`, `product -> Product.pname`

## Entity-Relationship Diagram (ASCII)

```
+--------------------+          1    N          +--------------------+
|      Company       |------------------------->|      Product       |
|--------------------|      manufactures        |--------------------|
| PK cname           |                          | PK pname           |
|    stockPrice      |                          |    price           |
|    country         |                          |    category        |
+--------------------+                          | FK manufacturer    |
                                                +--------------------+
                                                          | 1
                                                          |
                                                          | N (product)
                                                          v
+--------------------+          1    N          +--------------------+
|       Person       |------------------------->|      Purchase      |
|--------------------|      buyer / seller      |--------------------|
| PK name            |                          | FK buyer           |
|    phoneNumber     |                          | FK seller          |
|    city            |                          |    store           |
+--------------------+                          | FK product         |
                                                |    salesPrice      |
                                                +--------------------+
```

## Part (a): Persons Who Bought American-Category Products

Find the names of all persons who purchased at least one product whose `category = 'American'`.

### Option 1: Correlated `EXISTS` (No Duplicate Rows by Construction)

```sql
SELECT p.name
FROM Person AS p
WHERE EXISTS (
    SELECT 1
    FROM Purchase AS pu
    JOIN Product AS pr ON pu.product = pr.pname
    WHERE pu.buyer = p.name
      AND pr.category = 'American'
);
```

### Option 2: Explicit `INNER JOIN` with `DISTINCT`

```sql
SELECT DISTINCT p.name
FROM Person AS p
JOIN Purchase AS pu ON p.name = pu.buyer
JOIN Product AS pr ON pu.product = pr.pname
WHERE pr.category = 'American';
```

## Part (b): Total List Price & Sales Price Grouped by Company Country

Compute the total product `price` and total `salesPrice` of purchased products grouped by each manufacturing company's `country`:

```sql
SELECT
    c.country,
    SUM(pr.price) AS total_product_price,
    SUM(pu.salesPrice) AS total_sales_price
FROM Purchase AS pu
JOIN Product AS pr ON pu.product = pr.pname
JOIN Company AS c ON pr.manufacturer = c.cname
GROUP BY c.country
ORDER BY c.country ASC;
```

## Exam Checklist

1. **Duplicate Trap in Part (a):** A person who bought three American-category items will appear three times in a raw `JOIN` unless you use `DISTINCT` or an `EXISTS` semi-join.
2. **`GROUP BY` Rule in Part (b):** Every non-aggregated column in `SELECT` (`c.country`) must appear in `GROUP BY` to satisfy standard SQL (`ONLY_FULL_GROUP_BY`).
