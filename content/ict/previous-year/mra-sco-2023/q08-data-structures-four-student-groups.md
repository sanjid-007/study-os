---
id: mra-sco-2023-q8
title: Comparing Data Structures for Storing Four Groups of Student Names
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: 2D Arrays vs. Array of Pointers vs. Dynamic Structures
category: previous-year
itemType: written
difficulty: medium
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Four groups of student names can be stored using a fixed 2D/3D char array (simple, cache-friendly, O(1) access, but wastes memory on uneven group sizes), an array of pointers / jagged dynamic array (flexible ragged sizes via malloc, but adds pointer/memory-leak complexity), or modern dynamic structures (C++ vector<vector<string>>, Linked Lists, Hash Tables, or RDBMS tables for persistence).
memoryHook: "2D Array = 4 identical rigid egg cartons (fast, wastes empty slots); Pointer Array / Vector = 4 stretchy bags sized exactly to each group!"
tags:
  - data-structures
  - 2d-array
  - pointers
  - linked-list
  - hash-table
---

## Problem Statement

Explain the process of storing **four groups of students' names**, comparing the advantages and disadvantages of using **two-dimensional arrays**, **arrays of pointers / pointers to arrays**, and other modern data structures (linked lists, dynamic arrays, hash tables, databases).

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a university divides students into **4 project clubs**: Club 1 has 3 students, Club 2 has 40 students, Club 3 has 8 students, and Club 4 has 15 students. How should the admin store their name rosters?

- **Option 1 (Rigid Printed Grid — 2D Array):** Print 4 huge identical sheets with **50 blank lines each** (enough for the biggest club) and 30 boxes per name. Finding Club 2, Student #7 is instant — **but** Club 1 leaves 47 lines completely wasted, and if Club 2 hits 51 students, the sheet overflows!
- **Option 2 (4 Stretchy Clips Holding Custom Lists — Array of Pointers / Jagged Array):** Keep a tiny 4-slot index strip (`Club 0, 1, 2, 3`), where each slot points to a **custom-sized roster** containing *only* the exact number of students in that club! Zero wasted slots and easy resizing — **but** the clerk has to carefully allocate and clean up each separate list so no paper gets lost.
- **Option 3 (Modern Smart Containers / Filing Cabinet):** Use self-resizing binders (`Vector`/`ArrayList`), chain-linked cards (`Linked List`), instant name-lookup indexes (`Hash Table`), or a permanent `Database` table if thousands of students must survive power outages!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| 4 rigid identical grids of fixed rows & columns | **2D Array** (or `char names[4][MAX_STUDENTS][MAX_LEN]` in C) |
| 4-slot index strip pointing to custom-sized lists | **Array of Pointers / Jagged Dynamic Array** (`char **groups[4]`) |
| Self-resizing smart binders | **Dynamic Arrays** (`std::vector<std::vector<std::string>>` / `ArrayList`) |
| Chain-linked cards for fast insertions | **Array of 4 Linked Lists** |
| Instant lookup by group/student key | **Hash Table / HashMap** (`Map<Group, List<Name>>`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Head-to-Head Comparison Table

| Approach | Advantages | Disadvantages | Best Fit |
| --- | --- | --- | --- |
| **1. Fixed 2D Array** | Simple syntax, contiguous memory, $O(1)$ direct indexing, best CPU cache speed | Fixed capacity, **wastes memory** when groups have unequal sizes, hard to resize | Equal, small, known-size groups |
| **2. Array of Pointers (Dynamic / Jagged)** | Supports **variable-length groups** (no wasted slots), resizable via `malloc`/`realloc` | Manual memory management, risk of **memory leaks / dangling pointers**, extra pointer indirection | Low-level C with uneven group sizes |
| **3. Dynamic Arrays (`vector` / `ArrayList`)** | Auto-resizing, $O(1)$ random access, amortized $O(1)$ append, memory-safe | Slight extra capacity overhead during doubling | **Best general in-memory choice** (C++/Java/Python) |
| **4. Linked Lists (4 heads)** | Truly dynamic, $O(1)$ insert/delete at head/known node | $O(n)$ sequential search, poor cache locality, extra pointer per node | Frequent mid-list insertions/deletions |
| **5. Hash Table (`Map`)** | $O(1)$ average lookup by group ID or student ID | Extra memory overhead, unordered keys | Fast search & membership checks |
| **6. Relational Database** | Persistent on disk, handles millions of rows, SQL queries, multi-user safe | Too heavy for tiny temporary in-RAM lists | Production university/enterprise systems |

### Why This Works & Why Not
- **Why a "Jagged Array" (Array of Pointers) beats a fixed 2D array for real student groups:** Real student clubs rarely have identical sizes or identical name lengths — pointing each group to only the memory it actually needs saves RAM and avoids artificial fixed caps.

## 4. Written Exam Blueprint & Common Traps

1. **Cover all 3 categories cleanly:** (1) Fixed 2D Arrays (pros/cons), (2) Pointer-to-Array / Array-of-Pointers (pros/cons), and (3) Alternative modern options (Linked Lists, Vectors/ArrayLists, Hash Tables, Databases).
2. **Classic Trap:** Writing `char *groups[4]` vs `char (*ptr)[N]` without noting the difference — **`char *groups[4]`** is an **array of 4 pointers** (ideal for 4 separate variable-length groups), whereas **`char (*ptr)[N]`** is a **pointer to a fixed-size N-element array**!
