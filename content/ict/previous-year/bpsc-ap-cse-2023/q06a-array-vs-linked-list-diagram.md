---
id: bpsc-ap-cse-2023-q6a
title: Comparison Between Array and Linked List With Memory Diagrams
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Linear Data Structures — Arrays vs. Linked Lists
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. An Array stores elements in contiguous (side-by-side) memory locations with a fixed size, giving instant O(1) random access by index but costly O(n) insertions/deletions in the middle or front.\n2. A Linked List stores elements in scattered non-contiguous nodes linked by pointers, enabling dynamic resizing and O(1) front insertion/deletion, at the cost of O(n) sequential search and extra pointer memory.\n3. Arrays win on cache locality and direct indexing; Linked Lists win on frequent dynamic insertions/deletions where size is unknown ahead of time."
memoryHook: "An Array is a row of numbered cinema seats bolted side by side (jump straight to Seat 50 in one step, but squeezing someone into Seat 2 forces everyone else to stand up and shift!), while a Linked List is a treasure hunt of scattered clues (add or remove a clue anywhere easily, but you must follow every clue from the start to reach Clue 50)!"
version: 1
tags:
  - array
  - linked-list
  - data-structures
  - big-o
  - pointers
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

**Compare array and linked list** with a **necessary diagram**. *(3 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Bolted Row of Cinema Seats:** Imagine booking 5 side-by-side seats in Row G of a movie theater (`Seat 0, 1, 2, 3, 4`). Because every seat sits immediately next to the previous one in one unbroken line, finding the person in Seat 3 takes a single instant glance! However, two headaches happen quickly: if a 6th friend shows up late, the seat beside Seat 4 already belongs to a stranger so you cannot grow your row; and if someone wants to squeeze right into Seat 1, people in Seats 1, 2, 3, and 4 all have to stand up and shuffle down one chair!

**Scene 2 — The Treasure Hunt Across the Park:** Now imagine a completely different way to organize the same 5 friends: each friend sits wherever an open bench is free anywhere in the park, and holds a small sticky note telling you the exact bench location of the **next** friend (and the last friend's note simply says *"End"*). If a 6th friend arrives or someone wants to join right after Friend 1, nobody has to move benches — Friend 1 just updates one sticky note to point to the newcomer! The trade-off? You can no longer jump straight to Friend 4 in one step — you must start at Friend 0 and follow the chain of sticky notes one by one, plus every friend has to carry an extra sticky note.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Row of bolted side-by-side numbered cinema seats | **Array** — fixed-size collection in **contiguous memory addresses**. |
| Jumping straight to Seat `i` by arithmetic | **$O(1)$ Random Access:** $\text{Address}(A[i]) = \text{Base} + i \times \text{sizeof(element)}$. |
| Shuffling everyone down to squeeze someone into Seat 1 | **$O(n)$ Insertion / Deletion** in an array due to element shifting. |
| Friends on scattered benches each holding a "next bench" note | **Linked List** — **non-contiguous nodes**, each storing `[ Data | Next Pointer ]`. |
| Changing one sticky note to insert a newcomer at the front | **$O(1)$ Insertion / Deletion** at head (or after a known node) via pointer rewiring. |
| Following sticky notes one by one from Friend 0 | **$O(n)$ Sequential Access** (no direct `list[i]` jump). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Memory Layout Diagrams

#### 1. Array (Contiguous Memory — 4-byte `int` elements starting at address `1000`)
```text
Index:     [ 0 ]   [ 1 ]   [ 2 ]   [ 3 ]
         +-------+-------+-------+-------+
Value:   |  10   |  20   |  30   |  40   |
         +-------+-------+-------+-------+
Address:   1000    1004    1008    1012     <-- Strictly side-by-side (contiguous)
```

#### 2. Singly Linked List (Non-Contiguous Nodes Connected by Pointers)
```text
  HEAD
   |
   v
+----+------+      +----+------+      +----+------+      +----+------+
| 10 | 2040 |----->| 20 | 3108 |----->| 30 | 1520 |----->| 40 | NULL |
+----+------+      +----+------+      +----+------+      +----+------+
 Addr: 1024         Addr: 2040         Addr: 3108         Addr: 1520
 (Scattered anywhere in Heap memory; each node stores Data + Next Pointer)
```

### Detailed Comparison Table

| Feature | Array | Linked List |
|---|---|---|
| **Memory Layout** | **Contiguous** (adjacent memory addresses) | **Non-contiguous** (scattered nodes linked by pointers) |
| **Size Flexibility** | **Fixed size** at allocation (resizing requires allocating a new array & copying) | **Dynamic size** (grows and shrinks easily at runtime) |
| **Element Access** | **Random Access — $O(1)$** via index arithmetic | **Sequential Access — $O(n)$** (must traverse from `HEAD`) |
| **Insertion / Deletion at Beginning** | **$O(n)$** (must shift all existing elements) | **$O(1)$** (just update `HEAD` pointer) |
| **Insertion / Deletion at Known Position** | **$O(n)$** (shifting required) | **$O(1)$** once pointer to predecessor is known ($O(n)$ to search for it) |
| **Memory Allocation** | Usually **Compile-time / Stack** (or contiguous Heap block) | **Run-time / Heap** (dynamic per-node allocation via `malloc`/`new`) |
| **Memory Overhead** | **None** per element (only raw data stored; risk of unused reserved capacity) | **Extra pointer overhead** per node (4 or 8 bytes for `next`, twice that for doubly linked) |
| **CPU Cache Locality** | **Excellent** (adjacent elements load together into CPU cache lines) | **Poor** (pointer chasing jumps across scattered RAM addresses) |
| **Binary Search Support** | **Yes — $O(\log n)$** on sorted array | **No** (finding middle takes $O(n)$, degrading binary search to $O(n)$) |

### Why This Works & Why Not

- **Why Arrays dominate real-world CPU performance even when Big-O looks similar:** Because array elements sit contiguously in RAM, modern CPU hardware prefetchers load whole blocks into L1/L2 cache at once — making array scans dramatically faster in nanoseconds than chasing pointers in a Linked List.
- **Why Linked Lists still shine in OS kernels, queues, and music playlists:** Whenever you frequently splice, insert, or delete elements from the front/middle without knowing the maximum count upfront (such as OS ready queues, LRU caches, or undo chains), Linked Lists avoid expensive full-array reallocations and shifting.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw **both neat diagrams** side by side: a contiguous indexed **Array** with consecutive addresses (`1000, 1004, 1008...`) and a **Linked List** with `HEAD -> [Data | Next] -> ... -> NULL` at scattered addresses.
2. Provide a clean **6–8 row comparison table** covering Memory Allocation, Size, Access Time ($O(1)$ vs $O(n)$), Insertion/Deletion, Memory Overhead, and Cache Locality.
3. Briefly note when to prefer each (fast random indexing vs. frequent dynamic insertions/deletions).

### High-Yield Exam Traps
- **Trap 1 — Claiming Linked List insertion is ALWAYS $O(1)$:** Inserting at the **head** (or immediately after an already-held pointer) is $O(1)$, but inserting at the $k$-th index still requires **$O(n)$** traversal to reach position $k-1$ first!
- **Trap 2 — Forgetting the Diagram:** For a 3-mark question explicitly saying *"with necessary diagram"*, a crisp 3-line ASCII/box diagram of contiguous array blocks vs. pointer-chained nodes immediately secures full marks.
