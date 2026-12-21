---
id: sb-adba-2024-q20
title: Which RAID Level Is Best and Why? (Workload-Based Analysis)
track: ict
trackLabel: ICT & Computer
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: Storage Architectures, RAID Levels & Fault Tolerance
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 20
hasErrata: false
inMistakeVault: true
quickSummary: "1. There is NO single 'best' RAID for every job -- the best choice depends on whether you prioritize raw speed, mission-critical safety, or storage budget.\n2. For Banking / OLTP Databases: RAID 10 (1+0) is the gold standard -- combines Striping speed + Mirroring fault tolerance with zero parity write penalty and fast rebuilds (costs 50% capacity).\n3. Quick map: RAID 0 = fastest raw speed but ZERO fault tolerance (never for databases); RAID 1 = simple 2-disk mirror; RAID 5/6 = high usable capacity for read-heavy/archival servers (survives 1 or 2 disk failures)."
memoryHook: "RAID 0 = 0 safety (pure scratch speed); RAID 1 = twin mirror; RAID 5/6 = budget parity (survives 1/2 dead disks); RAID 10 = king of banking databases (striping speed + mirroring safety, zero parity penalty)."
version: 1
tags:
  - infrastructure
  - raid
  - storage
  - database-storage
  - sonali-bank
  - written
---

## Problem Statement

**Which RAID level is best and why?**

## Story Analogy: Picking the Right Vehicle for the Job

Asking *"Which RAID level is best?"* is like asking *"Which vehicle is best?"* -- a Formula-1 race car wins on a track, but you would never use it to haul gold bullion for a bank!

- **RAID 0 (Striping) = Formula-1 Race Car With No Seatbelt:** Splits data across disks in parallel so reads/writes are blazing fast, **but if ONE single disk dies, 100% of your data is instantly destroyed**. Great only for temporary video-editing scratch disks -- **never** for databases!
- **RAID 1 (Mirroring) = Identical Twin Backup:** Writes every byte to two disks at once. Safe and simple, at 50% storage efficiency.
- **RAID 5 / RAID 6 (Distributed Parity) = Budget Cargo Van With 1 or 2 Spare Tires:** Uses smart XOR math (**parity**) instead of full copies, giving high usable space and surviving **1 disk failure (RAID 5)** or **2 simultaneous failures (RAID 6)** -- great for read-heavy file servers, but suffers a **write penalty** during heavy random database writes.
- **RAID 10 / RAID 1+0 (Striped Mirrors) = Armored Twin-Engine Bank Truck:** First mirrors pairs of disks for safety, then stripes across pairs for blistering speed. Zero parity math overhead and super-fast rebuilds!

## Verdict: Which RAID Level Is Best?

For **enterprise & banking databases (OLTP)**, **RAID 10 (1+0)** is widely considered the **best overall RAID level**, because it simultaneously delivers **high random read/write IOPS**, **strong fault tolerance**, **zero parity write penalty**, and **fast disk rebuilds**.

*(If a question specifically asks for **maximum raw speed alone** with non-critical scratch data, **RAID 0** is fastest; if it asks for **best storage efficiency with fault tolerance** for read-heavy workloads, **RAID 5 or RAID 6** wins.)*

## Complete RAID Level Comparison Table

| RAID Level | Core Technique | Min Disks | Fault Tolerance | Usable Capacity | Best Use Case |
|---|---|---|---|---|---|
| **RAID 0** | Striping only | `2` | **None (`0` disks)** | `100%` ($N$) | Temporary scratch/cache data where raw speed matters and loss is acceptable |
| **RAID 1** | Mirroring | `2` | `1` disk per mirror | `50%` ($N/2$) | OS boot volumes, small critical accounting/branch servers |
| **RAID 5** | Striping + Single Distributed Parity | `3` | **`1` disk** | $(N - 1)/N$ | Read-heavy web/file/application servers balancing cost and safety |
| **RAID 6** | Striping + Dual Distributed Parity | `4` | **`2` disks** | $(N - 2)/N$ | Large-capacity archives, backups, and high-availability storage arrays |
| **RAID 10 (1+0)** | Striped Mirrors | `4` | `1` disk per mirrored pair (up to $N/2$ if in different pairs) | `50%` ($N/2$) | **Best for Banking & Core OLTP Databases** (high random writes + high availability) |

## Exam Tips & Common MCQ Traps

- **RAID Is NOT a Backup!** Always drop this classic DBA rule: RAID protects against **hardware disk failure** (keeps servers running), **NOT** against accidental `DROP TABLE`, ransomware encryption, or building fire -- you still need off-site backups!
- **RAID 0 Trap:** Never recommend RAID 0 for a banking or production database -- its failure probability actually *increases* with every disk added because any single disk dying wipes the entire array.
- **Minimum Disks MCQ Favorite:** Memorize the quick sequence: `RAID 0 -> 2`, `RAID 1 -> 2`, `RAID 5 -> 3`, `RAID 6 -> 4`, `RAID 10 -> 4`.
