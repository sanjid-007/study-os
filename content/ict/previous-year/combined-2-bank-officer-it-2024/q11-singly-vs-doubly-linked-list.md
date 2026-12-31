---
id: c2b-oit-2024-q11
title: Differences Between Singly Linked List and Doubly Linked List
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Linear Data Structures -- Singly vs. Doubly Linked Lists
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Singly Linked List node holds 2 fields (data + next pointer) and can only walk forward; a Doubly Linked List node holds 3 fields (prev pointer + data + next pointer) and walks both forward and backward.\n2. Deleting a given node pointer p directly takes O(1) in a Doubly Linked List (since p->prev is immediately known) versus O(n) in a Singly Linked List (must scan from head to find the predecessor).\n3. Trade-off: Singly Linked Lists save memory and need fewer pointer updates; Doubly Linked Lists enable O(1) two-way navigation, browser Back/Forward, and LRU caches."
memoryHook: "One-way treasure hunt clues (Singly: only 'go forward') vs. a subway train with doors at both ends (Doubly: walk forward or backward, and unhook any middle car instantly)!"
version: 1
tags:
  - data-structures
  - linked-list
  - singly-linked-list
  - doubly-linked-list
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Explain the **difference between a singly linked list and a doubly linked list** data structure.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The One-Way Treasure Hunt (Singly Linked List).** Imagine a scavenger hunt where every paper clue envelope holds two things: a small chocolate (**the data**) and a note telling you **only where the NEXT envelope is hidden**. Starting at Envelope #1, you can smoothly walk forward (`#1 -> #2 -> #3 -> #4`). But suppose you reach Envelope #4 and suddenly want to step back to Envelope #3 -- or remove Envelope #4 from the chain! Too bad: Envelope #4 has zero idea who pointed to it! You have to jog all the way back to Envelope #1 and re-walk the entire trail just to find Envelope #3.

**Scene 2: The Two-Way Train Carriages (Doubly Linked List).** Now imagine a passenger train where every carriage has **two doors**: one door linking to the **carriage behind (`prev`)** and one door linking to the **carriage ahead (`next`)**. Walking forward is easy, AND walking backward is equally effortless! Even better, if the train mechanic is standing right next to Carriage #4 and wants to unhook it, he immediately reaches Carriage #3 through the back door and Carriage #5 through the front door -- snapping them together in one quick step without walking back to the locomotive!

**Scene 3: The Price of Convenience.** Why doesn't every chain use two-way carriages? Because every carriage needs an extra doorway (more space per item), and whenever you add or remove a carriage, the mechanic has to latch **twice as many hooks** carefully so nothing breaks!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Envelope with chocolate + "next clue" note | **Singly Linked List Node**: `struct Node { int data; Node* next; };` (2 fields) |
| Carriage with back door + passengers + front door | **Doubly Linked List Node**: `struct DNode { DNode* prev; int data; DNode* next; };` (3 fields) |
| Walking `#1 -> #2 -> #3` only | **Unidirectional (Forward-Only) Traversal** |
| Walking forward AND backward smoothly | **Bidirectional Traversal** (`next` and `prev` pointers) |
| Unhooking Carriage #4 right where you stand | **$O(1)$ Deletion Given Node Pointer `p`** (updating `p->prev->next` and `p->next->prev`) |
| Extra door + latching twice as many hooks | **Extra Memory Overhead** (1 extra pointer per node) & **More Pointer Maintenance** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Node Structure Diagrams

```text
Singly Linked List (1 pointer per node):
HEAD -> [ 10 | * ] -> [ 20 | * ] -> [ 30 | NULL ]

Doubly Linked List (2 pointers per node):
HEAD -> [ NULL | 10 | * ] <-> [ * | 20 | * ] <-> [ * | 30 | NULL ] <- TAIL
```

### Comprehensive Side-by-Side Comparison Table

| Feature | Singly Linked List (SLL) | Doubly Linked List (DLL) |
|---|---|---|
| **Node Fields** | **2 fields:** `data` + `next` pointer | **3 fields:** `prev` pointer + `data` + `next` pointer |
| **Traversal Direction** | **Forward only** (head $\to$ tail) | **Bidirectional** (forward AND backward) |
| **Memory Usage per Node** | **Lower** (1 pointer overhead, e.g., 8 bytes on 64-bit) | **Higher** (2 pointers overhead, e.g., 16 bytes on 64-bit) |
| **Insert / Delete at Head** | $O(1)$ | $O(1)$ |
| **Delete at Tail (with `tail` pointer)** | $O(n)$ (must walk from head to find node before tail!) | **$O(1)$** (jump directly to `tail->prev`) |
| **Delete a Given Node Pointer `p`** | **$O(n)$** (need predecessor to re-link `prev->next`) | **$O(1)$** (`p->prev->next = p->next; p->next->prev = p->prev`) |
| **Insert Before a Given Node `p`** | $O(n)$ | **$O(1)$** |
| **Search by Key Value** | $O(n)$ | $O(n)$ |
| **Implementation Complexity** | Simpler (fewer pointer updates per edit) | Slightly more complex (must update both `prev` and `next`) |
| **Common Real-World Uses** | Stacks, Queues, Hash-table chaining, Adjacency lists | Browser Back/Forward history, Undo/Redo, **LRU Cache**, Deque, Music playlists |

### Concrete Deletion Walkthrough (Why DLL Beats SLL Given Node `p`)

Suppose we already hold a direct pointer `p` to node `20` in `10 <-> 20 <-> 30`:
- **In Doubly Linked List ($O(1)$):**
  ```c
  p->prev->next = p->next; // Node 10 now points forward to 30
  p->next->prev = p->prev; // Node 30 now points back to 10
  free(p);
  ```
  Zero traversal needed!
- **In Singly Linked List ($O(n)$):**
  Node `20` has no pointer back to `10`. To change `10->next` to `30`, you must start at `HEAD` and scan forward until `curr->next == p` -- costing $O(n)$ time in the worst case.

### Why This Works & Why Not

- **Why "DLL insertion/deletion is ALWAYS $O(1)$" is a half-truth:** Both SLL and DLL take **$O(n)$** if you first have to *search* for a value or walk to index $k$! The $O(1)$ advantage of a Doubly Linked List applies specifically when you **already have a pointer to the target node** (such as inside an LRU Cache paired with a Hash Map, or deleting from the tail).
- **Why you still choose Singly Linked Lists in production:** In memory-constrained systems (embedded devices, giant hash tables with millions of short buckets), saving 8 bytes per node cuts pointer memory in half and improves CPU cache locality!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Draw crisp **ASCII node diagrams** for both Singly (`[Data | Next]`) and Doubly (`[Prev | Data | Next]`) linked lists.
2. Present a clean **7–8 row comparison table** covering Node Structure, Traversal, Memory Space, Deletion given a node pointer ($O(n)$ vs. $O(1)$), Tail Deletion, Implementation Complexity, and Real-World Applications.
3. Explicitly clarify the nuance: searching takes $O(n)$ in both, while deleting a *known* node or tail node is $O(1)$ in DLL.

### High-Yield Traps to Avoid
1. **Claiming Doubly Linked List Search Is $O(1)$ or $O(\log n)$:** Linked lists do NOT support random access -- searching by value or index is still **$O(n)$** in BOTH singly and doubly linked lists!
2. **Claiming SLL Cannot Insert at Head in $O(1)$:** Inserting or deleting at the **head** is $O(1)$ in *both* SLL and DLL. The difference shows up when deleting a given middle/tail node or inserting *before* a given node.
3. **Forgetting Pointer Overhead in DLL:** Always state the classic space-vs-time trade-off -- DLL uses more memory (extra `prev` pointer per node) to buy bidirectional traversal and $O(1)$ local deletion.
