---
id: bpdb-2023-q14
title: Equilibrium Index of an Array — O(n) Prefix-Sum Function & Dry-Run Walkthrough
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Prefix Sums & Array Algorithms
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 14
hasErrata: false
inMistakeVault: true
quickSummary: "1. An equilibrium index i satisfies sum(arr[0..i-1]) == sum(arr[i+1..n-1]) — notice arr[i] itself is EXCLUDED from both left and right sums!\n2. Optimal O(n) time, O(1) space algorithm: precompute totalSum once, maintain running leftSum = 0, and at each index i check leftSum == totalSum - leftSum - arr[i]; if equal return i, else leftSum += arr[i].\n3. On A = {-7, 1, 5, 2, -4, 3, 0}, totalSum = 0; at i = 3, leftSum = -1 and rightSum = 0 - (-1) - 2 = -1 -> returns 3 (note: i = 6 is also balanced; returning index i, NEVER arr[i]!)."
memoryHook: "Like Balancing a Seesaw Without Weighing Every Box Twice: weigh ALL boxes once (totalSum), then slide your finger right one box at a time—Right Weight is simply Total minus Left minus the box under your finger!"
version: 1
tags:
  - equilibrium-index
  - prefix-sum
  - arrays
  - cpp
  - algorithms
  - bpdb
  - buet
  - written
---

## Problem Statement

Write a function `int equilibrium(int arr[], int n)` that, given an integer array `arr[]` of size `n`, returns an **equilibrium index** (if any) or **`-1`** if no equilibrium index exists.

An **equilibrium index** of an array is an index `i` such that the sum of elements at **lower indexes** is equal to the sum of elements at **higher indexes** (empty sides have sum `0`).

- **Example 1:** `A[] = {-7, 1, 5, 2, -4, 3, 0}` -> **Output:** `3`  
  *(Because `A[0] + A[1] + A[2] = -7 + 1 + 5 = -1` and `A[4] + A[5] + A[6] = -4 + 3 + 0 = -1`.)*
- **Example 2:** `A[] = {1, 2, 3}` -> **Output:** `-1`

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Finding the Exact Balance Point on a Seesaw:** Imagine `7` numbered boxes lined up on a long wooden plank: `[-7, 1, 5, 2, -4, 3, 0]`. You want to slide a single support stone directly underneath ONE box (`index i`) so that the total weight strictly to the **left** of the stone equals the total weight strictly to the **right** of the stone! (The box sitting directly on top of the stone presses straight down on the support, so it doesn't tip left or right.)

**Scene 2 -- The Slow Way vs. The Clever One-Pass Trick:**
- **The Slow Way:** Move the stone under box `0`, re-add every box to its left and right. Move to box `1`, re-add every box to its left and right all over again! For `100,000` boxes, that wastes billions of repeated additions!
- **The Clever Trick:** Weigh **ALL** boxes **once** at the very start (`total = -7 + 1 + 5 + 2 - 4 + 3 + 0 = 0`). Now slide your finger across the boxes from left to right keeping only one running number: `left_weight` (starts at `0`).
  - At ANY box `i`, you don't need to re-add the right side at all—because **`right_weight = total - left_weight - box[i]`**!
  - Check instantly: does `left_weight == right_weight`? If YES, shout out **`i`** and stop! Otherwise, add `box[i]` into `left_weight` and slide one step right!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Total weight of all boxes weighed once | **`totalSum`** computed in one $O(n)$ pass (use `long long` to avoid overflow). |
| Running weight strictly to the left of finger | **Prefix Sum `leftSum`** updated incrementally in $O(1)$ per step. |
| `total - left_weight - box[i]` | **Implicit Suffix Sum `rightSum`** — avoids a second loop AND avoids allocating an extra suffix array! |
| Returning `i` (box position, NOT box weight `arr[i]`) | **Equilibrium Index Return Value** (`0`-based index, or `-1` if none exists). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Definition

Index $i \in \{0, 1, \dots, n - 1\}$ is an equilibrium index if:

$$\sum_{j=0}^{i-1} \text{arr}[j] = \sum_{j=i+1}^{n-1} \text{arr}[j]$$

*(By convention, an empty sum at $i = 0$ on the left or $i = n - 1$ on the right equals $0$.)*

Since $\text{totalSum} = \text{leftSum} + \text{arr}[i] + \text{rightSum}$, we immediately get:

$$\text{rightSum} = \text{totalSum} - \text{leftSum} - \text{arr}[i]$$

### Optimal C / C++ Implementation ($O(n)$ Time, $O(1)$ Space)

```cpp
#include <iostream>
using namespace std;

int equilibrium(int arr[], int n) {
    long long totalSum = 0;
    for (int i = 0; i < n; i++) {
        totalSum += arr[i];
    }

    long long leftSum = 0;
    for (int i = 0; i < n; i++) {
        long long rightSum = totalSum - leftSum - arr[i];
        if (leftSum == rightSum) {
            return i;   // Return equilibrium INDEX (not arr[i]!)
        }
        leftSum += arr[i];
    }

    return -1;          // No equilibrium index exists
}

int main() {
    int a1[] = {-7, 1, 5, 2, -4, 3, 0};
    int n1 = sizeof(a1) / sizeof(a1[0]);
    cout << "Equilibrium index (a1): " << equilibrium(a1, n1) << "\n"; // Output: 3

    int a2[] = {1, 2, 3};
    int n2 = sizeof(a2) / sizeof(a2[0]);
    cout << "Equilibrium index (a2): " << equilibrium(a2, n2) << "\n"; // Output: -1
    return 0;
}
```

### Step-by-Step Dry Run on Example 1: `A = {-7, 1, 5, 2, -4, 3, 0}`

First pass: `totalSum = -7 + 1 + 5 + 2 + (-4) + 3 + 0 = 0`.

| Index `i` | `arr[i]` | `leftSum` (before `i`) | `rightSum = totalSum - leftSum - arr[i]` | `leftSum == rightSum`? | Next `leftSum` |
|---|---|---|---|---|---|
| `0` | `-7` | `0` | `0 - 0 - (-7) = 7` | No | `-7` |
| `1` | `1` | `-7` | `0 - (-7) - 1 = 6` | No | `-6` |
| `2` | `5` | `-6` | `0 - (-6) - 5 = 1` | No | `-1` |
| **`3`** | **`2`** | **`-1`** | **`0 - (-1) - 2 = -1`** | **YES -> return `3`!** | — |

*(Note: Index `6` is ALSO a valid equilibrium index because `leftSum = -7 + 1 + 5 + 2 - 4 + 3 = 0` and `rightSum = 0`! The problem asks for **an** equilibrium index, and our loop returns the first one, **`3`**.)*

### Step-by-Step Dry Run on Example 2: `A = {1, 2, 3}`

`totalSum = 6`:
- `i = 0` (`arr[0] = 1`): `leftSum = 0`, `rightSum = 6 - 0 - 1 = 5` (No) -> `leftSum = 1`.
- `i = 1` (`arr[1] = 2`): `leftSum = 1`, `rightSum = 6 - 1 - 2 = 3` (No) -> `leftSum = 3`.
- `i = 2` (`arr[2] = 3`): `leftSum = 3`, `rightSum = 6 - 3 - 3 = 0` (No) -> `leftSum = 6`.
- Loop ends -> returns **`-1`**.

### Complexity Comparison

| Approach | Time Complexity | Auxiliary Space |
|---|---|---|
| Nested Brute-Force Loops (recompute left & right per `i`) | $O(n^2)$ | $O(1)$ |
| Separate Prefix & Suffix Sum Arrays | $O(n)$ | $O(n)$ |
| **Total Sum + Running `leftSum` (Recommended)** | **$O(n)$** | **$O(1)$** |

### Why This Works & Why Not

- **Why the optimal $O(n)$ approach handles negative numbers effortlessly:** Notice Example 1 has negative numbers (`-7, -4`)! Some students mistakenly try a "two-pointer" algorithm moving whichever side has the smaller sum—**two pointers FAILS completely when negative numbers exist** because adding a negative number *decreases* a sum! Prefix-sum subtraction (`totalSum - leftSum - arr[i]`) works for **all** positive, negative, and zero integers!
- **Why you must check `leftSum == rightSum` BEFORE executing `leftSum += arr[i]`:** Because `arr[i]` itself is excluded from both the left sum and the right sum. Adding `arr[i]` before the comparison would corrupt `leftSum`.
- **Why `long long` is smart for `totalSum` and `leftSum`:** Summing $n$ large `int` values can easily exceed 32-bit `INT_MAX` ($\approx 2.1 \times 10^9$); using `long long` prevents silent integer overflow.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Explain the $O(n)$ prefix-sum idea in 2 lines: compute `totalSum` once, then scan `i = 0..n-1` checking `leftSum == totalSum - leftSum - arr[i]`.
2. Write the clean `int equilibrium(int arr[], int n)` function (using `long long` for sums, `0`-based indexing, returning `i` on match and `-1` if none).
3. Show the compact dry-run table for `{-7, 1, 5, 2, -4, 3, 0}` returning `3` and state **$O(n)$ time, $O(1)$ space**.

### High-Yield Exam Traps
1. **Returning `arr[i]` Instead of `i`:** The function asks for the equilibrium **index** (`3`), NEVER the array value (`arr[3] = 2`)!
2. **Off-by-One Loop Bounds (`i = 1` to `n`):** C/C++/Java arrays are `0`-indexed (`0` to `n - 1`)! Starting at `i = 1` misses `i = 0` (e.g., `{5, 2, -2}` has equilibrium index **`0`** where `leftSum = 0 == rightSum = 0`!), and going up to `i = n` reads out of bounds!
3. **Trying Two Pointers on Arrays With Negative Numbers:** Two pointers breaks on negative numbers; always use the `totalSum - leftSum - arr[i]` prefix-sum method!
