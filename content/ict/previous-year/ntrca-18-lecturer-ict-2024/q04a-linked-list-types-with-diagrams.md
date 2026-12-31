---
id: ntrca18-lec-2024-q4a
title: Linked List -- Definition, Types (Singly, Doubly, Circular) & Node Diagrams
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Linked List & Its Types
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Linked List is a linear dynamic data structure made of nodes scattered anywhere in RAM, where each node stores its data plus pointer(s) holding the memory address of adjacent node(s).\n2. Four main types: (1) Singly Linked List (data + next; last next = NULL), (2) Doubly Linked List (prev + data + next; two-way traversal), (3) Circular Singly Linked List (last next points back to Head -- no NULL), and (4) Circular Doubly Linked List (last next -> Head AND first prev -> Tail).\n3. Linked lists allow O(1) insertion/deletion when the node pointer is known and grow dynamically without contiguous RAM, but lack O(1) random indexing (O(n) search) and use extra pointer memory."
memoryHook: "A treasure hunt across town where each clue envelope holds a prize (data) plus the address of the next hiding spot (pointer) -- one-way clues (Singly), two-way clues (Doubly), or a closed loop returning to Start (Circular)!"
version: 1
tags:
  - linked-list
  - singly-linked-list
  - doubly-linked-list
  - circular-linked-list
  - data-structures
  - ntrca
  - written
---

## Problem Statement

What is a **Linked List**? Classify and describe all **types of Linked Lists** with clearly labeled **node diagrams**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Booking Seats for a Growing Group of Friends.**
Imagine 5 friends walk into a movie theater wanting to sit in **5 seats right next to each other** (like an Array). If a 6th friend arrives later and Seat #6 is already taken by a stranger, the whole group has to get up and move to a brand-new empty row!

**Scene 2: The Clever Scavenger-Hunt Chain Instead.**
Now imagine instead of sitting side by side, each friend simply sits in *any* free seat anywhere in the theater and holds a tiny sticky note showing the seat number of the next friend in line!
- Need to invite a new friend right in the middle? No one moves seats — just rewrite **two sticky notes**!
- That dynamic chain of scattered people connected by sticky-note addresses is a **Linked List**!

**Scene 3: Four Ways to Wire the Sticky Notes.**
1. **One-Way Chain:** Each person only holds the seat number of the person *ahead* of them; the last person's card says *"END"* (**Singly Linked List**).
2. **Two-Way Chain:** Each person holds *two* cards — one pointing *backward* to the previous friend and one pointing *forward* to the next friend! Now you can pass messages forward OR backward (**Doubly Linked List**).
3. **One-Way Circle:** Just like the one-way chain, except the very last person's card points straight back to Friend #1 so the game loops around forever with no dead end (**Circular Singly Linked List**).
4. **Two-Way Circle:** Every person has both backward and forward cards, AND Friend #1's backward card points to the last person while the last person's forward card points back to Friend #1 (**Circular Doubly Linked List**)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Data Structures Term & What It Does |
|---|---|
| Each friend sitting in an arbitrary free seat with a sticky note | **Node (`struct Node`):** Dynamically allocated block in non-contiguous RAM holding **Data** + **Pointer(s)** |
| Sticky note pointing to Friend #1 | **`Head` Pointer:** Stores the memory address of the first node (entry point to the list) |
| Sticky note saying *"END"* | **`NULL` Pointer:** Marks the termination of a non-circular list |
| One-way sticky note chain ending at *"END"* | **Singly Linked List:** Each node has `[Data | Next]`; forward traversal only |
| Two-way sticky note chain (`Back` + `Forward`) | **Doubly Linked List:** Each node has `[Prev | Data | Next]`; bidirectional traversal |
| One-way loop with last card pointing to Friend #1 | **Circular Singly Linked List:** `Tail->next == Head`; zero `NULL` links inside nodes |
| Two-way closed loop (`Head->prev = Tail`, `Tail->next = Head`) | **Circular Doubly Linked List:** Bidirectional endless loop; ideal for music playlists & OS schedulers |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition

A **Linked List** is a **linear, dynamic data structure** consisting of a sequence of elements called **nodes**, stored at **non-contiguous memory locations**. Each node contains at least two parts:
1. **Data field:** Stores the actual value (integer, string, record, etc.).
2. **Link (Pointer) field(s):** Stores the memory address of the next (and/or previous) node in the sequence.

---

### The Four Types of Linked Lists With Labeled Node Diagrams

#### 1. Singly Linked List (SLL)
Each node contains **one data field** and **one pointer (`next`)** pointing to the next node. Traversal is strictly **unidirectional** (from `Head` to `Tail`). The last node's `next` pointer is `NULL`.

```text
  Head
   |
   v
+----+----+     +----+----+     +----+------+
| 12 |  o------>| 20 |  o------>| 28 | NULL |
+----+----+     +----+----+     +----+------+
 Data Next       Data Next       Data  Next
```

#### 2. Doubly Linked List (DLL)
Each node contains **three fields**: a `prev` pointer (address of previous node), `data`, and a `next` pointer (address of next node). Supports **bidirectional traversal** (forward and backward) and $O(1)$ deletion given a pointer to a node (without needing to track its predecessor!).

```text
  Head
   |
   v
+------+----+----+     +----+----+----+     +----+----+------+
| NULL | 10 |  o------>|  o | 20 |  o------>|  o | 30 | NULL |
+------+----+----+  <------o|    |    |  <------o|    |------+
  Prev  Data Next       Prev Data Next       Prev Data  Next
```

#### 3. Circular Singly Linked List (CSLL)
Identical to a Singly Linked List, except the **last node's `next` pointer points back to `Head`** instead of `NULL`. There is no `NULL` pointer in any node, allowing continuous cyclic traversal from any starting node (used in **Round-Robin CPU scheduling**).

```text
  Head
   |
   v
+----+----+     +----+----+     +----+----+
| 10 |  o------>| 20 |  o------>| 30 |  o--+
+----+----+     +----+----+     +----+----+ |
   ^                                        |
   +----------------------------------------+
```

#### 4. Circular Doubly Linked List (CDLL)
Combines Doubly and Circular structures: every node has `prev` and `next` pointers, the **last node's `next` points to `Head`**, and **`Head`'s `prev` points to the last node** (`Tail`). Zero `NULL` pointers exist; both `Head` and `Tail` are accessible in $O(1)$ time (used in **Browser Back/Forward history**, **Undo/Redo buffers**, and **Repeat-All Music Playlists**).

```text
    +------------------------------------------------+
    |                                                v
  Head                                              Tail
    |                                                |
    v                                                |
+----+----+----+     +----+----+----+     +----+----+----+
| o  | 10 |  o------>|  o | 20 |  o------>|  o | 30 |  o--+
+----+----+----+  <------o|    |    |  <------o|    |----+ |
   ^                                                       |
   +-------------------------------------------------------+
```

### Quick Comparison of All Four Linked List Types

| Type | Pointers per Node | Contains `NULL`? | Traversal Direction | Classic Real-World Use |
|---|---|---|---|---|
| **Singly (SLL)** | `1` (`next`) | Yes (last node) | Forward only | Stacks, Queues, Hash-table chaining |
| **Doubly (DLL)** | `2` (`prev`, `next`) | Yes (first & last) | Forward & Backward | Browser Back/Forward, LRU Cache |
| **Circular Singly (CSLL)** | `1` (`next`) | **No** | Forward in loop | Round-Robin OS task scheduling |
| **Circular Doubly (CDLL)** | `2` (`prev`, `next`) | **No** | Forward & Backward loop | Media playlists, Alt+Tab window switcher |

### Why This Works & Why Not

- **Why Linked Lists beat Arrays for dynamic insertions/deletions:** Inserting or deleting at the head (or middle once the pointer is held) simply updates 1–4 pointer addresses in **$O(1)$ time** with zero shifting of elements, and memory grows on demand via `malloc()`/`new` without pre-declaring a fixed size!
- **Why Linked Lists do NOT replace Arrays everywhere:**
  1. **No random access:** Reaching the $k$-th element takes **$O(n)$ sequential hops** instead of an array's instant $O(1)$ index `arr[k]` (so Binary Search cannot run in $O(\log n)$!).
  2. **Extra memory overhead:** Every node wastes 4–16 extra bytes storing pointer address(es).
  3. **Poor CPU Cache Locality:** Nodes scattered randomly across RAM trigger far more CPU cache misses than contiguous arrays!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (6 Marks)
1. **Crisp Definition (1 Mark):** Linear dynamic collection of non-contiguous **nodes**, each holding `data` + pointer(s) (`Head` entry point).
2. **Draw & explain all 4 types clearly (4 Marks):**
   - **Singly Linked List** (`[Data | Next]`, ends in `NULL`)
   - **Doubly Linked List** (`[Prev | Data | Next]`, `NULL` at both ends)
   - **Circular Singly Linked List** (`Tail->next = Head`, no `NULL`)
   - **Circular Doubly Linked List** (`Tail->next = Head` AND `Head->prev = Tail`, no `NULL`)
3. **Add 2–3 key advantages / uses (1 Mark):** Dynamic sizing, $O(1)$ pointer-based insert/delete, non-contiguous memory utilization.

### High-Yield Exam Traps
1. **Forgetting Circular Doubly Linked List:** Many students stop at 3 types (Singly, Doubly, Circular). Listing all **4** (splitting Circular into **Circular Singly** and **Circular Doubly**) guarantees full 6/6 marks!
2. **Drawing `NULL` Inside a Circular Linked List:** Circular lists (both Singly and Doubly) NEVER contain `NULL` in any non-empty node — the ends loop seamlessly back to `Head` (and `Tail`)!
3. **Drawing One-Way Arrows on a Doubly Linked List:** Always draw **two opposing arrows** (`-->` and `<--`) between adjacent nodes in Doubly and Circular Doubly diagrams!
