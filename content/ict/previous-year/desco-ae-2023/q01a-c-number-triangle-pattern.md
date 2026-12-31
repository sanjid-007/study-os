---
id: desco-ae-2023-q1a
title: C Program to Print a Number Triangle Pattern (1 / 1 2 / 1 2 3 / 1 2 3 4)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Nested Loops & Pattern Printing
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-ae-2023
examInstitute: DESCO
examPost: Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Use an outer loop for row number i = 1..rows and an inner loop printing j = 1..i separated by spaces, followed by a newline after each row.
  For rows = 4, it prints 1 / 1 2 / 1 2 3 / 1 2 3 4 in O(rows^2) time and O(1) space.
memoryHook: "Outer loop picks the staircase step (row i); inner loop counts 1 up to i across that step, then hits Enter!"
tags:
  - c-programming
  - nested-loops
  - patterns
---

## Problem Statement

Write a C program to print the following number triangle pattern (for `rows = 4`):

```text
1
1 2
1 2 3
1 2 3 4
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is stacking numbered wooden blocks into a tiny staircase of 4 steps:
- On **Step 1**, he lays down block `1`, then steps down to the next line.
- On **Step 2**, he lays down blocks `1` and `2`, then steps down to the next line.
- On **Step 3**, he lays down `1`, `2`, `3`, then steps down.
- On **Step 4**, he lays down `1`, `2`, `3`, `4`!

Notice the super simple rule: **whatever step number you are on (`i`), you count from `1` up to `i` and press Enter!**

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Moving down from Step 1 to Step 4 | **Outer `for` Loop** (`for (int i = 1; i <= rows; i++)`) |
| Placing blocks `1` through `i` on the current step | **Inner `for` Loop** (`for (int j = 1; j <= i; j++)`) |
| Moving to the start of the next line | `printf("\n");` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```c
#include <stdio.h>

int main(void) {
    int rows = 4;

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\n");
    }

    return 0;
}
```

### Dry-Run Trace (`rows = 4`)
- `i = 1`: `j = 1` -> prints `1`, then `\n`.
- `i = 2`: `j = 1, 2` -> prints `1 2`, then `\n`.
- `i = 3`: `j = 1, 2, 3` -> prints `1 2 3`, then `\n`.
- `i = 4`: `j = 1, 2, 3, 4` -> prints `1 2 3 4`, then `\n`.

**Complexity:** Total printed numbers $= \frac{n(n+1)}{2} \implies$ Time $O(n^2)$, Space $O(1)$.

### Why This Works & Why Not
- **Why print `j` (and NOT `i`):** Printing `j` produces `1 2 3 4` across row 4; printing `i` instead would produce `4 4 4 4`!

## 4. Written Exam Blueprint & Common Traps

1. **Write clean nested `for` loops** (`i = 1..rows`, `j = 1..i`), printing `j` inside and `"\n"` after the inner loop.
2. **Common Trap:** Putting `printf("\n");` *inside* the inner loop (prints every number on its own vertical line instead of a triangle!).
