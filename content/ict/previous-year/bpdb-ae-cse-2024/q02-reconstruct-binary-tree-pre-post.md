---
id: bpdb-2024-q2
title: Reconstruct Full Binary Tree From Pre-Order & Post-Order Traversals
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Tree Reconstruction
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "In a Full Binary Tree, pre[0] is always the root and pre[1] is always the root of the LEFT subtree. Locate pre[1] inside post[] -- everything up to and including it forms the Left subtree, and the remaining nodes before the root form the Right subtree.\nFor pre={1,2,4,8,9,5,3,6,7} & post={8,9,4,5,2,6,7,3,1}, root 1 splits into Left {2,4,8,9,5} and Right {3,6,7}, yielding a unique 9-node Full Binary Tree."
memoryHook: "Pre's 1st item is the Root; Pre's 2nd item is the Left Boss -- find that Left Boss in Post to chop the whole array cleanly into Left and Right subtrees!"
version: 1
tags:
  - binary-tree
  - tree-traversal
  - preorder
  - postorder
  - data-structures
  - bpdb
  - buet
  - written
---

## Problem Statement

Consider the two traversal arrays of a **Full Binary Tree**:
- `pre[]  = {1, 2, 4, 8, 9, 5, 3, 6, 7}`
- `post[] = {8, 9, 4, 5, 2, 6, 7, 3, 1}`

Reconstruct and draw the binary tree from these two arrays.

## Real-Life Story Analogy

Think of a company org chart where every manager has **either 0 or 2 direct reports** (a **Full Binary Tree**):
- **`pre[]` (Top-Down Roll Call: Boss -> Left Team -> Right Team):** The CEO (`1`) speaks first, immediately followed by the **Left VP (`2`)**, then everyone under the Left VP, and finally the Right VP (`3`) and their team.
- **`post[]` (Bottom-Up Sign-Off: Left Team -> Right Team -> Boss):** Everyone under the Left VP signs off first, ending with the **Left VP (`2`)** signing last for the left side!

So to slice the company into Left and Right divisions:
1. Grab the first name in `pre[]` -> that's the **Boss (`1`)**.
2. Grab the very next name in `pre[]` -> that's the **Left VP (`2`)**.
3. Find `2` inside `post[]` -> everyone from the start of `post[]` up through `2` (`{8, 9, 4, 5, 2}`) belongs to the **Left division**, and everyone left before the Boss (`{6, 7, 3}`) belongs to the **Right division**! Repeat recursively until only single employees (leaves) remain.

## Step-by-Step Recursive Reconstruction

### Step 1: Split Root `1`
- `pre  = [1, 2, 4, 8, 9, 5, 3, 6, 7]`
- `post = [8, 9, 4, 5, 2, 6, 7, 3, 1]`
- **Root = `1`** (`pre[0]` and `post[last]`).
- Next element in `pre` is **`2`** $\Rightarrow$ left child of `1`.
- Locate `2` in `post`: `[8, 9, 4, 5, 2]` (5 nodes) $\Rightarrow$ Left Subtree of `1` has `5` nodes!
- Partition:
  - **Left of `1`:** `pre = [2, 4, 8, 9, 5]`, `post = [8, 9, 4, 5, 2]`
  - **Right of `1`:** `pre = [3, 6, 7]`, `post = [6, 7, 3]`

### Step 2: Expand Left Subtree (Root `2`)
- **Root = `2`**, next in `pre` is **`4`** (left child of `2`).
- Locate `4` in `post`: `[8, 9, 4]` (3 nodes) $\Rightarrow$ Left Subtree of `2` has `3` nodes.
- Partition:
  - **Left of `2`:** `pre = [4, 8, 9]`, `post = [8, 9, 4]`
  - **Right of `2`:** `[5]` (single node $\Rightarrow$ **leaf `5`**!)

### Step 3: Expand Subtree of `4`
- **Root = `4`**, next in `pre` is **`8`** (left child of `4`).
- Locate `8` in `post`: `[8]` (1 node $\Rightarrow$ **leaf `8`**).
- Remaining right child of `4`: **`9`** (**leaf `9`**).

### Step 4: Expand Right Subtree (Root `3`)
- **Root = `3`**, `pre = [3, 6, 7]`, `post = [6, 7, 3]`.
- Next in `pre` is **`6`** $\Rightarrow$ locate `6` in `post`: `[6]` (**leaf `6`**).
- Remaining right child of `3`: **`7`** (**leaf `7`**).

## Final Reconstructed Full Binary Tree

```text
               1
             /   \
           2       3
          / \     / \
         4   5   6   7
        / \
       8   9
```

### Independent Traversal Verification (100% Match Check)
- **Pre-Order (`Root -> Left -> Right`):**
  `1 -> (2 -> (4 -> 8 -> 9) -> 5) -> (3 -> 6 -> 7)` = **`{1, 2, 4, 8, 9, 5, 3, 6, 7}`** (Exact match!)
- **Post-Order (`Left -> Right -> Root`):**
  `(((8 -> 9 -> 4) -> 5 -> 2) -> (6 -> 7 -> 3) -> 1)` = **`{8, 9, 4, 5, 2, 6, 7, 3, 1}`** (Exact match!)

## Written Exam Angle

- Show each recursive split explicitly (`Root`, `Left Subtree slice`, `Right Subtree slice`) before drawing the final tree diagram.
- Always perform a 10-second mental Pre-Order and Post-Order re-traversal on your drawn tree before moving on -- it catches flipped children instantly!

## Exam-Ready MCQ Traps

1. **Uniqueness Condition Trap:** Can `Pre-Order + Post-Order` uniquely reconstruct *any* binary tree? **NO!** It uniquely reconstructs ONLY a **Full Binary Tree** (every node has `0` or `2` children). For a general binary tree, if node `1` had only one child `2`, both "2 is left child" and "2 is right child" produce the identical `pre={1,2}` and `post={2,1}`!
2. **Always-Unique Pairs:** **`In-Order + Pre-Order`** and **`In-Order + Post-Order`** uniquely reconstruct **ANY** binary tree (assuming distinct node keys).
3. **Time Complexity:** Using a hash map to look up positions in `post[]` gives **$O(N)$** reconstruction time (linear scan takes $O(N^2)$).
