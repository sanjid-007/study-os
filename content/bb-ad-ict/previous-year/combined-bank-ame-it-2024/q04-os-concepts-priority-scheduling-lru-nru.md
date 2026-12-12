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
sourcePage: Compact IT p.302-304
hasErrata: true
errataNote: "Two textbook errors appear in the book on pp.303-304: (1) Under Preemptive Priority Scheduling (p.303), at t=4 the book erroneously interrupts running P4 (Priority 8) to run lower-priority P1 (Priority 5) while P3 (Priority 7) is also waiting -- P4 must keep running until completion, followed by P3, then P1. (2) Under NRU Page Replacement (p.304), the book erroneously states that periodic clock interrupts clear BOTH reference (R) and modification (M) bits -- in fact, ONLY the R bit is cleared on clock ticks; M is cleared only when a dirty page is flushed to disk."
inMistakeVault: true
memoryHook: "Preemptive priority ALWAYS runs the highest-priority ready process (never preempts priority 8 for priority 5); in NRU, clock ticks clear ONLY the R bit -- NEVER the dirty M bit."
version: 1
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

## 1. Core Operating System Definitions

| Term | Concise Exam Definition |
|---|---|
| **Socket** | A software communication endpoint identified by `(IP address, Port number)` enabling bidirectional IPC across a network or local host. |
| **Kernel** | The privileged core of an OS that directly controls hardware and manages CPU scheduling, memory, device drivers, and file systems. |
| **Program** | A **passive** executable file (code + static data) stored on disk. |
| **Process** | An **active** instance of a running program in memory, including its code, heap, stack, open files, and Process Control Block (PCB). |
| **Multiprogramming** | Keeping multiple jobs loaded in main memory simultaneously so the CPU switches to another ready process whenever the running one blocks on I/O, maximizing CPU utilization. |
| **Context Switching** | Saving the CPU state (registers, PC, stack pointer) of the currently running process into its PCB and restoring the saved state of the next scheduled process. |

## 2. Preemptive Priority Scheduling (Corrected Illustration)

Assume **higher number = higher priority**, with initial ready processes at `t = 0`: `P1 (Priority 5)`, `P2 (Priority 3)`, `P3 (Priority 7)`.

- **`t = 0`:** Ready = `{P3(7), P1(5), P2(3)}`. Highest priority is **`P3(7)`** -> `P3` runs.
- **`t = 1`:** **`P4(8)`** arrives. Because `8 > 7`, the scheduler **preempts `P3`**, returns `P3` to the ready queue, and dispatches **`P4(8)`**.
- **`t = 3`:** **`P5(4)`** arrives. Because `4 < 8`, **`P4(8)` continues running uninterrupted** (`P5` joins the ready queue).
- **When `P4` finishes:** Ready = `{P3(7), P1(5), P5(4), P2(3)}`. The scheduler resumes **`P3(7)`** next (NOT `P1(5)`!), followed in priority order by `P1(5)` -> `P5(4)` -> `P2(3)`.

```
Time:   0    1         (P4 completes)  (P3 completes)  ...
CPU:   [ P3 ][   P4 (Prio 8)   ][   P3 (Prio 7)   ][ P1(5) ][ P5(4) ][ P2(3) ]
             ^ P4(8) preempts P3(7)   ^ P5(4) waits
```

*(Starvation risk: low-priority processes like `P2(3)` can starve indefinitely; solved via **Aging** -- gradually boosting priority of waiting processes.)*

## 3. Page Replacement: LRU vs. NRU

### LRU (Least Recently Used)
- **Rule:** Evicts the page whose last memory reference is furthest in the past (approximates Belady's optimal algorithm using temporal locality).
- **Implementation:** Hardware timestamp counters or a doubly-linked stack moved to the head on every access. Accurate, but expensive to update on every memory reference in hardware.

### NRU (Not Recently Used)
- **Rule:** Low-overhead approximation of LRU using two hardware status bits per page: **Reference (`R`)** and **Modified / Dirty (`M`)**.
- **Periodic Clock Reset:** On every clock interrupt (~20 ms), the OS clears **ONLY the `R` bit** (sets `R = 0`) to distinguish recently referenced pages from older ones. **The `M` bit is NOT cleared** on clock ticks (it resets only after writing the dirty page back to disk).
- **4 Eviction Classes (evict randomly from the lowest non-empty class):**

| Class | `R` (Referenced) | `M` (Modified) | Eviction Priority |
|---|---|---|---|
| **Class 0** | `0` | `0` | **1st (Best to evict -- clean & unused)** |
| **Class 1** | `0` | `1` | 2nd (old, modified in a previous tick) |
| **Class 2** | `1` | `0` | 3rd (recently used, clean) |
| **Class 3** | `1` | `1` | 4th (Last to evict -- hot & dirty) |
