---
id: pubali-hw-2023-q2
title: Purpose and Key Features of RAID in Enterprise Servers
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: RAID Storage & Fault Tolerance
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-hardware-2023
examInstitute: Pubali Bank PLC
examPost: Hardware Engineer
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  RAID (Redundant Array of Independent Disks) combines multiple physical hard drives/SSDs into one logical storage unit to improve fault tolerance (redundancy), read/write performance (striping), and capacity.
  Key levels: RAID 0 (speed only, no redundancy), RAID 1 (mirroring), RAID 5 (striping + 1-disk parity), RAID 6 (2-disk parity), RAID 10 (mirrored stripes — fastest safe banking choice).
memoryHook: "RAID = never put the whole bank's ledger on one fragile hard drive — stripe for speed, mirror/parity for survival, and hot-swap broken disks without downtime!"
tags:
  - raid
  - storage
  - fault-tolerance
  - server-hardware
---

## Problem Statement

Explain the purpose and key features of RAID in server systems.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a bank stores all customer records on **one single notebook**. Two disasters wait to happen: first, only one clerk can write in that notebook at a time (slow!), and second, if coffee spills on that one notebook, the bank loses everything and shuts down!

So the bank manager buys **four identical notebooks** and teams them up smartly:
- **Teamwork for Speed:** Four clerks write page 1, page 2, page 3, and page 4 simultaneously — four times faster!
- **Safety Copies / Math Backups:** The manager either keeps an exact twin copy of every notebook (Mirroring) OR keeps a clever summary check-sheet (Parity) so that even if one notebook catches fire, the team instantly rebuilds every lost page from the surviving notebooks without closing the bank for even one second!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Combining multiple notebooks into one unified system | **RAID** (Redundant Array of Independent Disks) |
| Splitting pages across multiple clerks to write simultaneously | **Data Striping** (RAID 0, 5, 6, 10) |
| Keeping an exact twin copy of every notebook | **Data Mirroring** (RAID 1, 10) |
| Keeping a math check-sheet to rebuild a burnt notebook | **Parity** (RAID 5, 6) |
| Sliding out a damaged disk and plugging in a fresh one live | **Hot Swapping** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

**RAID (Redundant Array of Independent Disks)** virtualizes multiple physical drives into one or more logical volumes to balance **reliability**, **performance**, and **storage capacity**.

### Core Purposes & Features of RAID
1. **Data Redundancy & Fault Tolerance:** Survives 1 or 2 simultaneous drive failures without losing data or crashing the server (RAID 1, 5, 6, 10).
2. **Improved Read/Write Performance (Striping):** Reads/writes data blocks in parallel across multiple disks, multiplying throughput and IOPS.
3. **Capacity Aggregation:** Pools multiple physical disks into a single large logical volume.
4. **Hot Swapping & Automatic Rebuild:** Enterprise RAID controllers allow replacing a failed drive while the server stays online and automatically reconstruct data onto the new drive.
5. **Flexible Levels for Different Workloads:**

| Level | Technique | Min Disks | Fault Tolerance | Best Use |
| --- | --- | :---: | --- | --- |
| **RAID 0** | Striping | 2 | **0 disks (None!)** | Scratch/cache speed only |
| **RAID 1** | Mirroring | 2 | 1 disk | OS boot drives, small critical DBs |
| **RAID 5** | Striping + Single Parity | 3 | 1 disk | General file/app servers |
| **RAID 6** | Striping + Dual Parity | 4 | **2 disks** | Large archival arrays |
| **RAID 10** | Mirror + Stripe (`1+0`) | 4 | 1 per mirror pair | **Banking Core DBs / High-IOPS OLTP** |

### Why This Works & Why Not
- **CRITICAL Rule — RAID is NOT a Backup!** RAID protects against **hardware disk failure** (uptime). It does NOT protect against accidental `DELETE`, ransomware, fire, or data corruption — because a deletion is instantly mirrored/written to every disk in the RAID array! You still need off-site backups.

## 4. Written Exam Blueprint & Common Traps

1. **Expand RAID** (`Redundant Array of Independent Disks`) + explain 4–5 key features (Redundancy, Performance/Striping, Capacity Aggregation, Hot Swapping, Level Flexibility).
2. **Include a quick 5-row RAID 0/1/5/6/10 summary table.**
3. **Classic Trap:** Calling RAID 0 fault-tolerant (it actually *increases* failure risk — if ANY single disk fails, ALL data is lost!) or claiming RAID replaces off-site backups.
