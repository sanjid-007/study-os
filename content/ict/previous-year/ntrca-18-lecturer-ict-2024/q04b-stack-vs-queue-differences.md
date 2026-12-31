---
id: ntrca18-lec-2024-q4b
title: Differences Between Stack and Queue (LIFO vs. FIFO)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Stack vs. Queue
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Stack follows LIFO (Last-In, First-Out) using ONE open end called TOP (Push inserts at Top, Pop removes from Top), whereas a Queue follows FIFO (First-In, First-Out) using TWO ends: REAR for Enqueue (insertion) and FRONT for Dequeue (deletion).\n2. Both are linear abstract data types supporting O(1) insertion and O(1) deletion, implementable via Arrays or Linked Lists.\n3. Stacks power function call stacks, recursion, Undo/Redo, and DFS; Queues power OS CPU/printer scheduling, network packet buffers, and BFS."
memoryHook: "A Stack is a vertical pile of cafeteria plates (last clean plate placed on TOP is the first one picked up -- LIFO), while a Queue is a fair cinema ticket line (first person in at the FRONT gets served first while newcomers join the REAR -- FIFO)!"
version: 1
tags:
  - stack
  - queue
  - lifo
  - fifo
  - data-structures
  - ntrca
  - written
---

## Problem Statement

Write the key **differences between a Stack and a Queue** in Data Structures (with diagrams, operations, complexity, and applications).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Washing Plates in a Narrow Tall Sink (`Stack`).**
Imagine a dishwasher stacking freshly washed dinner plates inside a deep vertical spring holder. Plate 1 goes in first at the very bottom, Plate 2 goes on top of it, and Plate 3 lands right on top. When a hungry customer grabs a plate, which plate comes out first? **Plate 3** — the very *last* plate that went in! You can only put plates in and take plates out through that **one single open TOP**!

**Scene 2: Buying Movie Tickets at a Counter (`Queue`).**
Now walk over to a movie theater ticket line. Person 1 arrives first and stands right at the **Front** window. Person 2 arrives next and joins the **Rear**, followed by Person 3 at the **Rear**. When the ticket clerk opens the window, who gets served first? **Person 1** — the very *first* person who arrived! Nobody jumps to the front; newcomers always enter at the **Rear** and exit at the **Front**!

**Scene 3: Same Items, Opposite Order.**
Put the exact same sequence `A, B, C` into both containers and watch what comes out:
- Out of the **Plate Pile (Stack):** **`C, B, A`** (reversed!).
- Out of the **Ticket Line (Queue):** **`A, B, C`** (exact arrival order preserved!).

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Data Structures Term & What It Does |
|---|---|
| Vertical pile of plates (last in -> first out) | **Stack (`LIFO` -- Last-In, First-Out):** Linear data structure with all insertions and deletions at ONE end |
| Single open top of the plate holder | **`TOP` Pointer:** Tracks the sole active end of a Stack (`Push` increments, `Pop` decrements) |
| Fair ticket line (first in -> first out) | **Queue (`FIFO` -- First-In, First-Out):** Linear data structure inserting at one end and removing from the opposite end |
| Ticket counter window vs. back of the line | **`FRONT` & `REAR` Pointers:** `Enqueue` adds at `REAR`; `Dequeue` removes from `FRONT` |
| Trying to add when full / remove when empty | **Overflow & Underflow Conditions:** Boundary safety checks in fixed-size Stack/Queue implementations |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Comparison Diagram

```text
          STACK (LIFO -- 1 Open End)              QUEUE (FIFO -- 2 Open Ends)

       Push(C) --->   |   |   ---> Pop() = C
                      +---+                       Dequeue() = A           Enqueue(C)
            TOP --->  | C |                        <---------             <---------
                      +---+                       +---+---+---+
                      | B |                       | A | B | C |
                      +---+                       +---+---+---+
                      | A |                         ^       ^
                      +---+                       FRONT   REAR
                    (Closed)
```

### Complete Side-by-Side Comparison Table

| Comparison Criterion | Stack | Queue |
|---|---|---|
| **Ordering Principle** | **LIFO** (Last-In, First-Out) | **FIFO** (First-In, First-Out) |
| **Number of Open Ends** | **1 open end** (`TOP` only; bottom is closed) | **2 open ends** (`FRONT` for removal, `REAR` for insertion) |
| **Pointers / Trackers Needed** | **1 pointer** (`top`) | **2 pointers** (`front` and `rear`) |
| **Insertion Operation** | **`Push(x)`** -- inserts at `TOP` ($O(1)$) | **`Enqueue(x)`** -- inserts at `REAR` ($O(1)$) |
| **Deletion Operation** | **`Pop()`** -- removes from `TOP` ($O(1)$) | **`Dequeue()`** -- removes from `FRONT` ($O(1)$) |
| **Empty Condition (Array)** | `top == -1` | `front == -1` or `front > rear` (linear array) |
| **Full Condition (Array size `N`)** | `top == N - 1` | `rear == N - 1` (linear) or `(rear + 1) % N == front` (circular) |
| **Main Variants** | Standard Stack, Min-Stack, Call Stack | Linear Queue, **Circular Queue**, **Priority Queue**, **Deque** |
| **Output Order for Input `A, B, C`** | `C, B, A` (reversed) | `A, B, C` (original order preserved) |
| **Key Computer Science Applications** | Function call stack & recursion, Expression conversion/evaluation (Infix->Postfix), Parentheses matching, Undo/Redo, **DFS** | OS CPU scheduling (Round Robin), Printer spooling, Keyboard/Network packet buffers, Call-center waiting lines, **BFS** |

### Concrete Mini-Trace (`Input Sequence: 10, 20, 30`)

- **Stack:** `Push(10)` -> `[10]`, `Push(20)` -> `[10, 20]`, `Push(30)` -> `[10, 20, 30 (TOP)]`.
  - First `Pop()` returns **`30`**, second `Pop()` returns **`20`**, third `Pop()` returns **`10`**.
- **Queue:** `Enqueue(10)` -> `[10]`, `Enqueue(20)` -> `[10, 20]`, `Enqueue(30)` -> `[10 (FRONT), 20, 30 (REAR)]`.
  - First `Dequeue()` returns **`10`**, second `Dequeue()` returns **`20`**, third `Dequeue()` returns **`30`**.

### Why This Works & Why Not

- **Why a Stack is required for Recursion (never a Queue):** When Function A calls Function B, and B calls Function C, **C must finish and return BEFORE B can resume, and B must finish BEFORE A resumes** — that exact "most recent call finishes first" pattern is pure **LIFO (Stack)**!
- **Why a Queue is required for Printer Spooling & BFS (never a Stack):** If a printer used a Stack, the earliest user's document could starve at the bottom forever while newcomers kept cutting ahead! A **FIFO Queue** guarantees fairness and visits graph nodes level-by-level in **BFS** (finding shortest unweighted paths!).
- **Why plain array Queues waste space (and why Circular Queue fixes it):** In a naive linear array Queue, every `Dequeue()` moves `front` forward, leaving empty unused slots at indices `0..front-1` that can never be reused until the queue resets. Wrapping indices with modulo arithmetic `(rear + 1) % N` creates a **Circular Queue** that reuses every freed slot with zero wasted RAM!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (4 Marks)
1. **Present a crisp 7–8 row side-by-side comparison table** covering: Principle (`LIFO` vs. `FIFO`), Ends (`1: TOP` vs. `2: FRONT/REAR`), Operations (`Push/Pop` vs. `Enqueue/Dequeue`), Empty/Full conditions, Variants, and Real-World Applications (`DFS/Recursion` vs. `BFS/Scheduling`).
2. **Add the tiny visual sketch** of a vertical Stack (`TOP`) beside a horizontal Queue (`FRONT` & `REAR`) — instant visual clarity for the examiner!

### High-Yield Exam Traps
1. **Mixing Up `FRONT` and `REAR`:** Always remember a real ticket line — people **join at the `REAR` (`Enqueue`)** and **leave from the `FRONT` (`Dequeue`)**, never the reverse!
2. **Swapping DFS and BFS:** **Depth-First Search (DFS)** uses a **Stack** (or recursion call stack); **Breadth-First Search (BFS)** uses a **Queue**!
3. **Writing `O(n)` for Stack/Queue Insert/Delete:** Standard `Push`, `Pop`, `Enqueue`, and `Dequeue` all run in constant **$O(1)$** time!
