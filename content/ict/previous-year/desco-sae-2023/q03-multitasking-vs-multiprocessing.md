---
id: desco-sae-2023-q3
title: Difference Between Multitasking and Multiprocessing
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: OS Execution Models (Multitasking vs. Multiprocessing)
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-sae-2023
examInstitute: DESCO
examPost: Sub-Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Multitasking lets ONE CPU core appear to run many programs at once by rapidly switching back and forth between tasks in tiny millisecond time slices (Concurrency / Context Switching).
  Multiprocessing uses TWO OR MORE physical CPUs / CPU cores to genuinely execute multiple instructions at the exact same instant (True Parallelism).
memoryHook: "Multitasking = 1 chef rapidly juggling 3 pots one spoonful at a time; Multiprocessing = 4 chefs cooking 4 dishes at the exact same second!"
tags:
  - multitasking
  - multiprocessing
  - concurrency
  - parallelism
  - operating-systems
---

## Problem Statement

Write down the differences between Multitasking and Multiprocessing.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine cooking dinner for a wedding party in two very different kitchens:

- **Kitchen A (One Super-Fast Chef):** Only **1 chef** works in the kitchen, but he is lightning-fast! He stirs the curry for 5 seconds, flips a paratha for 5 seconds, checks the soup for 5 seconds, and cycles back. Watching through the window, it *looks* like all three dishes are cooking together — even though at any exact millisecond, the single chef's hands are touching only **one** pot!
- **Kitchen B (Four Chefs Working Together):** Now **4 separate chefs** stand at 4 stoves simultaneously! Chef 1 chops onions, Chef 2 fries fish, Chef 3 boils rice, and Chef 4 stirs soup at the **exact same instant**. True simultaneous work is happening!

Kitchen A is **Multitasking** (1 CPU switching rapidly), and Kitchen B is **Multiprocessing** (multiple CPUs/cores running in true parallel)!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| 1 chef rapidly rotating between 3 pots every 5 seconds | **Multitasking** (Time-Sharing / **Concurrency**) |
| Pausing one pot and remembering where you left off | **Context Switching** |
| 4 chefs cooking 4 dishes at the exact same instant | **Multiprocessing** (Multi-Core / **True Parallelism**) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | Multitasking | Multiprocessing |
| --- | --- | --- |
| **Number of CPUs / Cores** | Can run on a **single CPU core** | Requires **two or more CPUs / cores** |
| **Execution Style** | **Concurrent** (rapid time-slicing / context switching) | **Truly Parallel** (multiple tasks execute at the exact same nanosecond) |
| **Primary Goal** | Responsiveness & sharing one CPU across multiple apps (browser + music + editor) | Higher raw throughput, heavy computation speed, & fault tolerance |
| **Overhead** | Context-switching overhead (saving/restoring registers) | Inter-CPU synchronization, cache coherence, & bus contention |
| **Hardware Cost** | Lower (needs only 1 processor) | Higher (multi-core / multi-socket hardware) |
| **Types** | Preemptive (modern OS) & Cooperative (legacy) | Symmetric (SMP) & Asymmetric (AMP) |

### Why This Works & Why Not
- **Can a modern PC do BOTH at once?** YES! Your 8-core laptop runs **Multiprocessing** across its 8 hardware cores while each individual core ALSO performs **Multitasking** across hundreds of OS threads!

## 4. Written Exam Blueprint & Common Traps

1. **Draw a 5–6 row comparison table** focusing on CPU count (1 vs. 2+), Concurrency vs. True Parallelism, Mechanism (Context Switching vs. Hardware Parallel Execution), Cost, and Types.
2. **Common Trap:** Claiming Multitasking executes two instructions at the exact same instant on a 1-core CPU — a single core executes only **one instruction stream at a time**, creating the *illusion* of simultaneity via millisecond time-slicing!
