---
id: wzpgcl-2023-q5
title: Primary Key vs. Foreign Key and Database Triggers in DBMS
track: ict
trackLabel: ICT & Computer
subject: dbms-sql
subjectLabel: DBMS & SQL
topic: Relational Keys & Triggers
itemType: written
category: previous-year
difficulty: medium
examSlug: wzpgcl-ae-cse-2023
examInstitute: WZPGCL
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-05-27"
examAuthority: WZPGCL
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Primary Key uniquely identifies every row in its own table (UNIQUE, NOT NULL, max 1 per table, Entity Integrity), whereas Foreign Key links a child table to a parent's Primary/Unique key (allows duplicates & NULLs, multiple per table, Referential Integrity).\n2. A Database Trigger is a stored procedural SQL block that fires AUTOMATICALLY inside the DBMS in response to a DML event (INSERT, UPDATE, or DELETE) on a specified table—either BEFORE or AFTER the event.\n3. Triggers enforce complex business rules, maintain automatic audit logs (using OLD and NEW row values), and validate changes consistently across all applications."
memoryHook: "Primary Key = your unique Citizen ID; Foreign Key = that ID written on a bank loan form; Trigger = a silent security motion-sensor camera that snaps an audit photo automatically every time someone edits the ledger!"
tags:
  - primary-key
  - foreign-key
  - trigger
  - sql
  - dbms
  - wzpgcl
  - written
---

## Problem Statement

1. Differentiate between a **Primary Key** and a **Foreign Key** in DBMS.
2. What is a **Trigger** in a database? Explain its types, uses, and syntax with a concrete SQL example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Connected Ledgers (Primary vs. Foreign Key):** Inside a power utility office, the billing manager keeps two ledgers:
- The **Customer Master Ledger** assigns every household a strictly unique, never-blank `MeterNo` (`M101`, `M102`).
- The **Monthly Bill Ledger** records every bill (`BillID`), referencing `MeterNo` to know which customer owes the money. Notice `M101` appears twelve times a year in the Bill Ledger (duplicates are totally fine here!), yet the clerk is forbidden from issuing a bill for a fake `MeterNo` (`M999`) that doesn't exist in the Customer Master Ledger!

**Scene 2 -- The Automatic Motion-Sensor Audit Bell (Trigger):** Now suppose the utility boss worries: *"What if someone edits a customer's monthly bill amount silently?"* Telling ten clerks *"Please remember to write a note in the Audit Book whenever you change a bill"* fails the moment one clerk forgets! Instead, the boss rigs an **automatic tripwire** on the Bill Ledger drawer: the exact instant *anyone* inserts, updates, or deletes a bill row, the drawer **automatically** copies the old amount, new amount, user name, and timestamp straight into the `Bill_Audit_Log`—nobody has to call it, and nobody can forget to run it!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Strictly unique, never-blank `MeterNo` in Customer Ledger | **Primary Key (PK)** — enforces **Entity Integrity** (`UNIQUE` + `NOT NULL`). |
| `MeterNo` written repeatedly inside the Monthly Bill Ledger | **Foreign Key (FK)** — enforces **Referential Integrity** across parent & child tables. |
| Automatic tripwire writing old/new bill amounts to the Audit Book | **Database Trigger** — stored SQL code auto-executed by the DBMS on `INSERT` / `UPDATE` / `DELETE`. |
| Recording the bill value *before* vs. *after* the edit | **`OLD`** and **`NEW`** row correlation pseudo-records inside a row-level trigger. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Primary Key vs. Foreign Key

| Property | Primary Key (PK) | Foreign Key (FK) |
|---|---|---|
| **Role** | Uniquely identifies each row in its **own** table | Links a child table to a parent table's PK / UNIQUE key |
| **Integrity Type** | **Entity Integrity** | **Referential Integrity** |
| **Duplicates Allowed?** | **No** (strictly unique) | **Yes** (supports 1-to-Many relationships) |
| **`NULL` Values Allowed?** | **No** (strictly `NOT NULL`) | **Yes** (unless explicitly declared `NOT NULL`) |
| **Number per Table** | At most **1** (may be composite) | **Multiple** foreign keys allowed |
| **Default Index** | Automatically creates a unique/clustered index | Not automatically indexed in all DBMSs (often indexed manually for fast joins) |

### Part 2: Database Trigger

#### Definition
A **Trigger** is a special named **stored procedure** stored inside the database that the DBMS **invokes automatically** (implicitly) whenever a specified database event—typically **`INSERT`**, **`UPDATE`**, or **`DELETE`** (DML)—occurs on a target table or view.

#### Classification of Triggers
1. **By Timing:**
   - **`BEFORE` Trigger:** Fires *before* the row change is written (ideal for validating/normalizing input or blocking invalid changes).
   - **`AFTER` Trigger:** Fires *after* the row change succeeds (ideal for writing audit logs or updating summary tables).
   - **`INSTEAD OF` Trigger:** Used primarily on non-updatable **Views** to redirect DML to underlying base tables.
2. **By Granularity:**
   - **Row-Level (`FOR EACH ROW`):** Runs once per affected row (gives access to `OLD` and `NEW` values).
   - **Statement-Level (`FOR EACH STATEMENT`):** Runs once per SQL statement even if 1,000 rows (or 0 rows) are affected.

#### Concrete SQL Example: Automatic Salary-Change Audit Trigger (MySQL / Standard SQL)

```sql
CREATE TRIGGER trg_salary_audit
AFTER UPDATE ON Employee
FOR EACH ROW
BEGIN
    IF OLD.Salary <> NEW.Salary THEN
        INSERT INTO Salary_Audit (Emp_ID, Old_Salary, New_Salary, Changed_At)
        VALUES (OLD.Emp_ID, OLD.Salary, NEW.Salary, NOW());
    END IF;
END;
```

**How It Runs Automatically:** Whenever ANY application executes:
```sql
UPDATE Employee SET Salary = 55000 WHERE Emp_ID = 101;
```
the DBMS automatically fires `trg_salary_audit` and inserts `(101, 50000, 55000, <timestamp>)` into `Salary_Audit` inside the **same atomic transaction**!

### Why This Works & Why Not

- **Why Triggers beat application-level logging:** Even if five different web apps, mobile APIs, or an admin typing raw SQL modify `Employee`, the trigger fires inside the database kernel every single time—guaranteed consistency and zero forgotten audit entries!
- **Why overusing Triggers is dangerous in large systems:** Triggers run **invisibly** behind the scenes, making bugs hard to trace, slowing down bulk inserts/updates (if a `FOR EACH ROW` trigger fires 100,000 times!), and risking **infinite cascading loops** (Table A's trigger updates Table B, whose trigger updates Table A!). Keep triggers small, fast, and focused on auditing/integrity.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present a clean **6-row Comparison Table** for **Primary Key vs. Foreign Key**.
2. Define **Trigger** clearly (event-driven stored SQL fired automatically on `INSERT`/`UPDATE`/`DELETE`).
3. List trigger **Timing** (`BEFORE`, `AFTER`, `INSTEAD OF`), **Granularity** (`FOR EACH ROW` vs. statement-level), and **3 common uses** (Auditing, Validation/Business Rules, Derived Columns/Synchronization).
4. Write a short, clean **`CREATE TRIGGER ... AFTER UPDATE ... FOR EACH ROW`** SQL example using `OLD` and `NEW`.

### High-Yield Exam Traps
1. **Calling a Trigger Manually with `CALL trg_name()`:** Wrong! Unlike a **Stored Procedure** (which you invoke explicitly via `CALL`), a **Trigger** can NEVER be called manually—it ONLY fires automatically when its bound event occurs!
2. **Using `OLD` in an `INSERT` Trigger or `NEW` in a `DELETE` Trigger:**
   - `INSERT`: only **`NEW`** exists (no old row!).
   - `DELETE`: only **`OLD`** exists (no new row!).
   - `UPDATE`: **both** `OLD` and `NEW` exist!
3. **Forgetting to Answer Both Parts of the Question:** Split your answer clearly into **Part 1 (PK vs. FK)** and **Part 2 (Trigger + Example)** so you capture full marks on both halves!
