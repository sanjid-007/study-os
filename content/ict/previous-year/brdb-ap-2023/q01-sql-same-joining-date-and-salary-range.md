---
id: brdb-ap-2023-q1
title: SQL Queries on Employee Table — Duplicate Joining Dates & Salary Range
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Subqueries, GROUP BY, HAVING & Range Filtering
category: previous-year
itemType: written
difficulty: easy
examSlug: brdb-ap-2023
examInstitute: BRDB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-03-18"
examAuthority: BUET
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  (a) Find employees sharing the same joining date using a GROUP BY + HAVING COUNT(*) > 1 subquery (or self-join): SELECT EmpID, EmpName, Joining_Date FROM Employee WHERE Joining_Date IN (SELECT Joining_Date FROM Employee GROUP BY Joining_Date HAVING COUNT(*) > 1);
  (b) Strictly greater than 8,000 and strictly less than 25,000 uses WHERE Salary > 8000 AND Salary < 25000 (do NOT use BETWEEN 8000 AND 25000 because BETWEEN is INCLUSIVE!).
memoryHook: "Same date -> GROUP BY date HAVING COUNT(*) > 1; 'greater than 8000 and less than 25000' -> strict > and <, NEVER BETWEEN!"
tags:
  - sql
  - group-by
  - having
  - subquery
  - dbms
---

## Problem Statement

Given an `Employee(EmpID, EmpName, Joining_Date, Salary)` table, write SQL queries for the following:

**(a)** Find all employees who joined on the same date (i.e., share a `Joining_Date` with at least one other employee).  
**(b)** Find all employees whose salary is **greater than 8,000 and less than 25,000**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an HR officer holding a sheet of all office employees with their names, start dates, and monthly salaries:

- **Task (a) — Finding "Orientation Twins":** The officer wants to list everyone who started work on the exact same day as at least one coworker. How do you find them cleanly? First, group the roster by start date and circle every date that has **more than 1 person** (`2022-01-10` has 2 people; `2023-03-01` has 3 people). Second, pull out every employee whose start date is one of those circled dates!
- **Task (b) — Finding the Middle Salary Bracket:** Next, the officer needs employees earning **strictly more than 8,000** and **strictly less than 25,000**. Watch the boundary doors carefully: someone earning *exactly* `8,000` or *exactly* `25,000` stays **OUTSIDE** — only numbers strictly between them (like `8,001` up to `24,999`) walk in!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Grouping roster by start date & circling dates with >1 person | **`GROUP BY Joining_Date HAVING COUNT(*) > 1`** |
| Pulling employees whose start date is in the circled list | **`WHERE Joining_Date IN ( ... )`** |
| Strictly above 8,000 and strictly below 25,000 (excluding endpoints) | **`WHERE Salary > 8000 AND Salary < 25000`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Query (a): Employees Who Joined on the Same Date
```sql
SELECT EmpID, EmpName, Joining_Date
FROM Employee
WHERE Joining_Date IN (
    SELECT Joining_Date
    FROM Employee
    GROUP BY Joining_Date
    HAVING COUNT(*) > 1
)
ORDER BY Joining_Date, EmpID;
```
*(Alternative Self-Join Version:)*
```sql
SELECT DISTINCT e1.EmpID, e1.EmpName, e1.Joining_Date
FROM Employee e1
JOIN Employee e2
  ON e1.Joining_Date = e2.Joining_Date
 AND e1.EmpID <> e2.EmpID;
```

### Query (b): Employees with Salary > 8,000 and < 25,000
```sql
SELECT EmpID, EmpName, Salary
FROM Employee
WHERE Salary > 8000 AND Salary < 25000;
```

### Walkthrough on Sample Data
Suppose `Employee` has:
- `(1, Rahim, 2022-05-01, 15000)`
- `(2, Karim, 2022-05-01, 8000)`
- `(3, Nadia, 2023-01-10, 24000)`
- `(4, Tariq, 2023-06-15, 25000)`

- **Query (a) Result:** Inner query returns `2022-05-01` (`COUNT = 2 > 1`). Outer query returns **Rahim** and **Karim**.
- **Query (b) Result:** Returns **Rahim (`15000`)** and **Nadia (`24000`)** — excluding Karim (`8000`, not > 8000) and Tariq (`25000`, not < 25000)!

### Why This Works & Why Not
- **Why `BETWEEN 8000 AND 25000` is WRONG for Part (b):** SQL's `BETWEEN` is **inclusive** (`>= 8000 AND <= 25000`), which wrongly includes salaries of exactly `8000` and `25000`!
- **Why `HAVING COUNT(*) > 1` (not `WHERE COUNT(*) > 1`):** Aggregate functions like `COUNT(*)` filter *groups* after `GROUP BY`, so SQL requires `HAVING` (putting `COUNT(*)` in `WHERE` is a syntax error).

## 4. Written Exam Blueprint & Common Traps

1. **Part (a):** Write the clean `IN (SELECT Joining_Date FROM Employee GROUP BY Joining_Date HAVING COUNT(*) > 1)` query (check matching parentheses `()` and consistent table name `Employee`!).
2. **Part (b):** Use strict inequalities `Salary > 8000 AND Salary < 25000`.
3. **Classic Trap:** Writing `WHERE COUNT(*) > 1` instead of `HAVING COUNT(*) > 1`, or using `BETWEEN` when the prompt says strictly "greater than" and "less than"!
