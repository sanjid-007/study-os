---
id: btcl-am-2023-q4
title: C/C++ Program to Replace All 0s in an Array
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Arrays & In-Place Conditional Replacement
category: previous-year
itemType: written
difficulty: easy
examSlug: btcl-am-tech-2023
examInstitute: BTCL
examPost: Assistant Manager (Technical)
examYear: 2023
examAuthority: BUET
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Traverse the array from i = 0 to size - 1; whenever arr[i] == 0, overwrite arr[i] = replacementValue in-place.
  Time complexity is O(n) (one single pass) and auxiliary space is O(1).
memoryHook: "Walk every slot once: if arr[i] == 0, swap in the replacement value right on the spot — O(n) time, O(1) extra memory!"
tags:
  - c-programming
  - arrays
  - loops
---

## Problem Statement

Suppose you have an array containing elements from `0` to `10` (which includes `0`s). Write a C/C++ program to replace all `0`s in the array with a given replacement value (e.g., `100` or `-1`).

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim inspects a shelf of 11 numbered price tags: `[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`. Any tag showing **`0`** is a placeholder that needs to be updated to **`100`**.

Rahim walks cleanly from the first tag (`index 0`) to the last tag (`index 10`), looking at each slot just once:
- Does this tag equal `0`? **Yes** -> erase `0` and write `100`!
- Otherwise -> leave it untouched and move to the next slot!

In a single straight pass, every `0` anywhere in the array is replaced without needing any extra shelf space!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Walking from slot `0` to `size - 1` once | **`for (int i = 0; i < size; i++)`** ($O(n)$ linear scan) |
| Checking whether the slot holds `0` | **`if (arr[i] == 0)`** |
| Writing the new value right over the old slot | **In-Place Replacement:** `arr[i] = replacement;` ($O(1)$ space) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```c
#include <stdio.h>

void replaceZeros(int arr[], int size, int replacement) {
    for (int i = 0; i < size; i++) {
        if (arr[i] == 0) {
            arr[i] = replacement;
        }
    }
}

int main(void) {
    int arr[] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    int size = sizeof(arr) / sizeof(arr[0]);
    int replacementValue = 100;

    printf("Original Array:\n");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\n");

    replaceZeros(arr, size, replacementValue);

    printf("Array after replacing 0s:\n");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\n");

    return 0;
}
```

### Sample Output
```text
Original Array:
0 1 2 3 4 5 6 7 8 9 10
Array after replacing 0s:
100 1 2 3 4 5 6 7 8 9 10
```
- **Time Complexity:** $O(n)$
- **Auxiliary Space:** $O(1)$ (modifies `arr` in-place via pointer decay).

### Why This Works & Why Not
- **Why `sizeof(arr) / sizeof(arr[0])` works in `main()` but NOT inside `replaceZeros()`:** Inside `replaceZeros(int arr[], ...)`, `arr` decays to an `int *` pointer, so `sizeof(arr)` returns pointer size (8 bytes) instead of array byte size — that's why passing `int size` explicitly is mandatory in C!

## 4. Written Exam Blueprint & Common Traps

1. **Write clean ISO C** (avoid `const int SIZE = 11; int arr[SIZE] = {...};` — variable-length array initialization is forbidden in standard C; use `int arr[] = {...};` or `#define SIZE 11`!).
2. **Classic Trap:** Writing `if (arr[i] = 0)` (single `=`) instead of `if (arr[i] == 0)` — accidentally overwrites every element with `0` and evaluates false!
