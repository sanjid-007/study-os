---
id: cb-ap-2024-q10
title: SQL Aggregation Queries -- GROUP BY & Average Salary
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: dbms
subjectLabel: DBMS & SQL
topic: GROUP BY, AVG() & HAVING Clauses
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 10
sourcePage: Compact IT p.299
hasErrata: false
inMistakeVault: false
memoryHook: "WHERE filters individual rows BEFORE grouping; HAVING filters aggregated groups AFTER GROUP BY -- and AVG() ignores NULL salaries automatically."
version: 1
tags:
  - dbms
  - sql
  - group-by
  - aggregation
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Write SQL queries demonstrating:
1. **(i) `GROUP BY`** -- grouping employee records by department with summary counts/totals.
2. **(ii) Average Salary** -- computing overall and department-wise average salaries using `AVG()`.

Assume table `Employees(emp_id, emp_name, department, salary)`.

## (i) `GROUP BY` Query (Department-Wise Headcount & Total Payroll)

```sql
SELECT
    department,
    COUNT(*) AS employee_count,
    SUM(salary) AS total_salary
FROM Employees
GROUP BY department
ORDER BY total_salary DESC;
```

## (ii) Average Salary Queries

### A. Overall Company Average Salary

```sql
SELECT AVG(salary) AS average_salary
FROM Employees;
```

### B. Department-Wise Average Salary (With `HAVING` Filter)

```sql
SELECT
    department,
    ROUND(AVG(salary), 2) AS avg_salary
FROM Employees
GROUP BY department
HAVING AVG(salary) > 50000
ORDER BY avg_salary DESC;
```

## Key SQL Rules to Remember

| Clause | Execution Order | Purpose |
|---|---|---|
| `FROM` | 1 | Loads base table(s) |
| `WHERE` | 2 | Filters individual rows **before** grouping (cannot use `AVG`/`SUM`) |
| `GROUP BY` | 3 | Partitions rows into groups by column value |
| `HAVING` | 4 | Filters **groups** using aggregate functions (`AVG`, `COUNT`, `SUM`) |
| `SELECT` | 5 | Projects group keys and aggregate values |
| `ORDER BY` | 6 | Sorts the final output |
