---
id: cb-ame-2024-q4
title: OS Core Terms, Preemptive Priority Scheduling & LRU vs. NRU Page Replacement
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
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
memoryHook: "Preemptive priority ALWAYS runs the highest-priority ready process (never preempts priority 8 for priority 5); in NRU, periodic clock ticks clear ONLY the R bit -- NEVER the dirty M bit."
version: 2
tags:
  - operating-systems
  - cpu-scheduling
  - page-replacement
  - lru
  - nru
  - combined-bank
  - bibm
  - written
---

## Problem Statement

1. Define: **Socket, Kernel, Process, Program, Multiprogramming, Context Switching**.
2. Explain **Preemptive Priority Scheduling** with a clear step-by-step illustration.
3. Explain **LRU** and **NRU** Page Replacement algorithms.

## Plain-English Intuition

- **Program vs. Process:** A *program* is a recipe sitting passively on disk; a *process* is a chef actively cooking that recipe in RAM with their own ingredients (heap, stack, registers).
- **Preemptive Priority Scheduling:** Imagine an emergency room triage desk -- if a more critical patient (`Priority 8`) walks in while a `Priority 7` patient is being treated, the doctor pauses `Priority 7` immediately to treat `Priority 8`. A less urgent patient (`Priority 4`) simply waits in line.
- **LRU vs. NRU:** When RAM fills up and the OS must evict a page, **LRU** evicts the page untouched for the longest exact time (accurate, expensive to track). **NRU** is a cheap shortcut using just two 1-bit sticky notes per page: `R` (*"Used recently?"*) and `M` (*"Edited since loaded from disk?"*).

## 1. Core Operating System Definitions

| Term | Crisp Exam Definition |
|---|---|
| **Socket** | A software communication endpoint identified by `(IP address, Port number)` enabling bidirectional IPC across a network or local host. |
| **Kernel** | The privileged core of an OS that directly controls hardware and manages CPU scheduling, memory, device drivers, and file systems. |
| **Program** | A **passive** executable file (instructions + static data) stored on disk. |
| **Process** | An **active** instance of a running program in memory, including its code, heap, stack, open files, and Process Control Block (PCB). |
| **Multiprogramming** | Keeping multiple jobs loaded in main memory simultaneously so the CPU switches to another ready process whenever the running one blocks on I/O, maximizing CPU utilization. |
| **Context Switching** | Saving the CPU state (registers, PC, stack pointer) of the running process into its PCB and loading the saved state of the next scheduled process. |

## 2. Preemptive Priority Scheduling (Step-by-Step Illustration)

Assume **higher number = higher priority**. At `t = 0`, three processes are ready: `P1 (Priority 5)`, `P2 (Priority 3)`, `P3 (Priority 7)`.

- **`t = 0`:** Ready = `{P3(7), P1(5), P2(3)}`. Highest priority is **`P3(7)`** -> `P3` starts running.
- **`t = 1`:** **`P4(8)`** arrives. Because `8 > 7`, the scheduler **preempts `P3`**, puts `P3` back in the ready queue, and dispatches **`P4(8)`**.
- **`t = 3`:** **`P5(4)`** arrives. Because `4 < 8`, **`P4(8)` keeps running uninterrupted** while `P5` waits in the ready queue.
- **When `P4` finishes:** Ready = `{P3(7), P1(5), P5(4), P2(3)}`. The scheduler resumes the highest-priority waiting process **`P3(7)`**, followed in strict descending order by `P1(5)` -> `P5(4)` -> `P2(3)`.

```
Time:   0    1         (P4 completes)  (P3 completes)
CPU:   [ P3 ][   P4 (Prio 8)   ][   P3 (Prio 7)   ][ P1(5) ][ P5(4) ][ P2(3) ]
             ^ P4(8) preempts P3(7)   ^ P5(4) waits in ready queue
```

## 3. Page Replacement: LRU vs. NRU

### LRU (Least Recently Used)
- **Rule:** Evicts the page whose last memory access is furthest in the past (exploiting temporal locality).
- **Trade-Off:** High accuracy, but updating timestamps or a doubly-linked stack on every memory reference is expensive in hardware.

### NRU (Not Recently Used)
- **Rule:** Hardware sets two bits per page: **Reference (`R`)** on any read/write, and **Modified / Dirty (`M`)** on any write.
- **Clock Interrupt Rule:** Periodically (e.g., every ~20 ms), the OS resets **ONLY the `R` bit to `0`** so old references expire. **The `M` bit is NEVER cleared on clock ticks** -- it is cleared only after the modified page is safely written back to disk.
- **4 Eviction Classes (evict a page from the lowest non-empty class):**

| Class | `R` (Referenced) | `M` (Modified) | Eviction Priority |
|---|---|---|---|
| **Class 0** | `0` | `0` | **1st (Best to evict -- clean & unused)** |
| **Class 1** | `0` | `1` | 2nd (not recently used, modified earlier) |
| **Class 2** | `1` | `0` | 3rd (recently used, clean) |
| **Class 3** | `1` | `1` | 4th (Last to evict -- hot & dirty) |

## Exam Tips & Common Traps

1. **Starvation & Aging:** Mention that pure priority scheduling can starve low-priority jobs (`P2(3)`), which OS kernels solve using **Aging** (gradually raising a waiting process's priority over time).
2. **NRU Dirty-Bit Trap:** Never write that clock interrupts clear both `R` and `M`. Clearing `M` before flushing to disk would cause silent data loss when that page is evicted.
3. **Why Class 1 (`R=0, M=1`) Can Exist:** A page gets written (`R=1, M=1`), then a clock tick clears `R` -> `0` while keeping `M = 1`, dropping it into Class 1.
