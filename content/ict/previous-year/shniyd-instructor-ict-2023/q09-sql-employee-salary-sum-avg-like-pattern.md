---
id: shniyd-2023-q9
title: SQL Queries on Employee Salary — SUM, AVG & LIKE Pattern (2nd Letter 'a')
track: ict
trackLabel: ICT & Computer
subject: dbms-sql
subjectLabel: DBMS & SQL
topic: SQL Aggregate Functions & Pattern Matching
itemType: written
category: previous-year
difficulty: easy
examSlug: shniyd-instructor-ict-2023
examInstitute: SHNIYD
examPost: Instructor (ICT)
examYear: 2023
examDate: "2023-05-20"
examAuthority: SHNIYD
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Total Salary: SELECT SUM(Salary) AS Total_Salary FROM Employee;\n2. Average Salary: SELECT AVG(Salary) AS Avg_Salary FROM Employee; (both SUM and AVG automatically skip NULL salary rows).\n3. Names with 2nd letter 'a': SELECT * FROM Employee WHERE Employee_Name LIKE '_a%'; — underscore (_) matches EXACTLY ONE leading character, 'a' matches position 2, and percent (%) matches zero or more remaining characters!"
memoryHook: "In SQL LIKE: Underscore (_) is ONE exact parking spot, Percent (%) is a stretchy accordion of 0-to-many letters—so '_a%' means 'skip 1 letter, require a at spot #2, then anything goes!'"
tags:
  - sql
  - sum-avg
  - like-operator
  - wildcards
  - dbms
  - shniyd
  - written
---

## Problem Statement

Consider an `Employee(Emp_ID, Employee_Name, Department, Salary)` table. Write **SQL queries** to find:
**(a)** The **Sum** of all employee salaries,
**(b)** The **Average** salary of all employees, and
**(c)** All employees whose `Employee_Name` has the letter **`'a'`** as its **2nd character**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Quick Questions from the Payroll Manager:** Imagine Rahim is the payroll officer looking at a company's `Employee` register with `5` workers (`Rahim`, `Salma`, `Karim`, `Nadia`, `Imran`). His boss walks in and asks three quick questions:
1. *"What is our total monthly payroll bill?"* -> Rahim adds every salary in the `Salary` column into one grand total (`SUM`).
2. *"What is the typical (average) salary per worker?"* -> Rahim divides that grand total by the number of workers who have a recorded salary (`AVG`).
3. *"Pull up every employee whose name has the letter `'a'` sitting in the **second slot**!"* -> Rahim puts a tiny magnifying mask **`[any 1 letter] [a] [anything after]`** over every name:
   - `R` **`a`** `him` -> **Match!**
   - `S` **`a`** `lma` -> **Match!**
   - `K` **`a`** `rim` -> **Match!**
   - `N` **`a`** `dia` -> **Match!**
   - `I` **`m`** `ran` -> **No!** (2nd letter is `'m'`, even though `'a'` appears 4th!)

Notice how cleanly that mask works: **one single wildcard slot** before `'a'`, and an **open stretchable tail** after `'a'`!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact SQL Term & What It Does |
|---|---|
| Adding all salaries into one grand total | **`SUM(Salary)`** — SQL aggregate function returning total sum of non-NULL values. |
| Dividing total salary by count of salaried workers | **`AVG(Salary)`** — SQL aggregate function returning arithmetic mean of non-NULL values. |
| Single exact wildcard slot (`[any 1 letter]`) | Underscore wildcard **`_`** inside SQL **`LIKE`** (matches **exact 1** character). |
| Open stretchable tail (`[anything after]`) | Percent wildcard **`%`** inside SQL **`LIKE`** (matches **0 or more** characters). |
| Mask `[any 1 letter][a][anything after]` | Pattern **`'_a%'`** (`WHERE Employee_Name LIKE '_a%'`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Sample `Employee` Table for Verification

| `Emp_ID` | `Employee_Name` | `Department` | `Salary` |
|---:|---|---|---:|
| `101` | `Rahim` | IT | `50000` |
| `102` | `Imran` | HR | `40000` |
| `103` | `Salma` | Finance | `60000` |
| `104` | `Nadia` | IT | `50000` |
| `105` | `Rafi` | HR | `NULL` *(intern)* |

---

### Query (a): Sum of All Salaries

```sql
SELECT SUM(Salary) AS Total_Salary
FROM Employee;
```
- **Dry-Run Output:** `50000 + 40000 + 60000 + 50000 = 200000` *(skips `NULL` safely)*.

---

### Query (b): Average Salary of All Employees

```sql
SELECT AVG(Salary) AS Average_Salary
FROM Employee;
```
- **Dry-Run Output:** `200000 / 4 = 50000.00` *(crucial SQL rule: `AVG` divides by **`4`** non-NULL rows, NOT `5`!)*.

*(Tip: You can also return both together in one query: `SELECT SUM(Salary) AS Total_Salary, AVG(Salary) AS Average_Salary FROM Employee;`)*

---

### Query (c): Employees Whose `Employee_Name` Has `'a'` as the 2nd Letter

```sql
SELECT Emp_ID, Employee_Name, Department, Salary
FROM Employee
WHERE Employee_Name LIKE '_a%';
```
*(Case-insensitive portable version for PostgreSQL/Oracle where `LIKE` is case-sensitive:)*
```sql
SELECT Emp_ID, Employee_Name, Department, Salary
FROM Employee
WHERE LOWER(Employee_Name) LIKE '_a%';
```

- **Dry-Run Output on Sample Table:**
  - `Rahim` -> 2nd char is `'a'` -> **Included**
  - `Imran` -> 2nd char is `'m'` -> Excluded
  - `Salma` -> 2nd char is `'a'` -> **Included**
  - `Nadia` -> 2nd char is `'a'` -> **Included**
  - `Rafi` -> 2nd char is `'a'` -> **Included**

### Quick Reference of Classic Exam `LIKE` Patterns

| Requirement | SQL `LIKE` Pattern | Matches Example |
|---|---|---|
| Starts with `'a'` | `'a%'` | `Anis`, `Alif` |
| Ends with `'a'` | `'%a'` | `Salma`, `Nadia` |
| Contains `'a'` anywhere | `'%a%'` | `Imran`, `Rahim` |
| **2nd letter is `'a'`** | **`'_a%'`** | **`Rahim`, `Salma`, `Rafi`** |
| 3rd letter is `'a'` | `'__a%'` | `Imran`? No (`r`); `Shahin` (`a`!) |
| 2nd-to-last letter is `'a'` | `'%a_'` | `Imran` (`a` before `n`!) |
| Exactly 4 letters starting with `'R'` | `'R___'` | `Rafi` |

### Why This Works & Why Not

- **Why `LIKE '_a%'` works even for a 2-letter name like `"Ma"`:** Because `%` matches **zero** or more characters, `_` matches `'M'`, `'a'` matches `'a'`, and `%` matches `""` (0 characters)!
- **Why `LIKE '%a%'` or `LIKE '*a*'` is WRONG here:**
  - `'%a%'` matches `'a'` at *any* position (including 1st, 4th, or 7th), NOT specifically the 2nd position!
  - `*` and `?` are MS Access/shell glob wildcards—standard ANSI SQL (`MySQL`, `PostgreSQL`, `Oracle`, `SQL Server`) strictly uses **`%`** and **`_`**!
- **Why `AVG(Salary)` ignores `NULL` rows (and how to treat `NULL` as `0` if needed):** Standard SQL aggregates (`SUM`, `AVG`, `COUNT(col)`) ignore `NULL`s so missing values don't artificially drag down the average. If a prompt ever asks to treat `NULL` salaries as `0`, wrap it in `COALESCE`: `SELECT AVG(COALESCE(Salary, 0)) FROM Employee;`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Clearly state the assumed table schema at the top (`Employee(Emp_ID, Employee_Name, Department, Salary)`).
2. Write all three clean SQL queries labeled **(a)**, **(b)**, and **(c)** ending with semicolons `;`.
3. Explicitly note what `_` (exactly 1 character) and `%` (0 or more characters) mean in **`LIKE '_a%'`**.

### High-Yield Exam Traps
1. **Writing `WHERE Employee_Name = '_a%'` Instead of `LIKE`:** Using `=` searches for the literal 3-character name `"_a%"`! Pattern wildcards ONLY work with the **`LIKE`** operator!
2. **Putting Two Underscores (`'__a%'`) for "2nd Letter":** Count carefully! One underscore `_` = 1st letter, then `'a'` = **2nd letter**, then `%` = remaining letters -> **`'_a%'`**!
3. **Writing `AVERAGE(Salary)` Instead of `AVG(Salary)`:** The SQL keyword is strictly **`AVG()`**, never `AVERAGE()`!
