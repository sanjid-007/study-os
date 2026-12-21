---
id: sb-adba-2024-q21
title: Concept of RAID, Relevance & Uses in Database Systems
track: ict
trackLabel: ICT & Computer
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: Storage Architectures, RAID & Database Availability
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 21
hasErrata: false
inMistakeVault: false
quickSummary: "1. RAID (Redundant Array of Independent Disks) combines multiple physical drives into one logical volume to boost speed (striping), fault tolerance (mirroring/parity), or both.\n2. In databases, RAID improves parallel I/O throughput, keeps servers online when a disk dies, enables hot-swapping without downtime, and protects integrity via parity.\n3. Golden DBA rule: RAID prevents downtime from hardware disk failure, NOT logical disasters (accidental DROP TABLE or ransomware) -- it complements backups rather than replacing them."
memoryHook: "RAID = team of bank tellers + duplicate ledgers working as one desk: parallel speed + zero-downtime disk survival + hot-swapping, but never a replacement for off-site backups."
version: 1
tags:
  - infrastructure
  - raid
  - database-storage
  - high-availability
  - sonali-bank
  - written
---

## Problem Statement

**Explain the concept of RAID. Discuss its relevance and major uses in database systems.**

## Story Analogy: One Busy Cashier vs. a Coordinated Team of Bank Tellers

Imagine a bustling bank branch storing all customer accounts in **one giant paper ledger handled by one lone clerk**:
- If 100 customers rush in at once, everyone waits in a single slow queue (**I/O bottleneck**).
- If coffee spills on that single ledger, the entire branch shuts down and loses records (**Single Point of Failure**).

Now replace that lone setup with **RAID** -- a coordinated team of clerks presenting themselves behind a **single counter window** (one logical drive):
- **Striping (Parallel Speed):** Four clerks split a 400-page report and write 100 pages each simultaneously -- the job finishes $4\times$ faster.
- **Mirroring (Twin Safety):** Two clerks write the exact same entries into identical twin ledgers. If Clerk A faints, Clerk B seamlessly keeps serving customers without a second of downtime.
- **Parity (Smart Math Safety):** Three clerks write data while a fourth writes a quick checksum line (like the row sum of numbers). If any one ledger burns, the team mathematically reconstructs every missing number from the remaining ledgers.

## What Is RAID?

**RAID** stands for **Redundant Array of Independent Disks** (originally *Inexpensive* Disks). It is a storage virtualization technology that combines **multiple physical hard drives or SSDs** into **one or more logical storage units** to improve:
1. **Performance** (higher throughput and IOPS via parallel reads/writes),
2. **Reliability & Availability** (surviving one or more drive failures without stopping operations), and
3. **Capacity Scaling** (pooling drives into a single large volume).

```
              [ Database Management System (DBMS) ]
                                |
                    Sees ONE Logical Volume
                                |
              +-----------------------------------+
              |   RAID Controller (HW or SW)      |
              +-----------------------------------+
                 /          |          |         \
          [Disk 1]      [Disk 2]   [Disk 3]   [Disk 4]
           (Data / Mirror / Parity distributed across drives)
```

## Relevance and Key Uses of RAID in Database Systems

Databases are among the most I/O-intensive and mission-critical workloads in an enterprise. RAID directly solves six core DBA challenges:

| Database Need | How RAID Helps | Practical Banking Example |
|---|---|---|
| **1. Improved Read/Write Performance** | **Striping** spreads database tables, indexes, and log files across multiple spindles/SSDs so queries execute in parallel, reducing disk contention. | Simultaneous ATM withdrawals and mobile banking balance checks hit multiple drives in parallel instead of queuing on one disk. |
| **2. High Availability & Fault Tolerance** | **Mirroring (RAID 1, 10)** or **Distributed Parity (RAID 5, 6)** keeps the database completely online even when a drive dies. | A disk fails in the core banking server at 2:00 PM peak hours; transactions continue smoothly with zero customer disruption. |
| **3. Increased Logical Storage Capacity** | Pools multiple physical disks (e.g., eight 4 TB drives) into one unified tablespace/volume for multi-terabyte databases. | Storing 10 years of core ledger history and audit logs in a single seamless logical mount point. |
| **4. Data Integrity & Silent Error Protection** | Parity checksums (RAID 5/6) and enterprise controller scrubbing detect and reconstruct corrupted blocks before bad data propagates. | Preventing silent bit-rot from corrupting account balance pages on disk. |
| **5. Hot Swapping & Zero-Downtime Maintenance** | Enterprise RAID arrays support **hot-swappable** drive bays and **hot spares**; a failed drive is pulled and replaced while the database stays live. | The DBA replaces a dead drive at midnight without scheduling a branch-wide outage window. |
| **6. Complementing Backup & Disaster Recovery** | Acts as the **first line of hardware resilience** alongside off-site backups and WAL/redo logs, drastically lowering the frequency of costly full restores. | Hardware failure triggers automatic RAID rebuild rather than hours of restoring from off-site tapes/cloud storage. |

## Typical Database Storage Placement Strategy

DBAs rarely put every database component on the same RAID layout:
- **OLTP Data Files & Transaction Logs (WAL/Redo):** **RAID 10 (1+0)** -- gives maximum random write IOPS with zero parity penalty and fast rebuilds.
- **Read-Heavy Reporting / Data Warehouses:** **RAID 5 or RAID 6** -- maximizes usable capacity for sequential analytical scans while tolerating 1 or 2 drive failures.
- **OS Boot Volume:** **RAID 1** -- simple 2-disk mirror so the database host always boots cleanly.
- **Temporary / Ephemeral Scratch Space (only when non-critical):** **RAID 0** -- pure speed, never for persistent database tables.

## Written Exam Angle (Full-Marks Structure)

1. **Define RAID** (expand acronym + explain multiple physical disks presented as one logical unit via striping, mirroring, or parity).
2. **Draw the simple DBMS -> RAID Controller -> Physical Disks block diagram.**
3. **List 6 structured uses in databases:** Performance (parallel I/O), Fault Tolerance & Availability, Increased Storage Capacity, Data Integrity (parity), Hot Swapping & Maintenance, and Complementing Backup/DR.
4. **Conclude with a DBA best-practice note:** Mention **RAID 10** for core OLTP databases and explicitly state that **RAID is NOT a backup**.

## Exam Tips & Common MCQ Traps

- **Classic DBA Trap ("RAID = Backup"):** **FALSE!** If someone accidentally runs `DELETE FROM accounts;` or ransomware encrypts files, RAID dutifully mirrors that deletion/encryption across every disk in milliseconds. Always pair RAID with off-site backups and Point-in-Time Recovery (PITR).
- **Hardware vs. Software RAID:** Hardware RAID uses a dedicated controller card (often with Battery-Backed Write Cache / BBU) offloading CPU work; Software RAID is managed by the OS (`mdadm`, ZFS, Storage Spaces).
- **Hot Spare vs. Hot Swap:** A **hot swap** means replacing a dead disk without powering down; a **hot spare** is an idle standby disk already seated inside the server that automatically begins rebuilding the instant a live disk fails.
