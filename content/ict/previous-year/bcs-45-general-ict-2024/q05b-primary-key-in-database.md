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
quickSummary: "1. A Primary Key (PK) is a column (or minimal composite set of columns) that enforces Entity Integrity by uniquely identifying every row in a table under two ironclad rules: UNIQUE (no duplicates) and NOT NULL (never empty).\n2. It disambiguates identical names, blocks duplicate/incomplete records, anchors Foreign Key relationships across tables (Referential Integrity), and automatically creates an index for fast O(log N) lookups.\n3. Key rules: a table allows at most ONE Primary Key (which forbids NULL), whereas it may have multiple UNIQUE constraints (which allow NULL in standard SQL)."
memoryHook: "When two students named 'Kamrul' sit in the same college sheet, Name fails to pinpoint who won the scholarship -- an official Roll Number (Primary Key: strictly UNIQUE, never NULL) separates them cleanly and links the library and exam ledgers!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Two-Kamrul Mix-Up:** Imagine a college registrar keeping a paper enrollment sheet with three columns: Student Name, Home City, and Final Score. One afternoon, the principal sends a note: "Update Kamrul's score to 95 and mail his gold medal!" The clerk scans the sheet and freezes. Two different students are named Kamrul — one from Khulna and one from Dhaka — and two different students also come from Khulna. Neither Name nor Home City pinpoints one person; guessing risks altering the wrong student's transcript or corrupting both records.

**Scene 2 — The Ironclad Enrollment Number Rule:** To end the chaos forever, the principal sets a strict policy: every student gets one official **Roll Number** (`1001`, `1002`, `1003`). Two unbreakable rules guard that column: **no two students may share the same Roll Number**, and **no student may be listed with a blank Roll Number**. Better still, the registrar keeps every sheet filed inside a numbered quick-index binder by Roll Number so clerks jump straight to `1003` in three seconds instead of scanning ten thousand lines top to bottom.

**Scene 3 — Connecting Every Other Office Safely:** Best of all, the library, hostel, and exam office never re-copy each student's full name and address into every ledger. They simply record `Roll 1001`. Whenever someone checks out a book or wins an award, every department links cleanly back to the exact right Kamrul with zero duplicates, zero missing numbers, and zero broken cross-references.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| College paper enrollment ledger with rows and columns | **Relational Database Table (Relation)** — structured collection of rows (**tuples**) and columns (**attributes**). |
| Official Roll Number column distinguishing every student unambiguously | **Primary Key (PK)** — chosen minimal identifier uniquely identifying every single tuple in a table. |
| Two unbreakable rules: "no duplicates" + "never blank" | **Entity Integrity (`UNIQUE` + `NOT NULL`)** — mandatory database constraints enforced automatically on every Primary Key. |
| Why Student Name ("Kamrul") and Home City ("Khulna") fail as IDs | **Non-Unique Attributes** — columns that allow duplicate values cannot uniquely select a single row during `UPDATE` or `DELETE`. |
| Numbered quick-index binder jumping straight to `1003` without reading 10,000 lines | **Automatic Primary Key Index (B+ Tree)** — accelerates lookups from slow $O(N)$ full-table scans to fast $O(\log N)$ indexed seeks. |
| Library and Exam offices recording `Roll 1001` pointing back to the registrar sheet | **Foreign Key (FK) & Referential Integrity** — child tables reference the parent table's Primary Key to link normalized tables safely. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Definition & Golden Properties

A **Primary Key (PK)** is a single column — or a minimal combination of columns (**Composite Primary Key**) — selected from a table's candidate keys to **uniquely identify every row (tuple)** in a relational database table.

**Three Golden Rules of a Primary Key:**
1. **`UNIQUE`:** No two rows in the table may have the same Primary Key value.
2. **`NOT NULL`:** No part of the Primary Key may be empty (`NULL`) — together with `UNIQUE`, this enforces **Entity Integrity**.
3. **At Most One per Table & Stable (Immutable):** A table can define **only ONE** Primary Key, and its values should rarely or never change so linked child records do not break.

### Concrete Worked Table & SQL Walkthrough

Consider a parent `Students` table and a linked child `ExamResults` table:

**Parent Table: `Students`**

| `Roll` *(Primary Key)* | `Name` | `City` |
|---|---|---|
| **`1001`** | Kamrul | Khulna |
| **`1002`** | Rokib | Khulna |
| **`1003`** | Kamrul | Dhaka |

- Can `Name` be the Primary Key? **No** — `"Kamrul"` duplicates in rows `1001` and `1003`.
- Can `City` be the Primary Key? **No** — `"Khulna"` duplicates in rows `1001` and `1002`.
- Can **`Roll`** be the Primary Key? **Yes!** Every value (`1001`, `1002`, `1003`) is strictly unique and non-null.

**Child Table: `ExamResults`** (linking via Foreign Key)

| `ResultID` *(Primary Key)* | `StudentRoll` *(Foreign Key -> `Students.Roll`)* | `Subject` | `Score` |
|---|---|---|---|
| **`501`** | `1001` | ICT | `95` |
| **`502`** | `1003` | ICT | `84` |

```sql
CREATE TABLE Students (
    Roll INT PRIMARY KEY,          -- Enforces UNIQUE + NOT NULL + auto-creates index
    Name VARCHAR(50) NOT NULL,
    City VARCHAR(50)
);

CREATE TABLE ExamResults (
    ResultID INT PRIMARY KEY,
    StudentRoll INT NOT NULL,
    Subject VARCHAR(30),
    Score INT,
    FOREIGN KEY (StudentRoll) REFERENCES Students(Roll)
);
```

**Tracing 3 Live Database Operations:**
1. **Duplicate Insert Blocked:** `INSERT INTO Students VALUES (1001, 'Nadia', 'Sylhet');` -> **REJECTED** by DBMS (`PRIMARY KEY / UNIQUE violation`: `1001` already exists).
2. **Missing ID Blocked:** `INSERT INTO Students VALUES (NULL, 'Nadia', 'Sylhet');` -> **REJECTED** by DBMS (`NOT NULL / Entity Integrity violation`).
3. **Surgical Safe Update:** `UPDATE ExamResults SET Score = 95 WHERE StudentRoll = 1001;` -> Updates **only** Khulna's Kamrul (`1001`) while leaving Dhaka's Kamrul (`1003`) completely untouched!

### Five Core Reasons a Primary Key Is Used

1. **Unambiguous Row Identification (Entity Integrity):** Guarantees every record can be pinpointed precisely during `SELECT`, `UPDATE`, and `DELETE` queries.
2. **Prevents Duplicate & Incomplete Records:** Database-level `UNIQUE` and `NOT NULL` enforcement rejects bad data automatically before corruption enters the table.
3. **Enables Table Relationships (Foreign Keys & Normalization):** Provides the stable target column that child tables reference via **Foreign Keys**, eliminating redundant data copying and enforcing **Referential Integrity**.
4. **High-Speed Query Performance (Automatic Indexing):** RDBMS engines (PostgreSQL, MySQL/InnoDB, SQL Server, Oracle) automatically build a **B+ Tree index** (often a clustered index) on the Primary Key, turning row searches from slow $O(N)$ full-table scans into fast $O(\log N)$ indexed lookups.
5. **Safe Concurrency & Data Consistency:** Guarantees targeted modifications (`WHERE Roll = 1001`) touch **at most one row**, preventing accidental multi-row overwrites or deletions.

### Why This Works & Why Not

- **Why a dedicated stable Primary Key (like `Roll` or `StudentID`) works best:** A compact integer key is guaranteed unique, fast to index in a B+ Tree, tiny to repeat inside Foreign Key columns across dozens of child tables, and never changes even if a student updates their legal name or moves cities.
- **Why naive alternatives fail:**
  - *Using `Name` or `(Name, City)` as a Primary Key:* Fails the instant two students named `"Kamrul"` live in `"Khulna"`, or when a student moves from Khulna to Dhaka (mutating a key breaks linked tables!).
  - *Skipping a Primary Key altogether (a heap table):* Allows accidental duplicate rows to pile up, makes `DELETE` remove *all* matching duplicates indiscriminately, prevents child tables from establishing Foreign Key constraints, and forces slow $O(N)$ full-table scans on every lookup.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Blueprint:**
  1. Define **Primary Key** concisely (`UNIQUE` + `NOT NULL` minimal row identifier enforcing **Entity Integrity**).
  2. Draw the clean 3-row **`Students(Roll, Name, City)`** table explicitly proving why `Name` and `City` fail while `Roll` succeeds, plus a 4-line `CREATE TABLE` SQL snippet.
  3. Enumerate the **5 core benefits** (*Unique Identification, Prevents Duplicates/Nulls, Foreign Key Relationships, Automatic B+ Tree Indexing, Safe Updates*) and state the **3 golden rules** (mentioning **Composite Primary Key** like `(OrderID, ProductID)`).
- **Common Exam Traps:**
  - **Trap 1 — `PRIMARY KEY` vs. `UNIQUE` Constraint:** A table can have **only ONE `PRIMARY KEY`** (which strictly forbids `NULL`), whereas it can have **multiple `UNIQUE` constraints** (and standard SQL allows `NULL` inside a `UNIQUE` column!).
  - **Trap 2 — Entity Integrity vs. Referential Integrity:** **Primary Key (`UNIQUE + NOT NULL`)** enforces **Entity Integrity** (every entity is uniquely identifiable); **Foreign Key** enforces **Referential Integrity** (every child reference points to an existing parent Primary Key).
  - **Trap 3 — Thinking a Primary Key Must Be a Single Column:** A Primary Key can span **two or more columns** as a **Composite Primary Key** (e.g., `(OrderID, ProductID)` in an order-items junction table), provided the combination is unique, minimal, and none of its columns is `NULL`.
