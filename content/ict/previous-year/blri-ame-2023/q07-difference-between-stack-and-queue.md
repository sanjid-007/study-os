---
id: blri-2023-q7
title: Difference Between Stack and Queue Data Structures
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Linear Data Structures
itemType: written
category: previous-year
difficulty: easy
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Stack follows LIFO (Last-In, First-Out): insertions (Push) and deletions (Pop) both happen at a single end called the Top.\n2. Queue follows FIFO (First-In, First-Out): insertions (Enqueue) happen at the Rear and deletions (Dequeue) happen at the Front.\n3. Both run primary operations in O(1) time, powering distinct systems: Stacks power recursion, Undo, and DFS; Queues power CPU scheduling, printer spoolers, and BFS."
memoryHook: "Stack = cafeteria plate pile (last clean plate placed on top is the first taken = LIFO); Queue = bank teller line (first customer in line is served first = FIFO)!"
tags:
  - stack
  - queue
  - lifo-fifo
  - data-structures
  - blri
  - written
---

## Problem Statement

Differentiate between **Stack** and **Queue** data structures with diagrams, operations, time complexities, and real-world applications.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Cafeteria Plate Pile (Last In, First Out):** Imagine a busy hostel dining hall where the dishwasher washes plates and piles them vertically one on top of another inside a spring-loaded dispenser. When a student walks up for lunch, which plate do they grab? Always the **very top plate**—the one that was washed and placed **last**! The plate sitting at the bottom of the pile waits until every plate above it is gone. Both adding and taking happen at **one single open end** (the top).

**Scene 2 -- The Bank Counter Ticket Line (First In, First Out):** Now walk across the street into a bank branch where customers line up at Counter #1. Rahim arrives first, then Karim, then Salma. Who gets served first? **Rahim**—the person who arrived **first**! Every new customer joins at the **back** of the line, while the teller always serves from the **front** of the line. Adding and removing happen at **two opposite ends**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Vertical cafeteria plate pile (last placed -> first taken) | **Stack** — **LIFO (Last-In, First-Out)** linear data structure. |
| Placing a plate on top / lifting the top plate | **`push()`** (insert) and **`pop()`** (remove), both at pointer **`top`**. |
| Bank teller line (first arrived -> first served) | **Queue** — **FIFO (First-In, First-Out)** linear data structure. |
| Joining the back of the line / leaving from the front | **`enqueue()`** at **`rear`** and **`dequeue()`** at **`front`**. |
| Trying to pile another plate onto a full ceiling-high rack | **Overflow** (inserting into a full fixed-size stack/queue). |
| Trying to grab a plate from an empty rack | **Underflow** (removing from an empty stack/queue). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Diagrams

```text
STACK (LIFO - Single End: TOP)          QUEUE (FIFO - Two Ends: FRONT & REAR)

    Push(30)  Pop() -> 30
       |       ^
       v       |                        Dequeue() -> 10                 Enqueue(30)
     +----+                                  ^                               |
TOP->| 30 |                                  |                               v
     +----+                             +----+----+----+
     | 20 |                             | 10 | 20 | 30 |
     +----+                             +----+----+----+
     | 10 |                              ^          ^
     +----+                            FRONT       REAR
```

### Detailed Side-by-Side Comparison

| Feature | Stack | Queue |
|---|---|---|
| **Ordering Principle** | **LIFO** (Last-In, First-Out) | **FIFO** (First-In, First-Out) |
| **Access Ends** | **1 end** (`top`) for both insert and delete | **2 ends**: insert at `rear`, delete at `front` |
| **Pointers Maintained** | 1 pointer: `top` | 2 pointers: `front` and `rear` |
| **Core Operations** | `push()`, `pop()`, `peek()` / `top()`, `isEmpty()` | `enqueue()`, `dequeue()`, `front()`, `isEmpty()` |
| **Time Complexity** | `push`, `pop`, `peek`: **$O(1)$** | `enqueue`, `dequeue`, `front`: **$O(1)$** (linked list or circular array) |
| **Variants** | Monotonic Stack, Min-Stack | Simple Queue, **Circular Queue**, **Priority Queue**, **Deque** |
| **Classic Algorithms** | **DFS** (Depth-First Search), Backtracking, Postfix evaluation | **BFS** (Breadth-First Search), Level-Order Tree Traversal |
| **Real-World CS Uses** | Function Call Stack (recursion), Browser Back button, Editor Undo/Redo, Balanced Parentheses | OS CPU Scheduling (FCFS/Round Robin), Printer Spooler, Network Packet Buffers, Message Queues |

### Why This Works & Why Not

- **Why a Stack naturally powers Recursion and Undo:** When `main()` calls `funcA()`, and `funcA()` calls `funcB()`, `funcB()` *must* finish and return before `funcA()` can resume—exact LIFO unwinding! Using a Queue here would try to return `main()` first, crashing program execution!
- **Why a Queue naturally powers Fairness & BFS:** A printer spooler or bank ticket system must serve whoever arrived first so early jobs don't starve—exact FIFO fairness! Similarly, BFS explores graphs layer-by-layer (distance 1, then distance 2...) because a Queue processes closer nodes before newly discovered deeper neighbors.
- **Why plain Array Queues waste space (and why Circular Queues fix it):** In a naive linear array queue, repeated `dequeue()` shifts `front` rightward until `rear == capacity - 1` even when earlier slots are empty. Wrapping pointers modulo capacity (`(rear + 1) % N`) turns it into a **Circular Queue** with true $O(1)$ space reuse!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw neat ASCII/box diagrams for both **Stack (TOP)** and **Queue (FRONT & REAR)** showing insert/delete arrows.
2. Provide a structured **7-row Comparison Table** (Principle LIFO vs FIFO, Ends, Pointers, Operation Names, Time Complexity, Variants, Applications).
3. Highlight the classic algorithm pairing: **Stack -> DFS / Recursion** and **Queue -> BFS / Scheduling**.

### High-Yield Exam Traps
1. **Confusing `LIFO` and `FIFO` Under Exam Pressure:** Anchor it forever: **S**tack = **L**ast-in, **Q**ueue = waiting line (**F**irst-in).
2. **Writing `push`/`pop` for Queue:** Always use standard terminology: **`push` / `pop`** for Stack and **`enqueue` / `dequeue`** for Queue.
3. **Thinking Array Dequeue Always Takes $O(n)$:** Only a *naive shifting* array queue takes $O(n)$; a **Circular Array Queue** or **Linked-List Queue** achieves **$O(1)$** for both `enqueue` and `dequeue`!
