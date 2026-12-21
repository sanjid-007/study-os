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
quickSummary: "1. Time complexity measures how an algorithm's count of elementary operations grows as a function of input size n, independent of hardware, expressed with Big-O (worst), Theta (tight), and Omega (best).\n2. QuickSort runs in O(n log n) best/average case when pivots split near 50/50: T(n) = 2T(n/2) + cn (log2 n balanced levels).\n3. QuickSort degrades to O(n^2) worst case when the pivot is ALWAYS the smallest or largest element (e.g., already-sorted input with first/last pivot), creating 0 vs. (n-1) splits: T(n) = T(n-1) + cn = cn(n+1)/2 = O(n^2)."
memoryHook: "A middle reference booklet cuts the stack cleanly in half for just log2(n) brisk rounds (O(n log n)); stubbornly grabbing the last booklet on an already-sorted stack peels off just one booklet per round, building a towering staircase costing n + (n-1) + ... + 1 = O(n^2)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Measuring Effort Instead of Stopwatch Seconds:** Imagine two teachers sorting bundles of exam booklets by score. One flips papers furiously while the other works calmly with tea. To judge which *sorting method* is smarter, a stopwatch is unfair because hand speed varies. Instead, you count how many score comparisons a method requires as the bundle grows from ten booklets to one thousand.

**Scene 2 -- The Split-in-Half Method at Its Best:** Consider a divide-and-rule method: pick one reference booklet, compare every other booklet against it, toss lower scores into a left pile and higher scores into a right pile, and repeat on each smaller pile until single booklets remain. On a lucky day, your reference holds a middle score, splitting one hundred booklets cleanly into fifty and fifty. Every round cuts each pile neatly in half, so even a huge bundle finishes in just a handful of brisk rounds.

**Scene 3 -- The Stubborn-Rule Disaster:** Now suppose an assistant hands you a bundle *already ordered* from lowest to highest (`10, 20, 30, 40, 50`), yet your rule stubbornly says, "Always pick the very last booklet as the reference." Round One picks `50`, leaving four booklets on the left and *none* on the right. Round Two picks `40`, leaving three on the left and *none* on the right.

**Scene 4 -- Why Peeling One by One Explodes:** Instead of halving the bundle each round, that lopsided choice peels off only *one booklet* per round. You keep scanning nearly the whole remaining pile again and again -- turning a few short halving rounds into a towering staircase of wasted comparisons.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Counting comparisons as bundle size grows (ignoring hand speed) | **Time Complexity** -- asymptotic growth of elementary operations as a function of input size $n$ |
| Reference booklet separating lower and higher scores | **Pivot Element** in QuickSort |
| Tossing lower scores left and higher scores right in one pass | **Partitioning Step** -- takes linear time $\Theta(n)$ per sub-array |
| Lucky middle reference splitting piles cleanly 50/50 | **Balanced Partition (Best/Average Case)** -- $T(n) = 2T(n/2) + cn = \Theta(n \log n)$ |
| Already-ordered bundle + stubbornly picking the last booklet | **Adversarial Worst-Case Input** -- pivot is consistently the minimum or maximum element |
| Producing `n - 1` booklets on one side and `0` on the other | **Maximally Unbalanced Partition** -- recurrence $T(n) = T(n - 1) + T(0) + cn$ |
| Steep staircase peeling off one booklet per round | **Skewed Recursion Tree of Depth $n$** -- total comparisons $\sum_{i=1}^{n-1} i = \frac{n(n-1)}{2} = O(n^2)$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Formal Definition of Time Complexity

**Time complexity** is a mathematical measure of the total computational time -- counted as the number of elementary operations (comparisons, assignments, arithmetic steps) -- an algorithm executes as a function of its **input size $n$**, completely independent of CPU clock speed, compiler, or programming language.

Asymptotic bounds classify growth rates as $n \to \infty$:
- **Best Case ($\Omega$):** Lower bound on running time for the most favorable input.
- **Average Case ($\Theta$):** Expected running time over a typical or random input distribution.
- **Worst Case ($O$):** Upper bound on running time for the most adversarial input (the primary performance guarantee).

### Part 2: QuickSort Best-Case $O(n \log n)$ vs. Worst-Case $O(n^2)$

QuickSort is a **Divide-and-Conquer** sorting algorithm: choose a **pivot**, partition the sub-array in $c \cdot n = \Theta(n)$ time so elements $\le \text{pivot}$ sit left and elements $> \text{pivot}$ sit right, then recursively sort both partitions.

#### 1. Best Case (and Average Case): $O(n \log n)$
When the pivot lands near the **median**, each partition divides $n$ elements into two balanced halves of size $\approx n/2$:

$$T(n) = 2T\!\left(\frac{n}{2}\right) + c \cdot n$$

Applying the **Master Theorem** ($a = 2, b = 2, n^{\log_b a} = n^1$, and $f(n) = c \cdot n = \Theta(n^{\log_2 2})$ -- Case 2):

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

#### 2. Why Worst Case Degrades to $O(n^2)$
The worst case triggers whenever the chosen pivot is **always the smallest or largest element** of the current sub-array. Common triggers include:
- The input is **already sorted (ascending or descending)** and deterministic QuickSort always picks the **first** or **last** element as pivot.
- All elements are **identical** under a standard 2-way Lomuto partition.

Every partition then yields the worst possible split: one sub-array of size **$n - 1$** and an empty sub-array of size **$0$**.

**Recurrence Relation & Algebraic Proof:**

$$T(n) = T(n - 1) + T(0) + c \cdot n = T(n - 1) + c \cdot n$$

Unrolling step by step down to the base case $T(1) = c$:

$$\begin{aligned}
T(n) &= c \cdot n + c \cdot (n - 1) + c \cdot (n - 2) + \dots + c \cdot 1 \\
     &= c \sum_{i=1}^{n} i = c \cdot \frac{n(n + 1)}{2} = \mathbf{O(n^2)}
\end{aligned}$$

#### Concrete Worst-Case Dry-Run on `[10, 20, 30, 40, 50]` (Last-Element Pivot)

```text
Skewed Worst-Case Recursion Tree (Height = n = 5):
  [10, 20, 30, 40, 50]  (pivot = 50) --> 4 comparisons -> Left: [10,20,30,40], Right: []
        /           \
  [10, 20, 30, 40]  [ ] (pivot = 40) --> 3 comparisons -> Left: [10,20,30],    Right: []
       /        \
  [10, 20, 30]  [ ]     (pivot = 30) --> 2 comparisons -> Left: [10,20],       Right: []
      /     \
  [10, 20]  [ ]         (pivot = 20) --> 1 comparison  -> Left: [10],          Right: []
    /
  [10]                  Base case (0 comparisons)

Total comparisons = 4 + 3 + 2 + 1 = 10 = n(n - 1) / 2 = O(n^2)
```

### Summary Comparison of QuickSort Cases

| Case | Pivot Split Ratio | Recurrence | Time Complexity | Recursion Stack Space |
|---|---|---|---|---|
| **Best Case** | Balanced `n/2` and `n/2` | $T(n) = 2T(n/2) + cn$ | $\Omega(n \log n)$ | $O(\log n)$ |
| **Average Case** | Random / proportional split | $E[T(n)] = \Theta(n \log n)$ | $\Theta(n \log n)$ | $O(\log n)$ |
| **Worst Case** | Skewed `0` and `n - 1` | $T(n) = T(n - 1) + cn$ | **$O(n^2)$** | **$O(n)$** |

### Practical Ways to Prevent Worst-Case $O(n^2)$
- **Randomized QuickSort:** Pick a uniformly random pivot before partitioning -> expected time becomes **$O(n \log n)$** on *every* input (including sorted arrays).
- **Median-of-Three Pivot:** Select the median of `{first, middle, last}` elements to defeat sorted and reverse-sorted inputs.
- **3-Way Partitioning (Dutch National Flag):** Groups elements `< pivot`, `== pivot`, and `> pivot` separately so arrays with many duplicates finish in $O(n)$ instead of $O(n^2)$.
- **Introsort (used in C++ `std::sort`):** Monitors recursion depth and switches automatically to HeapSort if depth exceeds $2\log_2 n$, guaranteeing strict $O(n \log n)$ worst-case time.

### Why This Works & Why Not

- **Why Balanced (and Even Moderately Lopsided) Splits Stay $O(n \log n)$:** As long as each partition removes a constant *fraction* of the array -- even an ugly 90/10 split ($T(n) = T(0.9n) + T(0.1n) + cn$) -- the recursion tree height remains logarithmic ($\log_{10/9} n = O(\log n)$), keeping total work $O(n \log n)$.
- **Why Constant-Shrink Splits Fail Catastrophically:** When the pivot removes only a constant *count* of elements (`1` element per round instead of a fraction), tree height explodes from $\log_2 n$ to $n$. Because each level still performs linear partition work, $\text{height} \times \text{work/level}$ jumps from $O(\log n) \times O(n)$ to $O(n) \times O(n) = O(n^2)$.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Define time complexity clearly** (elementary operation count as a function of input size $n$, independent of machine speed; briefly name $O, \Theta, \Omega$).
2. **Contrast the two QuickSort recurrences side by side:** $T(n) = 2T(n/2) + cn \implies O(n \log n)$ vs. $T(n) = T(n-1) + cn \implies O(n^2)$.
3. **State the exact worst-case trigger explicitly** ("pivot is consistently the minimum or maximum element, such as an already-sorted array with first/last pivot, yielding a `0` and `n - 1` split").
4. **Show the 3-line arithmetic series expansion** ($c \cdot n(n+1)/2 = O(n^2)$) plus the tiny skewed tree diagram for `[10, 20, 30, 40, 50]` and mention 1–2 fixes (randomized pivot / median-of-three).

### Common Traps to Avoid
- **Trap 1 -- The Already-Sorted Paradox:** An already-sorted array is the **BEST case** for Insertion Sort ($O(n)$), yet it is the **WORST case** for naive deterministic QuickSort with first/last pivot ($O(n^2)$)!
- **Trap 2 -- Calling QuickSort $O(1)$ Space:** QuickSort is **in-place** (no auxiliary data array), but recursion still consumes **$O(\log n)$ stack space** in the best/average case and **$O(n)$ stack space** in the worst case!
- **Trap 3 -- Confusing QuickSort with MergeSort:** Standard QuickSort is **in-place** and **unstable** (worst case $O(n^2)$); MergeSort is **stable** and always **$O(n \log n)$**, but requires **$O(n)$** auxiliary array space.
