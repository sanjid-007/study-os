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
quickSummary: "1. Logical backup uses mysqldump with stdout redirection (>): mysqldump -u [username] -p [database_name] > backup.sql.\n2. Restore uses the mysql client with stdin redirection (<): mysql -u [username] -p [database_name] < backup.sql (target database must exist first for single-DB dumps).\n3. Remember arrow direction (mysqldump writes OUT >, mysql reads IN <) and NEVER put a space between -p and an inline password."
memoryHook: "Export your LEGO city with mysqldump pushing instructions OUT (>) into a booklet, then hand that booklet IN (<) to the mysql builder to reconstruct every brick from scratch!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Guarding a Fragile Miniature City.** Imagine a master model-builder who has spent two years constructing an intricate miniature LEGO city across a large studio table -- houses, roads, tiny people, and labeled street signs. She needs a safe daily backup in case someone bumps the table or a fire hits the workshop. Hauling the actual fragile plastic city onto a moving truck every night is risky and clumsy: pieces shatter in transit, and it might not even fit onto a different workshop's table!

**Scene 2: Writing Out the Instruction Booklet.** Instead, she hires a fast scribe equipped with an automatic printer. Every evening, the scribe inspects the entire miniature city and writes out a crisp, human-readable step-by-step **instruction booklet** -- first listing how to build every empty building frame, then listing every exact colored brick to click inside each room. A one-way paper chute funnels that text stream **outward** into a portable booklet locked inside a fireproof safe.

**Scene 3: Rebuilding After a Collapse.** One rainy Monday, the studio table collapses and the city is gone. Calmly, the builder clears a brand-new empty table, retrieves the paper booklet from the safe, and feeds the pages **inward** to a master assembler. The assembler follows every single written instruction from page 1 to the last page, rebuilding the exact identical city down to the very last brick!

**Scene 4: Two Costly Mistakes to Avoid.** Notice two critical rules in this workshop: first, you must NEVER point the paper chute backward -- running the scribe with an inward chute fails, and running the assembler with an outward chute accidentally **overwrites** your precious saved booklet with blank paper! Second, before feeding a single-city booklet to the assembler, you must make sure an empty destination table actually exists for the assembler to build upon.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Intricate miniature LEGO city on the table | **Live MySQL Database** (tables, indexes, schemas, and row data) |
| Fast scribe writing out human-readable steps | **`mysqldump`** utility producing a **logical SQL backup** (`CREATE TABLE`, `INSERT INTO`) |
| One-way chute funneling text **outward** into a booklet | **Shell Output Redirection (`>`)** writing stdout into `backup.sql` |
| Portable paper instruction booklet in the safe | **SQL Dump File (`backup.sql`)** -- portable across OSes and MySQL versions |
| Master assembler reading pages **inward** to rebuild | **`mysql` CLI Client + Input Redirection (`<`)** executing every SQL line in `backup.sql` |
| Clearing a brand-new empty table beforehand | **Pre-creating Target Database** (`CREATE DATABASE company_db;`) before single-DB restore |
| Pointing the chute backward and wiping the booklet | **Reversed Redirection Bug** (`mysql ... > backup.sql` truncates `backup.sql` to 0 bytes!) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact CLI Commands

#### 1. Back Up a Single MySQL Database (`mysqldump` + `>`)
```bash
# General syntax
mysqldump -u [username] -p [database_name] > backup.sql

# Concrete example
mysqldump -u root -p company_db > company_backup.sql
```

#### 2. Restore a Single MySQL Database (`mysql` + `<`)
First ensure the target database exists (if restoring to a fresh server):
```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS company_db;"
```
Then replay the dump file into that database:
```bash
# General syntax
mysql -u [username] -p [database_name] < backup.sql

# Concrete example
mysql -u root -p company_db < company_backup.sql
```

### Data Flow & Token Breakdown

```text
BACKUP  : [ MySQL Server ] --(mysqldump)-->  stdout  --[ > ]--> [ backup.sql ]

RESTORE : [ backup.sql ]   --[ < ]-->  stdin  --(mysql CLI)--> [ MySQL Server ]
```

| Token / Option | Exact Role |
|---|---|
| `mysqldump` | Official MySQL **logical backup** client that dumps schema (`DDL`) and rows (`DML`) as plain SQL statements |
| `mysql` | Standard MySQL command-line client that executes SQL statements against the server |
| `-u [username]` | Specifies the MySQL user account (e.g., `-u root`) |
| `-p` | Prompts securely for the password on the terminal without exposing it in shell history |
| `[database_name]` | Target database to export (backup) or import into (restore) |
| `>` | Shell **output redirection** -- creates/overwrites `backup.sql` with `mysqldump` output |
| `<` | Shell **input redirection** -- streams `backup.sql` line by line into `mysql` |

### Concrete Dry Run: What Actually Travels Inside `company_backup.sql`?

When you run `mysqldump -u root -p company_db > company_backup.sql`, the file written to disk is plain text SQL resembling:

```sql
DROP TABLE IF EXISTS `employees`;
CREATE TABLE `employees` (
  `emp_id` int NOT NULL PRIMARY KEY,
  `name` varchar(100) NOT NULL,
  `salary` int NOT NULL
);

INSERT INTO `employees` VALUES (101,'Rahim',50000),(103,'Nadia',60000);
```

When you later run `mysql -u root -p company_db < company_backup.sql`, the `mysql` client connects to `company_db` and executes `DROP TABLE`, `CREATE TABLE`, and `INSERT INTO` sequentially, reconstructing both schema and data identically!

### Essential Production Variants & Comparison

| Goal | Exact Command |
|---|---|
| **Back up ALL databases** on the server | `mysqldump -u root -p --all-databases > all_dbs.sql` |
| **Back up multiple specific databases** (includes `CREATE DATABASE` statements) | `mysqldump -u root -p --databases db1 db2 > multi_dbs.sql` |
| **Consistent online InnoDB backup** (non-blocking snapshot without locking tables) | `mysqldump -u root -p --single-transaction company_db > hot_backup.sql` |
| **Back up structure only (no rows)** | `mysqldump -u root -p --no-data company_db > schema_only.sql` |
| **Restore from inside an interactive `mysql>` prompt** | `USE company_db; SOURCE /path/to/company_backup.sql;` |

### Logical Backup (`mysqldump`) vs. Physical Backup

| Feature | Logical Backup (`mysqldump`) | Physical Backup (Raw data files / `mysqlbackup`) |
|---|---|---|
| **Format** | Human-readable SQL text (`CREATE`, `INSERT`) | Raw binary table/index files & logs |
| **Portability** | High (works across OS, CPU architectures, MySQL versions) | Low (requires matching MySQL version & engine) |
| **Speed on Huge DBs (TBs)** | Slower (must parse and replay SQL) | Very fast (direct disk-level copy) |
| **Granularity** | Easy to restore single table or edit SQL | Typically whole instance/tablespace |

### Why This Works & Why Not

- **Why `mysqldump` uses `>` and `mysql` uses `<`:** Neither utility requires an internal output/input filename flag by default -- they follow Unix stream design (`stdout` / `stdin`). Shell redirection `>` captures `mysqldump`'s standard output into a file, while `<` feeds that file into `mysql`'s standard input.
- **Why accidentally running `mysql -u root -p company_db > backup.sql` is catastrophic:** Before `mysql` even starts executing, the operating system shell evaluates `> backup.sql` and immediately **truncates `backup.sql` to 0 bytes**, permanently destroying your backup file!
- **Why `-p password` (with a space) breaks the command:** In MySQL CLI parsing, `-p` takes an *optional* argument only when attached with **zero space** (`-pMyPass`). Writing `-p MyPass company_db` makes MySQL treat `MyPass` as the **database name** and still prompt you for a password (and fail because database `MyPass` does not exist!).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Write both canonical one-line commands cleanly with bold labels:
   - **Backup:** `mysqldump -u [username] -p [database_name] > backup.sql`
   - **Restore:** `mysql -u [username] -p [database_name] < backup.sql`
2. Provide one concrete example (`root`, `company_db`, `company_backup.sql`) and briefly define the flags (`-u`, `-p`, `>`, `<`).
3. Mention two high-value facts: `mysqldump` produces a **logical SQL backup**, and the destination database must exist first (or use `--databases` / `--all-databases`).

### High-Yield Traps to Avoid
1. **Swapping `>` and `<` Arrows:** Always verify visually: **Backup points OUT (`>`)** into the file; **Restore points IN (`<`)** from the file into `mysql`.
2. **Using `mysqldump` for Restore:** `mysqldump` ONLY exports -- you NEVER restore with `mysqldump`; restoration always uses the `mysql` client!
3. **Space After `-p` Trap:** Never write `-p secret123` with a space; always use `-p` alone (interactive prompt -- best practice and exam standard).
