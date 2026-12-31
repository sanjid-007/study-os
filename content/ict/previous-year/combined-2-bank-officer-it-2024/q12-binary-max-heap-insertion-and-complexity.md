---
id: c2b-oit-2024-q12
title: Binary Max-Heap Insertion Algorithm & Time/Space Complexity Analysis
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Priority Queues & Binary Max-Heap Insertion
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "1. Two-step insertion into a Binary Max-Heap: (a) append the new key at the end of the array (next open leaf slot) in O(1) to keep the tree complete, then (b) Heapify-Up (sift-up) by swapping with its parent floor((i-1)/2) until parent >= key or root is reached.\n2. Worst-case time complexity is O(log n) because the item climbs at most the tree height h = floor(log2 n); best-case is O(1).\n3. Auxiliary space complexity is O(1) for iterative Heapify-Up and O(log n) call-stack space for recursive Heapify-Up."
memoryHook: "New employee joins a company pyramid at the very bottom desk, then keeps swapping chairs upward with any boss who has a lower score until a bigger boss stops them -- climbing at most log2(n) floors!"
version: 1
tags:
  - data-structures
  - heap
  - max-heap
  - priority-queue
  - complexity-analysis
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Describe, and **estimate the costs (time and space complexity)** of, a procedure to **insert a new item into an existing binary max-heap**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Company Promotion Pyramid.** Imagine a neatly organized company sitting in a pyramid of floors where every manager MUST have a higher performance score than the two staff members directly under them. The top CEO always holds the highest score in the entire company (`50`), and every floor fills completely from left to right before anyone opens a new floor below.

**Scene 2: Hiring a Superstar (`45`) at the Bottom Desk.** A bright new employee with score **`45`** joins the company. Where does HR place them first? They do **NOT** squeeze them into the middle and shove everyone sideways -- that would ruin the whole neat floor plan! Instead, HR immediately assigns them the **very next empty desk at the bottom-right end** of the pyramid (directly under a manager scored `40`).

**Scene 3: Climbing Upward One Boss at a Time.** Now the newcomer looks straight up at their direct manager:
- *"My score is `45`, and my manager's score is `40` -- I beat my boss!"* So they **swap desks**! Now `45` sits where `40` was, and `40` moves down.
- Next, `45` looks up at their new boss: the CEO with score **`50`**.
- *"My score is `45`, and `50` is bigger than me -- I stop right here!"*

**Scene 4: Counting the Effort.** How many swaps could a brand-new superstar EVER make, even if their score were `99` and they became the new CEO? At most **one swap per floor** from bottom to top! Because every floor doubles the number of desks, a company of `1,024` people has only **`10` floors** -- so even in the worst case, a new hire reaches the very top in at most `10` quick swaps!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & Formula |
|---|---|
| Pyramid where every boss $\ge$ both subordinates | **Max-Heap Property**: `heap[parent(i)] >= heap[i]` |
| Filling every floor completely left to right | **Complete Binary Tree Shape Property** (stored compactly in an array!) |
| Assigning the very next empty bottom-right desk | **Append at End of Array (`heap[n] = key`)** in $O(1)$ time |
| Finding direct boss from desk number `i` | **Parent Index Formula** (0-based): `parent(i) = (i - 1) / 2` |
| Swapping upward until boss $\ge$ newcomer or CEO | **Heapify-Up / Sift-Up / Bubble-Up** procedure |
| Climbing at most 1 swap per floor | **Worst-Case Time Complexity** = $O(h) = O(\log n)$ |
| Doing swaps in-place with 1 temporary variable | **Iterative Auxiliary Space** = $O(1)$ (vs. $O(\log n)$ if recursive) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Array Representation of a Binary Max-Heap (0-Based Indexing)

Because a binary heap is always a **complete binary tree**, it needs zero pointers -- for any node at index `i`:
- $\text{Parent}(i) = \lfloor (i - 1) / 2 \rfloor$
- $\text{LeftChild}(i) = 2i + 1$
- $\text{RightChild}(i) = 2i + 2$

### Insertion Algorithm (Iterative Heapify-Up)

```c
void insertMaxHeap(int heap[], int *size, int key) {
    // Step 1: Append new item at the next available leaf slot -- O(1)
    int i = *size;
    heap[i] = key;
    (*size)++;

    // Step 2: Heapify-Up (restore max-heap property) -- O(log n)
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[parent] < heap[i]) {
            int temp = heap[parent];
            heap[parent] = heap[i];
            heap[i] = temp;
            i = parent; // Move up to parent's position
        } else {
            break;      // Max-heap property satisfied!
        }
    }
}
```

### Concrete Step-by-Step Dry-Run Trace (Insert `45` into `[50, 30, 40, 10, 20]`)

```text
Initial Max-Heap: [50, 30, 40, 10, 20]
         50
       /    \
     30      40
    /  \
  10    20

Step 1 (Append 45 at index 5): [50, 30, 40, 10, 20, 45]
         50
       /    \
     30      40
    /  \    /
  10    20 45   <-- Parent of idx 5 is idx (5-1)/2 = 2 (value 40)

Step 2 (45 > 40 -> Swap idx 5 and idx 2): [50, 30, 45, 10, 20, 40]
         50
       /    \
     30      45 <-- Parent of idx 2 is idx (2-1)/2 = 0 (value 50)
    /  \    /
  10    20 40

Step 3 (45 < 50 -> Stop!): Final valid Max-Heap = [50, 30, 45, 10, 20, 40]
```

### Cost Estimation (Time & Space Complexity)

#### 1. Time Complexity
- **Step 1 (Insert at end of array):** $O(1)$ (assuming capacity is available; $O(1)$ amortized for dynamic arrays).
- **Step 2 (Heapify-Up):** Each swap moves the node up one level toward the root. Since a complete binary tree with $n$ nodes has height $h = \lfloor \log_2 n \rfloor$:
  - **Worst-Case Time Complexity:** **$O(\log n)$** (when the new item is larger than every ancestor and bubbles all the way to the root).
  - **Best-Case Time Complexity:** **$O(1)$** (when the new item is $\le$ its immediate parent; 0 swaps!).
  - **Overall Worst-Case Cost:** $O(1) + O(\log n) = \mathbf{O(\log n)}$.

#### 2. Space Complexity (Auxiliary Space Beyond the Heap Array)
- **Iterative Implementation:** Only uses a constant number of local variables (`i`, `parent`, `temp`) $\implies$ **$O(1)$** auxiliary space.
- **Recursive Implementation:** Call stack grows with recursion depth up to tree height $h = \lfloor \log_2 n \rfloor$ $\implies$ **$O(\log n)$** auxiliary space.

### Why This Works & Why Not

- **Why inserting at the end first is essential:** Placing the new element at the next open leaf guarantees the **complete binary tree shape** stays intact, so the only rule that might break is the single vertical path from that leaf up to the root -- never affecting sibling subtrees!
- **Why sibling order does NOT matter in a heap:** Notice that `30` (left) is smaller than `45` (right) in `[50, 30, 45, 10, 20, 40]`, and that is 100% valid! A max-heap only enforces `parent >= children`, NOT `left < right` (unlike a Binary Search Tree).
- **Why iterative Heapify-Up is preferred in production:** It avoids $O(\log n)$ function-call stack overhead and runs in strict $O(1)$ extra space.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. State the two defining properties of a Binary Max-Heap (**Complete Binary Tree** + **Parent $\ge$ Children**).
2. Explain the **2-step insertion procedure** (Append at end $\to$ Heapify-Up via parent index $\lfloor (i-1)/2 \rfloor$) with clean pseudocode/C code.
3. Walk through a concrete **numeric array + tree trace** (e.g., inserting `45` into `[50, 30, 40, 10, 20]`).
4. Explicitly state **Time Complexity** ($O(\log n)$ worst-case, $O(1)$ best-case) AND **Space Complexity** ($O(1)$ iterative vs. $O(\log n)$ recursive).

### High-Yield Traps to Avoid
1. **Confusing Heapify-Up (Insertion) With Heapify-Down (Extract-Max):** Insertion starts at the **bottom leaf** and bubbles **up**; deletion of the root moves the last leaf to the root and sifts **down**.
2. **Writing Only Time Complexity and Forgetting Space Complexity:** "Estimate the costs" asks for BOTH time and space -- mentioning iterative $O(1)$ vs. recursive $O(\log n)$ space earns top marks!
3. **Mixing Up 0-Based vs. 1-Based Parent Formulas:** For 0-based arrays, parent is $\lfloor (i-1)/2 \rfloor$; for 1-based arrays, parent is $\lfloor i/2 \rfloor$. Pick one convention and stay consistent throughout your trace.
