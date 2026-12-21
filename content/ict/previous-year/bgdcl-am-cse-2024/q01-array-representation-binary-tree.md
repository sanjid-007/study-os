---
id: bgdcl-2024-q1
title: Array Representation of a Binary Tree (0-Based & 1-Based Index Formulas + Diagram)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Trees, Binary Heaps & Array Mapping
itemType: written
category: previous-year
examSlug: bgdcl-am-cse-2024
examInstitute: BGDCL
examPost: Assistant Manager (CSE)
examYear: 2024
examDate: "2024-03-15"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "A binary tree can be flattened level-by-level (BFS order) into a 1D array with zero pointer overhead by computing child and parent indices algebraically.\nFor 0-based arrays (root at 0): Left = 2i + 1, Right = 2i + 2, Parent = floor((i - 1) / 2); for 1-based arrays (root at 1): Left = 2i, Right = 2i + 1, Parent = floor(i / 2) -- ideal for Complete Binary Trees/Heaps, but wasteful (up to 2^h - 1 slots) for skewed trees."
memoryHook: "Level-order numbering turns tree pointers into pure math: 0-based adds (+1, +2) after 2i; 1-based starts cleanly at (2i, 2i+1) -- missing nodes simply leave blank sentinel slots!"
version: 1
tags:
  - data-structures
  - binary-tree
  - array-representation
  - binary-heap
  - bgdcl
  - buet
  - written
---

## Problem Statement

How can a **binary tree** be represented using an **array**? Provide the index formulas (both **0-based** and **1-based**), a clear diagram, and discuss how missing nodes and space trade-offs are handled.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine seating a family tree inside a single straight cinema row instead of connecting chairs with strings (pointers). You assign seats strictly **top-to-bottom, left-to-right (level order)**:
- The grandparent (root) takes the front seat.
- Every parent sitting at seat `i` knows **instantly without looking up any address card** where their two children sit — just double your own seat number!
- What if one branch has no child? Simply leave that child's seat **reserved and empty** (`null` / `-1`) so every other relative's seat-number math stays 100% intact!

## Index Formulas (0-Based vs. 1-Based)

Store nodes level-by-level from left to right. Depending on whether the root sits at index `0` or index `1`, every parent-child jump takes **$O(1)$ time**:

| Relationship | **0-Based Indexing** (Root at `0` — C/Java/Python standard) | **1-Based Indexing** (Root at `1`, slot `0` unused) |
|---|---|---|
| **Root Node** | `index = 0` | `index = 1` |
| **Left Child of node `i`** | $2i + 1$ | $2i$ |
| **Right Child of node `i`** | $2i + 2$ | $2i + 1$ |
| **Parent of node `i`** | $\left\lfloor \dfrac{i - 1}{2} \right\rfloor \quad (i > 0)$ | $\left\lfloor \dfrac{i}{2} \right\rfloor \quad (i > 1)$ |

## Worked Diagram & Verification

Consider a 7-node complete binary tree with values `1, 2, 3, 4, 5, 6, 7`:

```text
                1              <-- Level 0
              /   \
             2     3           <-- Level 1
            / \   / \
           4   5 6   7         <-- Level 2
```

### 0-Based Array Representation
```text
Value :  [ 1 | 2 | 3 | 4 | 5 | 6 | 7 ]
Index :    0   1   2   3   4   5   6
```
- Check node `2` at `i = 1`:
  - Left child = `2(1) + 1 = 3` $\to$ `arr[3] = 4` ✓
  - Right child = `2(1) + 2 = 4` $\to$ `arr[4] = 5` ✓
  - Parent = `floor((1 - 1)/2) = 0` $\to$ `arr[0] = 1` ✓
- Check node `3` at `i = 2`:
  - Left child = `2(2) + 1 = 5` $\to$ `arr[5] = 6` ✓
  - Right child = `2(2) + 2 = 6` $\to$ `arr[6] = 7` ✓

### 1-Based Array Representation
```text
Value :  [ - | 1 | 2 | 3 | 4 | 5 | 6 | 7 ]
Index :    0   1   2   3   4   5   6   7
```
- Check node `3` at `i = 3`: Left = `2(3) = 6` (`arr[6] = 6`), Right = `2(3) + 1 = 7` (`arr[7] = 7`), Parent = `floor(3/2) = 1` (`arr[1] = 1`) ✓.

## Handling Missing Nodes (Incomplete Trees)

If a node lacks a left or right child, its reserved slot **cannot be skipped** — store a sentinel value (`NULL`, `-1`, or `INT_MIN`) or keep a companion Boolean `present[]` bitmap so child-index formulas remain valid for deeper nodes:

```text
      10
        \
         20           0-based array: [ 10 | NULL | 20 | NULL | NULL | NULL | 30 ]
           \          Index        :    0     1     2     3      4      5     6
            30
```

## Pros, Cons & When to Use It

- **Advantages:**
  - **Zero pointer memory overhead** (no `left`/`right` struct pointers needed).
  - **Cache-friendly contiguous RAM** and $O(1)$ parent/child navigation.
  - Perfect for **Complete Binary Trees**, **Binary Heaps (Priority Queues)**, and **Segment Trees** (zero wasted holes!).
- **Disadvantages:**
  - **Severe memory waste for skewed trees:** A right-skewed tree with just $h$ levels requires up to **$2^h - 1$** array slots (e.g., 20 nodes in a chain would need $2^{20} - 1 \approx 1\text{ million}$ slots!).
  - Fixed maximum array capacity (expensive resizing if the tree grows dynamically).

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** State **both** 0-based (`2i+1, 2i+2, (i-1)/2`) and 1-based (`2i, 2i+1, i/2`) formulas cleanly in a table, draw the 7-node tree + labeled array boxes, explain sentinel handling for missing children, and mention the $2^h - 1$ worst-case size for skewed trees.
- **Classic MCQ Trap:** Always check whether the question says *"root is stored at index `0`"* or *"index `1`"* before plugging `i` into `2i+1`! Mixing 0-based and 1-based formulas shifts every single child off by one slot.
