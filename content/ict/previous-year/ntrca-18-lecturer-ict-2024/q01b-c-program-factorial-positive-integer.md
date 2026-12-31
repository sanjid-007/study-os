---
id: ntrca18-lec-2024-q1b
title: C Program to Compute the Factorial of a Positive Integer (Iterative & Recursive)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Loops, Recursion & Overflow Safety in C
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. The factorial of a non-negative integer n (written n!) is the product of all positive integers from 1 to n: n! = n * (n - 1) * ... * 2 * 1, with base case 0! = 1 (e.g., 5! = 120).\n2. Initialize unsigned long long fact = 1; reject negative inputs; loop i from 1 to n multiplying fact *= i; print using %llu.\n3. Using unsigned long long (64-bit) safely computes up to 20! (2,432,902,008,176,640,000), whereas plain 32-bit int overflows right at 13!."
memoryHook: "Stacking numbered multiplier cards from 1 up to n onto a starting tray that holds '1' (never '0', because multiplying by zero turns the entire tray into zero forever!)."
version: 1
tags:
  - factorial
  - c-programming
  - loops
  - overflow
  - ntrca
  - written
---

## Problem Statement

Write a complete **C program** to calculate and display the **factorial** of a given positive integer $n$, and trace its execution on a concrete sample input.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Lining Up 5 Friends for a Group Photo.**
Imagine 5 friends stand in front of a camera and wonder: *"In how many different orders can we stand side by side?"*
- For Spot #1, any of the **5** friends can stand there.
- Once Spot #1 is filled, **4** friends remain for Spot #2.
- Then **3** friends for Spot #3, **2** for Spot #4, and the last **1** friend takes Spot #5!
Multiply those choices together: $5 \times 4 \times 3 \times 2 \times 1 = \mathbf{120}$ possible photo lineups!

**Scene 2: Running a Multiplication Tally Basket.**
To teach a computer to multiply $1 \times 2 \times 3 \times \dots \times n$ automatically, you hand it a running-product basket:
- **Crucial Starting Rule:** Put **`1`** inside the basket *before* starting (NEVER `0` — because anything multiplied by `0` stays `0` forever!).
- Now walk along the line from `1` up to `n`, multiplying whatever is already in the basket by the next number:
  - Start: `1` -> $\times 1 = 1$ -> $\times 2 = 2$ -> $\times 3 = 6$ -> $\times 4 = 24$ -> $\times 5 = 120$!
- Also check the gatekeeper first: if someone enters a negative number like `-4`, politely refuse — factorial is only defined for non-negative integers ($n \ge 0$), and $0! = 1$.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact C Programming Term & What It Does |
|---|---|
| Running-product basket starting at `1` | **Accumulator Variable (`unsigned long long fact = 1;`):** Holds the cumulative product; initialized to the multiplicative identity `1` |
| Walking from `1` up to `n` multiplying each step | **`for` Loop (`for (int i = 1; i <= n; i++) fact *= i;`):** Iteratively multiplies `1 * 2 * ... * n` in $O(n)$ time and $O(1)$ space |
| Gatekeeper rejecting negative numbers | **Input Validation (`if (n < 0)`):** Guards against undefined negative factorials |
| Picking a giant 64-bit box instead of a small 32-bit box | **`unsigned long long` (`%llu`):** Prevents integer overflow up to $20!$ (plain `int` overflows at $13!$) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Definition

$$n! = \begin{cases} 1, & \text{if } n = 0 \text{ or } n = 1 \\ n \times (n - 1) \times \dots \times 2 \times 1, & \text{if } n > 1 \end{cases}$$

### Complete Iterative C Program (Recommended Exam Solution)

```c
#include <stdio.h>

int main(void) {
    int n, i;
    unsigned long long fact = 1;

    printf("Enter a positive integer: ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Error: Factorial is not defined for negative numbers.\n");
        return 1;
    }

    for (i = 1; i <= n; i++) {
        fact = fact * i;
    }

    printf("Factorial of %d = %llu\n", n, fact);
    return 0;
}
```

### Step-by-Step Dry-Run Trace (`n = 5`)

| Iteration | `i` | Condition `i <= 5` | Computation (`fact = fact * i`) | Updated `fact` |
|---|---|---|---|---|
| Init | -- | -- | `fact = 1` | `1` |
| 1 | `1` | `1 <= 5` (True) | `1 * 1` | `1` |
| 2 | `2` | `2 <= 5` (True) | `1 * 2` | `2` |
| 3 | `3` | `3 <= 5` (True) | `2 * 3` | `6` |
| 4 | `4` | `4 <= 5` (True) | `6 * 4` | `24` |
| 5 | `5` | `5 <= 5` (True) | `24 * 5` | **`120`** |
| Exit | `6` | `6 <= 5` (False) | Loop terminates -> prints **`120`** | **`120`** |

*Edge-case check (`n = 0`):* `i = 1 <= 0` is immediately False -> loop body runs 0 times -> prints `Factorial of 0 = 1`. Exact!

### Alternative Function-Based Recursive Version (If Asked)

```c
unsigned long long factorial(int n) {
    if (n <= 1) return 1;
    return (unsigned long long)n * factorial(n - 1);
}
```

### Complexity & Data-Type Overflow Analysis

| Approach | Time Complexity | Auxiliary Space Complexity | Safe Max `n` (`int` 32-bit) | Safe Max `n` (`unsigned long long` 64-bit) |
|---|---|---|---|---|
| **Iterative (`for` loop)** | $O(n)$ | **$O(1)$** (best!) | $12!$ ($479,001,600$) | **$20!$** ($2,432,902,008,176,640,000$) |
| **Recursive** | $O(n)$ | $O(n)$ (call stack frames) | $12!$ | **$20!$** |

### Why This Works & Why Not

- **Why `fact` MUST start at `1` (never `0` and never uninitialized):** Starting at `0` makes `0 * i == 0` on every iteration; leaving `fact` uninitialized multiplies by random RAM garbage!
- **Why Iterative beats Recursive in general C programs:** Both run in $O(n)$ time, but the iterative `for` loop uses constant **$O(1)$ memory** with zero function-call overhead, whereas recursion allocates $n$ stack frames ($O(n)$ space).
- **Why `int` fails surprisingly early:** $12! = 479,001,600$ fits in a 32-bit signed `int` (max $2,147,483,647$), while $13! = 6,227,020,800$ **overflows 32-bit `int`**! Using `unsigned long long` (`%llu`) extends exact accuracy up to $20!$ (for $n > 20$, big-integer arrays are required).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (4 Marks)
1. **Include `#include <stdio.h>` and `int main(void)`** with clean indentation and `return 0;`.
2. **Use `unsigned long long fact = 1;`** (with `%llu`) and guard against `n < 0`.
3. **Write the clean `for (i = 1; i <= n; i++) fact *= i;`** loop (handles `n = 0` automatically!).
4. **Show a 1-line Sample Input / Output** (`Input: 5 -> Output: Factorial of 5 = 120`).

### High-Yield Exam Traps
1. **Forgetting `&` in `scanf("%d", &n)`:** Writing `scanf("%d", n)` causes undefined behavior / segmentation fault!
2. **Wrong Format Specifier (`%d` for `unsigned long long`):** Printing an `unsigned long long` with `%d` prints wrong/truncated values — always pair `unsigned long long` with **`%llu`** (or `long long` with **`%lld`**).
3. **Initializing `fact = 0`:** Guarantees output is always `0`! Always initialize `fact = 1`.
