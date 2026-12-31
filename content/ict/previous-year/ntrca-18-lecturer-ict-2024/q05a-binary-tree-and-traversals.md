---
id: ntrca18-lec-2024-q5a
title: Binary Tree -- Definition & Tree Traversal Methods (Inorder, Preorder, Postorder)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Trees & Tree Traversals
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Binary Tree is a non-linear hierarchical data structure in which every node has AT MOST TWO children (0, 1, or 2), explicitly distinguished as the Left Child and the Right Child, starting from a single topmost Root node.\n2. Tree Traversal visits every node exactly once in a systematic order. The 3 depth-first recursive traversals differ strictly by WHEN the Root is visited: Preorder (Root -> Left -> Right), Inorder (Left -> Root -> Right), and Postorder (Left -> Right -> Root).\n3. On the sample tree (1 -> left 2, right 3; 2 -> left 4, right 5): Inorder = 4, 2, 5, 1, 3 | Preorder = 1, 2, 4, 5, 3 | Postorder = 4, 5, 2, 3, 1. All 3 run in O(n) time."
memoryHook: "Look at the prefix of the name to know WHEN you visit the Root (Left ALWAYS goes before Right!): PRE-order = Root FIRST (Root-L-R); IN-order = Root IN the middle (L-Root-R); POST-order = Root LAST (L-R-Root)!"
version: 1
tags:
  - binary-tree
  - tree-traversal
  - inorder
  - preorder
  - postorder
  - data-structures
  - ntrca
  - written
---

## Problem Statement

What is a **Binary Tree**? Discuss the three standard **Binary Tree Traversal methods** (**Inorder**, **Preorder**, and **Postorder**) with a labeled tree diagram and step-by-step outputs.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: A Family Decision Tree Where Every Manager Leads at Most Two People.**
Imagine a small company starting with **1 Director** at the very top (`Node 1`). By strict company policy, every person in the building can directly supervise **at most 2 assistants** — one sitting on their **Left** desk and one sitting on their **Right** desk (or just 1 assistant, or 0 assistants if they are on the front line!). That neat branching hierarchy is a **Binary Tree**.

**Scene 2: Three Ways an Auditor Can Visit Every Employee Exactly Once.**
Suppose an auditor walks through the whole company starting at the Director (`1`), always visiting the **Left branch before the Right branch**. The auditor only has to pick **when** to stamp each boss's clipboard — **Before**, **Between**, or **After** visiting their assistants:
- **Stamp BEFORE (`Preorder`):** Say hello to the boss first, then tour their whole Left team, then their Right team. *(Great for copying/cloning the exact company chart top-down!)*
- **Stamp IN-BETWEEN (`Inorder`):** Tour the Left team first, stop by the boss's desk in the middle, then tour the Right team. *(On a sorted search tree, this magically lists everyone in exact sorted order!)*
- **Stamp AFTER (`Postorder`):** Tour the Left team and Right team completely first, and only stamp the boss's sheet last! *(Great for shutting down or deleting folders — empty the sub-teams before closing the boss's office!)*

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Data Structures Term & What It Does |
|---|---|
| Topmost Director (`Node 1`) | **Root Node:** Unique top node with no parent |
| Front-line workers with zero assistants (`4, 5, 3`) | **Leaf Nodes (External Nodes):** Nodes with `0` children |
| Strict "at most 2 assistants (Left & Right)" rule | **Binary Tree:** Hierarchical tree where every node has degree $\le 2$ (ordered Left & Right subtrees) |
| Visiting every office systematically once | **Tree Traversal:** Visiting all $n$ nodes in $O(n)$ time without missing or repeating any node |
| Stamp BEFORE (`Root -> Left -> Right`) | **Preorder Traversal:** Root visited first |
| Stamp IN-BETWEEN (`Left -> Root -> Right`) | **Inorder Traversal:** Root visited between Left and Right subtrees |
| Stamp AFTER (`Left -> Right -> Root`) | **Postorder Traversal:** Root visited last |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of a Binary Tree

A **Binary Tree** is a finite, non-linear hierarchical data structure that is either **empty** or consists of a distinguished **Root node** together with two disjoint binary trees called the **Left Subtree** and the **Right Subtree**. Every node has **at most 2 children** (`0`, `1`, or `2`).
- Maximum nodes at level $i$ (root at level `0`): $2^i$.
- Maximum total nodes in a binary tree of height $h$ (root height `0`): $2^{h+1} - 1$.

### Sample Binary Tree Used for All Three Traversals

```text
          1          <-- Root (Level 0)
        /   \
       2     3       <-- Level 1 (3 is a Leaf)
      / \
     4   5           <-- Level 2 (4 and 5 are Leaves)
```

---

### The Three Standard Depth-First Traversal Methods

*(Note: Notice that **Left** is ALWAYS visited before **Right** in all three standard traversals! Only the position of **Root** moves!)*

#### 1. Inorder Traversal (`Left -> Root -> Right`)
- **Recursive Rule:**
  1. Recursively traverse the **Left** subtree.
  2. Visit/print the **Root** node.
  3. Recursively traverse the **Right** subtree.
- **Step-by-Step Trace on Sample Tree:**
  - Start at `1` -> go Left to `2` -> go Left to `4` (no left child) -> print **`4`** -> back to `2`, print **`2`** -> go Right to `5`, print **`5`** -> back to `1`, print **`1`** -> go Right to `3`, print **`3`**.
- **Inorder Output:** **`4, 2, 5, 1, 3`**
- **Key Use:** Produces **sorted ascending order** when applied to a **Binary Search Tree (BST)**!

#### 2. Preorder Traversal (`Root -> Left -> Right`)
- **Recursive Rule:**
  1. Visit/print the **Root** node.
  2. Recursively traverse the **Left** subtree.
  3. Recursively traverse the **Right** subtree.
- **Step-by-Step Trace on Sample Tree:**
  - Start at `1` -> print **`1`** -> go Left to `2`, print **`2`** -> go Left to `4`, print **`4`** -> go Right of `2` to `5`, print **`5`** -> go Right of `1` to `3`, print **`3`**.
- **Preorder Output:** **`1, 2, 4, 5, 3`**
- **Key Use:** Cloning/serializing a tree structure, and generating **Prefix (Polish) expressions** from expression trees!

#### 3. Postorder Traversal (`Left -> Right -> Root`)
- **Recursive Rule:**
  1. Recursively traverse the **Left** subtree.
  2. Recursively traverse the **Right** subtree.
  3. Visit/print the **Root** node.
- **Step-by-Step Trace on Sample Tree:**
  - Start at `1` -> go Left to `2` -> go Left to `4`, print **`4`** -> go Right of `2` to `5`, print **`5`** -> back to `2`, print **`2`** -> go Right of `1` to `3`, print **`3`** -> finally back to `1`, print **`1`**.
- **Postorder Output:** **`4, 5, 2, 3, 1`**
- **Key Use:** Safely **deleting/freeing a tree** from memory (children freed before parent!) and generating **Postfix (Reverse Polish) expressions**!

### Summary Comparison Table (Including Optional Level-Order)

| Traversal Method | Visit Order | Sample Tree Output | Time / Space Complexity | Primary Practical Application |
|---|---|---|---|---|
| **Inorder** | `Left -> Root -> Right` | `4, 2, 5, 1, 3` | $O(n)$ time / $O(h)$ stack | Sorted output from a BST |
| **Preorder** | `Root -> Left -> Right` | `1, 2, 4, 5, 3` | $O(n)$ time / $O(h)$ stack | Tree cloning, Prefix notation |
| **Postorder** | `Left -> Right -> Root` | `4, 5, 2, 3, 1` | $O(n)$ time / $O(h)$ stack | Tree deletion, Postfix notation |
| **Level-Order (BFS)** *(bonus)* | Level by level (Queue) | `1, 2, 3, 4, 5` | $O(n)$ time / $O(w)$ queue | Shortest path / level printing |

### Clean Recursive C Functions

```c
void inorder(struct Node *root) {
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void preorder(struct Node *root) {
    if (root == NULL) return;
    printf("%d ", root->data);
    preorder(root->left);
    preorder(root->right);
}

void postorder(struct Node *root) {
    if (root == NULL) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->data);
}
```

### Why This Works & Why Not

- **Why a single traversal alone cannot uniquely rebuild an arbitrary binary tree:** Two different shaped binary trees can produce the exact same Inorder sequence (e.g., `1->right->2` and `2->left->1` both have Inorder `1, 2`). You need **Inorder + Preorder** (or **Inorder + Postorder**) together to uniquely reconstruct any binary tree!
- **Why recursive space complexity is $O(h)$ (not always $O(\log n)$):** For a balanced tree, height $h = O(\log n)$, so the recursion stack uses tiny memory. For a completely skewed (chain-like) tree, $h = n$, so recursion stack space grows to $O(n)$!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Define Binary Tree** cleanly ("at most 2 children: Left and Right", mention Root & Leaf nodes).
2. **Draw one clear 5-node sample tree** (`1 -> 2, 3` and `2 -> 4, 5`).
3. **Explain all 3 traversal methods (Inorder, Preorder, Postorder)** with:
   - Exact 3-step visit rule (`L-Root-R`, `Root-L-R`, `L-R-Root`)
   - Exact output on your drawn tree (`4,2,5,1,3` | `1,2,4,5,3` | `4,5,2,3,1`)
   - Optional 3-line recursive pseudocode/C snippet + 1 application each (BST sorting, Prefix, Postfix)!

### High-Yield Exam Traps
1. **Saying a Binary Tree Node Must Have *Exactly* 2 Children:** **Wrong!** Every node in a Binary Tree has **at most 2 children** (`0`, `1`, or `2`). A tree where every internal node has *exactly* 2 children is specifically called a **Full / Proper / Strict Binary Tree**.
2. **Confusing Inorder With Level-Order:** Level-Order (`1, 2, 3, 4, 5`) goes row by row using a Queue; Inorder (`4, 2, 5, 1, 3`) goes deep Left first using recursion/Stack!
3. **Getting Postorder Root Placement Wrong:** Remember `Postorder` ALWAYS prints the overall **Root (`1`) very LAST**, while `Preorder` ALWAYS prints the overall **Root (`1`) very FIRST** — instant sanity check!
