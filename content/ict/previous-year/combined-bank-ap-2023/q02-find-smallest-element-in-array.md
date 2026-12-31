---
id: cb-ap-2023-q2
title: Function to Find the Smallest Element in an Array (Algorithm & C Code)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & Programming
topic: Arrays & Linear Search
itemType: written
category: previous-year
difficulty: easy
examSlug: combined-bank-ap-2023
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-06-09"
examAuthority: BIBM
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Initialize smallest = arr[0] (NEVER 0!), then scan from index i = 1 to n - 1, updating smallest = arr[i] whenever arr[i] < smallest.\n2. Guard against invalid/empty arrays (n <= 0) before accessing arr[0], and return smallest after one full pass.\n3. Runs in O(n) time (exact n - 1 comparisons) and O(1) extra space—works identically for positive, negative, and mixed numbers."
memoryHook: "Crown the first person in line (arr[0]) as temporary champion—never crown a ghost named 0, or a line of positive heights will never beat the ghost!"
tags:
  - arrays
  - minimum-element
  - linear-scan
  - c-programming
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Write an algorithm and a function (in C) to find the **smallest element** from a given array of integers.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Picking the Lightest Suitcase at the Airport:** Imagine Rahim is helping a tour group of five friends find the lightest suitcase so it can go in the overhead cabin. The suitcases sit in a neat row, each with a weight tag: `18 kg`, `12 kg`, `25 kg`, `7 kg`, `14 kg`. Rahim does not have a giant whiteboard—he can only hold one sticky note in his hand saying *"Lightest Seen So Far."*

**Scene 2 -- The Smart First Pick:** Before looking at the rest of the row, Rahim picks up the **very first suitcase** (`18 kg`) and writes `18` on his sticky note. Now he walks down the line, checking one suitcase at a time:
- Suitcase 2 (`12 kg`): Is `12` lighter than `18`? **Yes!** Cross out `18`, write `12`.
- Suitcase 3 (`25 kg`): Is `25` lighter than `12`? **No.** Keep `12`.
- Suitcase 4 (`7 kg`): Is `7` lighter than `12`? **Yes!** Cross out `12`, write `7`.
- Suitcase 5 (`14 kg`): Is `14` lighter than `7`? **No.** Keep `7`.

When Rahim reaches the end of the row, the number on his sticky note (`7 kg`) is guaranteed to be the lightest suitcase in the entire group!

**Scene 3 -- What Goes Wrong If You Cheat with `0`:** Suppose Rahim lazily wrote `0 kg` on his sticky note before checking the first suitcase. Every single suitcase (`18, 12, 25, 7, 14`) is heavier than `0`, so Rahim never updates his note and proudly announces: *"The lightest suitcase weighs 0 kg!"*—a suitcase that does not even exist! Always start with the **first real suitcase** in the line.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Row of numbered suitcases | **Array** `arr[]` of size `n` (indexed `0` to `n - 1`). |
| Sticky note holding *"Lightest Seen So Far"* | Local variable `int smallest` (initialized to `arr[0]`). |
| Walking from the 2nd suitcase to the last | **`for` loop** iterating `i = 1` through `n - 1` (**Linear Scan**). |
| Comparing each suitcase against the sticky note | Conditional check `if (arr[i] < smallest)` updating `smallest = arr[i]`. |
| Checking if there are zero suitcases first | **Edge-case guard** (`if (n <= 0)`) preventing out-of-bounds memory reads. |
| Only using one sticky note regardless of line length | **$O(1)$ Auxiliary Space** and **$O(n)$ Time Complexity**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Algorithm

```text
Algorithm FindSmallest(arr, n):
1. If n <= 0, report error (empty array) and stop.
2. Set smallest = arr[0].
3. For i = 1 to n - 1:
       If arr[i] < smallest then
           smallest = arr[i]
4. Return smallest.
```

### Complete C Implementation

```c
#include <stdio.h>
#include <limits.h>

int findSmallest(const int arr[], int n) {
    if (n <= 0) {
        return INT_MAX; // Sentinel for invalid/empty array
    }

    int smallest = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < smallest) {
            smallest = arr[i];
        }
    }
    return smallest;
}

int main(void) {
    int data[] = {18, 12, 25, 7, 14};
    int n = (int)(sizeof(data) / sizeof(data[0]));

    printf("Smallest element = %d\n", findSmallest(data, n));
    return 0;
}
```

### Line-by-Line Dry Run

#### Case A: All-Positive Array `arr = [18, 12, 25, 7, 14]`, `n = 5`

| Step | Index `i` | `arr[i]` | Condition `arr[i] < smallest` | Updated `smallest` |
|---|---|---|---|---|
| Init | `0` | `18` | Initial assignment `smallest = arr[0]` | `18` |
| Loop 1 | `1` | `12` | `12 < 18` -> True | `12` |
| Loop 2 | `2` | `25` | `25 < 12` -> False | `12` |
| Loop 3 | `3` | `7` | `7 < 12` -> True | `7` |
| Loop 4 | `4` | `14` | `14 < 7` -> False | `7` |

Returns **`7`**.

#### Case B: All-Negative Array `arr = [-4, -15, -2, -9]`, `n = 4`
- Init: `smallest = -4`
- `i = 1`: `-15 < -4` -> True -> `smallest = -15`
- `i = 2`: `-2 < -15` -> False -> `smallest = -15`
- `i = 3`: `-9 < -15` -> False -> `smallest = -15`
- Returns **`-15`** (still completely accurate!).

### Complexity Analysis
- **Time Complexity:** $O(n)$ — makes exactly $n - 1$ comparisons (provably optimal for an unsorted array, since every element must be inspected at least once).
- **Space Complexity:** $O(1)$ — uses only two scalar variables (`smallest` and `i`).

### Why This Works & Why Not

- **Why `smallest = arr[0]` works for EVERY possible integer array:** `arr[0]` is guaranteed to be a genuine element present in the array, so the algorithm works for all-positive numbers, all-negative numbers, repeated values, and single-element arrays (`n = 1` skips the loop and returns `arr[0]`).
- **Why initializing `smallest = 0` is a FATAL bug:** For any array of positive integers like `[18, 12, 25, 7, 14]`, `arr[i] < 0` is never true, so the function falsely returns `0`!
- **Why sorting first (`qsort` then `arr[0]`) is worse:** Sorting takes $O(n \log n)$ time and modifies the original array, whereas a single linear scan finds the minimum in $O(n)$ time without touching the array.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write a clean function signature accepting the array and its length: `int findSmallest(const int arr[], int n)`.
2. Guard `n <= 0`, initialize `int smallest = arr[0];`, and loop from `i = 1` to `i < n`.
3. Include a quick 4-row dry run and state Time $O(n)$, Space $O(1)$.

### High-Yield Exam Traps
1. **Initializing `smallest = 0`:** The #1 exam-sheet mistake! Always initialize to `arr[0]` (or `INT_MAX` if scanning a stream without an array).
2. **Looping `i <= n` Instead of `i < n`:** Arrays in C are 0-indexed (`0` to `n - 1`). Reading `arr[n]` reads garbage memory outside the array (undefined behavior).
3. **Writing `sizeof(arr) / sizeof(arr[0])` Inside the Function:** In C, an array parameter decays to a pointer (`int *`), so `sizeof(arr)` inside `findSmallest()` returns the pointer size (4 or 8 bytes), NOT the array size! Always pass `n` as a separate parameter.
