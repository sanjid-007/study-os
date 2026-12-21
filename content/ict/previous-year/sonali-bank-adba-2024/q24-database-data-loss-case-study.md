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
quickSummary: "1. On production data loss (e.g., accidental DELETE without WHERE at 11:30 AM), immediately freeze writes and save the active transaction log tail so recent changes are not overwritten.\n2. Run Point-in-Time Recovery (PITR) on an isolated server: restore Last Full Backup + Differential/Incremental + replay WAL/Redo logs stopping at 11:29:59 AM (1 exact second BEFORE the bad query).\n3. Prevent recurrence with Least-Privilege RBAC + Maker-Checker, safe-updates mode, a time-delayed replica, and 3-2-1-1-0 backups (with an immutable/air-gapped copy + quarterly restore drills)."
memoryHook: "Bakery spill recovery: Freeze the kitchen (pause writes + save tail log), rebuild from the midnight photo (Full Backup), replay the CCTV tape stopping at 11:29:59 AM (PITR), then lock the kitchen with Maker-Checker, delayed replica, and 3-2-1-1-0 backups."
version: 2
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
During peak banking hours at **11:30 AM**, a junior operator accidentally runs `DELETE FROM transactions;` (forgetting the `WHERE` clause) on the production core database, wiping out millions of customer transaction records. Within minutes, branch tellers report missing balances.

As an Assistant Database Administrator (ADBA):
1. Identify the **common root causes** of database data loss in production.
2. Outline the **exact step-by-step recovery procedure** to restore data with minimal loss.
3. Recommend **technical and administrative controls** to prevent future incidents.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a busy city bakery that opens at midnight and sells thousands of custom cakes every morning. The wise head baker follows two strict habits every single day:
- Every night at **12:00 AM**, she takes one **complete photograph of the entire display counter** and locks a copy in a fireproof safe across town.
- All morning long, a **continuous security camera** records every single cake baked, decorated, and sold, second by second.

**Scene 1: Disaster at 11:30 AM**
At **11:30:00 AM**, a brand-new intern tries to sweep one crumb off the shelf, bumps the whole display stand, and sends **every single cake crashing to the floor**! Even worse, the bakery has twin display mirrors that instantly copy whatever happens on the main shelf -- so the mirror shelf collapses at the exact same millisecond! (Notice why twin mirrors alone NEVER save you from human clumsiness!)

**Scene 2: How the Head Baker Rescues the Entire Morning**
Does the head baker panic and throw away all 11 hours of legitimate morning orders just to reset back to midnight? **Never!** She executes 4 calm steps:
1. **Shout "EVERYONE FREEZE!" (Contain the Spill):** She pauses the front counter immediately so customers don't walk through frosting and so the security camera tape isn't accidentally erased by new recordings. She saves the latest camera reel safely first.
2. **Rebuild on a Spare Back Table First:** She does NOT blindly start rebuilding on the messy main floor. She sets up a clean spare table in the back room.
3. **Photo + Fast-Forward to 11:29:59 AM:** She lays out the **12:00 AM midnight photo**, then replays the morning security camera reel minute-by-minute -- pressing **PAUSE at `11:29:59 AM`**, literally **one second before** the intern bumped the shelf! Every single legitimate morning cake is restored, and the clumsy crash is completely erased from history!
4. **Verify Every Order, Then Reopen:** She counts every cake against the receipt register before wheeling the clean shelf back to the front counter.

**Scene 3: Making Sure It Never Happens Again**
That evening, the head baker changes four kitchen rules:
- New interns only get **look-don't-touch badges**; touching the main shelf requires a **senior baker standing right beside them (two pairs of eyes)**.
- Heavy shelves get a **safety latch** that refuses to tip unless you specify *exactly which single tray* you are lifting.
- She keeps a **1-hour-delayed copy shelf** in another room -- if someone knocks over the front shelf at 11:30 AM, the delayed copy won't receive the mistake until 12:30 PM, giving a full hour to grab the intact cakes!
- She keeps **3 copies** of her recipe books (including one locked inside a vault thieves cannot touch) and practices a **mock spill drill every 3 months**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Twin mirror shelf crashing at the exact same second** | **RAID / Synchronous Replication** -- Protects against dead disks, NEVER against human `DELETE`/`DROP` errors! |
| **12:00 AM full counter photograph** | **Full Base Backup** -- Complete snapshot of all database files at midnight. |
| **Second-by-second morning security camera reel** | **Transaction Logs / WAL (Write-Ahead Log) / Redo / Binlogs** -- Sequential log of every committed transaction. |
| **Shout "Freeze!" & save latest camera reel first** | **Write Freeze / Maintenance Mode + Tail-of-Log Backup** -- Stops cascading corruption and preserves active logs up to `11:29:59 AM`. |
| **Photo + replay tape pausing at `11:29:59 AM`** | **Point-in-Time Recovery (PITR)** -- Restores Full + Diff/Inc + replays WAL stopping 1 second (or 1 LSN) before the accidental `DELETE`. |
| **Look-don't-touch badge + two pairs of eyes** | **Least-Privilege RBAC + Dual Control (Maker-Checker / JIT Access)** -- Juniors cannot run destructive production SQL alone. |
| **Safety latch requiring exact single tray name** | **`SQL_SAFE_UPDATES=1` / `--safe-updates`** -- Blocks `DELETE`/`UPDATE` queries lacking a primary-key `WHERE` clause. |
| **1-hour-delayed copy shelf** | **Time-Delayed Read Replica** -- Delays replication by 1-4 hours so accidental drops can be rescued before reaching it. |
| **3 copies + untouchable vault + quarterly mock drill** | **3-2-1-1-0 Backup Rule + Quarterly DR Drills** -- 3 copies, 2 media, 1 off-site, 1 immutable/air-gapped, 0 restore errors. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Root Causes of Production Database Data Loss

| Root Cause | Concrete Production Example | Why Local RAID / Sync Mirrors Don't Stop It |
|---|---|---|
| **Human / Operator Error** | `DELETE`/`UPDATE` missing `WHERE`; running test cleanup on Production | Valid SQL command is faithfully mirrored to every disk/standby immediately |
| **Software / Migration Bugs** | Faulty ETL job or bad deployment script overwriting balances | Authorized application traffic replicates normally |
| **Cyberattacks & Ransomware** | SQL Injection dropping tables; ransomware encrypting DB files & mounted backups | Online backups get encrypted unless air-gapped/immutable |
| **Storage / Hardware Failure** | Multi-disk failure exceeding RAID tolerance; corrupt RAID controller | Exceeds hardware fault-tolerance budget |
| **Site Disasters** | Fire, flood, prolonged cooling/power loss in the server room | Destroys all local racks together |

### B. Exact Point-in-Time Recovery (PITR) Timeline & Procedure

```text
[12:00 AM]       [06:00 AM]        [11:29:59 AM]     [11:30:00 AM]
Full Backup  --> Diff Backup  -->  WAL / Redo Logs  |  X  (Accidental DELETE!)
     |                |                  |          |
     +----------------+------------------+----------+
       Restore base + apply diff + replay logs UP TO 11:29:59 AM (PITR)
```

1. **Phase 1 -- Immediate Containment (Minutes 0-5):**
   - Put the application into maintenance/read-only mode so no new transactions build on corrupted balances.
   - Immediately run a **Tail-of-Log Backup** so active WAL/Redo segments containing `06:00 AM -> 11:29:59 AM` are safely archived before rotation.
   - Record the exact timestamp and **LSN (Log Sequence Number) / GTID** of the destructive `DELETE`.
2. **Phase 2 -- Isolated PITR Restore:**
   - Provision a clean **staging/recovery instance** (never blindly overwrite production before verification).
   - Restore the `12:00 AM` **Full Backup** (in `NORECOVERY` / recovery mode) -> apply the `06:00 AM` **Differential Backup**.
   - Replay archived + tail WAL/Redo logs with `recovery_target_time = '2024-02-23 11:29:59'` (or `recovery_target_lsn` right before the `DELETE`).
3. **Phase 3 -- Ledger Reconciliation & Cutover:**
   - Verify row counts, foreign keys, and accounting balance ($\sum \text{Debits} = \sum \text{Credits}$).
   - Merge any legitimate post-11:30 AM deltas on unaffected tables, cut over traffic (or selectively restore the `transactions` table), and publish a blameless **Root Cause Analysis (RCA)** measuring actual **RPO** and **RTO**.

### C. Why Not Just Restore Last Night's Full Backup?

Restoring only the `12:00 AM` Full Backup would wipe out **11.5 hours of legitimate morning banking transactions** (huge RPO violation and financial chaos!). Combining **Full + Differential + WAL Replay (PITR)** shrinks data loss (**RPO**) to **near zero**!

## 4. Written Exam Blueprint & Common Traps

- **RPO vs. RTO Trap:**
  - **RPO (Recovery Point Objective):** Maximum acceptable **data loss** looking *backward* in time (controls backup/log-shipping frequency).
  - **RTO (Recovery Time Objective):** Maximum acceptable **downtime** looking *forward* until systems are back online (controls standby/restore speed).
- **Must-Write Banking DBA Keywords:** Always include **Tail-of-Log Backup**, **PITR (stop at $T - 1\text{s}$ / LSN)**, **3-2-1-1-0 Backup Rule (immutable/air-gapped against ransomware)**, **Maker-Checker (Dual Control)**, and **Time-Delayed Replica**.
