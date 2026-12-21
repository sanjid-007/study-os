---
id: sb-adba-2024-q16
title: C Program to Compute Exponential Series e^x = 1 + x/1! + x^2/2! + x^3/3! + ...
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Loops, Recurrence Optimization & Taylor Series in C
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 16
hasErrata: false
inMistakeVault: false
quickSummary: "1. Each term of e^x = 1 + x/1! + x^2/2! + x^3/3! + ... is simply the previous term multiplied by (x / i) -- no separate power() or int factorial() needed!\n2. Using term = term * x / i inside a single for-loop avoids int factorial overflow (which crashes past 12!) and drops time complexity from O(n^2) to O(n).\n3. Dry run for x = 1, n = 3: term starts at 1 -> +1/1 (2.0) -> +1/2 (2.5) -> +1/6 (2.666667)."
memoryHook: "Never recompute power(x, i) and int factorial(i) from scratch (13! overflows 32-bit int!) -- recycle the previous term via term *= x / i in one O(n) loop."
version: 1
tags:
  - programming-c
  - taylor-series
  - loops
  - overflow-avoidance
  - sonali-bank
  - written
---

## Problem Statement

Write a C program to compute the sum of the exponential series up to $n$ terms:

$$e^x = 1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots + \frac{x^n}{n!}$$

## Story Analogy: Recycling Yesterday's Math Instead of Starting From Zero

Imagine climbing a staircase where Step 4 equals Step 3 multiplied by $\frac{x}{4}$:
- **Slow & risky way:** On every step $i$, walk all the way back to the ground floor to compute $x^i$ and $i!$ from scratch. Worse, in C a 32-bit `int` overflows at just **$13! = 6,227,020,800$**, giving garbage answers!
- **Smart way (Recurrence):** Notice how each term grows directly from the previous term:
  - Term `0`: $t_0 = 1$
  - Term `1`: $t_1 = t_0 \times \frac{x}{1} = \frac{x}{1!}$
  - Term `2`: $t_2 = t_1 \times \frac{x}{2} = \frac{x^2}{2!}$
  - Term `i`: $t_i = t_{i-1} \times \frac{x}{i}$

One single `double term = 1.0;` variable stays fast ($O(n)$), accurate, and never suffers `int` factorial overflow!

## Clean, Verified C Program

```c
#include <stdio.h>

double computeExp(double x, int n) {
    double sum = 1.0;   // Term 0: 1
    double term = 1.0;

    for (int i = 1; i <= n; i++) {
        term = term * x / i;
        sum += term;
    }
    return sum;
}

int main(void) {
    double x;
    int n;

    printf("Enter x: ");
    scanf("%lf", &x);

    printf("Enter number of terms n (for x^n / n!): ");
    scanf("%d", &n);

    if (n < 0) {
        printf("Invalid n: must be >= 0\n");
        return 1;
    }

    printf("e^%.2f = %.6f\n", x, computeExp(x, n));
    return 0;
}
```

## Small-Number Dry Run ($x = 1.0,\; n = 4$)

| Iteration `i` | Computation (`term = term * x / i`) | `term` | Running `sum` |
|---|---|---|---|
| Init (`0`) | Starting constant | `1.000000` | `1.000000` |
| `i = 1` | `1.0 * 1.0 / 1` | `1.000000` | `2.000000` |
| `i = 2` | `1.0 * 1.0 / 2` | `0.500000` | `2.500000` |
| `i = 3` | `0.5 * 1.0 / 3` | `0.166667` | `2.666667` |
| `i = 4` | `0.166667 * 1.0 / 4` | `0.041667` | **`2.708333`** |

*(Exact value: $e^1 \approx 2.718282$ -- already within $0.4\%$ after just 4 terms!)*

## Exam Tips & Common Traps

- **Format Specifier Trap in C:** Always use **`%lf`** inside `scanf` when reading a `double` (`%f` reads a `float` and causes undefined behavior on a `double`).
- **Integer Division Trap:** Because `term` and `x` are `double`, `term * x / i` automatically uses floating-point division (never integer truncation).
- **Avoid `int factorial(n)` Overflow:** 32-bit `int` maxes out at $2.14 \times 10^9$, so `13!` silently wraps negative -- the recurrence `term = term * x / i` completely avoids this bug and impresses technical graders.
