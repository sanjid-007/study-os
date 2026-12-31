---
id: sj-officer-it-2023-q1
title: SQL Query Analysis -- JOIN, Scalar Subquery, GROUP BY, HAVING & ORDER BY
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: Database Management Systems
topic: SQL Execution Order, Joins, Subqueries & Aggregations
category: previous-year
itemType: written
difficulty: medium
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. This SQL query joins employees with their departments, keeps ONLY employees earning strictly above the company-wide average salary, groups those high earners by department, keeps ONLY departments with 3 or more such high earners (HAVING COUNT(*) > 2), and lists them from highest average salary to lowest.\n2. Logical SQL execution order: FROM/JOIN -> WHERE (runs subquery first) -> GROUP BY -> HAVING -> SELECT -> ORDER BY.\n3. Subtle syntax catch: the printed FROM clause omits the table alias 'e' (should be 'FROM employees e') while ON uses 'e.department_id' -- noting this wins bonus examiner marks!"
memoryHook: "Pair staff with rooms (JOIN) -> filter out below-average earners (WHERE) -> bundle by department (GROUP BY) -> drop tiny clubs of 1 or 2 (HAVING > 2) -> rank richest first (ORDER BY DESC)."
tags:
  - sql
  - join
  - subquery
  - group-by
  - having
  - dbms
  - sonali-janata-bank
  - written
---

## Problem Statement

Analyze the following SQL code step by step:

```sql
SELECT department_name, AVG(salary) AS average_salary
FROM employees
JOIN department d ON e.department_id = d.department_id
WHERE salary > (SELECT AVG(salary) FROM employees)
GROUP BY department_name
HAVING COUNT(*) > 2
ORDER BY average_salary DESC;
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an HR Director at a big bank wants to find out:
> *"Which departments have a strong cluster of top-paid employees — specifically **at least 3 people** earning above our bank's overall average salary — and how do those departments rank from highest average pay to lowest?"*

Suppose the bank has two separate paper registers:
- **Staff Register:** lists each person's name, salary, and a short department code (like `10`, `20`, `30`).
- **Department Register:** translates each department code into a readable name (`10 = IT`, `20 = Finance`, `30 = HR`).

Watch the exact 6-step order an HR clerk follows on her desk:

1. **Step 1 — Match Each Person to Their Department Name:**
   The clerk matches every worker's department code in the Staff Register with the matching code in the Department Register so every row now shows both the worker's salary and their readable department name (`IT`, `Finance`, `HR`).
2. **Step 2 — Find the Bank-Wide Average Salary & Toss Out Everyone Below It:**
   First, the clerk adds up **everybody's** salary across the whole bank and finds the company-wide average — say **50,000 taka**. Next, she goes row by row and **crosses out** everyone earning 50,000 or less! Only employees earning **strictly more than 50,000** remain on the table.
3. **Step 3 — Sort the Surviving High Earners Into Department Piles:**
   She puts all surviving high-earning IT staff into one pile, Finance high earners into a second pile, and HR high earners into a third pile.
4. **Step 4 — Throw Away Any Pile That Has Only 1 or 2 People:**
   If HR only has 1 or 2 high earners, she removes the entire HR pile! Only departments with **strictly more than 2** (meaning **3 or more**) high-earning staff survive.
5. **Step 5 — Calculate Each Surviving Department's Average Pay:**
   For each surviving department pile, she writes down the department name and the average salary of **those surviving high earners** inside that pile.
6. **Step 6 — Sort From Highest Average to Lowest Average:**
   Finally, she arranges the finished report with the highest-paying department at the very top!

Notice one tiny clerical slip in the boss's written memo: the boss wrote *"Look up `e`'s department code"* without first writing *"call the Staff Register `e`"*! A careful clerk spots that missing label right away while still explaining the exact logic of the report.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Matching Staff Register to Department Register by code** | **`INNER JOIN ... ON e.department_id = d.department_id`** -- Links matching rows across two tables via foreign/primary key. |
| **Calculating bank-wide average first (`50,000`)** | **Scalar Subquery `(SELECT AVG(salary) FROM employees)`** -- Returns a single numeric value used as a threshold in `WHERE`. |
| **Crossing out workers earning `<= 50,000`** | **`WHERE salary > (...)`** -- Filters individual rows *before* grouping occurs. |
| **Putting surviving staff into department piles** | **`GROUP BY department_name`** -- Collapses rows with identical department names into one group per department. |
| **Dropping piles with 1 or 2 people** | **`HAVING COUNT(*) > 2`** -- Filters *grouped* buckets after aggregation (keeps groups with $\ge 3$ qualifying rows). |
| **Labeling the computed average column** | **`SELECT department_name, AVG(salary) AS average_salary`** -- Projects output columns and assigns a column alias. |
| **Sorting highest average on top** | **`ORDER BY average_salary DESC`** -- Sorts final result rows in descending order. |
| **Forgetting to write "call Staff Register `e`"** | **Missing Table Alias (`FROM employees e`)** -- Strict SQL engines require declaring alias `e` before referencing `e.department_id`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Logical SQL Execution Order (Not Top-to-Bottom!)

Even though `SELECT` is written first, a SQL engine evaluates clauses in this strict logical sequence:

```text
  1. FROM / JOIN  -->  2. WHERE (with Subquery)  -->  3. GROUP BY  -->  4. HAVING  -->  5. SELECT  -->  6. ORDER BY
```

### Clause-by-Clause Breakdown

1. **`FROM employees [e] JOIN department d ON e.department_id = d.department_id`**
   - Performs an **INNER JOIN** combining each employee row with its matching department row where `department_id` matches. Employees without a matching department (or departments with zero employees) are excluded.
   - **Important Syntax Catch:** In the given query, `FROM employees` omits the alias `e`, even though `ON e.department_id = d.department_id` uses `e`. In standard SQL (PostgreSQL, MySQL, Oracle, SQL Server), `FROM employees e` is required — otherwise the DBMS throws an "unknown table / invalid identifier `e`" error!

2. **`WHERE salary > (SELECT AVG(salary) FROM employees)`**
   - The inner **uncorrelated scalar subquery** runs once across the entire `employees` table to compute the overall company-wide average salary.
   - The outer `WHERE` filter then retains **only individual employees** whose salary is strictly greater (`>`) than that overall average.

3. **`GROUP BY department_name`**
   - Groups the surviving above-average employees by their `department_name` so aggregate functions (`AVG`, `COUNT`) operate once per department.

4. **`HAVING COUNT(*) > 2`**
   - Filters the formed department groups **after** grouping.
   - Keeps **only** departments containing **3 or more** above-average-salary employees (`COUNT(*) >= 3`). Departments with 0, 1, or 2 qualifying employees are discarded.

5. **`SELECT department_name, AVG(salary) AS average_salary`**
   - Outputs each qualifying department's name and the average salary **of its surviving above-average employees** (aliased as `average_salary`).

6. **`ORDER BY average_salary DESC`**
   - Sorts the final output rows in **descending order** (highest `average_salary` at the top).

### Concrete Dry Run on Sample Data

Suppose our `employees` table (after joining with `department`) has **10 employees** whose salaries sum to `660` (in thousands of taka), so the **company-wide average** returned by `(SELECT AVG(salary) FROM employees)` is **`660 / 10 = 66.0`**:

| Department | Employee Salaries | Surviving `WHERE salary > 66` | Surviving Count | Passes `HAVING COUNT(*) > 2`? | Final `average_salary` |
|---|---|---|---|---|---|
| **IT** | `40, 70, 80, 90` | `70, 80, 90` | **3** | **YES** (`3 > 2`) | `(70+80+90)/3 = 80.00` |
| **Finance** | `20, 75, 90, 105` | `75, 90, 105` | **3** | **YES** (`3 > 2`) | `(75+90+105)/3 = 90.00` |
| **HR** | `20, 70` | `70` | **1** | **NO** (`1 > 2` is false) | Dropped! |

After `ORDER BY average_salary DESC`, the query returns:

```text
department_name | average_salary
----------------+---------------
Finance         | 90.00
IT              | 80.00
```

### Why This Works & Why Not

- **Why use `HAVING COUNT(*) > 2` instead of `WHERE COUNT(*) > 2`?** `WHERE` runs *before* `GROUP BY`, so individual rows do not have group counts yet — putting `COUNT(*)` inside `WHERE` causes a SQL syntax error! Only `HAVING` can filter on aggregate results.
- **Why does `AVG(salary)` in `SELECT` NOT equal each department's overall average?** Because `WHERE` already removed every employee earning at or below the company average *before* `GROUP BY` ran! Therefore `AVG(salary)` is specifically the average of the **high-earning subset** inside each qualifying department.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **1-Sentence Plain-English Summary (1.5 marks):** State clearly what business question the whole query answers.
2. **Logical Execution Order Line (1 mark):** `FROM/JOIN -> WHERE (Subquery) -> GROUP BY -> HAVING -> SELECT -> ORDER BY`.
3. **Clause-by-Clause Explanation (5.5 marks):** Explain all 6 clauses cleanly (`SELECT`, `FROM/JOIN`, `WHERE` + scalar subquery, `GROUP BY`, `HAVING COUNT(*) > 2`, `ORDER BY DESC`).
4. **Syntax Note + Mini Output Note (2 marks):** Point out the missing table alias `e` (`FROM employees e`) and clarify that `COUNT(*) > 2` means **at least 3** qualifying employees.

### Common Exam Traps
- **Trap 1:** Saying `HAVING COUNT(*) > 2` keeps departments with "2 or more" employees. **WRONG!** `>` is strict — it excludes 1 and 2, keeping only **3 or more**!
- **Trap 2:** Saying `AVG(salary)` in the output is the *entire department's* average salary. No — because `WHERE` ran first, it is the average salary of **only the employees in that department who earn above the company average**.
- **Trap 3:** Missing the undeclared alias `e` in `FROM employees` vs `ON e.department_id = d.department_id`. Pointing this out gracefully shows true database mastery!
