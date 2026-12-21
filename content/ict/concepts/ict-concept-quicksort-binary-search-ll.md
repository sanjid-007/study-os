---
id: ict-concept-quicksort-binary-search-ll
title: QuickSort Worst-Case O(n^2) & Why Binary Search Fails O(log n) on Linked Lists
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Algorithms
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "QuickSort hits O(n log n) when pivots cut piles near 50/50, but collapses to O(n^2) on already-sorted arrays with first/last pivots because every pass peels off only 1 element (0 and n-1 split -> n + (n-1) + ... + 1).\nBinary Search on a sorted linked list is like searching a rolled papyrus scroll: even if you only check O(log n) midpoints, physically unrolling pointers to reach them sums n/2 + n/4 + n/8 + ... = O(n) -- no better than Linear Search!"
memoryHook: "Lopsided 0 vs. (n-1) pivots turn QuickSort into an O(n^2) staircase, while missing O(1) random access turns Binary Search on a linked list into an O(n) geometric scroll-unrolling walk (n/2 + n/4 + n/8 = n)."
version: 1
tags:
  - concepts
  - algorithms
  - quicksort
  - binary-search
  - linked-list
  - time-complexity
---

## The Real-Life Story

Two famous algorithm "gotchas" share one root cause: **ignoring how data layout or split balance destroys logarithmic halving!**

- **QuickSort's Already-Sorted Paradox:** Imagine splitting a pile of exam scripts around a pivot score. Picking the median cuts $n \to n/2 \to n/4$ in just $\log_2 n$ balanced rounds (**$O(n \log n)$**). Now suppose the pile is **already sorted** (`10, 20, 30, 40, 50`) and you stubbornly pick the **last** script as pivot every round: pivot `50` peels off only itself, leaving `4` scripts on the left and `0` on the right! You do $n$ full rounds instead of $\log_2 n$, collapsing to $T(n) = T(n-1) + O(n) = \mathbf{O(n^2)}$ (fixed in practice by **Randomized** or **Median-of-Three** pivots).
- **Binary Search on a Linked List = Printed Book vs. Papyrus Scroll:** On a **sorted array** (printed book), jumping to `arr[mid]` takes **1 instant step ($O(1)$)**, yielding **$O(\log n)$**. On a **sorted linked list** (rolled papyrus scroll with no page numbers), reaching the middle forces walking $n/2$ pointers, then $n/4$, then $n/8$ — summing $n/2 + n/4 + n/8 + \dots + 1 = n - 1 = \mathbf{O(n)}$ total traversals, matching plain Linear Search!

## Why Examiners Love Testing This

- **Sorted Input Inversion Trap:** An already-sorted array is **BEST case ($O(n)$)** for Insertion Sort, yet **WORST case ($O(n^2)$)** for naive first/last-pivot QuickSort!
- **Comparisons vs. Total Time on Linked Lists:** Binary Search on a sorted linked list still performs only **$O(\log n)$ element comparisons**, but **$\Theta(n)$ pointer traversals** dominate total time to **$O(n)$**. To restore $O(\log n)$ search with linked nodes, upgrade to a **Skip List** or **Balanced BST (AVL / Red-Black Tree)**!
