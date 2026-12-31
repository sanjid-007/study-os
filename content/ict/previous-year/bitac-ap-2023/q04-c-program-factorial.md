---
id: bitac-ap-2023-q4
title: C Program to Compute Factorial of a Number
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Loops, Recursion & Factorial in C
category: previous-year
itemType: written
difficulty: easy
examSlug: bitac-ap-2023
examInstitute: BITAC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-10-27"
examAuthority: BUTEX
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  The factorial of a non-negative integer n (written n!) is 1 * 2 * 3 * ... * n, with 0! = 1 by definition.
  Use unsigned long long initialized to 1 (never 0!) and reject negative inputs; iterative runs in O(n) time and O(1) space.
memoryHook: "Start the multiplier jar at 1 (not 0!), multiply 1 through n, and guard against negative numbers."
tags:
  - c-programming
  - factorial
  - loops
  - recursion
---

## Problem Statement

Write a C program to find and display the factorial of a given non-negative integer.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is arranging **5 different trophies** in a neat row on a shelf and wants to know how many different ways he can order them.

- For the 1st spot on the left, he has **5** choices.
- Once one trophy is placed, **4** choices remain for the 2nd spot.
- Then **3** choices, then **2**, and finally **1** last trophy for the end.

To find the total arrangements, Rahim starts a running counter at **1** (never 0 — because multiplying by 0 would wipe out everything!) and multiplies `1 × 2 × 3 × 4 × 5 = 120`. And what if there are **0 trophies**? There is still exactly **1** way to leave an empty shelf — which is why `0! = 1`!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Running counter starting at `1` | `unsigned long long fact = 1;` |
| Multiplying step by step from `1` up to `n` | **`for` Loop** (`for (int i = 1; i <= n; i++)`) |
| Empty shelf still having 1 arrangement | **Base Case:** `0! = 1` |
| Refusing a negative trophy count | **Input Validation** (`if (n < 0)`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clean Iterative C Program (Optimal $O(n)$ Time, $O(1)$ Space)
```c
#include <stdio.h>

int main(void) {
    int n;
    unsigned long long fact = 1;

    printf("Enter a non-negative integer: ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Factorial is not defined for negative numbers.\n");
        return 1;
    }

    for (int i = 1; i <= n; i++) {
        fact *= i;
    }

    printf("Factorial of %d = %llu\n", n, fact);
    return 0;
}
```

### Dry-Run Walkthrough for `n = 5`
| Step (`i`) | Operation (`fact *= i`) | `fact` Value |
| --- | --- | --- |
| Start | Initialized | `1` |
| `i = 1` | `1 * 1` | `1` |
| `i = 2` | `1 * 2` | `2` |
| `i = 3` | `2 * 3` | `6` |
| `i = 4` | `6 * 4` | `24` |
| `i = 5` | `24 * 5` | **`120`** |

- For `n = 0`, the loop runs 0 times and prints `1` cleanly!

### Why This Works & Why Not
- **Why `unsigned long long` instead of `int`:** A 32-bit signed `int` overflows at `13!` (`6,227,020,800 > 2,147,483,647`), whereas 64-bit `unsigned long long` holds accurately up to `20!` (`2,432,902,008,176,640,000`).
- **Why iterative beats recursive in production:** Both take $O(n)$ time, but iterative uses $O(1)$ memory while recursion uses $O(n)$ call-stack frames.

## 4. Written Exam Blueprint & Common Traps

1. **Always check `n < 0`** before looping, and initialize `fact = 1`.
2. **Use `%llu`** format specifier for `unsigned long long`.
3. **Classic Trap:** Initializing `fact = 0` (always outputs `0`) or forgetting `0! = 1`.
