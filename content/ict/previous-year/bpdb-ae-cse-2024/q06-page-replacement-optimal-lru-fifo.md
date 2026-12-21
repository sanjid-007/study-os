---
id: bpdb-2024-q6
title: Page Replacement (Optimal, LRU & FIFO) Trace & Page Fault Counts (3 Frames)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Virtual Memory & Page Replacement
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "For reference string [4, 7, 6, 1, 7, 6, 1, 2, 7, 2] with 3 memory frames: Optimal = 5 page faults, LRU = 6 page faults, FIFO = 6 page faults.\nLRU evicts the page untouched for the longest time in the PAST; Optimal evicts the page unused for the longest time in the FUTURE; FIFO evicts whichever page arrived FIRST."
memoryHook: "FIFO looks at arrival order, LRU looks BACKWARD for the stalest page, and Optimal looks FORWARD like a crystal ball (Optimal = 5, LRU = 6, FIFO = 6)."
version: 1
tags:
  - page-replacement
  - lru
  - fifo
  - optimal
  - operating-systems
  - bpdb
  - buet
  - written
---

## Problem Statement

Consider the page reference string **`4, 7, 6, 1, 7, 6, 1, 2, 7, 2`** with **`3`** empty page frames in memory.
1. Using the **LRU (Least Recently Used)** page replacement algorithm, trace the frames and find the total number of page faults.
2. Also compare with **Optimal** and **FIFO** page replacement algorithms on the same reference string.

## Real-Life Story Analogy

Imagine a tiny study desk that can hold only **3 open textbooks** at a time (your **3 Page Frames**). Whenever you need a textbook that isn't on the desk, you must walk to the shelf and fetch it (**Page Fault / Miss**), putting one open book back on the shelf if the desk is full:
- **FIFO (First-In, First-Out):** Always put back whichever book you placed on the desk **earliest**, even if you just read it 5 seconds ago!
- **LRU (Least Recently Used):** Look **backward** -- put back whichever of the 3 books has sat untouched for the **longest time**.
- **Optimal (Crystal Ball):** Peek **forward** at your entire upcoming reading list -- put back the book you won't need again for the **longest time in the future** (impossible in real OS kernels without future knowledge, so it serves as the theoretical gold-standard benchmark!).

## Step-by-Step Verified Traces (`3 Frames`, 10 Requests)

Reference string: `4, 7, 6, 1, 7, 6, 1, 2, 7, 2`

### 1. LRU (Least Recently Used) -- Primary Question

| Step | Page | Frame 1 | Frame 2 | Frame 3 | Status | Victim Evicted & Reason (Look Backward) |
|---|---|---|---|---|---|---|
| 1 | `4` | `4` | `-` | `-` | **Miss (1)** | Empty frame |
| 2 | `7` | `4` | `7` | `-` | **Miss (2)** | Empty frame |
| 3 | `6` | `4` | `7` | `6` | **Miss (3)** | Empty frame |
| 4 | `1` | `1` | `7` | `6` | **Miss (4)** | Evict `4` (last used @ step 1; `7`@2, `6`@3) |
| 5 | `7` | `1` | `7` | `6` | **Hit** | Refresh `7` (last used: `7`@5, `1`@4, `6`@3) |
| 6 | `6` | `1` | `7` | `6` | **Hit** | Refresh `6` (last used: `6`@6, `7`@5, `1`@4) |
| 7 | `1` | `1` | `7` | `6` | **Hit** | Refresh `1` (last used: `1`@7, `6`@6, `7`@5) |
| 8 | `2` | `1` | `2` | `6` | **Miss (5)** | Evict `7` (oldest touch @ step 5; `6`@6, `1`@7) |
| 9 | `7` | `1` | `2` | `7` | **Miss (6)** | Evict `6` (oldest touch @ step 6; `1`@7, `2`@8) |
| 10 | `2` | `1` | `2` | `7` | **Hit** | Already loaded |

- **LRU Page Faults = `6`** (Hits = `4`, Fault Rate = `60%`, Hit Rate = `40%`).

---

### 2. Optimal Page Replacement (Benchmark)

| Step | Page | Frame 1 | Frame 2 | Frame 3 | Status | Victim Evicted & Reason (Look Forward) |
|---|---|---|---|---|---|---|
| 1 | `4` | `4` | `-` | `-` | **Miss (1)** | Empty frame |
| 2 | `7` | `4` | `7` | `-` | **Miss (2)** | Empty frame |
| 3 | `6` | `4` | `7` | `6` | **Miss (3)** | Empty frame |
| 4 | `1` | `1` | `7` | `6` | **Miss (4)** | Evict `4` (never needed again; `7`@5, `6`@6) |
| 5 | `7` | `1` | `7` | `6` | **Hit** | Already loaded |
| 6 | `6` | `1` | `7` | `6` | **Hit** | Already loaded |
| 7 | `1` | `1` | `7` | `6` | **Hit** | Already loaded |
| 8 | `2` | `1` | `7` | `2` | **Miss (5)** | Future is `[7, 2]`: neither `6` nor `1` is used again -> evict `6` (or `1`) |
| 9 | `7` | `1` | `7` | `2` | **Hit** | Already loaded! |
| 10 | `2` | `1` | `7` | `2` | **Hit** | Already loaded! |

- **Optimal Page Faults = `5`** (Hits = `5`, Fault Rate = `50%`).

---

### 3. FIFO (First-In, First-Out)

| Step | Page | Frame 1 | Frame 2 | Frame 3 | Status | FIFO Queue (Oldest -> Newest) |
|---|---|---|---|---|---|---|
| 1 | `4` | `4` | `-` | `-` | **Miss (1)** | `[4]` |
| 2 | `7` | `4` | `7` | `-` | **Miss (2)** | `[4, 7]` |
| 3 | `6` | `4` | `7` | `6` | **Miss (3)** | `[4, 7, 6]` |
| 4 | `1` | `1` | `7` | `6` | **Miss (4)** | Evict `4` -> `[7, 6, 1]` |
| 5 | `7` | `1` | `7` | `6` | **Hit** | Unchanged: `[7, 6, 1]` |
| 6 | `6` | `1` | `7` | `6` | **Hit** | Unchanged: `[7, 6, 1]` |
| 7 | `1` | `1` | `7` | `6` | **Hit** | Unchanged: `[7, 6, 1]` |
| 8 | `2` | `1` | `2` | `6` | **Miss (5)** | Evict `7` -> `[6, 1, 2]` |
| 9 | `7` | `1` | `2` | `7` | **Miss (6)** | Evict `6` -> `[1, 2, 7]` |
| 10 | `2` | `1` | `2` | `7` | **Hit** | Unchanged: `[1, 2, 7]` |

- **FIFO Page Faults = `6`** (Hits = `4`, Fault Rate = `60%`).

## Comparison Summary

| Algorithm | Page Faults | Page Hits | Belady's Anomaly Possible? |
|---|---|---|---|
| **Optimal (OPT)** | **`5`** | `5` | **No** (stack algorithm) |
| **LRU** | **`6`** | `4` | **No** (stack algorithm) |
| **FIFO** | **`6`** | `4` | **Yes!** |

## Written Exam Angle

- Always draw the full **frame-by-frame grid table** with an explicit **`Miss / Hit`** row at the bottom and circle/bold the final total count.
- Remember that the first `3` cold-start loads into empty frames ALWAYS count as **3 compulsory page faults**!

## Exam-Ready MCQ Traps

1. **Hit Updates LRU Timestamp, NOT FIFO Queue:** On a **Hit**, **LRU refreshes** that page as the most recently used, whereas **FIFO does NOT move** the page to the back of the queue!
2. **Belady's Anomaly:** Adding MORE memory frames can ironically cause **MORE page faults** under **FIFO** (e.g., `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`: 9 faults with 3 frames -> 10 faults with 4 frames!). **LRU** and **Optimal** NEVER suffer from Belady's Anomaly because they satisfy the stack/inclusion property.
3. **Initial Empty Frames Trap:** Never skip counting the first 3 empty-frame loads -- they are **compulsory (cold) page faults**.
