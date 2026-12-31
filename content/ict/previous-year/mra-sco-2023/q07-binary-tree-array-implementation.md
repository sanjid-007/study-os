---
id: mra-sco-2023-q7
title: Array Representation of a Binary Tree (1-Based & 0-Based Indexing)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Tree Array Implementation
category: previous-year
itemType: written
difficulty: easy
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A binary tree can be stored level-by-level (BFS order) inside a flat 1D array without any pointers by using simple arithmetic formulas to jump between parents and children in O(1) time.
  1-based indexing (root at 1): Left = 2i, Right = 2i + 1, Parent = floor(i / 2); 0-based indexing (root at 0): Left = 2i + 1, Right = 2i + 2, Parent = floor((i - 1) / 2).
memoryHook: "Level-by-level flat array: Root at 1 -> multiply by 2 for Left (2i), add 1 for Right (2i+1), divide by 2 for Parent!"
tags:
  - binary-tree
  - arrays
  - heap
  - data-structures
---

## Problem Statement

Explain the technique for implementing a Binary Tree using an Array, including node indexing formulas, handling missing nodes, and pros/cons.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine organizing a 7-player knockout tournament bracket (`A` at top, `B` and `C` below `A`, `D, E` below `B`, `F, G` below `C`). Instead of drawing arrows and strings between every box, Rahim numbers every seat cleanly from top to bottom, left to right: `1, 2, 3, 4, 5, 6, 7`, and places everyone into a single numbered bench!

Now watch the magic math on that bench:
- Who sits under Seat **`1`** (`A`)? Double `1` -> Seat **`2`** (`B`) on the left, and `2 + 1` -> Seat **`3`** (`C`) on the right!
- Who sits under Seat **`2`** (`B`)? Double `2` -> Seat **`4`** (`D`) on the left, and `4 + 1` -> Seat **`5`** (`E`) on the right!
- Who is Seat **`5`**'s boss? Divide `5 ÷ 2` (drop remainder) -> Seat **`2`** (`B`)!

Zero arrows, zero extra memory for string links — pure instant arithmetic! And if one branch happens to be empty, you simply leave that seat blank (`NULL`) so everyone else's formula stays unbroken!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Numbering seats level-by-level left-to-right | **Level-Order (BFS) Array Representation** |
| Doubling seat number (`2i`) / `+1` (`2i + 1`) | **Left Child** and **Right Child Index Formulas** (1-based) |
| Dividing seat number by 2 (dropping remainder) | **Parent Index Formula** ($\lfloor i / 2 \rfloor$) |
| Leaving an empty seat blank so math stays aligned | **Sentinel / `NULL` Slot** for missing nodes |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Indexing Formulas (Know Both Conventions!)

| Relationship | **1-Based Indexing** (Root at `index = 1`) | **0-Based Indexing** (Root at `index = 0`) |
| --- | :---: | :---: |
| **Root** | `1` | `0` |
| **Left Child of `i`** | **`2 * i`** | **`2 * i + 1`** |
| **Right Child of `i`** | **`2 * i + 1`** | **`2 * i + 2`** |
| **Parent of `i`** | **`floor(i / 2)`** | **`floor((i - 1) / 2)`** |

### Concrete Walkthrough Example
```text
        A (1)
       /     \
     B (2)   C (3)
    /   \        \
  D (4) E (5)    G (7)    <-- Left child of C (index 6) is missing!
```
**1-Based Array Storage:**
| Index | `1` | `2` | `3` | `4` | `5` | `6` | `7` |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Value** | `A` | `B` | `C` | `D` | `E` | `NULL` | `G` |

- Children of `C` (`i = 3`): Left = `2(3) = 6` (`NULL`), Right = `2(3)+1 = 7` (`G`).
- Parent of `G` (`i = 7`): `floor(7 / 2) = 3` (`C`).

### Advantages & Disadvantages
- **Advantages:** $O(1)$ parent/child access, **zero pointer overhead**, excellent CPU cache locality — **ideal for Complete Binary Trees and Binary Heaps!**
- **Disadvantages:** Fixed size (resizing costs $O(n)$), and **severe memory waste for skewed trees** — a right-skewed tree of height $h$ requires up to $2^{h+1} - 1$ array slots for just $h + 1$ nodes!

### Why This Works & Why Not
- **Why Binary Heaps ALWAYS use arrays (never pointers):** A Binary Heap is guaranteed to be a **Complete Binary Tree**, so there are **zero empty `NULL` holes** in the array — 100% dense memory with $O(1)$ parent jumps!

## 4. Written Exam Blueprint & Common Traps

1. **State both 1-based (`2i, 2i+1, i/2`) and 0-based (`2i+1, 2i+2, (i-1)/2`) formulas** clearly.
2. **Draw a small 6-node tree with one missing node** showing how `NULL` keeps the array indices valid.
3. **Common Trap:** Mixing 0-based root (`0`) with the 1-based formula `2 * i` (`2 * 0 = 0` loops onto itself!). Always match the formula to the starting index!
