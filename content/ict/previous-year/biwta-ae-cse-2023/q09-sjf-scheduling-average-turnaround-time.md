---
id: biwta-2023-q9
title: Shortest Job First (SJF) CPU Scheduling — Gantt Chart and Average Turnaround Time
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: CPU Scheduling (SJF)
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. At t = 0, P1(8), P2(4), P3(5), and P6(1) are ready; SJF runs the shortest first (P6 from 0 to 1), then P4(9) and P5(7) arrive at t = 1.\n2. Execution order is P6 [0-1] -> P2 [1-5] -> P3 [5-10] -> P5 [10-17] -> P1 [17-25] -> P4 [25-34] (identical for both non-preemptive SJF and preemptive SRTF!).\n3. Turnaround times (CT - AT) are 1, 5, 10, 16, 25, 33, summing to 90; Average Turnaround Time = 90 / 6 = 15 time units."
memoryHook: "At the photocopy shop, whoever has the thinnest packet among people ALREADY in the shop goes next—P6's 1-page job clears the counter at t=1 just as P4 and P5 walk through the door!"
version: 1
tags:
  - operating-systems
  - cpu-scheduling
  - sjf
  - turnaround-time
  - gantt-chart
  - biwta
  - buet
  - written
---

## Problem Statement

Consider the following six processes, each having its own unique processing (burst) time and arrival time:

| Process | Arrival Time | Processing Time |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 0 | 4 |
| P3 | 0 | 5 |
| P4 | 1 | 9 |
| P5 | 1 | 7 |
| P6 | 0 | 1 |

Find the **average turnaround time** using the **Shortest Job First (SJF)** scheduling algorithm.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Opening a One-Machine Photocopy Shop at 9:00 AM (`t = 0`):** Imagine a single copy machine opens at minute `0`. Four customers are already standing at the counter:
- `P1` needs `8` minutes of copying,
- `P2` needs `4` minutes,
- `P3` needs `5` minutes, and
- `P6` needs just `1` minute!

The shopkeeper uses a simple "quickest job first" rule so nobody gets stuck waiting behind a giant book. Among the four customers currently in the shop, `P6` (`1` minute) is the shortest, so `P6` goes immediately from minute `0` to minute `1` and leaves happily at minute `1`.

**Scene 2 -- Two New Customers Walk In at Minute `1`:** Right at minute `1`, `P4` (`9` minutes) and `P5` (`7` minutes) walk through the door. Now five customers are waiting (`P2: 4`, `P3: 5`, `P5: 7`, `P1: 8`, `P4: 9`), and nobody else will arrive for the rest of the day. The shopkeeper simply serves them from shortest to longest:
- `P2` (`4` min): runs `1 -> 5`
- `P3` (`5` min): runs `5 -> 10`
- `P5` (`7` min): runs `10 -> 17`
- `P1` (`8` min): runs `17 -> 25`
- `P4` (`9` min): runs `25 -> 34`

**Scene 3 -- Measuring Each Customer's Total Shop Stay:** Each customer cares about how many minutes passed from the moment they **entered** the shop until they **walked out with their copies**:
- `P6`: `1 - 0 = 1` min
- `P2`: `5 - 0 = 5` min
- `P3`: `10 - 0 = 10` min
- `P5`: `17 - 1 = 16` min *(arrived at minute 1, not 0!)*
- `P1`: `25 - 0 = 25` min
- `P4`: `34 - 1 = 33` min *(arrived at minute 1, not 0!)*

Add those `6` stays together (`1 + 5 + 10 + 16 + 25 + 33 = 90`) and divide by `6` customers: the average total stay is an exact, clean **15 minutes**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Single copy machine serving one customer at a time | **Single-Core CPU** executing one process at a time. |
| Minute a customer walks into the shop | **Arrival Time ($AT$)** — when the process enters the Ready Queue. |
| Minutes of copying a customer needs | **Burst / Processing Time ($BT$)** — CPU time required by the process. |
| Serving the shortest job among customers already present | **Shortest Job First (SJF)** scheduling algorithm. |
| Clock reading when a customer finishes | **Completion Time ($CT$)**. |
| Total minutes from walking in to walking out | **Turnaround Time ($TAT = CT - AT$)**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Build the SJF Execution Schedule (Gantt Chart)

- **At $t = 0$:** Ready Queue = `{P1(8), P2(4), P3(5), P6(1)}`. Minimum burst is **`P6(1)`**. Execute `P6` from `0` to `1`.
- **At $t = 1$:** `P4(9)` and `P5(7)` arrive. Ready Queue = `{P2(4), P3(5), P5(7), P1(8), P4(9)}`.
- Because no more processes arrive after $t = 1$, run all remaining processes in strictly ascending order of burst time (`4 < 5 < 7 < 8 < 9`):

```text
| P6 |   P2   |   P3   |    P5    |    P1    |     P4     |
0    1        5        10         17         25           34
```

*(Sanity check: Sum of burst times $= 1 + 4 + 5 + 7 + 8 + 9 = 34$, matching final completion time `34`.)*

### Step 2: Calculate Completion, Turnaround, and Waiting Times

Using $\text{TAT} = CT - AT$ and $\text{WT} = TAT - BT$:

| Process | Arrival Time ($AT$) | Burst Time ($BT$) | Completion Time ($CT$) | Turnaround Time ($TAT = CT - AT$) | Waiting Time ($WT = TAT - BT$) |
|---|---|---|---|---|---|
| P1 | 0 | 8 | 25 | $25 - 0 = 25$ | $25 - 8 = 17$ |
| P2 | 0 | 4 | 5 | $5 - 0 = 5$ | $5 - 4 = 1$ |
| P3 | 0 | 5 | 10 | $10 - 0 = 10$ | $10 - 5 = 5$ |
| P4 | 1 | 9 | 34 | $34 - 1 = 33$ | $33 - 9 = 24$ |
| P5 | 1 | 7 | 17 | $17 - 1 = 16$ | $16 - 7 = 9$ |
| P6 | 0 | 1 | 1 | $1 - 0 = 1$ | $1 - 1 = 0$ |
| **Sum** | — | **34** | — | **90** | **56** |

### Step 3: Average Turnaround Time

$$\text{Average Turnaround Time} = \frac{25 + 5 + 10 + 33 + 16 + 1}{6} = \frac{90}{6} = \mathbf{15\text{ time units}}$$

*(Bonus: Average Waiting Time $= \dfrac{56}{6} \approx 9.33$ time units.)*

### Why This Works & Why Not

- **Why Non-Preemptive SJF and Preemptive SJF (SRTF) give the EXACT same answer here:** `P6` has burst `1` and finishes right at $t = 1$ when `P4` and `P5` arrive. Since no process arrives after $t = 1$, no later arrival can ever interrupt a running process!
- **Why SJF minimizes average waiting & turnaround time:** Moving a shorter job ahead of a longer job reduces the wait time of the shorter job by more than it increases the wait time of the longer job (no "convoy effect").
- **Why SJF has two real-world drawbacks:** (1) **Starvation**—long jobs like `P4(9)` can wait indefinitely if tiny jobs keep arriving; (2) **Burst Prediction**—an OS cannot know exact future CPU burst lengths in advance and must estimate them via exponential averaging.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw the **Gantt chart** (`0 | P6 | 1 | P2 | 5 | P3 | 10 | P5 | 17 | P1 | 25 | P4 | 34`) clearly marking every start/end timestamp.
2. Build the full table with columns `Process`, `AT`, `BT`, `CT`, `TAT = CT - AT`, and verify the burst sum equals the Gantt chart end (`34`).
3. Show the sum (`90`) and division by `6` to highlight the final answer: **Average Turnaround Time = 15**.

### High-Yield Exam Traps
1. **Forgetting to Subtract Arrival Time (`AT = 1`) for `P4` and `P5`:** Writing `TAT = CT` (`34` and `17`) instead of `CT - AT` (`33` and `16`) gives $92/6 = 15.33$ instead of the exact `15`!
2. **Putting `P1(8)` Before `P5(7)`:** Since `P5` arrives at $t = 1$ and `P1` does not start until after `P3` finishes at $t = 10$, `P5(7)` is already in the ready queue and beats `P1(8)`!
3. **Confusing Waiting Time with Turnaround Time:** Waiting Time is `CT - AT - BT` (avg `9.33`), whereas the question specifically asks for **Turnaround Time** (`CT - AT`, avg `15`).
