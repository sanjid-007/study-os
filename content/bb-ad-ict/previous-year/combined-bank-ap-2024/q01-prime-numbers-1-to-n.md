---
id: cb-ap-2024-q1
title: Print All Prime Numbers From 1 to n in C
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: programming-c
subjectLabel: C Programming
topic: Loops, Primality Testing & Optimization
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 1
sourcePage: Compact IT p.294
hasErrata: false
inMistakeVault: false
memoryHook: "1 is NOT prime; start at 2 and test divisors only up to sqrt(num) (using i * i <= num to avoid floating-point sqrt)."
version: 1
tags:
  - c-programming
  - prime-numbers
  - loops
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Write a C program to print all prime numbers in the range `1` to `n`.

## Clean Standard C Solution ($O(n\sqrt{n})$)

```c
#include <stdio.h>

int isPrime(int num) {
    if (num < 2) {
        return 0;
    }
    for (int i = 2; i * i <= num; i++) {
        if (num % i == 0) {
            return 0;
        }
    }
    return 1;
}

int main(void) {
    int n;
    printf("Enter the range: ");
    if (scanf("%d", &n) != 1) {
        return 1;
    }

    printf("Prime numbers from 1 to %d: ", n);
    for (int num = 2; num <= n; num++) {
        if (isPrime(num)) {
            printf("%d ", num);
        }
    }
    printf("\n");
    return 0;
}
```

## Sample Run

```
Enter the range: 10
Prime numbers from 1 to 10: 2 3 5 7
```

## Key Exam Details

- **Why `num < 2` is excluded:** By definition, a prime number has *exactly two* distinct positive divisors (`1` and itself). Since `1` has only one divisor, `1` is neither prime nor composite.
- **Why `i * i <= num` beats `i <= num / 2`:** If `num = a * b`, at least one factor is $\le \sqrt{\text{num}}$, cutting time complexity from $O(n^2)$ down to $O(n\sqrt{n})$.
- **Standard signature:** Always write `int main(void)` returning `0` rather than non-standard `void main()`.
