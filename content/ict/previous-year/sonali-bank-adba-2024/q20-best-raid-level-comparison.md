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
quickSummary: "1. No single RAID level is best for every workload -- the optimal choice depends on balancing speed (IOPS), fault tolerance, rebuild time, and usable storage capacity.\n2. For Banking & OLTP Databases: RAID 10 (1+0, Striped Mirrors) is the overall best choice -- delivering high random read/write speed, strong fault tolerance, zero parity write penalty, and rapid rebuilds (at 50% usable capacity).\n3. Quick map: RAID 0 = fastest raw speed but ZERO fault tolerance (never for DBs); RAID 1 = simple 2-disk mirror; RAID 5/6 = high usable capacity for read-heavy/archival workloads (survives 1 or 2 dead drives, suffers parity write penalty)."
memoryHook: "Salim's delivery fleet: RAID 0 = seatbelt-free racer (0 safety), RAID 1 = twin escort vans, RAID 5/6 = budget cargo convoy with 1 or 2 math check-sheets (high space, write penalty), RAID 10 = racing armored twin pairs (king of banking databases)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Salim**, a logistics director, being asked in an interview: *"Which vehicle is the single best vehicle on Earth?"* Salim smiles and answers: *"That depends completely on what you are carrying! A Formula-1 race car wins on a track, but only a fool uses it to haul gold bars for a bank!"*

Let us look at the **four main vehicle fleets** in Salim's garage:

**Scene 1: The Four Fleets Compared**
1. **Fleet A -- Two Stripped-Down Race Cars With Zero Seatbelts:** Instead of loading one truck slowly, you split every crate in half across two screaming-fast race cars driving side by side. Loading and delivery happen at twice the speed! **The terrifying catch:** If *either* car gets a single flat tire, **100% of the entire shipment is shattered forever!** Adding more race cars actually makes a total wipeout *more* likely! Useful only for disposable practice runs -- **never** for customer cash!
2. **Fleet B -- Identical Twin Escort Vans:** Two sturdy vans carry an exact duplicate copy of every single box. If Van 1 breaks down, Van 2 rolls right on with zero disruption. Rock-solid and simple -- you just give up half your total truck space to hold the twin copy.
3. **Fleet C -- Budget Cargo Convoy With 1 or 2 Clever Math Check-Sheets:** To save money on extra vans, three trucks haul cargo crates while a fourth truck carries a clever **sum check-sheet** of all three loads (or two extra trucks carry two independent math check-sheets). You keep far more usable cargo space! If **1 truck** dies (or **2 trucks** with dual check-sheets), mechanics mathematically recalculate every missing crate from the surviving trucks! **The hidden catch:** Every single time a clerk edits even ONE tiny box, they have to stop, read the old crate, read the old math sheet, recalculate the math, and rewrite both -- **slowing down rapid small updates!** And if a truck dies, rebuilding from math sheets takes hours of stressful heavy math.
4. **Fleet D -- Armored Twin-Engine Bank Fleet (Twin Pairs Racing Side by Side):** First, pair every van with an identical twin escort van for ironclad safety. Then line up multiple twin pairs to haul boxes in parallel for blistering speed! Look at what you get all at once:
   - **Blazing parallel speed** for both loading and unloading,
   - **Zero math-sheet slowdown** during thousands of rapid tiny edits per second,
   - **Instant fast recovery** if any van breaks down (just copy directly from its living twin -- no slow math calculations!), and
   - **High survival:** It can even survive *multiple* dead vans at once, as long as both twins in the exact same pair don't die together!

**Scene 2: Salim's Final Verdict**
Because a bank handles thousands of rapid deposits and withdrawals every second where downtime is unacceptable, **Fleet D** is the clear overall champion for mission-critical databases -- even though half its total space goes toward twin safety. For huge read-mostly archive warehouses where budget space matters more than rapid small edits, **Fleet C (with dual check-sheets)** wins. And **Fleet A** is strictly banned from ever touching real customer money!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Fleet A: Race cars splitting crates with zero seatbelts** | **RAID 0 (Striping)** -- Maximum raw speed & 100% capacity, **0 fault tolerance** (1 dead drive destroys all data). |
| **Fleet B: Identical twin escort vans** | **RAID 1 (Mirroring)** -- Exact 1:1 duplicate across 2 drives; survives 1 failure; 50% usable capacity. |
| **Fleet C: Budget convoy with 1 or 2 math check-sheets** | **RAID 5 (Single Distributed Parity) / RAID 6 (Dual Distributed Parity)** -- Survives 1 or 2 dead drives with high usable capacity. |
| **Stopping to read & recalculate math sheets on every tiny edit** | **Parity Write Penalty** -- 1 random small write costs **4 disk I/Os in RAID 5** and **6 disk I/Os in RAID 6** (vs. only **2 writes in RAID 10**!). |
| **Fleet D: Twin escort pairs racing side by side** | **RAID 10 / RAID 1+0 (Striped Mirrors)** -- Combines mirroring fault tolerance + striping speed with zero parity penalty. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Verdict: Which RAID Level Is Best?

There is **no single RAID level that wins every workload**, because every level trades off **Performance (IOPS)**, **Fault Tolerance**, **Rebuild Speed**, and **Usable Capacity**:
- **Best Overall for Banking & Core OLTP Databases -> RAID 10 (1+0):** Simultaneously delivers high random read/write IOPS, strong fault tolerance, **zero parity calculation penalty**, and ultra-fast drive rebuilds.
- **Best for Storage Efficiency + Read-Heavy / Archival Workloads -> RAID 5 or RAID 6:** Maximizes usable disk capacity (`(N-1)/N` or `(N-2)/N`) while tolerating 1 or 2 simultaneous drive failures (RAID 6 is preferred on huge modern 8--20 TB drives because long rebuilds raise second-drive failure risk).
- **Best for Simple 2-Disk OS Boot Volumes -> RAID 1.**
- **Best ONLY for Ephemeral High-Speed Scratch Space -> RAID 0** (never for persistent or banking data).

---

### B. Complete RAID Comparison Matrix

| RAID Level | Core Mechanism | Min Disks | Fault Tolerance | Usable Capacity ($N$ equal disks) | Random Write Penalty | Best Workload Fit |
|---|---|---|---|---|---|---|
| **RAID 0** | Striping only | `2` | **None (`0` disks)** | `100%` ($N$) | `1` I/O (fastest) | Temporary video scratch/cache (loss acceptable) |
| **RAID 1** | Mirroring | `2` | `1` disk per mirror | `50%` ($N/2$) | `2` I/Os | OS boot disks, tiny critical branch servers |
| **RAID 5** | Striping + Single Distributed Parity | `3` | **`1` disk** | $(N - 1)/N$ | `4` I/Os (**moderate penalty**) | Read-heavy web/file/app servers |
| **RAID 6** | Striping + Dual Distributed Parity | `4` | **`2` disks** | $(N - 2)/N$ | `6` I/Os (**high penalty**) | Large-capacity archives, backup targets, DW |
| **RAID 10 (1+0)** | Striped Mirrors (Mirror first, then Stripe) | `4` | `1` disk per pair (up to $N/2$ in different pairs) | `50%` ($N/2$) | `2` I/Os (**zero parity penalty**) | **Best for Banking & Core OLTP Databases** |

---

### C. RAID 10 Architecture Diagram & Concrete 4-Disk Walkthrough

```text
                      [ RAID 10 (1 + 0) Controller ]
                            (Striped across pairs)
                           /                      \
               [ RAID 1 Mirror Pair A ]   [ RAID 1 Mirror Pair B ]
                  /              \           /              \
             [Disk 1]          [Disk 2]  [Disk 3]          [Disk 4]
              A1, A3            A1, A3    A2, A4            A2, A4
```

**Concrete Numeric Walkthrough With `4 x 2 TB` Disks (`8 TB` raw capacity):**

1. **Usable Storage Capacity:**
   - **RAID 0:** $4 \times 2 = \mathbf{8\text{ TB}}$ (`100%`), survives `0` dead disks.
   - **RAID 5:** $(4 - 1) \times 2 = \mathbf{6\text{ TB}}$ (`75%`), survives `1` dead disk.
   - **RAID 6:** $(4 - 2) \times 2 = \mathbf{4\text{ TB}}$ (`50%`), survives `2` dead disks (any 2!).
   - **RAID 10:** $(4 / 2) \times 2 = \mathbf{4\text{ TB}}$ (`50%`), survives `1` dead disk guaranteed (or `2` if one from Pair A and one from Pair B!).

2. **Tracing ONE Single Small Database `UPDATE` (Why RAID 10 Crushes RAID 5 on OLTP Writes):**
   - **On RAID 10 (`2` disk I/Os):** Write updated block directly to `Disk 1` AND its mirror `Disk 2` simultaneously -> **Done in 2 I/Os!**
   - **On RAID 5 (`4` disk I/Os -- Read-Modify-Write Penalty):**
     1. Read old data block from disk,
     2. Read old parity block from disk,
     3. Compute `NewParity = OldParity XOR OldData XOR NewData`,
     4. Write new data block + write new parity block -> **4 disk I/Os** (twice the random-write burden of RAID 10; RAID 6 needs **6 I/Os**!).

---

### D. Why This Works & Why Not Other Approaches

- **Why RAID 10 (`1+0`) beats RAID 01 (`0+1`) even though both use 4 disks and give 50% space:**
  In **RAID 10** (mirrors striped together), if `Disk 1` fails, only `Disk 2` can kill the array (**1 out of 3** remaining disks = `33%` vulnerability). In **RAID 01** (stripes mirrored together), if `Disk 1` fails, its entire stripe half goes offline -- now *either* `Disk 3` OR `Disk 4` kills the whole array (**2 out of 3** remaining disks = `67%` vulnerability)! That is why enterprise storage always builds **RAID 10**, not RAID 01!
- **Why RAID 5 is risky on huge modern multi-terabyte HDDs:**
  Rebuilding a failed `16 TB` drive in RAID 5 forces reading `100%` of every surviving drive for hours/days; if a second drive hits even one Unrecoverable Read Error (URE) during rebuild, the entire RAID 5 array collapses! For huge capacity arrays, use **RAID 6**; for high-speed databases, use **RAID 10**.
- **Why RAID NEVER replaces Backups:**
  RAID protects strictly against **physical drive hardware failure** -- if an operator runs `DROP TABLE accounts;` or ransomware encrypts files, RAID immediately replicates the destruction across every mirror and parity block!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Balanced Thesis First:** State clearly *"The best RAID level depends on workload requirements; however, for mission-critical enterprise and banking OLTP databases, **RAID 10 (1+0)** is widely considered the best overall choice."*
2. **Comparison Table:** Include **RAID 0, 1, 5, 6, and 10** with Min Disks, Fault Tolerance, Usable Capacity, and Best Use Case.
3. **4 Reasons Why RAID 10 Wins for Banking Databases:** High parallel read/write IOPS, strong multi-disk fault tolerance across mirror pairs, zero parity write penalty (2 I/Os vs. 4/6), and fast direct-copy rebuilds.
4. **Concluding DBA Rule:** Note when RAID 5/6 wins (budget/read-heavy capacity), why RAID 0 is unsuitable for databases, and remind the examiner that **RAID is NOT a backup**.

### Common Exam Traps to Avoid
- **Minimum Disks MCQ Favorite:** Memorize cleanly: `RAID 0 -> 2`, `RAID 1 -> 2`, `RAID 5 -> 3`, `RAID 6 -> 4`, `RAID 10 -> 4`.
- **RAID 0 Recommendation Trap:** Never declare RAID 0 "best because it is fastest" on a DBA paper -- zero fault tolerance makes it disqualified for any production database.
- **RAID 10 Fault-Tolerance Nuance:** RAID 10 guarantees surviving **1 disk failure**, and can survive **up to $N/2$ failures ONLY IF** each failed disk sits in a *different* mirrored pair (if BOTH disks of the same mirrored pair fail together, the array is lost!).
