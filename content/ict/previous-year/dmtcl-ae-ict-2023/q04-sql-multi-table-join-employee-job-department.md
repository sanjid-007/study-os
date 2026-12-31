---
id: dmtcl-2023-q4
title: SQL Multi-Table Join Across Employee, Job, and Department Tables
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Multi-Table Joins
itemType: written
category: previous-year
examSlug: dmtcl-ae-ict-2023
examInstitute: DMTCL
examPost: Assistant Engineer (ICT)
examYear: 2023
examDate: "2023-01-27"
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. To display an employee's details alongside their job_title and department_name stored in separate normalized tables, chain two JOIN clauses starting from employee.\n2. Join employee e with job j ON e.job_id = j.job_id, and then join department d ON e.department_id = d.department_id.\n3. Use INNER JOIN when every employee must have a matching job and department, or LEFT JOIN if you still want to list newly hired employees whose department_id is NULL."
memoryHook: "Start from the Employee card, follow the job_id string to grab the Job Title from the Job folder, then follow the department_id string to grab the Department Name from the Department folder!"
version: 1
tags:
  - dbms
  - sql
  - multi-table-join
  - inner-join
  - left-join
  - dmtcl
  - written
---

## Problem Statement

Consider three related tables in an HR database:
- `employee(employee_id, first_name, last_name, email, hire_date, job_id, department_id)`
- `job(job_id, job_title)`
- `department(department_id, department_name)`

Write an **SQL query** to retrieve `employee_id`, `first_name`, `last_name`, `email`, `hire_date`, `job_title`, and `department_name` for each employee.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why Offices Split Info Across Three Clean Folders:** Imagine an HR office managing `5,000` workers. Instead of typing `"Senior Software Engineer"` and `"Information & Communication Technology Division"` `5,000` times on every single worker's sheet (wasting space and inviting typos!), the HR office keeps three tidy folders:
1. **Employee Folder:** Holds each person's ID, name, email, hire date, plus just two tiny reference codes: `job_id` (like `J2`) and `department_id` (like `D10`).
2. **Job Folder:** Translates tiny job codes into real titles (`J2 -> Assistant Engineer`).
3. **Department Folder:** Translates tiny department codes into real names (`D10 -> ICT`).

**Scene 2 -- Stitching a Complete Profile Report:** When the managing director asks for a single combined spreadsheet showing every employee's name, email, hire date, **job title**, and **department name**, the HR assistant takes each row in the Employee Folder, looks up its `job_id` in the Job Folder to fetch the `job_title`, and looks up its `department_id` in the Department Folder to fetch the `department_name`—combining all three pieces onto one crisp line!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Splitting data cleanly into 3 folders to avoid repeating long titles | **Database Normalization** (3NF — eliminates update anomalies and redundancy). |
| Tiny reference codes `job_id` and `department_id` in `employee` | **Foreign Keys** referencing Primary Keys of `job` and `department`. |
| Looking up matching codes across two extra folders | **Chained `INNER JOIN` (Multi-Table Join)** linking `employee -> job` and `employee -> department`. |
| Short nicknames `e`, `j`, `d` for the three tables | **Table Aliases** — make multi-table queries concise and eliminate ambiguous column names. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Standard SQL Query (Clean Aliased Multi-Table `INNER JOIN`)

```sql
SELECT
    e.employee_id,
    e.first_name,
    e.last_name,
    e.email,
    e.hire_date,
    j.job_title,
    d.department_name
FROM employee e
INNER JOIN job j
    ON e.job_id = j.job_id
INNER JOIN department d
    ON e.department_id = d.department_id;
```

### Handling Unassigned Employees (`LEFT JOIN` Variant)

If a newly hired employee has not yet been assigned a `department_id` (`NULL`), `INNER JOIN` would hide that employee completely! Changing `INNER JOIN` to `LEFT JOIN` keeps **all** employees and simply displays `NULL` for the missing department/job:

```sql
SELECT
    e.employee_id,
    e.first_name,
    e.last_name,
    e.email,
    e.hire_date,
    j.job_title,
    d.department_name
FROM employee e
LEFT JOIN job j
    ON e.job_id = j.job_id
LEFT JOIN department d
    ON e.department_id = d.department_id;
```

### Dry-Run Walkthrough on Sample Rows

- **`employee`:** `(101, 'Rahim', 'Uddin', 'r@dmtcl.gov.bd', '2023-01-27', 'J1', 'D2')`
- **`job`:** `('J1', 'Assistant Engineer')`
- **`department`:** `('D2', 'ICT Division')`

1. First join (`e.job_id = j.job_id`) matches `'J1'` $\rightarrow$ attaches `'Assistant Engineer'`.
2. Second join (`e.department_id = d.department_id`) matches `'D2'` $\rightarrow$ attaches `'ICT Division'`.
3. Projected output row:

| employee_id | first_name | last_name | email | hire_date | job_title | department_name |
|---|---|---|---|---|---|---|
| 101 | Rahim | Uddin | r@dmtcl.gov.bd | 2023-01-27 | Assistant Engineer | ICT Division |

### Why This Works & Why Not

- **Why explicit `JOIN ... ON` beats old comma-style joins (`FROM employee, job, department WHERE ...`):** Explicit `JOIN ... ON` separates **join conditions** cleanly from **row filter conditions (`WHERE`)**, makes it impossible to accidentally forget a join condition (which would explode into a massive Cartesian Product!), and lets you switch to `LEFT JOIN` in one word!
- **Why you MUST qualify shared column names (`e.job_id = j.job_id`):** Because both `employee` and `job` contain a column named `job_id`, writing `ON job_id = job_id` throws an `ambiguous column name` error! Qualifying with table aliases (`e.job_id = j.job_id`) resolves every column unambiguously.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. List all 7 requested columns cleanly in `SELECT`, prefixed with table aliases (`e.`, `j.`, `d.`).
2. Start `FROM employee e` and chain two explicit `JOIN ... ON` clauses (`job j ON e.job_id = j.job_id` and `department d ON e.department_id = d.department_id`).
3. End with a semicolon `;` and optionally add a 1-line note on when `LEFT JOIN` is preferred over `INNER JOIN`.

### High-Yield Exam Traps
1. **Forgetting One of the `ON` Conditions:** Omitting `ON e.department_id = d.department_id` creates a **Cartesian Product** pairing every employee with *every* department in the company!
2. **Joining `job` Directly to `department`:** Neither `job` nor `department` holds a key to the other—BOTH join back to the central `employee` table (`e.job_id` and `e.department_id`)!
3. **Leaving Out Aliases or Misspelling Column Names:** Always double-check exact column names (`employee_id`, `department_id`, `department_name`, `job_title`) so every identifier matches consistently.
