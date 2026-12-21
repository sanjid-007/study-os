---
id: cb-ame-2024-q4
title: OS Core Terms, Preemptive Priority Scheduling & LRU vs. NRU Page Replacement
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Process Management, CPU Scheduling & Virtual Memory
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "1. Core terms: Socket = (IP, Port); Kernel = OS hardware core; Program (passive on disk) vs. Process (active in RAM); Multiprogramming = 1 CPU switching on I/O waits; Context Switch = save/restore PCB.\n2. Preemptive Priority immediately interrupts the running job if a strictly higher-priority process arrives (fix starvation with Aging).\n3. LRU evicts the longest-untouched page; NRU uses R & M bits across Classes 0-3 -- clock interrupts clear ONLY R to 0, NEVER the dirty M bit (unsaved dot)."
memoryHook: "Multiprogramming keeps 1 CPU busy juggling programs in RAM during I/O waits (vs. Multicomputing's separate networked computers); Preemptive Priority always runs the highest-priority ready job; and in NRU, M is the 'unsaved dot' on a file tab -- the clock tick clears ONLY R, never M, until the OS actually saves the page to disk."
version: 3
tags:
  - operating-systems
  - cpu-scheduling
  - page-replacement
  - lru
  - nru
  - multiprogramming
  - combined-bank
  - bibm
  - written
---

## Problem Statement

1. Define: **Socket, Kernel, Process, Program, Multiprogramming, Context Switching**.
2. Explain **Preemptive Priority Scheduling** with a clear step-by-step illustration.
3. Explain **LRU** and **NRU** Page Replacement algorithms.

## 1. Core Operating System Definitions

### Story Analogies (Zero Prerequisites)

- **Program vs. Process:** A **program** is a printed recipe sitting passively on disk; a **process** is a chef actively cooking that recipe in RAM with their own workbench (heap, stack, registers).
- **Context Switching:** Like pausing a chess game, snapping a photo of every piece on the board (**saving PCB state**), clearing the board for another match, and later restoring the exact pieces back to where they stood.
- **Multiprogramming vs. Multicomputing:**
  - **Multiprogramming = One Chef, Multiple Dishes (No Idle Time).** One single chef (**1 CPU**) puts rice on the stove (Program A). While waiting for the rice to boil (**I/O wait**), the chef immediately chops vegetables for curry (Program B). Goal = **100% CPU utilization**.
  - **Multicomputing (Multicomputer System) = Multiple Independent Kitchens Connected by a Delivery Network.** Many separate, complete computers -- each with its own CPU, private RAM, and OS -- linked over a network to work in **true parallel** by passing messages.

| Term | Crisp Exam Definition |
|---|---|
| **Socket** | A software communication endpoint identified by `(IP address, Port number)` enabling bidirectional IPC across a network or local host. |
| **Kernel** | The privileged core of an OS that directly controls hardware and manages CPU scheduling, memory, device drivers, and file systems. |
| **Program** | A **passive** executable file (instructions + static data) stored on disk. |
| **Process** | An **active** instance of a running program in memory, including its code, heap, stack, open files, and Process Control Block (PCB). |
| **Multiprogramming** | Keeping multiple programs loaded in main memory so a **single CPU** switches to another ready job whenever the running one blocks on I/O, maximizing CPU utilization. |
| **Context Switching** | Saving the CPU state (registers, PC, stack pointer) of the running process into its PCB and loading the saved state of the next scheduled process. |

### Bonus High-Yield Contrast: Multiprogramming vs. Multicomputing

| Feature | Multiprogramming | Multicomputing (Multicomputer) |
|---|---|---|
| **Core Idea** | Keeps **multiple programs in RAM** so **1 CPU** switches whenever one waits for I/O | Connects **multiple independent computers** over a network to solve tasks in parallel |
| **Hardware Needed** | **1 CPU** + 1 shared RAM | **Many CPUs**, each with its own **private local RAM** |
| **Execution Type** | **Concurrent** (interleaved switching on 1 CPU; not simultaneous) | **True Parallel** (many nodes execute at the exact same instant) |
| **Operating System** | **Single OS** scheduling multiple jobs | Each computer runs its **own independent OS** |
| **Communication** | Shared OS/RAM (local IPC on same machine) | **Message passing** across a network |
| **Primary Goal** | Maximize **CPU utilization** (eliminate I/O idle time) | Maximize **throughput, scalability, and fault tolerance** |
| **Example** | Batch OS running Job A while Job B reads from disk | Cloud data-center clusters, Beowulf clusters, distributed computing |

**Quick Cheat Sheet -- The 4 "Multi-" Terms (Frequent Exam Mix-Up):**
- **Multiprogramming:** **1 CPU**, switches when the running job **waits for I/O**. Goal = **CPU utilization**.
- **Multitasking (Time-Sharing):** **1 CPU**, switches rapidly on a fixed **time quantum** (Round Robin) even without I/O. Goal = **user responsiveness**.
- **Multiprocessing (Multiprocessor):** **2+ CPUs** in **one machine** sharing the **same RAM** (tightly coupled).
- **Multicomputing (Multicomputer):** **2+ separate computers** with **private RAM** connected by a network (loosely coupled, message passing).

## 2. Preemptive Priority Scheduling (Step-by-Step Illustration)

### Story Analogy (Emergency Room Triage)

Imagine an ER triage desk: if a more critical patient (`Priority 8`) arrives while a `Priority 7` patient is being treated, the doctor pauses `Priority 7` immediately to treat `Priority 8`. A less urgent patient (`Priority 4`) waits in line.

Assume **higher number = higher priority**. At `t = 0`, three processes are ready: `P1 (Priority 5)`, `P2 (Priority 3)`, `P3 (Priority 7)`.

- **`t = 0`:** Ready = `{P3(7), P1(5), P2(3)}`. Highest priority is **`P3(7)`** -> `P3` starts running.
- **`t = 1`:** **`P4(8)`** arrives. Because `8 > 7`, the scheduler **preempts `P3`**, returns `P3` to the ready queue, and dispatches **`P4(8)`**.
- **`t = 3`:** **`P5(4)`** arrives. Because `4 < 8`, **`P4(8)` keeps running uninterrupted** while `P5` waits in the ready queue.
- **When `P4` finishes:** Ready = `{P3(7), P1(5), P5(4), P2(3)}`. The scheduler resumes **`P3(7)`**, followed strictly by `P1(5)` -> `P5(4)` -> `P2(3)`.

```text
Time:   0    1         (P4 completes)  (P3 completes)
CPU:   [ P3 ][   P4 (Prio 8)   ][   P3 (Prio 7)   ][ P1(5) ][ P5(4) ][ P2(3) ]
             ^ P4(8) preempts P3(7)   ^ P5(4) waits in ready queue
```

## 3. Page Replacement: LRU vs. NRU

### Story Analogy (Books on a Desk + The VS Code "Unsaved Dot")

When RAM fills up and the OS must free a frame:
- **LRU (Least Recently Used):** Evicts the exact page untouched for the longest time (accurate, but expensive in hardware to track timestamps/stacks on every memory access).
- **NRU (Not Recently Used):** A cheap shortcut using just two 1-bit flags per page: **Reference (`R`)** (*"Touched recently?"*) and **Modified / Dirty (`M`)** (*"Edited since loaded from disk?"*).

Think of **`M = 1`** as the little **unsaved dot** on a file tab in VS Code or MS Word:
- The instant you edit one character, the unsaved dot appears (`M = 1`).
- Even if you ignore that tab for 2 hours (**clock tick resets `R = 0`**), **the unsaved dot stays there** -- ignoring a file never magically saves it!
- The dot only disappears (**`M = 0`**) when you hit **Ctrl + S** (write to disk) or close the file and open a fresh untouched one.

### Exact Lifecycle of `R` and `M` Bits

- **Who sets them:** **Hardware (MMU)** sets `R = 1` on any read/write and sets `M = 1` on any write.
- **Who clears `R`:** **OS (Software)** clears **`R = 0`** periodically on every **clock interrupt** so old accesses expire.
- **The Exact 3 Scenarios Where `M` Becomes `0` Again:**
  1. **Background Disk Sync / Flush (Page stays in RAM):** A background OS flusher (or `fsync`) writes the dirty page to disk so RAM matches disk again, then resets `M = 0`.
  2. **Page Eviction + Replacement (Page leaves RAM):** When NRU evicts a dirty page (e.g., Class 1), the OS writes its changes to disk/swap first, then loads the new requested page into that frame starting clean with `M = 0`.
  3. **Process Terminates / Page is Freed:** When the program exits, its frames are freed and start clean (`M = 0`) for the next process.

### The 4 NRU Eviction Classes (Evict From the Lowest Non-Empty Class)

| Class | `R` (Referenced) | `M` (Modified / Dirty) | Eviction Priority |
|---|---|---|---|
| **Class 0** | `0` | `0` | **1st (Best to evict -- clean & unused, zero disk write needed)** |
| **Class 1** | `0` | `1` | 2nd (not recently used, edited earlier -- flush to disk before eviction) |
| **Class 2** | `1` | `0` | 3rd (recently used, clean) |
| **Class 3** | `1` | `1` | 4th (Last to evict -- hot & dirty) |

*(Note: In OS terminology, **Modified Bit (`M`)** and **Dirty Bit (`D`)** are exact synonyms: `1` = dirty/unsaved, `0` = clean/synced.)*

## Written Exam Angle (How to Score Full Marks)

- **Role of `R` & `M` Bits:** Always state the 3-step lifecycle -- (1) **MMU hardware** sets `R`/`M`, (2) **OS clock interrupt** clears **only `R`** to track recency, (3) **OS clears `M`** only after disk write-back (saving disk I/O when evicting clean `M = 0` pages).
- **Multiprogramming vs. Multicomputing:** Lead with **CPU count + Memory model** (1 CPU / shared RAM vs. Many CPUs / private distributed RAM) and explicitly drop the keywords **Concurrency vs. Parallelism**, **I/O Wait Switching**, and **Loosely Coupled Message Passing**.
- **Preemptive Priority:** Draw the Gantt timeline and mention **Aging** as the fix for starvation.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Clock Interrupt in NRU):** *"What happens on every clock interrupt in NRU?"* -> **Only `R` is cleared to `0`; `M` is NEVER cleared.** Wiping `M` without saving to disk would silently destroy unsaved edits upon eviction. That is also why **Class 1 (`R=0, M=1`)** exists (written earlier -> clock tick clears `R` while leaving `M = 1`).
- **MCQ Trap #2 (Does Multiprogramming Mean True Parallelism?):** **No!** On 1 CPU, only one instruction runs at any instant -- multiprogramming gives **concurrency** (interleaving), while multiprocessing and multicomputing give **true parallelism**.
- **MCQ Trap #3 (Degree of Multiprogramming):** Means the **number of processes currently in main memory (RAM)** -- controlled by the **Long-Term Scheduler** (Job Scheduler), NOT the Short-Term Scheduler.
- **MCQ Trap #4 (Priority Starvation Fix):** Pure priority scheduling can starve low-priority jobs (`P2(3)`), which OS kernels fix with **Aging** (gradually boosting a waiting process's priority over time).
