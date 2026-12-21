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
quickSummary: "1. Incremental Backup saves ONLY changes since the LAST backup of ANY type -> smallest storage, LESS redundant data, fastest nightly backup, but SLOW & fragile restore (must replay Full + EVERY single daily tape in order).\n2. Differential Backup saves ALL changes since the LAST FULL backup -> MORE redundant data (grows each day), slower nightly backup, but FAST & reliable restore (needs ONLY Last Full + Latest 1 Differential).\n3. For Banking: Differential (combined with periodic Full + continuous Transaction Log backups) is superior because banks prioritize ultra-fast recovery (low RTO) and zero single-link failure risk."
memoryHook: "Incremental = tiny daily notebook (only today's changes -> LESS redundancy, FAST backup, SLOW fragile restore chain); Differential = cumulative weekly notebook (all changes since Sunday's Full -> MORE redundancy, FAST 2-step restore -- preferred for Banking RTO)."
version: 1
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

## Story Analogy: Two Ways to Save Your Novel Drafts (Sunday -> Thursday)

Suppose you write a book and save a **Full Copy every Sunday**. Each weekday (Mon, Tue, Wed, Thu) you edit 10 new pages:

- **Incremental Backup (Tiny Daily Sticky Notes):**
  - Monday saves *only Monday's 10 pages*. Tuesday saves *only Tuesday's 10 pages*. Wednesday saves *only Wednesday's 10 pages*.
  - **Super fast & tiny storage (zero repeated pages)!**
  - **The Catch if your laptop dies on Thursday night:** To rebuild your book, you must restore **Sunday Full + Monday + Tuesday + Wednesday + Thursday** (5 steps in exact order). If even **Tuesday's file is corrupted**, Wednesday and Thursday become useless!
- **Differential Backup (One Growing Cumulative Folder Since Sunday):**
  - Monday saves Mon (10 pages). Tuesday saves Mon+Tue (20 pages). Wednesday saves Mon+Tue+Wed (30 pages). Thursday saves Mon+Tue+Wed+Thu (40 pages).
  - **Takes more disk space & repeats Monday's pages every day (MORE redundant data).**
  - **The Reward if your laptop dies on Thursday night:** You ONLY need **2 files** -- **Sunday Full + Thursday Differential**! Even if Tuesday's backup burned up, recovery is still fast and 100% intact!

## Side-by-Side Comparison: Incremental vs. Differential Backup

| Dimension | Incremental Backup | Differential Backup |
|---|---|---|
| **What It Backs Up** | Only data changed since the **last backup of ANY type** (Full or Incremental) | All data changed since the **last FULL backup** |
| **Data Redundancy** | **Less redundant data** (each change is saved once per cycle) | **More redundant data** (earlier daily changes repeat until next Full) |
| **Backup Speed** | **Fastest** nightly backup window | **Slower** than incremental (grows larger each day) |
| **Storage & Bandwidth Used** | **Lowest** disk space and network bandwidth | **Moderate-to-High** (more than incremental, less than daily Full) |
| **Restoration Speed (RTO)** | **Slow & complex** (requires Last Full + **every** incremental in exact sequence) | **Fast & simple** (requires ONLY Last Full + **latest 1** differential) |
| **Failure / Corruption Risk** | **High** -- one corrupted intermediate incremental breaks the entire chain | **Low** -- earlier differentials are independent and not needed |
| **Archive Bit Behavior** | **Clears** the archive bit after backup | **Does NOT clear** the archive bit |

## Which Is More Suitable for a Banking System?

**Differential Backup** (paired with weekly/daily **Full Backups** and continuous **Transaction Log / Redo Log Backups**) is **more suitable for banking systems**:

1. **Strict Recovery Time Objective (RTO):** Every minute a bank's Core Banking System is offline costs massive financial and regulatory damage. Restoring **2 files** (Full + Latest Differential) is dramatically faster than replaying a 6-day incremental chain.
2. **Higher Restore Reliability:** Because intermediate differentials do not chain together, a single damaged Tuesday tape never ruins Thursday's recovery.
3. **Zero Data Loss (Near-Zero RPO):** Adding continuous **Transaction Log backups** (every 5-15 minutes) on top of Full + Differential enables **Point-in-Time Recovery (PITR)** to the exact second before a crash.

## Exam Tips & Common MCQ Traps

- **Redundancy Reversal Trap:** Be 100% certain you never flip this -- **Differential** stores **MORE** redundant data (it re-copies Monday's changes on Tuesday, Wednesday, and Thursday); **Incremental** stores **LESS** redundant data!
- **3-2-1 Backup Rule (Bonus Keyword):** Keep **3 copies** of data, on **2 different media types**, with at least **1 copy off-site / air-gapped (immutable)** against ransomware.
