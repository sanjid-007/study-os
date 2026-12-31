---
id: mol-ame-2023-q3
title: What Is RAID and Common RAID Levels (0, 1, 5, 6, 10)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: RAID Levels & Storage Redundancy
category: previous-year
itemType: written
difficulty: easy
examSlug: ministry-of-land-ame-2023
examInstitute: Ministry of Land
examPost: Assistant Maintenance Engineer
examYear: 2023
examAuthority: Ministry of Land
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  RAID (Redundant Array of Independent Disks) groups multiple physical hard drives/SSDs into one logical volume to boost performance (striping) and/or survive hardware disk failures (mirroring & parity).
  Core levels: RAID 0 (striping, 0 fault tolerance), RAID 1 (mirroring, 50% capacity), RAID 5 (striping + 1-disk parity, min 3 disks), RAID 6 (striping + 2-disk parity, min 4 disks), RAID 10 (mirrored stripes, min 4 disks).
memoryHook: "RAID 0 = zero safety (speed only); RAID 1 = twin mirrors; RAID 5 = lose 1 disk; RAID 6 = lose 2 disks; RAID 10 = mirror + stripe for peak DB speed + safety!"
tags:
  - raid
  - storage
  - fault-tolerance
  - server-hardware
---

## Problem Statement

What do you mean by **RAID**? Write down the different types of **RAID levels** with their key properties.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine storing a ministry's national land records across multiple notebooks so the office runs fast AND never crashes if one notebook tears:
- **Strategy 0 (Split for Speed Only):** Tear pages across 2 notebooks so two clerks write twice as fast — **but** if either notebook burns, every record is ruined!
- **Strategy 1 (Exact Twin Copy):** Write every single page identically into 2 twin notebooks — safe if one burns, though you pay for double the paper.
- **Strategy 5 (Smart Math Check-Sheet):** Spread pages across 3+ notebooks and keep one rotating math check-row so if **any 1 notebook** burns, you instantly calculate back its missing pages!
- **Strategy 6 (Double Math Check-Sheets):** Keep two independent check-sheets across 4+ notebooks so you survive **2 notebooks burning at the same time**!
- **Strategy 10 (Twin Teams Writing Fast):** Pair twin notebooks for safety AND split pages across pairs for blazing speed!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Combining multiple physical disks into one logical volume | **RAID** (Redundant Array of Independent Disks) |
| Splitting blocks across disks simultaneously for speed | **Striping** |
| Writing identical duplicate copies onto two disks | **Mirroring** |
| Rotating XOR check blocks to rebuild lost drives | **Distributed Parity** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| RAID Level | Core Mechanism | Min Disks | Usable Capacity ($N$ equal disks) | Fault Tolerance | Best Real-World Use |
| :---: | --- | :---: | :---: | --- | --- |
| **RAID 0** | Striping only | 2 | $100\%$ ($N$) | **0 disks (None!)** | Temp scratch/video cache (non-critical) |
| **RAID 1** | Mirroring | 2 | $50\%$ ($N/2$) | 1 disk (per mirror) | OS boot drives, small critical files |
| **RAID 5** | Striping + Single Distributed Parity | 3 | $(N - 1) / N$ | **1 disk** | File/web servers, balanced cost & safety |
| **RAID 6** | Striping + Dual Distributed Parity | 4 | $(N - 2) / N$ | **2 simultaneous disks** | Large archival/backup arrays (large HDDs) |
| **RAID 10** (`1+0`) | Mirrored pairs striped together | 4 (even) | $50\%$ ($N/2$) | 1 per mirror pair (up to $N/2$) | **Mission-critical high-IOPS databases** |

### Why This Works & Why Not
- **Why RAID 5 loses 1 disk's capacity (not 50%):** With 4 × 1 TB disks, RAID 10 gives only `2 TB` usable (50%), whereas RAID 5 gives **`3 TB` usable (75%)** while still surviving any 1-disk failure!
- **Reminder:** RAID provides **hardware availability**, NOT a substitute for off-site backups against ransomware or accidental deletion.

## 4. Written Exam Blueprint & Common Traps

1. **Expand RAID** (`Redundant Array of Independent Disks`) + draw the clean 5-row comparison table (`RAID 0, 1, 5, 6, 10`).
2. **Common Trap:** Claiming RAID 5 needs only 2 disks — RAID 5 strictly requires at least **3 disks** (and RAID 6 & RAID 10 require at least **4 disks**)!
