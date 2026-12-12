---
id: cb-ap-2024-q7
title: Stack vs. Queue -- Comparison & Real-World Problems Solved
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: data-structures
subjectLabel: Data Structures
topic: Linear ADTs -- LIFO vs. FIFO
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 7
hasErrata: false
inMistakeVault: false
memoryHook: "Stack = LIFO with 1 pointer (Top) for Call Stack & Expression Parsing/DFS; Queue = FIFO with 2 pointers (Front, Rear) for BFS & OS Task Scheduling."
version: 1
tags:
  - data-structures
  - stack
  - queue
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Differentiate between a **Stack** and a **Queue** in tabular form. Describe **two practical problems** solved by Stacks and **two practical problems** solved by Queues.

## Stack vs. Queue Comparison Table

| Basis of Comparison | Stack | Queue |
|---|---|---|
| **Working principle** | **LIFO** (Last-In, First-Out) | **FIFO** (First-In, First-Out) |
| **Access ends** | Single end (`Top`) for both insertion and deletion | Two ends: insertion at `Rear`, deletion at `Front` |
| **Pointers tracked** | One (`top`) | Two (`front`, `rear`) |
| **Core operations** | `push()` and `pop()` ($O(1)$) | `enqueue()` and `dequeue()` ($O(1)$) |
| **Empty condition (array)** | `top == -1` | `front == -1 || front > rear` |
| **Full condition (linear array)** | `top == MAX - 1` | `rear == MAX - 1` |
| **Common variants** | Standard stack (or Min-Stack) | Linear queue, Circular queue, Priority queue, Deque |
| **Implementation complexity** | Simpler (no wasted front slots) | Slightly more complex (needs circular wrap-around to reuse freed array space) |

## Two Core Problems Solved by Stacks

1. **Function Call Stack & Recursion Management:**
   - Every function call pushes an activation record (return address, parameters, local variables) onto the runtime call stack and pops it upon return. LIFO order guarantees nested and recursive calls unwind in exact reverse order.
2. **Expression Evaluation, Conversion & Syntax Parsing:**
   - Converts infix expressions to postfix (Reverse Polish Notation) using operator precedence, evaluates postfix expressions in $O(n)$, and validates balanced parentheses/HTML tags in compilers.

## Two Core Problems Solved by Queues

1. **Breadth-First Search (BFS) in Graphs:**
   - Enqueues newly discovered neighbor vertices so nodes are explored strictly level by level, guaranteeing the **shortest path** (minimum edge count) in unweighted graphs.
2. **OS Task Scheduling & Resource Buffering:**
   - Manages ready queues for CPU scheduling (FCFS / Round-Robin), print spoolers, and asynchronous network/message buffers so requests are served fairly in arrival order without starvation.
