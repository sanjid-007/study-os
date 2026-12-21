---
id: bgdcl-2024-q1
title: Array Representation of a Binary Tree (0-Based & 1-Based Index Formulas + Diagram)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Trees, Binary Heaps & Array Mapping
itemType: written
category: previous-year
examSlug: bgdcl-am-cse-2024
examInstitute: BGDCL
examPost: Assistant Manager (CSE)
examYear: 2024
examDate: "2024-03-15"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Flatten a binary tree level-by-level (left to right) into a 1D array so parent/child jumps use pure arithmetic with zero pointer overhead.\n2. 0-based (root at 0): Left = 2i + 1, Right = 2i + 2, Parent = floor((i - 1) / 2); 1-based (root at 1): Left = 2i, Right = 2i + 1, Parent = floor(i / 2).\n3. Keep missing children as blank sentinel slots so formulas stay valid; ideal for complete trees/heaps, but a skewed tree of height h wastes up to 2^h - 1 slots."
memoryHook: "Seat the whole family tree in one straight theater row by generation: double your seat number to find your two kids, leave empty chairs reserved when a child is missing, and beware lopsided families that leave an entire empty hall behind them."
version: 2
tags:
  - data-structures
  - binary-tree
  - array-representation
  - binary-heap
  - bgdcl
  - buet
  - written
---

## Problem Statement

How can a **binary tree** be represented using an **array**? Provide the index formulas (both **0-based** and **1-based**), a clear diagram, and discuss how missing nodes and space trade-offs are handled.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Tangled Ribbon Problem.** Imagine organizing a huge family reunion inside a hall where every person can have at most two children -- an older child on the left and a younger child on the right. Normally, you might scatter chairs around the room and tie colored ribbons from every parent's chair to their children's chairs so anyone can trace who belongs to whom. Very soon, ribbons criss-cross the floor, take extra space, and force you to walk down long chains just to locate one cousin.

**Scene 2: One Straight Row and a Doubling Rule.** A clever hall manager throws away all the ribbons and lines up the chairs in a single straight row numbered `1, 2, 3, 4, 5, 6, 7...` (or starting from `0` if the theater labels its front seat `0`). She seats the family strictly generation by generation, from left to right: the founder takes the first seat, the founder's two children take the next two seats, and their four children take the four seats after that. Suddenly, magic happens: if you sit in Seat `3` (counting from `1`), your left child is guaranteed to sit in Seat `6` (double `3`), your right child sits right beside them in Seat `7`, and your parent sits in Seat `1` (half of `3`, dropping the remainder). Nobody needs a ribbon anymore -- simple mental arithmetic finds any relative in one step!

**Scene 3: The Empty-Chair Discipline.** What if an uncle sitting in Seat `2` never had children? The manager does **not** let the next cousin slide forward into Seat `4` and Seat `5`. Instead, she tapes a "Reserved -- Empty" sign onto Seats `4` and `5`. Keeping those blank chairs in place guarantees that everyone sitting farther down the row still obeys the exact same doubling rule without breaking the whole seating chart.

**Scene 4: When One Row Becomes Wasteful.** If the family fills every generation evenly, almost every chair is occupied and the straight row saves a fortune on ribbons. But imagine a strange five-generation chain where every single person had only one right-hand child and never a left-hand child. To keep the doubling math intact, the manager must leave huge blocks of empty reserved chairs between every generation, renting dozens of empty seats just to seat five people!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Single straight row of numbered theater chairs | **1D Contiguous Array (`arr[]`)** storing tree nodes sequentially in RAM |
| Throwing away colored ribbons between chairs | **Eliminating Child/Parent Pointers** (`left`, `right`, `parent` struct links) |
| Seating generation by generation, left to right | **Level-Order (Breadth-First / BFS) Traversal Order** |
| Starting seat numbers at `0` vs. `1` | **0-Based Indexing** (root at `0`) vs. **1-Based Indexing** (root at `1`, slot `0` unused) |
| Doubling / halving seat numbers in one step | **$O(1)$ Algebraic Index Formulas** (`2i+1`, `2i+2`, `floor((i-1)/2)` or `2i`, `2i+1`, `floor(i/2)`) |
| "Reserved -- Empty" sign on missing children's seats | **Sentinel Placeholder** (`NULL`, `-1`, `INT_MIN`) or companion `present[]` Boolean bitmap |
| Evenly filled family occupying almost every chair | **Complete Binary Tree / Binary Heap** (zero wasted interior slots) |
| Five-generation right-only chain leaving empty seats | **Skewed Binary Tree** requiring up to $2^h - 1$ array slots (exponential space waste) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Core Idea: Level-Order Flattening

A **binary tree** (where every node has at most two children: left and right) can be mapped onto a **1D array** by numbering every possible position in **level order** (top to bottom, left to right) as if the tree were a full binary tree. Because level $L$ (starting at $L = 0$) contains at most $2^L$ nodes, moving down one level multiplies a node's position by $2$, turning pointer dereferencing into $O(1)$ integer arithmetic (often implemented as a single CPU bit-shift `i << 1`).

### Exact Index Formulas (0-Based vs. 1-Based)

| Relationship | **0-Based Indexing** (Root at `0` -- C/C++/Java/Python) | **1-Based Indexing** (Root at `1`, slot `0` unused) |
|---|---|---|
| **Root Node** | $\text{index} = 0$ | $\text{index} = 1$ |
| **Left Child of node $i$** | $2i + 1$ | $2i$ |
| **Right Child of node $i$** | $2i + 2$ | $2i + 1$ |
| **Parent of node $i$** | $\left\lfloor \dfrac{i - 1}{2} \right\rfloor \quad (i > 0)$ | $\left\lfloor \dfrac{i}{2} \right\rfloor \quad (i > 1)$ |
| **Last Internal (Non-Leaf) Node** ($n$ nodes) | $\left\lfloor \dfrac{n}{2} \right\rfloor - 1$ | $\left\lfloor \dfrac{n}{2} \right\rfloor$ |

*(Note: A child exists only if its computed index is strictly within array bounds and its slot does not hold a sentinel value.)*

### Worked Diagram & Concrete Dry-Run Verification

Consider a 7-node complete binary tree storing keys `10, 20, 30, 40, 50, 60, 70`:

```text
                  10                <-- Level 0 (max 2^0 = 1 node)
                /    \
              20      30            <-- Level 1 (max 2^1 = 2 nodes)
             /  \    /  \
           40   50  60   70         <-- Level 2 (max 2^2 = 4 nodes)
```

#### Case A: 0-Based Array Mapping
```text
Value :  [ 10 | 20 | 30 | 40 | 50 | 60 | 70 ]
Index :     0    1    2    3    4    5    6
```
- **Verify node `20` at `i = 1`:**
  - Left child: $2(1) + 1 = 3 \implies \text{arr}[3] = 40$ (matches tree).
  - Right child: $2(1) + 2 = 4 \implies \text{arr}[4] = 50$ (matches tree).
  - Parent: $\lfloor (1 - 1)/2 \rfloor = 0 \implies \text{arr}[0] = 10$ (matches tree).
- **Verify node `30` at `i = 2`:**
  - Left child: $2(2) + 1 = 5 \implies \text{arr}[5] = 60$.
  - Right child: $2(2) + 2 = 6 \implies \text{arr}[6] = 70$.
  - Parent: $\lfloor (2 - 1)/2 \rfloor = \lfloor 0.5 \rfloor = 0 \implies \text{arr}[0] = 10$.

#### Case B: 1-Based Array Mapping
```text
Value :  [ -- | 10 | 20 | 30 | 40 | 50 | 60 | 70 ]
Index :     0    1    2    3    4    5    6    7
```
- **Verify node `30` at `i = 3`:**
  - Left child: $2(3) = 6 \implies \text{arr}[6] = 60$.
  - Right child: $2(3) + 1 = 7 \implies \text{arr}[7] = 70$.
  - Parent: $\lfloor 3 / 2 \rfloor = 1 \implies \text{arr}[1] = 10$.

### Handling Missing Nodes & Worst-Case Space Proof

When a tree is **incomplete**, missing children must remain reserved with a sentinel marker (e.g., `NULL`, `-1`, or a separate `bool exists[]` array) so deeper descendants keep their valid formula indices.

Consider a 3-node **right-skewed** tree (`height h = 3` levels, or edges `2`):

```text
      10                      0-based array (size 2^3 - 1 = 7):
        \                     Value : [ 10 | NULL | 20 | NULL | NULL | NULL | 30 ]
         20                   Index :    0     1     2     3      4      5     6
           \
            30                Check: Right(0) = 2 (20); Right(2) = 2(2)+2 = 6 (30)
```

For a binary tree with $h$ levels (root at level 1, maximum $h$ levels), the maximum number of array slots required is:

$$\text{Max Array Size} = \sum_{k=0}^{h-1} 2^k = 2^h - 1$$

If $n = 20$ nodes form a single right-skewed chain ($h = 20$), an array representation needs $2^{20} - 1 = 1{,}048{,}575$ slots just to store $20$ integers -- over $99.998\%$ wasted memory!

### Array Representation vs. Linked-Node Representation

| Criterion | Array Representation | Linked Representation (`struct Node`) |
|---|---|---|
| **Pointer Memory Overhead** | **Zero** (data values only) | 2 pointers per node (`left`, `right`, plus optional `parent`) |
| **Parent Navigation** | **$O(1)$** via integer division | Requires extra `parent` pointer or stack traversal |
| **Cache Locality** | **Excellent** (contiguous RAM blocks) | Poor (nodes scattered across heap) |
| **Skewed Tree Space** | **$O(2^h)$** (exponential waste) | **$O(n)$** (strictly proportional to node count) |
| **Dynamic Resizing / Arbitrary Insertions** | Expensive reallocation / fixed capacity | Easy dynamic allocation (`malloc`/`new`) |
| **Best Use Cases** | **Binary Heaps**, **Priority Queues**, **Segment Trees**, Complete Binary Trees | General BSTs, AVL/Red-Black Trees, Expression Trees |

### Why This Works & Why Not

- **Why the doubling formula works:** Every complete level $L$ has exactly twice as many positions as level $L - 1$, and all levels above level $L$ together hold $1 + 2 + 4 + \dots + 2^{L-1} = 2^L - 1$ slots. In 1-based numbering, level $L$ starts at index $2^L$, so the $k$-th node of level $L$ sits at $i = 2^L + k$, and its two children sit at $2^{L+1} + 2k = 2i$ and $2^{L+1} + 2k + 1 = 2i + 1$.
- **Why you cannot compact away empty slots in general trees:** If you removed the `NULL` gaps in the skewed tree above (`[10, 20, 30]`), then `arr[1] = 20` would falsely claim `20` is the **left** child of `10` and `30` is the **right** child of `10` -- destroying the tree structure completely!
- **Why Binary Heaps always use arrays:** A Binary Heap is guaranteed to be a **Complete Binary Tree** (every level fully packed left-to-right), meaning **zero** sentinel holes exist, memory usage is tightly $\Theta(n)$, and sift-up/sift-down operations run blisteringly fast in CPU cache.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. State clearly that nodes are mapped in **level-order (top-to-bottom, left-to-right)** into a 1D array.
2. Draw a neat 2-column formula table showing **both 0-based** (`2i+1`, `2i+2`, `floor((i-1)/2)`) and **1-based** (`2i`, `2i+1`, `floor(i/2)`) formulas.
3. Draw a clean 7-node binary tree diagram alongside its indexed array boxes and verify 1–2 nodes explicitly.
4. Show a small incomplete/skewed example explaining sentinel placeholders (`NULL` / `-1`) and state the **$2^h - 1$** worst-case space trade-off (mentioning Complete Binary Trees / Heaps as the ideal fit).

### High-Yield Traps to Avoid
1. **Mixing 0-Based and 1-Based Formulas:** Always read whether the prompt places the root at index `0` or index `1`. Applying `2i` on a 0-based root (`i = 0`) maps the root's left child back to `0` itself!
2. **Integer Division Sign / Floor Trap on Parent Formula:** In 0-based indexing, `Parent(i) = floor((i - 1) / 2)` works ONLY for `i > 0`. For the root (`i = 0`), stop before computing `(0 - 1) / 2` (which gives `-1` in Python floor division or `0` in C truncation).
3. **Confusing Tree Height Definitions:** If height $h$ counts **levels** (root at level 1), max array size is $2^h - 1$. If height $h$ counts **edges** (root at height 0), max array size is $2^{h+1} - 1$. Define your convention in one short clause on the exam script!
