---
id: cb-ap-2024-q3
title: Sum of Second-Order Difference Series 1 + 2 + 4 + 7 + 11 + ... in C
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: programming-c
subjectLabel: C Programming
topic: Series Summation & Iterative Recurrence
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 3
sourcePage: Compact IT p.295-296
hasErrata: false
inMistakeVault: false
memoryHook: "Consecutive differences grow by +1 each step (+1, +2, +3, +4...), so update term += i on iteration i; for n = 10 terms the sum is 175."
version: 1
tags:
  - c-programming
  - series
  - loops
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Write a C program to find the sum of the first `n` terms of the series:

$$S_n = 1 + 2 + 4 + 7 + 11 + 16 + \dots$$

## Mathematical Structure

- First differences: $2-1 = 1,\; 4-2 = 2,\; 7-4 = 3,\; 11-7 = 4,\; \dots$
- Recurrence: $a_1 = 1$, and $a_{i+1} = a_i + i$ for $i \ge 1$.
- Closed-form $k$-th term: $a_k = 1 + \frac{k(k-1)}{2}$.
- Closed-form sum of $n$ terms:

$$S_n = \sum_{k=1}^{n} \left(1 + \frac{k(k-1)}{2}\right) = n + \frac{(n-1)n(n+1)}{6}$$

Quick check for $n = 10$:
$$S_{10} = 10 + \frac{9 \times 10 \times 11}{6} = 10 + 165 = 175$$

## Clean C Solution

```c
#include <stdio.h>

int main(void) {
    int n;
    long long sum = 0;
    long long term = 1;

    printf("Enter the number of terms n: ");
    if (scanf("%d", &n) != 1 || n < 1) {
        return 1;
    }

    printf("The series is: ");
    for (int i = 1; i <= n; i++) {
        printf("%lld ", term);
        sum += term;
        term += i;
    }

    printf("\nThe sum of the series is: %lld\n", sum);
    return 0;
}
```

## Sample Run (`n = 10`)

```
Enter the number of terms n: 10
The series is: 1 2 4 7 11 16 22 29 37 46
The sum of the series is: 175
```
