---
id: bcs45-gen-ict-q05b
title: Why a Primary Key Is Used in a Database (With Table Example)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Keys, Entity Integrity & Relational Design
itemType: written
category: previous-year
examSlug: bcs-45-general-ict-2024
examInstitute: 45th BCS General (BPSC)
examPost: Written ICT
examYear: 2024
examAuthority: BPSC
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "A Primary Key (PK) is a column (or minimal set of columns) that enforces Entity Integrity by uniquely identifying every single row in a relational database table with two strict rules: UNIQUE (no duplicates) and NOT NULL (no empty values).\nIt prevents duplicate records, disambiguates people who share identical names, enables Foreign Key relationships across tables, and lets the DBMS build an automatic index for ultra-fast row lookups."
memoryHook: "Two students named 'Kamrul' can sit in the same classroom, so Name fails as an ID -- Roll Number (Primary Key) acts like a National ID card: strictly UNIQUE, never NULL, and links all other tables!"
version: 1
tags:
  - dbms
  - primary-key
  - entity-integrity
  - foreign-key
  - relational-database
  - bcs-45-general
  - bpsc
  - written
---

## Problem Statement

Why is a **Primary Key** used in a relational database? Explain its properties and benefits with a **table example**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine a university registrar calling out: *"Update Kamrul's exam score to 95!"* — only to discover **two different students named `Kamrul`** sitting in the class (one from Khulna, one from Dhaka)! Without a guaranteed unique ID, you risk editing the wrong student's transcript or deleting both records by mistake.

Assigning every student an official **Roll Number** (`1001`, `1002`, `1003`) solves every ambiguity immediately: no two students ever share a Roll Number, nobody can enroll without one, and every library card, exam result sheet, and hostel ledger can simply reference `Roll = 1001`. In a database, that official identifier is the **Primary Key**!

## Worked Table Example

Consider the `Students` table below:

| `Roll` *(Primary Key)* | `Name` | `City` |
|---|---|---|
| **`1001`** | Kamrul | Khulna |
| **`1002`** | Rokib | Khulna |
| **`1003`** | Kamrul | Dhaka |

- Can `Name` be the Primary Key? **No** — `"Kamrul"` repeats in rows `1001` and `1003`.
- Can `City` be the Primary Key? **No** — `"Khulna"` repeats in rows `1001` and `1002`.
- Can **`Roll`** be the Primary Key? **Yes!** Every value (`1001`, `1002`, `1003`) is strictly unique and non-null, cleanly distinguishing `Kamrul (1001)` from `Kamrul (1003)`.

```sql
CREATE TABLE Students (
    Roll INT PRIMARY KEY,        -- Enforces UNIQUE + NOT NULL automatically
    Name VARCHAR(50) NOT NULL,
    City VARCHAR(50)
);
```

## Five Core Reasons a Primary Key Is Used

1. **Unique Row Identification (Entity Integrity):** Guarantees every record (tuple) in a table can be pinpointed unambiguously during `SELECT`, `UPDATE`, and `DELETE` operations.
2. **Prevents Duplicate & Incomplete Records:** Automatically enforces **`UNIQUE`** (rejects duplicate keys) and **`NOT NULL`** (rejects missing identifiers), protecting data quality at the database level.
3. **Establishes Table Relationships (Foreign Key Linkage):** Acts as the anchor referenced by **Foreign Keys** in child tables (e.g., `ExamResults.StudentRoll -> Students.Roll`), enabling normalized relational joins and **Referential Integrity**.
4. **Fast Query Performance (Automatic Indexing):** Nearly all RDBMS engines (PostgreSQL, MySQL/InnoDB, SQL Server, Oracle) automatically build a **B+ Tree index** (often clustered) on the Primary Key, turning row lookups from slow $O(N)$ full-table scans into fast $O(\log N)$ seeks.
5. **Data Consistency & Safe Updates:** Ensures updating or deleting one student (`WHERE Roll = 1001`) modifies **exactly one row** without collateral damage.

## Golden Rules of a Primary Key

- A table can have **at most ONE** Primary Key (though it may be a **Composite Primary Key** spanning multiple columns, e.g., `(OrderID, ProductID)`).
- Primary Key values must be **UNIQUE** (no repeats) and **NOT NULL** (never empty).
- Primary Key values should be **immutable/stable** — once linked to child tables via Foreign Keys, changing a PK value risks cascading integrity violations unless `ON UPDATE CASCADE` is configured.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Define Primary Key (`UNIQUE + NOT NULL` minimal identifier), draw the 3-row `Students(Roll, Name, City)` table illustrating why `Name` and `City` fail while `Roll` succeeds, list the 5 benefits, and state the 3 golden rules.
- **Classic MCQ Trap #1 (`PRIMARY KEY` vs. `UNIQUE` Constraint):** A table can have **only ONE `PRIMARY KEY`** (which forbids `NULL`), whereas it can have **multiple `UNIQUE` constraints** (and SQL standard allows `NULL` in a `UNIQUE` column!).
- **Classic MCQ Trap #2 (Entity vs. Referential Integrity):** **Primary Key (`NOT NULL` + `UNIQUE`)** enforces **Entity Integrity**, whereas **Foreign Key** enforces **Referential Integrity**!
