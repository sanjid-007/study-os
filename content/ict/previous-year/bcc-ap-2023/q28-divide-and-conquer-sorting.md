---
id: bcc-ap-2023-q28
title: "Sorting Algorithms Using the Divide and Conquer Technique (Merge Sort & Quick Sort)"
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures & Algorithms
topic: Divide and Conquer Sorting
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 28
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Merge Sort and Quick Sort are the two classic sorting algorithms built on the Divide and Conquer paradigm.\n2. Merge Sort splits the array cleanly in half, recursively sorts both halves, and merges them in guaranteed O(n log n) time (requiring O(n) extra space).\n3. Quick Sort partitions the array around a pivot element (smaller left, larger right) and recursively sorts both partitions in O(n log n) average time in-place (O(n^2) worst case)."
memoryHook: "Divide a giant deck of cards into tiny halves until 1 card remains, then stitch sorted halves cleanly back together (Merge Sort) or split around a middle pivot card (Quick Sort)!"
tags:
  - merge-sort
  - quick-sort
  - divide-and-conquer
  - sorting-algorithms
  - data-structures
  - bcc
  - written
---

## Problem Statement

Which **sorting algorithm(s)** use the **Divide and Conquer** technique?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Sorting 1,000 Exam Papers in Half the Time:** Imagine an examiner handed a messy stack of `1,000` exam scripts to sort by roll number. Comparing papers one by one from top to bottom would take hours! Instead, the examiner uses two clever "split-the-work" tricks:
- **Trick A (Split-and-Zip):** Cut the pile straight in half (`500` and `500`), hand each half to a helper who cuts it in half again, until every tiny pile has just `1` paper (already sorted!). Then zip two tiny sorted piles together in order, zip bigger piles together, until one perfectly sorted `1,000`-paper stack emerges!
- **Trick B (Pick-a-Middle-Card):** Pick one paper (say Roll `500`). Toss every roll smaller than `500` into the left tray and every roll bigger than `500` into the right tray. Now Roll `500` is permanently in its final spot -- just repeat the exact same trick on the left tray and right tray!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Breaking a huge sorting job into smaller identical sub-jobs | **Divide and Conquer Paradigm** (Divide -> Conquer recursively -> Combine). |
| Trick A: Cut in half, sort halves, zip together | **Merge Sort** (guaranteed $O(n \log n)$ time, stable, $O(n)$ extra space). |
| Trick B: Partition around a chosen roll number | **Quick Sort** ($O(n \log n)$ average time, in-place $O(\log n)$ stack space). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
**Merge Sort** and **Quick Sort** use the **Divide and Conquer** technique.

### Side-by-Side Comparison

| Algorithm | Divide Step | Conquer & Combine Step | Average / Worst Time | Extra Space | Stable? |
|---|---|---|---|---|---|
| **Merge Sort** | Splits array into two equal halves ($n/2$) | Recursively sorts both halves, then **merges** them in $O(n)$ | $O(n \log n)$ / **$O(n \log n)$** | $O(n)$ | **Yes** |
| **Quick Sort** | **Partitions** array around a pivot ($< \text{pivot}$ left, $> \text{pivot}$ right) | Recursively sorts left & right partitions (combine is trivial $O(1)$) | **$O(n \log n)$** / $O(n^2)$ | $O(\log n)$ stack | No (standard) |

### Recurrence Proof (Merge Sort)
$$T(n) = 2T\!\left(\frac{n}{2}\right) + \Theta(n) \implies T(n) = \mathbf{\Theta(n \log n)}$$
*(By Master Theorem Case 2, since $a = 2, b = 2, \log_2 2 = 1$ matching $n^1$.)*

### Why This Works & Why Not
- **Why Insertion Sort / Bubble Sort / Selection Sort are NOT Divide and Conquer:** They are *incremental / decrease-by-one* $O(n^2)$ algorithms that fix one element per pass instead of splitting the problem into independent subproblems of fractional size.
- **Spelling accuracy:** Always spell it **Merge Sort** (with an `e`, NOT "marge sort")!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Merge Sort** and **Quick Sort**.
2. **3-line summary:** Explain the 3 phases (**Divide -> Conquer -> Combine**) and state their $O(n \log n)$ complexity.

### Common Exam Traps
- **Naming Heap Sort as Divide and Conquer:** Heap Sort uses a **binary heap (selection via priority queue)**, NOT Divide and Conquer!
- **Misspelling "Merge Sort" as "Marge Sort":** Watch spelling carefully in written scripts!
