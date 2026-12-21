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
quickSummary: "1. Recursive factorial defines n! = n * (n - 1)! for n > 1 with base case 0! = 1! = 1, winding down the call stack and multiplying results on the way back up.\n2. Use unsigned long long (%llu) to support up to 20! (standard 32-bit int overflows at 13!).\n3. Always guard against negative inputs (n < 0) and include n == 0 in the base case to prevent infinite recursion and stack overflow."
memoryHook: "Five students in a line clip sticky notes down to #1's stopping rule (0! = 1! = 1), then peel notes back up multiplying 2, 6, 24, 120 -- forget 0! and the chain spirals into negative numbers forever!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Clipping Sticky Notes Down a Row of Students:** Inside a school hall, a teacher asks a row of five students numbered `#5` down to `#1`: *"What is the running product from 5 down to 1?"* Instead of multiplying everything at once, Student `#5` writes *"5 times `#4`'s answer"* on a sticky note, clips it onto a desk spike, and taps `#4`. Student `#4` writes *"4 times `#3`'s answer"*, clips it on top, and taps `#3`. The delegation steps neatly down to `#2`, then `#1`, stacking paused notes upward on the spike.

**Scene 2 — The Stopping Rule and the Climb Back Up:** Student `#1` doesn't need to ask anyone else — he knows the **stopping rule** by heart: the running product for `1` (and for `0`, since an empty collection has exactly one arrangement) is simply **`1`**. He hands `1` back to `#2`. Now the notes peel off the spike top-to-bottom: `#2` returns `2 * 1 = 2`, `#3` returns `3 * 2 = 6`, `#4` returns `4 * 6 = 24`, and `#5` announces `5 * 24 = 120`!

**Scene 3 — Three Disasters Without Safety Guards:** Skip any safety rule and the game collapses. Forget that **`0`** is also a stopping point, and asking for `0` sends students spiraling past `0` into `-1, -2, -3...` forever until the spike snaps! Let a **negative number** enter without a doorway guard, and the exact same endless spiral occurs. Finally, running products grow so explosively that a narrow pocket pad overflows right after `12`, so the students carry an extra-wide ledger safely fitting exact answers all the way up to `20`.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Student `#n` delegating to Student `#(n - 1)` | **Recursive Step**: `n * factorial(n - 1)` — a function calling itself on a strictly smaller subproblem. |
| Desk spike holding unfinished sticky notes | **Call Stack & Stack Frames** — stores each paused call's parameter `n` and return address (**winding phase**). |
| Student `#1` (and `#0`) answering `1` immediately | **Base Case (`n == 0 || n == 1`)** — mandatory terminating condition that halts recursion. |
| Peeling sticky notes off the spike and multiplying upward | **Unwinding Phase** — each stack frame pops in LIFO order, multiplies `n` by the returned result, and passes it up. |
| Desk spike snapping from an endless downward spiral | **Infinite Recursion $\to$ Stack Overflow** — happens when the base case is missed (e.g., `n < 0` or omitting `n == 0`). |
| Extra-wide ledger fitting up to `20` instead of overflowing at `13` | **`unsigned long long` (`%llu`, 64-bit)** vs. 32-bit signed **`int`** (which overflows at `13!`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Recurrence Definition

For any non-negative integer $n \ge 0$, the factorial $n!$ is defined recursively as:

$$n! = \begin{cases} 1 & \text{if } n = 0 \text{ or } n = 1 \quad (\text{Base Case}) \\ n \times (n - 1)! & \text{if } n > 1 \quad (\text{Recursive Case}) \end{cases}$$

### Complete Runnable C Program

```c
#include <stdio.h>

/* Recursive function to compute n! for 0 <= n <= 20 */
unsigned long long factorial(int n) {
    if (n == 0 || n == 1) {
        return 1ULL;                 /* Base case: stops recursion */
    }
    return (unsigned long long)n * factorial(n - 1);
}

int main(void) {
    int n;

    printf("Enter a non-negative integer (0-20): ");
    if (scanf("%d", &n) != 1) {
        printf("Error: Invalid numeric input.\n");
        return 1;
    }

    if (n < 0) {
        printf("Error: Factorial is undefined for negative numbers.\n");
        return 1;
    }

    if (n > 20) {
        printf("Warning: %d! exceeds 64-bit unsigned long long range (max 20!).\n", n);
        return 1;
    }

    printf("%d! = %llu\n", n, factorial(n));
    return 0;
}
```

### Concrete Small-Input Dry-Run Trace (`n = 5`)

```text
WINDING PHASE (Pushing Stack Frames)      UNWINDING PHASE (Popping & Multiplying)
------------------------------------      ---------------------------------------
factorial(5) -> 5 * factorial(4)     <=== 5 * 24 = 120   [Final Return to main()]
  factorial(4) -> 4 * factorial(3)   <=== 4 * 6  = 24
    factorial(3) -> 3 * factorial(2) <=== 3 * 2  = 6
      factorial(2) -> 2 * factorial(1) <= 2 * 1  = 2
        factorial(1) -> returns 1ULL     [Base Case Hit!]
```

| Step | Active Call | Stack Depth | Action Taken | Return Value |
|---|---|---|---|---|
| 1 | `factorial(5)` | 1 | Pauses; calls `factorial(4)` | waiting |
| 2 | `factorial(4)` | 2 | Pauses; calls `factorial(3)` | waiting |
| 3 | `factorial(3)` | 3 | Pauses; calls `factorial(2)` | waiting |
| 4 | `factorial(2)` | 4 | Pauses; calls `factorial(1)` | waiting |
| 5 | `factorial(1)` | 5 | **Base case reached!** | `1` |
| 6 | `factorial(2)` | 4 | Computes `2 * 1` | `2` |
| 7 | `factorial(3)` | 3 | Computes `3 * 2` | `6` |
| 8 | `factorial(4)` | 2 | Computes `4 * 6` | `24` |
| 9 | `factorial(5)` | 1 | Computes `5 * 24` | **`120`** |

### Complexity Analysis

| Metric | Recursive Factorial | Iterative `for`-Loop Factorial |
|---|---|---|
| **Time Complexity** | $O(n)$ ($n$ calls, $O(1)$ work each) | $O(n)$ ($n$ iterations) |
| **Auxiliary Space Complexity** | **$O(n)$** ($n$ active frames on call stack) | **$O(1)$** (single accumulator variable) |
| **Runtime Overhead** | Function call push/pop overhead per step | Minimal loop overhead; no stack-overflow risk |

### Why This Works & Why Not

- **Why recursion is mathematically guaranteed to terminate for $n \ge 0$:** Every recursive call strictly decreases the integer argument by 1 ($n \to n - 1$). Starting from any finite $n \ge 0$, the sequence must reach `0` or `1` in at most $n$ steps, triggering the base case (`return 1ULL;`).
- **Why `n == 0` MUST be in the base case (not just `n == 1`):** Mathematically $0! = 1$ (empty product / 1 permutation of 0 items). If you write only `if (n == 1) return 1;`, calling `factorial(0)` skips the base case and calls `factorial(-1) -> factorial(-2) -> ...`, triggering a fatal **Stack Overflow** crash!
- **Why `unsigned long long` beats `int`:** A 32-bit signed `int` caps at $2^{31}-1 = 2,147,483,647$: `12! = 479,001,600` fits, but `13! = 6,227,020,800` silently overflows (undefined behavior in C!). A 64-bit `unsigned long long` holds up to $1.84 \times 10^{19}$, safely covering **`20! = 2,432,902,008,176,640,000`**.
- **Why iterative loops are often preferred in production despite recursion being asked here:** Because factorial is **linear recursion** (one branch per step), it gains no algorithmic speedup over a loop while consuming $O(n)$ stack space. We use recursion here because the problem explicitly tests recursive function design and call-stack mechanics.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **State the mathematical recurrence** ($0! = 1! = 1$ and $n! = n \cdot (n-1)!$) before writing code.
2. **Write the complete, compilable C program** with `#include <stdio.h>`, `unsigned long long factorial(int n)`, base case `n == 0 || n == 1`, negative-input validation in `main()`, and correct `%llu` format specifier.
3. **Sketch the winding/unwinding call-stack trace** for `n = 5` (giving `120`) and state Time = $O(n)$, Space = $O(n)$.

### High-Yield Exam Traps
- **Trap 1 — Omitting `n == 0` From the Base Case:** Writing `if (n == 1)` crashes on input `0` with infinite recursion. Always write `if (n == 0 || n == 1)` (or `if (n <= 1)` after validating `n >= 0`).
- **Trap 2 — Using `%d` Instead of `%llu` With `unsigned long long`:** Mismatched `printf` format specifiers cause undefined behavior and garbled output; always pair `unsigned long long` with **`%llu`**.
- **Trap 3 — Forgetting `int` Overflow at `13!`:** Using plain `int` breaks for any input $\ge 13$. Examiners specifically notice and reward using `unsigned long long` + mentioning the `20!` limit.
