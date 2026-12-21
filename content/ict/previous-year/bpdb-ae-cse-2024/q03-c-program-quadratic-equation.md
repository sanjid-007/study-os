---
id: bpdb-2024-q3
title: C Program to Solve Quadratic Equation ax^2 + bx + c = 0 (Real, Equal & Complex Roots)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Branching & Math Library
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: true
quickSummary: "1. Guard a == 0 first (not quadratic; prevents divide-by-zero), then compute discriminant D = b*b - 4.0*a*c in double precision.\n2. Branch into 3 cases: D > 0 gives (-b +/- sqrt(D)) / (2.0*a); D == 0 gives -b / (2.0*a); D < 0 prints realPart +/- imagPart*i using sqrt(-D) / fabs(2.0*a).\n3. Include <math.h>, parenthesize BOTH numerator and (2.0 * a), and link with -lm on GCC."
memoryHook: "Check the curve dial first so you don't crash on a flat roll, then read the clearance gauge D: positive hits the grass twice, zero kisses it once, and negative hovers above it—always wrapping BOTH numerator and (2.0 * a) in parentheses!"
version: 2
tags:
  - c-programming
  - quadratic-equation
  - math-h
  - branching
  - bpdb
  - buet
  - written
---

## Problem Statement

Write a C program to find all roots of the quadratic equation $ax^2 + bx + c = 0$, handling **distinct real**, **equal real**, and **complex (imaginary)** roots cleanly.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Ball-Toss Field:** Imagine a coach testing a curved ball launcher across an open meadow with a white chalk line marking ground level. Three dials—`a` (how sharply the path bends), `b` (starting tilt), and `c` (starting height)—determine the ball's path. Before walking the grass with a tape measure, the coach wants to calculate every spot where the ball crosses the chalk line.

**Scene 2 -- The Flat-Roll Safety Check:** First, the coach always checks whether the bend dial `a` is zero. If `a` is zero, the ball does not fly in an arch—it rolls in a flat straight line! Running curved-arch math with `a = 0` divides by zero and breaks the gauge, so she catches that straight-line case immediately (or warns of an invalid setting if both `a` and `b` are zero).

**Scene 3 -- Reading the Single Clearance Gauge:** Once she knows the path is curved, she checks one master gauge: `b` times itself minus four times `a` times `c`. That single number predicts three distinct physical scenes:
- **Above zero:** The arch rises across the chalk line and drops back through it, leaving **two separate landing spots**.
- **Equal to zero:** The arch barely kisses the chalk line at **one single spot**, so both landing marks collapse onto the same point.
- **Below zero:** The entire arch hovers completely above (or below) the grass and never touches the chalk line! Taking a normal square root of a negative gauge fails, so she flips the negative gauge positive to measure how far off the grass it hovers—recording a neat mirror pair: center mark plus-or-minus hover offset.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Three launcher dials (`a`, `b`, `c`) | **`double a, b, c`** — floating-point coefficients of $ax^2 + bx + c = 0$ read via `scanf("%lf %lf %lf", ...)`. |
| Checking bend dial `a = 0` first | **Degenerate / Divide-by-Zero Guard (`if (a == 0.0)`)** — prevents division by `2.0 * a = 0` (`inf` / `NaN`) and handles linear equation $bx + c = 0$. |
| Master clearance gauge | **Discriminant ($D = b^2 - 4ac$)** — determines the exact nature of the two roots. |
| Gauge above zero (two landing spots) | **Two Distinct Real Roots (`d > 0.0`)** — $r_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$. |
| Gauge equal to zero (one kiss spot) | **Two Equal / Repeated Real Roots (`d == 0.0`)** — $r_1 = r_2 = \frac{-b}{2a}$. |
| Gauge below zero + flipping it positive | **Complex Conjugate Pair (`d < 0.0`)** — computes `sqrt(-d)` (never `sqrt(d)`) to output $\text{realPart} \pm \text{imagPart}\,i$. |
| Measuring width & hover distance | **`<math.h>` (`sqrt()`, `fabs()`)** — standard C math library functions for double-precision square root and absolute value. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Derivation (Completing the Square)

Starting from $ax^2 + bx + c = 0$ with $a \ne 0$:

$$x^2 + \frac{b}{a}x = -\frac{c}{a}$$

Add $\left(\frac{b}{2a}\right)^2$ to both sides:

$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2} = \frac{D}{4a^2}$$

Taking the square root of both sides yields the quadratic formula:

$$x = \frac{-b \pm \sqrt{D}}{2a}, \quad \text{where } D = b^2 - 4ac$$

| Discriminant ($D$) | Root Classification | Exact Closed-Form Formulas |
|---|---|---|
| $D > 0$ | Two distinct real roots | $r_1 = \dfrac{-b + \sqrt{D}}{2a}, \quad r_2 = \dfrac{-b - \sqrt{D}}{2a}$ |
| $D = 0$ | Two equal (repeated) real roots | $r_1 = r_2 = \dfrac{-b}{2a}$ |
| $D < 0$ | Two complex conjugate roots | $\text{real} = \dfrac{-b}{2a}, \quad \text{imag} = \dfrac{\sqrt{-D}}{|2a|} \;\Rightarrow\; \text{real} \pm \text{imag}\,i$ |

### Complete Verified C Program

```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c, d, r1, r2, realPart, imagPart;

    printf("Enter coefficients a, b, and c: ");
    if (scanf("%lf %lf %lf", &a, &b, &c) != 3) {
        printf("Invalid input.\n");
        return 1;
    }

    if (a == 0.0) {
        if (b == 0.0) {
            printf("Invalid equation (both a and b are zero).\n");
        } else {
            printf("Linear equation (a = 0). Single root = %.2f\n", -c / b);
        }
        return 0;
    }

    d = b * b - 4.0 * a * c;

    if (d > 0.0) {
        r1 = (-b + sqrt(d)) / (2.0 * a);
        r2 = (-b - sqrt(d)) / (2.0 * a);
        printf("Two distinct real roots:\n");
        printf("r1 = %.2f, r2 = %.2f\n", r1, r2);
    } else if (d == 0.0) {
        r1 = -b / (2.0 * a);
        printf("Two equal real roots:\n");
        printf("r1 = r2 = %.2f\n", r1);
    } else {
        realPart = -b / (2.0 * a);
        imagPart = sqrt(-d) / fabs(2.0 * a);
        printf("Two complex conjugate roots:\n");
        printf("r1 = %.2f + %.2fi\n", realPart, imagPart);
        printf("r2 = %.2f - %.2fi\n", realPart, imagPart);
    }

    return 0;
}
```

### Step-by-Step 4-Case Dry Run Verification

| Test Case | Input `(a, b, c)` | Discriminant $D = b^2 - 4ac$ | Branch Taken | Exact Printed Output & Algebraic Check |
|---|---|---|---|---|
| **Case 1 ($D > 0$)** | `(1, -5, 6)` | $(-5)^2 - 4(1)(6) = 25 - 24 = +1$ | `d > 0.0` | `r1 = 3.00, r2 = 2.00` — Check: $(3)^2 - 5(3) + 6 = 0$, $(2)^2 - 5(2) + 6 = 0$. |
| **Case 2 ($D = 0$)** | `(1, -4, 4)` | $(-4)^2 - 4(1)(4) = 16 - 16 = 0$ | `d == 0.0` | `r1 = r2 = 2.00` — Check: $(2 - 2)^2 = 0$. |
| **Case 3 ($D < 0$)** | `(1, 2, 5)` | $(2)^2 - 4(1)(5) = 4 - 20 = -16$ | `else` (`d < 0.0`) | `r1 = -1.00 + 2.00i`, `r2 = -1.00 - 2.00i` — Check: $(-1+2i)^2 + 2(-1+2i) + 5 = (-3-4i)+(-2+4i)+5 = 0$. |
| **Edge (`a = 0`)** | `(0, 2, -6)` | Skipped (`a == 0.0`) | Linear guard | `Single root = 3.00` — Check: $2(3) - 6 = 0$. |

### Why This Works & Why Not

- **Why `double` instead of `float` (and `int`):** Integer variables truncate fractions and lose precision immediately; `double` (`%lf` in `scanf`, `%.2f` in `printf`) is the native argument and return type of `sqrt()` and `fabs()` in `<math.h>`.
- **Why `sqrt(-d)` instead of `sqrt(d)` when $D < 0$:** Passing a negative number to `sqrt()` triggers a math domain error and returns **`NaN`** (Not a Number). Negating `d` computes $\sqrt{|D|}$, which is then printed alongside the imaginary unit `i`.
- **Why `fabs(2.0 * a)` for `imagPart`:** If `a < 0` (e.g., `-x^2 - 2x - 5 = 0`), dividing by bare `2.0 * a` makes `imagPart` negative and prints ugly output like `-1.00 + -2.00i`. Using `fabs(2.0 * a)` keeps the printed magnitude positive so `+/-` formats cleanly for every nonzero `a`.
- **Why operator precedence breaks naive C formulas:** In C, `*` and `/` have higher precedence than `+` and `-`, and evaluate left-to-right.
  - `-b + sqrt(d) / (2.0 * a)` wrongly computes $-b + \frac{\sqrt{D}}{2a}$!
  - `(-b + sqrt(d)) / 2.0 * a` wrongly computes $\frac{-b + \sqrt{D}}{2} \times a$!
  Both numerator AND denominator MUST be parenthesized: `(-b + sqrt(d)) / (2.0 * a)`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Include **both** `#include <stdio.h>` and `#include <math.h>` at the top.
2. Add the **`if (a == 0.0)`** guard before dividing by `2.0 * a`.
3. Compute **exact complex roots** (`realPart +/- imagPart i`) in the `d < 0` branch rather than only printing `"Roots are imaginary"`—this consistently earns full marks in written exams.
4. Double-check every `scanf` uses `%lf` with `&a, &b, &c` and every formula wraps both `(-b +/- sqrt(d))` and `(2.0 * a)`.

### High-Yield Exam Traps
1. **Missing Parentheses Precedence Bug:** Dropping parentheses around either the numerator `(-b + sqrt(d))` or the denominator `(2.0 * a)` compiles without warnings yet silently outputs completely wrong numbers.
2. **`scanf("%f", &a)` on a `double`:** Using `%f` instead of `%lf` in `scanf` for a `double` variable causes undefined behavior (corrupted values). Note that in `printf`, `%f` is completely valid for `double` due to default argument promotions.
3. **Linux GCC Math Library Linking (`-lm`):** Compiling `gcc quad.c` without `-lm` often raises an `undefined reference to 'sqrt'` linker error on Linux systems—always compile with `gcc quad.c -lm`.
