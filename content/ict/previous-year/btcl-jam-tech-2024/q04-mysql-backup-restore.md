---
id: btcl-2024-q4
title: MySQL Database Backup (mysqldump) and Restore Commands
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Database Backup & Recovery
itemType: written
category: previous-year
examSlug: btcl-jam-tech-2024
examInstitute: BTCL
examPost: Junior Assistant Manager (Technical)
examYear: 2024
examDate: "2024-04-05"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "Backup uses mysqldump with output redirection (>): mysqldump -u [user] -p [db_name] > backup.sql.\nRestore uses the mysql client with input redirection (<): mysql -u [user] -p [db_name] < backup.sql (remember: mysqldump writes OUT >, mysql reads IN <)."
memoryHook: "mysqldump pushes OUT (>) to a .sql file; mysql pulls IN (<) from that .sql file to rebuild the database."
version: 1
tags:
  - mysql
  - mysqldump
  - backup-restore
  - dbms
  - btcl
  - buet
  - written
---

## Problem Statement

Write the CLI commands to back up a MySQL database and to restore data from that backup file.

## Real-Life Story Analogy

Think of a MySQL database like a detailed LEGO city sitting on your desk:
- **Backup (`mysqldump ... > backup.sql`):** Instead of lugging the fragile LEGO model onto a truck, a scribe writes down an exact step-by-step instruction booklet (`CREATE TABLE ...`, `INSERT INTO ...`) and sends it **out (`>`)** into a plain text file (`backup.sql`).
- **Restore (`mysql ... < backup.sql`):** If your desk collapses, you hand that instruction booklet **back into (`<`)** the builder (`mysql`), who replays every SQL line from top to bottom and reconstructs the identical LEGO city.

## Exact MySQL Backup & Restore Commands

### 1. Back Up a Single Database

```bash
mysqldump -u [username] -p [database_name] > backup.sql
```

**Concrete Example:**

```bash
mysqldump -u root -p company_db > company_backup.sql
```

### 2. Restore a Single Database From Backup

First ensure the target database exists (`CREATE DATABASE company_db;`), then run:

```bash
mysql -u [username] -p [database_name] < backup.sql
```

**Concrete Example:**

```bash
mysql -u root -p company_db < company_backup.sql
```

## How the Flags & Redirection Work

```text
BACKUP:   [ MySQL Server ] --(mysqldump)-->  >  --> [ backup.sql ]
RESTORE:  [ backup.sql ]   --(redirection)-> <  --> [ mysql CLI ] --> [ MySQL Server ]
```

| Token | Meaning |
|---|---|
| `mysqldump` | Logical backup utility that exports table schemas (`DDL`) and rows (`DML`) as SQL statements |
| `mysql` | Standard MySQL command-line client that executes SQL statements |
| `-u [username]` | MySQL account username (e.g., `root`) |
| `-p` | Prompts securely for the password (never type a space between `-p` and an inline password) |
| `>` | Shell stdout redirection: **writes** SQL dump output into `backup.sql` |
| `<` | Shell stdin redirection: **feeds** `backup.sql` commands into `mysql` |

## Useful Production Variants (Bonus Full-Mark Details)

| Goal | Command |
|---|---|
| Back up **all** databases on the server | `mysqldump -u root -p --all-databases > all_dbs.sql` |
| Back up **multiple** databases (includes `CREATE DATABASE`) | `mysqldump -u root -p --databases db1 db2 > multi.sql` |
| Consistent online InnoDB backup (no table locks) | `mysqldump -u root -p --single-transaction company_db > hot_backup.sql` |
| Restore from inside an open `mysql>` prompt | `USE company_db; SOURCE /path/to/backup.sql;` |

## Written Exam Angle

- Write both one-line commands cleanly with exact binary names (`mysqldump` for backup, `mysql` for restore) and exact arrows (`>` for backup, `<` for restore).
- Add a 1-line note explaining that `mysqldump` creates a **logical SQL dump** and that the empty destination database must already exist before running single-database restore.

## Exam-Ready MCQ Traps

1. **Reversed Redirection Arrow Trap:** Writing `mysqldump ... < backup.sql` or `mysql ... > backup.sql` is completely backwards -- `>` sends output to the file (backup), while `<` reads input from the file (restore).
2. **`-p password` Space Trap:** Typing `-p secret123` (with a space) makes MySQL treat `secret123` as the **database name** and still prompt for a password! Either leave `-p` alone for interactive prompt, or attach directly (`-psecret123`, discouraged for security).
3. **Logical vs. Physical Backup:** `mysqldump` performs a **logical backup** (SQL text portable across OS/versions), NOT a raw binary file copy.
