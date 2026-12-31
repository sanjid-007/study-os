---
id: ntrca18-lec-2024-q8a
title: Swapping in OS & Differences Between Internal and External Fragmentation
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Swapping & Memory Fragmentation
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 15
hasErrata: false
inMistakeVault: true
quickSummary: "1. Swapping is an OS memory-management mechanism that temporarily moves an inactive or lower-priority process out of main memory (RAM) onto secondary disk swap space (Swap-Out) to free RAM for another process, and brings it back later (Swap-In).\n2. Internal Fragmentation is wasted unused space INSIDE an allocated fixed-size partition or page frame (e.g., allocating a 4 KB fixed block to a 3 KB process wastes 1 KB inside that block).\n3. External Fragmentation is wasted free space scattered in small non-contiguous holes BETWEEN variable-sized allocated blocks -- total free RAM is enough, yet no single contiguous hole fits a new process (solved by Compaction or Paging)."
memoryHook: "Parking cars: putting a compact car inside a giant fixed truck bay leaves wasted empty stripes INSIDE the painted stall (Internal Fragmentation); parking cars randomly along an unmarked curb leaves tiny scattered gaps BETWEEN bumpers that add up to a full car length yet no single gap fits a car (External Fragmentation)!"
version: 1
tags:
  - swapping
  - internal-fragmentation
  - external-fragmentation
  - paging
  - compaction
  - operating-systems
  - ntrca
  - written
---

## Problem Statement

1. What is **Swapping** in an Operating System?
2. Write the key **differences between Internal Fragmentation and External Fragmentation** with clear diagrams and solutions.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Sharing a Small Study Desk With Too Many Books (`Swapping`).**
Imagine your study desk only has room for **2 open textbooks** at once, yet you need to study **3 subjects** tonight. When you switch from Physics to Chemistry, you temporarily move the Physics book off your desk onto the nearby bookshelf (**Swap-Out**) so Chemistry fits on the desk (**Swap-In**). Later, you swap Physics right back onto the desk! That exact temporary RAM-to-disk shuffling is **Swapping**.

**Scene 2: Two Totally Different Ways Parking Space Gets Wasted (`Fragmentation`).**
Now look at two different parking lots outside a shopping mall:
- **Lot A -- Strictly Painted Fixed-Size Stalls (`Internal Fragmentation`):** Every parking bay is painted a fixed **10 meters** long. A small **7-meter** hatchback pulls into Bay #1. The leftover **3 meters** sits **INSIDE** Bay #1's painted lines — completely wasted because no other car is allowed to park inside Bay #1!
- **Lot B -- Unmarked Curb With Random Gaps (`External Fragmentation`):** Cars park anywhere they fit along a 50-meter curb. After several cars drive away, three separate empty gaps remain between parked bumpers: a **3 m** gap, a **4 m** gap, and a **3 m** gap. Total empty curb space = `3 + 4 + 3 = 10 meters`! Now a **7-meter** delivery van arrives — **it CANNOT park!** There is *plenty* of total free space (`10 m > 7 m`), *but it is broken into scattered tiny pieces*!

**Scene 3: How to Fix Both Lots.**
- To fix **Lot A**, stop forcing fixed oversized stalls (use dynamic sizing or smaller fixed pages!).
- To fix **Lot B**, either ask every parked driver to slide their bumper forward tightly (**Compaction**) OR chop the delivery van's cargo into tiny identical boxes that fit into *any* scattered gaps (**Paging**)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact OS Memory Management Term & What It Does |
|---|---|
| Moving an idle book from small desk to bookshelf & back later | **Swapping (`Swap-Out` & `Swap-In`):** Temporarily transfers processes between RAM and disk backing store (swap space) to boost multiprogramming |
| Wasted `3 m` space trapped INSIDE a fixed `10 m` painted stall | **Internal Fragmentation:** Unused memory allocated *inside* a fixed-size partition or last page frame that no other process can use |
| Scattered `3 m + 4 m + 3 m` gaps unable to fit one `7 m` van | **External Fragmentation:** Sufficient total free RAM exists, but scattered across small non-contiguous holes too tiny for an incoming contiguous process |
| Asking all parked cars to slide tightly together | **Compaction (Defragmentation):** Relocates active RAM blocks into one contiguous block to merge all small holes into one large free hole |
| Chopping cargo into tiny identical boxes fitting any gap | **Paging:** Breaks processes and RAM into fixed-size pages/frames so a process can occupy non-contiguous frames (eliminating External Fragmentation!) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is Swapping?

**Swapping** is an Operating System memory-management technique (controlled by the **Medium-Term Scheduler**) in which a process is temporarily moved (**Swapped Out**) from main memory (**RAM**) to a reserved region on secondary storage (**Backing Store / Swap Space** on SSD/HDD), freeing RAM for higher-priority or ready processes. Later, when the swapped-out process needs to run again, the OS brings it back into RAM (**Swapped In**).
- **Benefit:** Increases the **degree of multiprogramming** — allows running more total programs than physical RAM could hold simultaneously.
- **Cost:** Disk transfer time (context-switch overhead) is much slower than pure RAM speed, so excessive swapping causes **thrashing**.

---

### Part 2: Visual Diagram of Internal vs. External Fragmentation

```text
  INTERNAL FRAGMENTATION (Fixed Partitions)        EXTERNAL FRAGMENTATION (Variable Partitions)
  +-------------------------------+                +-------------------------------+
  | Partition 1 (10 MB fixed)     |                | Process A (10 MB)             |
  |  [ Process P1: 7 MB  ]        |                +-------------------------------+
  |  [ WASTED: 3 MB (Internal!) ] |                | FREE HOLE 1: 4 MB             |
  +-------------------------------+                +-------------------------------+
  | Partition 2 (10 MB fixed)     |                | Process B (12 MB)             |
  |  [ Process P2: 8 MB  ]        |                +-------------------------------+
  |  [ WASTED: 2 MB (Internal!) ] |                | FREE HOLE 2: 5 MB             |
  +-------------------------------+                +-------------------------------+
  Unused space is trapped INSIDE                   Total Free = 4 + 5 = 9 MB, yet a
  allocated fixed blocks!                          7 MB Process C CANNOT fit contiguously!
```

---

### Part 3: Side-by-Side Comparison Table (Internal vs. External Fragmentation)

| Comparison Point | Internal Fragmentation | External Fragmentation |
|---|---|---|
| **Where Wasted Memory Exists** | **Inside** an already-allocated memory block (assigned to a process, yet unused by it). | **Outside** allocated blocks, scattered in small non-contiguous free holes **between** processes. |
| **Allocation Scheme That Causes It** | **Fixed-size partitioning** (and the final page in **Paging**). | **Variable / Dynamic-size partitioning** and **Segmentation**. |
| **Root Cause** | Process size is slightly smaller than the fixed partition/frame size allocated to it. | Repeated allocation and deallocation of variable-sized processes breaks contiguous free RAM into tiny unusable gaps. |
| **Concrete Numerical Example** | A `7 KB` process placed in an `8 KB` fixed partition wastes **`1 KB` internally**. | Two free holes of `4 MB` and `5 MB` (`9 MB` total free) cannot satisfy one contiguous `7 MB` process request. |
| **Can Other Processes Use That Space?** | **No** -- it belongs strictly to the owning partition/process. | **No** (for larger contiguous requests) -- unless merged or allocated non-contiguously. |
| **How to Solve / Reduce It** | Use **Dynamic (Variable) Partitioning**, or choose **smaller page sizes** in Paging. | Use **Paging** (non-contiguous allocation -- completely eliminates it!) or **Memory Compaction**. |

### Why This Works & Why Not

- **Why Paging eliminates External Fragmentation completely, yet STILL leaves tiny Internal Fragmentation:** Under **Paging** (say `4 KB` frames), a `10 KB` process takes `3` frames (`4 + 4 + 2 KB`) placed **anywhere** in RAM — so scattered frames never block loading (zero External Fragmentation!). However, the 3rd frame only uses `2 KB` of its `4 KB`, leaving **`2 KB` of Internal Fragmentation** on the last page only (averaging half a page = `2 KB` per process, which is tiny!).
- **Why Compaction is rarely used dynamically on busy servers:** Compaction requires pausing running processes, copying megabytes/gigabytes of live RAM, and updating base registers — very expensive in CPU time! **Paging** avoids compaction altogether!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (1 + 4 = 5 Marks)
1. **Part 1 -- Swapping (1 Mark):** Crisp 2-line definition mentioning **RAM <-> Secondary Disk (Swap Space)**, **Swap-Out** and **Swap-In**, and its benefit (higher multiprogramming).
2. **Part 2 -- Internal vs. External Fragmentation (4 Marks):**
   - Present a crisp **6-row comparison table** (Location, Scheme, Cause, Numerical Example, Solution).
   - Add the tiny **2-column box diagram** showing `3 MB wasted inside a 10 MB partition` vs. `4 MB + 5 MB scattered holes failing to fit a 7 MB process`!

### High-Yield Exam Traps
1. **Reversing Which Scheme Causes Which Fragmentation:**
   - **Fixed-size partitions & Paging** -> **Internal Fragmentation**
   - **Variable-size partitions & Segmentation** -> **External Fragmentation**
2. **Saying Compaction Solves Internal Fragmentation:** **Wrong!** **Compaction** merges scattered free holes, so it solves **External Fragmentation** — it does NOT shrink fixed partitions!
3. **Claiming Paging Has Zero Fragmentation of Any Kind:** Paging eliminates **External** fragmentation 100%, but still incurs small **Internal** fragmentation on the very last page of a process!
