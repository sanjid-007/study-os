---
id: cb-so-it-2024-q21
title: Primary Key, Foreign Key, Database Indexing & Why Indexing Does Not Always Speed Up Apps
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Keys, Referential Integrity & Database Indexing Trade-Offs
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 21
hasErrata: false
inMistakeVault: true
quickSummary: "1. Primary Key (PK) uniquely identifies each row (UNIQUE + NOT NULL); Foreign Key (FK) references another table's PK to enforce referential integrity; an Index (usually a B+ Tree) is a sorted lookup structure accelerating reads from O(N) full scan to O(log N).\n2. Relationship: Defining a PK automatically creates a unique index in almost all RDBMSs; an FK does NOT automatically create an index in PostgreSQL/Oracle (though indexing FKs dramatically speeds up JOINs and parent DELETE checks).\n3. Does indexing ALWAYS make apps faster? NO! Over-indexing slows down INSERT/UPDATE/DELETE (write amplification), wastes disk & RAM buffer pool, creates lock contention, and gives zero benefit on tiny tables or low-cardinality columns (e.g., boolean gender)."
memoryHook: "Primary Key = national ID (unique + auto-indexed); Foreign Key = passport link back to that ID; Index = textbook back-of-book index (instant chapter lookup, but painful to update every time you insert a new page!)."
version: 1
tags:
  - dbms
  - primary-key
  - foreign-key
  - indexing
  - b-tree
  - query-optimization
  - combined-bank
  - written
---

## Problem Statement

**Briefly describe primary key, foreign key, and indexing in a relational database and their relationship. Do you think database indexing always makes applications faster? Explain your answer.**

---

## Part 1: Primary Key, Foreign Key, Indexing & Their Relationship

### Story Analogy: A University Textbook & Student Registry

Imagine a university storing records for 100,000 students:
- **Primary Key (`Stu_Id`)** is every student's **unique Student Roll Number**. Two students might both be named *"Steve"* or both be age `23`, so name and age cannot identify a person uniquely -- only the non-empty, unique Roll Number (`101`, `102`, `103`) can!
- **Foreign Key (`Course_enrollment.Stu_Id`)** is the **Roll Number written on a library/course signup slip**, pointing straight back to the official `STUDENT` registry so no phantom student `#999` can enroll in a class!
- **Database Index** is the **alphabetical Index at the back of a 1,000-page textbook**. Without it, finding *"Normalization"* means flipping page 1, page 2, ..., page 1,000 (**Full Table Scan, $O(N)$**). With the index, you jump straight to `"N -> page 412"` in milliseconds (**B+ Tree lookup, $O(\log N)$**)!

### Worked Table Example

**Table 1: `STUDENT` (`Stu_Id` = Primary Key)**

| `Stu_Id` (PK) | `Stu_Name` | `Stu_Age` |
|---|---|---|
| **101** | Steve | 23 |
| **102** | John | 24 |
| **103** | Robert | 28 |
| **104** | Steve | 29 |

- `Stu_Name` cannot be the PK (`Steve` repeats). `Stu_Age` cannot be the PK (two students can share an age). **`Stu_Id`** uniquely identifies every tuple and can never be `NULL`.

**Table 2: `Course_enrollment` (`Stu_Id` = Foreign Key referencing `STUDENT.Stu_Id`)**

| `Course_Id` | `Stu_Id` (FK -> `STUDENT.Stu_Id`) |
|---|---|
| C01 | 101 |
| C02 | 102 |
| C03 | 101 |
| C05 | 102 |
| C06 | 103 |
| C07 | 102 |

```
  [ STUDENT ]                                  [ Course_enrollment ]
  +---------+----------+---------+             +-----------+--------+
  | Stu_Id  | Stu_Name | Stu_Age |<--- FK -----| Course_Id | Stu_Id |
  | (PK)    |          |         |  1       N  |           | (FK)   |
  +---------+----------+---------+             +-----------+--------+
    Auto Unique Index on PK                     Recommended Index on FK!
```

### Core Definitions

1. **Primary Key (PK):** A minimal set of one or more attributes that **uniquely identifies** every row in a table. Enforces two strict rules: **`UNIQUE`** (no duplicates) and **`NOT NULL`** (every row must have a value). A table can have **at most one** primary key.
2. **Foreign Key (FK):** A column (or set of columns) in a child table that references the **Primary Key** (or a `UNIQUE` key) of a parent table. Enforces **Referential Integrity** -- preventing orphan records (you cannot enroll `Stu_Id = 999` if `999` does not exist in `STUDENT`). Unlike PKs, an FK *can* contain duplicate values (one student taking multiple courses) and `NULL`s (unless restricted by `NOT NULL`).
3. **Database Indexing:** A separate, auxiliary data structure (typically a balanced **B+ Tree** or **Hash Index**) built on one or more table columns storing `(search_key, row_pointer)` pairs in sorted order so the DBMS locates rows without scanning the entire table.

### How Primary Key, Foreign Key & Indexing Relate

- **Primary Key $\rightarrow$ Automatic Unique Index:** Creating a `PRIMARY KEY` constraint automatically builds a **unique index** (often a clustered index in MySQL InnoDB / SQL Server) so the DBMS can enforce uniqueness in $O(\log N)$ time instead of scanning millions of rows on every insert!
- **Foreign Key $\rightarrow$ Manual Index Recommended for Joins & Deletes:** In major engines like PostgreSQL and Oracle, declaring a `FOREIGN KEY` does **not** automatically create an index on the child column (whereas MySQL InnoDB does). Manually indexing FK columns dramatically accelerates **`JOIN` operations** (`STUDENT JOIN Course_enrollment`) and avoids full child-table scans/locks when deleting or updating a parent row!
- **Together:** PK defines entity identity, FK links entities cleanly across tables, and Indexes make lookups and joins across those keys blazing fast.

---

## Part 2: Does Database Indexing ALWAYS Make Applications Faster?

### Verdict: **NO!**

While indexes dramatically accelerate **read queries (`SELECT`, `WHERE`, `JOIN`, `ORDER BY`)**, adding indexes blindly or excessively can actually make an application **significantly slower**!

### Story Analogy: Updating 15 Back-of-Book Indexes Every Time You Add One Page

Imagine a textbook that has **15 separate indexes** in the back (by author, by keyword, by year, by color, by word count...). Finding a word is fast -- *but every single time you add, edit, or delete ONE paragraph*, you have to tear apart and rewrite **all 15 indexes**! If your system is a high-frequency banking transaction log receiving 5,000 inserts per second, maintaining 15 indexes will bring the database to its knees!

### Six Concrete Reasons Why Indexing Can Slow Down an Application

| Factor | Why Performance Degrades |
|---|---|
| **1. Write Amplification (`INSERT`, `UPDATE`, `DELETE`)** | Every single row modification must update **both** the main table AND **every index** referencing modified columns (splitting/rebalancing B+ Tree nodes). Write-heavy OLTP apps suffer severe latency! |
| **2. Disk Storage & RAM Buffer Pool Pressure** | Each index duplicates column data and pointers on disk. Bloated indexes crowd out hot table pages in **RAM (Buffer Pool)**, causing more slow disk I/O cache misses. |
| **3. Index Maintenance & Fragmentation Overhead** | Over time, frequent updates/deletes cause B+ Tree page splits and fragmentation, requiring CPU/I/O overhead for periodic `VACUUM` / `REINDEX` / `OPTIMIZE` maintenance. |
| **4. Low-Cardinality Columns (Wasted Lookups)** | Indexing a column with very few distinct values (e.g., `is_active` boolean with 50% `TRUE` / 50% `FALSE`) is slower than a sequential full table scan because jumping randomly via index pointers costs far more disk seeks than reading sequentially! |
| **5. Very Small Tables** | On a 50-row lookup table (e.g., `districts`), reading the single disk page sequentially is faster than traversing an index tree first and then jumping to the table page. |
| **6. Higher Lock Contention in Concurrent Workloads** | Under high concurrency, multiple threads simultaneously modifying B+ Tree index pages contend for internal latches/locks, reducing overall throughput. |

## Written Exam Angle (Full-Marks Structure)

1. **Define PK, FK, and Index** cleanly using the `STUDENT` and `Course_enrollment` tables (shows immediate clarity).
2. **State their 3-way relationship** explicitly (PK auto-creates a unique index; FK links to PK for referential integrity and benefits hugely from an index for JOINs/deletes).
3. Answer **"No, indexing does NOT always make applications faster"** right upfront, then explain **5–6 concrete trade-offs** (Write penalty on `INSERT`/`UPDATE`/`DELETE`, Storage/RAM overhead, Maintenance/Rebalancing, Low-cardinality / Small tables, Concurrency locking).

## Exam Tips & Common MCQ Traps

- **Primary Key vs. Unique Key:** A table can have **only ONE Primary Key** (cannot accept `NULL`), whereas it can have **multiple `UNIQUE` constraints** (which in standard SQL/PostgreSQL/MySQL allow `NULL` values).
- **Read vs. Write Trade-Off Rule:** Use generous indexing on **Read-Heavy / Reporting (OLAP)** tables; keep indexes lean, selective, and targeted on **Write-Heavy (OLTP)** tables!
- **Why B+ Trees beat Hash Indexes in SQL:** Hash indexes only support exact equality (`=`), whereas **B+ Trees** support equality (`=`), range queries (`BETWEEN`, `>`, `<`), prefix `LIKE 'abc%'`, AND pre-sorted `ORDER BY`!
