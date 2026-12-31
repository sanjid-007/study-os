---
id: blri-2023-q9
title: Primary Key and Foreign Key in DBMS with SQL Example
track: ict
trackLabel: ICT & Computer
subject: dbms-sql
subjectLabel: DBMS & SQL
topic: Relational Keys & Referential Integrity
itemType: written
category: previous-year
difficulty: easy
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Primary Key (PK) uniquely identifies every row inside its own table—it must be UNIQUE and NOT NULL, and each table can have at most ONE primary key.\n2. A Foreign Key (FK) is a column in a child table referencing the Primary Key (or UNIQUE key) of a parent table to link tables and enforce Referential Integrity.\n3. Unlike a Primary Key, a Foreign Key CAN hold duplicate values and NULLs (unless constrained), and a single table can have multiple Foreign Keys."
memoryHook: "Primary Key = your unique Passport Number inside your home country; Foreign Key = that same Passport Number written inside a hotel's guest book abroad—pointing straight back to your official passport record!"
tags:
  - primary-key
  - foreign-key
  - referential-integrity
  - sql
  - dbms
  - blri
  - written
---

## Problem Statement

What are a **Primary Key** and a **Foreign Key** in a relational database? Explain both with a concrete two-table example and SQL definitions.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Connected Office Ledgers:** Imagine a company keeps two clean notebooks:
1. **Department Directory (Parent Notebook):** Lists every official department with a unique code (`D10 = IT`, `D20 = HR`, `D30 = Finance`). Two departments can NEVER share `D10`, and no department can leave its code blank!
2. **Employee Roster (Child Notebook):** Lists every employee with their own unique `EmpID` (`E101`, `E102`, `E103`), Name, and a `DeptCode` column showing which department they work in.

**Scene 2 -- How the Link Stops Typos Cold:** Look at the `DeptCode` column in the Employee Roster:
- Both Rahim (`E101`) and Salma (`E102`) work in `D10`—so `D10` is **allowed to repeat** in the Employee Roster!
- A brand-new trainee (`E104`) who hasn't been assigned a department yet can temporarily leave `DeptCode` **blank**.
- **The Ironclad Guard Rule:** If a clerk accidentally tries to assign Karim (`E103`) to department `D99`—which does NOT exist in the Department Directory—the office manager blocks the entry immediately! Every valid `DeptCode` written in the Employee Roster *must* point to a real department in the Department Directory!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Unique, never-blank `DeptCode` in Department Directory (`EmpID` in Employee Roster) | **Primary Key (PK)** — enforces **Entity Integrity** (`UNIQUE` + `NOT NULL`). |
| `DeptCode` column inside the Employee Roster pointing back to Department Directory | **Foreign Key (FK)** — links child table to parent table. |
| Blocking fake department `D99` from being saved | **Referential Integrity Constraint** (`FOREIGN KEY ... REFERENCES`). |
| Both Rahim and Salma sharing `DeptCode = D10` | **Duplicates Allowed in FK** (models a **1-to-Many** relationship). |
| New trainee temporarily leaving `DeptCode` blank | **`NULL` Allowed in FK** (unless declared `NOT NULL`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Primary Key (PK)
- A **Primary Key** is a column (or minimal set of columns) that **uniquely identifies every record (tuple)** in a table.
- **Rules (Entity Integrity):**
  - Every value must be **UNIQUE** (no duplicates).
  - No value can be **`NULL`**.
  - A table can have **only ONE** Primary Key (though it may be composite, spanning 2+ columns).

### 2. Foreign Key (FK)
- A **Foreign Key** is a column (or set of columns) in a **child (referencing) table** whose values must either match an existing **Primary Key** (or `UNIQUE` key) in a **parent (referenced) table**, or be `NULL`.
- **Rules (Referential Integrity):**
  - Prevents **orphan records** (e.g., an employee pointing to a nonexistent department).
  - **Duplicates are allowed** (many employees can belong to the same department).
  - **`NULL` is allowed** by default (unless `NOT NULL` is added).
  - A table can have **multiple** Foreign Keys referencing multiple parent tables.

### Concrete Two-Table Example & SQL Code

```sql
-- Parent Table
CREATE TABLE Department (
    Dept_ID   VARCHAR(10) PRIMARY KEY,   -- Primary Key (UNIQUE + NOT NULL)
    Dept_Name VARCHAR(50) NOT NULL
);

-- Child Table
CREATE TABLE Employee (
    Emp_ID   INT PRIMARY KEY,            -- Primary Key of Employee
    Emp_Name VARCHAR(50) NOT NULL,
    Dept_ID  VARCHAR(10),                -- Foreign Key referencing Department
    FOREIGN KEY (Dept_ID) REFERENCES Department(Dept_ID)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);
```

#### Sample Data Visualizing the Relationship

**`Department` (Parent Table):**
| `Dept_ID` **(PK)** | `Dept_Name` |
|---|---|
| `D10` | IT |
| `D20` | Finance |

**`Employee` (Child Table):**
| `Emp_ID` **(PK)** | `Emp_Name` | `Dept_ID` **(FK -> `Department.Dept_ID`)** |
|---|---|---|
| `101` | Rahim | `D10` *(valid)* |
| `102` | Salma | `D10` *(valid — duplicates allowed in FK!)* |
| `103` | Karim | `NULL` *(valid — unassigned trainee)* |
| ~~`104`~~ | ~~Nadia~~ | ~~`D99`~~ *(REJECTED — `D99` does not exist in `Department`!)* |

### Quick Comparison Table

| Property | Primary Key (PK) | Foreign Key (FK) |
|---|---|---|
| **Purpose** | Uniquely identifies rows in its **own** table | Links rows across **two tables** (parent-child) |
| **Integrity Enforced** | **Entity Integrity** | **Referential Integrity** |
| **Duplicate Values?** | **No** (strictly unique) | **Yes** (allowed) |
| **`NULL` Values?** | **No** (strictly `NOT NULL`) | **Yes** (allowed unless `NOT NULL` specified) |
| **Max Count per Table** | **1** | **Multiple** |

### Why This Works & Why Not

- **Why Foreign Keys protect data quality automatically at the DB engine level:** Even if ten different web apps or scripts write to the database, the DBMS itself rejects invalid `Dept_ID = 'D99'` inserts and stops accidental deletion of `Department D10` while employees still belong to it (`ON DELETE RESTRICT`)—or cleanly updates/nullifies children (`ON DELETE CASCADE` / `SET NULL`).
- **Why a Foreign Key does NOT always have to point to a Primary Key:** In standard SQL, a Foreign Key can reference either a **`PRIMARY KEY`** OR any **`UNIQUE`** constraint column in the parent table (though referencing the Primary Key is the best practice).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Primary Key** (`UNIQUE` + `NOT NULL`, 1 per table, Entity Integrity) and **Foreign Key** (references parent PK, allows duplicates & `NULL`, multiple per table, Referential Integrity).
2. Draw the two sample tables (`Department` + `Employee`) with an arrow from `Employee.Dept_ID (FK)` -> `Department.Dept_ID (PK)`.
3. Write the clean 10-line `CREATE TABLE` SQL showing `PRIMARY KEY` and `FOREIGN KEY (...) REFERENCES ...`.
4. Add a compact 5-row Comparison Table.

### High-Yield Exam Traps
1. **Saying "Foreign Keys Cannot Be NULL or Duplicate":** False! FKs *commonly* have duplicate values (many employees in one department) and *can* be `NULL` (optional relationship) unless explicitly restricted!
2. **Writing `FOREIGN KEY` Without `REFERENCES`:** Always specify the parent table and column: `FOREIGN KEY (Dept_ID) REFERENCES Department(Dept_ID)`.
3. **Thinking a Table Can Only Have One Foreign Key:** A single table (like `Order` referencing `Customer`, `Product`, and `Branch`) can have **many** Foreign Keys, even though it has only **one** Primary Key!
