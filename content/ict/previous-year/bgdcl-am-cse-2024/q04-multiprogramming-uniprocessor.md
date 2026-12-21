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
quickSummary: "A single-CPU (uniprocessor) system achieves multiprogramming by keeping multiple jobs loaded in RAM simultaneously and rapidly switching the CPU to another Ready process whenever the running process blocks for slow I/O (disk/network/DMA).\nThis CPU-I/O overlap is powered by four coordinated OS mechanisms: Ready & Waiting Queues, Interrupt-Driven I/O, Context Switching (saving/restoring PCBs), and CPU Scheduling (extended with timer-interrupt time slices in time-sharing/multitasking systems)."
memoryHook: "One solo chef cooking 3 dishes at once: while Dish A is baking in the slow oven (I/O Wait), the chef never stares at the oven -- they immediately chop Dish B (Context Switch) until the oven timer dings (I/O Interrupt)!"
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Imagine **one single chef** (one CPU) preparing biryani, grilled fish, and soup at the same time:
1. The chef starts chopping biryani (**Process A** on CPU), then puts the pot on the stove for 20 minutes (**slow Disk/Network I/O**).
2. Instead of standing around idly watching the stove boil, the chef wipes the knife, bookmarks Biryani's recipe card (**saves PCB — Context Switch**), and immediately picks up the next ready order from the counter (**Ready Queue -> Process B: Fish**).
3. When the biryani stove timer rings (**Hardware I/O Interrupt**), the chef notes that Biryani is ready for its next step (**moves Process A back to Ready Queue**) and continues seamlessly!

Even though the chef has **only two hands (1 CPU core)** and executes **at most one instruction at any exact nanosecond**, overlapping CPU bursts with slow I/O waits keeps the kitchen busy ~100% of the time!

## Timeline Diagram: Single CPU Overlapping Computation & I/O

```text
Time  --->  t0       t1          t2       t3          t4
CPU   : [  Proc A  ][CS][  Proc B  ][CS][  Proc C  ][CS][  Proc A  ]
Disk  :             [=== A's I/O Wait ===]   (Interrupt wakes A!)
Net   :                          [=== B's I/O Wait ===]

Legend: [CS] = Context Switch (save old PCB, load next PCB)
Notice: CPU stays continuously utilized instead of sitting idle during I/O!
```

## Six Core Mechanisms That Make Uniprocessor Multiprogramming Work

1. **Multiple Resident Programs in Main Memory (Memory Management):**
   - The OS keeps **several processes loaded in RAM simultaneously** (protected from overwriting each other via base/limit registers or paging/virtual memory), so switching jobs never requires waiting for a full disk load.
2. **CPU–I/O Overlap (Interrupt-Driven I/O & DMA):**
   - Disk drives, NICs, and printers are **thousands of times slower** than the CPU. Using **DMA (Direct Memory Access)** and **I/O controllers**, a device transfers data independently while the CPU runs another process. When I/O completes, the device fires a **hardware interrupt** to notify the OS.
3. **Process Queues (Job, Ready & Device/Waiting Queues):**
   - The OS organizes processes into structured queues:
     - **Ready Queue:** Processes in RAM waiting for the CPU.
     - **Waiting / I/O Queues:** Processes blocked waiting for disk, keyboard, or network completion.
4. **Context Switching via PCB (Process Control Block):**
   - When switching from Process A to Process B, the OS saves A's full execution snapshot — **Program Counter (PC), CPU registers, stack pointer, and memory-map pointers** — into A's **PCB**, and loads B's saved snapshot from B's **PCB** into the CPU hardware registers.
5. **CPU Scheduling Algorithms (FCFS, SJF, Priority, Round-Robin):**
   - The **short-term scheduler (dispatcher)** selects which process from the Ready Queue gets the CPU next, balancing CPU utilization, throughput, and fairness (with priority scheduling ensuring urgent tasks run promptly).
6. **Time-Sharing / Preemptive Timer Interrupts (Modern Extension):**
   - In interactive multiprogramming (**multitasking / time-sharing**), a hardware **timer interrupt** fires every few milliseconds (**time quantum / time slice**), preempting even a pure CPU-bound process so every user program gets fair, responsive CPU turns — creating the smooth illusion of simultaneous execution!

## Process State Transition Loop

```text
  [New] --> [Ready Queue] <=====(Timer Preempt / Quantum Expired)=====+
                 |   ^                                                |
    (Dispatch)   |   | (I/O Complete Interrupt)                       |
                 v   |                                                |
             [Running (1 CPU)] ---------------------------------------+
                 |       \
   (I/O Request) |        \ (Exit)
                 v         v
        [Waiting / I/O]  [Terminated]
```

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** State the core goal (**maximize CPU utilization by overlapping CPU bursts with I/O waits**), draw the CPU–I/O timeline or state-transition diagram, and explain the 5–6 mechanisms (**Multiple jobs in RAM, Ready/Waiting Queues, I/O Overlap & Interrupts, Context Switching via PCB, Scheduling, and Timer-based Time-Sharing**).
- **Classic MCQ Trap #1 (Concurrency vs. True Parallelism):** On a **uniprocessor**, multiprogramming achieves **concurrency** (interleaved execution), **NOT true parallelism** — strictly **one process** executes on the CPU at any single instant!
- **Classic MCQ Trap #2 (Multiprogramming vs. Time-Sharing):** Pure batch multiprogramming switches only when a job **blocks for I/O or finishes** (non-preemptive); **Time-Sharing / Multitasking** adds **preemptive timer interrupts (time quanta)** for interactive responsiveness.
