---
id: bpsc-ap-cse-2023-q6b
title: 15-Element Binary Tree With Preorder, Inorder, and Postorder Traversals
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Tree Traversals (Preorder, Inorder, Postorder)
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "1. A perfect 4-level binary search tree holds exactly 1 + 2 + 4 + 8 = 15 nodes (Root 25; Left subtree 15 with children 10->(4,12) and 22->(18,24); Right subtree 50 with children 35->(31,44) and 70->(66,90)).\n2. Preorder (Root-Left-Right): 25, 15, 10, 4, 12, 22, 18, 24, 50, 35, 31, 44, 70, 66, 90.\n3. Inorder (Left-Root-Right) gives ascending sorted order: 4, 10, 12, 15, 18, 22, 24, 25, 31, 35, 44, 50, 66, 70, 90; Postorder (Left-Right-Root): 4, 12, 10, 18, 24, 22, 15, 31, 44, 35, 66, 90, 70, 50, 25."
memoryHook: "Walk around the outside of the 15-node tree with your left hand touching the branches: record a node on its LEFT side for Preorder (Root first), UNDERNEATH for Inorder (Root in the middle — sorted!), and on its RIGHT side for Postorder (Root very last)!"
version: 1
tags:
  - binary-tree
  - tree-traversal
  - preorder
  - inorder
  - postorder
  - bst
  - data-structures
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

Draw a **binary tree of 15 elements** and show its **(a) Preorder**, **(b) In-order**, and **(c) Post-order** traversals. *(7 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — A 15-Office Family Company Hierarchy:** Imagine a neat family business with 15 offices arranged cleanly in 4 floors: 1 Boss at the very top (`Office 25`), who manages 2 Vice Presidents (`15` on the left, `50` on the right), each managing 2 Team Leads (`10, 22` and `35, 70`), each managing 2 Junior Desks (`4, 12`, `18, 24`, `31, 44`, `66, 90`). Count them up: $1 + 2 + 4 + 8 = 15$ offices!

**Scene 2 — Three Different Inspector Walkthrough Styles:** Now suppose an auditor must visit every single office starting from the Boss at the top, always walking down the left hallway before the right hallway. Depending on *when* the auditor signs an office's clipboard, three totally different lists appear:
1. **Sign-Before-Exploring (Boss First):** The auditor signs each manager's clipboard the very instant they arrive, *before* inspecting that manager's left team and right team. Naturally, the Big Boss (`25`) appears **very first** on the list!
2. **Sign-In-Between (Middle Pause):** The auditor checks the entire left team first, comes back up to sign the manager's clipboard in the middle, and then checks the right team. Because every office on the left has a smaller room number and every office on the right has a larger room number, this middle-pause list magically comes out in **perfect ascending order** from `4` all the way to `90`!
3. **Sign-Only-When-Finished (Boss Very Last):** The auditor refuses to sign a manager's clipboard until *both* their left team AND right team have finished completely. Naturally, the Big Boss (`25`) gets signed **very last**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| 4-floor hierarchy with $1 + 2 + 4 + 8 = 15$ offices | **Perfect Binary Tree of Height 3** ($2^{3+1} - 1 = 15$ nodes), arranged as a **Binary Search Tree (BST)**. |
| Sign manager BEFORE checking left & right teams | **Preorder Traversal (`Root -> Left -> Right`)** — root is always **first**. |
| Check left team, sign manager IN THE MIDDLE, check right team | **Inorder Traversal (`Left -> Root -> Right`)** — yields **sorted ascending order** for any BST! |
| Check left & right teams first, sign manager AT THE END | **Postorder Traversal (`Left -> Right -> Root`)** — root is always **last**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### The 15-Element Binary Tree Diagram (4-Level Perfect BST)

Choosing a **perfect 4-level Binary Search Tree** ($1 + 2 + 4 + 8 = 15$ nodes) makes the diagram clean, balanced, and self-checking (because Inorder *must* come out strictly sorted!):

```text
                                 [ 25 ]  <-- Root (Level 0)
                           /                 \
                    [ 15 ]                     [ 50 ]             (Level 1)
                 /          \               /          \
            [ 10 ]          [ 22 ]      [ 35 ]          [ 70 ]    (Level 2)
           /      \        /      \    /      \        /      \
         [4]     [12]   [18]     [24][31]    [44]   [66]     [90] (Level 3: 8 leaves)
```

*(Node count check: $1 + 2 + 4 + 8 = 15$ elements: `{4, 10, 12, 15, 18, 22, 24, 25, 31, 35, 44, 50, 66, 70, 90}`.)*

### Traversal Rules & Recursive Definitions

| Traversal | Visit Order | Where Root `25` Appears | Primary Use Case |
|---|---|---|---|
| **Preorder** | **Root $\to$ Left $\to$ Right** | **First** (`25, ...`) | Copying/serializing a tree; prefix expressions |
| **Inorder** | **Left $\to$ Root $\to$ Right** | **Middle** (`..., 25, ...`) | Extracting elements of a BST in **sorted order** |
| **Postorder** | **Left $\to$ Right $\to$ Root** | **Last** (`..., 25`) | Safely deleting/freeing a tree; postfix expressions |

### Step-by-Step Verified Walkthrough of All Three Traversals

#### (a) Preorder Traversal (`Root -> Left -> Right`)
1. Visit Root: **`25`**
2. Traverse Left Subtree rooted at `15`:
   - Visit `15`
   - Left of `15` (`10`): visit `10`, then `4`, then `12` $\implies$ `10, 4, 12`
   - Right of `15` (`22`): visit `22`, then `18`, then `24` $\implies$ `22, 18, 24`
   - Left Subtree result: `15, 10, 4, 12, 22, 18, 24`
3. Traverse Right Subtree rooted at `50`:
   - Visit `50`
   - Left of `50` (`35`): visit `35`, then `31`, then `44` $\implies$ `35, 31, 44`
   - Right of `50` (`70`): visit `70`, then `66`, then `90` $\implies$ `70, 66, 90`
   - Right Subtree result: `50, 35, 31, 44, 70, 66, 90`

**Final Preorder Sequence (15 elements):**
$$\mathbf{25,\; 15,\; 10,\; 4,\; 12,\; 22,\; 18,\; 24,\; 50,\; 35,\; 31,\; 44,\; 70,\; 66,\; 90}$$

#### (b) Inorder Traversal (`Left -> Root -> Right`)
1. Traverse Left Subtree rooted at `15`:
   - Left of `15` (`10`): `4, 10, 12`
   - Root of left subtree: `15`
   - Right of `15` (`22`): `18, 22, 24`
   - Left Subtree result: `4, 10, 12, 15, 18, 22, 24`
2. Visit Root: **`25`**
3. Traverse Right Subtree rooted at `50`:
   - Left of `50` (`35`): `31, 35, 44`
   - Root of right subtree: `50`
   - Right of `50` (`70`): `66, 70, 90`
   - Right Subtree result: `31, 35, 44, 50, 66, 70, 90`

**Final Inorder Sequence (15 elements — strictly sorted ascending!):**
$$\mathbf{4,\; 10,\; 12,\; 15,\; 18,\; 22,\; 24,\; 25,\; 31,\; 35,\; 44,\; 50,\; 66,\; 70,\; 90}$$

#### (c) Postorder Traversal (`Left -> Right -> Root`)
1. Traverse Left Subtree rooted at `15`:
   - Left of `15` (`10`): `4, 12, 10`
   - Right of `15` (`22`): `18, 24, 22`
   - Root of left subtree: `15`
   - Left Subtree result: `4, 12, 10, 18, 24, 22, 15`
2. Traverse Right Subtree rooted at `50`:
   - Left of `50` (`35`): `31, 44, 35`
   - Right of `50` (`70`): `66, 90, 70`
   - Root of right subtree: `50`
   - Right Subtree result: `31, 44, 35, 66, 90, 70, 50`
3. Visit Root: **`25`**

**Final Postorder Sequence (15 elements):**
$$\mathbf{4,\; 12,\; 10,\; 18,\; 24,\; 22,\; 15,\; 31,\; 44,\; 35,\; 66,\; 90,\; 70,\; 50,\; 25}$$

### Time & Space Complexity
- **Time Complexity:** $O(n)$ (every one of the $n = 15$ nodes is visited exactly once).
- **Space Complexity:** $O(h)$ for recursion stack, where height $h = \lfloor \log_2 15 \rfloor = 3$ (balanced) or $O(n)$ in a skewed tree.

### Why This Works & Why Not

- **Why designing your 15-node example as a BST is a genius exam strategy:** In a Binary Search Tree, **Inorder traversal MUST come out perfectly sorted** (`4, 10, 12, ..., 90`). If a single number is out of order when you double-check, you immediately catch your mistake!
- **Why every traversal visits Left before Right:** Notice that in all three standard depth-first traversals (`Pre`, `In`, `Post`), the **Left** subtree is ALWAYS processed before the **Right** subtree — only the position of **Root** shifts (Front, Middle, End).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw a clean, spacious 4-level perfect binary tree with **exactly 15 distinct elements** (counting $1 + 2 + 4 + 8 = 15$ nodes clearly).
2. State the one-line rule beside each traversal: Preorder (`Root-Left-Right`), Inorder (`Left-Root-Right`), Postorder (`Left-Right-Root`).
3. Write out all three comma-separated sequences cleanly and **count each sequence** to confirm all **15 elements** appear with zero duplicates or omissions!

### High-Yield Exam Traps
- **Trap 1 — Dropping a node in the middle of a 15-node trace:** Always count your final output! If your list has 14 or 16 numbers, re-trace each 3-node mini-triangle (`10->4,12`, `22->18,24`, `35->31,44`, `70->66,90`).
- **Trap 2 — Checking sanity endpoints instantly:**
  - In **Preorder**, Root (`25`) MUST be **1st**.
  - In **Postorder**, Root (`25`) MUST be **15th (last)**.
  - In **Inorder** of a balanced BST, Root (`25`) sits right in the **8th (exact middle)** spot!
