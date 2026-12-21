---
id: sb-adba-2024-q24
title: Database Data Loss Case Study (Root Causes, Point-in-Time Recovery & Prevention)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Database Recovery, PITR, Backup Strategy & Incident Response
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 24
hasErrata: false
inMistakeVault: true
quickSummary: "1. When a banking database loses data (accidental DROP/DELETE without WHERE, disk/storage corruption, or ransomware), immediately freeze writes/isolate the system so transaction logs are not overwritten.\n2. Restore via Point-in-Time Recovery (PITR): restore last Full Backup + Incremental/Differential chain + replay Write-Ahead Logs (WAL/Redo) up to the exact second BEFORE the bad command.\n3. Prevent recurrence with the 3-2-1-1-0 backup rule (including an immutable/air-gapped copy), Least Privilege RBAC, change control, and regular restore drills."
memoryHook: "Data loss recovery = Freeze, Restore Full + Diff/Inc, Replay WAL to 1 second BEFORE the mistake (PITR), Verify checksums, then lock down with 3-2-1-1-0 backups and RBAC."
version: 1
tags:
  - dbms
  - data-loss
  - pitr
  - backup-recovery
  - disaster-recovery
  - case-study
  - sonali-bank
  - written
---

## Problem Statement

**Case Study (Database Data Loss):**
**During peak banking hours at 11:30 AM, a junior operator accidentally executes a `DELETE FROM transactions;` statement (missing the `WHERE` clause) on the production core database, wiping out millions of customer transaction records. Within minutes, branch tellers report missing balances.**

**As an Assistant Database Administrator (ADBA):**
1. **Identify the common root causes of database data loss in production environments.**
2. **Outline the exact step-by-step recovery procedure to restore the database with minimal data loss.**
3. **Recommend technical and administrative controls to prevent such incidents in the future.**

## Story Analogy: Rewinding the Security Camera Before the Spill

Imagine a bakery where the head baker takes a **full photograph of the display counter every midnight** (Full Backup) and keeps a **continuous CCTV recording of every single cake baked or sold minute-by-minute** (Transaction Log / WAL).

At **11:30 AM**, a clumsy intern accidentally knocks the entire shelf onto the floor! Does the baker throw away the whole morning's sales and go back to midnight? **No!**
1. First, the baker says **"Everyone freeze!"** so nobody tracks frosting over the evidence (**containment**).
2. Next, they recreate the midnight shelf from the midnight photo (**Restore Full Backup**).
3. Then they fast-forward the CCTV tape from 12:00 AM up to **11:29:59 AM** -- stopping **one exact second before** the intern bumped the shelf (**Point-in-Time Recovery / PITR**).
4. Every legitimate morning order is back intact, and the accident is completely erased!

## 1. Major Causes of Database Data Loss

| Category | Concrete Examples | Why RAID Alone Cannot Save You |
|---|---|---|
| **Human / Operator Error** | Running `DELETE`/`UPDATE` without `WHERE`, accidental `DROP TABLE` on production instead of staging. | RAID mirrors the accidental deletion onto all disks instantly. |
| **Software Bugs & Corrupt Migrations** | Faulty ETL script, bad schema patch, or broken application loop overwriting rows. | Valid SQL executed by an authorized app is faithfully replicated. |
| **Cyberattacks & Ransomware** | SQL injection dropping tables, compromised DBA credentials, ransomware encrypting data files and online backups. | Online replicas and network-mounted backups get encrypted too. |
| **Hardware & Storage Failure** | Simultaneous multi-disk failure beyond RAID tolerance, faulty controller writing corrupt blocks, power surge. | Exceeds local array fault tolerance. |
| **Physical Disasters** | Data center fire, flood, cooling failure, or building power outage. | Destroys the entire local server room. |

## 2. Step-by-Step Incident Response & Point-in-Time Recovery (PITR)

```
[12:00 AM]       [06:00 AM]        [11:29:59 AM]     [11:30:00 AM]
Full Backup  --> Diff Backup  -->  WAL / Redo Logs  |  X  (Accidental DELETE!)
     |                |                  |          |
     +----------------+------------------+----------+
       Restore base + apply diff + replay logs UP TO 11:29:59 AM (PITR)
```

### Phase A: Immediate Containment (First 5 Minutes)
1. **Pause Application Writes / Switch to Maintenance Mode:** Stop new transactions from modifying affected tables so no inconsistent balances build on top of missing rows and active log files are not recycled.
2. **Preserve Current Transaction Logs (Tail-of-Log Backup):** Immediately back up the active WAL / Redo / Binary logs before touching anything -- they contain every valid transaction between the last scheduled backup and `11:29:59 AM`.
3. **Notify Incident Command & Log Everything:** Open an incident ticket, note the exact timestamp and offending session/LSN (Log Sequence Number), and inform management and operations teams.

### Phase B: Recovery Execution (Point-in-Time Recovery)
1. **Provision an Isolated Recovery Instance (Staging/Standby):** Never overwrite the damaged production volume blindly until the restored copy is verified!
2. **Restore the Latest Verified Full Backup:** e.g., the `12:00 AM` base backup in `NORECOVERY` / recovery-pending mode.
3. **Apply Subsequent Differential / Incremental Backups:** e.g., the `06:00 AM` differential backup.
4. **Replay Archived & Tail Transaction Logs (`PITR`):** Replay WAL/Redo/Binlog entries sequentially and set the stop target (`recovery_target_time = '2024-02-23 11:29:59'` or the exact LSN/GTID right before the bad `DELETE`).
5. **Reconcile & Validate Data Integrity:**
   - Check row counts, primary/foreign key integrity, and total ledger debits = credits.
   - If valid transactions occurred *after* `11:30 AM` on unaffected tables, carefully reconcile/replay those delta records.
6. **Cutover & Resume Production:** Promote the verified recovered database (or selectively restore the recovered `transactions` table back into production), reopen branch access, and monitor closely.

### Phase C: Post-Incident Review (RCA)
- Measure actual **RPO** (data lost -- near zero with PITR!) and **RTO** (downtime duration) against SLA targets, and publish a blameless Root Cause Analysis report.

## 3. Prevention & Long-Term Resilience Controls

| Layer | Concrete Controls to Implement |
|---|---|
| **Access Control (RBAC & Least Privilege)** | Junior operators get **read-only** production access. Destructive DDL/DML (`DROP`, bulk `DELETE`) requires **Dual Control / Four-Eyes Approval** (Maker-Checker) and Just-in-Time (JIT) privileged access. |
| **Safe DBA Practices** | Enable `safe-updates` mode (`--safe-updates` / `SQL_SAFE_UPDATES=1` blocks `UPDATE`/`DELETE` without a `WHERE` key), always run a `SELECT` preview first, wrap manual fixes in `BEGIN ... ROLLBACK/COMMIT`, and color-code Production vs. Staging terminals. |
| **3-2-1-1-0 Backup Strategy** | **3** copies of data, **2** different media types, **1** off-site copy, **1** **immutable/air-gapped** copy (ransomware-proof), and **0** errors verified by automated restore drills. |
| **High Availability + Delayed Replica** | Maintain synchronous local HA for hardware failover PLUS a **time-delayed read replica** (e.g., delayed by 1–4 hours) so accidental `DROP`/`DELETE` statements can be recovered in minutes before reaching the delayed node! |
| **Database Auditing & Monitoring** | Enable audit logging (who ran what query and when) and configure SIEM alerts for mass-delete anomalies. |
| **Regular DR Drills** | Test full backup + PITR restore quarterly -- an untested backup is **not** a backup. |

## Written Exam Angle (Full-Marks Structure)

1. **Frame the answer around the 4 Incident Lifecycle stages:** Containment -> Point-in-Time Recovery (PITR) -> Validation/Reconciliation -> Prevention.
2. **Draw the PITR Timeline diagram** (Full Backup -> Diff/Inc -> WAL/Redo -> Stop at $T - 1\text{s}$).
3. **Define RPO and RTO** explicitly in the context of the banking SLA.
4. **Highlight the 3-2-1-1-0 rule, Least Privilege / Maker-Checker, and Delayed Replica** -- these three points immediately signal real-world banking DBA maturity.

## Exam Tips & Common MCQ Traps

- **RPO vs. RTO:** **RPO (Recovery Point Objective)** = maximum acceptable **data loss** measured backward in time (e.g., 5 minutes -> dictates backup/log-shipping frequency). **RTO (Recovery Time Objective)** = maximum acceptable **downtime** measured forward until systems are back online (e.g., 1 hour -> dictates hot standby/restore speed).
- **Synchronous Replication Does NOT Stop Human Error:** A synchronous mirror replicates `DROP TABLE` in milliseconds. Only **PITR logs**, **snapshots**, or a **delayed replica** rescue you from logical human error.
- **Always Test Restores:** The `"0"` in `3-2-1-1-0` stands for **0 errors after automated backup verification**.
