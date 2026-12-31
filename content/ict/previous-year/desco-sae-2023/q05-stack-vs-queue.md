---
id: desco-sae-2023-q5
title: Difference Between Stack and Queue
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Linear Data Structures (Stack vs. Queue)
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-sae-2023
examInstitute: DESCO
examPost: Sub-Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A Stack follows LIFO (Last-In, First-Out), adding and removing elements at ONE single end called TOP (Push / Pop) — used in function call stacks, Undo/Redo, and DFS.
  A Queue follows FIFO (First-In, First-Out), inserting at the REAR (Enqueue) and removing from the FRONT (Dequeue) — used in CPU/printer scheduling, buffers, and BFS.
memoryHook: "Stack = pile of dinner plates (LIFO — top plate off first); Queue = bank teller line (FIFO — first person in line served first)!"
tags:
  - stack
  - queue
  - lifo
  - fifo
  - data-structures
---

## Problem Statement

Write down the differences between a Stack and a Queue.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine watching two everyday scenes in a cafeteria:

- **The Stack of Clean Dinner Plates (`Stack`):** The dishwasher places freshly washed plates one on top of another. When Rahim walks up hungry, which plate does he lift? Always the **very last plate put on top**! Both adding new plates and taking plates happen at the **exact same top end**.
- **The Lunch Payment Line (`Queue`):** Rahim walks up to pay at the cashier. New students always join at the **back** of the line, while the cashier always serves the student standing at the very **front** — **first person in, first person out**! Adding and removing happen at **two opposite ends**.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Pile of plates (Last placed -> First taken) | **Stack — LIFO** (Last-In, First-Out) |
| Putting a plate on top / lifting the top plate | **`Push()`** / **`Pop()`** at **`TOP`** |
| Cafeteria line (First joined -> First served) | **Queue — FIFO** (First-In, First-Out) |
| Joining the back / leaving from the front | **`Enqueue()`** at **`REAR`** / **`Dequeue()`** at **`FRONT`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | Stack | Queue |
| --- | --- | --- |
| **Ordering Principle** | **LIFO** (Last-In, First-Out) | **FIFO** (First-In, First-Out) |
| **Active Ends** | **1 end only** (`TOP` for both insert & delete) | **2 opposite ends** (`REAR` insert, `FRONT` delete) |
| **Core Operations** | `Push()`, `Pop()`, `Peek()/Top()` | `Enqueue()`, `Dequeue()`, `Front()` |
| **Pointers / Trackers** | **1 pointer** (`top`) | **2 pointers** (`front`, `rear`) |
| **Operation Complexity** | $O(1)$ Push & Pop | $O(1)$ Enqueue & Dequeue |
| **Variants** | Standard stack, Min-stack | Simple, **Circular Queue**, **Priority Queue**, **Deque** |
| **Classic CS Uses** | Function call stack, Recursion, Undo/Redo, Bracket matching, **DFS** | CPU/Printer scheduling, IO Buffers, Task queues, **BFS** |

### Why This Works & Why Not
- **Why Array Queues often become Circular Queues:** In a plain linear array queue, moving `front` forward leaves empty wasted slots behind it — wrapping around modulo `N` (`(rear + 1) % N`) reuses freed space cleanly without shifting!

## 4. Written Exam Blueprint & Common Traps

1. **Draw a 6-row table:** Principle (LIFO vs. FIFO), Ends (1 vs. 2), Operations, Pointers, Variants, and CS Applications (**DFS = Stack**, **BFS = Queue**).
2. **Common Trap:** Mixing up `Enqueue`/`Dequeue` ends — **Enqueue** is ALWAYS at **`REAR`**, **Dequeue** is ALWAYS at **`FRONT`**!
