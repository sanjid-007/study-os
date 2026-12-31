---
id: sj-officer-it-2023-q3
title: Program & Complexity Analysis for Repeated Number Sequence (1, 2, 2, 3, 3, 3, ..., 100)
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Nested Loops, Arithmetic Series & Big-O Complexity
category: previous-year
itemType: written
difficulty: easy
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. To print 1 once, 2 twice, 3 three times, ..., up to n (n times), use two nested loops: outer loop i = 1..n and inner loop j = 1..i printing i.\n2. Total printed numbers = 1 + 2 + 3 + ... + n = n(n + 1)/2; for n = 100, that equals exactly 100 * 101 / 2 = 5,050 numbers.\n3. Parameterized Time Complexity = O(n^2) (specifically Theta(n^2)) and Space Complexity = O(1) auxiliary space (for fixed constant n = 100, exact steps = 5,050)."
memoryHook: "Staircase of numbers: row i has i bricks -> total bricks = n(n+1)/2 (5,050 for n=100) -> triangle area grows like n^2, so Time = O(n^2) and Space = O(1)!"
tags:
  - nested-loops
  - time-complexity
  - space-complexity
  - arithmetic-series
  - c-programming
  - algorithms
  - sonali-janata-bank
  - written
---

## Problem Statement

Write a program for the following sequence and analyze the **complexity** of the program:

```text
1, 2, 2, 3, 3, 3, ............, 100 (100 times)
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a teacher asks a student named Sajib to stamp numbered stickers onto a long paper roll using a super-simple rule:
- Take stamp **`1`** and stamp it **1 time**: `1`
- Take stamp **`2`** and stamp it **2 times**: `2, 2`
- Take stamp **`3`** and stamp it **3 times**: `3, 3, 3`
- Keep going all the way up to stamp **`100`**, stamping it **100 times**!

How does Sajib organize his hands so he never loses track? He uses **two simple counters** — one slow counter and one fast counter:
- His **left hand (outer counter)** picks which stamp number he is currently holding (`1`, then `2`, then `3`, ..., up to `100`).
- His **right hand (inner counter)** counts how many times he has pressed that stamp (`1` up to whatever number his left hand is holding!).

Now the teacher asks: *"Sajib, how many total stickers will end up on the roll — and if tomorrow I ask you to go up to `200` instead of `100`, will it take twice as long or four times as long?"*

Picture stacking the stamped rows one under another like a **triangle of bricks**:
- Row 1 has 1 brick, Row 2 has 2 bricks, Row 3 has 3 bricks, ..., Row 100 has 100 bricks!
- Pair Row 1 (`1`) with Row 100 (`100`) -> `101` bricks! Pair Row 2 (`2`) with Row 99 (`99`) -> `101` bricks! There are `50` such pairs, so total bricks = `50 x 101 = 5,050`!
- And because it forms a **triangle** (half of a square of size `100 x 100`), doubling the height from `100` to `200` makes the triangle's area **4 times larger** (roughly `20,100` stickers instead of `5,050`)! Yet Sajib's pockets never fill up — he still only holds **two small counters** in his hands no matter how tall the triangle gets!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Left hand picking stamp `1` through `n`** | **Outer `for` Loop (`i = 1` to `n`)** -- Selects which integer value `i` to print. |
| **Right hand stamping `i` times** | **Inner `for` Loop (`j = 1` to `i`)** -- Prints the current value `i` exactly `i` times. |
| **Total stickers = `1 + 2 + ... + 100 = 5,050`** | **Triangular Number / Arithmetic Series ($\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$)** -- Exact number of `printf` executions. |
| **Doubling `n` makes work grow 4x (half a square)** | **Quadratic Time Complexity ($O(n^2)$ / $\Theta(n^2)$)** -- Dominant term of $\frac{n^2 + n}{2}$ is $n^2$. |
| **Holding only two counters no matter how large `n` is** | **Constant Auxiliary Space Complexity ($O(1)$)** -- Fixed number of integer variables (`n`, `i`, `j`) regardless of `n`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clean, Verified C Program

```c
#include <stdio.h>

int main(void) {
    int n = 100;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d", i);
            // Print comma-space after every element except the very last one
            if (!(i == n && j == n)) {
                printf(", ");
            }
        }
    }
    printf("\n");
    return 0;
}
```

### Dry Run for Small Input ($n = 4$)

| Outer `i` | Inner `j` values | Printed Output | Print Count |
|---|---|---|---|
| `i = 1` | `1` | `1, ` | 1 |
| `i = 2` | `1, 2` | `2, 2, ` | 2 |
| `i = 3` | `1, 2, 3` | `3, 3, 3, ` | 3 |
| `i = 4` | `1, 2, 3, 4` | `4, 4, 4, 4` | 4 |
| **Total** | | `1, 2, 2, 3, 3, 3, 4, 4, 4, 4` | $\frac{4 \times 5}{2} = 10$ |

For $n = 100$:
$$\text{Total elements printed} = \sum_{i=1}^{100} i = \frac{100 \times (100 + 1)}{2} = \frac{10{,}100}{2} = \mathbf{5{,}050}$$

### Mathematical Complexity Analysis

1. **Time Complexity (General Input $n$):**
   For each outer iteration $i \in \{1, 2, \dots, n\}$, the inner loop executes exactly $i$ constant-time print operations:
   $$T(n) = \sum_{i=1}^{n} i = 1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2} = \frac{1}{2}n^2 + \frac{1}{2}n$$
   Dropping lower-order terms ($\frac{1}{2}n$) and constant coefficients ($\frac{1}{2}$):
   $$T(n) = \mathbf{O(n^2)} \quad (\text{tightly } \Theta(n^2))$$
   *(Nuance for fixed constant $n = 100$: if $n$ is strictly hardcoded to `100` and never varies, the program executes a fixed $5{,}050$ iterations, which is technically $O(1)$ with respect to input size — in algorithms exams, always derive the general parameterized bound **$O(n^2)$** and state the exact count **$5{,}050$** for $n = 100$!)*

2. **Space Complexity:**
   The program uses only three fixed integer variables (`n`, `i`, `j`) and prints directly to stdout without storing the sequence in an array:
   $$S(n) = \mathbf{O(1)}$$

### Why This Works & Why Not

- **Can ANY program print this exact sequence faster than $\Theta(n^2)$?** **NO!** Because the output itself contains $\frac{n(n+1)}{2} = \Theta(n^2)$ numbers, simply printing every required number takes at least $\Omega(n^2)$ time — making this nested-loop algorithm **asymptotically optimal**!
- **Why NOT store the sequence in an array first before printing?** Storing all $5{,}050$ (or $\frac{n(n+1)}{2}$) elements in an array wastes $O(n^2)$ memory for zero benefit when we can print each element directly on the fly in $O(1)$ memory!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Clean Nested-Loop Code (4 marks):** Write the outer loop `i = 1..n` and inner loop `j = 1..i` with clean comma formatting (no trailing comma after the last `100`).
2. **Exact Element Count Derivation (2 marks):** Show $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$ and plug in $n = 100 \implies \mathbf{5{,}050}$ terms.
3. **Time Complexity Proof (2.5 marks):** Expand $\frac{n(n+1)}{2} = \frac{n^2 + n}{2} = \mathbf{O(n^2)}$ (and note exact fixed count `5,050` when $n=100$).
4. **Space Complexity (1.5 marks):** State **$O(1)$** auxiliary space because only scalar loop counters (`n, i, j`) are stored.

### Common Exam Traps
- **Trap 1:** Saying Time Complexity is $O(n)$ because the outer loop stops at `100`. Wrong! The inner loop grows with `i`, summing to $n(n+1)/2 = \Theta(n^2)$!
- **Trap 2:** Saying the sequence prints $100 \times 100 = 10{,}000$ numbers. Wrong! It is a triangle (`1 + 2 + ... + 100`), which is **5,050** — slightly over half of 10,000!
- **Trap 3:** Starting `i` or `j` at `0` (`for (i = 0; i < 100; i++)`) — that accidentally prints `0` or stops at `99`! Always use `1`-based bounds (`i = 1; i <= n` and `j = 1; j <= i`).
