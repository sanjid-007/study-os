---
id: skit-ap-2023-q1
title: C/C++ Program to Count Prime Numbers Up to N
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Prime Numbers & Square-Root Optimization in C
category: previous-year
itemType: written
difficulty: easy
examSlug: sheikh-kamal-it-ap-2023
examInstitute: Sheikh Kamal IT Training Center
examPost: Assistant Programmer / Instructor
examYear: 2023
examDate: "2023-08-04"
examAuthority: ICT Division
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A prime number is an integer > 1 divisible ONLY by 1 and itself (2 is the smallest and only even prime; 0 and 1 are NOT prime).
  Test each candidate x from 2 to N by checking divisors d from 2 up to sqrt(x) (i.e., d * d <= x) in O(N sqrt(N)) time — or use the Sieve of Eratosthenes in O(N log log N) for large N!
memoryHook: "Start at 2 (never 1!), test divisors only up to d * d <= x (because factor pairs mirror around sqrt(x)), and bump count!"
tags:
  - c-programming
  - prime-numbers
  - algorithms
  - number-theory
---

## Problem Statement

Write a C/C++ program to **count** (and optionally print) all **prime numbers up to $N$**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim checking whether a number like **`36`** can be split evenly into equal groups without leftovers. Look at its factor pairs: `2 × 18`, `3 × 12`, `4 × 9`, **`6 × 6`**.

Notice the mirror trick right at **`6` ($\sqrt{36}$)**: after `6`, the pairs just repeat in reverse (`9 × 4`, `12 × 3`, `18 × 2`)! That means if a number has **any** divisor at all, the smaller partner MUST appear on or before $\sqrt{x}$!

So to count all primes from `1` to `N`:
1. Skip `0` and `1` immediately (primes MUST be at least `2`!).
2. For each number `x` from `2` up to `N`, check divisors `d` from `2` only up to `d * d <= x`.
3. If zero divisors divide `x` evenly, `x` is prime -> click your tally counter `+1`!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Skipping `0` and `1` | `if (x < 2) return 0;` |
| Stopping the divisor check at the mirror point $\sqrt{x}$ | `for (int d = 2; d * d <= x; d++)` ($O(\sqrt{x})$ per check) |
| Clicking the prime counter for every prime from `2..N` | `count++` inside outer loop `for (int x = 2; x <= N; x++)` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clean, Optimal C Program ($O(N\sqrt{N})$ Time, $O(1)$ Space)
```c
#include <stdio.h>

int isPrime(int x) {
    if (x < 2) return 0;
    for (int d = 2; d * d <= x; d++) {
        if (x % d == 0) return 0;
    }
    return 1;
}

int main(void) {
    int n, count = 0;
    printf("Enter N: ");
    if (scanf("%d", &n) != 1) return 1;

    printf("Primes up to %d: ", n);
    for (int x = 2; x <= n; x++) {
        if (isPrime(x)) {
            printf("%d ", x);
            count++;
        }
    }
    printf("\nTotal prime numbers up to %d = %d\n", n, count);
    return 0;
}
```

### Sample Run (`N = 20`)
```text
Primes up to 20: 2 3 5 7 11 13 17 19
Total prime numbers up to 20 = 8
```
*(For `N = 100`, total primes = **`25`**.)*

### Why This Works & Why Not
- **Why `d * d <= x` beats `d <= sqrt(x)`:** Avoiding floating-point `sqrt()` removes `<math.h>` linking requirements and avoids floating-point rounding bugs!
- **Why `1` is NOT prime:** A prime number must have **exactly 2 distinct positive divisors** (`1` and itself); `1` only has 1 divisor.
- **Even faster for huge $N$ (e.g., $N = 10^6$):** Use the **Sieve of Eratosthenes** in $O(N \log \log N)$ time and $O(N)$ space.

## 4. Written Exam Blueprint & Common Traps

1. **Write the clean modular `isPrime(int x)` helper + `main()` loop** with `d * d <= x` and `count = 0`.
2. **Classic Trap:** Counting `1` as prime (gives 26 instead of **25** primes up to 100!), or writing `d * d < x` instead of `<=` (wrongly marks perfect squares like `4, 9, 25` as prime!).
