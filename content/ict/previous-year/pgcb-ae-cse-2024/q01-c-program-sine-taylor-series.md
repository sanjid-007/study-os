---
id: pgcb-2024-q1
title: C Program for Alternating Sine Taylor Series X - X^3/3! + X^5/5! - X^7/7! + ...
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Mathematical Series & Loops
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "Each term in the sine Taylor series X - X^3/3! + X^5/5! - X^7/7! + ... derives cleanly from the previous term via recurrence: term = -term * x * x / ((2 * k) * (2 * k + 1)) for k = 1 .. N-1 (starting with term = x, sum = x).\nUsing double floating-point arithmetic and this O(N) recurrence avoids factorial overflow (21! overflows 64-bit int!) and integer division truncation."
memoryHook: "Never compute huge powers and giant factorials separately -- multiply the previous term by -x*x / ((2k)*(2k+1)) in double precision for zero overflow and O(N) speed!"
version: 1
tags:
  - c-programming
  - taylor-series
  - sine-series
  - recurrence
  - pgcb
  - buet
  - written
---

## Problem Statement

Write a C program to compute the sum of the first $N$ terms of the alternating sine Taylor series:

$$S = X - \frac{X^3}{3!} + \frac{X^5}{5!} - \frac{X^7}{7!} + \dots \quad (N \text{ terms})$$

## Real-Life Story Analogy

Suppose you want to compute the `10th` term of this series (`-X^19 / 19!`):
- **Clumsy approach:** Calculate $X^{19}$ separately (huge number!) and $19! = 121{,}645{,}100{,}408{,}832{,}000$ separately (almost overflows 64-bit integers -- and by term 12, `23!` completely overflows!), then divide them.
- **Smart Relay-Race approach (Recurrence):** Notice how each runner simply takes the baton (`previous term`) and adjusts it by ONE tiny ratio:
  - From $X$ to $-\frac{X^3}{3!}$: multiply by $\frac{-X^2}{2 \times 3}$!
  - From $-\frac{X^3}{3!}$ to $+\frac{X^5}{5!}$: multiply by $\frac{-X^2}{4 \times 5}$!
  - From $+\frac{X^5}{5!}$ to $-\frac{X^7}{7!}$: multiply by $\frac{-X^2}{6 \times 7}$!

Both the sign flip (`-`), the two extra powers of $X$ (`* x * x`), and the two new factorial factors (`(2k) * (2k + 1)`) happen in **one clean floating-point line** -- keeping numbers small, fast, and overflow-free!

## Mathematical Recurrence Derivation

Let the terms be indexed $k = 0, 1, 2, \dots, N-1$:

$$t_k = (-1)^k \frac{X^{2k+1}}{(2k+1)!}$$

Taking the ratio of consecutive terms:

$$\frac{t_k}{t_{k-1}} = \frac{(-1)^k X^{2k+1} / (2k+1)!}{(-1)^{k-1} X^{2k-1} / (2k-1)!} = -\frac{X^2}{(2k)(2k+1)}$$

Therefore:
- **Base case ($k = 0$):** $t_0 = X$, $\text{sum} = t_0$
- **Recurrence ($k = 1 \dots N-1$):** $t_k = -t_{k-1} \cdot \dfrac{X^2}{(2k)(2k+1)}$, and $\text{sum} \mathrel{+}= t_k$.

## Clean Verified C Program

```c
#include <stdio.h>

int main(void) {
    double x, term, sum;
    int n, k;

    printf("Enter value of X (in radians): ");
    scanf("%lf", &x);

    printf("Enter number of terms N: ");
    scanf("%d", &n);

    if (n <= 0) {
        printf("Sum = 0.000000\n");
        return 0;
    }

    term = x;   /* Term 1 (k = 0): +X */
    sum = term;

    for (k = 1; k < n; k++) {
        term = -term * x * x / ((2.0 * k) * (2.0 * k + 1.0));
        sum += term;
    }

    printf("Sum of %d terms = %.6f\n", n, sum);
    return 0;
}
```

## Step-by-Step Dry Run (`X = 1.0`, `N = 4`)

| Loop Index `k` | Term Formula | Computed `term` | Cumulative `sum` |
|---|---|---|---|
| Init (`k = 0`) | $+X$ | `+1.000000` | `1.000000` |
| `k = 1` | $-1.0 \times \frac{1.0^2}{2 \times 3}$ | `-0.166667` | `0.833333` |
| `k = 2` | $+0.166667 \times \frac{1.0^2}{4 \times 5}$ | `+0.008333` | `0.841667` |
| `k = 3` | $-0.008333 \times \frac{1.0^2}{6 \times 7}$ | `-0.000198` | **`0.841468`** |

**Verification:** True $\sin(1\text{ radian}) \approx \mathbf{0.841471}$ -- accurate to 5 decimal places in just 4 terms!

## Written Exam Angle

- **ALWAYS use `double`** (NEVER `int`!) for `x`, `term`, and `sum` -- dividing terms by `3!, 5!, 7!` produces fractions (`-0.166667`, `0.008333`) that `int` would truncate straight to `0`!
- Using the recurrence avoids needing `<math.h>` (`pow`) AND eliminates inner factorial loops, dropping time complexity from $O(N^2)$ to **$O(N)$** while preventing integer overflow!

## Exam-Ready MCQ Traps

1. **Forgetting the Factorial Denominators:** Computing $X - X^3 + X^5 - X^7$ without dividing by `3!, 5!, 7!` is a completely different (divergent!) geometric series -- ALWAYS double-check that `(2k)(2k+1)` divides every step!
2. **Integer Division Trap:** Writing `int x, sum;` causes `term = 1 / 6` to evaluate to **`0`** in C! Always declare `double`.
3. **Degrees vs. Radians Note:** The Taylor series for $\sin(X)$ expects $X$ in **radians**. If an exam asks for input in degrees, convert first via `x = deg * 3.141592653589793 / 180.0;`.
