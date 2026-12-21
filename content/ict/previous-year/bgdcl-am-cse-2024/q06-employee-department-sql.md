---
id: bgdcl-2024-q6
title: Employee & Department SQL Queries (Same Salary as Rahim + Above Company Average Salary)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Subqueries, Self-Joins & Aggregate Filtering
itemType: written
category: previous-year
examSlug: bgdcl-am-cse-2024
examInstitute: BGDCL
examPost: Assistant Manager (CSE)
examYear: 2024
examDate: "2024-03-15"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "Query (i) finds employees matching Rahim's salary with a different job using either a clean Self-Join (JOIN employees r ON e.salary = r.salary AND e.job <> r.job WHERE r.name = 'Rahim') or scalar subqueries checking salary = (...) AND job <> (...).\nQuery (ii) compares each employee's average salary against the company-wide average using GROUP BY emp_id, name HAVING AVG(salary) > (SELECT AVG(salary) FROM employees) -- NEVER put AVG() directly inside a WHERE clause!"
memoryHook: "Self-join matches Rahim against coworkers on (e.salary = r.salary AND e.job <> r.job); for averages, remember WHERE filters raw rows BEFORE grouping, while HAVING filters AVG(salary) AFTER grouping!"
version: 1
tags:
  - dbms
  - sql
  - self-join
  - subquery
  - having-clause
  - bgdcl
  - buet
  - written
---

## Problem Statement

Given an **`employees`** table (and `departments` table) — e.g., `employees(emp_id, name, job, salary, dept_id)` — write standard SQL queries for the following:

1. **(i)** Display the **employee name** who earns the **same salary as `'Rahim'`** but does **not have the same job** as `'Rahim'`.
2. **(ii)** Display the **employee's name** whose **average salary is greater than the company's average salary**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine an HR spreadsheet listing every employee's name, job title, and salary:

- **Query (i) (Finding Rahim's Pay-Twin in a Different Role):** First, put one finger on **Rahim's row** to read two facts: Rahim's salary (`50,000`) and Rahim's job (`Analyst`). Now slide your second finger down the exact same sheet looking for anyone else whose pay equals `50,000` **and** whose job is **not** `Analyst`! Holding two fingers on two copies of the same sheet is literally an **SQL Self-Join** (or two small lookup **Subqueries**).
- **Query (ii) (Beating the Company Average):** First calculate the whole company's average pay into a sticky note: `(SELECT AVG(salary) FROM employees)`. Next, group each employee's payroll entries to compute **their** average (`GROUP BY emp_id, name`), and keep only those whose personal average beats the sticky note (`HAVING AVG(salary) > ...`)!

## Query (i): Same Salary as `'Rahim'`, Different Job From `'Rahim'`

### Solution A: Self-Join *(Safest — works cleanly even if multiple employees are named `'Rahim'`)*

```sql
SELECT DISTINCT e.name
FROM employees e
JOIN employees r
  ON e.salary = r.salary
 AND e.job <> r.job
WHERE r.name = 'Rahim';
```

### Solution B: Subquery Approach *(Clean & intuitive when `'Rahim'` is unique)*

```sql
SELECT name
FROM employees
WHERE salary = (SELECT salary FROM employees WHERE name = 'Rahim')
  AND job <> (SELECT job FROM employees WHERE name = 'Rahim')
  AND name <> 'Rahim';
```

*(Note: Because `e.job <> r.job` is strictly false when `e` and `r` are the exact same row, Rahim's own row is automatically excluded in Solution A too!)*

### Mini Dry Run for Query (i)

| `emp_id` | `name` | `job` | `salary` | Matches Query (i)? |
|---|---|---|---|---|
| `1` | Rahim | Analyst | `50000` | No (same job) |
| `2` | Karim | Analyst | `50000` | No (`job = 'Analyst'`, same as Rahim) |
| `3` | **Nadia** | **Developer** | **`50000`** | **YES** (same salary `50000`, different job `Developer`) |
| `4` | Tariq | Manager | `70000` | No (different salary) |

Result: **`Nadia`**

## Query (ii): Employee Whose Average Salary Exceeds the Company's Average Salary

### Case A: Multiple Salary/Payroll Rows Per Employee *(Exact match for "employee's average salary")*

```sql
SELECT name
FROM employees
GROUP BY emp_id, name
HAVING AVG(salary) > (SELECT AVG(salary) FROM employees);
```

*(If your schema has only `(name, salary)` without `emp_id`, simplify `GROUP BY emp_id, name` to `GROUP BY name` — grouping by `emp_id, name` is best practice so two distinct employees sharing the same name are never merged together!)*

### Case B: Single Row Per Employee *(Where each employee's average salary equals their `salary`)*

```sql
SELECT name
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

### Mini Dry Run for Query (ii)
Using the 4-row sample table above:
- Company average salary = `(50000 + 50000 + 50000 + 70000) / 4 = 55000`.
- Only **`Tariq`** (`70000 > 55000`) exceeds the company average!

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** For **(i)** write the clean **Self-Join** (explicitly aligning `ON e.salary = r.salary AND e.job <> r.job WHERE r.name = 'Rahim'`); for **(ii)** write `GROUP BY ... HAVING AVG(salary) > (SELECT AVG(salary) FROM employees)` and add a 1-line note showing the single-row `WHERE salary > (...)` case.
- **Deadly SQL Trap #1 (`AVG()` Inside `WHERE`):** Writing `WHERE AVG(salary) > ...` throws an **immediate SQL syntax error**! Aggregate functions (`AVG`, `SUM`, `COUNT`, `MAX`) are strictly forbidden in `WHERE` — filter grouped aggregates in **`HAVING`**, or place the aggregate inside a **scalar subquery** `(SELECT AVG(salary) FROM employees)`.
- **Deadly SQL Trap #2 (`=` vs. `IN` With Multiple Rahims):** In Solution B, if two employees are named `'Rahim'`, `WHERE salary = (SELECT salary ...)` crashes with *"Subquery returns more than 1 row."* The **Self-Join (Solution A)** avoids that crash effortlessly!
