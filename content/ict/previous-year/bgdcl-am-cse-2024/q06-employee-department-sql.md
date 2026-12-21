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
quickSummary: "1. Query (i): Use a Self-Join (JOIN employees r ON e.salary = r.salary AND e.job <> r.job WHERE r.name = 'Rahim') -- safer than scalar '=' subqueries if multiple Rahims exist.\n2. Query (ii): Compare each employee's average pay against the company average via GROUP BY emp_id, name HAVING AVG(salary) > (SELECT AVG(salary) FROM employees); for 1-row-per-employee tables, WHERE salary > (SELECT AVG(salary) FROM employees) works directly.\n3. Never put AVG() directly inside WHERE -- WHERE filters raw rows before grouping, whereas HAVING filters grouped aggregates after GROUP BY."
memoryHook: "Open two copies of the exact same payroll binder to match Rahim's pay with a different job title; then write the company average on a yellow sticky note and check each staff member's grouped average ONLY AFTER bundling their pay slips together!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Copies of the Same Payroll Binder.** Imagine an HR manager handing a senior clerk a printed company payroll binder listing every worker's badge number, name, job title, and paycheck amount, along with two tricky requests. First: *"Find anyone who earns the exact same salary as Rahim, yet holds a different job title."* Instead of frantically flipping back and forth inside one binder, the clerk opens **two identical copies** side by side. On Copy 1, she puts her left finger on Rahim's entry (`50,000`, `Analyst`). With her right finger, she scans every person in Copy 2 and checks two rules together: does their pay match Rahim's pay, AND is their job title different from Rahim's? Notice two neat wins: Rahim never accidentally matches himself (his job matches his own!), and even if two separate employees happen to be named Rahim, holding two copies side by side checks both cleanly without ever getting stuck.

**Scene 2: The Yellow Sticky Note Benchmark.** Next, the manager asks: *"List every worker whose personal average salary beats the whole company's average salary."* First, the clerk adds up every salary line in the entire binder, divides by the total count, and jots that single company-wide number -- say `55,000` -- onto a bright yellow sticky note stuck to her desk.

**Scene 3: Why Bundling Must Happen Before Comparing.** A brand-new intern tries to save time by scanning individual paycheck lines and checking each single slip against the yellow sticky note before grouping them -- and immediately gets nonsense! What if Nadia earned `45,000` in one entry and `75,000` in another? Her personal average is `60,000` (which beats `55,000`), even though her first slip alone was below it. So the senior clerk enforces strict order: first bundle every worker's slips together by their unique **badge number and name** (so two unrelated people named Karim never get mixed into one pile), compute each worker's personal average, and **only after bundling** compare that personal average against the yellow sticky note!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two identical copies of the payroll binder side by side | **SQL Self-Join** (`FROM employees e JOIN employees r`) aliasing one table twice |
| Left finger on Rahim (`r`), right finger scanning coworkers (`e`) | **Join Predicate + Filter:** `ON e.salary = r.salary AND e.job <> r.job WHERE r.name = 'Rahim'` |
| Yellow sticky note holding one company-wide average | **Scalar Subquery:** `(SELECT AVG(salary) FROM employees)` |
| Bundling pay slips by unique badge number and name | **`GROUP BY emp_id, name`** (prevents merging homonymous employees) |
| Filtering raw individual pay slips before bundling | **`WHERE` Clause** (evaluates row-by-row before aggregation; forbids `AVG()`) |
| Checking each worker's bundled average against the sticky note | **`HAVING` Clause** (`HAVING AVG(salary) > (...)`) filtering groups after `GROUP BY` |
| Avoiding duplicate names if two Rahims match the same coworker | **`SELECT DISTINCT e.name`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Sample Schema & Concrete Dataset

Assume `employees(emp_id, name, job, salary, dept_id)` (linked to `departments(dept_id, dept_name)` via `dept_id`):

| `emp_id` | `name` | `job` | `salary` | `dept_id` |
|---|---|---|---|---|
| `101` | Rahim | Analyst | `50000` | `10` |
| `102` | Karim | Analyst | `50000` | `10` |
| `103` | Nadia | Developer | `50000` | `20` |
| `104` | Tariq | Manager | `70000` | `20` |

---

### Query (i): Same Salary as `'Rahim'`, Different Job From `'Rahim'`

#### Recommended Solution A: Self-Join *(Safest for any dataset)*
```sql
SELECT DISTINCT e.name
FROM employees e
JOIN employees r
  ON e.salary = r.salary
 AND e.job <> r.job
WHERE r.name = 'Rahim';
```

#### Alternative Solution B: Scalar Subqueries *(Valid when `'Rahim'` is unique)*
```sql
SELECT name
FROM employees
WHERE salary = (SELECT salary FROM employees WHERE name = 'Rahim')
  AND job <> (SELECT job FROM employees WHERE name = 'Rahim');
```

#### Step-by-Step Join Dry Run for Query (i)

Filtering `r.name = 'Rahim'` fixes `r = (101, 'Rahim', 'Analyst', 50000, 10)`. Now pair `r` with every row `e`:

| `e.emp_id` | `e.name` | `e.job` | `e.salary` | `e.salary = r.salary`? | `e.job <> r.job`? | Kept? |
|---|---|---|---|---|---|---|
| `101` | Rahim | Analyst | `50000` | True (`50000 = 50000`) | False (`Analyst = Analyst`) | No |
| `102` | Karim | Analyst | `50000` | True (`50000 = 50000`) | False (`Analyst = Analyst`) | No |
| `103` | **Nadia** | **Developer** | **`50000`** | **True** | **True** (`Developer <> Analyst`) | **YES** |
| `104` | Tariq | Manager | `70000` | False (`70000 <> 50000`) | True | No |

**Output of Query (i):**

| `name` |
|---|
| `Nadia` |

---

### Query (ii): Employee Whose Average Salary Exceeds the Company's Average Salary

#### Case A: Multiple Payroll/Salary Rows Per Employee *(Exact match for "employee's average salary")*
```sql
SELECT name
FROM employees
GROUP BY emp_id, name
HAVING AVG(salary) > (SELECT AVG(salary) FROM employees);
```

*(If the schema only has `(name, salary)` without `emp_id`, write `GROUP BY name` -- otherwise always include `emp_id` so two distinct employees sharing the same name are never merged.)*

#### Case B: One Row Per Employee *(Where an employee's average salary equals their single `salary`)*
```sql
SELECT name
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

#### Step-by-Step Aggregate Dry Run for Query (ii)

Suppose `employees` holds multiple pay entries (e.g., salary history / project stipends):

| `emp_id` | `name` | `salary` |
|---|---|---|
| `101` | Rahim | `50000` |
| `101` | Rahim | `50000` |
| `103` | Nadia | `45000` |
| `103` | Nadia | `75000` |
| `104` | Tariq | `70000` |

1. **Scalar Subquery (Company Average):**
   $$\text{Company AVG} = \frac{50000 + 50000 + 45000 + 75000 + 70000}{5} = \frac{290000}{5} = 58{,}000$$
2. **`GROUP BY emp_id, name` + `HAVING AVG(salary) > 58000`:**

| `emp_id` | `name` | Employee `AVG(salary)` | `> 58000`? | Kept? |
|---|---|---|---|---|
| `101` | Rahim | `(50000 + 50000) / 2 = 50000` | False | No |
| `103` | **Nadia** | `(45000 + 75000) / 2 = 60000` | **True** | **YES** |
| `104` | **Tariq** | `70000 / 1 = 70000` | **True** | **YES** |

**Output of Query (ii):**

| `name` |
|---|
| `Nadia` |
| `Tariq` |

*(And on the 4-row single-entry table earlier, Company AVG = `55000`, so both Case A and Case B return **`Tariq`** (`70000 > 55000`)!)*

### SQL Logical Execution Order (Why `WHERE` vs. `HAVING` Matters)

```text
1. FROM / JOIN   --> Gather and pair candidate rows
2. WHERE         --> Filter individual raw rows (aggregates NOT computed yet!)
3. GROUP BY      --> Collapse rows into per-employee groups
4. HAVING        --> Filter groups using aggregates like AVG(salary), COUNT(*)
5. SELECT        --> Project requested columns (e.g., name)
6. DISTINCT      --> Remove duplicate output rows
```

### Why This Works & Why Not

- **Why Self-Join beats scalar `=` subqueries for Query (i):** If two employees are named `'Rahim'` (say Rahim-1 in Finance earning `50,000` and Rahim-2 in IT earning `65,000`), `WHERE salary = (SELECT salary FROM employees WHERE name = 'Rahim')` **crashes at runtime** with *"Subquery returns more than 1 row."* Even changing `=` to `IN` creates a subtle bug: someone could match Rahim-1's salary while merely differing from Rahim-2's job! The Self-Join binds **the exact same `r` row** for both `e.salary = r.salary` and `e.job <> r.job` cleanly!
- **Why `WHERE AVG(salary) > ...` is strictly illegal SQL:** Because `WHERE` executes in Step 2 *before* `GROUP BY` (Step 3), the database engine has not yet formed groups or computed `AVG(salary)`. Putting an aggregate function directly in `WHERE` throws a syntax/semantic error in every ANSI SQL engine (PostgreSQL, MySQL, Oracle, SQL Server).
- **Why grouping by `emp_id, name` beats `GROUP BY name`:** Grouping by `name` alone silently averages two unrelated employees named `'Rahim'` into one combined fake person. Including the primary key `emp_id` guarantees 1-to-1 employee identity (and satisfies strict SQL `ONLY_FULL_GROUP_BY` rules).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. For **(i)**, write the clean **Self-Join** (`JOIN employees r ON e.salary = r.salary AND e.job <> r.job WHERE r.name = 'Rahim'`) with `SELECT DISTINCT e.name`, and optionally note the scalar subquery version as an alternative.
2. For **(ii)**, write `GROUP BY emp_id, name HAVING AVG(salary) > (SELECT AVG(salary) FROM employees)` and add a 1-line note showing the single-row-per-employee equivalent (`WHERE salary > (SELECT AVG(salary) FROM employees)`).
3. Include a tiny 3-to-4 row sample table showing the exact output to prove your logic is airtight.

### High-Yield Traps to Avoid
1. **Putting `AVG()` Inside `WHERE`:** Writing `WHERE AVG(salary) > ...` is an instant exam penalty -- always place aggregate filters in **`HAVING`** (or put the aggregate inside a **scalar subquery** on the right-hand side of `>`).
2. **Wrong Operator for "Not Equal":** In standard ANSI SQL, use `<>` (or `!=`); avoid `==` (C/Java syntax) or `NOT =`.
3. **Forgetting Quotes Around String Literals:** Always wrap `'Rahim'` in single quotes (`'Rahim'`), NOT double quotes (`"Rahim"` is treated as a column identifier in ANSI SQL / PostgreSQL!).
