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
quickSummary: "1. Pre-order (Root-Left-Right) always identifies the subtree root first ('a'); In-order (Left-Root-Right) slices around 'a' into Left = dbe and Right = fcg.\n2. Recursively: Left subtree (pre = bde, in = dbe) gives root 'b' with left child 'd' and right child 'e'; Right subtree (pre = cfg, in = fcg) gives root 'c' with left child 'f' and right child 'g'.\n3. Reading the unique reconstructed binary tree in Post-order (Left-Right-Root) yields: debfgca."
memoryHook: "Photo One (Pre-order) stands the boss first on the far left, and Photo Two (In-order) puts that boss in the middle like a knife slicing left and right teams apart -- rebuild recursively, then read Left-Right-Root to get debfgca."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Torn Club Chart:** Imagine a seven-member mentorship club (`a, b, c, d, e, f, g`), where every leader guides at most one left-side apprentice and one right-side apprentice. One day the club's wall chart tears apart, leaving only two formal lineup photos taken under strict posing rules.

**Scene 2 -- Photo One Points Out the Boss:** In the first photo (`a b d e c f g`), the photographer always stands the group leader on the far left first, followed by the entire left team, then the entire right team. That hands you one golden clue: whoever stands first in any group's lineup is *always* the boss! Because `a` stands first, `a` is unmistakably the founder.

**Scene 3 -- Photo Two Slices Left From Right:** Knowing `a` is the founder still does not reveal who belongs on `a`'s left versus right. The second photo (`d b e a f c g`) solves that mystery: its photographer always places the left team first, the boss dead center, and the right team last. Spot `a` in the middle -- everyone left of `a` (`d, b, e`) forms the left team, and everyone right of `a` (`f, c, g`) forms the right team!

**Scene 4 -- Rebuilding Every Team & Why Photo Two Matters:** Repeat that exact boss-and-slice trick on each smaller team (`b` leads `d` left and `e` right; `c` leads `f` left and `g` right) until the full chart stands rebuilt. Announcing left team, then right team, then leader gives the bottom-up roll call (`d e b f g c a`). Without the "boss-in-the-middle" photo acting as a dividing knife, owning only "boss-first" and "boss-last" photos leaves any leader with a single apprentice ambiguous!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Seven-member mentorship club (at most one left & one right apprentice per leader) | **Binary Tree** of 7 distinct nodes (each node has $\le 2$ children: Left and Right) |
| Photo One (`boss -> left team -> right team`) | **Pre-order Traversal** (`Root -> Left -> Right`) |
| Photo Two (`left team -> boss -> right team`) | **In-order Traversal** (`Left -> Root -> Right`) |
| First person standing in any Photo One slice | **Root** of the current tree or subtree |
| Spotting the boss in Photo Two to divide left from right | **In-order Partitioning** into Left Subtree and Right Subtree |
| Repeating the boss-and-slice trick on smaller groups | **Recursive Binary Tree Reconstruction** |
| Bottom-up roll call (`left team -> right team -> leader`) | **Post-order Traversal** (`Left -> Right -> Root`) |
| Why "boss-first + boss-last" leaves a single apprentice ambiguous | **Non-Uniqueness of Pre-order + Post-order** for general binary trees |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Traversal Definitions
For any subtree rooted at node $R$ with left subtree $L$ and right subtree $R_{\text{sub}}$:
- **Pre-order:** $\text{Root} \rightarrow \text{Left} \rightarrow \text{Right}$
- **In-order:** $\text{Left} \rightarrow \text{Root} \rightarrow \text{Right}$
- **Post-order:** $\text{Left} \rightarrow \text{Right} \rightarrow \text{Root}$

### Step-by-Step Reconstruction Trace

Given:
- **In-order (`L - Root - R`):** `d b e a f c g`
- **Pre-order (`Root - L - R`):** `a b d e c f g`

#### Step 1: Identify the Global Root (`a`)
1. The first symbol of Pre-order `abdecfg` is **`a`** $\implies$ **`a` is the root** of the entire binary tree.
2. Locate `a` in In-order `d b e | a | f c g`:
   - **Left Subtree In-order:** `d b e` (size = `3` nodes)
   - **Right Subtree In-order:** `f c g` (size = `3` nodes)
3. Partition the remaining Pre-order `b d e c f g` using those exact sizes (`3` left, `3` right):
   - **Left Subtree Pre-order:** `b d e`
   - **Right Subtree Pre-order:** `c f g`

#### Step 2: Reconstruct the Left Subtree (Rooted at `b`)
1. Left Subtree Pre-order = `b d e`, In-order = `d b e`.
2. First symbol of Pre-order is **`b`** $\implies$ **`b` is the left child of `a`**.
3. Locate `b` in In-order `d | b | e`:
   - Left child of `b`: **`d`** (single node -- leaf)
   - Right child of `b`: **`e`** (single node -- leaf)

#### Step 3: Reconstruct the Right Subtree (Rooted at `c`)
1. Right Subtree Pre-order = `c f g`, In-order = `f c g`.
2. First symbol of Pre-order is **`c`** $\implies$ **`c` is the right child of `a`**.
3. Locate `c` in In-order `f | c | g`:
   - Left child of `c`: **`f`** (single node -- leaf)
   - Right child of `c`: **`g`** (single node -- leaf)

### Reconstructed Unique Binary Tree

```text
                a
              /   \
             b     c
            / \   / \
           d   e f   g
```

### Step-by-Step Post-Order Computation & 3-Way Verification

Apply **Post-order (`Left -> Right -> Root`)** bottom-up:
1. **Left subtree of `a` (rooted at `b`):** Left (`d`) $\rightarrow$ Right (`e`) $\rightarrow$ Root (`b`) = **`d e b`**
2. **Right subtree of `a` (rooted at `c`):** Left (`f`) $\rightarrow$ Right (`g`) $\rightarrow$ Root (`c`) = **`f g c`**
3. **Global Root:** **`a`**

Combining all three parts:

$$\text{Post-order Traversal} = \mathbf{debfgca}$$

| Traversal Type | Rule | Reading From Reconstructed Tree | Verification |
|---|---|---|---|
| **In-order** | `Left -> Root -> Right` | `(d -> b -> e) -> a -> (f -> c -> g)` = `dbeafcg` | Matches given input |
| **Pre-order** | `Root -> Left -> Right` | `a -> (b -> d -> e) -> (c -> f -> g)` = `abdecfg` | Matches given input |
| **Post-order** | `Left -> Right -> Root` | `(d -> e -> b) -> (f -> g -> c) -> a` = **`debfgca`** | **Final verified answer** |

### Why This Works & Why Not

- **Why In-order + Pre-order Always Works (for Distinct Keys):** Pre-order pinpoints every subtree root in exact left-to-right recursive order, and because all node labels are distinct, that root appears at a unique position inside In-order -- cleanly determining the exact node counts of both Left and Right subtrees. By strong induction on tree size $n$, the tree is **100% unique** (and can be reconstructed in $O(n)$ time using a hash map for In-order index lookups).
- **Why Pre-order + Post-order Alone Fails (Counterexample):** Consider two different 2-node trees:
  ```text
  Tree 1 (left child):    a          Tree 2 (right child):   a
                         /                                    \
                        b                                      b
  ```
  Both Tree 1 and Tree 2 have **identical Pre-order (`ab`) AND identical Post-order (`ba`)**! Without In-order, you cannot tell whether a single child leans left or right. (Pre-order + Post-order becomes unique *only* if the tree is guaranteed to be a **full / strict binary tree**, where every internal node has 0 or 2 children.)
- **Why Duplicate Keys Also Break Uniqueness:** If two nodes shared the same label (say two `b`s), locating `b` inside In-order would become ambiguous, allowing multiple valid trees.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **State the two traversal rules** (`Pre-order = Root-L-R`, `In-order = L-Root-R`) at the top.
2. **Show every recursive split explicitly** (`d b e | a | f c g`, then `d | b | e` and `f | c | g`) so the examiner sees your method, not just a guessed answer.
3. **Draw the clean 7-node binary tree diagram** and trace Post-order (`(deb)(fgc)a`) to box the final string **`debfgca`**.
4. **Run the 5-second reverse sanity check:** Re-read your drawn tree in Pre-order and In-order to guarantee zero careless letter swaps.

### Common Traps to Avoid
- **Trap 1 -- Misreading Post-order vs. Pre-order pairs:** With **In-order + Post-order**, read Post-order from **right to left** (the *last* character is the root!).
- **Trap 2 -- Claiming Pre-order + Post-order uniquely reconstructs any binary tree:** False for general binary trees (remember the 2-node `a -> b` left vs. right counterexample); true only for **full binary trees**.
- **Trap 3 -- Forgetting the Binary Search Tree (BST) shortcut:** For a **BST**, Pre-order alone (or Post-order alone) *is* sufficient to reconstruct the unique tree because sorting the keys automatically recovers the In-order sequence!
