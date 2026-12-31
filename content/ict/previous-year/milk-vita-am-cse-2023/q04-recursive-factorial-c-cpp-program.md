---
id: milkvita-2023-q4
title: Recursive C/C++ Program to Calculate the Factorial of N
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Recursion & Call Stack
itemType: written
category: previous-year
examSlug: milk-vita-am-cse-2023
examInstitute: Milk Vita
examPost: Assistant Manager (CSE/MIS)
examYear: 2023
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Factorial is defined recursively as fact(n) = n * fact(n - 1) for n >= 1, with base case fact(0) = 1 (and fact(1) = 1).\n2. Guard against negative inputs (n < 0) and return unsigned long long so values up to 20! fit without overflowing 32-bit int (which overflows at 13!).\n3. Time complexity is O(n) and Space complexity is O(n) due to the n active call-stack frames (e.g., fact(5) = 5*4*3*2*1 = 120)."
memoryHook: "Five nested Russian dolls: Doll 5 asks Doll 4 for its answer and multiplies by 5, all the way down to tiny Doll 0 who immediately hands back 1—then answers multiply back up to 120!"
version: 1
tags:
  - c-programming
  - cpp
  - recursion
  - factorial
  - call-stack
  - milk-vita
  - written
---

## Problem Statement

Write a **C/C++ program** to calculate the **factorial of $N$** using a **recursive function**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Relay Chain of Five Helpful Friends:** Imagine you ask your friend **No. 5** to calculate $5! = 5 \times 4 \times 3 \times 2 \times 1$. Friend 5 is clever and lazy: instead of doing all the work alone, she says, *"I'll just ask **Friend 4** for $4!$, and when he replies, I'll multiply his answer by `5`!"*

**Scene 2 -- Passing the Question Down to the Stopping Rule:**
- Friend 5 pauses and asks Friend 4 for `fact(4)`.
- Friend 4 pauses and asks Friend 3 for `fact(3)`.
- Friend 3 pauses and asks Friend 2 for `fact(2)`.
- Friend 2 pauses and asks Friend 1 for `fact(1)`.
- Friend 1 knows the **built-in stopping rule**: `fact(1) = 1` (and `fact(0) = 1`)! He doesn't ask anyone else—he immediately shouts **`1`** back!

**Scene 3 -- Multiplying Answers Back Up the Chain:**
- Friend 2 receives `1`, multiplies `2 × 1 = 2`, and passes **`2`** to Friend 3.
- Friend 3 receives `2`, multiplies `3 × 2 = 6`, and passes **`6`** to Friend 4.
- Friend 4 receives `6`, multiplies `4 × 6 = 24`, and passes **`24`** to Friend 5.
- Friend 5 receives `24`, multiplies `5 × 24 = 120`, and hands you the final answer **`120`**!

Without that stopping rule at `0` or `1`, Friend 1 would ask Friend 0, who would ask Friend `-1`, `-2`, `-3` forever until the whole room collapsed!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Friend $n$ asking Friend $n - 1$ to solve a smaller identical task | **Recursive Step**: `return n * factorial(n - 1);`. |
| Stopping rule where `fact(0) = 1` and `fact(1) = 1` | **Base Case** — terminates recursion so it does not run infinitely. |
| Friends pausing in order while waiting for answers to come back | **Function Call Stack (LIFO)** — stores $O(n)$ stack frames. |
| Room collapsing if no stopping rule exists | **Stack Overflow Error** — infinite recursion exhausts stack memory. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Recurrence Definition

$$n! = \begin{cases} 1, & \text{if } n = 0 \text{ or } n = 1 \\ n \times (n - 1)!, & \text{if } n > 1 \end{cases}$$

### Complete C Program (Clean, Safe, Overflow-Aware)

```c
#include <stdio.h>

unsigned long long factorial(int n) {
    // Base case: 0! = 1 and 1! = 1
    if (n == 0 || n == 1) {
        return 1;
    }
    // Recursive step
    return (unsigned long long)n * factorial(n - 1);
}

int main(void) {
    int n;
    printf("Enter a non-negative integer N: ");
    scanf("%d", &n);

    if (n < 0) {
        printf("Error: Factorial is not defined for negative numbers.\n");
    } else {
        printf("Factorial of %d = %llu\n", n, factorial(n));
    }

    return 0;
}
```

### Call-Stack Dry-Run Trace (`N = 5`)

```text
Winding Down (Calls Pushed):         Unwinding Up (Values Returned):
factorial(5)                         5 * 24 = 120  <-- Final Answer!
  -> 5 * factorial(4)                  ^
       -> 4 * factorial(3)             | 4 * 6 = 24
            -> 3 * factorial(2)        |   ^
                 -> 2 * factorial(1)   |   | 3 * 2 = 6
                      -> returns 1 ----+---+---> 2 * 1 = 2
```

- **Sample Input:** `5`
- **Sample Output:** `Factorial of 5 = 120`

### Complexity Analysis
- **Time Complexity:** $T(n) = T(n - 1) + O(1) \implies \mathbf{O(n)}$ (exactly $n$ recursive calls).
- **Space Complexity:** $\mathbf{O(n)}$ because up to $n$ stack frames remain open simultaneously on the call stack until the base case returns.

### Why This Works & Why Not

- **Why `unsigned long long` beats plain `int`:** A 32-bit signed `int` maxes out around $2.14 \times 10^9$, so `13! = 6,227,020,800` **overflows** a normal `int`! Using `unsigned long long` (64-bit, up to $1.84 \times 10^{19}$) safely computes up to **$20!$** accurately.
- **Why checking `n < 0` in `main()` is critical:** If a user enters `-3` and `factorial(-3)` only checks `if (n == 0 || n == 1)`, the function calls `factorial(-4)`, `factorial(-5)`, ..., crashing with a **Stack Overflow**!
- **Why an iterative `for` loop uses less memory:** A simple loop computes $N!$ in $O(n)$ time and **$O(1)$ space** (no call-stack overhead), whereas recursion uses $O(n)$ stack space—though recursion directly mirrors the mathematical definition and is specifically required here!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define the recursive function clearly with **Base Case** (`if (n == 0 || n == 1) return 1;`) and **Recursive Case** (`return n * factorial(n - 1);`).
2. Use `unsigned long long` (with `%llu` in C or `cout` in C++) and guard against negative input `n < 0`.
3. Include a quick dry-run trace for `N = 5` (`120`) plus **Time = $O(n)$** and **Space = $O(n)$**.

### High-Yield Exam Traps
1. **Forgetting `n == 0` in the Base Case:** By mathematical definition, **$0! = 1$**! If your base case is only `if (n == 1) return 1;`, calling `factorial(0)` recurses to `-1, -2, ...` and crashes!
2. **Returning `0` in the Base Case:** Returning `0` instead of `1` multiplies the entire chain by `0`, turning every factorial into `0`!
3. **Using `%d` with `long long`:** In C, always match `unsigned long long` with **`%llu`** (or `long long` with `%lld`) to avoid garbled output.
