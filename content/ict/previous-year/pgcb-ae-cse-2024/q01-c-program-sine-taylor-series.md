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
quickSummary: "1. Each term in sin(X) = X - X^3/3! + X^5/5! - X^7/7! + ... builds directly from the previous term via O(N) recurrence: term = -term * x * x / ((2 * k) * (2 * k + 1)) for k = 1 to N-1, starting with term = x and sum = x.\n2. Keeping the odd factorial factors (2k)*(2k+1) and using double precision prevents both 64-bit factorial overflow (21! overflows) and integer division truncation to zero.\n3. Verification trace: for x = 0.5236 rad (30 deg) and N = 4 terms, sum converges rapidly to 0.500001 (true sin 30 deg = 0.5000)."
memoryHook: "Do not haul giant piles of powers and factorials onto the scale from scratch -- pass the previous relay parcel forward and adjust it by -x*x / ((2k)*(2k+1)) in double precision!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Measuring a Swinging Pendulum With Back-and-Forth Nudges.**
Imagine a master clockmaker measuring the exact sideways height of a swinging pendulum using only basic adding and subtracting. His first quick estimate is slightly too high, so he subtracts a smaller adjustment. That pulls him slightly too low, so he adds back an even tinier piece, then subtracts a microscopic grain, swinging back and forth until he lands right on the true height.

**Scene 2: Why Rebuilding Every Adjustment From Scratch Breaks the Scale.**
His apprentice tries to build the twelfth tiny adjustment from scratch. On one pan of a wooden balance scale, he piles up an enormous mountain by multiplying the starting step twenty-three times. On the other pan, he stacks a colossal tower of multiplying weights from 1 all the way up to 23. Long before he can compare the two piles, the towering stack grows so heavy that it snaps the wooden beam in half -- even though the final adjustment was supposed to weigh less than a feather! Worse still, when the apprentice measures small fractions using only whole-liter buckets, every delicate piece smaller than one bucket gets dumped out as zero.

**Scene 3: The Relay-Race Hand-Off Trick.**
The clockmaker shows him a relay hand-off instead. Rather than rebuilding two monstrous piles every round, each runner takes the *previous* runner's already-small parcel, flips its direction from add to subtract (or back), scales it by just two copies of the starting step, and divides by only the *next two* counting numbers. With fine decimal measuring spoons, every parcel stays light, exact, and finished in one swift lap!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| First rough guess plus shrinking back-and-forth nudges | **Alternating Sine Taylor Series:** $X - \frac{X^3}{3!} + \frac{X^5}{5!} - \frac{X^7}{7!} + \dots$ converging smoothly toward $\sin(X)$ |
| Snapping the wooden scale under a giant stack of weights | **Integer Overflow:** Computing $(2k+1)!$ directly overflows a 64-bit integer once $2k+1 \ge 21$ (term 11 onward) |
| Whole-liter buckets rounding tiny pieces straight to zero | **Integer Division Truncation:** Using `int` instead of `double` makes fractions like `1 / 6` evaluate to `0` in C |
| Fine decimal measuring spoons | **`double` Floating-Point Precision:** Preserves ~15-17 significant digits for accurate fractional terms |
| Relay runner adjusting the previous runner's small parcel | **O(N) Term Recurrence Relation:** `term = -term * x * x / ((2.0 * k) * (2.0 * k + 1.0))` |
| Flipping direction from add to subtract each round | **Alternating Sign Factor $(-1)^k$:** Multiplying the previous term by `-1` flips `+` to `-` and `-` to `+` automatically |
| Multiplying by two copies of the starting step | **Incremental Power Step ($X^2$):** Advances $X^1 \to X^3 \to X^5 \to X^7$ without calling `pow()` |
| Dividing by only the next two counting numbers | **Incremental Odd-Factorial Denominator $(2k)(2k+1)$:** Advances $1! \to 3! \to 5! \to 7!$ without an inner loop |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Derivation of the Recurrence Relation

Index the $N$ terms of the series using $k = 0, 1, 2, \dots, N - 1$:

$$t_k = (-1)^k \frac{X^{2k+1}}{(2k+1)!}$$

- For $k = 0$: $t_0 = (+1)\dfrac{X^1}{1!} = X$
- For $k = 1$: $t_1 = (-1)\dfrac{X^3}{3!} = -\dfrac{X^3}{6}$
- For $k = 2$: $t_2 = (+1)\dfrac{X^5}{5!} = +\dfrac{X^5}{120}$
- For $k = 3$: $t_3 = (-1)\dfrac{X^7}{7!} = -\dfrac{X^7}{5040}$

Now take the ratio of consecutive terms $t_k$ and $t_{k-1}$ (for $k \ge 1$):

$$\frac{t_k}{t_{k-1}} = \frac{(-1)^k X^{2k+1} / (2k+1)!}{(-1)^{k-1} X^{2k-1} / (2k-1)!} = -\frac{X^2}{(2k)(2k+1)}$$

Because $(2k+1)! = (2k-1)! \cdot (2k) \cdot (2k+1)$, all earlier factorial factors cancel out cleanly. This gives the complete $O(N)$ update rule:

- **Initialization ($k = 0$):** `term = x;`, `sum = x;`
- **Update ($k = 1 \dots N-1$):**
  $$t_k = -t_{k-1} \cdot \frac{X^2}{(2k)(2k+1)}, \qquad \text{sum} = \text{sum} + t_k$$

### Complete Verified C Program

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

### Step-by-Step Dry Run (`X = 0.5236` rad $\approx 30^\circ$, `N = 4`)

Here $X^2 = 0.5236^2 = 0.27415696$:

| Step (`k`) | Recurrence Calculation | New `term` | Cumulative `sum` |
|---|---|---|---|
| Init (`k = 0`) | $+X = +0.5236$ | `+0.523600` | `0.523600` |
| `k = 1` | $-0.523600 \times \frac{0.27415696}{2 \times 3}$ | `-0.023925` | `0.499675` |
| `k = 2` | $+0.023925 \times \frac{0.27415696}{4 \times 5}$ | `+0.000328` | `0.500003` |
| `k = 3` | $-0.000328 \times \frac{0.27415696}{6 \times 7}$ | `-0.000002` | **`0.500001`** |

**Verification:** Since $30^\circ = \pi/6 \approx 0.5235988\text{ rad}$, the exact mathematical value of $\sin(0.5236)$ is **`0.500001`** (matching $\sin 30^\circ = 0.5000$ to four decimal places in just 4 terms!).

*(Cross-check with `X = 1.0`, `N = 4`: `1.000000 - 0.166667 + 0.008333 - 0.000198 = 0.841468`, matching $\sin(1\text{ rad}) \approx 0.841471$.)*

### Approach Comparison: Naive Loops vs. Recurrence

| Metric | Naive `pow()` + Inner Factorial Loop | Single-Loop Recurrence (`double`) |
|---|---|---|
| **Time Complexity** | $O(N^2)$ (recomputes factorial from $1$ every iteration) | **$O(N)$** (constant multiplications/divisions per term) |
| **Overflow Resistance** | Fails rapidly (`13!` overflows 32-bit `int`; `21!` overflows 64-bit `long long`) | Safe for large $N$ because numerator and denominator scale together |
| **Extra Headers Needed** | Requires `<math.h>` and `-lm` linker flag | Only `<stdio.h>` |

### Why This Works & Why Not

- **Why the recurrence works:** Dividing by `(2.0 * k) * (2.0 * k + 1.0)` at the exact same moment you multiply by `x * x` keeps the intermediate value `term` bounded and tiny instead of computing a gigantic numerator divided by an even more gigantic denominator.
- **Why computing `x^n / fact(n)` fails:** Even for a modest request like `N = 15` terms, the last denominator is $29! \approx 8.84 \times 10^{30}$, which overflows every standard C integer type and produces corrupted garbage sums.
- **Why omitting the factorial denominators is completely wrong:** Computing $X - X^3 + X^5 - X^7 + \dots$ without dividing by $3!, 5!, 7!$ turns the problem into a completely different geometric series that diverges for $|X| \ge 1$ and never computes $\sin(X)$.
- **Why `int` fails:** Declaring `x`, `term`, or `sum` as `int` causes expressions like `x * x / 6` to truncate decimals toward zero, destroying the series from term 2 onward.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Write the 2-line recurrence derivation first** ($\frac{t_k}{t_{k-1}} = -\frac{X^2}{(2k)(2k+1)}$) before writing code so the examiner immediately sees the math is solid.
2. **Declare `double x, term, sum;`** and read `x` with `%lf` (never `%d` or `%f`).
3. **Handle `n <= 0` safely** and initialize `term = x; sum = term;` before looping `for (k = 1; k < n; k++)`.
4. **Include the exact recurrence line** `term = -term * x * x / ((2.0 * k) * (2.0 * k + 1.0));` with both `2.0 * k` and `2.0 * k + 1.0` inside parentheses.
5. **Add a 4-row dry-run table** (e.g., `X = 0.5236, N = 4` -> `0.500001`) and note $O(N)$ time / $O(1)$ space complexity.

### High-Yield Exam Traps
1. **Forgetting Parentheses Around the Denominator:** Writing `term = -term * x * x / (2.0 * k) * (2.0 * k + 1.0);` mistakenly **multiplies** by `(2k + 1)` instead of dividing! Always wrap the entire denominator: `/ ((2.0 * k) * (2.0 * k + 1.0))`.
2. **Missing the Factorial Denominator Entirely:** Never confuse the sine Taylor series ($X - X^3/3! + X^5/5! - \dots$) with a plain alternating power series ($X - X^3 + X^5 - \dots$).
3. **Degrees vs. Radians Confusion:** The Taylor formula $\sin(X)$ strictly requires $X$ in **radians**. If a variant question supplies degrees `deg`, convert first using `x = deg * 3.141592653589793 / 180.0;`.
