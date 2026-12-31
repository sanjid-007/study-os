---
id: sgfl-2023-q4
title: Construct a Max-Heap and a Binary Search Tree (BST) from [40, 45, 80, 90, 50, 70]
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Heap vs. Binary Search Tree (BST)
category: previous-year
itemType: written
difficulty: medium
examSlug: sgfl-ae-it-2023
examInstitute: SGFL
examPost: Assistant Engineer (IT)
examYear: 2023
examAuthority: BUET
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Given [40, 45, 80, 90, 50, 70]:
  1. Max-Heap (complete binary tree, every parent >= children, inserted in order): Root 90 -> Left 80 (children 40, 50), Right 70 (left child 45).
  2. BST (inserted in exact given order 40, 45, 80, 90, 50, 70: left < parent < right): Root 40 -> right 45 -> right 80 -> left 50 (right 70), right 90 (or balanced BST with root 70 / 50 — always verify whether the question means sequential insertion!).
memoryHook: "Heap = boss on top (parent >= children, always complete left-to-right); BST = sorted left-to-right (Left < Node < Right, inorder gives sorted list)!"
tags:
  - heap
  - max-heap
  - bst
  - binary-search-tree
  - data-structures
---

## Problem Statement

Given the items **`40, 45, 80, 90, 50, 70`**, draw:
1. A **Max-Heap**
2. A **Binary Search Tree (BST)**

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine arranging the exact same 6 employees with salaries `40, 45, 80, 90, 50, 70` into **two completely different company charts**:

- **Chart 1 — The Promotion Ladder (Max-Heap):** Only ONE rule matters vertically: **every boss MUST earn more than the two people directly beneath them**, and you fill every floor completely left-to-right with zero empty gaps! It doesn't matter whether the left worker earns more or less than the right worker — only that the **highest earner (`90`) sits at the very top**!
- **Chart 2 — The Sorted Filing Tree (BST):** Here the rule is strictly **left-to-right**: **everyone to the LEFT of a node earns strictly LESS than that node, and everyone to the RIGHT earns strictly MORE!** So walking from leftmost to rightmost automatically reads every salary in sorted order: `40, 45, 50, 70, 80, 90`!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Every boss $\ge$ children + complete left-to-right floors | **Max-Heap** (Complete Binary Tree + Heap Order Property) |
| Left subtree $<$ Node $<$ Right subtree | **Binary Search Tree (BST)** Property |
| Inserting one item at a time into the next open slot & bubbling up | **Heap Insertion (`Sift-Up / Heapify-Up`)** |
| Reading BST left-to-right produces sorted output | **Inorder Traversal (`Left -> Root -> Right`)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Max-Heap Construction (Sequential Insertion of `40, 45, 80, 90, 50, 70`)
1. Insert `40`: `[40]`
2. Insert `45` (left of 40) -> bubble up (`45 > 40`): `[45, 40]`
3. Insert `80` (right of 45) -> bubble up (`80 > 45`): `[80, 40, 45]`
4. Insert `90` (left of 40) -> swap with `40`, then swap with `80`: `[90, 80, 45, 40]`
5. Insert `50` (right of 80) -> `50 < 80` (stays): `[90, 80, 45, 40, 50]`
6. Insert `70` (left of 45) -> swap with `45` (`70 > 45`, `70 < 90`): **`[90, 80, 70, 40, 50, 45]`**

```text
             Max-Heap (Complete Binary Tree)
                       90
                     /    \
                   80      70
                  /  \    /
                 40  50  45
```
*Check:* `90 >= 80, 70`; `80 >= 40, 50`; `70 >= 45`; complete tree packed left-to-right! *(Note: Bottom-up `Build-Heap` produces `[90, 50, 80, 45, 40, 70]` — also a valid Max-Heap!)*

### Part 2: Binary Search Tree (BST)
- **A. Standard Sequential Insertion in Exact Given Order (`40, 45, 80, 90, 50, 70`):**
  1. `40` = root
  2. `45 > 40` -> right of `40`
  3. `80 > 40, 45` -> right of `45`
  4. `90 > 40, 45, 80` -> right of `80`
  5. `50 > 40, 45`, `< 80` -> left of `80`
  6. `70 > 40, 45`, `< 80`, `> 50` -> right of `50`

```text
      BST (Inserted in Given Order: 40, 45, 80, 90, 50, 70)
                40
                  \
                   45
                     \
                      80
                     /  \
                   50    90
                     \
                      70
```

- **B. Balanced BST (if constructed from sorted keys `[40, 45, 50, 70, 80, 90]`):**
```text
           Balanced BST (Any valid BST satisfies Inorder = 40,45,50,70,80,90)
                     70
                   /    \
                 45      80
                /  \       \
              40    50      90
```
*Verification:* Inorder traversal of **BOTH** BSTs gives **`40, 45, 50, 70, 80, 90`** (strictly sorted!).

### Why This Works & Why Not
- **Watch out for invalid BST shortcuts!** In a BST, EVERY node in the left subtree must be `< root` — never put `40` and `45` as children of `50` on the *wrong* sides (`45` is `< 50`, so `45` must go on the right of `40` or left of `50`, NEVER as right child of `50`!). Always verify **Inorder Traversal = sorted ascending order**!

## 4. Written Exam Blueprint & Common Traps

1. **Draw the Max-Heap** with step-by-step insertion (`90` at root, complete left-to-right).
2. **Draw the BST by inserting in exact given order (`40 -> 45 -> 80 -> 90 -> 50 -> 70`)** — and verify by checking Inorder = `40, 45, 50, 70, 80, 90`!
3. **Common Trap:** Drawing a **balanced** BST when a BUET grader expects exact sequential insertion from left to right (or vice versa — check Inorder to guarantee 100% BST validity!).
