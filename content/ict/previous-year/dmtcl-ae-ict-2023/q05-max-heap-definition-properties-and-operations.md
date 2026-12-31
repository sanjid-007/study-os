---
id: dmtcl-2023-q5
title: Max Heap — Definition, Properties, Array Representation, and Operations
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Heaps & Priority Queues
itemType: written
category: previous-year
examSlug: dmtcl-ae-ict-2023
examInstitute: DMTCL
examPost: Assistant Engineer (ICT)
examYear: 2023
examDate: "2023-01-27"
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Max Heap is a Complete Binary Tree where every parent node's value is greater than or equal to its children's values—so the maximum element ALWAYS sits at the root.\n2. Because it is a complete binary tree, it stores compactly in a plain array with ZERO pointers: for 0-based index i, parent = (i - 1)/2, left = 2i + 1, right = 2i + 2 (for 1-based: i/2, 2i, 2i + 1).\n3. Core complexities: Peek max = O(1), Insert (bubble up) = O(log n), Extract-Max (swap root with last & heapify down) = O(log n), Build-Heap = O(n) — powering Priority Queues and Heap Sort!"
memoryHook: "A corporate promotion pyramid where every boss MUST outrank both direct reports—so the CEO (maximum) always sits in Seat 0 at the top, and if a stronger newcomer joins at the bottom, they bubble straight up!"
version: 1
tags:
  - data-structures
  - max-heap
  - binary-heap
  - priority-queue
  - heap-sort
  - dmtcl
  - written
---

## Problem Statement

What is a **Max Heap**? Explain its properties, array representation, insertion/deletion operations, time complexities, and applications.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Strict Corporate Rank Pyramid:** Imagine an office structured as a neat pyramid where every manager supervises at most **two** people directly below them. The company enforces just two simple rules:
1. **No Empty Gaps (Fill Top-to-Bottom, Left-to-Right):** You never start a brand-new floor until the floor above is 100% full, and on the bottom floor you always seat people strictly from left to right!
2. **Boss Always Outranks Subordinates:** Every manager's rank number MUST be **greater than or equal to** both people directly beneath them! (Notice: siblings sitting side by side do NOT need to be ordered left-to-right—only parent $\ge$ children matters!)

**Scene 2 -- Instant Champion Lookup & Hiring/Promoting:**
- **Who has the highest rank in the entire company?** Don't search at all—it is **always the person at the very top (the Root)**!
- **What happens when a powerhouse newcomer (rank `95`) is hired?** Place `95` in the very next open seat at the bottom-left. Then compare `95` with their boss: `95` is higher, so they **swap seats**! Keep bubbling `95` upward until either their new boss outranks them or `95` reaches the very top!
- **What happens when the top CEO retires?** Move the **very last person at the bottom-right** temporarily up into the empty CEO chair (to keep the pyramid gap-free!), then repeatedly swap them downward with their **larger** direct subordinate until the pyramid rule is restored!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Gap-free pyramid filled top-to-bottom, left-to-right | **Complete Binary Tree (Structure Property)** — height is strictly $\lfloor \log_2 n \rfloor$. |
| Every boss's value $\ge$ both subordinates' values | **Max-Heap Order Property**: $A[\text{parent}(i)] \ge A[i]$ for every non-root node $i$. |
| Seating the whole pyramid in one numbered row without arrows | **Array Representation** — zero pointer memory needed! |
| Newcomer swapping upward until boss $\ge$ newcomer | **Insert + Bubble-Up (`Sift-Up`)** — takes $O(\log n)$ time. |
| Last person taking root & swapping down with larger child | **Extract-Max + Max-Heapify (`Sift-Down`)** — takes $O(\log n)$ time. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Example Max Heap & Its Compact Array Representation

```text
Tree View:                      Array View (0-based indexing):
           [90]  <-- index 0
          /    \                Index: |  0  |  1  |  2  |  3  |  4  |  5  |
       [75]    [60]             Value: | 90  | 75  | 60  | 40  | 50  | 30  |
       /  \    /
    [40] [50] [30]
```

#### Index Formulas (Memorize Both Conventions!)

| Node Relation | 0-Based Array (`0 .. n-1`) | 1-Based Array (`1 .. n`) |
|---|---|---|
| **Root** | `0` | `1` |
| **Parent of `i`** | $\lfloor (i - 1) / 2 \rfloor$ | $\lfloor i / 2 \rfloor$ |
| **Left Child of `i`** | $2i + 1$ | $2i$ |
| **Right Child of `i`** | $2i + 2$ | $2i + 1$ |

*(Check on `75` at 0-based index `1`: parent = `(1-1)/2 = 0` (`90`), left = `2(1)+1 = 3` (`40`), right = `2(1)+2 = 4` (`50`) ✓!)*

### Walkthrough of Core Operations

1. **Insert(`85`) into `[90, 75, 60, 40, 50, 30]`:**
   - Append `85` at index `6` (right child of `60`): `[90, 75, 60, 40, 50, 30, 85]`.
   - Compare `85` with parent `60` (index `2`): `85 > 60` $\rightarrow$ **swap!** Array: `[90, 75, 85, 40, 50, 30, 60]`.
   - Compare `85` with parent `90` (index `0`): `85 <= 90` $\rightarrow$ **Stop!** Valid Max Heap restored!

2. **Extract-Max() from `[90, 75, 85, 40, 50, 30, 60]`:**
   - Save max root = **`90`**.
   - Move last element `60` to index `0` and shrink size by 1: `[60, 75, 85, 40, 50, 30]`.
   - **Heapify Down from index `0`:** children of `60` are `75` (idx 1) and `85` (idx 2). Larger child is **`85`**! Since `60 < 85`, swap `60` and `85` $\rightarrow$ `[85, 75, 60, 40, 50, 30]`.
   - New child of `60` (idx 2) is `30` (idx 5): `60 >= 30` $\rightarrow$ **Stop!** Returns **`90`**, new root is **`85`**!

### Time Complexities & Key Applications

| Operation | Time Complexity |
|---|---|
| **Find / Peek Maximum** | $O(1)$ |
| **Insert (`Push`)** | $O(\log n)$ |
| **Delete / Extract Maximum (`Pop`)** | $O(\log n)$ |
| **Build Max Heap from unsorted array** | $O(n)$ (bottom-up Floyd's algorithm) |
| **Search for arbitrary key** | $O(n)$ (heaps are NOT fully sorted!) |

- **Applications:** **Priority Queues** (OS job scheduling, emergency triage), **Heap Sort** ($O(n \log n)$ in-place sorting), finding **Top-K largest/smallest elements**, and graph algorithms (e.g., Dijkstra's / Prim's with Min-Heap).

### Why This Works & Why Not

- **Why a Max Heap is NOT a Binary Search Tree (BST):** In a BST, `Left < Root < Right` (so Inorder traversal is sorted and searching any key takes $O(\log n)$). In a Max Heap, BOTH children are simply `<= Root` (`40` and `50` can sit in any order under `75`!)—a Max Heap trades arbitrary search speed ($O(n)$) for guaranteed $O(1)$ max lookup, $O(\log n)$ insert/delete, and ultra-compact zero-pointer array storage!
- **Why Extract-Max swaps downward with the LARGER child (never the smaller child):** In `[60, 75, 85]`, if you swapped `60` with the smaller child `75`, `75` would become the parent of `85` (`75 < 85`), immediately breaking the Max-Heap property! Swapping with the **larger** child (`85`) guarantees the new parent outranks both children.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Max Heap** with **both** mandatory properties: (1) **Complete Binary Tree** + (2) **Parent $\ge$ Children** for every node.
2. Draw a small 6-node tree AND its matching **array representation** with parent/left/right index formulas.
3. Briefly explain **Insert (Sift-Up)** and **Extract-Max (Sift-Down)** with their exact complexities ($O(1)$ peek, $O(\log n)$ insert/delete, $O(n)$ build-heap) and 2–3 applications (**Priority Queue, Heap Sort**).

### High-Yield Exam Traps
1. **Confusing Max Heap with Binary Search Tree:** Remember: in a Max Heap, the left child CAN be larger than the right child (or smaller!)—only `parent >= left` and `parent >= right` is required!
2. **Thinking the Minimum Element Is Always at the Very Last Array Index:** False! The minimum element in a Max Heap is guaranteed to be at **one of the leaf nodes** (indices $\lfloor n/2 \rfloor$ to $n - 1$), NOT necessarily the very last slot!
3. **Forgetting the Complete Binary Tree Condition:** A skewed linked list `90 -> 75 -> 40` obeys `parent >= child` yet is **NOT** a valid Binary Max Heap because it violates the Complete Binary Tree shape property!
