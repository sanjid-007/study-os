---
id: pgcb-2024-q9
title: Binary Search Tree (BST) Insertion, Post-Order Traversal & Deleting Node 70
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Search Trees (BST)
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "Inserting [50, 30, 70, 20, 40, 60, 80] builds a balanced 7-node BST rooted at 50, whose Post-Order traversal (Left -> Right -> Root) is: 20, 40, 30, 60, 80, 70, 50.\nDeleting node 70 (which has TWO children: 60 and 80) replaces 70 with its In-Order Successor (80 -- smallest node in 70's right subtree) and removes the old leaf 80, yielding updated Post-Order: 20, 40, 30, 60, 80, 50."
memoryHook: "BST rule is Left < Root < Right; deleting a 2-child node promotes its In-Order Successor (smallest key in its right subtree) -- here 80 steps cleanly into 70's throne!"
version: 1
tags:
  - bst
  - binary-search-tree
  - post-order
  - tree-deletion
  - data-structures
  - pgcb
  - buet
  - written
---

## Problem Statement

1. Insert the sequence **`50, 30, 70, 20, 40, 60, 80`** into an initially empty **Binary Search Tree (BST)** and draw the resulting tree.
2. Write its **Post-Order traversal**.
3. **Delete node `70`** from the BST, redraw the valid BST after deletion, and write the **updated Post-Order traversal**.

## Real-Life Story Analogy

Think of a **Binary Search Tree** like a strictly sorted family company where every manager obeys one ironclad rule:
- Anyone with a **smaller badge number** works on your **Left**; anyone with a **larger badge number** works on your **Right**.

Now suppose Director **`#70`** retires, leaving **two** deputies below them (`#60` on the left and `#80` on the right). Who can step into `#70`'s chair without breaking the "Left < Boss < Right" rule?
- Only the **very next higher badge number** from the right team (**In-Order Successor = `#80`**) -- or symmetrically, the very next lower badge number from the left team (**In-Order Predecessor = `#60`**)! Promoting **`#80`** keeps `#60 < #80` cleanly on the left and `#50 < #80` cleanly on the right of `#50`!

## Step 1: Build the BST From `50, 30, 70, 20, 40, 60, 80`

Insert each key starting from the root using **Left `<` Node `<` Right**:
- `50` -> becomes Root
- `30 < 50` -> Left child of `50`
- `70 > 50` -> Right child of `50`
- `20 < 50`, `20 < 30` -> Left child of `30`
- `40 < 50`, `40 > 30` -> Right child of `30`
- `60 > 50`, `60 < 70` -> Left child of `70`
- `80 > 50`, `80 > 70` -> Right child of `70`

```text
               50
             /    \
           30      70
          /  \    /  \
         20  40  60  80
```

## Step 2: Post-Order Traversal (`Left -> Right -> Root`)

- Left subtree of `50` (rooted at `30`): `20, 40, 30`
- Right subtree of `50` (rooted at `70`): `60, 80, 70`
- Root: `50`

**Initial Post-Order Traversal:** **`20, 40, 30, 60, 80, 70, 50`**

## Step 3: Delete Node `70` (2-Child Deletion Case)

Node `70` has **two children** (`60` and `80`). Under standard BST deletion:
1. Find the **In-Order Successor** of `70` = the **minimum node in `70`'s right subtree** = **`80`**.
2. Copy `80` into `70`'s position.
3. Delete the original leaf node `80`.

```text
               50
             /    \
           30      80
          /  \    /
         20  40  60
```

**BST Validity Cross-Check (In-Order Traversal must be strictly sorted):**
`20 < 30 < 40 < 50 < 60 < 80` -> **100% Valid BST!**

## Step 4: Updated Post-Order Traversal (`Left -> Right -> Root`)

- Left subtree of `50` (rooted at `30`): `20, 40, 30`
- Right subtree of `50` (rooted at `80`, left child `60`, no right child): `60, 80`
- Root: `50`

**Updated Post-Order Traversal:** **`20, 40, 30, 60, 80, 50`**

*(Note: Promoting the **In-Order Predecessor `60`** instead is also mathematically valid in BST deletion -- `60` becomes root of the right subtree with right child `80`, giving post-order `20, 40, 30, 80, 60, 50`. Standard textbook convention prefers the In-Order Successor `80`.)*

## Summary of All 3 BST Deletion Cases

| Case | Children of Target Node | Action |
|---|---|---|
| **Case 1 (Leaf)** | `0` children | Simply remove the node directly |
| **Case 2 (One Child)** | `1` child | Bypass the node -- link its parent directly to its single child |
| **Case 3 (Two Children)** | `2` children | Replace value with **In-Order Successor** (leftmost in right subtree) or **In-Order Predecessor** (rightmost in left subtree), then delete that successor/predecessor node |

## Written Exam Angle

- Show **both tree diagrams** (Before Deletion and After Deletion), explicitly state **"Node 70 has two children -> replace with In-Order Successor (80)"**, and highlight both Post-Order output sequences cleanly.

## Exam-Ready MCQ Traps

1. **In-Order Traversal Property:** An **In-Order** (`Left -> Root -> Right`) traversal of ANY valid BST ALWAYS outputs keys in **strictly sorted ascending order** (`20, 30, 40, 50, 60, 70, 80`).
2. **Deletion Complexity:** Average time for BST search, insert, and delete is **$O(\log n)$**, but worst-case (skewed tree from inserting sorted input like `10, 20, 30, 40, 50`) degrades to **$O(n)$**!
3. **Successor Can Have At Most 1 Child:** The In-Order Successor (leftmost node in the right subtree) NEVER has a left child -- so deleting the original successor node ALWAYS reduces cleanly to Case 1 or Case 2!
