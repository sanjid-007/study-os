---
id: teletalk-2023-q5
title: Recursive Binary Search Program in C with Dry-Run Trace and Complexity
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Divide and Conquer & Binary Search
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. Recursive Binary Search requires a SORTED array: compute mid = low + (high - low) / 2, return mid if arr[mid] == target, else recurse left [low, mid - 1] if target < arr[mid] or right [mid + 1, high] if target > arr[mid].\n2. Base case: when low > high, the search window is empty, so return -1 (not found).\n3. Time complexity is O(log n) because every call halves the remaining search range; recursive Space complexity is O(log n) due to the function call stack."
memoryHook: "Looking up a word in a sorted dictionary: crack open the exact middle page, throw away the wrong half, and repeat on the surviving half until you land on the word or run out of pages!"
version: 1
tags:
  - algorithms
  - binary-search
  - recursion
  - c-programming
  - divide-and-conquer
  - teletalk
  - written
---

## Problem Statement

Write a **C program** to implement **Binary Search using a recursive function**, and trace how it searches for an element in a sorted array.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Finding Page "9" in a Sorted Price Catalog:** Imagine a slim, neatly sorted catalog containing `7` product prices in increasing order:
`1, 4, 7, 9, 16, 56, 70` (at slots `0` through `6`).
You want to find where price **`9`** sits. Instead of checking slot `0`, then slot `1`, then slot `2` one by one, you use the **Middle-Split Trick**:

**Scene 2 -- Halving the Catalog Each Call:**
1. Open the **exact middle slot** of `[0..6]`, which is slot **`3`**. Look at the number there: **`9`**! Wait—bullseye on the very first check!
2. What if you were searching for **`56`** instead?
   - Middle of `[0..6]` is slot `3` (value `9`). Since `56 > 9`, throw away slots `0..3` completely! Hand the right half `[4..6]` (`16, 56, 70`) to your helper.
   - Helper checks middle of `[4..6]`, which is slot `5` (value `56`)! Match found at index `5`!
3. What if you searched for **`10`** (which isn't in the list)?
   - `[0..6]` $\rightarrow$ mid `3` (`9 < 10`) $\rightarrow$ search `[4..6]`
   - `[4..6]` $\rightarrow$ mid `5` (`56 > 10`) $\rightarrow$ search `[4..4]`
   - `[4..4]` $\rightarrow$ mid `4` (`16 > 10`) $\rightarrow$ search `[4..3]`
   - Now the left fence (`4`) has crossed past the right fence (`3`)! Zero slots remain, so report **"Not found (`-1`)"**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Prices arranged strictly from smallest to largest | **Sorted Array Precondition** — Binary Search ONLY works on sorted data. |
| Opening the exact middle slot | **Midpoint Calculation**: `mid = low + (high - low) / 2` (prevents integer overflow!). |
| Handing the surviving half to a helper running the same steps | **Recursive Function Call** on `[low, mid - 1]` or `[mid + 1, high]`. |
| Left fence crossing past right fence (`low > high`) | **Base Case (Termination)** — returns `-1` indicating target is absent. |
| Cutting the catalog in half each step | **Logarithmic Time Complexity** $O(\log_2 n)$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete C Program

```c
#include <stdio.h>

int recursiveBinarySearch(int arr[], int low, int high, int target) {
    // Base case: search window is empty -> target not found
    if (low > high) {
        return -1;
    }

    // Overflow-safe midpoint calculation
    int mid = low + (high - low) / 2;

    if (arr[mid] == target) {
        return mid; // Target found at index mid
    }
    if (target < arr[mid]) {
        return recursiveBinarySearch(arr, low, mid - 1, target);  // Search left half
    }
    return recursiveBinarySearch(arr, mid + 1, high, target);     // Search right half
}

int main(void) {
    int arr[] = {1, 4, 7, 9, 16, 56, 70};
    int n = sizeof(arr) / sizeof(arr[0]);
    int target = 56;

    int foundIndex = recursiveBinarySearch(arr, 0, n - 1, target);

    if (foundIndex == -1) {
        printf("Element %d not found in the array.\n", target);
    } else {
        printf("Element %d found at index: %d\n", target, foundIndex);
    }

    return 0;
}
```

### Step-by-Step Dry-Run Trace (`arr = {1, 4, 7, 9, 16, 56, 70}`)

#### Example A: Searching for `target = 9`
| Call Depth | `low` | `high` | `mid` | `arr[mid]` | Comparison & Action |
|---|---|---|---|---|---|
| 1 | `0` | `6` | `3` | `9` | `arr[3] == 9` $\rightarrow$ **Return `3`** |

Output: `Element 9 found at index: 3`

#### Example B: Searching for `target = 56`
| Call Depth | `low` | `high` | `mid` | `arr[mid]` | Comparison & Action |
|---|---|---|---|---|---|
| 1 | `0` | `6` | `3` | `9` | `56 > 9` $\rightarrow$ recurse right `(4, 6)` |
| 2 | `4` | `6` | `5` | `56` | `arr[5] == 56` $\rightarrow$ **Return `5`** |

Output: `Element 56 found at index: 5`

### Recurrence Relation & Complexity

$$T(n) = T\!\left(\frac{n}{2}\right) + O(1) \implies T(n) = O(\log n)$$

| Case | Time Complexity | Space Complexity (Recursive) |
|---|---|---|
| **Best Case** (target is at middle) | $O(1)$ | $O(1)$ |
| **Average / Worst Case** | $O(\log n)$ | $O(\log n)$ (call stack frames) |

*(Iterative binary search uses $O(1)$ auxiliary space, while recursive binary search uses $O(\log n)$ stack space.)*

### Why This Works & Why Not

- **Why `low + (high - low) / 2` is safer than `(low + high) / 2`:** For huge arrays where `low` and `high` are close to `INT_MAX` ($2^{31} - 1$), `low + high` overflows into a negative number, crashing the array lookup! `low + (high - low) / 2` computes the exact same midpoint without ever overflowing.
- **Why you MUST exclude `mid` (`mid - 1` and `mid + 1`):** We already confirmed `arr[mid] != target`. If you passed `mid` instead of `mid - 1` or `mid + 1`, the window `[mid, mid]` could recurse forever (infinite recursion / stack overflow)!
- **Why Binary Search fails on unsorted arrays:** Binary Search discards half the array assuming all smaller elements sit left of `mid` and all larger elements sit right of `mid`. If the array is unsorted, it can throw away the half containing the target!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the precondition (**array must be sorted**).
2. Write the clean recursive function with base case (`if (low > high) return -1;`), overflow-safe `mid`, and exact left/right recursive calls (`mid - 1` and `mid + 1`).
3. Include a minimal `main()` driver demonstrating a call and printing the returned index (or "not found").
4. State **Time Complexity = $O(\log n)$** and **Recursive Space Complexity = $O(\log n)$**.

### High-Yield Exam Traps
1. **Using `low >= high` Instead of `low > high`:** If `low == high`, there is STILL **one** valid element left to inspect (`arr[low]`)! Returning `-1` when `low == high` falsely reports "not found" whenever the target sits in the final 1-element window!
2. **Forgetting the `return` Keyword Before Recursive Calls:** Writing `recursiveBinarySearch(arr, low, mid - 1, target);` without `return` throws away the found index!
3. **Writing `high = n` Instead of `high = n - 1`:** C arrays are 0-indexed (`0` to `n - 1`), so starting with `high = n` risks out-of-bounds memory access at `arr[n]`.
