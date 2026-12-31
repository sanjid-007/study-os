---
id: c2b-oit-2024-q13
title: Worst-Case Time & Space Complexity of Quicksort and How It Occurs
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Divide and Conquer -- Quicksort Worst-Case Analysis
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 13
hasErrata: false
inMistakeVault: true
quickSummary: "1. Worst-case Time Complexity of Quicksort is O(n^2) because extreme pivot imbalance shrinks the subproblem by only 1 element per step: T(n) = T(n-1) + O(n) = O(n^2).\n2. Worst-case Space Complexity is O(n) for standard in-place recursive Quicksort due to the O(n)-deep call stack (NOT O(1)!), though recursing on the smaller side first with tail-call optimization caps stack space at O(log n).\n3. Worst case triggers when the pivot is consistently the smallest or largest element -- e.g., already sorted, reverse-sorted, or all-duplicate arrays with naive first/last pivot selection."
memoryHook: "Picking the tallest student every round leaves 0 students on the right and n-1 on the left -- turning a fast half-and-half tournament into a slow O(n^2) line-by-line crawl and stacking n sticky notes tall!"
version: 1
tags:
  - algorithms
  - quicksort
  - time-complexity
  - space-complexity
  - recursion-stack
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

What is the **worst-case time and space complexity of Quicksort**? Briefly explain **how this worst-case behavior can occur**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Fast Way to Line Up 100 Students.** Imagine a PE teacher lining up 100 students by height. Her clever trick is to pick **one student as the measuring stick**, send everyone shorter to the left half of the field and everyone taller to the right half, and then hand both halves to two assistant coaches to repeat the same trick. When she picks someone near the **middle height**, 100 splits into `50 + 50`, then `25 + 25`, then `12 + 12` -- finished in just ~7 quick rounds!

**Scene 2: The Disaster When Students Are Already Lined Up.** Now suppose the 100 students walk onto the field **already standing in order from shortest to tallest**, and the teacher blindly follows a fixed rule: *"Always pick the VERY FIRST student in line as the measuring stick!"*
- **Round 1:** She picks the shortest student. Zero people go left; **99 people** go right!
- **Round 2:** She picks the next shortest student. Zero people go left; **98 people** go right!
- **Round 3:** Zero go left; **97 people** go right!

Instead of chopping the crowd in half each round, she only removes **one single person per round** while walking past the entire remaining line (`99 + 98 + 97 + ... + 1` steps -- nearly `5,000` comparisons instead of `700`!).

**Scene 3: The Giant Stack of Sticky Notes (Hidden Memory Cost!).** Even though the teacher rearranges students right on the grass without renting a second field, every time she pauses a group to call an assistant for the remaining line, she puts a **reminder sticky note** on her clipboard so she knows where to return. Because she dives **100 levels deep** in one straight chain, her clipboard piles up **`100` sticky notes tall**! (Only if she always handles the *smaller* side first and reuses her own spot for the bigger side can she keep the clipboard tiny!)

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & Formula |
|---|---|
| Student picked as the measuring stick | **Pivot Element** |
| Splitting into `50 + 50` balanced halves | **Balanced Partitioning** $\implies T(n) = 2T(n/2) + \Theta(n) = O(n \log n)$ |
| Splitting into `0` and `n - 1` every single round | **Maximally Unbalanced Partitioning** $\implies T(n) = T(n - 1) + \Theta(n) = O(n^2)$ |
| Walking past `n-1, n-2, ..., 1` students | **Worst-Case Time Complexity** = $\sum_{k=1}^{n-1} k = \frac{n(n-1)}{2} = \mathbf{O(n^2)}$ |
| Rearranging right on the grass (no second field) | **In-Place Sorting** (no extra $O(n)$ array needed for partitioning) |
| Pile of `n` sticky notes on the teacher's clipboard | **Recursion Call-Stack Space** = **Worst-Case Space Complexity $O(n)$** |
| Always recursing on the smaller side first | **Tail-Call / Smaller-First Optimization** reducing worst-case stack space to **$O(\log n)$** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Worst-Case Time Complexity -- $O(n^2)$

When the pivot is always the smallest or largest element in the current subarray, partitioning splits size $n$ into subproblems of sizes $0$ and $n - 1$, after doing $\Theta(n)$ comparison work:

$$T(n) = T(n - 1) + T(0) + c \cdot n$$

Unrolling the recurrence step by step:

$$T(n) = c \cdot n + c(n - 1) + c(n - 2) + \dots + c \cdot 1 = c \cdot \frac{n(n + 1)}{2} = \mathbf{\Theta(n^2) = O(n^2)}$$

**Visualizing the Skewed Recursion Tree (`[1, 2, 3, 4, 5]`, always picking first element as pivot):**

```text
[1, 2, 3, 4, 5]   (pivot = 1, 4 comparisons)
   \
    [2, 3, 4, 5]  (pivot = 2, 3 comparisons)
       \
        [3, 4, 5] (pivot = 3, 2 comparisons)
           \
            [4, 5] (pivot = 4, 1 comparison)
               \
                [5] (base case)

Depth = n = 5 levels; Total comparisons = 4 + 3 + 2 + 1 = 10 = n(n-1)/2 -> O(n^2)!
```

### Part 2: Worst-Case Space Complexity -- $O(n)$ (and the $O(\log n)$ Optimization)

| Implementation Variant | Worst-Case Auxiliary Space | Reason |
|---|---|---|
| **Standard In-Place Recursive Quicksort** | **$O(n)$** | Partitioning uses $O(1)$ extra memory, **but** the recursion call stack reaches depth $n$ on maximally unbalanced splits! |
| **In-Place + Tail-Call Optimization (Recurse on Smaller Side First)** | **$O(\log n)$** | Always recurse on the smaller partition (size $\le n/2$) and loop iteratively on the larger partition $\implies$ stack depth never exceeds $\lfloor \log_2 n \rfloor$. |
| **Non-In-Place Quicksort (Allocating Subarrays)** | **$O(n)$** | Allocates temporary arrays of total size $O(n)$ at each active recursion path. |

### Part 3: How Worst-Case Behavior Occurs (3 Classic Triggers)

1. **Already Sorted or Reverse-Sorted Input With Fixed First/Last Pivot:** If the array is ascending (`[1, 2, 3, 4, 5]`) or descending (`[5, 4, 3, 2, 1]`) and the algorithm always selects the first or last element as pivot, *every single partition* yields a $0$ vs. $(n - 1)$ split.
2. **All Equal or Heavily Repeated Elements (Naive 2-Way Partition):** With standard Lomuto partitioning on `[7, 7, 7, 7, 7]`, all duplicates pile onto one side of the pivot, producing $0$ vs. $(n - 1)$ splits and $O(n^2)$ time!
3. **Adversarial Input Against Deterministic Pivot Rules:** Even a deterministic middle-element or fixed-rule pivot can be forced into $O(n^2)$ by a crafted input (known as an anti-quicksort sequence).

### How Modern Libraries Prevent Quicksort's Worst Case
- **Randomized Pivot Selection** (expected $O(n \log n)$ regardless of input order) or **Median-of-Three Pivot** (median of first, middle, last).
- **3-Way Partitioning (Dutch National Flag)** for duplicate-heavy inputs (`< pivot`, `== pivot`, `> pivot`).
- **Introsort** (used in C++ `std::sort`): switches automatically to Heapsort if recursion depth exceeds $2 \log_2 n$, guaranteeing strict $O(n \log n)$ worst-case time!

### Why This Works & Why Not

- **Why people wrongly say "In-place Quicksort uses $O(1)$ space":** They forget the **function call stack**! Even though no extra array is allocated, each active recursive call pushes a stack frame (`low`, `high`, return address). In the worst case of $n$ nested calls, that stack takes **$O(n)$** memory.
- **Why Quicksort is still widely preferred over Merge Sort in practice:** Its average time is $O(n \log n)$ with tiny constant factors, excellent CPU cache locality, and with randomized pivot + smaller-side-first recursion, the probability of hitting $O(n^2)$ on $n = 1000$ elements is smaller than winning the lottery billions of times in a row!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. State both headline answers right up front:
   - **Worst-Case Time Complexity:** **$O(n^2)$** (derive via $T(n) = T(n-1) + \Theta(n) = \frac{n(n-1)}{2}$).
   - **Worst-Case Space Complexity:** **$O(n)$** for standard in-place recursive Quicksort due to call-stack depth (plus mention **$O(\log n)$** with smaller-first tail-call optimization).
2. Draw the small **skewed recursion chain** on `[1, 2, 3, 4, 5]`.
3. Explain the **3 exact scenarios** that cause worst-case behavior (sorted/reverse-sorted + first/last pivot, many duplicate keys with naive partitioning, worst-case extreme pivot choices) and add a 1-line fix (Randomized / Median-of-Three pivot).

### High-Yield Traps to Avoid
1. **Writing $O(1)$ as Quicksort's Space Complexity:** NEVER claim standard recursive Quicksort is $O(1)$ space -- the recursion call stack is **$O(\log n)$ average / $O(n)$ worst case**!
2. **Blaming "Random Unsorted Input" for Worst Case:** Ironically, *already sorted* or *reverse-sorted* inputs trigger the worst case when picking the first or last element as pivot -- completely random inputs usually give $O(n \log n)$!
3. **Forgetting the Recurrence Proof:** Adding the 2-line proof $T(n) = T(n-1) + n \implies O(n^2)$ separates a full-marks script from a vague text answer.
