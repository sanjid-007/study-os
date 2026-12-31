---
id: bpdb-2023-q4
title: Maximum Contiguous Subarray Sum via Kadane's Algorithm (A = [-2, 1, -3, -1, 2, 1, -5, 4])
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Dynamic Programming & Kadane's Algorithm
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "1. Kadane's Algorithm finds the maximum contiguous subarray sum in O(n) time and O(1) space using max_ending_here = max(A[i], max_ending_here + A[i]) and max_so_far = max(max_so_far, max_ending_here).\n2. Tracing A = [-2, 1, -3, -1, 2, 1, -5, 4] step-by-step: running best hits 3 at [2, 1], drops to -2 at -5, then restarts fresh at [4] to beat 3!\n3. Exact verified answer for A = [-2, 1, -3, -1, 2, 1, -5, 4]: Maximum Subarray Sum = 4, Subarray = [4] (index 7)."
memoryHook: "Like a Shopkeeper Tracking His Best Winning Streak: whenever your running cash balance sinks below zero, throw that ugly past away and start fresh today—on [-2, 1, -3, -1, 2, 1, -5, 4], the fresh final day [4] beats the earlier [2, 1] streak of 3!"
version: 1
tags:
  - kadanes-algorithm
  - maximum-subarray
  - dynamic-programming
  - algorithms
  - bpdb
  - buet
  - written
---

## Problem Statement

The **maximum subarray problem** is the task of finding a **contiguous subarray** with the largest sum within a given one-dimensional array of numbers.

Suppose the array is:

$$A = [-2,\; 1,\; -3,\; -1,\; 2,\; 1,\; -5,\; 4]$$

Find the **maximum subarray sum** and the corresponding **contiguous subarray** using an efficient algorithm, showing the complete trace.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Tracking Your Best Consecutive Profit Streak at a Tea Stall:** Imagine Rahim writes down his daily profit or loss for `8` consecutive days: `-2, +1, -3, -1, +2, +1, -5, +4`. He wants to brag to his friend about his **single best consecutive streak of days** (no skipping days in between!).

**Scene 2 -- One Simple Rule Every Morning:** Each morning when a new day's earnings arrive, Rahim asks himself one dead-simple question:
> *"Am I better off **extending** yesterday's streak by adding today, or **ditching** yesterday's streak and starting fresh with today alone?"*

Notice the rule: if yesterday's running total was **negative** (baggage!), carrying it forward only drags today down—so drop the baggage and start fresh today! Meanwhile, Rahim keeps a separate sticky note on the wall for the **all-time best streak** seen so far.

**Scene 3 -- Walking All 8 Days:**
- Day 0 (`-2`): Start at `-2`. Best ever = `-2` (`[-2]`).
- Day 1 (`+1`): Adding `-2` drags `+1` down to `-1`, so restart fresh at **`+1`**! Best ever = `1` (`[1]`).
- Day 2 (`-3`): `1 + (-3) = -2` (better than `-3` alone). Best stays `1`.
- Day 3 (`-1`): Past total `-2` is baggage, so restart at `-1`. Best stays `1`.
- Day 4 (`+2`): Past `-1` is baggage, so restart fresh at **`+2`**! Best jumps to `2` (`[2]`).
- Day 5 (`+1`): Past `+2` helps! Extend to `2 + 1 =` **`+3`**! Best jumps to `3` (`[2, 1]`).
- Day 6 (`-5`): `3 + (-5) = -2`. Best stays `3`.
- Day 7 (`+4`): Past `-2` is baggage, so restart fresh at **`+4`**! Since `4 > 3`, **new all-time best = `4`** (the single-day streak `[4]`)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Unbroken run of consecutive days (no skipping) | **Contiguous Subarray** `A[start..end]`. |
| Running profit of the streak ending today | **DP State `max_ending_here` (`cur`)** $= \max(A[i],\; \text{cur} + A[i])$. |
| Sticky note holding the all-time best streak | **Global Optimum `max_so_far` (`best`)** $= \max(\text{best},\; \text{cur})$. |
| Dropping negative baggage & restarting fresh | **Kadane's Algorithm Recurrence** ($O(n)$ time, $O(1)$ space). |
| Remembering which day the winning streak started and ended | **Index Tracking (`tempStart`, `bestStart`, `bestEnd`)**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Kadane's Algorithm (With Subarray Index Tracking)

For each index $i$ from $1$ to $n - 1$:

$$\text{cur}[i] = \max\big(A[i],\; \text{cur}[i-1] + A[i]\big)$$
$$\text{best} = \max(\text{best},\; \text{cur}[i])$$

```python
def max_subarray(A):
    cur = best = A[0]
    temp_start = best_start = best_end = 0

    for i in range(1, len(A)):
        if A[i] > cur + A[i]:
            cur = A[i]
            temp_start = i          # Restart a fresh subarray at index i
        else:
            cur = cur + A[i]        # Extend current subarray

        if cur > best:
            best = cur
            best_start = temp_start
            best_end = i

    return best, A[best_start:best_end + 1]
```

### Complete Step-by-Step Dry Run on `A = [-2, 1, -3, -1, 2, 1, -5, 4]`

| Index `i` | `A[i]` | `cur + A[i]` | Decision (`max(A[i], cur + A[i])`) | New `cur` | Active Subarray | `best` | Best Subarray So Far |
|---|---|---|---|---|---|---|---|
| `0` | `-2` | — | Initialize | `-2` | `[-2]` | `-2` | `[-2]` |
| `1` | `1` | `-2 + 1 = -1` | Restart at `1` (`1 > -1`) | `1` | `[1]` | `1` | `[1]` |
| `2` | `-3` | `1 + (-3) = -2` | Extend (`-2 > -3`) | `-2` | `[1, -3]` | `1` | `[1]` |
| `3` | `-1` | `-2 + (-1) = -3` | Restart at `-1` (`-1 > -3`) | `-1` | `[-1]` | `1` | `[1]` |
| `4` | `2` | `-1 + 2 = 1` | Restart at `2` (`2 > 1`) | `2` | `[2]` | `2` | `[2]` |
| `5` | `1` | `2 + 1 = 3` | Extend (`3 > 1`) | `3` | `[2, 1]` | `3` | `[2, 1]` |
| `6` | `-5` | `3 + (-5) = -2` | Extend (`-2 > -5`) | `-2` | `[2, 1, -5]` | `3` | `[2, 1]` |
| `7` | `4` | `-2 + 4 = 2` | Restart at `4` (`4 > 2`) | **`4`** | **`[4]`** | **`4`** | **`[4]`** |

### Independent Exhaustive Verification

- Best sum among single elements: `max(-2, 1, -3, -1, 2, 1, -5, 4)` = **`4`** (`[4]`).
- Best sum among all subarrays of length $\ge 2$:
  - `[2, 1] = 3`
  - `[-1, 2, 1] = 2`
  - `[2, 1, -5, 4] = 2`
  - `[1, -3, -1, 2, 1, -5, 4] = -1`
- Therefore, the exact maximum contiguous subarray sum is **`4`**, achieved by the contiguous subarray **`[4]`** (index `7`)!

### Complexity Analysis

- **Time Complexity:** **$O(n)$** (single linear scan through the array).
- **Auxiliary Space Complexity:** **$O(1)$** (only scalar variables).

### Why This Works & Why Not

- **Why initializing `cur = best = A[0]` beats initializing `best = 0`:** If ALL elements in the array are negative (e.g., `[-5, -2, -8]`), initializing `best = 0` would falsely return `0` (empty subarray) instead of the true largest non-empty subarray sum `-2`! Starting at `A[0]` handles all-negative arrays cleanly.
- **Why you must trace the EXACT given array instead of relying on memory:** This array looks almost identical to a famous textbook array (`[-2, 1, -3, 4, -1, 2, 1, -5, 4]`, whose max sum is `6` via `[4, -1, 2, 1]`), EXCEPT that the `4` at index 3 is absent here! Always run the trace mechanically on the exact numbers printed in the exam!
- **Why Kadane beats Brute Force ($O(n^2)$ / $O(n^3)$) and Divide-and-Conquer ($O(n \log n)$):** Because any negative prefix can never help a future subarray, Kadane prunes every useless prefix in $O(1)$ per step, achieving the optimal $O(n)$ lower bound.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Name **Kadane's Algorithm**, state its recurrence (`cur = max(A[i], cur + A[i])`, `best = max(best, cur)`), and state its complexity ($O(n)$ time, $O(1)$ space).
2. Write the clean pseudocode/code (including `temp_start`, `best_start`, `best_end` to output the subarray itself).
3. Show the **complete 8-row dry-run trace table** for `A = [-2, 1, -3, -1, 2, 1, -5, 4]` and clearly box the final verified answer: **Maximum Subarray Sum = `4`**, **Subarray = `[4]`**.

### High-Yield Exam Traps
1. **Autopilot Memory Trap (Writing `6` Without Checking!):** Because the input resembles a famous 9-element array missing one `4`, students who don't actually trace the numbers write `6`! Always sum your final subarray by hand to verify (`4 = 4`, whereas `1 - 3 - 1 + 2 + 1 - 5 + 4 = -1`).
2. **Non-Contiguous Subsequence Trap:** Do NOT cherry-pick all positive numbers (`1 + 2 + 1 + 4 = 8`)—a **subarray** MUST be strictly **contiguous**!
3. **All-Negative Array Bug:** Always initialize `max_so_far = A[0]` (NOT `0`) so all-negative inputs return the least negative element.
