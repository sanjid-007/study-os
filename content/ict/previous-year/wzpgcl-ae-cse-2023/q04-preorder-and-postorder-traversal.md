---
id: wzpgcl-2023-q4
title: Pre-order and Post-order Binary Tree Traversal with Worked Example
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Tree Traversals
itemType: written
category: previous-year
difficulty: easy
examSlug: wzpgcl-ae-cse-2023
examInstitute: WZPGCL
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-05-27"
examAuthority: WZPGCL
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Pre-order traversal follows Root -> Left -> Right (visit parent BEFORE children); Post-order follows Left -> Right -> Root (visit parent AFTER both children).\n2. For the 7-node tree A(B(D, E), C(F, G)): Pre-order = A -> B -> D -> E -> C -> F -> G; Post-order = D -> E -> B -> F -> G -> C -> A.\n3. Both run in O(n) time and O(h) recursion stack space; Pre-order is used to clone/serialize trees & prefix expressions, while Post-order safely deletes trees bottom-up & evaluates postfix expressions."
memoryHook: "'Pre' means Parent goes FIRST (Root-Left-Right, like checking in at the gate before touring wings); 'Post' means Parent goes LAST (Left-Right-Root, like locking the front gate ONLY after clearing both wings!)"
tags:
  - tree-traversal
  - preorder
  - postorder
  - binary-tree
  - recursion
  - data-structures
  - wzpgcl
  - written
---

## Problem Statement

What are **Pre-order** and **Post-order** binary tree traversals? Explain both with recursive algorithms, a worked tree diagram trace, and practical applications.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Opening vs. Closing a Branching Museum:** Imagine a museum manager named Rahim walks through a small symmetrical museum shaped like a branching hall:
- At the entrance sits **Main Hall `A`**.
- To its left is **West Wing `B`** (leading to rooms `D` and `E`).
- To its right is **East Wing `C`** (leading to rooms `F` and `G`).

**Scene 2 -- Morning Opening Routine (Parent FIRST -> Pre-order):** In the morning, Rahim MUST unlock a hallway **before** stepping into the rooms branching off it!
1. Unlock Main Hall **`A`**,
2. Step left into West Wing **`B`** -> unlock **`D`**, then **`E`**,
3. Step right into East Wing **`C`** -> unlock **`F`**, then **`G`**.
Exact morning checklist: **`A -> B -> D -> E -> C -> F -> G`**!

**Scene 3 -- Evening Lock-Up Routine (Parent LAST -> Post-order):** At closing time, Rahim MUST turn off lights and lock the inner rooms **before** locking the hallway door behind him—otherwise he would trap himself inside!
1. Go deep into West Wing: lock **`D`**, lock **`E`**, then lock West Wing **`B`** on the way out,
2. Go deep into East Wing: lock **`F`**, lock **`G`**, then lock East Wing **`C`** on the way out,
3. Finally lock Main Hall **`A`** last as he steps outside!
Exact evening checklist: **`D -> E -> B -> F -> G -> C -> A`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Unlocking each hall *before* visiting its left and right rooms | **Pre-order Traversal** (**`Root -> Left -> Right`** — prefix order). |
| Locking each hall *after* locking its left and right rooms | **Post-order Traversal** (**`Left -> Right -> Root`** — postfix / bottom-up order). |
| Always checking West Wing before East Wing | Standard **Left-before-Right Depth-First Search (DFS)** recursion. |
| Copying the blueprint from the entrance downward | **Tree Cloning / Serialization** (classic Pre-order use case). |
| Emptying & locking rooms before shutting the main hall | **Safe Tree Deletion (`free()`)** & **Disk Folder Size Calculation** (classic Post-order use case). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Sample Binary Tree Used for Walkthrough

```text
          A
        /   \
       B     C
      / \   / \
     D   E F   G
```

### 1. Pre-order Traversal (`Root -> Left -> Right`)
- **Rule:** Visit the current **Root** first, recursively traverse its **Left** subtree, then recursively traverse its **Right** subtree.
- **Recursive Algorithm (C):**
  ```c
  void preorder(struct Node* root) {
      if (root == NULL) return;
      printf("%c ", root->data);   // 1. Visit Root
      preorder(root->left);        // 2. Traverse Left Subtree
      preorder(root->right);       // 3. Traverse Right Subtree
  }
  ```
- **Step-by-Step Trace on Tree `A..G`:**
  1. Visit **`A`** -> go left to `B`.
  2. Visit **`B`** -> go left to `D` -> visit **`D`** (leaf) -> go right to `E` -> visit **`E`** (leaf).
  3. Back at `A`, go right to `C` -> visit **`C`** -> go left to `F` -> visit **`F`** (leaf) -> go right to `G` -> visit **`G`** (leaf).
- **Pre-order Output:** **`A -> B -> D -> E -> C -> F -> G`**

### 2. Post-order Traversal (`Left -> Right -> Root`)
- **Rule:** Recursively traverse the **Left** subtree first, recursively traverse the **Right** subtree second, and visit the current **Root** **last**.
- **Recursive Algorithm (C):**
  ```c
  void postorder(struct Node* root) {
      if (root == NULL) return;
      postorder(root->left);       // 1. Traverse Left Subtree
      postorder(root->right);      // 2. Traverse Right Subtree
      printf("%c ", root->data);   // 3. Visit Root
  }
  ```
- **Step-by-Step Trace on Tree `A..G`:**
  1. At `A`, go left to `B` -> go left to `D` -> visit **`D`** -> go right to `E` -> visit **`E`** -> now visit **`B`**.
  2. Back at `A`, go right to `C` -> go left to `F` -> visit **`F`** -> go right to `G` -> visit **`G`** -> now visit **`C`**.
  3. Both subtrees of `A` finished -> finally visit **`A`**.
- **Post-order Output:** **`D -> E -> B -> F -> G -> C -> A`**

### Summary Comparison (With In-order Reference)

| Traversal | Visit Order | Root Position | Output on Tree `A..G` | Primary Applications |
|---|---|---|---|---|
| **Pre-order** | `Root -> Left -> Right` | **First** | `A B D E C F G` | Cloning/serializing trees, Prefix (Polish) expressions |
| **Post-order** | `Left -> Right -> Root` | **Last** | `D E B F G C A` | Deleting/freeing trees (`free()`), Postfix (RPN) expressions, folder sizes |
| *(In-order)* | *`Left -> Root -> Right`* | *Middle* | *`D B E A F C G`* | *Sorted output from a Binary Search Tree (BST)* |

- **Complexity (Both):** Time **$O(n)$** (each of the $n$ nodes is visited exactly once); Auxiliary Space **$O(h)$** for the recursion call stack ($O(\log n)$ balanced, $O(n)$ worst-case skewed).

### Why This Works & Why Not

- **Why deleting a tree in C/C++ MUST use Post-order (never Pre-order!):** If you `free(root)` first (Pre-order), you destroy the `root->left` and `root->right` pointers before visiting the children—causing a **use-after-free crash or memory leak**! Post-order frees the left subtree, frees the right subtree, and only *then* safely frees `root`!
- **Why Pre-order + Post-order ALONE cannot uniquely reconstruct a general binary tree:** You need **In-order** paired with either Pre-order or Post-order to uniquely rebuild any binary tree (unless every internal node strictly has 2 children—a Full binary tree!).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the exact rules cleanly: **Pre-order = `Root -> Left -> Right`**; **Post-order = `Left -> Right -> Root`**.
2. Draw a neat 7-node binary tree (`A` root, `B(D, E)`, `C(F, G)`) and write the exact step-by-step output for both (`A B D E C F G` and `D E B F G C A`).
3. Include the crisp 5-line recursive C/pseudocode functions + $O(n)$ time complexity + 1 practical application each.

### High-Yield Exam Traps
1. **Visiting Root Before Right Child in Post-order:** That produces In-order (`Left -> Root -> Right`), NOT Post-order! In Post-order, the overall Root `A` is ALWAYS the **very last** node printed.
2. **Forgetting the Base Case `if (root == NULL) return;`:** Without the null-pointer check, recursive traversal immediately segfaults when reaching a leaf's empty child!
3. **Confusing Prefix/Postfix Expression Trees:** On an expression tree for `(3 + 4) * 5`, **Pre-order** gives prefix `* + 3 4 5` and **Post-order** gives postfix (RPN) `3 4 + 5 *`.
