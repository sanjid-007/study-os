---
id: cb-ap-2024-q8
title: Recursion Output Trace With Post-Decrement & Pre-Decrement in C
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: programming-c
subjectLabel: C Programming
topic: Recursion Call Stack & Side-Effect Operators
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 8
sourcePage: Compact IT p.298
hasErrata: false
inMistakeVault: true
memoryHook: "In each recursive frame, x-- prints old x (making x-1), then --x decrements AGAIN (to x-2) before recursing -- so unwinding prints x-2 in reverse: 5, 3, 1, then -1, 1, 3."
version: 1
tags:
  - c-programming
  - recursion
  - output-trace
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Find the exact output of the following C program:

```c
#include <stdio.h>

void fun(int x) {
    if (x < 0) {
        return;
    }
    printf("%d\n", x--);
    fun(--x);
    printf("%d\n", x);
}

int main(void) {
    fun(5);
    return 0;
}
```

## Step-by-Step Call Stack Trace

| Call Frame | Entry `x` | 1st `printf("%d\n", x--)` | `x` after `x--` | `x` after `--x` (arg passed) | 2nd `printf("%d\n", x)` on unwind |
|---|---|---|---|---|---|
| `fun(5)` | `5` | prints **`5`** | `4` | `3` -> calls `fun(3)` | prints **`3`** (6th line) |
| `fun(3)` | `3` | prints **`3`** | `2` | `1` -> calls `fun(1)` | prints **`1`** (5th line) |
| `fun(1)` | `1` | prints **`1`** | `0` | `-1` -> calls `fun(-1)` | prints **`-1`** (4th line) |
| `fun(-1)` | `-1` | base case `x < 0` -> returns | -- | -- | -- |

## Exact Output

```
5
3
1
-1
1
3
```

## Exam Trap to Watch

Because `x` is passed **by value**, each stack frame has its own private copy of `x` -- but BOTH `x--` and `--x` mutate that frame's local `x` *before* the recursive call returns. So when `fun(5)` resumes after `fun(3)` finishes, its local `x` is `3` (NOT `5` and NOT `4`).
