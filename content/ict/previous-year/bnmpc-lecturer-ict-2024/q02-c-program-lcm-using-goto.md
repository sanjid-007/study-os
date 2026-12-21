---
id: bnmpc-2024-q2
title: C Program to Find LCM of Two Numbers Using goto Statement
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Control Flow & Number Theory
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "Start lcm at max(num1, num2) and check if (lcm % num1 == 0 && lcm % num2 == 0). If not, jump by lcm += max and branch back via goto check_lcm.\nStepping by max instead of +1 makes the search much faster; also guard against zero or negative inputs."
memoryHook: "Start at the bigger number and hop by multiples of that bigger number using goto until the smaller number divides evenly too."
version: 1
tags:
  - c-programming
  - lcm
  - goto
  - control-flow
  - bnmpc
  - written
---

## Problem Statement

Write a C program to find the **LCM (Least Common Multiple)** of two positive integers using the **`goto`** statement.

## Real-Life Story Analogy

Suppose two metro trains depart the same station right now:
- **Train A** returns to the platform every **12 minutes**.
- **Train B** returns to the platform every **18 minutes**.

When will BOTH trains arrive back at the platform at the exact same minute?
Instead of checking every single minute (`1, 2, 3...`), just watch the **slower train (`18 min`)**:
- At `18 min`: Train B is here, is `18` a multiple of `12`? **No** -> jump (`goto`) to the next arrival of Train B (`18 + 18 = 36 min`)!
- At `36 min`: Train B is here, is `36` a multiple of `12` (`36 % 12 == 0`)? **YES!** Both trains meet at **`36 minutes`** -- that's `LCM(12, 18) = 36`!

## Clean Verified C Program (Using `goto`)

```c
#include <stdio.h>

int main(void) {
    int num1, num2, max, lcm;

    printf("Enter two positive integers: ");
    scanf("%d %d", &num1, &num2);

    if (num1 <= 0 || num2 <= 0) {
        printf("Please enter positive integers greater than 0.\n");
        return 1;
    }

    max = (num1 > num2) ? num1 : num2;
    lcm = max;

check_lcm:
    if (lcm % num1 == 0 && lcm % num2 == 0) {
        printf("LCM of %d and %d is %d\n", num1, num2, lcm);
        return 0;
    }

    lcm += max;
    goto check_lcm;
}
```

## Step-by-Step Dry Run (`num1 = 12, num2 = 18`)

| Iteration | `max` | Current `lcm` | `lcm % 12 == 0`? | `lcm % 18 == 0`? | Action |
|---|---|---|---|---|---|
| 1 | `18` | `18` | `18 % 12 = 6` (False) | `0` (True) | `lcm += 18 -> 36`, `goto check_lcm` |
| 2 | `18` | `36` | `36 % 12 = 0` (True) | `36 % 18 = 0` (True) | Print `LCM of 12 and 18 is 36`, `return 0` |

Notice how stepping by `lcm += max` finds the answer in just **2 iterations** instead of `19` iterations if we had incremented by `lcm++`!

## Alternative Mathematical Identity (Best Practice Without `goto`)

For very large integers (or when `goto` is not required), compute GCD via Euclid's algorithm first:

$$\text{LCM}(a, b) = \frac{a}{\text{GCD}(a, b)} \times b$$

*(Dividing BEFORE multiplying prevents intermediate `int` overflow!)*

## Written Exam Angle

- Explicitly show the **label with a colon** (`check_lcm:`) and the **jump statement** (`goto check_lcm;`) -- forgetting the colon on the label is a syntax error.
- Using `lcm += max` instead of `lcm++` is a clean optimization that saves iterations and impresses examiners.
- Include the `num1 <= 0 || num2 <= 0` guard so `lcm % 0` can never cause a division-by-zero crash.

## Exam-Ready MCQ Traps

1. **Label Scope Trap:** In C, `goto` can only jump to a label within the **same function** -- it cannot jump across different functions.
2. **Zero Input Crash:** Computing `lcm % 0` triggers undefined behavior / runtime `SIGFPE` (division by zero); always ensure inputs are non-zero before modulo.
3. **Structured Programming Note:** While valid in C (and occasionally handy for clean error-cleanup exits), overuse of `goto` creates "spaghetti code"; loops (`while`/`for`) are preferred in production software.
