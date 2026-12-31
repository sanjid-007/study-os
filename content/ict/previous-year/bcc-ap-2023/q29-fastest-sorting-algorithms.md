---
id: bcc-ap-2023-q29
title: Fastest Sorting Algorithms & Time Complexity Limits
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Sorting Algorithms & Complexity
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 29
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Among comparison-based sorts, Merge Sort, Heap Sort, Timsort, and Quicksort (average) reach the fastest theoretical limit of O(n log n).
  When keys are bounded integers or short strings, non-comparison sorts like Counting Sort and Radix Sort run even faster in O(n + k) linear time.
memoryHook: "Comparing items hits an O(n log n) speed wall (Merge/Quick/Timsort); sorting into labeled buckets breaks into O(n) (Counting/Radix)."
tags:
  - sorting
  - merge-sort
  - quicksort
  - time-complexity
  - algorithms
---

## Problem Statement

Which are the fastest sorting algorithms?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim works in a large library and has to arrange 1,000 mixed-up books in alphabetical order before the doors open.

If he walks down the shelf comparing every book with its neighbor one step at a time, he will be stuck there until evening. Instead, he calls his team and tries two much smarter ways:

First, suppose the books have weird long titles and he can only hold two books at a time to ask, "Which one comes first?" The smartest method is to split the pile in half again and again until each tiny pile has one book, and then zip the sorted piles cleanly back together. Or he can pick one divider book, toss smaller titles to the left and larger titles to the right, and repeat on both sides. No matter how clever Rahim gets, mathematically there is a hard speed limit when you can only compare two books at a time.

Second, suppose every book instead has a simple shelf sticker numbered 1 to 100. Now Rahim does not compare books against each other at all! He puts 100 labeled baskets on the floor and drops every book straight into its matching basket in a single walk-through. That finishes in one straight pass — way faster than comparing pairs!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Comparing two books at a time to see which goes first | **Comparison-Based Sorting** (lower bound $\Omega(n \log n)$) |
| Splitting piles in half and zipping sorted halves back together | **Merge Sort** ($O(n \log n)$ guaranteed in all cases) |
| Picking a divider book and tossing smaller left, larger right | **Quicksort** ($O(n \log n)$ average, fastest in practice due to cache locality) |
| Dropping numbered books straight into labeled baskets without comparing | **Non-Comparison Sorting** (**Counting Sort**, **Radix Sort**, **Bucket Sort** — $O(n)$ linear time) |
| Real-world hybrid of splitting and sorting small runs | **Timsort** (used in Python & Java) / **Introsort** (used in C++ `std::sort`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

The answer depends on whether the algorithm sorts by **comparing elements** or by **exploiting key digits/ranges**:

| Algorithm | Category | Best Case | Average Case | Worst Case | Extra Space |
| --- | --- | --- | --- | --- | --- |
| **Merge Sort** | Comparison (Divide & Conquer) | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ |
| **Quicksort** | Comparison (Divide & Conquer) | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ |
| **Heap Sort** | Comparison (Binary Heap) | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ |
| **Timsort** | Hybrid (Merge + Insertion) | $O(n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ |
| **Counting / Radix Sort** | Non-Comparison | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ |

### Why Comparison Sorts Cannot Beat $\Omega(n \log n)$
There are $n!$ possible orderings of $n$ distinct items. Each yes/no comparison splits the remaining possibilities at most in half, forming a binary decision tree of height $h \ge \log_2(n!) = \Omega(n \log n)$ (by Stirling's approximation).

### Why This Works & Why Not
- **Why Merge Sort is the classic exam answer:** It guarantees $O(n \log n)$ even in the worst case and is **stable** (keeps equal elements in their original order).
- **Why Quicksort is often fastest in real RAM:** Even though its worst case is $O(n^2)$ on bad pivots, its inner loop is tiny, in-place, and CPU-cache friendly.
- **Why Counting/Radix Sort isn't used for everything:** It only works when keys are small integers or fixed-length strings — not arbitrary floating-point numbers or custom objects.

## 4. Written Exam Blueprint & Common Traps

1. **Direct Answer:** Name **Merge Sort**, **Quicksort** (average case), and **Heap Sort** as the fastest general-purpose comparison sorts ($O(n \log n)$), and briefly mention **Counting / Radix Sort** ($O(n)$) for bounded integer keys.
2. **Common Trap:** Saying Quicksort is $O(n \log n)$ in *all* cases — its worst case is $O(n^2)$ when the pivot is always the smallest or largest item (e.g., already sorted input with naive pivot selection).
3. **Quick Contrast:** Bubble Sort, Selection Sort, and Insertion Sort are $O(n^2)$ — slow for large $n$.
