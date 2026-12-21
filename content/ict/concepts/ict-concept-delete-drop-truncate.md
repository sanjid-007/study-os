---
id: ict-concept-delete-drop-truncate
title: DELETE vs. TRUNCATE vs. DROP in SQL
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: DBMS & SQL
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Think of a classroom whiteboard table: DELETE (DML) erases specific rows with a pencil eraser (supports WHERE, fires triggers, undoable via ROLLBACK).\nTRUNCATE (DDL) wipes ALL rows clean in one instant swipe (keeps columns, resets AUTO_INCREMENT, no WHERE); DROP (DDL) smashes the entire whiteboard off the wall (data + schema + indexes gone forever)."
memoryHook: "DELETE = erase selected names (DML, slow, rollback); TRUNCATE = wipe all rows clean & reset counter (DDL, fast, keeps table); DROP = demolish the whole table (DDL)."
version: 1
tags:
  - concepts
  - sql
  - delete
  - truncate
  - drop
  - ddl
  - dml
  - dbms
---

## The Real-Life Story

Imagine a teacher's attendance table drawn on a classroom whiteboard:
1. **`DELETE` (DML -- Careful Pencil Eraser):** You walk up, find `WHERE id = 101`, and erase that single row while jotting down what you removed in a logbook. Because every erased row is logged, you can undo it (`ROLLBACK`), automatic alerts (`DELETE` triggers) fire for each row, and the next student still gets serial `#102`.
2. **`TRUNCATE` (DDL -- Giant Felt Swipe):** You drag a wide eraser across the entire board in one fast sweep, wiping **every** student row instantly and resetting the serial counter back to `#1`. The drawn grid lines and column headers (`ID, Name, Dept`) remain intact and ready for a new semester!
3. **`DROP` (DDL -- Demolish the Whiteboard):** You unbolt the whiteboard from the wall and throw it in the dumpster -- rows, columns, headers, indexes, and constraints vanish completely!

## Quick Comparison Matrix

| Property | `DELETE` | `TRUNCATE` | `DROP` |
|---|---|---|---|
| **Sub-Language** | **DML** | **DDL** | **DDL** |
| **`WHERE` Filter?** | Yes | **No** | **No** |
| **Keeps Table Structure?** | Yes | **Yes** | **No** |
| **Fires `DELETE` Triggers?** | Yes | **No** | **No** |
| **Resets `AUTO_INCREMENT`?** | No | **Yes** | N/A |
| **Undo via `ROLLBACK`?** | **Yes** | No in MySQL/Oracle *(Yes in PostgreSQL/SQL Server)* | No in MySQL/Oracle *(Yes in PostgreSQL)* |

## Classic MCQ Traps

1. **Why Is `TRUNCATE` Classified as DDL, Not DML?** Because instead of logging individual row removals like DML, `TRUNCATE` deallocates entire storage pages and modifies table metadata (resetting identity counters).
2. **`DELETE FROM Orders;` Without `WHERE`:** Even though it removes every row, it is still **slow row-by-row DML** that fires triggers, preserves `AUTO_INCREMENT`, and supports `ROLLBACK` -- never confuse it with `TRUNCATE`!
3. **Foreign Key Block:** Most RDBMS engines refuse to `TRUNCATE` a parent table referenced by an active `FOREIGN KEY`, even when empty.
