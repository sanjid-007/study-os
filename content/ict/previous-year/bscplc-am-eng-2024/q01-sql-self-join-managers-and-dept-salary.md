---
id: bscplc-2024-q1
title: SQL Queries -- Manager Names via Self-Join & Department Total Salary Descending
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Self-Join, Multi-Key Join & GROUP BY Aggregation
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Part (a) asks for manager NAMES (not Manager_ID!) -- since every manager is also an employee in EMPLOYEES, you MUST self-join EMPLOYEES (e) to EMPLOYEES (m) on e.Manager_ID = m.Emp_ID (use LEFT JOIN to keep the top boss too).\n2. Part (b) sums salary per department sorted descending: GROUP BY Dept_ID, Dept_Name and ORDER BY Total_Salary DESC.\n3. Critical trap in Part (b): because DEPARTMENTS already has one row per Emp_ID, joining DEPARTMENTS to EMPLOYEES ONLY on Dept_ID creates an N x N Cartesian explosion that inflates SUM(Salary) -- join on BOTH Emp_ID and Dept_ID (or aggregate DEPARTMENTS directly)!"
memoryHook: "Looking up your boss's NAME means opening TWO copies of the same staff directory side by side (Self-Join) -- and never multiply a department's payroll by itself with a sloppy Dept_ID-only join!"
version: 1
tags:
  - dbms
  - sql
  - self-join
  - group-by
  - order-by
  - bscplc
  - buet
  - written
---

## Problem Statement

Consider the following relational database schema:
- `EMPLOYEES (Emp_ID, Emp_Name, Manager_ID, Dept_ID)`
- `DEPARTMENTS (Dept_ID, Salary, Dept_Name, Emp_ID)`

Write SQL queries for the following:
- **(a)** Find out the **names of the manager** for each employee.
- **(b)** Sort the employees' **total salary of each department** based on salary in **descending order**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Looking Up Your Boss's Name in One Staff Book (Part a).** Imagine an office staff directory where every row lists an employee's badge number (`Emp_ID`), their name (`Emp_Name`), and **only their manager's badge number** (`Manager_ID`) -- NOT their manager's name!
- Row 1: `Badge 10 | Rahim | Boss Badge: NULL` (the CEO!)
- Row 2: `Badge 20 | Karim | Boss Badge: 10`
- Row 3: `Badge 30 | Nadia | Boss Badge: 20`

If someone asks, *"What is the **name** of Karim's manager?"*, reading `10` is NOT a name! To find out who badge `10` is, you place **two photocopies of the exact same staff directory side by side**: on the **left copy (Employee copy)** you read Karim's `Boss Badge = 10`, and on the **right copy (Manager copy)** you scan for `Badge = 10` and read **`Rahim`**! And using a polite "keep everyone on the left" match ensures even CEO Rahim appears (with `NULL` as his manager) instead of vanishing!

**Scene 2: Summing Payroll Without Accidentally Multiplying It (Part b).** Now open the **Departments Payroll Ledger**, where each row already lists a department (`Dept_ID`, `Dept_Name`), an employee (`Emp_ID`), and that employee's `Salary`.
- Suppose the **IT Department** has 2 staff: Rahim (`60,000`) and Karim (`40,000`). True IT total = **`100,000`**.
- **Watch the deadly mistake!** If a junior clerk matches every IT row in the Payroll Ledger with *every* IT row in the Staff Directory matching *only* `Dept_ID`, Rahim gets paired with BOTH Rahim and Karim, and Karim gets paired with BOTH Rahim and Karim -- doubling the IT payroll to **`200,000`**!
- **The clean fix:** Match each payroll row to the **exact same person** (`Emp_ID` AND `Dept_ID`), or simply group the Payroll Ledger directly by department, sum the salaries, and rank the highest-paying department at the very top!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact SQL Concept & Syntax |
|---|---|
| Two photocopies of the same Staff Directory side by side | **SQL Self-Join**: `EMPLOYEES e LEFT JOIN EMPLOYEES m ON e.Manager_ID = m.Emp_ID` |
| Keeping CEO Rahim even with no boss (`NULL`) | **`LEFT JOIN`** (preserves unmatched left rows vs. `INNER JOIN` which drops top-level rows) |
| Matching only `Dept_ID` and doubling IT payroll | **Many-to-Many Join Fan-Out (Cartesian Explosion)** inflating `SUM()` |
| Matching on exact person (`D.Emp_ID = E.Emp_ID`) | **Composite / 1-to-1 Join Key** preserving exact row granularity |
| Grouping payroll by department & ranking highest first | `GROUP BY D.Dept_ID, D.Dept_Name` + `ORDER BY Total_Salary DESC` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Solution to Part (a): Manager Name for Each Employee (Self-Join)

```sql
SELECT
    e.Emp_ID,
    e.Emp_Name AS Employee_Name,
    m.Emp_Name AS Manager_Name
FROM EMPLOYEES AS e
LEFT JOIN EMPLOYEES AS m
    ON e.Manager_ID = m.Emp_ID;
```

*(Note: Use `INNER JOIN` instead of `LEFT JOIN` only if the question explicitly excludes employees without a manager such as the CEO.)*

#### Dry-Run Trace for Part (a)

**Sample `EMPLOYEES` Table:**

| Emp_ID | Emp_Name | Manager_ID | Dept_ID |
|---|---|---|---|
| `10` | `Rahim` | `NULL` | `1` |
| `20` | `Karim` | `10` | `1` |
| `30` | `Nadia` | `20` | `2` |

**Result of Self-Join (`e.Manager_ID = m.Emp_ID`):**

| Emp_ID | Employee_Name | Manager_Name |
|---|---|---|
| `10` | `Rahim` | `NULL` |
| `20` | `Karim` | `Rahim` |
| `30` | `Nadia` | `Karim` |

---

### Solution to Part (b): Total Salary per Department in Descending Order

Because `DEPARTMENTS(Dept_ID, Salary, Dept_Name, Emp_ID)` holds one row per employee-department assignment:

#### Approach 1 (Safe Join With Exact Employee Match -- Best When Verifying Active Employees)
```sql
SELECT
    D.Dept_ID,
    D.Dept_Name,
    SUM(D.Salary) AS Total_Salary
FROM DEPARTMENTS AS D
INNER JOIN EMPLOYEES AS E
    ON D.Emp_ID = E.Emp_ID AND D.Dept_ID = E.Dept_ID
GROUP BY D.Dept_ID, D.Dept_Name
ORDER BY Total_Salary DESC;
```

#### Approach 2 (Direct Aggregation on `DEPARTMENTS` -- Cleanest If All Rows Are Valid Employees)
```sql
SELECT
    Dept_ID,
    Dept_Name,
    SUM(Salary) AS Total_Salary
FROM DEPARTMENTS
GROUP BY Dept_ID, Dept_Name
ORDER BY Total_Salary DESC;
```

#### Concrete Proof: Why Joining Only on `D.Dept_ID = E.Dept_ID` Fails!

Suppose `DEPARTMENTS` has:
- `(Dept_ID=1, Salary=60000, Dept_Name='IT', Emp_ID=10)`
- `(Dept_ID=1, Salary=40000, Dept_Name='IT', Emp_ID=20)`
- `(Dept_ID=2, Salary=55000, Dept_Name='HR', Emp_ID=30)`

| Join Condition | Joined Rows for Dept 1 (IT) | `SUM(D.Salary)` for IT | Correct? |
|---|---|---|---|
| `ON D.Dept_ID = E.Dept_ID` *(Wrong!)* | **4 rows** (`10-10, 10-20, 20-10, 20-20`) | `200,000` (2x inflated!) | **NO!** |
| `ON D.Emp_ID = E.Emp_ID AND D.Dept_ID = E.Dept_ID` | **2 rows** (`10-10, 20-20`) | **`100,000`** | **YES!** |

**Correct Sorted Output:**

| Dept_ID | Dept_Name | Total_Salary |
|---|---|---|
| `1` | `IT` | `100000` |
| `2` | `HR` | `55000` |

### Why This Works & Why Not

- **Why `SELECT Manager_ID FROM EMPLOYEES` fails Part (a):** The prompt explicitly asks for the **names** of the manager for **each employee** -- returning raw numeric `Manager_ID`s gives neither the employee's name nor the manager's name! A **self-join** is the canonical relational pattern for hierarchical `Emp_ID <-> Manager_ID` tables.
- **Why grouping by BOTH `Dept_ID` and `Dept_Name` matters:** In strict SQL (ANSI SQL / PostgreSQL / MySQL `ONLY_FULL_GROUP_BY`), every non-aggregated column in `SELECT` (`Dept_ID`, `Dept_Name`) must also appear in `GROUP BY`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. For **(a)**, write a clean **SELF JOIN** aliasing `EMPLOYEES` as `e` (employee) and `m` (manager), matching `e.Manager_ID = m.Emp_ID` with `LEFT JOIN`.
2. For **(b)**, group by `D.Dept_ID, D.Dept_Name`, aggregate `SUM(D.Salary) AS Total_Salary`, join safely on `D.Emp_ID = E.Emp_ID AND D.Dept_ID = E.Dept_ID` (preventing fan-out!), and sort with `ORDER BY Total_Salary DESC`.
3. Always use `DESC` explicitly because SQL `ORDER BY` defaults to ascending (`ASC`).

### High-Yield Traps to Avoid
1. **Returning `Manager_ID` Instead of Manager's Name in Part (a):** Always read the word **"names"** carefully -- you MUST self-join `EMPLOYEES` to map `Manager_ID` back to `m.Emp_Name`!
2. **Joining on `Dept_ID` Alone in Part (b):** When a department has $k$ employees in both tables, `ON D.Dept_ID = E.Dept_ID` creates $k^2$ rows and multiplies `SUM(Salary)` by $k$! Always include `D.Emp_ID = E.Emp_ID` (or aggregate `DEPARTMENTS` directly).
3. **Forgetting `DESC`:** Writing `ORDER BY Total_Salary;` sorts smallest-to-largest (`ASC`) by default -- always append `DESC`.
