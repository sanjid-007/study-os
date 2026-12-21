---
id: bpdb-2024-q2
title: Reconstruct Full Binary Tree From Pre-Order & Post-Order Traversals
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Binary Tree Reconstruction
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "1. In a Full Binary Tree (0 or 2 children per node), pre[0] is the root and pre[1] is always the root of the LEFT subtree.\n2. Find pre[1] inside post[]: everything from the start up through pre[1] is the Left subtree; the remaining nodes before the root form the Right subtree.\n3. For pre={1,2,4,8,9,5,3,6,7} and post={8,9,4,5,2,6,7,3,1}, root 1 splits into Left {2,4,8,9,5} and Right {3,6,7}, uniquely building the 9-node Full Binary Tree."
memoryHook: "In the Twin-Deputy Festival Committee, the first name on the Morning Roll Call is the Boss, the very next name is the Left Deputy, and spotting that Left Deputy on the Evening Sign-Out Sheet slices the whole team cleanly into Left and Right wings!"
version: 2
tags:
  - binary-tree
  - tree-traversal
  - preorder
  - postorder
  - data-structures
  - bpdb
  - buet
  - written
---

## Problem Statement

Consider the two traversal arrays of a **Full Binary Tree**:
- `pre[]  = {1, 2, 4, 8, 9, 5, 3, 6, 7}`
- `post[] = {8, 9, 4, 5, 2, 6, 7, 3, 1}`

Reconstruct and draw the binary tree from these two arrays.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Missing Wall Chart:** Nine volunteers (`1` through `9`) run a town fair under one strict rule: every coordinator either works solo with **no helpers**, or oversees **exactly two deputies**—a **Left Deputy** and a **Right Deputy**. Nobody may ever manage just one helper. When the wind blows away the wall chart, only two clipboards remain:
- **Morning Roll Call** (`1, 2, 4, 8, 9, 5, 3, 6, 7`): every boss speaks first, then their entire Left wing, then their entire Right wing.
- **Evening Sign-Out Sheet** (`8, 9, 4, 5, 2, 6, 7, 3, 1`): every Left wing signs out first, then the Right wing, and the boss signs out last.

**Scene 2 -- The Clever Slice:** Volunteer `1` leads the whole fair (first in the morning, dead last at night). Because `1` manages others, the strict "zero or two deputies" rule guarantees the very next name on the Morning Roll Call—volunteer `2`—*must* be `1`'s Left Deputy. Scan the Evening Sheet until you spot `2`: everyone from the top through `2` (`8, 9, 4, 5, 2`) had to finish before `2` signed off, forming `1`'s entire Left wing. Everyone left before `1` (`6, 7, 3`) forms `1`'s Right wing!

**Scene 3 -- Repeating & Why One-Helper Charts Break:** Repeating the same slice inside each wing splits `2` into Left `{8, 9, 4}` and solo `5`, `4` into `8` and `9`, and `3` into `6` and `7`. Why does the strict rule matter? If boss `1` were allowed just one helper `2`, both "Left helper" and "Right helper" would produce identical clipboards (`1, 2` and `2, 1`), making unique reconstruction impossible!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Strict "zero or two deputies" rule | **Full (Proper / Strict) Binary Tree** — every node has strictly `0` or `2` children (never `1`). |
| Morning Roll Call (Boss -> Left -> Right) | **Pre-Order Traversal (`pre[]`)** — visits `Root`, then `Left Subtree`, then `Right Subtree`. |
| Evening Sign-Out Sheet (Left -> Right -> Boss) | **Post-Order Traversal (`post[]`)** — visits `Left Subtree`, then `Right Subtree`, then `Root`. |
| Top fair leader (first in Morning, last in Evening) | **Root Node** (`pre[0]` and `post[n - 1]`). |
| Very next name after Boss (`pre[1]`) | **Left Child / Root of Left Subtree** — guaranteed to exist whenever `n > 1` in a Full Binary Tree. |
| Finding Left Deputy in Evening Sheet | **Partition Index in `post[]`** — separates Left Subtree (`post[0..idx]`) from Right Subtree (`post[idx+1..n-2]`). |
| Solo volunteer with zero helpers | **Leaf Node** (base case: subarray length `= 1`). |
| Repeating the exact same slice inside each wing | **Recursive Divide-and-Conquer Reconstruction**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Rule & Recurrence

Given arrays `pre[preL..preR]` and `post[postL..postR]` representing a Full Binary Tree of size $k = \text{preR} - \text{preL} + 1$:

1. **Root:** Create node $r = \text{pre}[\text{preL}]$ (which also equals $\text{post}[\text{postR}]$).
2. **Base Case ($k = 1$):** Return $r$ as a leaf node.
3. **Partition ($k > 1$):** Since every internal node in a Full Binary Tree has **both** a left child and a right child, $v_L = \text{pre}[\text{preL} + 1]$ is strictly the root of the **left subtree**.
4. Locate $v_L$ at index `idx` inside `post[postL..postR - 1]`. The number of nodes in the left subtree is:
   $$\text{leftSize} = \text{idx} - \text{postL} + 1$$
5. Recursively build:
   - **Left Subtree:** `pre[preL + 1 .. preL + leftSize]` and `post[postL .. idx]`
   - **Right Subtree:** `pre[preL + leftSize + 1 .. preR]` and `post[idx + 1 .. postR - 1]`

### Step-by-Step Recursive Reconstruction

| Step | Subtree Input Slices | Root | Left Child (`pre[1]`) | Left Slice (`post` up to Left Child) | Right Slice (Remainder Before Root) |
|---|---|---|---|---|---|
| **1** | `pre = [1, 2, 4, 8, 9, 5, 3, 6, 7]` / `post = [8, 9, 4, 5, 2, 6, 7, 3, 1]` | **`1`** | **`2`** | `pre=[2,4,8,9,5]`, `post=[8,9,4,5,2]` (`5` nodes) | `pre=[3,6,7]`, `post=[6,7,3]` (`3` nodes) |
| **2** | `pre = [2, 4, 8, 9, 5]` / `post = [8, 9, 4, 5, 2]` | **`2`** | **`4`** | `pre=[4,8,9]`, `post=[8,9,4]` (`3` nodes) | `pre=[5]`, `post=[5]` (**Leaf `5`**) |
| **3** | `pre = [4, 8, 9]` / `post = [8, 9, 4]` | **`4`** | **`8`** | `pre=[8]`, `post=[8]` (**Leaf `8`**) | `pre=[9]`, `post=[9]` (**Leaf `9`**) |
| **4** | `pre = [3, 6, 7]` / `post = [6, 7, 3]` | **`3`** | **`6`** | `pre=[6]`, `post=[6]` (**Leaf `6`**) | `pre=[7]`, `post=[7]` (**Leaf `7`**) |

### Final Reconstructed Full Binary Tree

```text
               1
             /   \
           2       3
          / \     / \
         4   5   6   7
        / \
       8   9
```

### Independent Verification (100% Traversal Match Check)

- **Full Binary Tree Check:** Nodes `1, 2, 3, 4` each have `2` children; nodes `5, 6, 7, 8, 9` each have `0` children. Valid Full Binary Tree!
- **Pre-Order (`Root -> Left -> Right`):**
  `1 -> (2 -> (4 -> 8 -> 9) -> 5) -> (3 -> 6 -> 7)` = **`{1, 2, 4, 8, 9, 5, 3, 6, 7}`** — exact match!
- **Post-Order (`Left -> Right -> Root`):**
  `(((8 -> 9 -> 4) -> 5 -> 2) -> (6 -> 7 -> 3) -> 1)` = **`{8, 9, 4, 5, 2, 6, 7, 3, 1}`** — exact match!

### Time & Space Complexity

| Implementation Strategy | Lookup of `pre[1]` in `post[]` | Total Time Complexity | Auxiliary Space |
|---|---|---|---|
| Linear scan per recursive call | $O(N)$ | $O(N^2)$ worst-case (skewed full tree) | $O(H)$ recursion stack |
| Precomputed hash map `pos[val]` | $O(1)$ | **$O(N)$** | $O(N)$ for hash map + $O(H)$ stack |

### Why This Works & Why Not

- **Why `Pre + Post` works ONLY for a Full Binary Tree:** When a subtree has more than `1` node, the Full Binary Tree invariant eliminates the 1-child ambiguity—forcing both a non-empty left subtree and a non-empty right subtree. Therefore `pre[1]` *must* be the left child, and its position in `post[]` strictly marks the last node visited in the left subtree.
- **Why `Pre + Post` FAILS for a General Binary Tree:** Consider two distinct 2-node trees:
  - Tree A: `1` with left child `2` (no right child) -> `pre = {1, 2}`, `post = {2, 1}`.
  - Tree B: `1` with right child `2` (no left child) -> `pre = {1, 2}`, `post = {2, 1}`.
  Identical traversals produce two different trees!
- **Why `In-Order` breaks ambiguity for ANY Binary Tree:** In-Order (`Left -> Root -> Right`) explicitly places the root *between* its left and right subtrees, so pairing **In-Order + Pre-Order** or **In-Order + Post-Order** uniquely reconstructs *every* binary tree (assuming distinct keys).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the key rule upfront: *"In a Full Binary Tree, `pre[0]` is the root and `pre[1]` is the left child; locating `pre[1]` in `post[]` gives the exact left subtree slice."*
2. Show all four recursive splits clearly (`Root`, `Left slice`, `Right slice`) before drawing the final tree.
3. Draw a clean, balanced tree diagram and perform a 10-second verification by tracing both Pre-Order and Post-Order directly off your drawn diagram.

### High-Yield Exam Traps
1. **General Binary Tree Uniqueness Trap:** If an MCQ asks *"Can Pre-Order and Post-Order uniquely construct any binary tree?"*, the answer is **NO** — only a **Full Binary Tree** (with distinct keys)!
2. **Off-by-One Slice Boundary Trap:** Remember to include `pre[1]` itself inside the Left Subtree slice in `post[]` (`[8, 9, 4, 5, 2]` has `5` nodes, not `4`), and exclude the current root at the very end of `post[]` when forming the Right Subtree slice.
3. **Duplicate Keys Trap:** Every traversal-based reconstruction requires **distinct node values**; duplicate labels prevent unique lookup of the partition index in `post[]` (or `in[]`).
