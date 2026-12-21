---
id: bcs45-ict281-q26a
title: C Program to Find Factorial of a Number Using Recursion
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Recursion & Call Stack
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "Recursive factorial breaks n! into n * (n - 1)! until it hits the base case 0! = 1 (or 1! = 1), then multiplies values back up the call stack.\nUse unsigned long long (supports up to 20!) and explicitly reject negative inputs so the recursion never triggers infinite stack overflow."
memoryHook: "Recursion is a chain of Russian dolls: peel down to base case 0! = 1, then multiply your way back out of every stacked call."
version: 1
tags:
  - c-programming
  - recursion
  - factorial
  - call-stack
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write a **C program** to find the **factorial** of a non-negative integer using **recursion**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine 5 friends standing in a queue and the teacher asks Person #5: *"What is $5!$?"*

Person #5 says: *"I only know it is $5 \times (\text{whatever Person \#4 tells me})$!"* — so #5 pauses and asks #4, who asks #3, who asks #2, who asks #1. Finally Person #1 knows the **base fact** (`1! = 1`) and hands `1` back. Each friend multiplies on the way back up: `2×1 = 2`, `3×2 = 6`, `4×6 = 24`, `5×24 = 120`!

In C, every paused friend sits on the **Call Stack** (the **winding phase**), hits the **base case** (`n <= 1`), and returns values upward (the **unwinding phase**).

## Mathematical Recurrence

$$n! = \begin{cases} 1 & \text{if } n = 0 \text{ or } n = 1 \quad (\text{Base Case}) \\ n \times (n - 1)! & \text{if } n > 1 \quad (\text{Recursive Step}) \end{cases}$$

## Clean C Implementation

```c
#include <stdio.h>

/* Recursive function to compute n! */
unsigned long long factorial(int n) {
    if (n == 0 || n == 1) {
        return 1ULL;                 /* Base case stops recursion */
    }
    return (unsigned long long)n * factorial(n - 1);
}

int main(void) {
    int n;

    printf("Enter a non-negative integer (0-20): ");
    if (scanf("%d", &n) != 1) {
        printf("Invalid input.\n");
        return 1;
    }

    if (n < 0) {
        printf("Error: Factorial is not defined for negative numbers.\n");
        return 1;
    }

    printf("%d! = %llu\n", n, factorial(n));
    return 0;
}
```

## Call-Stack Dry Run (`n = 5`)

```text
Winding (Pushing Stack Frames)        Unwinding (Returning Values)
------------------------------        ----------------------------
factorial(5) -> 5 * factorial(4)  <-- 5 * 24 = 120  (Final Result)
  factorial(4) -> 4 * factorial(3) <- 4 * 6  = 24
    factorial(3) -> 3 * factorial(2) <- 3 * 2 = 6
      factorial(2) -> 2 * factorial(1) <- 2 * 1 = 2
        factorial(1) -> returns 1 (Base Case!)
```

### Complexity Analysis
- **Time Complexity:** $O(n)$ (makes $n$ recursive calls, doing $O(1)$ work per call).
- **Space Complexity:** $O(n)$ due to $n$ active stack frames on the call stack (compared to $O(1)$ space for an iterative `for` loop).

## Written Exam Angle & MCQ Traps

- **Trap #1 (`0!` Base Case):** Always check `n == 0 || n == 1` (returning `1`), because mathematically **$0! = 1$**. Checking only `n == 1` causes `factorial(0)` to recurse infinitely into negative integers (`-1, -2, ...`) until **Stack Overflow**!
- **Trap #2 (`int` Overflow at `13!`):** A 32-bit signed `int` tops out at `2,147,483,647`, so `12! = 479,001,600` fits, while `13! = 6,227,020,800` overflows! Using `unsigned long long` (`%llu`) safely holds up to **`20!`** (`2,432,902,008,176,640,000`).
- **Trap #3 (Negative Guard):** Always validate `if (n < 0)` before invoking the recursive function.
