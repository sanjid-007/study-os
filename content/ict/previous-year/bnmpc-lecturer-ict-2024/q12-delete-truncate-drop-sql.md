---
id: bnmpc-2024-q12
title: DELETE vs. TRUNCATE vs. DROP in SQL With Examples
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Commands (DML vs DDL)
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 12
hasErrata: false
inMistakeVault: true
quickSummary: "1. DELETE (DML) removes selected rows using WHERE, logs row-by-row, fires DELETE triggers, retains AUTO_INCREMENT, and supports ROLLBACK.\n2. TRUNCATE (DDL) wipes ALL rows instantly by deallocating data pages, disallows WHERE, keeps the empty table schema, resets AUTO_INCREMENT to seed (1), and does NOT fire DELETE triggers.\n3. DROP (DDL) permanently destroys the entire table object (all rows + schema + indexes + constraints)."
memoryHook: "DELETE uses a pencil eraser on specific lines in the attendance book (undoable), TRUNCATE rips out every filled page at once while keeping the printed blank cover (resets serial to #1), and DROP feeds the entire book into the shredder!"
version: 2
tags:
  - sql
  - delete
  - truncate
  - drop
  - ddl
  - dml
  - dbms
  - bnmpc
  - written
---

## Problem Statement

Explain the differences between **`DELETE`**, **`TRUNCATE`**, and **`DROP`** commands in SQL with syntax examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The School Attendance Register Needs Cleanup.**
Imagine a school clerk managing a thick leather-bound attendance register with neatly printed columns (`Serial #, Student Name, Department`) and an automatic numbering stamp currently sitting at `#103`. Throughout the year, three totally different cleanup situations come up — and picking the wrong tool causes disaster!

**Scene 2: Tool 1 — The Careful Pencil Eraser (Targeted & Undoable).**
Mid-semester, one student (`#101`) transfers to another town. The clerk opens the book to that exact line, carefully rubs out only `#101` with a pencil eraser, records the exact erased line inside a daily audit diary so the principal can undo the mistake if needed, and rings the office bell so connected departments update their records. The register stays right on the desk, all other students remain untouched, and the next new enrollment still gets stamped `#104`.

**Scene 3: Tool 2 — Ripping Out Every Filled Sheet at Once (Instant Reset, Keep the Cover).**
When the old academic year closes and a fresh batch arrives, erasing 50,000 names line by line would take all week! Instead, the clerk unclips the metal binder and pulls out **every single filled sheet in one swift motion** — no picking individual names, no line-by-line audit diary, no notification bell — and twists the automatic numbering stamp cleanly back to `#1`. The sturdy leather cover and printed column headings remain intact and ready for fresh entries right away!

**Scene 4: Tool 3 — Feeding the Entire Book Into the Shredder.**
Years later, an outdated evening course is discontinued permanently. The clerk drops the **entire register** — every filled page, the leather cover, the printed column layout, and every divider tab — straight into the industrial shredder. That register no longer exists anywhere in the school office; trying to write a new name into it now causes an immediate *"No such book found!"* error.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Careful pencil eraser targeting one line + audit diary + office bell | **`DELETE` (DML)** — removes selected rows via `WHERE`, writes full row-by-row undo logs (`ROLLBACK` safe), fires `DELETE` triggers, and preserves `AUTO_INCREMENT` |
| Unclipping all filled sheets in one swipe while keeping cover & resetting stamp to `#1` | **`TRUNCATE` (DDL)** — removes **all rows** fast by deallocating data pages, disallows `WHERE`, keeps table schema intact, skips triggers, and resets `AUTO_INCREMENT` to seed (`1`) |
| Feeding the entire book (pages + cover + dividers) into the shredder | **`DROP` (DDL)** — destroys the **entire table object** (all data rows, schema definition, indexes, constraints, and privileges) |
| Refusing to unclip pages if another active book holds cross-references to them | **Foreign Key Protection** — RDBMS blocks `TRUNCATE` on a parent table referenced by an active `FOREIGN KEY` constraint |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Comprehensive Side-by-Side Comparison Table

| Feature | `DELETE` | `TRUNCATE` | `DROP` |
|---|---|---|---|
| **SQL Category** | **DML** (Data Manipulation Language) | **DDL** (Data Definition Language) | **DDL** (Data Definition Language) |
| **Scope Removed** | Specific rows (or all rows if `WHERE` omitted) | **All rows** unconditionally | **Entire table** (all rows + schema + indexes + constraints) |
| **`WHERE` Clause Allowed?** | **Yes** | **No** | **No** |
| **Table Schema Preserved?** | **Yes** | **Yes** (empty table ready for `INSERT`) | **No** (table object ceases to exist) |
| **Execution Speed** | **Slower** (row-by-row scan, locking, and full undo logging) | **Very Fast** (deallocates entire storage pages with minimal logging) | **Very Fast** (removes catalog metadata and frees storage extents) |
| **`ROLLBACK` Support** | **Yes** (fully transactional) | **No** in MySQL / Oracle *(DDL auto-commits)*; **Yes** inside explicit transaction in PostgreSQL / SQL Server | **No** in MySQL / Oracle *(DDL auto-commits)*; **Yes** in PostgreSQL / SQL Server |
| **`DELETE` Triggers Fired?** | **Yes** (fires once per deleted row) | **No** | **No** |
| **`AUTO_INCREMENT` / Identity** | **Retained** (next insert continues after last counter) | **Resets** back to initial seed (`1`) | N/A (table no longer exists) |

### Concrete SQL Examples & Dry-Run State Walkthrough

Start with table `Employees` (with `EmployeeID` as `AUTO_INCREMENT`, next ID = `104`):

```text
Initial Table: Employees
+------------+-----------+------------+
| EmployeeID | Name      | Department |
+------------+-----------+------------+
| 101        | Rahim     | IT         |
| 102        | Karim     | Finance    |
| 103        | Nadia     | IT         |
+------------+-----------+------------+
```

#### 1. `DELETE` (DML — Targeted Row Removal)

```sql
DELETE FROM Employees
WHERE EmployeeID = 101;
```

**After `DELETE`:** Only row `101` is gone (`102` and `103` remain); table schema is intact; next inserted row receives `EmployeeID = 104`; running `ROLLBACK;` restores row `101`.

```text
+------------+-----------+------------+
| EmployeeID | Name      | Department |
+------------+-----------+------------+
| 102        | Karim     | Finance    |
| 103        | Nadia     | IT         |
+------------+-----------+------------+
```

#### 2. `TRUNCATE` (DDL — Fast Full-Table Wipe, Keep Schema)

```sql
TRUNCATE TABLE Employees;
```

**After `TRUNCATE`:** `0` rows remain, **but** the `Employees` table schema and columns still exist! Inserting a fresh employee immediately assigns `EmployeeID = 1` (identity seed reset).

```text
+------------+-----------+------------+
| EmployeeID | Name      | Department |
+------------+-----------+------------+
| (0 rows -- schema intact, next ID=1)|
+------------+-----------+------------+
```

#### 3. `DROP` (DDL — Complete Object Destruction)

```sql
DROP TABLE Employees;
```

**After `DROP`:** The table, its rows, indexes, triggers, and constraints are permanently erased from the database catalog. Running `SELECT * FROM Employees;` now fails with `ERROR: Table 'Employees' doesn't exist`.

### Why This Works & Why Not

- **Why `TRUNCATE` Is Classified as DDL (Not DML) Even Though It Removes Data:** `DELETE` manipulates individual rows one by one (`DML`). `TRUNCATE` works at the storage-definition level by deallocating whole data pages/extents and resetting table metadata (`AUTO_INCREMENT`), which is why SQL classifies it as **DDL** and why it runs orders of magnitude faster on million-row tables.
- **Why `DELETE FROM Employees;` (Without `WHERE`) Is Still NOT Equal to `TRUNCATE`:** Both leave an empty table with intact schema, **but** unqualified `DELETE` still visits and logs every single row slowly, fires `ON DELETE` triggers, can be rolled back in every RDBMS, and leaves `AUTO_INCREMENT` unchanged (`104`, not `1`).
- **Why `TRUNCATE` Fails on a Referenced Parent Table:** Because `TRUNCATE` bypasses row-by-row checks, SQL databases block `TRUNCATE TABLE` whenever another table holds an active `FOREIGN KEY` referencing it (even if the child table is currently empty) to guarantee referential integrity!

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Classify each command immediately on line 1:** `DELETE` = **DML**, `TRUNCATE` = **DDL**, `DROP` = **DDL**.
2. **Draw the 8-row comparison table** highlighting *Category, `WHERE`, Schema Retained, Speed, `ROLLBACK`, Triggers,* and *`AUTO_INCREMENT`*.
3. **Provide one clean, runnable SQL statement per command** (`DELETE FROM ... WHERE ...;`, `TRUNCATE TABLE ...;`, `DROP TABLE ...;`) with a 1-line comment describing the exact post-execution state.

### High-Yield Exam Traps
1. **`TRUNCATE` Category Trap:** Never label `TRUNCATE` as DML — it is strictly **DDL**!
2. **`ROLLBACK` Nuance Trap:** Standard written exam answers note `DELETE` supports `ROLLBACK` while `TRUNCATE`/`DROP` do not (true in MySQL and Oracle where DDL triggers an implicit commit; adding the 1-line note that PostgreSQL/SQL Server allow transactional DDL shows senior-level precision).
3. **`FOREIGN KEY` + `TRUNCATE` Trap:** You cannot `TRUNCATE` a parent table referenced by an active `FOREIGN KEY` — use `DELETE` (with `ON DELETE CASCADE` if configured) or drop the FK first.
