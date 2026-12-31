---
id: bepza-2023-q2
title: Binary Search Algorithm — Walkthrough & Complexity
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Binary Search (Divide & Conquer)
category: previous-year
itemType: written
difficulty: easy
examSlug: bepza-2023
examInstitute: BEPZA
examPost: Programmer
examYear: 2023
examDate: "2023-11-03"
examAuthority: BEPZA
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Binary Search finds a target in a SORTED array by repeatedly checking the middle element and discarding half of the remaining search space on every step.
  Time complexity is O(log n) worst/average case (O(1) best case); iterative space complexity is O(1).
memoryHook: "Open a dictionary dead in the middle — throw away half the pages on every single check!"
tags:
  - binary-search
  - divide-and-conquer
  - algorithms
  - time-complexity
---

## Problem Statement

Explain the algorithm of Binary Search with an example and its time complexity.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is looking up the word **"Mango"** inside a thick 1,000-page alphabetical dictionary.

He would never start at page 1 (`Aardvark`) and flip one page at a time — that could take 500 flips! Instead, he pops the dictionary open right at **page 500** (`N`). Since `M` comes before `N`, he immediately **throws away pages 500 to 1,000** in one motion.

Next, he opens halfway through the remaining pages at **page 250** (`G`). Since `M` comes after `G`, he throws away pages 1 to 250. Each check slices the remaining pages cleanly in half: `1000 -> 500 -> 250 -> 125 -> 62 -> 31 -> 15 -> 7 -> 3 -> 1`. In just **10 tiny flips**, he finds the exact word out of 1,000 pages!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Dictionary MUST be in alphabetical order | **Precondition: Sorted Array** |
| First and last remaining pages | **`low`** and **`high`** pointers |
| Opening right in the middle | **`mid = low + (high - low) / 2`** |
| Throwing away the half that cannot contain the word | **Halving the Search Space** (`high = mid - 1` or `low = mid + 1`) |
| Taking at most 10 flips for 1,000 pages ($\log_2 1000 \approx 10$) | **$O(\log n)$ Time Complexity** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Pseudocode (Iterative — Optimal $O(1)$ Space)
```text
Algorithm BinarySearch(A[0..n-1], target):
    low = 0
    high = n - 1
    while low <= high:
        mid = low + (high - low) / 2
        if A[mid] == target:
            return mid
        else if A[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1   // Not found
```

### Concrete Walkthrough
Search for `target = 23` in sorted array `A = [4, 9, 15, 23, 31, 42, 58]` (`n = 7`):
| Step | `low` | `high` | `mid` | `A[mid]` | Action |
| --- | --- | --- | --- | --- | --- |
| 1 | `0` | `6` | `3` | `23` | Match found! Return index `3`. |

Search for `target = 42`:
| Step | `low` | `high` | `mid` | `A[mid]` | Action |
| --- | --- | --- | --- | --- | --- |
| 1 | `0` | `6` | `3` | `23 < 42` | Discard left half (`low = 4`) |
| 2 | `4` | `6` | `5` | `42 == 42` | Match found! Return index `5`. |

### Recurrence & Complexity
$$T(n) = T(n/2) + O(1) \implies T(n) = O(\log_2 n)$$
- **Best Case:** $O(1)$ (target is at the first `mid`).
- **Average & Worst Case:** $O(\log n)$.
- **Space:** $O(1)$ iterative ($O(\log n)$ recursive due to call stack).

### Why This Works & Why Not
- **Why Binary Search fails on unsorted arrays:** Discarding half the array relies on the guarantee that every element to the left of `mid` is $\le A[\text{mid}]$ and every element to the right is $\ge A[\text{mid}]$.
- **Why Binary Search is poor on Linked Lists:** Finding the middle node of a linked list takes $O(n)$ traversal, destroying the $O(\log n)$ speedup — Binary Search requires $O(1)$ **random access** (arrays).

## 4. Written Exam Blueprint & Common Traps

1. **Always state the precondition:** The array MUST be **sorted**.
2. **Use overflow-safe midpoint:** `mid = low + (high - low) / 2` (prevents integer overflow when `low + high` exceeds `INT_MAX`).
3. **Classic Trap:** Writing `while (low < high)` instead of `while (low <= high)` — that misses a 1-element target!
