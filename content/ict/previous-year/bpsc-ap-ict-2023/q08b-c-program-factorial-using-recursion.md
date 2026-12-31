---
id: bpsc-ap-ict-2023-q8b
title: C Program Using Recursion to Find the Factorial of an Integer
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Recursion, Call Stack & Factorial Computation in C
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 17
hasErrata: false
inMistakeVault: false
quickSummary: "1. Mathematically, factorial is defined recursively by the base case 0! = 1! = 1 and recursive case n! = n * (n - 1)! for n > 1 (undefined for negative integers).\n2. In C, the recursive function calls factorial(n - 1) until reaching the base case n <= 1, then multiplies its way back up as each stack frame unwinds (e.g., 4 -> 3 -> 2 -> 1 => 1 * 2 * 3 * 4 = 24).\n3. Using unsigned long long prevents early 32-bit int overflow (13! already overflows int, whereas unsigned long long holds accurately up to 20!); complexity is O(n) time and O(n) call-stack space."
memoryHook: "Asking a line of 4 friends for 4!: Friend 4 asks Friend 3 ('tell me 3! and I'll multiply by 4'), who asks Friend 2, who asks Friend 1 — Friend 1 instantly yells '1!' (Base Case!), and the answer snowballs back up the line: 1 -> 2 -> 6 -> 24!"
version: 1
tags:
  - recursion
  - factorial
  - call-stack
  - c-programming
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Write a **program in C using recursion** to find the **factorial of an integer**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Passing the Buck Down a Line of Helpers:** Imagine your teacher asks **Student #4** to compute $4!$ (four factorial = $4 \times 3 \times 2 \times 1$). Student #4 smiles and says: *"Easy — if Student #3 tells me $3!$, I just multiply that answer by $4$!"*
- Student #4 pauses and asks **Student #3** for $3!$.
- Student #3 pauses and asks **Student #2** for $2!$.
- Student #2 pauses and asks **Student #1** for $1!$.

**Scene 2 — Hitting the Stopper and Multiplying Back Up:** If nobody ever stopped passing the buck, they would keep asking Student #0, Student #-1, Student #-2 forever until the room exploded! Fortunately, **Student #1** knows the built-in stopping rule: *"For $1$ (or $0$), the answer is instantly **`1`** — no need to ask anyone else!"*
Now watch the answers zip cleanly back up the line:
- Student #1 hands **`1`** back to Student #2.
- Student #2 computes $2 \times 1 = \mathbf{2}$ and hands **`2`** back to Student #3.
- Student #3 computes $3 \times 2 = \mathbf{6}$ and hands **`6`** back to Student #4.
- Student #4 computes $4 \times 6 = \mathbf{24}$ and proudly announces **`24`**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Each student using the exact same rule to ask the smaller student | **Recursive Function** calling itself on a smaller subproblem (`factorial(n - 1)`). |
| Student #1 answering `1` immediately without asking anyone else | **Base Case** (`if (n == 0 || n == 1) return 1;`) — stops infinite recursion! |
| Students #4, #3, #2 pausing in a waiting line remembering their own number | **Call Stack Frames** pushed during the **Winding Phase**. |
| Answers (`1 -> 2 -> 6 -> 24`) multiplying back up the line | **Unwinding Phase** popping each stack frame and returning `n * result`. |
| Forgetting the stopping rule and asking `-1, -2, -3...` forever | **Infinite Recursion $\implies$ Stack Overflow Crash!** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Recurrence for Factorial

For any non-negative integer $n \ge 0$:

$$n! = \begin{cases} 1, & \text{if } n = 0 \text{ or } n = 1 \quad (\text{Base Case}) \\ n \times (n - 1)!, & \text{if } n > 1 \quad (\text{Recursive Step}) \end{cases}$$

*(Factorial is undefined for negative integers $n < 0$, so a robust C program must reject negative inputs gracefully.)*

### Complete, Clean ANSI C Program

```c
#include <stdio.h>

// Recursive function to compute n! safely up to 20!
unsigned long long factorial(int n) {
    if (n == 0 || n == 1) {
        return 1ULL;                            // Base case: 0! = 1! = 1
    }
    return (unsigned long long)n * factorial(n - 1);  // Recursive step
}

int main(void) {
    int n;

    printf("Enter a non-negative integer: ");
    if (scanf("%d", &n) != 1) {
        printf("Invalid input.\n");
        return 1;
    }

    if (n < 0) {
        printf("Error: Factorial is not defined for negative integers.\n");
        return 1;
    }

    printf("Factorial of %d = %llu\n", n, factorial(n));
    return 0;
}
```

### Sample Runs & Output

```text
Enter a non-negative integer: 5
Factorial of 5 = 120
```
```text
Enter a non-negative integer: 0
Factorial of 0 = 1
```
```text
Enter a non-negative integer: -3
Error: Factorial is not defined for negative integers.
```

### Step-by-Step Call Stack Trace for `factorial(4)`

```text
  WINDING PHASE (Pushing frames)           UNWINDING PHASE (Returning values)
  factorial(4) -> 4 * factorial(3)   |     factorial(4) returns 4 * 6 = 24  (Final!)
    factorial(3) -> 3 * factorial(2) |       factorial(3) returns 3 * 2 = 6
      factorial(2) -> 2 * factorial(1)         factorial(2) returns 2 * 1 = 2
        factorial(1) -> BASE CASE!   ----------> factorial(1) returns 1
```

### Complexity & Data-Type Overflow Analysis

- **Time Complexity:** $O(n)$ — makes exactly $n$ recursive calls with $O(1)$ multiplication per call.
- **Space Complexity:** $O(n)$ — holds $n$ active stack frames on the call stack simultaneously (compared to $O(1)$ space for an iterative `for` loop).
- **Integer Overflow Limit:**
  - A standard 32-bit signed `int` overflows starting at **$13!$** ($13! = 6{,}227{,}020{,}800 > 2{,}147{,}483{,}647$).
  - Using **`unsigned long long`** (64-bit, format specifier `%llu`) computes exact factorials all the way up to **$20! = 2{,}432{,}902{,}008{,}176{,}640{,}000$**!

### Why This Works & Why Not

- **Why the Base Case `n == 0 || n == 1` is critical:** It guarantees both mathematical correctness for `0! = 1` AND guaranteed termination for every non-negative input.
- **Why recursive vs. iterative factorial is a classic trade-off:** Recursion mirrors the mathematical formula $n! = n \cdot (n-1)!$ with crystal clarity, while an iterative `for` loop achieves the same $O(n)$ time using only $O(1)$ stack space (avoiding stack-overflow risk for very large recursion depths).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the 2-line **mathematical recurrence** ($0! = 1! = 1$ and $n! = n \times (n - 1)!$).
2. Write the complete, compilable **C program** with `#include <stdio.h>`, clean `factorial()` recursive function, **negative-input guard** (`if (n < 0)`), and `unsigned long long` (`%llu`) return type.
3. Draw the 4-line **Call Stack Trace** for `factorial(4) = 24` plus a 1-line note on Time $O(n)$ and Space $O(n)$.

### High-Yield Exam Traps
- **Trap 1 — Missing `n == 0` in the base case (or missing `n < 0` check):** If you only write `if (n == 1) return 1;` and the user enters `0`, `factorial(0)` calls `factorial(-1) -> factorial(-2) -> ...` causing a **Stack Overflow crash**! Always guard `n < 0` in `main()` AND handle `n == 0 || n == 1` in the base case!
- **Trap 2 — Using `%d` with `unsigned long long`:** Always pair `unsigned long long` with **`%llu`** in `printf` (and `long long` with `%lld`) to avoid undefined behavior!
