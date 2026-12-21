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
quickSummary: "1. On reference string [4, 7, 6, 1, 7, 6, 1, 2, 7, 2] with 3 empty frames: Optimal = 5 faults (50%), LRU = 6 faults (60%), FIFO = 6 faults (60%).\n2. Eviction rules: FIFO evicts earliest arrival (hits do NOT reorder queue); LRU looks BACKWARD for longest untouched page (hits refresh recency); Optimal looks FORWARD for farthest next use.\n3. Initial 3 empty-frame loads count as compulsory faults; only FIFO suffers from Belady's Anomaly (LRU and Optimal are stack algorithms)."
memoryHook: "On the 3-jar spice counter, the Oldest-Arrival cook (FIFO = 6) ignores recent use, the Dustiest-Jar cook (LRU = 6) looks backward, and the Order-Sheet Prophet (Optimal = 5) peeks ahead to keep jar 7 on the counter!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Narrow 3-Jar Counter:** Picture a kitchen whose prep counter holds **only 3 spice jars** at once, while extra jars sit down the hall. If a recipe's spice is already on the counter, the cook sprinkles it instantly. If it is missing, she makes a slow pantry trip—returning one jar whenever all 3 spots are full. Tonight's ten dishes request spices **`4, 7, 6, 1, 7, 6, 1, 2, 7, 2`**.

**Scene 2 -- Three Cooks, Three Swapping Habits:** Starting empty, all three cooks make 3 trips to fetch `4, 7, 6`, a 4th trip to fetch `1` (returning `4`), then enjoy three instant grabs (`7, 6, 1`). At dish #8 (`2`), their habits split:
- **Cook 1 (Oldest-Arrival Rule):** Always returns whichever jar arrived earliest, ignoring recent use. She puts away `7`, immediately regrets it when dish #9 calls for `7`, and finishes with **6 trips**.
- **Cook 2 (Dustiest-Jar Rule):** Looks *backward* and returns whichever jar sat untouched longest. Since `6` and `1` were touched more recently than `7`, she also puts away `7`, finishing with **6 trips** here (though she usually beats Cook 1 by protecting hot spices).
- **Cook 3 (Order-Sheet Prophet):** Peeks *forward* at the last two tickets (`7, 2`). Neither `6` nor `1` returns tonight, so she keeps `7` and returns `6`—finishing in **5 trips**!

**Scene 3 -- Why Arrival Order Backfires:** Real kitchens cannot see future orders, making Cook 3 a benchmark only. Worse, Cook 1's blind arrival rule can weirdly cause *more* pantry trips on a *wider* 4-jar counter than a 3-jar counter—a trap Cooks 2 and 3 never hit!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `3` spots on the narrow spice counter | **`3` Physical Page Frames** — fixed slots in main memory (RAM) allocated to the process. |
| Ten-dish spice sequence (`4,7,6,1,7,6,1,2,7,2`) | **Page Reference String** — sequence of virtual memory pages requested by the CPU. |
| Instant sprinkle from counter | **Page Hit** — requested page is already resident in RAM (zero disk I/O). |
| Slow pantry trip to fetch a missing jar | **Page Fault (Page Miss)** — OS trap to load the missing page from disk into RAM. |
| First 3 trips filling an empty counter | **Compulsory (Cold-Start) Page Faults** — unavoidable first-time loads into empty frames. |
| Cook 1 (Oldest-Arrival Rule) | **FIFO (First-In, First-Out)** — evicts the page loaded earliest; hits do NOT move it in the queue. |
| Cook 2 (Dustiest-Jar Rule — look backward) | **LRU (Least Recently Used)** — evicts the page with the oldest last-access timestamp; hits refresh recency. |
| Cook 3 (Order-Sheet Prophet — look forward) | **Optimal (OPT / Belady's Algorithm)** — evicts the page unused for the longest time in the future (lower-bound benchmark). |
| Wider counter causing *more* pantry trips | **Belady's Anomaly** — counterintuitive increase in page faults when adding frames (occurs in FIFO, never in LRU/OPT). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Verified Frame Traces (`3` Frames, `10` References)

Reference string: `4, 7, 6, 1, 7, 6, 1, 2, 7, 2`

#### 1. LRU (Least Recently Used) — Primary Question

| Step | Ref | Frame 1 | Frame 2 | Frame 3 | Status | Recency Order (Oldest -> Newest) & Decision |
|---|---|---|---|---|---|---|
| 1 | `4` | `4` | `-` | `-` | **Fault (1)** | `[4]` — empty frame |
| 2 | `7` | `4` | `7` | `-` | **Fault (2)** | `[4, 7]` — empty frame |
| 3 | `6` | `4` | `7` | `6` | **Fault (3)** | `[4, 7, 6]` — empty frame |
| 4 | `1` | `1` | `7` | `6` | **Fault (4)** | Evict `4` (last used @1) -> `[7, 6, 1]` |
| 5 | `7` | `1` | `7` | `6` | **Hit** | Refresh `7` -> `[6, 1, 7]` |
| 6 | `6` | `1` | `7` | `6` | **Hit** | Refresh `6` -> `[1, 7, 6]` |
| 7 | `1` | `1` | `7` | `6` | **Hit** | Refresh `1` -> `[7, 6, 1]` |
| 8 | `2` | `1` | `2` | `6` | **Fault (5)** | Evict `7` (last used @5; `6`@6, `1`@7) -> `[6, 1, 2]` |
| 9 | `7` | `1` | `2` | `7` | **Fault (6)** | Evict `6` (last used @6; `1`@7, `2`@8) -> `[1, 2, 7]` |
| 10 | `2` | `1` | `2` | `7` | **Hit** | Refresh `2` -> `[1, 7, 2]` |

- **LRU Total Page Faults = `6`** (`4` Hits, Fault Rate = $\frac{6}{10} = 60\%$, Hit Rate = $40\%$).

---

#### 2. Optimal Page Replacement (OPT) — Theoretical Lower Bound

| Step | Ref | Frame 1 | Frame 2 | Frame 3 | Status | Future Next-Use Lookahead & Decision |
|---|---|---|---|---|---|---|
| 1 | `4` | `4` | `-` | `-` | **Fault (1)** | Empty frame |
| 2 | `7` | `4` | `7` | `-` | **Fault (2)** | Empty frame |
| 3 | `6` | `4` | `7` | `6` | **Fault (3)** | Empty frame |
| 4 | `1` | `1` | `7` | `6` | **Fault (4)** | Next uses: `4` ($\infty$), `7` (@5), `6` (@6) -> Evict `4` |
| 5 | `7` | `1` | `7` | `6` | **Hit** | Resident |
| 6 | `6` | `1` | `7` | `6` | **Hit** | Resident |
| 7 | `1` | `1` | `7` | `6` | **Hit** | Resident |
| 8 | `2` | `1` | `7` | `2` | **Fault (5)** | Future `[7, 2]`: `7` (@9), `6` ($\infty$), `1` ($\infty$) -> Evict `6` (or `1`) |
| 9 | `7` | `1` | `7` | `2` | **Hit** | Resident! |
| 10 | `2` | `1` | `7` | `2` | **Hit** | Resident! |

- **Optimal Total Page Faults = `5`** (`5` Hits, Fault Rate = $\frac{5}{10} = 50\%$, Hit Rate = $50\%$).

---

#### 3. FIFO (First-In, First-Out)

| Step | Ref | Frame 1 | Frame 2 | Frame 3 | Status | Arrival Queue (Oldest -> Newest) & Decision |
|---|---|---|---|---|---|---|
| 1 | `4` | `4` | `-` | `-` | **Fault (1)** | `[4]` — empty frame |
| 2 | `7` | `4` | `7` | `-` | **Fault (2)** | `[4, 7]` — empty frame |
| 3 | `6` | `4` | `7` | `6` | **Fault (3)** | `[4, 7, 6]` — empty frame |
| 4 | `1` | `1` | `7` | `6` | **Fault (4)** | Evict front `4` -> `[7, 6, 1]` |
| 5 | `7` | `1` | `7` | `6` | **Hit** | Queue unchanged: `[7, 6, 1]` |
| 6 | `6` | `1` | `7` | `6` | **Hit** | Queue unchanged: `[7, 6, 1]` |
| 7 | `1` | `1` | `7` | `6` | **Hit** | Queue unchanged: `[7, 6, 1]` |
| 8 | `2` | `1` | `2` | `6` | **Fault (5)** | Evict front `7` -> `[6, 1, 2]` |
| 9 | `7` | `1` | `2` | `7` | **Fault (6)** | Evict front `6` -> `[1, 2, 7]` |
| 10 | `2` | `1` | `2` | `7` | **Hit** | Queue unchanged: `[1, 2, 7]` |

- **FIFO Total Page Faults = `6`** (`4` Hits, Fault Rate = $\frac{6}{10} = 60\%$, Hit Rate = $40\%$).

### Side-by-Side Comparison Summary

| Algorithm | Page Faults | Page Hits | Fault Rate | Needs Future Info? | Belady's Anomaly? |
|---|---|---|---|---|---|
| **Optimal (OPT)** | **`5`** | `5` | `50%` | Yes (offline benchmark) | **No** (stack algorithm) |
| **LRU** | **`6`** | `4` | `60%` | No (uses recent history) | **No** (stack algorithm) |
| **FIFO** | **`6`** | `4` | `60%` | No (uses arrival queue) | **Yes** |

### Why This Works & Why Not

- **Why Optimal is unbeatable yet impossible in live OS kernels:** Evicting the page needed farthest in the future maximizes the time until the next unavoidable miss. Because an OS cannot predict arbitrary future memory accesses of running programs, Optimal serves strictly as the gold-standard benchmark.
- **Why LRU approximates Optimal effectively:** Real programs exhibit **temporal locality** (recently used pages are likely to be reused soon). Looking backward is therefore a strong statistical proxy for looking forward—here LRU tied FIFO only because the three hits `7, 6, 1` arrived in the exact same order as their original FIFO queue `[7, 6, 1]`!
- **Why FIFO suffers Belady's Anomaly while LRU and Optimal do NOT:** LRU and Optimal satisfy the **inclusion (stack) property**: at every step $t$, the set of pages held in $k$ frames is always a subset of the pages held in $k + 1$ frames, so extra frames can never increase faults. FIFO violates this property—on `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`, FIFO suffers **`9` faults** with `3` frames but **`10` faults** with `4` frames!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw a neat frame-by-frame trace table for **LRU** first (the primary question), explicitly marking **`Fault`** vs. **`Hit`** for every single reference and stating `Total Page Faults = 6`.
2. Draw concise comparison trace tables for **Optimal (`5` faults)** and **FIFO (`6` faults)**, followed by a 3-row summary comparison table.
3. Explicitly note the fault rate ($\frac{\text{Faults}}{\text{Total References}} \times 100\%$) for each algorithm.

### High-Yield Exam Traps
1. **Updating Queue on Hit (LRU vs. FIFO):** On a **Hit**, **LRU refreshes** the page to most-recently-used, whereas **FIFO NEVER reorders** its arrival queue! Mixing these two ruins traces whenever hits occur out of arrival order.
2. **Skipping Initial Cold-Start Faults:** The first `3` distinct pages loaded into empty frames ALWAYS count as **`3` compulsory page faults**—never start counting only from the first eviction!
3. **Tie-Breaking in Optimal:** At Step 8, neither `6` nor `1` ever appears again in `[7, 2]`. Evicting either `6` or `1` gives the exact same Optimal fault count (`5`), because both have next-use distance $\infty$.
