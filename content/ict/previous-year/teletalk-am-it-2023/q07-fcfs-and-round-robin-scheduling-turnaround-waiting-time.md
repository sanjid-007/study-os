---
id: teletalk-2023-q7
title: FCFS and Round Robin (Quantum = 3) Scheduling — Average Turnaround Time and Average Waiting Time
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: CPU Scheduling (FCFS & Round Robin)
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 7
hasErrata: false
inMistakeVault: true
quickSummary: "1. Given P0(AT=0, BT=5), P1(AT=1, BT=3), P2(AT=2, BT=8), P3(AT=3, BT=6) — total CPU time = 22.\n2. FCFS executes P0[0-5], P1[5-8], P2[8-16], P3[16-22]: Avg Turnaround Time = (5+7+14+19)/4 = 11.25; Avg Waiting Time = (0+4+6+13)/4 = 5.75.\n3. Round Robin (Q = 3) executes P0[0-3], P1[3-6], P2[6-9], P3[9-12], P0[12-14], P2[14-17], P3[17-20], P2[20-22]: Avg Turnaround Time = (14+5+20+17)/4 = 14.0; Avg Waiting Time = (9+2+12+11)/4 = 8.5."
memoryHook: "FCFS lets every customer finish their entire cart before the next person starts, while Round Robin hands out strict 3-minute turns—and remember TAT = Finish - Arrival, WT = TAT - Burst!"
version: 1
tags:
  - operating-systems
  - cpu-scheduling
  - fcfs
  - round-robin
  - turnaround-time
  - waiting-time
  - teletalk
  - written
---

## Problem Statement

Given the following four processes with their arrival times and execution (burst) times:

| Process | Arrival Time | Execution (Burst) Time |
|---|---|---|
| P0 | 0 | 5 |
| P1 | 1 | 3 |
| P2 | 2 | 8 |
| P3 | 3 | 6 |

Find the **Average Turnaround Time** and **Average Waiting Time** using:
1. **FCFS (First-Come, First-Served)** scheduling algorithm
2. **Round Robin (RR)** scheduling algorithm with **Time Quantum = 3**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Four Gamers Sharing One Arcade Machine:** Imagine four kids (`P0, P1, P2, P3`) walking into a small game parlor with **one** arcade machine:
- `P0` arrives at minute `0` and needs `5` minutes to beat their level.
- `P1` arrives at minute `1` and needs `3` minutes.
- `P2` arrives at minute `2` and needs `8` minutes.
- `P3` arrives at minute `3` and needs `6` minutes.

The parlor owner tests two completely different turn-taking rules:

**Scene 2 -- Rule A (First-Come, First-Served):** Whoever walked in first keeps the joystick until their ENTIRE game is finished—nobody can interrupt!
- `P0` plays `0 -> 5`, then `P1` plays `5 -> 8`, then `P2` plays `8 -> 16`, then `P3` plays `16 -> 22`.
- Super simple, zero switching overhead—but poor `P3` does not even touch the joystick until minute `16`!

**Scene 3 -- Rule B (3-Minute Timer Turns):** Now the owner puts a strict **3-minute kitchen timer** on the machine! When your `3` minutes ring (or you finish early), you step off and walk to the back of the line:
- `0 -> 3`: `P0` plays `3` min (`2` min left). While `P0` played, `P1`, `P2`, and `P3` arrived and lined up, so `P0` goes behind them: line is `P1, P2, P3, P0`.
- `3 -> 6`: `P1` plays `3` min and **finishes at minute 6!** Line: `P2, P3, P0`.
- `6 -> 9`: `P2` plays `3` min (`5` min left), goes to back. Line: `P3, P0, P2`.
- `9 -> 12`: `P3` plays `3` min (`3` min left), goes to back. Line: `P0, P2, P3`.
- `12 -> 14`: `P0` plays its last `2` min and **finishes at minute 14!** Line: `P2, P3`.
- `14 -> 17`: `P2` plays `3` min (`2` min left), goes to back. Line: `P3, P2`.
- `17 -> 20`: `P3` plays its last `3` min and **finishes at minute 20!** Line: `P2`.
- `20 -> 22`: `P2` plays its last `2` min and **finishes at minute 22!**

Notice that EVERY kid gets a turn within the first `9` minutes (amazing fairness and responsiveness!), even though the total average stay is slightly higher because nobody finishes early except short `P1`!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Letting each player finish completely in arrival order | **FCFS (First-Come, First-Served)** — non-preemptive FIFO scheduling. |
| Strict `3`-minute kitchen timer sending players to back of line | **Round Robin (RR)** — preemptive time-sharing with **Time Quantum ($Q = 3$)**. |
| Stepping off the joystick and saving your game state | **Preemption & Context Switch** (saving registers/PC in the PCB). |
| Total minutes from walking in (`AT`) to finally leaving (`CT`) | **Turnaround Time**: $TAT = CT - AT$. |
| Minutes spent standing in line NOT playing | **Waiting Time**: $WT = TAT - BT$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: First-Come, First-Served (FCFS)

#### FCFS Gantt Chart

```text
|   P0   |  P1  |     P2     |    P3    |
0        5      8            16         22
```

#### FCFS Calculation Table

| Process | $AT$ | $BT$ | Completion ($CT$) | Turnaround ($TAT = CT - AT$) | Waiting ($WT = TAT - BT$) |
|---|---|---|---|---|---|
| P0 | 0 | 5 | 5 | $5 - 0 = 5$ | $5 - 5 = 0$ |
| P1 | 1 | 3 | 8 | $8 - 1 = 7$ | $7 - 3 = 4$ |
| P2 | 2 | 8 | 16 | $16 - 2 = 14$ | $14 - 8 = 6$ |
| P3 | 3 | 6 | 22 | $22 - 3 = 19$ | $19 - 6 = 13$ |
| **Sum** | — | **22** | — | **45** | **23** |

- **FCFS Average Turnaround Time** $= \dfrac{5 + 7 + 14 + 19}{4} = \dfrac{45}{4} = \mathbf{11.25}$
- **FCFS Average Waiting Time** $= \dfrac{0 + 4 + 6 + 13}{4} = \dfrac{23}{4} = \mathbf{5.75}$

---

### Part 2: Round Robin (Time Quantum $Q = 3$)

#### Ready Queue Trace

| Time Slice | Running Process | Remaining Burst After | Arrivals During Slice | Ready Queue After Slice |
|---|---|---|---|---|
| `0 -> 3` | `P0` (runs 3) | `5 - 3 = 2` | `P1(1), P2(2), P3(3)` | `[P1, P2, P3, P0]` |
| `3 -> 6` | `P1` (runs 3) | `3 - 3 = 0` (**Done**) | — | `[P2, P3, P0]` |
| `6 -> 9` | `P2` (runs 3) | `8 - 3 = 5` | — | `[P3, P0, P2]` |
| `9 -> 12` | `P3` (runs 3) | `6 - 3 = 3` | — | `[P0, P2, P3]` |
| `12 -> 14` | `P0` (runs 2) | `2 - 2 = 0` (**Done**) | — | `[P2, P3]` |
| `14 -> 17` | `P2` (runs 3) | `5 - 3 = 2` | — | `[P3, P2]` |
| `17 -> 20` | `P3` (runs 3) | `3 - 3 = 0` (**Done**) | — | `[P2]` |
| `20 -> 22` | `P2` (runs 2) | `2 - 2 = 0` (**Done**) | — | `[]` |

#### Round Robin Gantt Chart ($Q = 3$)

```text
| P0 | P1 | P2 | P3 | P0 | P2 | P3 | P2 |
0    3    6    9    12   14   17   20   22
```

#### Round Robin Calculation Table

| Process | $AT$ | $BT$ | Completion ($CT$) | Turnaround ($TAT = CT - AT$) | Waiting ($WT = TAT - BT$) |
|---|---|---|---|---|---|
| P0 | 0 | 5 | 14 | $14 - 0 = 14$ | $14 - 5 = 9$ |
| P1 | 1 | 3 | 6 | $6 - 1 = 5$ | $5 - 3 = 2$ |
| P2 | 2 | 8 | 22 | $22 - 2 = 20$ | $20 - 8 = 12$ |
| P3 | 3 | 6 | 20 | $20 - 3 = 17$ | $17 - 6 = 11$ |
| **Sum** | — | **22** | — | **56** | **34** |

- **Round Robin Average Turnaround Time** $= \dfrac{14 + 5 + 20 + 17}{4} = \dfrac{56}{4} = \mathbf{14.0}$
- **Round Robin Average Waiting Time** $= \dfrac{9 + 2 + 12 + 11}{4} = \dfrac{34}{4} = \mathbf{8.5}$

*(Double-check Waiting Time by summing gaps in the Gantt chart: `P0 = (0-0)+(12-3) = 9`, `P1 = (3-1) = 2`, `P2 = (6-2)+(14-9)+(20-17) = 12`, `P3 = (9-3)+(17-12) = 11` — 100% identical!)*

### Why This Works & Why Not

- **Why Round Robin has higher Avg WT (`8.5`) than FCFS (`5.75`) here—yet is STILL preferred for interactive OSes:** Round Robin minimizes **Response Time** (time until a process first touches the CPU) and guarantees **zero starvation**. In FCFS, `P3` waits `13` full time units before even starting; in RR, `P3` starts in just `6` units (`9 - 3`)!
- **Why choosing the right Time Quantum $Q$ matters:**
  - If $Q$ is **too huge** ($Q \ge \max BT$), Round Robin degenerates into plain **FCFS**.
  - If $Q$ is **too tiny** (e.g., $Q = 0.01$), the CPU wastes most of its time on **context-switching overhead** instead of real work.
- **Why `WT = TAT - BT` is the safest formula for Round Robin:** Summing individual waiting gaps across 3–4 preemption slices is error-prone. Computing $CT$ from the Gantt chart, then $TAT = CT - AT$, then $WT = TAT - BT$ is clean, fast, and nearly impossible to mess up!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Solve **BOTH** algorithms clearly in separate labeled sections (**FCFS** and **Round Robin, $Q = 3$**).
2. For each algorithm, draw the **Gantt chart** (verifying end time = sum of bursts = `22`) and fill in a full table (`AT, BT, CT, TAT, WT`).
3. Explicitly box **ALL FOUR** requested averages:
   - **FCFS:** Avg TAT = **`11.25`**, Avg WT = **`5.75`**
   - **Round Robin ($Q = 3$):** Avg TAT = **`14.0`**, Avg WT = **`8.5`**

### High-Yield Exam Traps
1. **Computing Only Average Waiting Time and Forgetting Average Turnaround Time:** The prompt asks for **BOTH** Average Turnaround Time AND Average Waiting Time—always report both!
2. **Putting `P0` Ahead of `P3` at $t = 3$:** At $t = 3$, `P3` arrives right as `P0`'s slice expires. Under the standard OS convention (new arrivals enqueue before the preempted process requeues), `P3` enters ahead of `P0`, giving `[P1, P2, P3, P0]`.
3. **Subtracting `0` Instead of `AT`:** Remember `P1, P2, P3` arrive at `1, 2, 3`, NOT `0`—always subtract each process's own `AT`!
