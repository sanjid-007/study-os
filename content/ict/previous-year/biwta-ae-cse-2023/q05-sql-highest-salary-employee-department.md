---
id: biwta-2023-q5
title: SQL Query to Find the Employee First Name and Department Name with Maximum Salary
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Joins & Subqueries
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. Join employees(e) and department(d) on e.dept_id = d.dept_id to pair every employee's first_name with their dept_name.\n2. Filter with WHERE e.salary = (SELECT MAX(salary) FROM employees) to return ALL employees tied for the highest salary cleanly across every SQL engine.\n3. Avoid relying only on ORDER BY salary DESC LIMIT 1 because it drops ties and is non-standard in SQL Server/Oracle."
memoryHook: "First find the top salary trophy number in the employee ledger, then walk over to the department directory to read the winner's first name and department name!"
version: 1
tags:
  - dbms
  - sql
  - join
  - subquery
  - max-salary
  - biwta
  - buet
  - written
---

## Problem Statement

Consider the two schemas:
- `employees(id, first_name, last_name, designation, joining_date, salary, dept_id)`
- `department(dept_id, dept_name)`

where `dept_id` is a foreign key in `employees` referencing `department`.

Write an SQL query to find the **`first_name`** and **`dept_name`** of the employee(s) whose **salary is maximum**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Separate Office Binders:** Imagine an HR office that keeps two binders on a shelf:
- The **Staff Binder** lists every worker's `first_name`, `salary`, and a short department code like `D2`—but NOT the full department name.
- The **Department Directory** maps each short code (`D1 -> Finance`, `D2 -> Engineering`, `D3 -> Operations`) to its real full name.

**Scene 2 -- Finding the Highest Earner (Without Missing Ties):** The CEO asks you: *"Tell me the first name and department name of whoever earns the highest salary in the company."*
1. First, you scan the **Staff Binder** to find the single biggest salary number in the whole company—say, `95,000`.
2. Next, you pull out every employee whose salary equals `95,000` (if two people both earn `95,000`, you pull out *both* so nobody is unfairly skipped!).
3. Finally, you take each winner's department code (`D2`), look it up in the **Department Directory** (`D2 -> Engineering`), and hand the CEO a clean slip with their `first_name` and `dept_name`.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two separate office binders (`Staff` and `Department`) | **Relational Tables** (`employees` and `department`). |
| Matching each worker's department code to the directory | **INNER JOIN** on `e.dept_id = d.dept_id`. |
| Scanning for the biggest salary number first (`95,000`) | **Scalar Subquery** `(SELECT MAX(salary) FROM employees)`. |
| Keeping every worker whose salary equals that top number | **`WHERE` Filter** `WHERE e.salary = (...)` — handles ties automatically. |
| Returning only first name and department name | **Projection** `SELECT e.first_name, d.dept_name`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Recommended Standard SQL Query (Handles Ties & Works Everywhere)

```sql
SELECT e.first_name, d.dept_name
FROM employees e
INNER JOIN department d
    ON e.dept_id = d.dept_id
WHERE e.salary = (
    SELECT MAX(salary)
    FROM employees
);
```

### Alternative Query (When Exactly One Row Is Wanted in MySQL / PostgreSQL)

```sql
SELECT e.first_name, d.dept_name
FROM employees e
INNER JOIN department d
    ON e.dept_id = d.dept_id
ORDER BY e.salary DESC
LIMIT 1;
```

### Dry-Run Walkthrough on Sample Data

**`department` table:**

| dept_id | dept_name |
|---|---|
| 10 | Engineering |
| 20 | Finance |

**`employees` table:**

| id | first_name | salary | dept_id |
|---|---|---|---|
| 1 | Rahim | 70000 | 20 |
| 2 | Nadia | 95000 | 10 |
| 3 | Tariq | 95000 | 20 |

1. Inner subquery `(SELECT MAX(salary) FROM employees)` evaluates to `95000`.
2. `INNER JOIN` pairs each employee with their department: `(Rahim, 70000, Finance)`, `(Nadia, 95000, Engineering)`, `(Tariq, 95000, Finance)`.
3. `WHERE e.salary = 95000` filters down to **Nadia** and **Tariq**.
4. Final Result:

| first_name | dept_name |
|---|---|
| Nadia | Engineering |
| Tariq | Finance |

### Why This Works & Why Not

- **Why the `WHERE e.salary = (SELECT MAX(salary) ...)` subquery beats `LIMIT 1`:** In the sample data above, both Nadia and Tariq earn the maximum `95000`. `ORDER BY salary DESC LIMIT 1` arbitrarily drops one of them, whereas the `MAX(salary)` subquery returns **all** top earners AND conforms to standard ANSI SQL (working in MySQL, PostgreSQL, Oracle, and SQL Server without syntax changes).
- **Why you cannot write `WHERE e.salary = MAX(e.salary)` directly:** SQL forbids aggregate functions (`MAX`, `MIN`, `AVG`) inside a `WHERE` clause directly because `WHERE` filters individual rows *before* aggregation happens. Wrapping `MAX(salary)` inside a subquery computes the single maximum value first.
- **Why we alias `employees e` and `department d`:** Both tables have a `dept_id` column, so qualifying `e.dept_id = d.dept_id` prevents an "ambiguous column name" error.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Select the exact requested columns: `e.first_name, d.dept_name`.
2. Join `employees e` and `department d` explicitly using `ON e.dept_id = d.dept_id`.
3. Use `WHERE e.salary = (SELECT MAX(salary) FROM employees)` as your primary answer (and optionally mention `ORDER BY salary DESC LIMIT 1` as a tie-free shortcut).

### High-Yield Exam Traps
1. **Using `MAX(salary)` Directly in `WHERE`:** Writing `WHERE salary = MAX(salary)` is a syntax error in SQL! Always use a subquery.
2. **Misspelling Foreign Key Column Name:** Double-check the schema carefully (`dept_id` in both tables—not `detp_id` or `department_id`).
3. **Dropping Ties with `LIMIT 1`:** If two employees share the highest salary, `LIMIT 1` returns only one of them, and `LIMIT` is not supported in SQL Server (`TOP 1`) or older Oracle (`ROWNUM`).
