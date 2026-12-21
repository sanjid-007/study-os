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
quickSummary: "1. Database failures arise from three formal tiers covering real-world causes: Transaction/Logical errors (bad input, constraint violations, deadlocks), System/Software crashes (power cuts, OS/DBMS bugs wiping volatile RAM buffers), and Media/Catastrophic failures (disk crashes, human mistakes, corruption, network/disaster outages).\n2. Logical Database Design defines WHAT data and relationships exist independently of any DBMS (tables, Primary/Foreign Keys, 3NF/BCNF normalization).\n3. Physical Database Design decides HOW to store and accelerate that schema inside a specific DBMS (B+ tree indexes, partitioning, storage engines, compression) while preserving Physical Data Independence."
memoryHook: "Hospital records fail via a bad slip (Transaction), a blackout wiping the whiteboard (System Crash), or a flooded vault (Media Failure); Logical Design is the DBMS-free floor plan, while Physical Design installs the express elevators (indexes) inside one chosen building."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Scales of Record Trouble:** Imagine running the central medical records office of a busy national hospital. Disruptions strike at three very different scales. Sometimes a single clerk fills out an impossible admission form -- typing a negative age or clashing with another clerk updating the exact same folder at the same instant -- so only that single form is canceled and rolled back cleanly. Worse, a sudden neighborhood blackout wipes out every temporary note scribbled on the front desk's erasable whiteboard, forcing staff to replay their permanent ink journal once power returns so no finished update is forgotten. Worst of all, a burst pipe floods the steel cabinets -- or a careless worker accidentally shreds an entire drawer -- forcing the hospital to restore from locked backup copies stored safely in another city.

**Scene 2 -- Drawing the Floor Plan vs. Engineering the Building:** Before opening a new wing, the hospital director separates two distinct plans. First, the hospital planner draws a clean organizational floor plan specifying *what* departments exist and how records connect -- Patients, Doctors, Wards, and Prescriptions -- ensuring a patient's address is never copied across five conflicting binders. That logical layout makes complete sense regardless of which construction firm builds the wing. Next, the civil engineer decides *how* to make daily service blazing fast inside one specific building style: installing express elevators to crowded wards, adding quick color-coded index tabs, splitting massive archives across rooms, and choosing fireproof steel shelving.

**Scene 3 -- Upgrading Without Disrupting Doctors:** Years later, when patient volume triples, engineers can add faster elevators and smarter cabinet tabs without redrawing the hospital's room layout or forcing doctors to relearn how departments relate.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Impossible admission form or two clerks clashing on one folder | **Transaction Failure** -- logical application errors, constraint violations, or deadlocks triggering single-transaction rollback. |
| Sudden blackout wiping the erasable front-desk whiteboard | **System Crash** -- power cut or OS/DBMS crash wiping volatile RAM buffers while disk storage remains intact. |
| Permanent ink journal replayed after power returns | **Write-Ahead Logging (WAL) & Checkpoints** -- ensures ACID Atomicity and Durability after crashes (Undo/Redo). |
| Burst pipe flooding cabinets or worker shredding a drawer | **Media / Hardware Failure, Human Error & Catastrophic Disasters** -- requires off-site backups and replication. |
| Clean organizational floor plan eliminating duplicate addresses | **Logical Database Design** -- DBMS-independent tables, Primary/Foreign Keys, and Normalization (3NF/BCNF). |
| Express elevators, color-coded index tabs, split archive rooms | **Physical Database Design** -- DBMS-specific B+ tree/hash indexes, partitioning, clustering, storage engines, and compression. |
| Installing faster elevators without changing the room layout | **Physical Data Independence** -- tuning physical storage/indexes without altering the logical schema or user SQL queries. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Causes of Database Failure

In DBMS recovery engineering, failure causes map onto **three formal recovery tiers** spanning **seven real-world operational causes**:

| Formal Recovery Tier | Concrete Real-World Causes | Primary Recovery Mechanism |
|---|---|---|
| **1. Transaction Failure** | **Logical/Application Errors** (invalid input, division by zero, `CHECK`/Foreign-Key violation) and **System-Induced Aborts** (deadlock victim selection, lock timeout). | Rollback only the offending transaction using **Undo** log entries. |
| **2. System Crash** | **Software Bugs & Power Outages** (DBMS crash, OS kernel panic, sudden power cut) that wipe volatile RAM buffer pools while leaving non-volatile disks intact. | Replay **Write-Ahead Log (WAL)** from last **Checkpoint** (**Redo** committed, **Undo** uncommitted). |
| **3. Media / Catastrophic Failure** | **Hardware/Disk Crashes** (HDD head crash, SSD failure, RAID fault), **Human/Operational Errors** (accidental `DROP TABLE` or `DELETE` without `WHERE`), **Data Corruption/Ransomware**, **Network/Capacity Exhaustion** (full disk blocking WAL), and **Natural Disasters** (fire, flood, earthquake). | Restore latest **Off-Site / Geo-Replicated Backup** and apply archived transaction logs (Point-in-Time Recovery). |

#### Seven Concrete Operational Causes to Enumerate in Exams
1. **Hardware / Media Failure:** Disk crashes, SSD wear-out, faulty RAM, or RAID controller defects destroying stored pages.
2. **Software / System Crash:** OS kernel panic, DBMS engine bugs, faulty upgrades, or sudden power outages losing volatile buffer contents.
3. **Transaction & Concurrency Errors:** Constraint violations, arithmetic overflow, invalid user inputs, and deadlocks forcing aborts.
4. **Human / DBA Operational Mistakes:** Accidental `DROP TABLE`, missing `WHERE` clause in `UPDATE`/`DELETE`, or misconfigured permissions.
5. **Data Corruption & Security Attacks:** Bit rot, improper shutdowns without WAL, SQL injection, or ransomware encryption.
6. **Network & Resource Exhaustion:** Dropped links in distributed databases, full storage volumes halting log writes, or exhausted connection pools.
7. **Catastrophic / Environmental Disasters:** Fire, flood, earthquake, or data-center-wide power failure.

---

### Part 2: Logical vs. Physical Database Design

```text
User Requirements --> [Conceptual Design (ER / EER Diagram)]
                                     |
                                     v
                      [Logical Database Design]
                      Tables, Columns, PK/FK, 3NF/BCNF (DBMS-Independent)
                                     |
                                     v
                      [Physical Database Design]
                      B+ Tree Indexes, Partitioning, Storage Engine (DBMS-Specific)
```

#### Comprehensive Comparison Table

| Dimension | Logical Database Design | Physical Database Design |
|---|---|---|
| **Core Question** | **WHAT** data must be stored and how entities logically relate. | **HOW** data is physically organized, indexed, and retrieved rapidly on disk. |
| **DBMS Dependency** | **DBMS-independent** (same relational schema maps to PostgreSQL, MySQL, or Oracle). | **DBMS-specific** (tailored to engine internals like InnoDB, Postgres Heap/TOAST, Oracle Tablespaces). |
| **Key Deliverables** | Relations (tables), attributes, data types, Primary Keys, Foreign Keys, Normalization (`1NF -> 3NF/BCNF`). | B+ Tree / Hash / Bitmap indexes, horizontal/vertical partitioning, file clustering, materialized views, controlled denormalization, compression. |
| **Optimization Goal** | Eliminate redundancy, prevent insertion/update/deletion anomalies, enforce semantic integrity. | Minimize disk I/O, reduce query latency, maximize throughput, optimize storage usage. |
| **Stability & Change Frequency** | Relatively stable; changes only when core business rules evolve. | Continuously tuned over time as data volume and query patterns grow. |

#### Concrete Worked Example (E-Commerce Orders)
- **Logical Design:** Defines normalized tables `Customers(customer_id PK, name, email UNIQUE)` and `Orders(order_id PK, customer_id FK, order_date, total_amount)` in **3NF** -- identical across every SQL database.
- **Physical Design:** Inside PostgreSQL, engineers add a composite **B+ Tree index** on `Orders(customer_id, order_date DESC)`, apply **yearly range partitioning** on `order_date`, and place hot partitions on NVMe SSD tablespaces so queries like *"last 10 orders for customer 42"* read 3 pages instead of scanning 50 million rows.

### Why This Works & Why Not

- **Why Separating Logical and Physical Design Works:** It enforces **Physical Data Independence** (ANSI/SPARC 3-schema architecture). DBAs can add B+ tree indexes, partition billion-row tables, or migrate from HDD to SSD without breaking a single application SQL query or altering table semantics.
- **Why Mixing Both Layers Early Fails:** Prematurely denormalizing tables or hard-coding vendor-specific physical quirks during logical modeling causes insertion/update/deletion anomalies and locks the organization into one DBMS vendor.
- **Why Write-Ahead Logging (WAL) Prevents Crash Corruption:** Because modified pages sit in fast volatile RAM before flushing to disk, writing every change to the sequential on-disk log *before* modifying data pages guarantees that even a sudden blackout leaves the database 100% recoverable to an ACID-consistent state.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Part 1 (Failures):** Group the 7 real-world causes cleanly under the **3 formal recovery tiers** (Transaction Failure, System Crash, Media/Catastrophic Failure) and mention **WAL + Checkpoints + Off-site Backups**.
2. **Part 2 (Logical vs. Physical):** Draw the 3-step `Conceptual -> Logical -> Physical` pipeline, present a crisp **5-row comparison table**, and add a 2-line concrete example (3NF tables vs. B+ tree indexes & partitioning).

### High-Yield Exam Traps
- **Trap 1 -- Confusing Conceptual and Logical Design:** **Conceptual Design** produces an **ER Diagram** (entities and relationships); **Logical Design** converts that ERD into **normalized relational tables with PK/FK constraints** (still DBMS-independent).
- **Trap 2 -- Violating Physical Data Independence:** Adding an index or partitioning a table is strictly a **Physical Design** change -- it NEVER alters the Logical schema or requires rewriting application SQL queries.
- **Trap 3 -- Forgetting the "Write-Ahead" Rule in WAL:** A log record must be flushed to stable storage **before** the corresponding dirty data page is written to disk (otherwise uncommitted garbage could survive a crash without an Undo record).
