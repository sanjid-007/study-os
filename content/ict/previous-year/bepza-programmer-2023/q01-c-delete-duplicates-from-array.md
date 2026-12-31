---
id: bepza-2023-q1
title: C Program to Delete Duplicate Elements from an Unsorted Array
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Arrays & Duplicate Removal in C
category: previous-year
itemType: written
difficulty: medium
examSlug: bepza-2023
examInstitute: BEPZA
examPost: Programmer
examYear: 2023
examDate: "2023-11-03"
examAuthority: BEPZA
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  To delete duplicates from an UNSORTED array in C while keeping original order, maintain a unique prefix of length newLen and copy arr[i] only if it does not already exist in arr[0..newLen-1].
  Never compare only adjacent neighbors (arr[i] != arr[i+1]) unless the array is sorted first — adjacent comparison misses non-adjacent duplicates like {1, 2, 3, 1}!
memoryHook: "Unsorted array = check every newcomer against the clean guest list on the left before letting them in; adjacent check ONLY works after sorting."
tags:
  - c-programming
  - arrays
  - deduplication
  - algorithms
---

## Problem Statement

Write a C program to delete duplicate elements from an array.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is checking guests into a hall from a messy line of people where some guests accidentally got in line twice: `[1, 2, 3, 4, 2, 3, 5, 6, 7, 8, 1]`.

If Rahim only checks whether a person matches the **person standing right behind them**, he will completely miss the second `2`, the second `3`, and the second `1`, because they are standing far apart in the line!

Instead, Rahim marks off a **"Checked-In Clean Zone"** at the front of the hall. As he walks down the line one guest at a time:
1. He looks back at everyone already standing inside the Clean Zone.
2. If this guest is **NOT** inside the Clean Zone yet, Rahim moves them to the next spot in the Clean Zone.
3. If this guest is **already** inside the Clean Zone, Rahim quietly skips them!

When Rahim reaches the end of the line, the Clean Zone holds every unique guest in their exact original arrival order — zero duplicates left!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The messy arrival line | **Unsorted Input Array (`arr[0..n-1]`)** |
| The Checked-In Clean Zone at the front | **In-place Unique Prefix (`arr[0..newLen-1]`)** |
| Walking down the line one person at a time | **Outer Loop (`i = 0` to `n - 1`)** |
| Checking if the newcomer is already in the Clean Zone | **Inner Loop (`j = 0` to `newLen - 1`)** |
| Final count of people in the Clean Zone | **Updated Length (`*n = newLen`)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Verified Bug-Free C Program (Works on ANY Unsorted Array, In-Place)
```c
#include <stdio.h>

void removeDuplicates(int arr[], int *n) {
    if (*n <= 1) {
        return;
    }

    int newLen = 0;

    for (int i = 0; i < *n; i++) {
        int isDuplicate = 0;
        for (int j = 0; j < newLen; j++) {
            if (arr[i] == arr[j]) {
                isDuplicate = 1;
                break;
            }
        }
        if (!isDuplicate) {
            arr[newLen++] = arr[i];
        }
    }

    *n = newLen;
}

int main(void) {
    int arr[] = {1, 2, 3, 4, 2, 3, 5, 6, 7, 8, 1};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("Original Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);

    removeDuplicates(arr, &n);

    printf("\nArray without Duplicates: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    return 0;
}
```

### Dry-Run Walkthrough on `{1, 2, 3, 4, 2, 3, 5, 6, 7, 8, 1}`
- `i = 0..3` (`1, 2, 3, 4`): none found in `arr[0..newLen-1]` -> stored; `newLen = 4`, Clean Zone = `[1, 2, 3, 4]`.
- `i = 4` (`2`): matches `arr[1]` -> `isDuplicate = 1`, skipped!
- `i = 5` (`3`): matches `arr[2]` -> `isDuplicate = 1`, skipped!
- `i = 6..9` (`5, 6, 7, 8`): all new -> stored; `newLen = 8`, Clean Zone = `[1, 2, 3, 4, 5, 6, 7, 8]`.
- `i = 10` (`1`): matches `arr[0]` -> `isDuplicate = 1`, skipped!
- **Final Output:** `1 2 3 4 5 6 7 8` (`n = 8`).

### Complexity
- **Time:** $O(n^2)$ worst case, **Auxiliary Space:** $O(1)$ in-place.
- *(Faster alternatives if order doesn't matter or extra memory is allowed: Sort first in $O(n \log n)$ then adjacent-compare in $O(n)$, OR use a hash set in $O(n)$ average time and $O(n)$ space.)*

### Why This Works & Why Not
- **Why adjacent comparison (`arr[i] != arr[i+1]`) FAILS on unsorted arrays:** On `{1, 2, 3, 4, 2, 3, 5, 6, 7, 8, 1}`, NO two duplicates are next to each other, so adjacent comparison removes **zero** duplicates!
- **Why this in-place approach is safer than shifting elements left on every duplicate:** Shifting inside a triple-nested loop causes off-by-one `i--` bugs; maintaining a clean write index `newLen` is simpler, cleaner, and faster.

## 4. Written Exam Blueprint & Common Traps

1. **Always initialize `newLen = 0`** (uninitialized `int j;` causes undefined behavior!).
2. **Pass `&n` by pointer** so `main()` sees the new reduced array length.
3. **Classic Trap:** Writing the sorted-array `arr[i] != arr[i+1]` trick without sorting the array first — always check whether the prompt says "sorted" or general "an array"!
