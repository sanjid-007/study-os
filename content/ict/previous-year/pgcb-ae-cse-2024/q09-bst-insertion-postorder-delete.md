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
quickSummary: "1. Inserting [50, 30, 70, 20, 40, 60, 80] in order builds a balanced 7-node BST rooted at 50 (left subtree: 30 with children 20, 40; right subtree: 70 with children 60, 80).\n2. Initial Post-Order traversal (Left -> Right -> Root) is: 20, 40, 30, 60, 80, 70, 50.\n3. Deleting 2-child node 70 promotes its In-Order Successor 80 (smallest node in 70's right subtree) into 70's spot with left child 60 -> updated Post-Order: 20, 40, 30, 60, 80, 50 (using In-Order Predecessor 60 is also valid -> 20, 40, 30, 80, 60, 50)."
memoryHook: "Every manager keeps smaller badge numbers on the Left and larger on the Right; when Director 70 retires with two deputies, promote the very next higher badge from the right team (80) so the company order never breaks!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Strictly Ranked Office Floor Plan.**
Imagine a company where every manager sits at a desk with two hallway doors -- a **Left Door** and a **Right Door** -- obeying one unbreakable rule: *smaller badge numbers go Left, and larger badge numbers go Right.* Staff arrive one by one: `#50` arrives first and takes the head office. Next, `#30` walks left of `#50`, and `#70` walks right of `#50`. Then `#20` and `#40` go left of `#50` and split left and right behind `#30`, while `#60` and `#80` go right of `#50` and split left and right behind `#70`.

**Scene 2: The Bottom-Up Monthly Sign-Off Sweep.**
Each month, the office collects sign-offs using a strict **team-before-boss** routine: before any manager signs, their *entire* Left Door team signs first, then their *entire* Right Door team signs, and *only dead last* does the manager sign. Thus `#20` and `#40` sign before `#30`; `#60` and `#80` sign before `#70`; and Chief `#50` signs very last!

**Scene 3: When Director `#70` Retires.**
Now Director `#70` retires, leaving *two* deputies below (`#60` left, `#80` right). Leaving an empty desk disconnects both deputies, and moving a random person like `#20` into `#50`'s right wing shatters the Left-Smaller / Right-Larger rule! To preserve every single doorway rule, you must promote either the **very next higher badge** from `#70`'s right side (`#80`), or the **very next lower badge** from `#70`'s left side (`#60`). Promoting `#80` into `#70`'s chair keeps `#60` politely to `#80`'s left, keeps the whole wing above `#50`, and cleanly closes `#80`'s old empty desk!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| First arrival `#50` taking the head office | **Root Node (`50`):** Top entry node of the Binary Search Tree |
| Smaller badge -> Left Door; Larger badge -> Right Door | **BST Ordering Invariant:** Every key in a node's left subtree `<` node key `<` every key in its right subtree |
| Team-before-boss sign-off (`Left team -> Right team -> Boss`) | **Post-Order Traversal (`Left -> Right -> Root`):** Visits both subtrees completely before emitting the current node |
| Retiring Director `#70` who has two deputies (`#60` and `#80`) | **Case 3 BST Deletion (Two-Child Node):** Cannot simply unlink or bypass without losing one child |
| Promoting the very next higher badge from `#70`'s right side (`#80`) | **In-Order Successor Replacement:** Minimum (leftmost) key in the deleted node's right subtree |
| Alternative: promoting the very next lower badge from `#70`'s left side (`#60`) | **In-Order Predecessor Replacement:** Maximum (rightmost) key in the deleted node's left subtree |
| Checking every wing stays strictly ordered left-to-right | **In-Order Validity Check (`Left -> Root -> Right`):** Always yields strictly ascending sorted keys (`20, 30, 40, 50, 60, 80`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Sequential BST Insertion of `50, 30, 70, 20, 40, 60, 80`

Start from an empty tree and trace every comparison using **Left `<` Node `<` Right**:

| Step | Key Inserted | Comparison Path From Root | Final Placement |
|---|---|---|---|
| 1 | `50` | Tree is empty | Root = `50` |
| 2 | `30` | `30 < 50` | Left child of `50` |
| 3 | `70` | `70 > 50` | Right child of `50` |
| 4 | `20` | `20 < 50` -> `20 < 30` | Left child of `30` |
| 5 | `40` | `40 < 50` -> `40 > 30` | Right child of `30` |
| 6 | `60` | `60 > 50` -> `60 < 70` | Left child of `70` |
| 7 | `80` | `80 > 50` -> `80 > 70` | Right child of `70` |

**Resulting BST (Before Deletion):**

```text
               50
             /    \
           30      70
          /  \    /  \
         20  40  60  80
```

### Step 2: Initial Post-Order Traversal (`Left -> Right -> Root`)

Apply `PostOrder(node) = PostOrder(node.left), PostOrder(node.right), Visit(node)` recursively from root `50`:
1. Left subtree of `50` (rooted at `30`):
   - Left leaf `20` -> **`20`**
   - Right leaf `40` -> **`40`**
   - Subtree root `30` -> **`30`**
2. Right subtree of `50` (rooted at `70`):
   - Left leaf `60` -> **`60`**
   - Right leaf `80` -> **`80`**
   - Subtree root `70` -> **`70`**
3. Main root `50` -> **`50`**

- **Initial Post-Order Traversal:** **`20, 40, 30, 60, 80, 70, 50`**

### Step 3: Deleting Node `70` (2-Child Case) & Redrawing the BST

Node `70` has **two children**: left child `60` and right child `80`.

#### Standard Method: Replace With In-Order Successor (`80`)

1. Locate the **In-Order Successor** of `70` = minimum (leftmost) node in `70`'s right subtree (`{80}`) = **`80`**.
2. Copy value `80` into node `70`'s slot.
3. Delete the duplicate original leaf node `80` from the right subtree.

**Valid BST After Deleting `70` (Using In-Order Successor `80`):**

```text
               50
             /    \
           30      80
          /  \    /
         20  40  60
```

**BST Invariant Verification:**
- At root `50`: left subtree `{20, 30, 40} < 50 < {60, 80}` (right subtree). Valid!
- At `30`: `20 < 30 < 40`. Valid!
- At `80`: left child `60 < 80`, right child is `NULL`. Valid!
- In-Order traversal (`Left -> Root -> Right`): `20, 30, 40, 50, 60, 80` (strictly sorted ascending!). Valid!

### Step 4: Updated Post-Order Traversal (`Left -> Right -> Root`)

1. Left subtree of `50` (rooted at `30`): **`20, 40, 30`**
2. Right subtree of `50` (rooted at `80`, left child `60`, no right child): **`60, 80`**
3. Main root `50`: **`50`**

- **Updated Post-Order Traversal (Successor `80`):** **`20, 40, 30, 60, 80, 50`**

#### Valid Alternative: Replace With In-Order Predecessor (`60`)

Replacing `70` with its **In-Order Predecessor** (largest node in `70`'s left subtree = **`60`**) is also mathematically valid:

```text
               50
             /    \
           30      60
          /  \       \
         20  40       80
```

- **Updated Post-Order Traversal (Predecessor `60`):** **`20, 40, 30, 80, 60, 50`**
- *(Standard convention prefers the **In-Order Successor `80`**, so present `80` as your primary answer and optionally mention `60` in a 1-line note.)*

### Summary of All 3 BST Deletion Cases

| Deletion Case | Target Node's Children | Exact Procedure |
|---|---|---|
| **Case 1 (Leaf)** | `0` children | Simply remove the node and set parent's pointer to `NULL` |
| **Case 2 (Single Child)** | `1` child | Bypass the node by connecting its parent directly to its sole child |
| **Case 3 (Two Children)** | `2` children | Copy the **In-Order Successor** (or **In-Order Predecessor**) into the target node, then delete that original successor/predecessor node |

### Why This Works & Why Not

- **Why the In-Order Successor ALWAYS preserves the BST invariant:** By definition, the In-Order Successor is the *smallest* element strictly greater than the deleted key `70`. Therefore, it is automatically **greater than every key in `70`'s left subtree** (here `60 < 80`) and **less than every remaining key in `70`'s right subtree**!
- **Why deleting the original In-Order Successor never cascades into another 2-child deletion:** Because the In-Order Successor is the *leftmost* node of the right subtree, it is guaranteed to have **no left child** (at most 1 right child) -- so removing the duplicate always terminates cleanly in Case 1 or Case 2!
- **Why simply promoting an arbitrary child (without checking subtrees) fails in general:** If `70`'s left subtree had right-side descendants and you naively moved `80` up while detaching subtrees carelessly, you could violate `Left < Root < Right` or drop nodes. The successor/predecessor copy-and-delete algorithm handles arbitrarily deep trees cleanly in $O(h)$ time.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Draw the Initial BST clearly** (`50` root, `30/70`, `20/40/60/80`) after listing the insertion comparisons briefly.
2. **Write the Initial Post-Order clearly** with the rule label (`Left -> Right -> Root`): **`20, 40, 30, 60, 80, 70, 50`**.
3. **Explicitly state the deletion rule:** *"Node `70` has two children (`60`, `80`) -> Case 3 deletion: replace `70` with its In-Order Successor (`80`), then delete leaf `80`."*
4. **Draw the Redrawn BST clearly** (`50` root, `80` as right child of `50`, `60` as left child of `80`) and box the **Updated Post-Order**: **`20, 40, 30, 60, 80, 50`**.

### High-Yield Exam Traps
1. **Confusing Traversal Orders:** Double-check **Pre-Order** (`Root-L-R`), **In-Order** (`L-Root-R` -> always sorted!), and **Post-Order** (`L-R-Root` -> root `50` MUST appear dead last!).
2. **Putting `60` on the Right of `80` by Mistake:** After promoting `80` into `70`'s chair, `60 < 80`, so `60` MUST remain the **left** child of `80`! Always run a 3-second In-Order sanity check (`20, 30, 40, 50, 60, 80`) on your final tree.
3. **Worst-Case Complexity Trap:** Average BST search/insert/delete is $O(\log n)$, but inserting already-sorted keys (`20, 30, 40, 50, 60, 70, 80`) creates a skewed chain with worst-case height $h = n$ and **$O(n)$** time!
