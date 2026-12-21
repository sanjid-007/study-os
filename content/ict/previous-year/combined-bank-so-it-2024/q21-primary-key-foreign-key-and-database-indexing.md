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
quickSummary: "1. Primary Key (PK) uniquely identifies every row (UNIQUE + NOT NULL); Foreign Key (FK) links a child table column to a parent table's PK to enforce referential integrity; an Index (usually a B+ Tree) is a sorted lookup structure speeding reads from O(N) full scan to O(log N).\n2. Relationship: Creating a PK automatically creates a unique index in almost all RDBMSs; declaring an FK links back to that PK (and manually indexing FK columns massively accelerates JOINs and parent DELETE checks).\n3. Does indexing ALWAYS speed up applications? NO! Excessive or poorly chosen indexes slow down INSERT/UPDATE/DELETE (write amplification), consume disk and RAM buffer pool, add B+ Tree rebalancing/lock overhead, and hurt performance on tiny tables or low-cardinality columns (like boolean flags)."
memoryHook: "Unique Student Roll Number = Primary Key (auto-gets its own quick directory); Roll Number copied on a Course Sign-Up Slip = Foreign Key; Back-of-Book Alphabetical Directory = Index (instant lookup, but rewriting 15 back-of-book directories on every new page slows writing to a crawl!)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The University Registry, Course Sign-Up Slips & Back-of-Book Directory**

Imagine managing paper records for 100,000 students at a busy university.
- First, you keep the **Official Master Student Book**. Notice a problem right away: two different students are both named *"Steve"*, and dozens of students are age `23`. So neither name nor age can reliably pinpoint one exact student! To solve this permanently, the university assigns every student **one unique, never-blank Student Roll Number** (`101`, `102`, `103`, `104`). No two students can ever share a Roll Number, and nobody can register without one!
- Next, you keep a second binder called the **Course Sign-Up Ledger**. Whenever a student joins a class, the clerk writes down the course code (`C01`, `C03`) alongside that student's **official Roll Number** (`101`). Notice two smart rules here:
  1. One real student (`101`) is allowed to appear on *many* sign-up slips (taking 3 or 4 different classes!).
  2. Before accepting any sign-up slip, the clerk checks that the Roll Number actually exists in the Official Master Student Book -- stopping anyone from sneaking a phantom student `#999` into a class!
- Now imagine a dean asks: *"Pull out Roll Number 84,219 right now!"* If your 100,000-student book has no directory, the clerk has to flip page 1, page 2, page 3... all the way to page 84,219! So instead, the registrar prints a **neat sorted Quick-Lookup Directory at the back of the book** mapping Roll Numbers straight to exact page numbers. Now finding Roll `84,219` takes 3 quick jumps instead of flipping 84,000 pages! In fact, the registrar prints that Roll-Number directory **automatically** the day the Master Book is created so clerks can instantly double-check that no new student ever receives a duplicate Roll Number -- and building a matching Quick-Lookup Directory on the Course Sign-Up Ledger's Roll Numbers also makes cross-checking a student's classes lightning fast!

**Scene 2: Why Gluing 15 Directories Into the Back of a Busy Ledger Ruins Speed!**

Seeing how fast the Roll-Number directory makes searching, an over-eager new clerk gets a bright idea: *"If 1 back-of-book directory makes searching fast, let's glue **15 separate directories** into the back of our busy daily teller ledger -- sorted by Student Name, Age, Hometown, Enrollment Year, Favorite Color, Active Yes/No, and more!"*

Watch what goes horribly wrong the very next morning when 5,000 students rush in to add, edit, and cancel registrations:
1. **Slow-Motion Writing:** Every single time a clerk adds *one* new sign-up slip or changes *one* address, she cannot move on to the next student until she flips to the back and painstakingly updates, shifts, and re-sorts **all 15 directories**! Reading got slightly faster, *but writing slowed down 15 times over!*
2. **Fat, Heavy Binders Hogging Desk Space:** All those extra directories triple the shelf storage needed and become so bulky that the main working pages no longer fit comfortably on the clerk's front desk -- forcing constant slow trips back to the distant storeroom!
3. **Messy Re-Stapling & Traffic Jams:** Repeated erasing and squeezing new lines into crowded directory pages leaves torn, scattered pages that need regular reprinting, and when five clerks try to update the same directory page at the exact same second, they bump elbows waiting in line!
4. **Useless Directories on Tiny Lists or 50/50 Labels:** If you print a directory for a tiny 20-line list of campus buildings, flipping to the back directory and then flipping back to page 1 actually takes *longer* than just glancing down the single page! Even worse, imagine a directory for `"Active Student: Yes / No"` where 50,000 students say `Yes` -- jumping randomly back and forth to 50,000 scattered pages using the directory is *dramatically slower* than simply flipping through the binder straight from cover to cover!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Unique, never-blank Student Roll Number in the Master Book** | **Primary Key (PK)** -- column(s) enforcing `UNIQUE` + `NOT NULL` to uniquely identify every row in a table (at most one PK per table). |
| **Roll Number on a Course Sign-Up Slip verified against the Master Book** | **Foreign Key (FK)** -- column(s) in a child table referencing a parent table's PK to enforce **Referential Integrity** (prevents orphan rows; allows duplicates). |
| **Sorted Quick-Lookup Directory jumping straight to an exact page** | **Database Index (usually B+ Tree or Hash)** -- auxiliary sorted `(key, row_pointer)` data structure reducing search from $O(N)$ Full Table Scan to $O(\log N)$ tree traversal. |
| **Directory created automatically for the Master Book's Roll Numbers** | **Automatic Unique Index on PK** -- RDBMSs automatically build a unique (often clustered) index when a `PRIMARY KEY` is declared to enforce uniqueness fast. |
| **Rewriting all 15 directories on every single new or edited slip** | **Write Amplification (`INSERT`, `UPDATE`, `DELETE` overhead)** -- every data write must update the main table plus every affected index structure. |
| **Bulky binders pushing hot pages off the clerk's front desk** | **Disk Storage & RAM Buffer Pool Pressure** -- bloated indexes evict hot data pages from RAM cache, increasing slow disk I/O. |
| **Torn, scattered directory pages needing reprinting + elbow-bumping clerks** | **Index Fragmentation (B+ Tree Page Splits) & Concurrency Lock Contention** -- requires maintenance (`REINDEX`/`VACUUM`) and creates latch contention under heavy writes. |
| **Useless directory on `"Active: Yes/No"` or a tiny 20-row building list** | **Low-Cardinality Columns & Small Tables** -- where random index lookups cost more than a fast sequential full table scan. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Worked Table Example & Core Definitions

**Table 1: `STUDENT` (`Stu_Id` = Primary Key)**

| `Stu_Id` (PK) | `Stu_Name` | `Stu_Age` |
|---|---|---|
| **101** | Steve | 23 |
| **102** | John | 24 |
| **103** | Robert | 28 |
| **104** | Steve | 29 |

- `Stu_Name` fails as a PK (`Steve` repeats). `Stu_Age` fails as a PK (students share ages). **`Stu_Id`** uniquely identifies every student row and is strictly `NOT NULL`.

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

1. **Primary Key (PK):** A minimal attribute (or composite set of attributes) that **uniquely identifies** every tuple in a relation. Enforces **`UNIQUE`** and **`NOT NULL`**; a table may have **at most one** primary key.
2. **Foreign Key (FK):** A column (or set of columns) in a child table that references the **Primary Key** (or a `UNIQUE` key) of a parent table. Enforces **Referential Integrity** -- preventing orphan records (inserting `Stu_Id = 999` into `Course_enrollment` is rejected because `999` does not exist in `STUDENT`). Unlike a PK, an FK *can* repeat (one-to-many) and may contain `NULL`s unless constrained `NOT NULL`.
3. **Database Indexing:** A persistent auxiliary lookup structure -- most commonly a balanced **B+ Tree** (or **Hash Index**) -- storing sorted `(index_key, row_pointer / primary_key)` pairs so the query engine locates matching rows in $O(\log N)$ time instead of performing an $O(N)$ **Full Table Scan**.

### How Primary Key, Foreign Key & Indexing Relate

- **Primary Key $\rightarrow$ Automatic Unique Index:** Whenever you declare a `PRIMARY KEY`, virtually every RDBMS (PostgreSQL, MySQL InnoDB, Oracle, SQL Server) automatically builds a **unique B+ Tree index** (in InnoDB/SQL Server, the table itself is physically clustered by this PK index) so uniqueness checks take $O(\log N)$ instead of scanning millions of rows on every `INSERT`.
- **Foreign Key $\rightarrow$ Links to PK + Benefits Greatly from an Index:** While MySQL InnoDB auto-indexes foreign keys, engines like **PostgreSQL and Oracle do NOT automatically index FK columns**. Manually indexing `Course_enrollment(Stu_Id)` dramatically speeds up `STUDENT JOIN Course_enrollment` AND avoids full child-table scans/locks whenever a parent row is deleted or updated!
- **Unified Role:** PK establishes row identity, FK guarantees valid cross-table links, and Indexes make navigating those keys and search predicates fast.

---

### Part 2: Does Database Indexing ALWAYS Make Applications Faster?

**Verdict: NO!** Indexing accelerates **selective read queries (`SELECT`, `WHERE`, `JOIN`, `ORDER BY`)**, *but* indiscriminate or excessive indexing frequently degrades overall application speed!

| # | Why Indexing Can Make an App Slower | Concrete Technical Mechanism |
|---|---|---|
| **1** | **Write Performance Penalty (`INSERT`/`UPDATE`/`DELETE`)** | Every row write must update the base table *plus* insert/rebalance/delete entries across **every index** touching modified columns (write amplification). High-throughput OLTP tables (e.g., bank transaction logs) suffer severe latency. |
| **2** | **Disk Space & RAM Buffer Pool Eviction** | Indexes duplicate column keys and pointers on disk. Oversized indexes consume precious **RAM Buffer Pool** memory, pushing active table pages out to slow disk I/O! |
| **3** | **B+ Tree Fragmentation & Maintenance Overhead** | Frequent random updates/deletes trigger B+ Tree page splits and dead-tuple bloat, demanding periodic CPU/I/O maintenance (`VACUUM`, `REINDEX`, `OPTIMIZE TABLE`). |
| **4** | **Low-Cardinality Columns (Poor Selectivity)** | Indexing columns with very few distinct values (e.g., `gender`, `is_active` boolean matching ~50% of rows) forces costly random disk seeks via pointers -- slower than a single sequential scan (which is why smart query optimizers often ignore such indexes!). |
| **5** | **Very Small Tables** | For a 30-row lookup table (`departments`), reading 1 sequential disk page directly is faster than traversing a B+ Tree root/leaf page and then jumping to the heap page. |
| **6** | **Increased Concurrency & Lock Contention** | Under heavy multi-user writes, multiple threads updating the same hot B+ Tree index leaf pages contend for internal latches/locks, throttling throughput. |

### Why This Works & Why Not Other Approaches

- **Why index selectively based on real query patterns instead of indexing every column?** Every index trades **extra write cost & RAM** for **faster reads**. On **Read-Heavy / Analytical (OLAP)** tables, rich indexing pays off massively; on **Write-Heavy (OLTP)** tables, keep indexes minimal, high-cardinality, and tightly aligned with actual `WHERE`/`JOIN` queries!
- **Why do RDBMSs default to B+ Tree indexes instead of Hash indexes?** Hash indexes only answer exact equality (`WHERE id = 101`) in $O(1)$, whereas **B+ Trees** support equality (`=`), range queries (`BETWEEN`, `>`, `<`), prefix text matches (`LIKE 'Ban%'`), AND pre-sorted `ORDER BY` without extra sorting!

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Part 1 (4-5 marks):** Define **Primary Key**, **Foreign Key**, and **Database Indexing** clearly -> illustrate with the compact `STUDENT` & `Course_enrollment` tables -> state their **exact 3-way relationship** (PK auto-creates unique index; FK links to PK for referential integrity & needs indexing for fast JOINs/parent deletes).
2. **Part 2 (5-6 marks):** Open boldly with **"No, database indexing does NOT always make applications faster"** -> explain **5-6 concrete technical reasons** (Write penalty on `INSERT`/`UPDATE`/`DELETE`, Disk & RAM Buffer Pool pressure, B+ Tree maintenance/fragmentation, Low-cardinality columns, Small tables, Concurrency lock contention) + 1-line summary on balancing OLTP vs. OLAP workloads.

### High-Yield Exam Traps
- **Primary Key vs. Unique Key (Classic MCQ!):** A table has **at most ONE Primary Key** (strictly `NOT NULL`), whereas it can have **multiple `UNIQUE` constraints** (which in standard SQL/PostgreSQL/MySQL allow `NULL` values).
- **FK Auto-Index Myth:** Do NOT claim *"every database automatically indexes Foreign Keys"* -- PostgreSQL and Oracle do **not** (only MySQL InnoDB does automatically); mentioning this nuance impresses senior IT examiners!
- **B+ Tree vs. Hash Index:** B+ Trees support **range queries (`<`, `>`, `BETWEEN`) and `ORDER BY`**; Hash indexes only support exact **`=`** lookups.
