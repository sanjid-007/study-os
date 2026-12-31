---
id: milkvita-2023-q6
title: SQL View Showing Employees with Maximum, Minimum, or Average Salary
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Views & Aggregate Subqueries
itemType: written
category: previous-year
examSlug: milk-vita-am-cse-2023
examInstitute: Milk Vita
examPost: Assistant Manager (CSE/MIS)
examYear: 2023
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. A SQL VIEW is a saved virtual table defined by a SELECT query—it stores no duplicate data and always reflects live changes in the underlying Employee table.\n2. Filter with WHERE Salary IN (SELECT MAX(Salary) FROM Employee UNION SELECT MIN(Salary) FROM Employee UNION SELECT AVG(Salary) FROM Employee) — or equivalently three scalar subqueries joined by OR.\n3. Both forms return every employee matching the maximum, minimum, or exact average salary cleanly across all standard SQL engines."
memoryHook: "A SQL View is a labeled glass window looking at the Employee ledger—only people standing on the Highest step (MAX), Lowest step (MIN), or exact Middle step (AVG) show up through the window!"
version: 1
tags:
  - dbms
  - sql
  - sql-view
  - aggregates
  - union
  - subquery
  - milk-vita
  - written
---

## Problem Statement

Consider an `Employee` table (for example, `Employee(EmpID, EmpName, Salary)`).

Create an **SQL View** that shows the details of employees whose salary is equal to the **maximum**, **minimum**, or **average** salary of all employees.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Live Magic Display Board in the HR Office:** Imagine an HR office with a big master payroll ledger (`Employee`) listing every worker's ID, name, and salary. Every Monday, the CEO wants to glance at just three special benchmark groups of employees:
1. Whoever earns the **highest** salary,
2. Whoever earns the **lowest** salary, and
3. Whoever earns the **exact average** salary!

Instead of manually copying those rows into a brand-new paper notebook every Monday (which would instantly go stale whenever someone gets a raise!), the HR manager hangs a **saved live filter window** on the wall called `Employee_Salary_View`.

**Scene 2 -- How the Live Window Works:** Every time the CEO looks at `Employee_Salary_View`, the window automatically computes three target numbers from the live payroll ledger (`Highest`, `Lowest`, and `Average`) and displays every employee whose salary matches **any one** of those three numbers! If someone gets a raise tomorrow, the window updates automatically without storing a single duplicate copy of the data.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Live saved filter window showing up-to-date results | **SQL View** (`CREATE VIEW view_name AS SELECT ...`) — a virtual table defined by a stored query. |
| Computing Highest, Lowest, and Average salaries | **SQL Aggregate Functions**: `MAX(Salary)`, `MIN(Salary)`, and `AVG(Salary)`. |
| Combining the three target numbers into one checklist | **`UNION` Subquery with `IN (...)`** OR three scalar subqueries joined by **`OR`**. |
| Reading from the view later like a normal table | **`SELECT * FROM Employee_Salary_View;`** — executes the underlying query live. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Using Scalar Subqueries with `OR` (Super Clean & Fast)

```sql
CREATE VIEW Employee_Salary_View AS
SELECT EmpID, EmpName, Salary
FROM Employee
WHERE Salary = (SELECT MAX(Salary) FROM Employee)
   OR Salary = (SELECT MIN(Salary) FROM Employee)
   OR Salary = (SELECT AVG(Salary) FROM Employee);
```

### Method 2: Using `IN` with `UNION` (Equally Valid & Compact)

```sql
CREATE VIEW Employee_Salary_View AS
SELECT EmpID, EmpName, Salary
FROM Employee
WHERE Salary IN (
    SELECT MAX(Salary) FROM Employee
    UNION
    SELECT MIN(Salary) FROM Employee
    UNION
    SELECT AVG(Salary) FROM Employee
);
```

*(To display the results after creating the view, simply run: `SELECT * FROM Employee_Salary_View;`)*

### Dry-Run Walkthrough on Sample Data

Suppose the `Employee` table contains:

| EmpID | EmpName | Salary |
|---|---|---|
| 101 | Rahim | 20000 |
| 102 | Nadia | 30000 |
| 103 | Karim | 40000 |
| 104 | Salma | 30000 |

1. Compute the three aggregates across all `4` rows:
   - `MIN(Salary)` = **`20000`**
   - `MAX(Salary)` = **`40000`**
   - `AVG(Salary)` = $(20000 + 30000 + 40000 + 30000) / 4 = 120000 / 4 =$ **`30000`**
2. `Employee_Salary_View` returns every row whose `Salary` is in `{20000, 30000, 40000}`:
   - `101 | Rahim | 20000` (matches MIN)
   - `102 | Nadia | 30000` (matches AVG)
   - `103 | Karim | 40000` (matches MAX)
   - `104 | Salma | 30000` (matches AVG)

*(If `Employee` also has a `105 | Tariq | 25000` where average shifts to `29000`, then only `20000` (MIN) and `40000` (MAX) match, since nobody earns exactly `29000`!)*

### Why This Works & Why Not

- **Why you MUST use `OR` (or `IN (... UNION ...)`), NEVER `AND`:** An employee cannot simultaneously earn the maximum salary AND the minimum salary (unless every single employee in the company earns the exact same salary!). Even though the English prompt says "maximum, minimum, **and** average", logically we want employees whose salary equals Max **OR** Min **OR** Avg!
- **Why you cannot write `WHERE Salary IN (MAX(Salary), MIN(Salary), AVG(Salary))` directly:** SQL rejects aggregate functions directly inside `WHERE` because `WHERE` runs before grouping/aggregation. Wrapping them in subqueries computes the 3 benchmark numbers first!
- **Why a `VIEW` is better than `CREATE TABLE ... AS SELECT`:** A regular table copies a frozen snapshot that goes out of date the next time salaries change; a **View** always reflects real-time updates from `Employee`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State your assumed schema cleanly in 1 line: `Employee(EmpID, EmpName, Salary)` (since exact column names were not specified).
2. Write the exact `CREATE VIEW Employee_Salary_View AS ...` syntax using either `OR` scalar subqueries or `IN (... UNION ...)`.
3. Add 1 line showing how to query the view (`SELECT * FROM Employee_Salary_View;`) and note that a view is a virtual table.

### High-Yield Exam Traps
1. **Using `AND` Instead of `OR`:** `WHERE Salary = (MAX) AND Salary = (MIN)` almost always returns **0 rows**! Always use **`OR`** or **`IN (... UNION ...)`**!
2. **Putting `MAX(Salary)` Directly in `WHERE` Without a Subquery:** Causes an immediate SQL syntax error (`Invalid use of group function`).
3. **Forgetting `CREATE VIEW <name> AS`:** Writing only a plain `SELECT` query misses the explicit requirement to **create a SQL view**!
