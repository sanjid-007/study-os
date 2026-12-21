---
id: bcs45-cse-q21e
title: Reconstruct Binary Tree & Find Post-Order From In-Order (dbeafcg) and Pre-Order (abdecfg)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Tree Reconstruction & Depth-First Traversals
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. Pre-order (Root-Left-Right) always reveals the subtree root first ('a'); In-order (Left-Root-Right) slices around 'a' into Left = dbe and Right = fcg.\n2. Recursively: Left subtree (pre=bde, in=dbe) gives root 'b' with children d, e; Right subtree (pre=cfg, in=fcg) gives root 'c' with children f, g.\n3. Post-order traversal (Left-Right-Root) of the reconstructed perfect binary tree is: debfgca."
memoryHook: "Pre-order points out the boss first (Root-Left-Right), and In-order acts like a knife slicing everyone left and right of that boss (Left-Root-Right) -- then read bottom-up Left-Right-Root to get debfgca!"
version: 1
tags:
  - data-structures
  - binary-tree
  - tree-traversal
  - postorder
  - preorder
  - inorder
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Suppose that the in-order and pre-order traversals of a binary tree are `dbeafcg` and `abdecfg` respectively. What will be the post-order traversal of the binary tree?

## Story Analogy: Two Photo Albums of One Family Tree

Imagine reconstructing an exact family tree from two group photos with strict posing rules:

- **Pre-order Album (`Root -> Left -> Right`):** Always puts the **parent standing first on the far left**, followed by the left branch, then the right branch. So the first person in any slice is **guaranteed to be the boss (root)**!
- **In-order Album (`Left -> Root -> Right`):** Always puts the **parent standing right in the middle** separating the left branch from the right branch. Once Pre-order tells you *who the boss is*, locate that boss in the In-order photo — everyone standing to their left belongs to the **Left Subtree**, and everyone to their right belongs to the **Right Subtree**!

Repeat that simple 2-step trick on each smaller group until every leaf drops into place, then read **Post-order (`Left -> Right -> Root`)**!

## Step-by-Step Tree Reconstruction

Given:
- **In-order (`Left - Root - Right`):** `d b e a f c g`
- **Pre-order (`Root - Left - Right`):** `a b d e c f g`

### Step 1: Identify the Global Root
- The first character of Pre-order (`abdecfg`) is **`a`** -> **`a` is the root**.
- Locate `a` inside In-order (`d b e | a | f c g`):
  - **Left Subtree In-order:** `d b e` (3 nodes)
  - **Right Subtree In-order:** `f c g` (3 nodes)
- Split the remaining Pre-order (`b d e c f g`) by those exact sizes (3 left, 3 right):
  - **Left Subtree Pre-order:** `b d e`
  - **Right Subtree Pre-order:** `c f g`

### Step 2: Reconstruct the Left Subtree (`a`'s Left Child)
- Pre-order = `b d e`, In-order = `d b e`.
- First character of Pre-order is **`b`** -> **`b` is the root of the left subtree**.
- Split In-order `d | b | e` around `b`:
  - Left child of `b`: **`d`** (single node / leaf)
  - Right child of `b`: **`e`** (single node / leaf)

### Step 3: Reconstruct the Right Subtree (`a`'s Right Child)
- Pre-order = `c f g`, In-order = `f c g`.
- First character of Pre-order is **`c`** -> **`c` is the root of the right subtree**.
- Split In-order `f | c | g` around `c`:
  - Left child of `c`: **`f`** (single node / leaf)
  - Right child of `c`: **`g`** (single node / leaf)

### Reconstructed Binary Tree

```text
                a
              /   \
             b     c
            / \   / \
           d   e f   g
```

## Computing & Verifying the Post-Order Traversal

**Post-order Rule:** Visit **Left Subtree** -> Visit **Right Subtree** -> Visit **Root**.

1. Left subtree of `a` (rooted at `b`):
   - Left (`d`) -> Right (`e`) -> Root (`b`) = **`d e b`**
2. Right subtree of `a` (rooted at `c`):
   - Left (`f`) -> Right (`g`) -> Root (`c`) = **`f g c`**
3. Root of whole tree: **`a`**

Combining all three parts:

$$\text{Post-order Traversal} = \mathbf{debfgca}$$

### Mandatory Double-Check Against All Three Traversals
- **In-order (`L-Root-R`):** `(d b e) a (f c g)` = `dbeafcg` (Exact match!)
- **Pre-order (`Root-L-R`):** `a (b d e) (c f g)` = `abdecfg` (Exact match!)
- **Post-order (`L-R-Root`):** `(d e b) (f g c) a` = **`debfgca`** (100% verified!)

## Written Exam Angle (How to Score Full Marks)

- **Show the recursive splits explicitly** (`d b e | a | f c g`, then `d | b | e` and `f | c | g`), draw the clean 7-node binary tree diagram, and underline the final string **`debfgca`**.
- **Never skip the reverse sanity check:** Re-read your drawn tree in Pre-order and In-order — takes 5 seconds and guarantees 100% accuracy!

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Which Pairs Uniquely Reconstruct a Binary Tree?):**
  - **In-order + Pre-order** -> **YES**, unique binary tree.
  - **In-order + Post-order** -> **YES**, unique binary tree (read Post-order from **right to left** to find each root!).
  - **Pre-order + Post-order ONLY** -> **NO!** Cannot uniquely reconstruct an arbitrary binary tree (a node with 1 child could be either left or right). It becomes unique **only if** the tree is guaranteed to be a **full (strict) binary tree** (every node has 0 or 2 children).
- **MCQ Trap #2 (Binary Search Tree Shortcut):** If the tree is a **BST**, Pre-order alone (or Post-order alone) IS enough — because sorting the nodes automatically gives you the **In-order** traversal!
