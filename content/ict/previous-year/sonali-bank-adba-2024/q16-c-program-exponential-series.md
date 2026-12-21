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
quickSummary: "1. Every term in e^x = 1 + x/1! + x^2/2! + ... + x^n/n! is simply the previous term multiplied by (x / i) -- no separate pow() or int factorial() function needed.\n2. Using term = term * x / i inside a single for-loop completely avoids 32-bit int factorial overflow (which breaks past 12!) and improves time complexity from O(n^2) to O(n).\n3. Dry run for x = 1, n = 4: 1 -> +1 (2.0) -> +0.5 (2.5) -> +0.166667 (2.666667) -> +0.041667 = 2.708333."
memoryHook: "Farhan's recycling staircase: never climb back to the ground floor to recompute huge powers and exploding factorials (13! overflows 32-bit int!) -- multiply yesterday's step by (x / i) in one O(n) loop."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Farhan**, a young bank clerk climbing a numbered treasure staircase where each floor hands him a bonus amount calculated from a chosen number $x$ (say $x = 2$), and he keeps a running total in his notebook:
- **Ground Floor (Floor 0):** Gives `1`.
- **Floor 1:** Gives $\frac{2}{1} = 2$.
- **Floor 2:** Gives $\frac{2 \times 2}{1 \times 2} = \frac{4}{2} = 2$.
- **Floor 3:** Gives $\frac{2 \times 2 \times 2}{1 \times 2 \times 3} = \frac{8}{6} \approx 1.333$.
- **Floor 4:** Gives $\frac{2 \times 2 \times 2 \times 2}{1 \times 2 \times 3 \times 4} = \frac{16}{24} \approx 0.667$.

**Scene 1: Why the Clumsy Assistant's Pocket Calculator Explodes**
Farhan's eager assistant tries to compute each floor completely from scratch! On Floor 13, he first multiplies $2 \times 2 \times \dots \times 2$ thirteen times, and then multiplies $1 \times 2 \times 3 \times \dots \times 13 = 6{,}227{,}020{,}800$ on a standard whole-number pocket counter whose display maxes out at around **2.1 billion**!

Instantly, **two disasters strike**:
1. **The Whole-Number Display Overflows:** Past Floor 12, the denominator shoots past 2.1 billion, wraps around into weird negative garbage, and ruins every floor from 13 onward!
2. **Massive Wasted Effort:** To compute Floor 12, the assistant repeats every multiplication he ALREADY did for Floor 11, then for Floor 13 he repeats everything all over again!

**Scene 2: Farhan's Smart Recycling Shortcut**
Farhan laughs, looks closely at two neighboring floors side by side, and points out a neat hidden pattern:
- Floor 1 is just **Floor 0** multiplied by $\frac{x}{1}$.
- Floor 2 is just **Floor 1** multiplied by $\frac{x}{2}$.
- Floor 3 is just **Floor 2** multiplied by $\frac{x}{3}$.
- Floor 4 is just **Floor 3** multiplied by $\frac{x}{4}$!

In general, **to find ANY floor's bonus, simply take the previous floor's bonus, multiply by $x$, and divide immediately by the new floor number!** Look at the twin miracles that happen:
1. Because you divide by $1$, then $2$, then $3$, ..., then $13$ along the way, the decimal number stays small and smooth -- it **never** needs to store the gigantic whole number `6,227,020,800`!
2. You do just **one multiply and one divide per floor**, cutting the work dramatically and gliding effortlessly up to Floor 50 or Floor 100!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Farhan's running total notebook** | **`double sum = 1.0`** -- Double-precision floating-point accumulator initialized with Term 0 (`1`). |
| **Previous floor's bonus card** | **`double term = 1.0`** -- Stores the current series term $t_i = \frac{x^i}{i!}$ to feed the next iteration. |
| **Floor counter (`1, 2, 3, ..., n`)** | **Loop Variable (`int i`)** -- Controls the `for` loop across powers `1` through `n`. |
| **Multiply previous bonus by $x$, divide by floor number** | **Recurrence Relation (`term = term * x / i`)** -- Computes $t_i = t_{i-1} \cdot \frac{x}{i}$ in $O(1)$ per step. |
| **Whole-number pocket counter exploding past 2.1 billion at Floor 13** | **32-bit Signed `int` Overflow ($13! > 2^{31}-1 = 2{,}147{,}483{,}647$)** -- Classic bug when writing a naive `int factorial(int k)` helper. |
| **One multiply + one divide per floor vs. redoing all floors** | **$O(n)$ Linear Time vs. $O(n^2)$ Quadratic Time** -- Major algorithmic speed and accuracy upgrade. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Mathematical Proof of the Recurrence Relation

Define the $i$-th term of the Maclaurin series for $e^x$ as:

$$t_i = \frac{x^i}{i!}, \quad \text{with } t_0 = \frac{x^0}{0!} = 1$$

Take the ratio of consecutive terms $t_i$ and $t_{i-1}$ for any $i \ge 1$:

$$\frac{t_i}{t_{i-1}} = \frac{x^i / i!}{x^{i-1} / (i-1)!} = \frac{x^i}{x^{i-1}} \cdot \frac{(i-1)!}{i \cdot (i-1)!} = \frac{x}{i}$$

Multiplying both sides by $t_{i-1}$ gives the exact recurrence:

$$t_i = t_{i-1} \times \frac{x}{i}$$

Therefore, the partial sum up to degree $n$ is simply:

$$S_n = \sum_{i=0}^{n} t_i = t_0 + t_1 + t_2 + \dots + t_n$$

---

### B. Clean, Verified C Program

```c
#include <stdio.h>

double computeExp(double x, int n) {
    double sum = 1.0;   // Term 0: x^0 / 0! = 1.0
    double term = 1.0;  // Holds current term t_i

    for (int i = 1; i <= n; i++) {
        term = term * x / i;  // Recurrence: t_i = t_{i-1} * (x / i)
        sum += term;          // Accumulate into running total
    }
    return sum;
}

int main(void) {
    double x;
    int n;

    printf("Enter value of x: ");
    if (scanf("%lf", &x) != 1) {
        printf("Invalid input for x.\n");
        return 1;
    }

    printf("Enter highest power n (computes 1 + x/1! + ... + x^n/n!): ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Invalid input: n must be an integer >= 0.\n");
        return 1;
    }

    double result = computeExp(x, n);
    printf("e^%.2f (up to x^%d/%d!) = %.6f\n", x, n, n, result);
    return 0;
}
```

*(Note on wording: The problem statement explicitly writes the series ending at $+\frac{x^n}{n!}$, which runs `i` from `1` to `n` inclusive -- producing $n+1$ terms starting from `1`. If a different exam question strictly wants exactly $n$ total terms ending at $\frac{x^{n-1}}{(n-1)!}$, simply change the loop condition to `i < n`.)*

---

### C. Line-by-Line Dry-Run Walkthrough

#### Dry Run 1: $x = 1.0,\; n = 4$ (Approximating $e^1 \approx 2.718282$)

| Step | Code Executed | `i` | `term` Before | Calculation (`term * x / i`) | `term` After | `sum` After |
|---|---|---|---|---|---|---|
| Init | `sum = 1.0; term = 1.0;` | -- | -- | Initial constant $t_0 = 1$ | `1.000000` | `1.000000` |
| Iter 1 | `term = term * x / i; sum += term;` | `1` | `1.000000` | `1.000000 * 1.0 / 1` | `1.000000` | `2.000000` |
| Iter 2 | `term = term * x / i; sum += term;` | `2` | `1.000000` | `1.000000 * 1.0 / 2` | `0.500000` | `2.500000` |
| Iter 3 | `term = term * x / i; sum += term;` | `3` | `0.500000` | `0.500000 * 1.0 / 3` | `0.166667` | `2.666667` |
| Iter 4 | `term = term * x / i; sum += term;` | `4` | `0.166667` | `0.166667 * 1.0 / 4` | `0.041667` | **`2.708333`** |
| Exit | `i` becomes `5` (`5 <= 4` is false) | `5` | -- | Loop terminates; returns `sum` | -- | **`2.708333`** |

#### Dry Run 2: $x = 2.0,\; n = 4$ (Approximating $e^2 \approx 7.389056$)

| Step | `i` | Calculation (`term * 2.0 / i`) | `term` | Running `sum` |
|---|---|---|---|---|
| Init | `0` | Constant `1.0` | `1.000000` | `1.000000` |
| Iter 1 | `1` | `1.0 * 2.0 / 1` | `2.000000` | `3.000000` |
| Iter 2 | `2` | `2.0 * 2.0 / 2` | `2.000000` | `5.000000` |
| Iter 3 | `3` | `2.0 * 2.0 / 3` | `1.333333` | `6.333333` |
| Iter 4 | `4` | `1.333333 * 2.0 / 4` | `0.666667` | **`7.000000`** |

**Complexity Analysis:**
- **Time Complexity:** $O(n)$ -- exactly 1 multiplication, 1 division, and 1 addition per iteration.
- **Space Complexity:** $O(1)$ -- uses only three scalar variables (`sum`, `term`, `i`).

---

### D. Why This Works & Why Not Other Approaches

| Approach | Time Complexity | Fails / Breaks At | Verdict |
|---|---|---|---|
| **Naive Nested Loops (`pow` + `int factorial`)** | $O(n^2)$ | **$n = 13$** ($13! = 6{,}227{,}020{,}800 > 2^{31}-1$ overflows 32-bit `int`!) | **Avoid!** Slow and silently produces garbage for $n \ge 13$. |
| **`pow(x, i)` + `unsigned long long factorial`** | $O(n^2)$ | **$n = 21$** ($21! > 2^{64}-1$ overflows 64-bit integer; also requires `<math.h>` and `-lm` linking) | Better than `int`, still hits integer overflow ceiling quickly. |
| **Recurrence (`term = term * x / i` in `double`)** | **$O(n)$** | Handles **$n = 100+$** smoothly with zero factorial overflow and no `<math.h>` needed! | **Optimal!** Cleanest, fastest, and safest C implementation. |

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **1-Line Recurrence Note:** Write $t_0 = 1,\; t_i = t_{i-1} \cdot \frac{x}{i}$ right above your code to show algorithmic mastery.
2. **Complete Valid C Code:** Include `#include <stdio.h>`, `computeExp(double x, int n)` using `double`, input reading via `scanf("%lf", &x)` and `scanf("%d", &n)`, non-negative validation on `n`, and formatted `printf`.
3. **Small-Number Trace Table:** Show a quick 4-row dry run for $x = 1, n = 4 \rightarrow 2.708333$ proving your loop logic has zero off-by-one bugs.

### Common Exam Traps to Avoid
- **`scanf` Format Specifier Trap (`%f` vs. `%lf`):** In C, `scanf` MUST use **`%lf`** to read into a `double` (`%f` expects a `float*` and corrupts memory on a `double`!). In `printf`, `%f` prints `double` fine.
- **Integer Division Trap:** If someone mistakenly writes `term = term * (1 / i)` where `1` and `i` are both `int`, C computes `1 / 2 = 0` and zeroes out the entire rest of the series! Writing `term * x / i` evaluates `(double * double) / int`, safely promoting `i` to `double`.
- **Forgetting `sum = 1.0`:** Initializing `sum = 0.0` and starting the loop at `i = 1` drops the leading `1` term -- always start both `sum = 1.0` and `term = 1.0`!
