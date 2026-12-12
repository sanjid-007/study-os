---
id: cb-ap-2024-q2
title: Binary Floyd's Triangle Pattern Program in C (n = 5)
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: programming-c
subjectLabel: C Programming
topic: Nested Loops & Parity Pattern Logic
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 2
sourcePage: Compact IT p.295
hasErrata: false
inMistakeVault: false
memoryHook: "For alternating 1/0 Floyd's triangle starting with 1 on odd rows and 0 on even rows, cell (i, j) is simply 1 when (i + j) is even and 0 when (i + j) is odd."
version: 1
tags:
  - c-programming
  - patterns
  - floyds-triangle
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Write a C program to print the following binary Floyd's triangle for `n = 5`:

```
1
01
101
0101
10101
```

## Parity Rule Derivation

Label rows $i = 1, 2, \dots, n$ and columns $j = 1, 2, \dots, i$:
- When $i + j$ is **even** -> print `1` (e.g., `(1,1)`, `(2,2)`, `(3,1)`, `(3,3)`).
- When $i + j$ is **odd** -> print `0` (e.g., `(2,1)`, `(3,2)`, `(4,1)`).

## Clean C Solution

```c
#include <stdio.h>

int main(void) {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d", (i + j) % 2 == 0 ? 1 : 0);
        }
        printf("\n");
    }

    return 0;
}
```

## Dry Run Verification (`n = 5`)

| Row `i` | Column indices `j` | Values of `(i + j) % 2` | Printed Row |
|---|---|---|---|
| `1` | `1` | `0` | `1` |
| `2` | `1, 2` | `1, 0` | `01` |
| `3` | `1, 2, 3` | `0, 1, 0` | `101` |
| `4` | `1, 2, 3, 4` | `1, 0, 1, 0` | `0101` |
| `5` | `1, 2, 3, 4, 5` | `0, 1, 0, 1, 0` | `10101` |
