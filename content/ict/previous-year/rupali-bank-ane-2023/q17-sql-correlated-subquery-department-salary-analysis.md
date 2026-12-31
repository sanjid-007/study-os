---
id: rupali-ane-2023-q17
title: "SQL Query Output Analysis: Correlated Subquery, JOIN, GROUP BY, HAVING & ORDER BY"
track: ict
trackLabel: ICT & Computer
subject: database
subjectLabel: Database & SQL
topic: Correlated Subqueries & SQL Execution Order
category: previous-year
itemType: written
difficulty: hard
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 17
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. The query joins employees with departments, keeps ONLY employees earning strictly MORE than their own department's average salary (correlated subquery in WHERE), groups those high earners by department_name, keeps only departments with MORE than 2 such above-average earners (HAVING COUNT(*) > 2), and ranks them highest-to-lowest by the average salary of those above-average earners.\n2. Exact SQL logical execution order is: FROM/JOIN -> WHERE (correlated subquery) -> GROUP BY -> HAVING -> SELECT -> ORDER BY.\n3. Key subtlety: AVG(salary) in SELECT averages only the filtered above-average earners (not the whole department), and COUNT(*) > 2 counts only those filtered above-average earners."
memoryHook: "Filter First, Group Second, Rank Last: keep only each department's above-average earners (WHERE), keep only departments that have at least 3 of them (HAVING > 2), then show their average pay sorted top-down!"
tags:
  - sql
  - correlated-subquery
  - group-by
  - having
  - join
  - query-execution-order
  - database
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Analyze the output of the following SQL query:

```sql
SELECT department_name, AVG(salary) AS average_salary
FROM employees e
JOIN departments d ON e.department_id = d.department_id
WHERE salary > (SELECT AVG(salary) FROM employees WHERE department_id = d.department_id)
GROUP BY department_name
HAVING COUNT(*) > 2
ORDER BY average_salary DESC;
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Finding the "Top-Heavy High-Earner" Departments at a Bank:** Imagine an HR director at Rupali Bank holding two separate binders:
- **Binder 1 (`Staff Pay`):** Every employee's name, department number, and monthly salary.
- **Binder 2 (`Department Names`):** Each department number paired with its readable name (IT, Accounts, HR).

The director wants to build a special executive summary report, following **six exact steps in strict order**:
1. **Staple Matching Pages Together:** Match each employee's pay slip with their department's actual name using the department number.
2. **Keep Only Above-Average Earners Within Each Department:** For every single employee, compute their own department's overall average salary. If this employee earns **strictly more** than their department's average, keep their slip; otherwise toss it aside!
3. **Pile the Surviving Slips by Department Name:** Put all surviving above-average IT slips in one stack, Accounts slips in another stack, and HR slips in a third stack.
4. **Drop Small Stacks (Keep Only Stacks With 3+ People):** Count how many above-average slips are in each stack. Any department with `2` or fewer surviving slips gets dropped -- only departments with **more than 2** (i.e., `3` or more) above-average earners remain!
5. **Compute the Average Pay of Each Surviving Stack:** For each qualifying department, write down the department name and the average salary of *those surviving above-average earners*.
6. **Sort Highest to Lowest:** Put the qualifying department with the highest `average_salary` at the top and list the rest downward.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Stapling matching pages by department number | **`FROM employees e JOIN departments d ON e.department_id = d.department_id`** (Inner Join). |
| Checking each employee against their own department's average | **Correlated Subquery in `WHERE`** (references outer column `d.department_id` per row). |
| Piling surviving slips into one stack per department | **`GROUP BY department_name`** (partitions filtered rows into groups). |
| Dropping stacks with `<= 2` surviving slips | **`HAVING COUNT(*) > 2`** (filters aggregated groups after `GROUP BY`). |
| Writing department name + average of surviving stack | **`SELECT department_name, AVG(salary) AS average_salary`**. |
| Ranking qualifying departments highest to lowest | **`ORDER BY average_salary DESC`**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clause-by-Clause Analysis (in True SQL Logical Execution Order)

1. **`FROM employees e JOIN departments d ON e.department_id = d.department_id`:**
   - Performs an **INNER JOIN** linking each row in `employees` (aliased `e`) to its matching department row in `departments` (aliased `d`) using `department_id`. Employees without a valid department (or empty departments) are excluded.
2. **`WHERE salary > (SELECT AVG(salary) FROM employees WHERE department_id = d.department_id)`:**
   - Executes a **correlated subquery**: for each joined employee row, the inner query computes the **overall mean salary of all employees in that employee's department** (`department_id = d.department_id`).
   - Only rows where the employee's `salary` is **strictly greater (`>`)** than their department's overall average survive.
3. **`GROUP BY department_name`:**
   - Groups the surviving above-average employee rows by `department_name`.
4. **`HAVING COUNT(*) > 2`:**
   - Counts how many **filtered (above-average)** employees exist inside each department group, keeping only departments with **at least 3** above-average earners (`COUNT(*) >= 3`).
5. **`SELECT department_name, AVG(salary) AS average_salary`:**
   - Projects two columns for each qualifying department: `department_name` and `average_salary` (the mean salary of **only those above-average earners** in that department!).
6. **`ORDER BY average_salary DESC`:**
   - Sorts the final result rows in **descending order** of `average_salary` (highest first).

### Concrete Walkthrough on Sample Data

Suppose the tables contain:
- **IT (5 employees):** salaries `30k, 40k, 70k, 80k, 90k` -> overall IT avg = $\frac{310}{5} = \mathbf{62\text{k}}$.
  - Employees strictly `> 62k`: `70k, 80k, 90k` (**3 employees**).
- **Accounts (4 employees):** salaries `20k, 30k, 80k, 90k` -> overall Accounts avg = $\frac{220}{4} = \mathbf{55\text{k}}$.
  - Employees strictly `> 55k`: `80k, 90k` (**2 employees**).
- **HR (4 employees):** salaries `10k, 50k, 60k, 80k` -> overall HR avg = $\frac{200}{4} = \mathbf{50\text{k}}$.
  - Employees strictly `> 50k`: `60k, 80k` (**2 employees**).
- **Risk (5 employees):** salaries `10k, 10k, 60k, 70k, 100k` -> overall Risk avg = $\frac{250}{5} = \mathbf{50\text{k}}$.
  - Employees strictly `> 50k`: `60k, 70k, 100k` (**3 employees**).

Applying **`HAVING COUNT(*) > 2`** drops Accounts (`2`) and HR (`2`), keeping **IT** (`avg = (70+80+90)/3 = 80k`) and **Risk** (`avg = (60+70+100)/3 = 76.67k`).

**Final Output Table:**

| `department_name` | `average_salary` |
|---|---:|
| `IT` | `80000.00` |
| `Risk` | `76666.67` |

### Why This Works & Why Not
- **Why `WHERE` cannot be swapped with `HAVING` here:** `WHERE` filters *individual employee rows* **before** grouping (comparing each employee's salary against their department average). `HAVING` filters *groups* **after** `GROUP BY` (checking `COUNT(*) > 2`). You cannot put `COUNT(*) > 2` in `WHERE`, and you cannot filter row-level `salary` in `HAVING` unless aggregated.
- **Crucial subtlety examiners test:** Because `WHERE` runs *before* `GROUP BY` and `SELECT`, the outer `AVG(salary)` is **NOT** the entire department's average salary -- it is the average salary of **only the above-average earners** within that department! Similarly, `COUNT(*) > 2` checks for **more than 2 above-average earners** (not total department headcount).

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **1-paragraph plain-English summary** of exactly what rows and columns the query outputs.
2. **Clause-by-clause breakdown** in logical execution order (`FROM/JOIN` -> `WHERE` correlated subquery -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY`).
3. **Mini worked example** (2-3 departments) showing the exact output table sorted `DESC`.

### Common Exam Traps
- **Thinking `HAVING COUNT(*) > 2` means "departments with > 2 total employees":** Wrong! `WHERE` already removed every employee with `salary <= dept_avg`, so `COUNT(*)` counts ONLY employees earning strictly above their department's average.
- **Thinking outer `AVG(salary)` equals the department's overall average:** Wrong! It averages only the surviving above-average earners.
- **SQL portability note:** Notice `SELECT department_name, AVG(salary)` works cleanly when `department_name` is unique per department; in strict designs where two departments could share a name, grouping by `d.department_id, d.department_name` is safer.
