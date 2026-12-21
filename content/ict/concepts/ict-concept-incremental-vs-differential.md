---
id: ict-concept-incremental-vs-differential
title: Incremental vs. Differential Backups (Daily Backup Speed vs. Restore Speed)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Infrastructure
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Think of taking a Full Backup on Sunday like photocopying an entire 500-page diary: Incremental backups only copy pages changed since YESTERDAY (tiny & fastest every night, but restoring Friday needs Sunday + Mon + Tue + Wed + Thu + Fri -- break ONE link and the chain snaps!).\nDifferential backups always copy EVERYTHING changed since SUNDAY's full backup (grows bigger each day, but restoring Friday needs ONLY TWO pieces: Sunday Full + Friday Differential!)."
memoryHook: "Incremental = tiny daily step since LAST backup (fast backup, slow fragile chain restore); Differential = cumulative stack since last FULL backup (grows daily, lightning-fast 2-file restore)."
version: 1
tags:
  - concepts
  - infrastructure
  - backup
  - incremental-backup
  - differential-backup
  - disaster-recovery
---

## The Real-Life Story

Imagine backing up your 500-page accounting ledger starting with a **Full Backup every Sunday night**:

- **Incremental Backup (The "Since Yesterday" Relay Chain):**
  - Monday night: copy only the 5 new pages from Monday.
  - Tuesday night: copy only the 6 new pages from Tuesday.
  - Wednesday night: copy only the 4 new pages from Wednesday.
  - **Super fast & tiny every night!** *But* if your server crashes Thursday morning, you must restore **Sunday Full + Monday + Tuesday + Wednesday** in strict order. Worse, if Tuesday's backup file gets corrupted, **Wednesday becomes completely useless** (broken chain)!
- **Differential Backup (The "Since Sunday" Snowball):**
  - Monday night: copy Monday's 5 pages.
  - Tuesday night: copy Monday + Tuesday (11 pages).
  - Wednesday night: copy Monday + Tuesday + Wednesday (15 pages).
  - **Slightly slower & bigger each night** as the snowball grows through the week -- *but* if your server crashes Thursday morning, you ignore Monday and Tuesday completely and restore **ONLY TWO FILES: Sunday Full + Wednesday Differential!** Fast RTO and zero fragile chain!

```
  INCREMENTAL RESTORE (4 files, fragile chain):
  [Sun Full] -> [Mon Inc] -> [Tue Inc] -> [Wed Inc]  (All 4 MUST be intact!)

  DIFFERENTIAL RESTORE (Always ONLY 2 files!):
  [Sun Full] ----------------------------> [Wed Diff] (Mon & Tue not needed!)
```

| Feature | Incremental Backup | Differential Backup |
|---|---|---|
| **What It Copies** | Changes since the **most recent backup** (full or incremental) | All changes since the **last FULL backup** |
| **Daily Backup Speed** | **Fastest** (smallest nightly delta) | **Moderate** (grows larger each day until next Full) |
| **Storage Space Used** | **Lowest** (no repeated daily deltas) | **Higher** (re-copies earlier days' changes) |
| **Restore Speed (RTO)** | **Slowest** (must replay Full + every Incremental in order) | **Fast** (needs only **2 sets**: Last Full + Latest Differential) |
| **Archive Bit (Windows)** | **Clears** the archive bit after backup | **Leaves archive bit SET** (unchanged) |

## Quick Real-Life Traps

- **Archive Bit MCQ Favorite:** Both **Full** and **Incremental** backups **clear/reset** the file archive bit after copying; **Differential** backups **do NOT clear** the archive bit (so tomorrow's Differential still knows to copy every file modified since Sunday's Full backup!).
- **Chain Fragility:** Losing a single mid-week **Incremental** breaks restoration for all later days; losing Tuesday's **Differential** does **not** hurt Wednesday's Differential at all!
- **3-2-1-1-0 Golden Backup Rule:** Keep **3** copies on **2** media types, **1** off-site, **1** immutable/air-gapped (ransomware-proof), with **0** restore test errors!
