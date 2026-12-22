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
quickSummary: "1. Know the 3 physical layers: volatile RAM (buffers), production disk (live data files like .mdf + circular active log like .ldf/pg_wal), and off-server backup storage (static archive files .bak/.trn -- never live DBs).\n2. Differential backups read changed pages directly from the live DB via DCM flags (reset ONLY by a Full backup; Diff #2 ignores Diff #1 and logs); circular log reuse only overwrites slots after flushing + archiving.\n3. On an 11:30 AM accidental DELETE, freeze writes + take a Tail-of-Log backup, then run isolated PITR: 1 Full + 1 latest Diff + ALL Log backups after that latest Diff in order + Tail-of-Log, stopping at 11:29:59 AM; prevent with Maker-Checker, safe-updates, delayed replica, and 3-2-1-1-0 backups."
memoryHook: "Clerk's Desk (RAM), Live Filing Room (Main Binder + 5-Page Reusable Pad on disk), and Archive Warehouse across town (plain backup boxes): Diff #2 reads ticked pages straight from the live binder, and PITR restores 1 Full + 1 latest Diff + ALL Log envelopes after that Diff + Tail-of-Log, pausing at 11:29:59 AM."
version: 3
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

Imagine running a busy bank branch where every customer's money must stay safe no matter what goes wrong. In this branch, there are **3 completely different physical places**:

1. **The Clerk's Open Desk (Super Fast, Tiny, Wipes Out If the Lights Die):** This is where a clerk holds the single ledger sheet they are currently editing. If a blackout hits, anything sitting only on the desk scratchpad vanishes instantly.
2. **The Live Office Filing Room (Permanent Shelf Inside the Branch):** Sitting side by side on the shelf are **two separate paper items**:
   - **The Main Binder** (1,000 thick pages holding every customer's current balance, plus a front checklist sheet with 1,000 tiny `[ ]` checkboxes -- one per page).
   - **A 5-Page Reusable Writing Pad** (a wipe-clean diary). Every time money moves, the clerk writes that move onto the Reusable Pad and saves it on the shelf **first** -- before updating the Main Binder -- so a power cut can never lose a finished move.
3. **The Sealed Archive Warehouse Across Town (Completely Separate Building):** A quiet storage building holding **dead, frozen paper bundles** inside sealed cardboard boxes and thin paper envelopes. Nobody works there and no customer can withdraw cash from a cardboard box -- it exists purely to rebuild the branch after a disaster.

**Scene 1: Midnight (`12:00 AM`) -- Sending the Master Box**
At midnight, a runner walks into the Live Filing Room, photocopies **all 1,000 pages** of the Main Binder, seals them in a giant box labeled **`FULL-12AM`**, drives it to the Archive Warehouse, and resets all 1,000 tiny checkboxes in the Main Binder back to **`[ ]` (unchecked)**.

**Scene 2: Morning Activity, Reusable Pad Rotation & Checkpoints (`1:00 AM` to `10:00 AM`)**
All morning, clerks process deposits and withdrawals. Whenever a clerk edits Page 12, they scribble the move onto the **5-Page Reusable Writing Pad** and tick Page 12's checkbox to **`[✓]` (changed since midnight)**.
- Every 30 minutes, a runner copies only the newly written lines from the Reusable Pad into a thin envelope (`LOG-12:30AM`, `LOG-1:00AM`, ..., `LOG-11:00AM`) and delivers it to the Archive Warehouse.
- **How the Reusable Pad never overflows:** Once Page 1 of the 5-Page Pad has been safely updated in the Main Binder *and* copied into a Warehouse envelope, the clerk can safely **wipe Page 1 clean with an eraser** and reuse it for fresh transfers! *(Danger only happens if someone wipes a pad page BEFORE the runner copies it to the Warehouse -- or if the runner stops showing up, forcing the pad to swell until the room runs out of space!)*
- **Checkpoint #1 (`6:00 AM` -- Box `DIFF-6AM`):** A runner walks up to the **Main Binder** (never touching any envelopes!), spots 40 pages with a `[✓]` checkmark, photocopies just those 40 current pages into box **`DIFF-6AM`**, and sends it to the Warehouse. Crucially, the runner **leaves all 40 checkboxes ticked `[✓]`!**
- **Checkpoint #2 (`10:00 AM` -- Box `DIFF-10AM`):** Between 6:00 AM and 10:00 AM, clerks touch 60 more pages and edit Page 12 *500 more times*. At 10:00 AM, how does the runner build **`DIFF-10AM`**? They do **not** open `DIFF-6AM` and do **not** read the `LOG` envelopes! They simply walk straight back to the **Main Binder**, photocopy every page with a `[✓]` checkmark (`40 + 60 = 100` pages -- capturing Page 12 just once with its latest 10:00 AM balance!), and drive `DIFF-10AM` to the Warehouse. *(Only tonight's next `FULL-12AM` runner will clear those checkboxes back to `[ ]`!)*

**Scene 3: Disaster at `11:30:00 AM` -- Why Twin Mirrors Fail & Which Boxes Rescue Every Taka**
At **11:30:00 AM**, a junior clerk accidentally feeds the Main Binder's transaction sheets straight into a shredder! Even worse, the branch has an instant twin mirror cabinet that automatically copies every action from the main shelf -- so the mirror cabinet shreds its own pages at the exact same millisecond!

Does the branch manager panic and throw away 11.5 hours of legitimate morning business just to reset back to midnight? **Never!** The manager executes 4 calm moves:
1. **Shout "FREEZE!" & Scrape the Reusable Pad First:** Stop all teller desks immediately so nothing overwrites the Reusable Pad, and copy the unarchived last 30 minutes (`11:00:00 AM` to `11:29:59 AM`) off the pad into one final emergency envelope before anyone wipes it.
2. **Work on a Clean Back-Room Table:** Never blindly rebuild on top of the damaged front counter before checking the math.
3. **Pull the Exact Right Boxes From the Archive Warehouse:**
   - **`FULL-12AM`** (the complete 1,000-page midnight starting point).
   - **`DIFF-10AM`** (**skips `DIFF-6AM` completely!** Instantly fast-forwards all 100 changed pages straight to 10:00 AM).
   - **`LOG-10:30AM` AND `LOG-11:00AM`** (**EVERY thin envelope created *after* 10:00 AM, in exact order** -- never grab only `LOG-11:00AM` alone, because `LOG-11:00AM` only covers 10:30 to 11:00 and is missing 10:00 to 10:30!).
   - **The final emergency scraped pad strip (`11:00:00 AM` to `11:29:59 AM`)** -- stopping the replay at **`11:29:59 AM`**, one exact second *before* the shredder turned on!
4. **Verify Every Balance, Then Reopen:** Check that total deposits equal total withdrawals, swap the clean binder back onto the main counter, and reopen tellers.

**Scene 4: Locking the Branch So It Never Happens Again**
That evening, the manager installs 4 permanent safeguards:
- Junior clerks get **look-don't-touch badges**; touching the Main Binder requires a **senior supervisor standing beside them (two pairs of eyes)**.
- The shredder gets a **safety latch** that refuses to run unless you specify *exactly which single row number* you intend to remove.
- A **1-hour-delayed copy cabinet** sits in a side room -- if someone shreds the main binder at 11:30 AM, the delayed cabinet won't receive the mistake until 12:30 PM, giving a full hour to rescue every page intact!
- Keep **3 backup copies** (including one sealed in an untouchable fireproof vault thieves cannot reach) and practice a **mock disaster drill every 3 months**.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Clerk's open desk / scratchpad** | **Buffer Pool & Log Buffer (RAM)** -- Volatile memory holding hot data pages and unsent log bytes (wiped on power loss). |
| **Main Binder in Live Filing Room** | **Live Data Files (`.mdf`/`.ndf` in SQL Server; `base/` in PostgreSQL)** -- Production hard disk / SSD files storing actual live tables and rows. |
| **1,000 tiny `[ ]` / `[✓]` checkboxes in Main Binder** | **Differential Change Map (DCM) / Modified-Block Bitmap** -- Internal tracking map inside live data files marking pages changed since the last Full backup (reset ONLY by a Full backup). |
| **5-Page Reusable Writing Pad beside Main Binder** | **Active Transaction Log (`.ldf` in SQL Server; `pg_wal/` in PostgreSQL; `redo01.log` in Oracle)** -- Physical disk file(s) written first (Write-Ahead Logging / WAL) and reused circularly once flushed and archived. |
| **Sealed Archive Warehouse across town** | **Separate Off-Server Backup Storage (NAS, Tape, Cloud Object Storage like S3)** -- Holds plain static archive files (`.bak`, `.trn`, `.dump`, RMAN sets) -- **not** a live running database! |
| **Twin mirror cabinet shredding at the exact same second** | **RAID / Synchronous Replication** -- Protects against dead disks or server crashes, **never** against accidental human `DELETE`/`DROP` commands. |
| **Emergency scrape of the last 30 min off the Reusable Pad** | **Tail-of-Log Backup** -- Captures active log records written since the last scheduled log backup right up to the crash moment. |
| **`FULL-12AM` + `DIFF-10AM` + ALL `LOG`s after 10 AM + stop at `11:29:59 AM`** | **Point-in-Time Recovery (PITR)** -- Restores Full + latest Diff + every subsequent Log backup in strict chronological/LSN order, halting 1 second/LSN before the accidental `DELETE`. |
| **Look-don't-touch badge + two pairs of eyes** | **Least-Privilege RBAC + Dual Control (Maker-Checker / JIT Access)** -- Prevents juniors from executing destructive production SQL solo. |
| **Shredder safety latch requiring exact row ID** | **`SQL_SAFE_UPDATES=1` / `--safe-updates`** -- Blocks `DELETE`/`UPDATE` queries missing a primary-key `WHERE` clause. |
| **1-hour-delayed copy cabinet** | **Time-Delayed Read Replica** -- Intentionally lags replication by 1–4 hours to catch logical/human errors before they propagate. |
| **3 copies + untouchable vault + quarterly fire drill** | **3-2-1-1-0 Backup Rule + Quarterly DR Drills** -- 3 copies, 2 media types, 1 off-site, 1 immutable/air-gapped against ransomware, 0 restore errors. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Where Every Component Physically Lives (RAM vs. Disk vs. Backup Storage)

A common misconception is thinking backups live inside another live database or that the active transaction log lives only in RAM. Separate the **3 physical storage layers** cleanly:

| Layer | Exact IT Component | Physical Location | Live DB or Plain File? |
|---|---|---|---|
| **1. Volatile Memory** | **Buffer Pool & Log Buffer** | **RAM** | Temporary in-memory pages/log bytes (lost on sudden power cut) |
| **2. Production Storage** | **Live Data Files** (`.mdf`/`.ndf`, `base/`) + **Active Transaction Log** (`.ldf`, `pg_wal/`, `redo01.log`) | **Production Hard Disk / SSD** | Live engine-managed database files (active log uses **WAL** on disk for ACID Durability and rotates circularly) |
| **3. Off-Server Backup** | **Full (`.bak`), Differential (`.bak`), Log Backups (`.trn` / archived WAL)** | **Separate Storage** (different disk, NAS, tape, S3) | **Plain static archive files** -- NOT a live running database! *(A live real-time synced copy is **Replication**, not Backup.)* |

---

### B. Root Causes of Production Database Data Loss (Prompt Part 1)

| Root Cause | Concrete Production Example | Why Local RAID / Sync Mirrors Don't Stop It |
|---|---|---|
| **Human / Operator Error** | `DELETE`/`UPDATE` missing `WHERE`; running cleanup script against Production | Valid SQL command is faithfully replicated to every mirrored disk/standby immediately |
| **Software / Migration Bugs** | Faulty ETL job or broken release migration overwriting customer balances | Authorized application traffic replicates normally |
| **Cyberattacks & Ransomware** | SQL Injection dropping tables; ransomware encrypting DB files and online backup shares | Mounted backups get encrypted unless immutable/air-gapped |
| **Storage / Hardware Failure** | Multi-disk failure exceeding RAID tolerance; corrupt RAID controller firmware | Exceeds local hardware fault-tolerance budget |
| **Site Disasters** | Fire, flood, earthquake, or prolonged cooling/power loss in the server room | Destroys all co-located racks simultaneously |

---

### C. Code Proof: How Diff #2 Works (Without Reading Diff #1 or Logs) & Circular Log Reuse

Many people mistakenly think `Diff #2` merges `Diff #1 + Transaction Logs`. In reality, the database engine keeps a hidden **Differential Change Map (DCM)** bitmap right inside the live data file. Watch this concrete Python trace prove both **Differential mechanics** and **circular disk log rotation**:

```python
# === PROOF 1: Differential Backups Read Directly From the Live DB (via DCM Flags) ===
db_pages = {1: "A=100", 2: "B=200", 3: "C=300", 4: "D=400", 5: "E=500"}
dcm_flag = {1: 0,       2: 0,       3: 0,       4: 0,       5: 0}

# 12:00 AM -- FULL backup copies all pages AND resets every DCM flag to 0
full_12am = dict(db_pages)
dcm_flag = {p: 0 for p in dcm_flag}

# 12:00 AM -> 06:00 AM -- Page 2 is modified 3 times
db_pages[2] = "B=210"; dcm_flag[2] = 1
db_pages[2] = "B=220"; dcm_flag[2] = 1
db_pages[2] = "B=250"; dcm_flag[2] = 1

# 06:00 AM -- DIFF #1 reads ONLY dcm_flag == 1 directly from db_pages (DOES NOT reset flags!)
diff_6am = {p: db_pages[p] for p, flag in dcm_flag.items() if flag == 1}
# diff_6am -> {2: "B=250"}  (only latest 6 AM state of Page 2!)

# 06:00 AM -> 10:00 AM -- Page 2 modified again + Page 5 modified
db_pages[2] = "B=299"; dcm_flag[2] = 1
db_pages[5] = "E=550"; dcm_flag[5] = 1

# 10:00 AM -- DIFF #2 ignores diff_6am AND ignores transaction logs! Reads dcm_flag == 1 directly:
diff_10am = {p: db_pages[p] for p, flag in dcm_flag.items() if flag == 1}
# diff_10am -> {2: "B=299", 5: "E=550"}  (automatically supersedes diff_6am!)
```

```python
# === PROOF 2: Circular Reuse ("Overwriting the Diary") of Active Log on Disk ===
active_log_on_disk = [None, None, None, None]  # Fixed 4-slot ring buffer (.ldf / redo / WAL)
write_pos = 0

for tx in ["Tx1", "Tx2", "Tx3", "Tx4", "Tx5"]:
    # Engine ONLY reuses slot `write_pos` after the old entry is BOTH:
    # (1) flushed to live data files (checkpoint) AND (2) archived into a Log Backup file!
    active_log_on_disk[write_pos] = tx
    write_pos = (write_pos + 1) % 4  # Wraps 0 -> 1 -> 2 -> 3 -> 0 without growing infinitely!
# After Tx5: active_log_on_disk == ["Tx5", "Tx2", "Tx3", "Tx4"]
```

**Dry-Run Verification Takeaways:**
- `diff_10am` never touches `diff_6am` and never reads any `.trn` / archived WAL file -- it captures `{2: "B=299", 5: "E=550"}` straight from the live database, storing Page 2 only once with its latest state.
- In `FULL` / `ARCHIVELOG` / `archive_mode=on` recovery modes, if an admin **forgets to schedule Log Backups**, the engine refuses to overwrite old ring-buffer slots, so `.ldf` / `pg_wal/` swells until the hard drive hits 0 bytes free and the database halts!

---

### D. Exact Step-by-Step PITR Recovery Procedure (Prompt Part 2)

```text
[12:00 AM]     [06:00 AM]       [10:00 AM]        [10:30]    [11:00]    [11:29:59] | [11:30:00]
FULL-12AM  --> (DIFF-6AM)  -->  DIFF-10AM    -->  LOG-10:30  LOG-11:00  TAIL-LOG   | X (DELETE!)
    |             skip!             |                 |          |          |
    +-------------------------------+-----------------+----------+----------+
    Restore 1 FULL + 1 LATEST DIFF + ALL LOGS AFTER THAT DIFF (in order) + TAIL-OF-LOG
                         Stop replay cleanly at 11:29:59 AM (PITR)
```

1. **Phase 1 -- Immediate Containment (Minutes 0–5):**
   - Switch the application to **maintenance / read-only mode** (freeze writes) so no new banking transactions build on corrupt balances and active log slots are not pushed toward reuse.
   - Immediately execute a **Tail-of-Log Backup** (`BACKUP LOG ... WITH NO_TRUNCATE` / archive active WAL) to preserve `11:00:00 AM -> 11:29:59 AM` safely off-server.
   - Pinpoint the exact timestamp and **LSN (Log Sequence Number) / GTID** of the bad `DELETE FROM transactions;` statement from audit/WAL logs.
2. **Phase 2 -- Isolated Point-in-Time Recovery (PITR):**
   - Provision a clean **staging/recovery server** (never overwrite production blindly before validating the restored ledger).
   - Restore the exact unbroken recovery chain in strict order:
     1. **`FULL-12AM`** (with `NORECOVERY` so the engine stays ready for more files).
     2. **`DIFF-10AM`** (the **single latest Differential** -- skip `DIFF-6AM` completely!).
     3. **`LOG-10:30AM` AND `LOG-11:00AM`** (**every single Log Backup created after `DIFF-10AM`, in strict chronological/LSN order** -- never skip one and never take only the last log alone!).
     4. **`Tail-of-Log` (`11:00:00 -> 11:29:59`)** with `STOPAT = '2024-02-23 11:29:59'` / `recovery_target_time` (or `recovery_target_lsn` right before the bad `DELETE`), then bring the recovery DB online (`WITH RECOVERY`).
3. **Phase 3 -- Ledger Reconciliation, Cutover & RCA:**
   - Verify row counts, foreign keys, and double-entry accounting invariants ($\sum \text{Debits} = \sum \text{Credits}$).
   - Export/merge the recovered `transactions` table (or promote the verified instance after merging any unaffected post-11:30 AM deltas), reopen teller access, and publish a blameless **Root Cause Analysis (RCA)** recording actual **RPO** and **RTO**.

---

### E. Technical & Administrative Controls to Prevent Recurrence (Prompt Part 3)

| Control Category | Specific Control | How It Prevents the 11:30 AM Wipeout |
|---|---|---|
| **Administrative / Access** | **Least-Privilege RBAC + Dual Control (Maker-Checker / JIT)** | Juniors get read-only production access; any destructive DML/DDL requires peer approval + time-bound elevation |
| **Database Guardrails** | **`SQL_SAFE_UPDATES=1` / `--safe-updates` + Prod Prompt Warnings** | Engine automatically rejects `DELETE`/`UPDATE` lacking a primary-key `WHERE` clause |
| **Architecture** | **Time-Delayed Read Replica (1–4 hour lag)** | Accidental `DELETE` at 11:30 AM does not hit the delayed replica until 12:30 PM, enabling instant table recovery |
| **Backup Resilience** | **3-2-1-1-0 Backup Rule + Automated Log Archiving** | 3 copies, 2 media, 1 off-site, 1 immutable/air-gapped (ransomware-proof), 0 restore errors |
| **Operational Hygiene** | **Quarterly Automated Restore Drills + Transaction Wrapping** | Proves backup chains actually restore within RTO/RPO; enforces `BEGIN; ... SELECT check ... COMMIT;` workflows |

### F. Why This Works & Why Not Simpler Shortcuts

- **Why NOT restore only `FULL-12AM`?** You would permanently erase **11.5 hours of legitimate morning banking transactions**, violating banking RPO and causing severe financial reconciliation failure.
- **Why NOT restore `FULL-12AM` + `DIFF-10AM` + ONLY `LOG-11:00AM`?** Because `LOG-11:00AM` only contains transactions from `10:30` to `11:00` -- skipping `LOG-10:30AM` breaks the LSN chain and leaves a 30-minute hole! You MUST replay **ALL** log backups after the latest Differential in exact order.
- **Why NOT rely solely on RAID or Synchronous Replication?** Both copy the valid `DELETE FROM transactions;` instantaneously to every disk and standby node; they protect against **hardware crashes**, not **human mistakes**.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Part 1 (Root Causes):** List 4–5 concrete causes (Human Error, Software Bugs, Cyberattack/Ransomware, Hardware Failure, Site Disaster) and explicitly note why RAID/Sync Replication does not stop human `DELETE`.
2. **Part 2 (Architecture + PITR Recovery Chain):** Draw the 3 physical layers (RAM / Production Disk `.mdf`+`.ldf` / Off-Server Static Archives `.bak`+`.trn`), sketch the timeline, and write the exact restore chain: **Freeze + Tail-of-Log -> `1 Full` + `1 latest Diff` (skip earlier Diffs) + `ALL subsequent Log Backups in order` + `Tail-of-Log` stopping at `11:29:59 AM` -> Reconcile -> Cutover**.
3. **Part 3 (Prevention Controls):** Group into **Access/Process** (RBAC, Maker-Checker, Quarterly Drills) and **Technical** (`SQL_SAFE_UPDATES=1`, Time-Delayed Replica, 3-2-1-1-0 immutable backups).

### Top 5 High-Yield Exam & MCQ Traps
- **Trap 1 -- Backups vs. Live Databases:** Backups (`.bak`, `.trn`, `.dump`) are **static archive files** on separate storage, NOT live running databases. Keeping a live synced secondary DB is **Replication**, not Backup.
- **Trap 2 -- What Resets the Differential Change Map (DCM)?** **ONLY a `Full` backup** resets it! Differential and Transaction Log backups do **not** reset it *(note: SQL Server's `COPY_ONLY` full backup also intentionally leaves the DCM untouched so it won't break the scheduled differential chain)*.
- **Trap 3 -- Exact Restore Formula:** `1 Full` + `1 latest Diff` (skip older Diffs) + **`ALL` Log backups taken after that latest Diff** in strict order + `Tail-of-Log`. Skipping an earlier Diff is fine; skipping *any* Log backup after the latest Diff breaks recovery!
- **Trap 4 -- Active Transaction Log Location:** Committed WAL/Redo records sit on **non-volatile Hard Disk / SSD** (`.ldf` / `pg_wal/` / `redo.log`), NOT only in RAM -- that is what guarantees ACID **Durability** across sudden power cuts.
- **Trap 5 -- RPO vs. RTO & Full Disk Halts:** **RPO** = max acceptable **data loss** backward in time; **RTO** = max acceptable **downtime** forward in time. Forgetting Log Backups in `FULL`/`ARCHIVELOG` mode prevents circular log reuse and fills the disk until the DB halts!
