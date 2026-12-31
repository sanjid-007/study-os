---
id: bb-ap-2023-q7
title: Adjacency List & Adjacency Matrix for a 7-Vertex Complete Binary Tree
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Graph & Tree Representations
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. In a 7-vertex complete binary tree numbered 1..7 like a binary heap, node i has left child 2i and right child 2i+1: 1->(2,3), 2->(4,5), 3->(6,7), and leaves 4,5,6,7 have no children.\n2. The adjacency list stores each vertex's outgoing neighbors in short linked lists, using only O(V + E) = O(7 + 6) space.\n3. The 7x7 adjacency matrix sets M[i][j] = 1 for each edge (i, j) and 0 elsewhere (6 ones for a directed rooted tree, or 12 symmetric ones if modeled as an undirected tree)."
memoryHook: "In the 7-Person Family Tree, double your badge number for your Left Kid (2i) and add one for your Right Kid (2i+1)—then list them either as short phone contacts (Adjacency List) or a 7x7 yes/no grid (Adjacency Matrix)!"
version: 1
tags:
  - complete-binary-tree
  - binary-heap
  - adjacency-list
  - adjacency-matrix
  - graphs
  - data-structures
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Give an **adjacency list** representation for a **complete binary tree on 7 vertices**. Give an equivalent **adjacency matrix** representation. Assume that vertices are numbered from `1` to `7` as in a **binary heap**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A 7-Person Relay Team With Numbered Jerseys:** Imagine a small relay team of `7` runners wearing jerseys `1` through `7`. Runner `1` is the captain at the top. Every leader passes instructions directly to two teammates using a simple doubling rule:
- Captain `1` commands Runner `2` (`2 x 1`) and Runner `3` (`2 x 1 + 1`).
- Runner `2` commands Runner `4` (`2 x 2`) and Runner `5` (`2 x 2 + 1`).
- Runner `3` commands Runner `6` (`2 x 3`) and Runner `7` (`2 x 3 + 1`).
- Runners `4, 5, 6,` and `7` are on the front line—they don't command anyone below them.

**Scene 2 -- Two Ways to Write Down Who Reports to Whom:**
- **Way 1 (Short Contact Lists):** Next to every runner's name, write only the numbers of the people they directly command. Runner `1` gets a tiny note saying `2, 3`. Runner `2` gets `4, 5`. Runner `3` gets `6, 7`. Runners `4, 5, 6, 7` get blank notes! Zero wasted paper.
- **Way 2 (Full 7-by-7 Attendance Grid):** Draw a big square table with rows `1..7` and columns `1..7`. Put a `1` in box `(row, col)` if `row` commands `col`, and a `0` everywhere else. Almost the whole sheet is full of zeros (43 zeros and only 6 ones!), yet checking "Does Runner `2` command Runner `5`?" takes one instant glance at row `2`, column `5`.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 7 runners filled completely top-to-bottom, left-to-right | **Complete Binary Tree** on $V = 7$ vertices (also a **Perfect Binary Tree** of height $2$). |
| Doubling jersey numbers (`2i` and `2i+1`) | **1-Based Binary Heap Indexing** — left child $= 2i$, right child $= 2i + 1$, parent $= \lfloor i/2 \rfloor$. |
| Short contact notes per runner | **Adjacency List** — array of linked lists storing each vertex's neighbors in $O(V + E)$ space. |
| Full 7x7 grid of `0`s and `1`s | **Adjacency Matrix** — $V \times V$ matrix $M$ where $M[i][j] = 1$ iff edge $(i, j)$ exists, using $O(V^2)$ space. |
| Arrows only going parent -> child | **Directed (Rooted) Tree Representation** (6 directed edges). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Tree Structure (1-Based Heap Numbering)

For vertex $i \in \{1, \dots, 7\}$:
- $\text{Left}(i) = 2i$ (if $2i \le 7$)
- $\text{Right}(i) = 2i + 1$ (if $2i + 1 \le 7$)

```text
                1
              /   \
             2     3
            / \   / \
           4   5 6   7
```

The $E = V - 1 = 6$ parent-to-child edges are: `(1, 2)`, `(1, 3)`, `(2, 4)`, `(2, 5)`, `(3, 6)`, `(3, 7)`.

### 1. Adjacency List Representation (Directed Rooted Tree)

```text
1 -> [2] -> [3] -> NULL
2 -> [4] -> [5] -> NULL
3 -> [6] -> [7] -> NULL
4 -> NULL
5 -> NULL
6 -> NULL
7 -> NULL
```

### 2. Equivalent Adjacency Matrix Representation (Directed Rooted Tree)

Here $M[i][j] = 1$ if node $j$ is a child of node $i$, and $0$ otherwise:

|   | **1** | **2** | **3** | **4** | **5** | **6** | **7** |
|---|---|---|---|---|---|---|---|
| **1** | `0` | **`1`** | **`1`** | `0` | `0` | `0` | `0` |
| **2** | `0` | `0` | `0` | **`1`** | **`1`** | `0` | `0` |
| **3** | `0` | `0` | `0` | `0` | `0` | **`1`** | **`1`** |
| **4** | `0` | `0` | `0` | `0` | `0` | `0` | `0` |
| **5** | `0` | `0` | `0` | `0` | `0` | `0` | `0` |
| **6** | `0` | `0` | `0` | `0` | `0` | `0` | `0` |
| **7** | `0` | `0` | `0` | `0` | `0` | `0` | `0` |

### Note on Undirected Tree Variant

If the tree edges are modeled as **undirected** (parent and child point to each other), every edge $\{u, v\}$ appears in both directions:
- Adjacency list adds parent links (`2 -> 1, 4, 5`; `3 -> 1, 6, 7`; `4 -> 2`; `5 -> 2`; `6 -> 3`; `7 -> 3`).
- Adjacency matrix becomes **symmetric** ($M[u][v] = M[v][u] = 1$, adding `1`s at `(2,1), (3,1), (4,2), (5,2), (6,3), (7,3)` for $12$ total ones).
Always state clearly in an exam whether you are drawing the **directed (parent -> child)** rooted representation!

### Complexity Comparison for a Tree ($E = V - 1$)

| Operation / Metric | Adjacency List | Adjacency Matrix |
|---|---|---|
| **Space Complexity** | $O(V + E) = O(V)$ (sparse-friendly) | $O(V^2)$ ($7 \times 7 = 49$ entries, mostly `0`s) |
| **Check if Edge `(u, v)` Exists** | $O(\text{deg}(u))$ (at most 2 checks in binary tree) | $O(1)$ direct array lookup `M[u][v]` |
| **Iterate Over All Children of `u`** | $O(\text{deg}(u))$ | $O(V)$ (must scan entire row) |

### Why This Works & Why Not

- **Why an Adjacency List is preferred for trees:** Every tree with $V$ nodes has only $E = V - 1$ edges—it is one of the sparsest connected graphs possible. Storing a $1000$-node binary tree in an adjacency matrix wastes $1,000,000$ cells just to hold $999$ edges, while an adjacency list stores only $O(V)$ entries.
- **Why an Adjacency Matrix still shines for dense graphs:** When a graph has close to $V^2$ edges and you need frequent $O(1)$ edge existence checks (`isEdge(u, v)`), the matrix is fast and simple.
- **Why binary heaps themselves use an implicit array instead of either:** Because a complete binary tree has no gaps, storing keys directly in a flat array `A[1..7]` needs **zero** pointers and **zero** matrix cells—children are computed mathematically via `2i` and `2i + 1`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. First draw the labeled 7-node complete binary tree (`1` at root, `2, 3` at level 1, `4, 5, 6, 7` at level 2) and write the heap rule: `left = 2i`, `right = 2i + 1`.
2. Draw the clean **Adjacency List** (`1..7` index array pointing to linked child nodes, `NULL` for leaves `4..7`).
3. Draw the aligned **7x7 Adjacency Matrix** with row/column headers `1` to `7`, and add a 1-line note stating *"Directed parent-to-child rooted representation (for an undirected tree, mirror every `1` across the main diagonal)."*

### High-Yield Exam Traps
1. **Confusing 0-Based vs. 1-Based Heap Formulas:** Here vertices are numbered `1` to `7`, so children are `2i` and `2i + 1` (NOT `2i + 1` and `2i + 2`, which is for `0`-based arrays!).
2. **Putting `1`s on the Main Diagonal:** A binary tree has no self-loops, so `M[i][i]` must always be **`0`**.
3. **Mixing Directed and Undirected Entries:** Never put `(2, 1) = 1` in the matrix while omitting `1` from vertex `2`'s adjacency list—both representations must describe the exact same edge set!
