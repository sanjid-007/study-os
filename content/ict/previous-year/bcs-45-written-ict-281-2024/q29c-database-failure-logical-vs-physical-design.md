---
id: bcs45-ict281-q29c
title: Causes of Database Failure & Logical vs. Physical Database Design
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Database Recovery & Architecture Design
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 18
hasErrata: false
inMistakeVault: false
quickSummary: "Database failures stem from Transaction/Logical errors (bad input, constraint violation, deadlocks), System/Software crashes (power cut, OS/DBMS bug wiping volatile RAM buffers), Media/Hardware failures (disk/SSD crash), Human mistakes, Network outages, and Catastrophic disasters.\nLogical Database Design defines WHAT data and relationships exist independently of any DBMS (tables, keys, 3NF normalization), whereas Physical Database Design decides HOW to store and tune that schema inside a specific DBMS (B+ tree indexes, partitioning, storage engines, compression)."
memoryHook: "Logical design is the architect's floor plan (rooms & doorways, DBMS-agnostic); Physical design is the civil engineer's concrete mix, steel beams, and shortcut elevators (indexes & partitions) built for one specific DBMS."
version: 1
tags:
  - dbms
  - database-recovery
  - database-failure
  - logical-design
  - physical-design
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

1. What are the **causes of database failure**?
2. Explain the difference between **logical database design** and **physical database design**.

## Real-Life Story Analogy (Zero Prerequisites)

**Part 1 (Database Failures):** Think of running a busy bank branch ledger. Things can go wrong at three levels:
- A single customer fills out a bad deposit slip (**Transaction Failure** — just cancel that slip).
- The branch loses electricity suddenly, erasing notes written on the teller's whiteboard (**System Crash** — volatile RAM is gone, so replay the permanent Write-Ahead Log to recover!).
- The steel vault itself floods or burns (**Media/Catastrophic Failure** — restore from off-site backups!).

**Part 2 (Logical vs. Physical Design):** Think of building a hospital:
- **Logical Design** is the clean floor plan deciding *which rooms exist and how they connect* (Patient Ward, Pharmacy, ICU, Doctor Roster) — completely independent of whether you build with red bricks or steel panels.
- **Physical Design** is the real-world construction tuning for speed and scale — *how thick the pipes are, where the express elevators go (`B+ tree indexes`), and how floors are split (`table partitioning`)* for one specific construction system (e.g., PostgreSQL or Oracle).

## Part 1: Causes of Database Failure

In DBMS engineering, database failures fall into both **formal recovery categories** and **real-world operational causes**:

1. **Hardware / Media Failure:** Hard drive head crash, SSD wear-out, RAID controller fault, RAM corruption, or server motherboard failure causing partial or total loss of stored blocks.
2. **Software / System Crash:** Bugs in the DBMS kernel, OS kernel panic, sudden power outage, or faulty DBMS upgrades/patches that abruptly terminate active transactions and wipe volatile RAM buffer pools.
3. **Transaction / Logical Application Errors:** Invalid user input, arithmetic overflow, division by zero, integrity/foreign-key constraint violations, or deadlock victim aborts forcing transaction rollback.
4. **Human / Operational Errors:** Accidental `DROP TABLE` or `DELETE` without a `WHERE` clause, misconfigured privileges, or botched schema migrations by DBAs/developers.
5. **Data Corruption:** Silent bit rot, improper shutdowns without write-ahead logging (WAL), or malware/ransomware tampering compromising ACID integrity.
6. **Network & Capacity Exhaustion:** Dropped links between application and DB nodes, full disk volumes preventing WAL/data writes, or connection-pool exhaustion under traffic spikes.
7. **Natural Disasters & Catastrophic Events:** Fire, flood, earthquake, or data-center-wide power loss destroying local storage (mitigated via geo-replicated backups).

*(Note: DBMS recovery managers group these into 3 classic formal tiers: **Transaction Failure**, **System Crash**, and **Disk/Media Failure** — protected via **Write-Ahead Logging (WAL)**, **Checkpoints**, and **Off-site Backups**.)*

## Part 2: Logical vs. Physical Database Design

```text
Requirements --> [Conceptual Design (ERD)]
                        |
                        v
                 [Logical Design]  --> Tables, Columns, PK/FK, 3NF/BCNF (DBMS-independent)
                        |
                        v
                 [Physical Design] --> B+ Tree Indexes, Partitions, Storage Engine (DBMS-specific)
```

| Dimension | Logical Database Design | Physical Database Design |
|---|---|---|
| **Core Question Answered** | **WHAT** data is stored and how entities logically relate. | **HOW** data is physically organized, stored, and retrieved fast on disk. |
| **DBMS Dependency** | **DBMS-independent** (same relational schema works in MySQL, PostgreSQL, or Oracle). | **DBMS-specific** (tailored to exact engine internals like InnoDB, Postgres Heap/TOAST, Oracle Tablespaces). |
| **Key Artifacts** | Relations (tables), attributes, domains, Primary Keys, Foreign Keys, Normalization (`1NF -> 3NF/BCNF`). | B+ Tree / Hash / Bitmap indexes, horizontal/vertical partitioning, clustering, materialized views, controlled denormalization, compression. |
| **Primary Optimization Goal** | Eliminate redundancy, avoid insertion/update/deletion anomalies, preserve data integrity. | Minimize disk I/O, maximize query throughput, lower latency, optimize storage footprint. |
| **Complexity & Stability** | Simpler, cleaner, and stable unless core business rules change. | More complex; continuously tuned as data volume and query workloads grow. |

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** List 6–7 concrete failure causes (explicitly connecting them to Transaction Failure, System Crash, and Media Failure + WAL recovery), then present a crisp 5-row comparison table separating **Logical** (DBMS-independent, tables/keys/normalization) from **Physical** (DBMS-specific, indexes/partitions/storage).
- **Classic MCQ Trap:** **Data Independence** (ANSI/SPARC 3-schema architecture) means changing the **Physical schema** (e.g., adding a B+ tree index or moving files to SSD) requires **zero changes** to the **Logical schema** or user SQL queries!
