---
id: bapex-2023-q6
title: BFS (Level-Order) and DFS (Preorder, Inorder, Postorder) Traversals of a Binary Tree
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Tree Traversals (BFS & DFS)
itemType: written
category: previous-year
examSlug: bapex-agm-ict-2023
examInstitute: BAPEX
examPost: Assistant General Manager (ICT)
examYear: 2023
examDate: "2023-01-20"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. Given binary tree: root 1 with left child 2 and right child 3; node 2 has left child 4 and right child 5.\n2. BFS (Level-Order, using a Queue) visits floor by floor from top to bottom, left to right: 1, 2, 3, 4, 5.\n3. DFS (using Recursion/Stack) has three orders: Preorder (Root-L-R) = 1, 2, 4, 5, 3; Inorder (L-Root-R) = 4, 2, 5, 1, 3; Postorder (L-R-Root) = 4, 5, 2, 3, 1."
memoryHook: "BFS inspects a 3-story house floor by floor (1 -> 2,3 -> 4,5), while DFS dives straight down the left staircase first—writing each room number on entry (Pre), in the middle (In), or on exit (Post)!"
version: 1
tags:
  - data-structures
  - binary-tree
  - bfs
  - dfs
  - preorder
  - inorder
  - postorder
  - bapex
  - buet
  - written
---

## Problem Statement

What are the **BFS** (Breadth-First Search) and **DFS** (Depth-First Search) traversal orders for the following binary tree?

```text
          (1)
         /   \
       (2)   (3)
      /   \
    (4)   (5)
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Ways to Inspect a 3-Floor Treehouse:** Imagine a quirky 3-floor treehouse with `5` numbered rooms:
- **Floor 0 (Top):** Room `1`
- **Floor 1 (Middle):** Room `2` (left) and Room `3` (right)
- **Floor 2 (Bottom):** Room `4` (under `2`, left) and Room `5` (under `2`, right)

Two inspectors arrive to check all `5` rooms, each using a completely different walking style:

**Scene 2 -- Inspector Breadth (Floor by Floor):** Inspector Breadth hates climbing down before finishing the current floor.
- Floor 0: visits **`1`**
- Floor 1 (left to right): visits **`2`**, then **`3`**
- Floor 2 (left to right): visits **`4`**, then **`5`**
Her final checklist reads: **`1, 2, 3, 4, 5`**.

**Scene 3 -- Inspector Depth (Dive Deep First, Three Checklist Styles):** Inspector Depth always dives straight down the leftmost ladder as deep as possible before backing up to check the right side. Depending on *when* he writes a room's number down, he gets three classic lists:
1. **Write immediately on entering a room ("Before"):** Enter `1` -> dive left to `2` -> dive left to `4` -> back up, dive right to `5` -> back to top, dive right to `3` $\implies$ **`1, 2, 4, 5, 3`**.
2. **Write AFTER checking its left room, BEFORE checking its right room ("Between"):** Go all the way left to `4`, back up and write `2`, check right `5`, back to top and write `1`, then check right `3` $\implies$ **`4, 2, 5, 1, 3`**.
3. **Write ONLY when leaving a room for the last time ("After"):** Finish `4`, finish `5`, leave `2`, finish `3`, leave `1` last $\implies$ **`4, 5, 2, 3, 1`**.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Floor-by-floor left-to-right inspection | **BFS (Breadth-First / Level-Order Traversal)** — implemented with a **Queue (FIFO)**. |
| Diving down left branches before backtracking | **DFS (Depth-First Traversal)** — implemented with **Recursion / Call Stack (LIFO)**. |
| Writing room number on entry (`Root -> Left -> Right`) | **Preorder Traversal** (`1, 2, 4, 5, 3`). |
| Writing room number between children (`Left -> Root -> Right`) | **Inorder Traversal** (`4, 2, 5, 1, 3`). |
| Writing room number on final exit (`Left -> Right -> Root`) | **Postorder Traversal** (`4, 5, 2, 3, 1`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Breadth-First Search (BFS / Level-Order Traversal)

BFS uses a **Queue** (enqueue children left-to-right as each node is dequeued):

| Step | Queue (Front $\rightarrow$ Back) | Dequeued / Visited | Enqueued Children |
|---|---|---|---|
| 1 | `[1]` | **`1`** | `2, 3` |
| 2 | `[2, 3]` | **`2`** | `4, 5` |
| 3 | `[3, 4, 5]` | **`3`** | *(none)* |
| 4 | `[4, 5]` | **`4`** | *(none)* |
| 5 | `[5]` | **`5`** | *(none)* |

- **Standard BFS Order (Left-to-Right):** **`1, 2, 3, 4, 5`**
- *(Note: If arbitrary sibling order is allowed at each level, `1 2 3 5 4`, `1 3 2 4 5`, or `1 3 2 5 4` are also valid level-order visits, though left-to-right `1, 2, 3, 4, 5` is the universal standard.)*

### 2. Depth-First Search (DFS Traversals)

| DFS Variant | Visit Rule | Step-by-Step Expansion | Final Output |
|---|---|---|---|
| **Preorder** | `Root -> Left -> Right` | `1`, Pre(`2`), Pre(`3`) = `1`, (`2, 4, 5`), `3` | **`1, 2, 4, 5, 3`** |
| **Inorder** | `Left -> Root -> Right` | In(`2`), `1`, In(`3`) = (`4, 2, 5`), `1`, `3` | **`4, 2, 5, 1, 3`** |
| **Postorder** | `Left -> Right -> Root` | Post(`2`), Post(`3`), `1` = (`4, 5, 2`), `3`, `1` | **`4, 5, 2, 3, 1`** |

### Complexity Comparison

- **Time Complexity (both BFS & DFS):** $O(n)$, since every node is visited exactly once ($n = 5$).
- **Space Complexity:**
  - **BFS:** $O(w)$ where $w$ is the maximum width of the tree (up to $O(n)$ for the bottom level of a full binary tree).
  - **DFS:** $O(h)$ where $h$ is the height of the tree ($O(\log n)$ for balanced trees, $O(n)$ for skewed trees).

### Why This Works & Why Not

- **Why each DFS order exists in real software:**
  - **Preorder** (`1, 2, 4, 5, 3`) visits parents before children—ideal for **copying/cloning a tree** or printing a folder hierarchy.
  - **Inorder** (`4, 2, 5, 1, 3`) outputs keys in **sorted ascending order** on any Binary Search Tree (BST).
  - **Postorder** (`4, 5, 2, 3, 1`) visits children before parents—ideal for **deleting/freeing a tree** from memory or evaluating expression trees safely!
- **Why BFS uses a Queue while DFS uses a Stack:** A Queue's FIFO order holds all nodes on level $k$ ahead of level $k+1$, forcing level-by-level exploration; a Stack's LIFO order immediately explores the most recently discovered child, diving straight to the leaves.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State **BFS (Level-Order Traversal):** `1, 2, 3, 4, 5` (mentioning it uses a Queue).
2. State all three **DFS Traversals** explicitly with their rules:
   - **Preorder (Root–Left–Right):** `1, 2, 4, 5, 3`
   - **Inorder (Left–Root–Right):** `4, 2, 5, 1, 3`
   - **Postorder (Left–Right–Root):** `4, 5, 2, 3, 1`
3. Note $O(n)$ time complexity for both BFS and DFS.

### High-Yield Exam Traps
1. **Writing Only One DFS Order:** Always list all three—Preorder, Inorder, and Postorder—because examiners expect all three under "DFS for a Binary Tree".
2. **Swapping `2` and `3` in Postorder:** Remember node `2` is finished *after* `4` and `5` (`4, 5, 2`), and only then do we visit the right subtree `3` before finally outputting root `1` (`4, 5, 2, 3, 1`).
3. **Mixing Up Pre/In/Post Naming:** The prefix (`Pre`, `In`, `Post`) ALWAYS refers to the position of the **Root** (`Pre` = Root first, `In` = Root in middle, `Post` = Root last), while Left ALWAYS comes before Right!
