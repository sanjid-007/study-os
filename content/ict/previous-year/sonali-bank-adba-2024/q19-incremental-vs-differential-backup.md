---
id: sb-adba-2024-q19
title: Incremental vs. Differential Backup & Best Strategy for Banking Systems
track: ict
trackLabel: ICT & Computer
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: Data Backup Strategies, RTO/RPO & Banking Recovery
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 19
hasErrata: false
inMistakeVault: true
quickSummary: "1. Incremental Backup saves ONLY data changed since the LAST backup of ANY type -> smallest storage, LESS redundant data, fastest nightly backup, but SLOW and fragile restore (requires Last Full + EVERY daily incremental in exact order).\n2. Differential Backup saves ALL data changed since the LAST FULL backup -> MORE redundant data (repeats earlier days' changes), slower nightly backup, but FAST and reliable 2-step restore (needs ONLY Last Full + Latest 1 Differential).\n3. Banking Recommendation: Differential Backup (paired with periodic Full + continuous Transaction Log backups) is superior because banks prioritize rapid Recovery Time Objective (RTO) and zero single-link restore failure risk."
memoryHook: "Nabila's novel drafts: Incremental = tiny daily sticky notes (LESS redundant copies, FAST nightly save, SLOW fragile 5-step restore); Differential = growing weekly binder since Sunday (MORE redundant copies, FAST 2-step restore -- king of Banking RTO)."
version: 2
tags:
  - infrastructure
  - backup-recovery
  - incremental-vs-differential
  - rto-rpo
  - banking-ict
  - sonali-bank
  - written
---

## Problem Statement

Differentiate between **Incremental Backup** and **Differential Backup**. Which one is **more suitable for a banking system** and why?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Nabila**, an author writing a 500-page novel. Every **Sunday night**, she photocopies the **entire book** and locks it safely in a drawer. Then on **Monday, Tuesday, Wednesday, and Thursday**, she edits **10 brand-new pages each day**.

Two different assistants offer to protect her weekday work -- watch how differently they behave:

**Scene 1: Assistant 1 -- The Tiny Daily Sticky-Note Method**
Assistant 1 hates copying any page twice:
- **Monday night:** Copies **ONLY Monday's 10 pages** into Envelope `Mon`.
- **Tuesday night:** Copies **ONLY Tuesday's 10 pages** into Envelope `Tue`.
- **Wednesday night:** Copies **ONLY Wednesday's 10 pages** into Envelope `Wed`.
- **Thursday night:** Copies **ONLY Thursday's 10 pages** into Envelope `Thu`.

Every single night, Assistant 1 finishes in two minutes flat and uses almost zero paper -- **no page is ever duplicated!**
*Now watch what happens if Nabila's desk catches fire on Thursday night:* To put her novel back together, Nabila MUST open **FIVE separate bundles in strict exact order**: **`Sunday Full` + `Mon` + `Tue` + `Wed` + `Thu`**! Worse yet, imagine coffee spilled on **Tuesday's envelope** and ruined it -- suddenly Wednesday's and Thursday's edits cannot line up cleanly on top of the broken gap! One ruined link in the chain wrecks the whole recovery!

**Scene 2: Assistant 2 -- The Growing Weekly Binder Method**
Assistant 2 takes a smarter, safety-first approach -- always comparing back to **Sunday's complete book**:
- **Monday night:** Copies everything changed since Sunday (`Mon` = **10 pages**).
- **Tuesday night:** Copies everything changed since Sunday (`Mon + Tue` = **20 pages**).
- **Wednesday night:** Copies everything changed since Sunday (`Mon + Tue + Wed` = **30 pages**).
- **Thursday night:** Copies everything changed since Sunday (`Mon + Tue + Wed + Thu` = **40 pages**).

Notice the clear trade-off: Assistant 2 takes longer each night and uses more paper, because Monday's 10 pages get **copied over and over again** on Tuesday, Wednesday, and Thursday (**MORE repeated/redundant copies!**).
*Now watch what happens when Nabila's desk catches fire on Thursday night:* Nabila grabs **ONLY TWO bundles**: **`Sunday Full` + `Thursday Binder`**! Done in minutes! Even if coffee completely destroyed Tuesday's AND Wednesday's binders, Nabila doesn't even touch them -- her entire novel comes back fast and 100% intact!

**Scene 3: Which Assistant Should a Bank Hire?**
Picture a nationwide bank whose core system crashes during business hours. Every single minute ATMs, branches, and mobile transfers stay down causes huge financial loss, angry crowds, and central bank penalties! Extra storage shelves for larger nightly copies cost very little compared to hours of bank-wide outage. Therefore, a bank hires **Assistant 2** (fast 2-step restoration + zero fragile-chain risk) -- AND adds a tiny continuous receipt roll recording every customer transaction minute by minute between nightly copies so not even a single taka is lost!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Sunday complete photocopy of all 500 pages** | **Full Backup** -- Complete baseline copy of the entire database; clears the archive bit. |
| **Assistant 1's tiny daily sticky-note envelopes** | **Incremental Backup** -- Copies ONLY blocks changed since the **last backup of ANY type** (Full or Incremental). |
| **Assistant 2's growing cumulative weekly binder** | **Differential Backup** -- Copies ALL blocks changed since the **last FULL backup**. |
| **Copying Monday's pages again on Tue, Wed, Thu** | **Higher Data Redundancy (in Differential)** -- Earlier daily changes are repeatedly stored until the next Full backup. |
| **Opening 5 sequential envelopes vs. grabbing ONLY 2 bundles** | **Restore Complexity & RTO (Recovery Time Objective)** -- Incremental requires Full + every daily tape; Differential needs ONLY **Last Full + Latest 1 Differential**. |
| **Coffee ruining Tuesday's envelope breaking the chain** | **Single-Point Chain Failure Risk** -- In Incremental chains, 1 corrupted intermediate backup blocks restoring later days. |
| **Tiny continuous minute-by-minute receipt roll** | **Transaction Log / WAL / Redo Log Backups** -- Enables near-zero **RPO (Recovery Point Objective)** and exact **Point-in-Time Recovery (PITR)**. |
| **Checking a little "already copied" pencil mark on each page** | **Archive Bit** -- Cleared by Full and Incremental backups; left **unchanged** by Differential backups. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Side-by-Side Technical Comparison

| Dimension | Incremental Backup | Differential Backup |
|---|---|---|
| **Scope of Data Copied** | Only blocks modified since the **most recent backup of ANY type** (Full or Incremental) | All blocks modified since the **most recent FULL backup** |
| **Data Redundancy** | **Less redundant data** (each day's change is stored only once per cycle) | **More redundant data** (earlier daily changes are copied repeatedly each night until next Full) |
| **Nightly Backup Speed** | **Fastest** (smallest nightly delta) | **Slower** than incremental (grows larger each day after the Full backup) |
| **Storage & Bandwidth Used** | **Lowest** disk space and WAN bandwidth | **Moderate-to-High** (more than incremental, far less than daily Full) |
| **Restoration Speed (RTO)** | **Slow & complex** -- must restore Last Full + **every** incremental in exact chronological order | **Fast & simple** -- requires ONLY **Last Full + Latest 1 Differential** |
| **Restore Failure Risk** | **High** -- corruption of ANY single intermediate incremental breaks recovery for all subsequent days | **Low** -- earlier differentials are completely independent and skipped during restore |
| **Archive Bit Behavior** | **Clears** the archive bit after completion | **Does NOT clear** the archive bit |

---

### B. Concrete Quantitative Walkthrough (Sunday Full = `100 GB`, Daily New Changes = `10 GB/day`)

Trace both strategies across five days (Sunday through Thursday) to see the exact math behind redundancy, storage, and restore steps:

```text
INCREMENTAL BACKUP TIMELINE:
Sun [Full: 100 GB] -> Mon [+10 GB] -> Tue [+10 GB] -> Wed [+10 GB] -> Thu [+10 GB]
  Total Weekly Storage = 100 + 10 + 10 + 10 + 10 = 140 GB  (LESS redundant data!)
  Thursday Crash Restore = Sun + Mon + Tue + Wed + Thu     (5 sequential steps -- SLOW & FRAGILE!)

DIFFERENTIAL BACKUP TIMELINE:
Sun [Full: 100 GB] -> Mon [10 GB]  -> Tue [20 GB]  -> Wed [30 GB]  -> Thu [40 GB]
  Total Weekly Storage = 100 + 10 + 20 + 30 + 40 = 200 GB  (60 GB MORE redundant data!)
  Thursday Crash Restore = Sun Full (100 GB) + Thu Diff (40 GB)  (ONLY 2 steps -- FAST & SAFE!)
```

| Metric (Sun--Thu Cycle) | Incremental | Differential |
|---|---|---|
| **Thursday Night Backup Size** | `10 GB` (fastest nightly write) | `40 GB` (4x larger nightly write) |
| **Total Backup Storage Consumed** | **`140 GB`** (0 GB duplicated) | **`200 GB`** (`60 GB` duplicated -> MORE redundant data) |
| **Files Needed to Restore Thursday Crash** | **5 files** (`Full + Mon + Tue + Wed + Thu`) | **2 files** (`Full + Thu` ONLY!) |
| **Impact if Tuesday's Backup Is Corrupted** | **Catastrophic** (Wed & Thu cannot replay cleanly!) | **Zero impact** (Tuesday is not even needed!) |

---

### C. Why Differential Backup Is More Suitable for Banking Systems

For a Core Banking System (CBS), **Differential Backup** -- combined with scheduled **Full Backups** and frequent **Transaction Log (WAL / Redo Log) Backups** -- is clearly more suitable than pure Incremental Backup:

1. **Strict Recovery Time Objective (RTO):** Banking SLAs and central bank continuity guidelines demand restoring core services rapidly. Restoring **2 backup sets** (Last Full + Latest Differential) is dramatically faster and far less error-prone under high-stress outage conditions than mounting and replaying a 6-day sequential incremental chain.
2. **Eliminating Fragile Chain-Break Risk:** In banking, losing Thursday's transactions because Tuesday's tape had a bad sector is completely unacceptable. Differential backups eliminate inter-day dependency completely.
3. **Affordable Storage vs. Extreme Downtime Cost:** Enterprise SAN/object backup storage is inexpensive compared to the financial, legal, and reputational cost of even 60 minutes of banking outage.
4. **Layered Enterprise Banking Architecture:**
   - **Weekly (or Daily off-peak):** Full Backup.
   - **Daily / Every 6--12 Hours:** Differential Backup (fast 2-step RTO).
   - **Every 5--15 Minutes (Continuous):** Transaction Log / WAL Backup (achieves near-zero **RPO** and exact **Point-in-Time Recovery**).
   - **Off-site Resilience (`3-2-1-1-0` Rule):** 3 copies, 2 media types, 1 off-site, 1 immutable/air-gapped (ransomware-proof), 0 restore errors.

---

### D. Why This Works & Why Not Other Approaches

- **Why NOT run Full Backups every single hour?**
  A 50 TB banking database cannot copy 50 TB every hour without saturating storage I/O, starving live customer transactions, and blowing out storage budgets. Full + Differential + Log backups balance backup load and restore speed cleanly.
- **When IS Incremental Backup actually preferred over Differential?**
  Incremental shines when **network bandwidth or storage space is severely constrained** and **RTO is less strict** -- for example, backing up thousands of employee laptops or massive multi-terabyte cloud file archives over slow WAN links (especially when using modern **Synthetic Full** consolidation at the storage server!).

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Define Both Clearly (2 lines each):** Anchor Incremental to *"since the last backup of ANY type"* and Differential to *"since the last FULL backup."*
2. **Draw the 6-Row Comparison Table:** Scope, **Data Redundancy** (Less vs. More), Backup Speed, Storage Space, Restore Steps/Speed (**RTO**), Failure Risk, and Archive Bit behavior.
3. **Draw the Mini Sun--Thu Diagram:** Show `Full + 4 Incrementals = 5 restore steps` vs. `Full + Latest Differential = 2 restore steps`.
4. **Banking Verdict Section:** Clearly pick **Differential Backup** (paired with Full + Transaction Log backups) citing **lower RTO**, **higher restore reliability**, and **near-zero RPO via WAL/Redo logs**.

### Common Exam Traps to Avoid
- **THE #1 REDUNDANCY REVERSAL TRAP:** Never flip which one has more redundant data! **Differential** stores **MORE redundant data** (Monday's changes repeat on Tue, Wed, Thu); **Incremental** stores **LESS redundant data** (each change saved once).
- **Archive Bit MCQ Trap:** **Full** and **Incremental** **CLEAR** the archive bit; **Differential** (and Copy) **DOES NOT CLEAR** the archive bit!
- **RTO vs. RPO Trap:** Differential primarily improves **RTO** (faster restore time), while frequent **Transaction Log backups** improve **RPO** (less data lost). Mentioning both earns top DBA marks.
