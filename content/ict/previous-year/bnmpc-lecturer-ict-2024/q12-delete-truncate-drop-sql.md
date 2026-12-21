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
quickSummary: "DELETE (DML) removes selected rows using WHERE, logs row-by-row, fires triggers, and can be rolled back.\nTRUNCATE (DDL) wipes ALL rows instantly by deallocating data pages, resets AUTO_INCREMENT, keeps the empty table schema, and disallows WHERE.\nDROP (DDL) destroys the entire table (data + structure + indexes + constraints)."
memoryHook: "DELETE erases specific names from a whiteboard (can undo), TRUNCATE wipes the whole whiteboard clean in one swipe (keeps the board), and DROP smashes the whiteboard off the wall!"
version: 1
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

## Real-Life Story Analogy

Imagine a classroom attendance register notebook:
- **`DELETE` (Pencil Eraser -- Targeted & Undoable):** You flip to line `101` (`WHERE EmployeeID = 101`) and erase that one student's row carefully. You keep a log of what you erased, so you can undo it (`ROLLBACK`), and the next new student still gets serial `#102`.
- **`TRUNCATE` (Rip Out All Filled Pages, Keep the Blank Cover & Columns):** You pull out every filled row in one fast motion, resetting the serial counter back to `#1`. The notebook's printed column headers (`ID, Name, Dept`) are still intact and ready for fresh entries!
- **`DROP` (Shred the Entire Notebook):** You throw the whole register -- rows, headers, index tabs, and binding -- straight into the shredder! That table no longer exists in the database at all.

## Comprehensive Comparison Table

| Feature | `DELETE` | `TRUNCATE` | `DROP` |
|---|---|---|---|
| **SQL Category** | **DML** (Data Manipulation Language) | **DDL** (Data Definition Language) | **DDL** (Data Definition Language) |
| **What It Removes** | Specific rows (or all rows if no `WHERE`) | **All rows** only (cannot filter) | **Entire table** (all rows + schema + indexes + constraints) |
| **`WHERE` Clause Allowed?** | **Yes** | **No** | **No** |
| **Table Structure Left Behind?** | **Yes** | **Yes** (empty table remains) | **No** (object completely removed) |
| **Speed** | **Slower** (row-by-row deletion & full undo logging) | **Very Fast** (deallocates whole data pages) | **Very Fast** (drops catalog metadata & pages) |
| **`ROLLBACK` Support** | **Yes** (standard transaction rollback) | **No** in MySQL/Oracle *(auto-commits DDL)*; **Yes** inside explicit transaction in PostgreSQL/SQL Server | **No** in MySQL/Oracle *(auto-commits DDL)*; **Yes** in PostgreSQL |
| **`DELETE` Triggers Fired?** | **Yes** (fires per deleted row) | **No** | **No** |
| **`AUTO_INCREMENT` / Identity** | **Retained** (continues from last counter) | **Resets** back to seed (`1`) | N/A (table no longer exists) |

## Clean SQL Examples

Assume a table `Employees(EmployeeID, FirstName, LastName, Department)`:

### 1. `DELETE` (Remove Specific Row)

```sql
-- Removes ONLY EmployeeID 101; table and other rows remain intact
DELETE FROM Employees
WHERE EmployeeID = 101;
```

### 2. `TRUNCATE` (Empty Entire Table Fast, Keep Schema)

```sql
-- Removes ALL rows from Orders instantly; table structure stays ready for INSERT
TRUNCATE TABLE Orders;
```

### 3. `DROP` (Destroy Table & Schema Permanently)

```sql
-- Permanently removes Products table, its rows, indexes, and constraints
DROP TABLE Products;
```

## Written Exam Angle

- Always open by classifying each command's exact category (**`DELETE` = DML**, **`TRUNCATE` = DDL**, **`DROP` = DDL**).
- Present the **comparison table** (especially highlighting `WHERE`, `Structure`, `Speed`, `Rollback`, `Triggers`, and `AUTO_INCREMENT`) plus **1 clean SQL query per command**.

## Exam-Ready MCQ Traps

1. **DDL vs. DML Trap:** Even though `TRUNCATE` deletes rows like `DELETE`, SQL classifies **`TRUNCATE` as DDL** because it deallocates storage pages and resets table metadata rather than logging individual row deletions!
2. **Foreign Key Trap:** You generally **cannot `TRUNCATE`** a parent table referenced by an active `FOREIGN KEY` constraint (even if the child table is empty) -- you must use `DELETE` or drop/disable the FK first.
3. **`DELETE` Without `WHERE`:** Running `DELETE FROM Orders;` removes every row (just like `TRUNCATE`), **but** it still scans/logs every row slowly, fires `DELETE` triggers, does NOT reset `AUTO_INCREMENT`, and CAN be rolled back!
