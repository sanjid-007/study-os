---
id: mongla-ap-2023-q2
title: C Program to Find the Sum of Numbers from 1 to 100
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Loops & Summation in C
category: previous-year
itemType: written
difficulty: easy
examSlug: mongla-port-ap-2023
examInstitute: Mongla Port Authority
examPost: Assistant Programmer
examYear: 2023
examAuthority: Mongla Port Authority
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Initialize sum = 0 and loop i from 1 to 100 adding sum += i; the exact result is 5050.
  O(1) math verification (Gauss formula): n*(n + 1)/2 = 100 * 101 / 2 = 5050.
memoryHook: "Start an empty piggy bank at 0, drop 1, 2, 3, ..., 100 taka inside -> total is 5050 (100 * 101 / 2)."
tags:
  - c-programming
  - loops
  - summation
---

## Problem Statement

Write a C program to calculate and display the sum of integers from `1` to `100`.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim puts an **empty piggy bank** (`0` taka) on his table. On Day 1 he drops in `1` taka, on Day 2 he drops in `2` taka, on Day 3 he drops in `3` taka, all the way up to Day 100 when he drops in `100` taka.

To find his total savings, he can either add each day's coin one by one into his running total (`0 + 1 + 2 + ... + 100`), OR pair the first and last days together (`1 + 100 = 101`, `2 + 99 = 101`, ..., `50 + 51 = 101` — 50 pairs of 101 = **5,050 taka**!).

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Empty piggy bank starting at zero | `int sum = 0;` (accumulator variable) |
| Counting Day 1 through Day 100 | `for (int i = 1; i <= 100; i++)` |
| Dropping today's coins into the bank | `sum += i;` |
| 50 pairs of `101` shortcut | Gauss Formula $\frac{n(n+1)}{2} = 5050$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clean C Program (Loop Version)
```c
#include <stdio.h>

int main(void) {
    int sum = 0;

    for (int i = 1; i <= 100; i++) {
        sum += i;
    }

    printf("Sum of numbers from 1 to 100 = %d\n", sum);
    return 0;
}
```

### Exact Output & Verification
```text
Sum of numbers from 1 to 100 = 5050
```
- **Mathematical Verification:** $\sum_{i=1}^{100} i = \frac{100 \times 101}{2} = 50 \times 101 = \mathbf{5050}$.
- **Complexity:** Loop takes $O(n)$ time and $O(1)$ space; Gauss formula `n * (n + 1) / 2` takes $O(1)$ time and $O(1)$ space.

### Why This Works & Why Not
- **Why `sum = 0` MUST be initialized:** An uninitialized local variable in C holds random garbage memory, producing a wrong random total every run!
- **Why `i <= 100` (not `i < 100`):** Using `< 100` stops at `99` and gives `4950` — off by 100!

## 4. Written Exam Blueprint & Common Traps

1. **Write clean ISO C** (`int main(void)`, `sum = 0`, `for (int i = 1; i <= 100; i++) sum += i;`, `return 0;`).
2. **Show the verified output (`5050`)** at the bottom.
3. **Common Trap:** Forgetting `= 0` on `sum` or writing `i < 100` instead of `i <= 100`.
