---
id: brdb-ap-2023-q5
title: C Program to Sort Numbers Smallest to Largest Using Bubble Sort
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Bubble Sort Implementation & Complexity
category: previous-year
itemType: written
difficulty: easy
examSlug: brdb-ap-2023
examInstitute: BRDB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-03-18"
examAuthority: BUET
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Bubble Sort repeatedly walks through the array comparing adjacent pairs (arr[j] and arr[j+1]) and swapping them whenever arr[j] > arr[j+1], causing the largest remaining number to "bubble" to the right end on every pass.
  Time complexity: O(n^2) average/worst case, O(n) best case (when optimized with a swapped flag on an already-sorted array); Space: O(1) in-place, Stable.
memoryHook: "Compare neighbors, swap if left > right — after Pass k, the k largest elements are already locked in place at the right end!"
tags:
  - bubble-sort
  - sorting
  - c-programming
  - algorithms
---

## Problem Statement

Write a C program to sort an array of integers from smallest to largest (ascending order) using **Bubble Sort**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine 5 students standing in a messy height line: `[6, -2, 5, 4, 9]`, and the gym teacher wants them ordered from shortest to tallest.

In **Round 1**, the teacher walks down the line comparing **two neighbors at a time**:
- Compare `6` and `-2`: `6` is taller -> **swap them!** (`[-2, 6, 5, 4, 9]`)
- Compare `6` and `5`: `6` is taller -> **swap them!** (`[-2, 5, 6, 4, 9]`)
- Compare `6` and `4`: `6` is taller -> **swap them!** (`[-2, 5, 4, 6, 9]`)
- Compare `6` and `9`: already in order -> keep!

Notice what just happened: the **tallest student (`9`)** has floated like an air bubble all the way to the far right end! In Round 2, the teacher doesn't even need to touch the last spot — the second tallest (`6`) bubbles into place. If an entire walk-through makes **zero swaps**, the line is already perfectly sorted and the teacher can stop early!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Walking down the line for Round 1, Round 2, ..., Round $n-1$ | **Outer Loop (`i = 0` to `n - 2`)** |
| Comparing two side-by-side neighbors (`arr[j]` vs `arr[j+1]`) | **Inner Loop (`j = 0` to `n - i - 2`)** |
| Trading spots using one empty chair (`temp`) | **3-Line Swap** |
| Stopping early when a full pass makes zero swaps | **`swapped` Flag Optimization** ($O(n)$ best case) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clean, Optimized Bubble Sort in C
```c
#include <stdio.h>

int main(void) {
    int arr[100], n;

    printf("Enter number of elements: ");
    if (scanf("%d", &n) != 1 || n <= 0 || n > 100) {
        return 1;
    }

    printf("Enter %d integers:\n", n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }

    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped) {
            break; // Already sorted!
        }
    }

    printf("Sorted list in ascending order:\n");
    for (int i = 0; i < n; i++) {
        printf("%d\n", arr[i]);
    }
    return 0;
}
```

### Sample Run & Complexity
Input: `5` elements -> `6, -2, 5, 4, 9`
Output: `-2, 4, 5, 6, 9`
- **Best Case (already sorted with `swapped` flag):** $O(n)$
- **Average & Worst Case:** $O(n^2)$
- **Auxiliary Space:** $O(1)$ (in-place)
- **Stability:** **Stable** (only swaps on strict `>`, keeping equal values in original relative order).

### Why This Works & Why Not
- **Why inner bound is `j < n - i - 1` (and NOT `n - 1`):** After `i` passes, the rightmost `i` elements are already in their final sorted positions, AND stopping at `- 1` ensures `arr[j + 1]` never reads out of array bounds!

## 4. Written Exam Blueprint & Common Traps

1. **Write clean nested loops** (`i < n - 1`, `j < n - i - 1`), include the `swapped` early-exit flag, and show a 1-line complexity summary.
2. **Classic Trap:** Writing `j < n - i` instead of `j < n - i - 1` — causes an **out-of-bounds memory read** at `arr[n]` on the first pass!
