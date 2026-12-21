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
quickSummary: "First guard against a == 0 (not quadratic!). Compute discriminant D = b*b - 4*a*c using double precision.\nBranch into 3 cases: D > 0 gives two distinct real roots (-b +/- sqrt(D))/(2*a); D == 0 gives equal real roots -b/(2*a); D < 0 prints complex conjugate roots real +/- imag*i where imag = sqrt(-D)/(2*a)."
memoryHook: "Guard a == 0 first, calculate D = b^2 - 4ac, and ALWAYS put parentheses around (2.0 * a) -- forgetting those parentheses divides by 2 and multiplies by a!"
version: 1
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

## Real-Life Story Analogy

Picture tossing a ball into the air -- its curved parabolic arc is $y = ax^2 + bx + c$, and finding the **roots** means finding where the arc crosses ground level ($y = 0$):
- **Discriminant $D > 0$:** The ball rises above ground and drops back down, crossing the ground at **two distinct points** (two distinct real roots).
- **Discriminant $D = 0$:** The tip of the parabola barely kisses the ground at **one single spot** (two equal real roots).
- **Discriminant $D < 0$:** The parabola floats completely above (or below) ground and never touches the real ground line -- its crossing points exist only as a **complex conjugate pair** ($p \pm qi$)!

## Mathematical Formula

For $ax^2 + bx + c = 0$ ($a \ne 0$), let the discriminant be:

$$D = b^2 - 4ac$$

| Discriminant Case | Nature of Roots | Exact Formulas |
|---|---|---|
| $D > 0$ | Two distinct real roots | $r_1 = \dfrac{-b + \sqrt{D}}{2a}, \quad r_2 = \dfrac{-b - \sqrt{D}}{2a}$ |
| $D = 0$ | Two equal real roots | $r_1 = r_2 = \dfrac{-b}{2a}$ |
| $D < 0$ | Two complex conjugate roots | $\text{real} = \dfrac{-b}{2a}, \quad \text{imag} = \dfrac{\sqrt{-D}}{2a} \;\Rightarrow\; \text{real} \pm \text{imag}\,i$ |

## Clean Verified C Program

```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c, d, r1, r2, realPart, imagPart;

    printf("Enter coefficients a, b, and c: ");
    scanf("%lf %lf %lf", &a, &b, &c);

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
        printf("Two distinct real roots: r1 = %.2f, r2 = %.2f\n", r1, r2);
    } else if (d == 0.0) {
        r1 = -b / (2.0 * a);
        printf("Two equal real roots: r1 = r2 = %.2f\n", r1);
    } else {
        realPart = -b / (2.0 * a);
        imagPart = sqrt(-d) / (2.0 * a);
        printf("Two complex roots:\n");
        printf("r1 = %.2f + %.2fi\n", realPart, imagPart);
        printf("r2 = %.2f - %.2fi\n", realPart, imagPart);
    }

    return 0;
}
```

### Quick 3-Case Dry Run Verification
- **Case 1 (`a=1, b=-5, c=6`):** $D = 25 - 24 = 1 > 0 \Rightarrow r_1 = 3.00,\; r_2 = 2.00$.
- **Case 2 (`a=1, b=-4, c=4`):** $D = 16 - 16 = 0 \Rightarrow r_1 = r_2 = 2.00$.
- **Case 3 (`a=1, b=2, c=5`):** $D = 4 - 20 = -16 < 0 \Rightarrow \text{real} = -1.00,\; \text{imag} = \sqrt{16}/2 = 2.00 \Rightarrow -1.00 \pm 2.00i$.

## Written Exam Angle

- **Include `<math.h>`** and wrap the **entire numerator** `(-b + sqrt(d))` AND **entire denominator** `(2.0 * a)` in parentheses!
- Computing actual **complex conjugate values** (`realPart +/- imagPart i`) in the `d < 0` branch instead of merely printing `"Roots are imaginary"` earns full distinction marks in BUET exams.
- Guarding `a == 0` prevents division-by-zero (`NaN` / `inf`).

## Exam-Ready MCQ Traps

1. **Missing Numerator Parentheses Bug (EXTREMELY COMMON!):** Writing `-b + sqrt(d) / (2 * a)` computes $-b + \frac{\sqrt{D}}{2a}$ instead of $\frac{-b + \sqrt{D}}{2a}$ because `/` has higher precedence than `+`! Always wrap `(-b + sqrt(d)) / (2.0 * a)`.
2. **Missing Denominator Parentheses Bug:** Writing `(-b + sqrt(d)) / 2 * a` evaluates $\frac{-b + \sqrt{D}}{2} \times a$! Always wrap `(2.0 * a)`.
3. **`sqrt()` on Negative Number:** Calling `sqrt(d)` when `d < 0` returns **`NaN`** (domain error) -- you MUST pass **`-d`** (`sqrt(-d)`) inside the complex branch!
4. **GCC Linker Flag:** Compiling C code with `<math.h>` on Linux requires `gcc quad.c -lm`.
