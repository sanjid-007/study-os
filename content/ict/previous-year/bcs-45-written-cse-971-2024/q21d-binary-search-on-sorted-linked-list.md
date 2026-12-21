---
id: bcs45-cse-q21d
title: Why Binary Search Cannot Run in O(log n) on a Sorted Linked List
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Binary Search Requirements, Random Access & Geometric Series Analysis
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 13
hasErrata: false
inMistakeVault: true
quickSummary: "1. Verdict: Logically YES you can implement Binary Search on a sorted linked list (using slow/fast pointers to find mid), BUT it degrades from O(log n) to O(n) -- losing its entire advantage over Linear Search!\n2. Why? Linked lists lack O(1) random access (arr[mid]); walking pointers to each midpoint sums the geometric series n/2 + n/4 + n/8 + ... + 1 = O(n) node visits (even though key comparisons stay O(log n)).\n3. Example (n = 8, target = 70): Array Binary Search takes 3 jumps; Linked List Binary Search walks 4 + 2 + 1 = 7 nodes -- identical to Linear Search!"
memoryHook: "Binary Search on a printed book (Array) flips straight to page 500 in O(1); on a papyrus scroll (Linked List), reaching the middle still forces unrolling n/2 + n/4 + n/8 = n steps -- O(n), no better than Linear Search!"
version: 1
tags:
  - algorithms
  - binary-search
  - linked-list
  - time-complexity
  - data-structures
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Is it possible to apply Binary Search in a sorted linked list? Justify your answer with a proper example.

## Story Analogy: Printed Book vs. Ancient Papyrus Scroll

Suppose you want to find the word **"Mango"** inside a sorted 1,000-entry dictionary:

- **Sorted Array = Printed Book:** You flip straight to Page 500 in **1 instant jump ($O(1)$)**. Too late? Flip straight to Page 250 in 1 jump! In at most $\log_2(1000) \approx 10$ flips, you find "Mango" (**$O(\log n)$**).
- **Sorted Linked List = Ancient Papyrus Scroll:** Every entry is glued end-to-end on one long rolled-up scroll with no page numbers. Even if you vow to use Binary Search (*"First check entry #500, then #750, then #875..."*), **how do you reach entry #500?** You have to physically unroll **500 entries** by hand! Then to reach #750, you unroll **250 more entries**! Adding up your unrolling work ($500 + 250 + 125 + \dots \approx 1000$), you walked practically the **entire scroll** — zero speedup over simply reading from entry #1 (**Linear Search**)!

## Direct Answer & Core Justification

**Short Answer:** **Yes, it is logically possible** to execute Binary Search on a sorted linked list (by locating the middle node of the current sub-list using two pointers — slow & fast — and discarding half of the list after each comparison). **HOWEVER, it is NOT efficient**, because its time complexity degrades from **$O(\log n)$ to $O(n)$**, eliminating the sole reason for using Binary Search over simple Linear Search!

### Why Binary Search Requires Two Prerequisites
To achieve $O(\log n)$ time, Binary Search needs **both**:
1. **Sorted order** (satisfied by a sorted linked list), AND
2. **$O(1)$ Random Access** to the middle element via `arr[mid]` (**violated** by a linked list!).

### Mathematical Proof (Why Time Degrades to $O(n)$)
In a singly linked list of size $n$, finding the middle node requires traversing $n/2$ links sequentially:
- **Step 1:** Walk $\frac{n}{2}$ nodes to inspect the midpoint of $n$ elements.
- **Step 2:** Walk $\frac{n}{4}$ nodes to inspect the midpoint of the remaining $\frac{n}{2}$ elements.
- **Step 3:** Walk $\frac{n}{8}$ nodes, then $\frac{n}{16}$, $\dots$, down to $1$.

Summing the finite geometric series of pointer traversals:

$$T(n) = \frac{n}{2} + \frac{n}{4} + \frac{n}{8} + \dots + 1 = n\!\left(1 - \frac{1}{2^{\log_2 n}}\right) = n - 1 = \mathbf{\Theta(n)}$$

Notice the subtle distinction:
- **Element comparisons:** Still $O(\log n)$ (at most $\lfloor \log_2 n \rfloor + 1$).
- **Pointer traversals (dominant cost):** **$\Theta(n)$** — making overall time complexity **$O(n)$**, no faster than Linear Search (and actually slower in constant factors due to two-pointer overhead)!

## Worked Example: Searching for `70` in $n = 8$ Sorted Elements

Consider the sorted sequence: `10, 20, 30, 40, 50, 60, 70, 80` ($n = 8$, target = `70`).

```text
Sorted Linked List:
head -> [10] -> [20] -> [30] -> [40] -> [50] -> [60] -> [70] -> [80] -> NULL
```

### Trace 1: Binary Search on a Sorted Array (Direct Indexing)
1. Compute `mid = (0 + 7) / 2 = 3` -> jump directly to `arr[3] = 40` (`40 < 70`, search right half `4..7`). **1 step.**
2. Compute `mid = (4 + 7) / 2 = 5` -> jump directly to `arr[5] = 60` (`60 < 70`, search right half `6..7`). **1 step.**
3. Compute `mid = (6 + 7) / 2 = 6` -> jump directly to `arr[6] = 70` (**Found!**). **1 step.**
- **Total Array Accesses:** $1 + 1 + 1 = \mathbf{3}$ steps ($\approx \log_2 8$).

### Trace 2: Binary Search on the Sorted Linked List
1. **Range `[10..80]` (8 nodes):** Must walk sequentially `10 -> 20 -> 30 -> 40` to locate middle `40` (**4 node visits**). Since `40 < 70`, move `low` to `50`.
2. **Range `[50..80]` (4 nodes):** Must walk sequentially `50 -> 60` to locate middle `60` (**2 node visits**). Since `60 < 70`, move `low` to `70`.
3. **Range `[70..80]` (2 nodes):** Inspect `70` (**1 node visit**, **Found!**).
- **Total Linked List Node Visits:** $4 + 2 + 1 = \mathbf{7}$ visits ($\approx n - 1$).
- **Compare with plain Linear Search:** `10 -> 20 -> 30 -> 40 -> 50 -> 60 -> 70` = **7 visits** (with simpler code and zero slow/fast pointer overhead)!

| Search Method | Data Structure | Key Comparisons | Node/Element Visits ($n=8$, target `70`) | Overall Time Complexity |
|---|---|---|---|---|
| **Binary Search** | Sorted Array | `3` | **`3`** | **$O(\log n)$** |
| **Binary Search** | Sorted Linked List | `3` | `7` (`4 + 2 + 1`) | **$O(n)$** |
| **Linear Search** | Sorted Linked List | `7` | `7` | **$O(n)$** |

## Written Exam Angle (How to Score Full Marks)

- **Give the balanced two-part verdict immediately:** *"Yes, it is logically possible, but it is inefficient because lack of random access degrades total time complexity from $O(\log n)$ to $O(n)$."*
- **Always write the geometric series proof** ($n/2 + n/4 + n/8 + \dots = n - 1 = O(n)$) AND the 8-element worked example (`10..80`) showing `4 + 2 + 1 = 7` visits vs. `3` array jumps!

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Comparisons vs. Total Time):** A favorite tricky MCQ asks: *"How many **element comparisons** does Binary Search make on a sorted linked list?"* Answer: **$O(\log n)$ comparisons** — ONLY when comparisons are extraordinarily expensive (e.g., comparing gigabyte-sized strings/files) could Binary Search on a linked list ever beat Linear Search! For normal numbers, pointer walking dominates at **$O(n)$**.
- **MCQ Trap #2 (How to Get $O(\log n)$ Search on Linked Nodes):** Upgrade the plain linked list to a **Skip List** (multi-level express-lane forward pointers) or a **Balanced Binary Search Tree (AVL / Red-Black Tree)** — both restore **$O(\log n)$** search without contiguous arrays!
