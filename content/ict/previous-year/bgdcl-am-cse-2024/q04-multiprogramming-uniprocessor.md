---
id: bgdcl-2024-q4
title: How Multiprogramming Is Achieved on a Uniprocessor System
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Process Scheduling, Interrupts & Multiprogramming
itemType: written
category: previous-year
examSlug: bgdcl-am-cse-2024
examInstitute: BGDCL
examPost: Assistant Manager (CSE)
examYear: 2024
examDate: "2024-03-15"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. A single-CPU system achieves multiprogramming by keeping multiple processes resident in RAM and immediately switching the CPU to another Ready process whenever the running process waits on slow I/O.\n2. Six coordinated mechanisms power this overlap: Memory Protection, Interrupt-Driven I/O & DMA, Ready/Waiting Queues, Context Switching via PCBs, CPU Scheduling, and Timer-Interrupt Preemption (time-sharing).\n3. Achieves concurrency (interleaved execution), NOT true parallelism; CPU utilization scales as 1 - p^n where p is I/O wait fraction and n is degree of multiprogramming."
memoryHook: "One solo chef cooking biryani, fish, and soup: never stare at the simmering pot -- bookmark the recipe card, grab the next ready dish, and let the stove timer bell tell you when the first pot is ready again!"
version: 2
tags:
  - operating-systems
  - multiprogramming
  - context-switching
  - interrupts
  - cpu-scheduling
  - bgdcl
  - buet
  - written
---

## Problem Statement

Explain **how multiprogramming is achieved on a uniprocessor (single-CPU) system**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Idle-Hands Kitchen.** Imagine a solo chef named Karim running a lively restaurant kitchen with only **one pair of hands**, while three guests simultaneously order biryani, grilled fish, and lentil soup. If Karim cooked strictly one dish from start to finish -- chopping onions for biryani, putting the pot on the burner to simmer for twenty minutes, and standing with folded arms staring at the boiling lid before even touching the fish -- his hands would sit completely idle most of the evening while guests waited forever.

**Scene 2: Prepping All Three Orders and Bookmarking.** Instead, Karim lays out ingredients for all three dishes right on his main prep counter beforehand, neatly separated in labeled trays so spices never spill into the wrong dish. He chops the biryani and sets the pot on the stove to cook on its own. Rather than waiting, he clips a bookmark onto the biryani recipe card showing the exact line he stopped at, sets the biryani pot aside on the "Simmering" rail, and immediately grabs the next waiting order slip from the "Ready for Hands" rail -- the grilled fish!

**Scene 3: Kitchen Bells and Fair Turns.** While Karim seasons the fish, the stove heats the biryani automatically without needing Karim's hands. The instant the biryani timer rings, a sharp bell alerts Karim; he moves the biryani slip back to the "Ready for Hands" rail so he can resume right where his bookmark left off as soon as his hands free up. And what if a fourth guest orders a giant salad that needs endless slicing and never uses the stove? A head-waiter bell chimes every few minutes so Karim briefly pauses the salad, saves its bookmark, and gives the other dishes a fair turn too.

**Scene 4: One Pair of Hands, Three Happy Tables.** Look closely at any exact split-second: Karim still has only two hands and is never slicing fish and stirring soup at the exact same instant. Yet by overlapping active hand-work with slow stove-waiting and switching smoothly via recipe bookmarks, his hands stay busy nearly 100% of the night and every table feels like its meal is cooking nonstop!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Solo chef with one pair of hands | **Uniprocessor (Single-Core CPU)** executing at most one instruction stream at any instant |
| All three dishes laid out in separate trays on the counter | **Multiple Resident Processes in Main Memory (RAM)** isolated by memory protection (base/limit or paging) |
| Pot simmering on the stove while hands do other work | **CPU–I/O Overlap via DMA (Direct Memory Access) & I/O Controllers** |
| "Ready for Hands" rail vs. "Simmering" rail | **Ready Queue** (waiting for CPU) and **Waiting / Device Queues** (blocked on disk/network I/O) |
| Recipe card with a bookmark showing exact paused step | **Process Control Block (PCB)** storing Program Counter (PC), registers, stack pointer, and memory map |
| Swapping bookmarks to move hands from Dish A to Dish B | **Context Switch** (saving outgoing PCB state and loading incoming PCB state) |
| Stove timer ringing to announce simmering finished | **Hardware I/O Interrupt** alerting the OS to move the blocked process back to Ready |
| Picking which slip on the Ready rail to cook next | **CPU Scheduler / Dispatcher** (FCFS, SJF, Priority, Round-Robin) |
| Head-waiter bell chiming every few minutes | **Hardware Timer Interrupt (Time Quantum / Preemption)** enabling interactive **Time-Sharing** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Core Idea: Overlapping Fast CPU Bursts With Slow I/O Waits

Disk drives, SSDs, keyboards, and network cards operate **orders of magnitude slower** than a CPU (milliseconds vs. nanoseconds). On a single-CPU machine, **multiprogramming** keeps $n$ processes loaded in RAM simultaneously so that whenever the currently executing process blocks for I/O, the Operating System switches the CPU to another ready process in microseconds -- keeping the CPU continuously productive.

### CPU–I/O Overlap Timeline Diagram

```text
Time  --->  t0         t1         t2         t3         t4
CPU   : [  Proc A  ][CS][  Proc B  ][CS][  Proc C  ][CS][  Proc A  ]
Disk  :             [=== A's Disk I/O ===]  (I/O Interrupt moves A -> Ready!)
Net   :                          [=== B's Network I/O ===]

Legend: [CS] = Context Switch (kernel saves outgoing PCB, restores incoming PCB)
Result: Zero CPU idle gaps while slow devices transfer data via DMA!
```

### Six Coordinated OS & Hardware Mechanisms

1. **Multiple Resident Jobs in RAM (Memory Management & Protection):**
   - Several programs reside in main memory simultaneously so switching jobs does not require loading from disk. Hardware protection (base/limit registers or virtual memory page tables) prevents one process from corrupting another's memory.
2. **Interrupt-Driven I/O & DMA (Direct Memory Access):**
   - The CPU delegates data transfers to I/O controllers and DMA engines, which move blocks directly between devices and RAM independently. Upon completion, the controller asserts a **hardware interrupt** line.
3. **Process Queues (Job, Ready & Waiting Queues):**
   - The OS tracks every process across structured kernel queues: **Ready Queue** (in RAM, ready for CPU) and **Device/Waiting Queues** (blocked on specific I/O devices).
4. **Context Switching via PCB (Process Control Block):**
   - Each process has a kernel **PCB** recording its Process ID, state, **Program Counter (PC)**, CPU registers, stack pointer, scheduling priority, and page-table pointer. During a **context switch**, the kernel saves the outgoing process's CPU state into its PCB and restores the incoming process's PCB into the CPU registers.
5. **CPU Scheduling (Short-Term Scheduler & Dispatcher):**
   - Whenever the CPU becomes free (I/O block, termination, or preemption), the scheduler picks the next process from the Ready Queue using policies such as **FCFS**, **SJF**, **Priority**, or **Round-Robin**.
6. **Preemptive Timer Interrupts (Interactive Time-Sharing Extension):**
   - A hardware programmable timer fires an interrupt after a fixed **time quantum** (e.g., $10\text{--}100\text{ ms}$), forcibly preempting long CPU-bound jobs so interactive users experience smooth responsiveness.

### Process State Transition Diagram

```text
  [New] --> [Ready Queue] <======(Timer Quantum Expired)=======+
                 |   ^                                         |
    (Dispatch)   |   | (I/O Completion Interrupt)              |
                 v   |                                         |
            [Running (1 CPU)] ---------------------------------+
                 |       \
   (I/O Request) |        \ (Exit)
                 v         v
        [Waiting / I/O]  [Terminated]
```

### Quantitative Proof: Why Multiprogramming Boosts CPU Utilization

Suppose $n$ processes are loaded in memory (the **degree of multiprogramming**), and each process spends a fraction $p$ of its time waiting for I/O independently. The probability that **all $n$ processes are waiting for I/O simultaneously** (leaving the CPU idle) is $p^n$. Therefore:

$$\text{CPU Utilization} = 1 - p^n$$

**Concrete Numerical Walkthrough ($p = 0.80$, meaning each program waits on I/O 80% of the time):**

| Degree of Multiprogramming ($n$) | Probability CPU Is Idle ($0.8^n$) | CPU Utilization ($1 - 0.8^n$) |
|---|---|---|
| $n = 1$ (Uniprogramming) | $0.800$ (80.0%) | **$20.0\%$** |
| $n = 3$ processes | $0.512$ (51.2%) | **$48.8\%$** |
| $n = 5$ processes | $0.328$ (32.8%) | **$67.2\%$** |
| $n = 10$ processes | $0.107$ (10.7%) | **$89.3\%$** |

Increasing $n$ from `1` to `10` lifts a single CPU from $20\%$ busy to nearly $90\%$ busy -- with zero extra CPU cores!

### Multiprogramming vs. Time-Sharing vs. Multiprocessing

| Concept | Hardware Cores | Switching Trigger | Execution Model |
|---|---|---|---|
| **Batch Multiprogramming** | Single CPU (1 core) | Voluntary block on I/O or exit | **Concurrency** (interleaved) |
| **Time-Sharing / Multitasking** | Single CPU (1 core) | I/O block **OR** hardware timer quantum | **Preemptive Concurrency** (interactive) |
| **Multiprocessing** | Multiple CPUs / Cores | Parallel dispatch across cores | **True Parallelism** (simultaneous instructions) |

### Why This Works & Why Not

- **Why a uniprocessor can still feel "simultaneous":** Humans perceive delays slower than ~50 ms, whereas a CPU executes millions of instructions per millisecond and performs context switches in microseconds. Rapidly interleaving small slices creates seamless **concurrency**.
- **Why you cannot raise $n$ infinitely:** Context switching itself is pure **overhead** (the CPU does no useful user work during `[CS]`), and cramming too many processes into limited RAM causes **thrashing** (excessive page faults where the CPU spends more time swapping pages from disk than executing instructions).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Open with the 1-sentence core goal: **maximize CPU utilization on a single CPU by keeping multiple jobs in RAM and overlapping CPU bursts with slow I/O waits**.
2. Draw the **CPU–I/O timeline diagram** (with `[CS]` markers) AND/OR the **5-state process transition diagram**.
3. List and briefly explain the **6 core mechanisms** (Multiple jobs in RAM + protection, Interrupt-driven I/O & DMA, Ready/Waiting queues, Context Switching via PCB, CPU Scheduling, and Timer-based Time-Sharing).
4. Include the quantitative CPU utilization formula $\text{Utilization} = 1 - p^n$ with a 1-line numerical example ($p = 0.8$).

### High-Yield Traps to Avoid
1. **Concurrency vs. True Parallelism Trap:** Never write that a uniprocessor runs two processes "at the exact same instant." On 1 CPU core, multiprogramming gives **concurrency (interleaving)**, NOT true physical parallelism!
2. **Forgetting Context-Switch Overhead:** Always mention that context switching saves/restores the **PCB** and consumes non-zero overhead time (which is why time quanta cannot be arbitrarily tiny).
3. **Confusing Pure Multiprogramming With Time-Sharing:** Classic batch multiprogramming switches only when a job **blocks for I/O or finishes**; **Time-Sharing** extends multiprogramming with **preemptive timer interrupts** for interactive fairness.
