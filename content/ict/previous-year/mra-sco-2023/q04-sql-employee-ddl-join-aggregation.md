---
id: mra-sco-2023-q4
title: SQL DDL & Queries for Employee and Employee_Info Tables
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL DDL (CREATE TABLE), JOIN, Aggregation & Date Filtering
category: previous-year
itemType: written
difficulty: medium
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Create Employee(ID PK, First_name, Last_name, Joining_date, Salary) and Employee_Info(Emp_ID PK/FK -> Employee.ID, Designation) with valid SQL DDL.
  Join Employee e JOIN Employee_Info ei ON e.ID = ei.Emp_ID with GROUP BY ei.Designation for MIN/MAX/AVG salary, and filter WHERE Joining_date < '2023-02-01' for employees who joined before February 2023.
memoryHook: "Foreign key links Emp_ID -> Employee(ID); always prefix columns with the RIGHT table alias (ei.Designation, NOT e.Designation!), and 'before Feb 2023' = < '2023-02-01'!"
tags:
  - sql
  - ddl
  - join
  - group-by
  - date-filter
  - dbms
---

## Problem Statement

Given the following two relational schemas:
- `Employee(ID, First_name, Last_name, Joining_date, Salary)`
- `Employee_Info(Emp_ID, Designation)`

Write SQL statements for:
**(i)** Create both tables with appropriate primary and foreign keys.  
**(ii)** Show designation/department-wise minimum, maximum, and average salary of employees.  
**(iii)** Show all details of employees who joined **before February 2023**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an HR manager setting up two linked filing folders for a brand-new office:

1. **Folder 1 (`Employee`)** stores each worker's unique Badge ID, First Name, Last Name, Start Date, and Monthly Salary.
2. **Folder 2 (`Employee_Info`)** stores the worker's Badge ID (linked straight back to Folder 1 so nobody invents a fake ghost employee!) and their Job Role/Group (`Designation`).

Now the director asks two quick questions:
- **Question A:** *"Staple both folders together by matching Badge IDs, stack people by their `Designation` group, and calculate the lowest, highest, and average salary for each group!"*
- **Question B:** *"Pull out every employee whose Start Date was strictly earlier than February 1, 2023!"*

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Setting up both folders with strict column types & Badge ID link | **SQL DDL (`CREATE TABLE`, `PRIMARY KEY`, `FOREIGN KEY`)** |
| Stapling both folders by Badge ID | **`INNER JOIN Employee_Info ei ON e.ID = ei.Emp_ID`** |
| Stacking by group & finding lowest/highest/average salary | **`GROUP BY ei.Designation`** + **`MIN()`, `MAX()`, `AVG()`** |
| Strictly earlier than Feb 1, 2023 | **`WHERE Joining_date < '2023-02-01'`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (i) Create Both Tables (Clean Valid SQL DDL)
```sql
CREATE TABLE Employee (
    ID INT PRIMARY KEY,
    First_name VARCHAR(50) NOT NULL,
    Last_name VARCHAR(50) NOT NULL,
    Joining_date DATE NOT NULL,
    Salary DECIMAL(10, 2) NOT NULL
);

CREATE TABLE Employee_Info (
    Emp_ID INT PRIMARY KEY,
    Designation VARCHAR(50) NOT NULL,
    FOREIGN KEY (Emp_ID) REFERENCES Employee(ID)
);
```

### (ii) Group-Wise (Designation-Wise) Min, Max, and Average Salary
*(Note: The given schema stores `Designation` inside `Employee_Info` rather than a separate `Department` column, so grouping uses `ei.Designation`; if an exam schema replaces `Designation` with `Department`, substitute `ei.Department` directly.)*
```sql
SELECT
    ei.Designation,
    MIN(e.Salary) AS Min_Salary,
    MAX(e.Salary) AS Max_Salary,
    AVG(e.Salary) AS Avg_Salary
FROM Employee e
JOIN Employee_Info ei
  ON e.ID = ei.Emp_ID
GROUP BY ei.Designation;
```

### (iii) Employees Who Joined Before February 2023
```sql
SELECT *
FROM Employee
WHERE Joining_date < '2023-02-01';
```
*(To include their `Designation` as well, join `Employee e LEFT JOIN Employee_Info ei ON e.ID = ei.Emp_ID WHERE e.Joining_date < '2023-02-01';`.)*

### Why This Works & Why Not
- **Why `ei.Designation` (NOT `e.Designation`):** `Designation` lives in **`Employee_Info` (`ei`)**, NOT in `Employee` (`e`)! Writing `e.Designation` throws an **"Unknown column"** error in SQL.
- **Why `< '2023-02-01'` (NOT `<= '2023-02-01'`):** "Before February 2023" means January 31, 2023 or earlier — strictly `< '2023-02-01'`.

## 4. Written Exam Blueprint & Common Traps

1. **Check every comma and parenthesis in `CREATE TABLE`** — never put a closing `);` in the middle of columns!
2. **Match table aliases cleanly:** `e` for `Employee` (`e.ID`, `e.Salary`), `ei` for `Employee_Info` (`ei.Emp_ID`, `ei.Designation`).
3. **Use ISO date format `'YYYY-MM-DD'`** (`'2023-02-01'`) — works cleanly across MySQL, PostgreSQL, and SQL Server.
