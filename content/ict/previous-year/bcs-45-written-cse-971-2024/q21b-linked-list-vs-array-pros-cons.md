---
id: bcs45-cse-q21b
title: Linked List vs. Array -- Advantages and Disadvantages
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Linear Data Structures -- Linked Lists vs. Arrays
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. Advantages of Linked List over Array: dynamic runtime sizing (no upfront max size), O(1) insertion/deletion at head or a known node without shifting elements, and no contiguous RAM block required.\n2. Disadvantages of Linked List over Array: no O(1) random indexing (O(n) sequential traversal breaks O(log n) binary search), extra pointer memory per node, and poor CPU cache locality.\n3. Rule of thumb: choose Arrays for frequent index lookups & cache speed; choose Linked Lists for frequent head/middle insertions & deletions."
memoryHook: "An Array is a bolted cinema row (jump straight to Seat #7 in O(1), painful to squeeze someone in); a Linked List is a paper-clue treasure hunt (splice a new clue in O(1), but you must walk from Clue #1 to reach #7)."
version: 1
tags:
  - data-structures
  - linked-list
  - arrays
  - time-complexity
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write the advantages and disadvantages of using a linked list instead of using an array.

## Story Analogy: Bolted Cinema Row vs. Treasure-Hunt Clues

Compare storing 10 items in an **Array** versus a **Linked List**:

- **Array = A Bolted Row of Cinema Seats (`0..9`):** Every seat sits physically side-by-side. You can sprint straight to Seat #7 in 1 second (**$O(1)$ random access**), and zero space is wasted on directions. **The headache:** if a latecomer insists on sitting at Seat #2, everyone in Seats #2–#9 must stand up and shift one seat right (**$O(n)$ shifting**), and if an 11th friend arrives, the row is bolted to the floor — you must move the *entire group* to a bigger row!
- **Linked List = A Park Treasure Hunt:** Each clue envelope sits anywhere in the park holding **one piece of data + a sticky note pointing to the next envelope (`next` pointer)**. Want to insert a brand-new stop between Clue #2 and Clue #3? Just rewrite two sticky notes (**$O(1)$ pointer update** — nobody else moves!), and you can keep adding stops forever (**dynamic growth**). **The trade-off:** you cannot teleport to Clue #7 — you must walk from Clue #1 through #6 (**$O(n)$ sequential access**), every envelope carries extra sticky-note weight (**pointer memory overhead**), and running across scattered corners of the park slows you down (**poor CPU cache locality**).

```text
Array (Contiguous RAM):
  [ 10 | 20 | 30 | 40 ]   <-- Direct address = base + i * sizeof(elem) --> O(1)

Singly Linked List (Scattered Heap Nodes):
  [10 | *] ---> [20 | *] ---> [30 | *] ---> [40 | NULL]   <-- Walk pointers --> O(n)
```

## Part 1: Advantages of Using a Linked List Over an Array

1. **Dynamic Size (Grow & Shrink at Runtime):** Memory is allocated node-by-node as needed (`malloc`/`new`) and freed immediately on deletion (`free`/`delete`). Unlike fixed-size arrays, there is no risk of fixed overflow or wasted unused capacity.
2. **Efficient Insertion & Deletion ($O(1)$ at Known Position):** Inserting or deleting at the head (or right after a given node pointer) only updates 1–2 pointers — zero shifting of remaining elements is required (whereas inserting at index `0` of an array costs $O(n)$ shifts).
3. **No Contiguous Memory Block Required:** Nodes can live anywhere in scattered heap locations. Even when RAM is fragmented and lacks one giant contiguous block for a 100 MB array, a linked list can still allocate individual nodes smoothly.
4. **No Expensive Resizing / Copying Spikes:** Dynamic arrays (`std::vector`, `ArrayList`) occasionally allocate a $2\times$ larger block and copy every element over; linked lists never need wholesale reallocation copies.
5. **Natural Foundation for Dynamic Structures:** Ideal for implementing queues, deques, adjacency lists of sparse graphs, polynomial arithmetic, LRU caches (with a hash map), and OS free-memory lists.

## Part 2: Disadvantages of Using a Linked List Over an Array

1. **No Random Access ($O(n)$ Traversal):** You cannot compute `list[i]` directly; accessing the $i$-th element forces traversing sequentially from `head` in $O(n)$ time. As a direct consequence, **$O(\log n)$ Binary Search cannot work efficiently** on a standard linked list.
2. **Extra Memory Overhead Per Element:** Every node must store at least one pointer (`next` — 4 or 8 bytes; doubly linked lists need two pointers: `prev` + `next`). For small data types like `char` or `int`, pointers can consume **50%–80%** of total memory!
3. **Poor CPU Cache Locality:** Array elements sit adjacently in RAM so hardware prefetchers pull whole blocks into ultra-fast L1/L2 CPU cache lines. Linked list nodes are scattered across the heap, causing frequent **cache misses** and slower real-world iteration.
4. **Harder Reverse Traversal:** A singly linked list can only be walked forward; moving backward requires either $O(n)$ restarts or upgrading to a doubly linked list (doubling pointer overhead).
5. **Higher Implementation Complexity & Memory Bugs:** Manual pointer manipulation increases risks of null-pointer dereferences, dangling pointers, memory leaks, and fragmented heap allocation overhead.

## Quick Big-O Comparison Table

| Operation / Aspect | Array (Static / Dynamic) | Singly Linked List |
|---|---|---|
| **Access by Index (`arr[i]`)** | **$O(1)$** | $O(n)$ |
| **Insert / Delete at Beginning** | $O(n)$ (shift all elements) | **$O(1)$** |
| **Insert / Delete at Middle (given position)** | $O(n)$ (shift tail) | **$O(1)$** *(if predecessor pointer is known; $O(n)$ to search)* |
| **Insert at End** | $O(1)$ amortized (dynamic) | **$O(1)$** (with `tail` pointer) / $O(n)$ (without) |
| **Memory Layout** | Contiguous block | Scattered heap nodes |
| **Extra Overhead per Element** | None (`0` bytes) | 1 pointer (`4–8` bytes) |
| **CPU Cache Performance** | Excellent (spatial locality) | Poor (pointer chasing) |
| **Binary Search Support** | **$O(\log n)$** | Degrades to $O(n)$ |

## Written Exam Angle (How to Score Full Marks)

- **Organize symmetrically:** Write **5 numbered Advantages** and **5 numbered Disadvantages** with exact Big-O complexities (`O(1)` vs `O(n)`), then close with a crisp **5-row summary comparison table**.
- **Be precise about middle insertion:** Mention that linked-list insertion is $O(1)$ *only once you already have the pointer to the insertion spot* — finding index `k` from `head` still takes $O(k) = O(n)$!

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Deleting the Last Node of a Singly Linked List):** Even if you maintain a `tail` pointer, deleting the **last** node of a **singly** linked list takes **$O(n)$** because you need the *second-to-last* node to update its `next = NULL` (a **doubly** linked list does it in $O(1)$ via `tail->prev`!).
- **MCQ Trap #2 (Memory Efficiency for Tiny Items):** Storing 1,000 `int`s (4 bytes each) on a 64-bit machine takes `4 KB` in an array, vs. `16 KB` (with alignment) in a singly linked list — arrays win heavily on memory compactness when size is known.
