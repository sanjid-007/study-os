---
id: wzpgcl-2023-q3
title: Binary Tree and Its Types (Full, Complete, and Perfect Binary Trees)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Trees & Binary Trees
itemType: written
category: previous-year
difficulty: medium
examSlug: wzpgcl-ae-cse-2023
examInstitute: WZPGCL
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-05-27"
examAuthority: WZPGCL
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. A Binary Tree is a hierarchical data structure where every node has at most 2 children (left child and right child), recursively built from a Root, Left Subtree, and Right Subtree.\n2. Three classic types: Full/Strict (every node has 0 or 2 children), Complete (every level except possibly the last is full, and the last level is packed strictly left-to-right), and Perfect (all internal nodes have 2 children AND all leaves sit at the exact same level h).\n3. Verified formulas (root at level/height 0): Perfect tree has n = 2^(h+1) - 1 total nodes, 2^h leaves, and 2^h - 1 internal nodes; Full tree always satisfies Leaves L = Internal I + 1 and 2h + 1 <= n <= 2^(h+1) - 1."
memoryHook: "Full = '0 or 2 kids only (no single-child parents!)'; Complete = 'packed tightly from the left like a theater filling Row 1, Row 2, then left seats of Row 3'; Perfect = '100% full triangle where every leaf stands on the exact same floor!'"
tags:
  - binary-tree
  - full-binary-tree
  - complete-binary-tree
  - perfect-binary-tree
  - data-structures
  - wzpgcl
  - written
---

## Problem Statement

Explain a **Binary Tree** with a labeled example diagram, and describe the main **types of Binary Trees** (Full, Complete, and Perfect Binary Trees) along with their key mathematical properties.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Strictly Two-Branch Family Chart:** Imagine a sports knockout tournament bracket turned upside down: the Champion sits at the very top, directly above **at most two** finalists, each finalist sits above **at most two** semifinalists, and so on down to the opening-round players at the bottom who have nobody below them. Because every spot can branch into **at most two** spots directly underneath (left and right), the entire chart stays super clean and predictable!

**Scene 2 -- Three Distinct Shapes This Chart Can Take:**
1. **The "Zero-or-Two Only" Club (Full):** Every single person in the chart has either **no** helpers below them or **both** left and right helpers—nobody is allowed to have just one lonely helper! Even if the left side goes 5 floors deep while the right side stops at floor 1, it still follows the rule!
2. **The "Fill Seats Strictly Left-to-Right" Auditorium (Complete):** Picture guests filling a pyramid-shaped auditorium row by row from the front stage (`Row 0`, `Row 1`, `Row 2`...). Nobody may sit in `Row 3` until `Row 2` is 100% full, and inside `Row 3` people must fill seats strictly from **left to right** with zero empty gaps between them!
3. **The "100% Packed Flawless Pyramid" (Perfect):** Every single seat in every single row—including the very last row—is completely occupied, so all bottom players stand on the **exact same floor**!

Notice: Every **Perfect** pyramid automatically obeys BOTH the "0-or-2" rule AND the "left-to-right" rule—yet a Complete tree does NOT have to be Perfect (the last row might be half-empty on the right!), and a Full tree does NOT have to be Complete!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Top spot of the chart / players at the bottom with no one underneath | **Root Node** (level `0`) and **Leaf Nodes** (degree `0`, zero children). |
| Each person having at most a left and a right helper | **Binary Tree** — ordered tree where every node has $\le 2$ children (**Left Subtree** and **Right Subtree**). |
| "0 or 2 helpers only" (never 1 child) | **Full (Strict / Proper) Binary Tree**. |
| "Fill every level completely, last level packed strictly left-to-right" | **Complete Binary Tree** (exact structure required by **Binary Heaps**!). |
| "100% packed flawless pyramid, all leaves at the same level" | **Perfect Binary Tree** (strictly $n = 2^{h+1} - 1$ nodes for height $h$). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of a Binary Tree
A **Binary Tree** is a finite hierarchical data structure that is either empty or partitioned into three disjoint components:
1. A designated **Root node**,
2. A **Left Subtree** (itself a binary tree), and
3. A **Right Subtree** (itself a binary tree).

Every node has at most **2 children** (left child and right child).

```text
                [A]            <-- Root Node (Level 0)
               /   \
             [B]   [C]         <-- Internal Nodes (Level 1)
             / \   / \
           [D] [E][F] [G]      <-- Leaf Nodes (Level 2, height h = 2)
```

### The Three Core Types of Binary Trees (Root Height $h = 0$)

#### 1. Full (Strict / Proper) Binary Tree
- **Definition:** Every node has either **0 children** (leaf) or **2 children** (internal node)—no node has only 1 child.
- **Verified Mathematical Properties (height of root = $0$):**
  - If there are $I$ internal nodes, the number of leaf nodes is $L = I + 1$.
  - Total nodes: $n = 2I + 1 = 2L - 1$ (always an odd number!).
  - For height $h$: minimum nodes $n_{\min} = 2h + 1$, maximum nodes $n_{\max} = 2^{h+1} - 1$.

```text
Full (NOT Complete, NOT Perfect):
        A
       / \
      B   C
     / \
    D   E
   / \
  H   I
```

#### 2. Complete Binary Tree
- **Definition:** Every level from `0` to `h - 1` is **completely filled**, and all nodes on the last level `h` are positioned **as far left as possible** (no gaps!).
- **Verified Mathematical Properties (height of root = $0$):**
  - Node count satisfies: $2^h \le n \le 2^{h+1} - 1$.
  - Height of a complete binary tree with $n$ nodes is $h = \lfloor \log_2 n \rfloor$.
  - **Array Storage Superpower:** Can be stored contiguously in an array with **zero wasted slots**: for node at index $i$ (0-based), `left = 2i + 1`, `right = 2i + 2`, `parent = (i - 1) / 2`! (This is why **Binary Heaps** are always Complete Binary Trees!)

```text
Complete (NOT Full, NOT Perfect — C has only 1 left child F!):
        A
       / \
      B   C
     / \ /
    D  E F
```

#### 3. Perfect Binary Tree
- **Definition:** Every internal node has **exactly 2 children** AND **all leaf nodes lie at the exact same level $h$**.
- **Verified Mathematical Properties (height of root = $0$):**
  - Level $i$ ($0 \le i \le h$) contains **exact** $2^i$ nodes.
  - Total number of nodes: $n = 2^{h+1} - 1$.
  - Number of leaf nodes: $L = 2^h$.
  - Number of internal (non-leaf) nodes: $I = 2^h - 1$.
  - Verify on the 7-node tree `A..G` ($h = 2$): $n = 2^{2+1} - 1 = 7$, leaves $L = 2^2 = 4$ (`D, E, F, G`), internal $I = 2^2 - 1 = 3$ (`A, B, C`). Exact match!

```text
Perfect (ALSO Full AND Complete!):
        A           (Level 0: 2^0 = 1 node)
       / \
      B   C         (Level 1: 2^1 = 2 nodes)
     / \ / \
    D  E F  G       (Level 2: 2^2 = 4 leaves)
```

### Quick Comparison Table (Root at Level $0$, Height $h$)

| Tree Type | Children per Node | Last Level Rule | Exact Node Range $n$ | Classic Use Case |
|---|---|---|---|---|
| **Full (Strict)** | Strictly `0` or `2` | Leaves may sit at different levels | $2h + 1 \le n \le 2^{h+1} - 1$ | Huffman coding trees, expression trees |
| **Complete** | `0`, `1` (at most one node on level $h-1$), or `2` | Packed strictly **left-to-right** | $2^h \le n \le 2^{h+1} - 1$ | **Binary Heaps**, Heap Sort, Priority Queues |
| **Perfect** | Internal = `2`, Leaves = `0` | **100% full** at level $h$ | $n = 2^{h+1} - 1$ (exact) | Worst-case analysis, tournament brackets |

*(Other notable variants to mention briefly: **Degenerate/Skewed Binary Tree** where each node has 1 child like a linked list, and **Balanced Binary Tree** like AVL / Red-Black Trees where height is kept $O(\log n)$.)*

### Why This Works & Why Not

- **Why distinguishing Complete vs. Perfect matters massively in real engineering:** A **Perfect** tree can only exist for specific sizes (`1, 3, 7, 15, 31, ...`). You can't put `6` items in a Perfect binary tree! A **Complete** binary tree accepts *any* positive number of items $n$ (like `6`, `100`, or `1,000,000`) while still keeping height strictly $\lfloor \log_2 n \rfloor$ and fitting tightly inside a plain array with zero pointer overhead!
- **Why height conventions (`h = 0` vs `h = 1` for a single root) cause formula errors if mixed:** Always state your height convention explicitly! With **root height $h = 0$**, a Perfect tree has $n = 2^{h+1} - 1$ nodes and $2^h$ leaves. (Under the alternative convention where a single root has height $H = 1$, the formulas shift to $n = 2^H - 1$ and $2^{H-1}$ leaves—never mix both conventions in the same answer!)

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Binary Tree** (each node has $\le 2$ children: root, left subtree, right subtree) and draw a labeled 7-node example marking Root, Internal nodes, Leaves, and Levels `0, 1, 2`.
2. Define and sketch all 3 types cleanly: **Full** (`0` or `2` children), **Complete** (filled left-to-right), and **Perfect** (all internal nodes have `2` children and all leaves share the exact same level $h$).
3. State your height convention explicitly (`root at level 0`) and give the verified formulas ($n = 2^{h+1} - 1$, $L = 2^h$, $I = 2^h - 1$ for Perfect; $L = I + 1$ for Full).

### High-Yield Exam Traps
1. **Confusing Complete Binary Tree with Perfect Binary Tree:** A **Perfect** tree has *all* leaves at level $h$ and $2^{h+1}-1$ nodes. A **Complete** tree allows the last level to be *partially filled* as long as all nodes sit strictly **left-to-right**!
2. **Writing `2h + 1 - 1` or `2d` Instead of Powers of Two (`2^(h+1) - 1` and `2^h`):** Always write exponents clearly—a level $d$ has **$2^d$** nodes (exponential!), NOT $2d$!
3. **Thinking a Tree Missing a Left Child Can Be Complete:** If node `C` has a *right* child `G` but NO *left* child `F`, that leaves a gap on the last level—so it is **NOT** a Complete Binary Tree!
