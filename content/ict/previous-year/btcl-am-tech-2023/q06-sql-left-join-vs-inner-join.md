---
id: btcl-am-2023-q6
title: SQL LEFT JOIN vs. INNER JOIN on Employees and Departments Tables
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Joins (LEFT JOIN vs. INNER JOIN)
category: previous-year
itemType: written
difficulty: easy
examSlug: btcl-am-tech-2023
examInstitute: BTCL
examPost: Assistant Manager (Technical)
examYear: 2023
examAuthority: BUET
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  INNER JOIN returns ONLY employees whose department_id matches an existing row in departments (dropping unassigned employees).
  LEFT JOIN (LEFT OUTER JOIN) returns ALL employees from the left table — matching department names where available and filling NULL for employees who do not belong to any department yet.
memoryHook: "INNER JOIN = strict couples only (drops unassigned staff); LEFT JOIN = keep EVERY employee on the left, writing NULL if their department is missing!"
tags:
  - sql
  - left-join
  - inner-join
  - dbms
---

## Problem Statement

Write SQL queries demonstrating **`LEFT JOIN`** and **`INNER JOIN`** between `employees(id, name, salary, department_id)` and `departments(department_id, department_name)`, and explain how their outputs differ.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine BTCL has 3 employees on its payroll sheet (`employees`):
- **Rahim** -> Department `10` (`Engineering`)
- **Karim** -> Department `20` (`Finance`)
- **Nadia** -> Newly hired intern (`No department assigned yet`)

Now watch what happens when HR combines the payroll sheet with the `departments` directory (`10: Engineering`, `20: Finance`):
- **`INNER JOIN` (Strict Match Only):** Only employees with a valid matching department appear -> **Rahim** and **Karim** show up; **Nadia is completely dropped** from the list!
- **`LEFT JOIN` (Keep Every Employee):** Every single person on the left (`employees`) stays on the report -> **Rahim (`Engineering`)**, **Karim (`Finance`)**, AND **Nadia (`NULL`)** all appear!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Keeping only employees with a matching department | **`INNER JOIN`** |
| Keeping all employees even if `department_id` has no match | **`LEFT JOIN`** (`LEFT OUTER JOIN`) |
| Blank department name for unassigned intern Nadia | **`NULL`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. SQL `LEFT JOIN` Query
```sql
SELECT e.id, e.name, e.salary, d.department_name
FROM employees e
LEFT JOIN departments d
  ON e.department_id = d.department_id;
```
**Output on Sample Data (3 rows — Nadia preserved!):**
| `id` | `name` | `salary` | `department_name` |
| :---: | --- | :---: | --- |
| `1` | Rahim | `60000` | `Engineering` |
| `2` | Karim | `55000` | `Finance` |
| `3` | Nadia | `30000` | **`NULL`** |

### 2. SQL `INNER JOIN` Query
```sql
SELECT e.id, e.name, e.salary, d.department_name
FROM employees e
INNER JOIN departments d
  ON e.department_id = d.department_id;
```
**Output on Sample Data (2 rows — Nadia dropped!):**
| `id` | `name` | `salary` | `department_name` |
| :---: | --- | :---: | --- |
| `1` | Rahim | `60000` | `Engineering` |
| `2` | Karim | `55000` | `Finance` |

### Why This Works & Why Not
- **Pro SQL Trick (Finding Unassigned Employees):** Add `WHERE d.department_id IS NULL` onto a `LEFT JOIN` to instantly list *only* employees with no department (`Nadia`) — something an `INNER JOIN` can never do!
- **Caution with `WHERE` on the right table:** Filtering `WHERE d.department_name = 'Finance'` after a `LEFT JOIN` eliminates `NULL` rows and silently turns your `LEFT JOIN` into an `INNER JOIN`! Put right-table conditions inside `ON` if you want to preserve unmatched left rows.

## 4. Written Exam Blueprint & Common Traps

1. **Write both clean SQL queries side by side** using clear aliases (`e` and `d`) and `ON e.department_id = d.department_id`.
2. **Show a tiny 3-row sample output table** proving that `LEFT JOIN` keeps the `NULL`-department employee while `INNER JOIN` drops them.
3. **Classic Trap:** Writing `LEFT JOIN` without an `ON` condition — SQL syntax error!
