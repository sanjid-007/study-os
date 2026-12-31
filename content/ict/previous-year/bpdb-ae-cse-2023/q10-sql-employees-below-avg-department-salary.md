---
id: bpdb-2023-q10
title: SQL Query to Find Employees in Departments Whose Average Salary Is Below Overall Average
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: Database Management Systems
topic: SQL Subqueries, GROUP BY & HAVING
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 10
hasErrata: false
inMistakeVault: true
quickSummary: "1. First find qualifying departments using GROUP BY department HAVING AVG(salary) < (overall average), then select ALL employees whose department is IN that set.\n2. Do NOT add an extra 'WHERE salary < AVG(salary)' filter on individual employees — even a high-paid manager inside a low-average department belongs in the result!\n3. Know both benchmark variants: comparing against company-wide average (SELECT AVG(salary) FROM employee) OR against the unweighted average of all department averages (AVG(dept_avg))."
memoryHook: "Find the Low-Average Teams FIRST (GROUP BY + HAVING), then return EVERY player wearing those teams' jerseys—never accidentally kick out a team's star player just because their personal salary is high!"
version: 1
tags:
  - sql
  - group-by
  - having
  - subqueries
  - dbms
  - bpdb
  - buet
  - written
---

## Problem Statement

Given the following `employee` database table:

`employee` (`employee_id`, `employee_name`, `department`, `salary`)

Write an **SQL query** to find all **employees who work in a department where the average salary is lower than the average salary of all departments**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Finding Underpaid Departments at a Power Company:** Imagine a company has three departments: **Engineering**, **Finance**, and **Support**. Management asks HR: *"Give me a list of EVERY employee who works in a department whose department average salary is below the overall benchmark average!"*

**Scene 2 -- A Two-Step HR Plan (And One Sneaky Mistake to Avoid!):**
1. **Step 1 (Score Each Department):** Group all salary slips by department and calculate each department's average salary. Suppose Engineering averages `80,000`, Finance averages `70,000`, and Support averages `30,000` (overall average = `60,000`). Only **Support** (`30,000 < 60,000`) qualifies as a below-average department!
2. **Step 2 (Pull Every Employee From the Qualifying Departments):** Pull the name and details of **everyone** working in Support!
   - **Watch the Sneaky Mistake:** Suppose the Support Department Manager earns `65,000` (above `60,000`), while four junior staff earn `21,250` each (keeping Support's average at `30,000`). Should the Support Manager appear in our final list? **YES!!** The boss asked for *"employees who work in a low-average department"*—NOT *"employees whose personal salary is below average!"* Filtering on individual salary would wrongly kick out the Support Manager!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Sorting salary slips into department piles | **`GROUP BY department`** — partitions rows by department. |
| Keeping only departments whose pile average is below benchmark | **`HAVING AVG(salary) < (...)`** — filters *aggregated groups* (cannot be done in `WHERE`!). |
| Pulling every employee belonging to those qualifying departments | **Outer Query With `WHERE department IN (...)`** (or `INNER JOIN` on a derived table / CTE). |
| Company-wide mean vs. mean of department means | **`AVG(salary)` across all rows** vs. **`AVG(dept_avg)` across grouped departments**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact SQL Solution A: Comparing Against the Average of All Department Averages (Literal Reading)

When *"the average salary of all departments"* means the **average of each department's average salary** (unweighted across departments):

```sql
SELECT employee_id, employee_name, department, salary
FROM employee
WHERE department IN (
    SELECT department
    FROM employee
    GROUP BY department
    HAVING AVG(salary) < (
        SELECT AVG(dept_avg)
        FROM (
            SELECT AVG(salary) AS dept_avg
            FROM employee
            GROUP BY department
        ) AS dept_summary
    )
);
```

### Exact SQL Solution B: Comparing Against the Overall Company Average Salary (Standard Short Form)

When *"the average salary of all departments"* means the **overall average salary across all employees in the company**:

```sql
SELECT employee_id, employee_name, department, salary
FROM employee
WHERE department IN (
    SELECT department
    FROM employee
    GROUP BY department
    HAVING AVG(salary) < (SELECT AVG(salary) FROM employee)
);
```

### Concrete Sample Table Dry Run (Proving Both Nuances!)

Suppose `employee` contains:

| `employee_id` | `employee_name` | `department` | `salary` |
|---|---|---|---|
| `1` | Rahim | Engineering | `80000` |
| `2` | Karim | Engineering | `80000` |
| `3` | Nadia | Support | `65000` |
| `4` | Tariq | Support | `15000` |
| `5` | Hasan | Support | `10000` |

1. **Department Averages:**
   - `Engineering`: $(80000 + 80000)/2 = \mathbf{80{,}000}$
   - `Support`: $(65000 + 15000 + 10000)/3 = \mathbf{30{,}000}$
2. **Overall Benchmark:**
   - Average of department averages (Solution A): $(80000 + 30000)/2 = \mathbf{55{,}000}$.
   - Overall employee average (Solution B): $250000 / 5 = \mathbf{50{,}000}$.
3. **Qualifying Departments (`HAVING`):** Only `Support` (`30,000 < 55,000` and `< 50,000`).
4. **Returned Employees (`WHERE department IN ('Support')`):**
   - `(3, Nadia, Support, 65000)` — **included!** (She works in Support, even though `65000 > 50000`!)
   - `(4, Tariq, Support, 15000)` — **included!**
   - `(5, Hasan, Support, 10000)` — **included!**

### Why This Works & Why Not

- **Why you MUST NOT add `WHERE e.salary < (SELECT AVG(salary) FROM employee)`:** Adding that extra condition on `e.salary` changes the meaning of the query! In our table above, it would wrongly drop **Nadia** (`65,000`), even though Nadia clearly works in the `Support` department whose average salary (`30,000`) is below the company average!
- **Why `HAVING` is required instead of `WHERE` for `AVG(salary)`:** SQL evaluates `WHERE` *before* `GROUP BY`, so aggregate functions like `AVG(salary)` are illegal inside `WHERE`. Always filter aggregated groups with `HAVING`.
- **Why knowing Solution A vs. Solution B matters:** If all departments have equal headcounts, both averages are mathematically identical; when department sizes differ (2 in Engineering vs. 3 in Support above), `AVG(dept_avg) = 55,000` differs from overall `AVG(salary) = 50,000`. Writing Solution B cleanly (and noting Solution A if "average of department averages" is intended) covers every possible grading rubric!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the assumed schema cleanly (`employee(employee_id, employee_name, department, salary)`).
2. Write the clean, bug-free SQL query using `WHERE department IN (SELECT department FROM employee GROUP BY department HAVING AVG(salary) < ...)`.
3. Optionally include the 1-line note distinguishing overall average `(SELECT AVG(salary) FROM employee)` vs. average of department averages `AVG(dept_avg)`!

### High-Yield Exam Traps
1. **Adding an Unrequested `AND e.salary < AVG(salary)` Filter:** Never filter individual employee salaries when the question only restricts the **department's** average salary!
2. **Putting `AVG(salary)` Inside `WHERE`:** Causes a syntax error in SQL—always use `HAVING` after `GROUP BY`.
3. **Forgetting the Table Alias on Derived Tables:** In MySQL/PostgreSQL, every subquery in `FROM (...)` MUST have an alias like `AS dept_summary`!
