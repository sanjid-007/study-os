---
id: bcs45-cse-q21c
title: Time Complexity & Why QuickSort Best-Case is O(n log n) vs. Worst-Case O(n^2)
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Asymptotic Analysis & QuickSort Recurrence Relations
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 12
hasErrata: false
inMistakeVault: true
quickSummary: "1. Time complexity measures how an algorithm's elementary operations grow as a function of input size n, expressed via Big-O (worst), Theta (tight), and Omega (best) notation.\n2. QuickSort achieves O(n log n) best/average case when pivots split arrays cleanly near 50/50: T(n) = 2T(n/2) + O(n).\n3. QuickSort degrades to O(n^2) worst case when the chosen pivot is ALWAYS the smallest or largest element (e.g., already sorted array with first/last pivot), creating lopsided 0 and (n-1) partitions: T(n) = T(n-1) + O(n) = O(n^2)."
memoryHook: "Balanced 50/50 pivots make QuickSort a short log2(n)-level tree (O(n log n)); picking the smallest or largest pivot every time turns it into a tilted n-level staircase peeling 1 element per step (n + (n-1) + ... + 1 = O(n^2))."
version: 1
tags:
  - algorithms
  - time-complexity
  - quicksort
  - recurrence-relations
  - sorting
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define time complexity of an algorithm. Mention in brief why the worst-case time complexity of QuickSort is $O(n^2)$ (compared to its $O(n \log n)$ best/average case).

## Story Analogy: Splitting a Stack of Exam Scripts

Imagine grading and sorting a stack of $n$ exam scripts using a **pivot score** to split the stack into a *Lower pile* and a *Higher pile*:

- **Best Case — Balanced 50/50 Splits ($O(n \log n)$):** Every time, you grab the **median** score (`50`). One pass splits $n$ papers cleanly into two equal halves ($n/2$ and $n/2$). Each round doubles the number of tiny piles while halving their size, so the whole deck finishes in only **$\log_2 n$ rounds** — doing $n$ comparisons per round gives **$O(n \log n)$**.
- **Worst Case — Lopsided 0 vs. $(n-1)$ Splits ($O(n^2)$):** Suppose the stack is **already sorted** (`10, 20, 30, 40, 50`) and you stubbornly pick the **last (largest)** paper as your pivot every single round! On Round 1, pivot `50` puts **4 papers** on the left and **0 papers** on the right. On Round 2, pivot `40` puts **3 papers** on the left and **0** on the right! Instead of halving the stack, you peel off **only 1 element per round** for $n$ full rounds — turning a balanced tree into a steep staircase costing $n + (n-1) + \dots + 1 = O(n^2)$!

## Part 1: Definition of Time Complexity

**Time complexity** is a mathematical measure of the amount of computational time (counted as the number of elementary operations — comparisons, assignments, arithmetic steps) an algorithm requires as a function of its **input size $n$**, independent of hardware speed or programming language.

It is classified using asymptotic notation:
- **Best-Case ($\Omega$):** Minimum time needed for the most favorable input.
- **Average-Case ($\Theta$):** Expected time over typical / random inputs.
- **Worst-Case ($O$):** Maximum upper bound on time for the most adversarial input (the primary guarantee in algorithm analysis).

## Part 2: QuickSort Best-Case $O(n \log n)$ vs. Worst-Case $O(n^2)$

QuickSort is a **Divide-and-Conquer** sorting algorithm that picks a **pivot**, partitions the array in $\Theta(n)$ time so elements $\le \text{pivot}$ sit left and elements $> \text{pivot}$ sit right, and recursively sorts both sides.

### 1. Best Case (and Average Case): $O(n \log n)$
When the pivot lands near the **median**, each partition divides $n$ elements into two balanced sub-arrays of size $\approx n/2$:

$$T(n) = 2T\!\left(\frac{n}{2}\right) + c \cdot n$$

By the **Master Theorem** ($a = 2, b = 2, f(n) = \Theta(n) = \Theta(n^{\log_2 2})$ — Case 2):
$$T(n) = \Theta(n \log n)$$

```text
Balanced Recursion Tree (Height = log2 n):
Level 0:            [   n   ]               --> work = c*n
                   /         \
Level 1:       [n/2]         [n/2]          --> work = c*n
               /   \         /   \
Level 2:    [n/4] [n/4]   [n/4] [n/4]       --> work = c*n
Total Work = (log2 n levels) * (c*n per level) = O(n log n)
```

### 2. Why Worst Case Is $O(n^2)$
Worst-case behavior triggers whenever the chosen pivot is **consistently the minimum or maximum element** of the current sub-array — for example:
- Input array is **already sorted (ascending or descending)** and the algorithm picks the **first** or **last** element as pivot, OR
- All elements are **identical** (with standard Lomuto partition).

Each partition produces the most **unbalanced split possible**: one sub-array of size **$0$** and one sub-array of size **$n - 1$**.

**Recurrence Relation & Derivation:**
$$T(n) = T(n - 1) + T(0) + c \cdot n = T(n - 1) + c \cdot n$$

Expanding step-by-step down to $T(1) = c$:
$$\begin{aligned}
T(n) &= c \cdot n + c \cdot (n - 1) + c \cdot (n - 2) + \dots + c \cdot 1 \\
     &= c \sum_{i=1}^{n} i = c \cdot \frac{n(n + 1)}{2} = \mathbf{O(n^2)}
\end{aligned}$$

```text
Skewed Worst-Case Recursion Tree (Height = n):
  [1, 2, 3, 4, 5]   (pivot = 5)  --> 4 comparisons
    /          \
[1,2,3,4]     [ ]   (pivot = 4)  --> 3 comparisons
   /    \
[1,2,3] [ ]         (pivot = 3)  --> 2 comparisons
  /  \
[1,2] [ ]           (pivot = 2)  --> 1 comparison
 /
[1]                 Total = 4 + 3 + 2 + 1 = 10 = n(n-1)/2 = O(n^2)
```

### How to Avoid Worst-Case $O(n^2)$ in Practice
- **Randomized QuickSort:** Pick a uniformly random pivot -> expected time is **$O(n \log n)$** on *every* input (including sorted arrays!).
- **Median-of-Three Pivot:** Choose the median of `{first, middle, last}` elements.
- **Introsort (C++ `std::sort`):** Switches automatically to HeapSort if recursion depth exceeds $2\log_2 n$, guaranteeing $O(n \log n)$ worst-case time!

## Written Exam Angle (How to Score Full Marks)

- **State the exact trigger condition:** Explicitly write *"Pivot is always the smallest or largest element (e.g., already-sorted array using first/last pivot), creating a $0$ and $(n-1)$ partition."*
- **Write the 3-line recurrence expansion:** $T(n) = T(n-1) + cn \implies cn(n+1)/2 = O(n^2)$, paired with the skewed tree diagram for `[1, 2, 3, 4, 5]`.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Already-Sorted Input Trap):** Paradoxically, an **already sorted array** is the **BEST case** for Insertion Sort ($O(n)$), yet the **WORST case** for deterministic QuickSort with first/last pivot ($O(n^2)$)!
- **MCQ Trap #2 (QuickSort Auxiliary Space Complexity):** Because of recursion stack depth, QuickSort uses **$O(\log n)$** auxiliary stack space in the best/average case, but degrades to **$O(n)$** stack space in the worst case!
- **MCQ Trap #3 (QuickSort vs. MergeSort):** Standard QuickSort is **in-place** and **unstable** (worst case $O(n^2)$); MergeSort is **stable** and always **$O(n \log n)$**, but requires **$O(n)$** auxiliary array space.
