---
id: bcs45-ict281-q26b
title: C Program to Swap Two Numbers Without Using a Third Variable (Arithmetic & XOR)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Operators, Bitwise XOR & Variable Swapping
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "Without a temp variable, swap two integers either via Addition/Subtraction (a = a + b; b = a - b; a = a - b;) or Bitwise XOR (a ^= b; b ^= a; a ^= b;).\nBitwise XOR avoids signed-integer addition overflow, but if swapping via pointers/array indices you must guard against self-aliasing (&a == &b), otherwise x ^ x zeroes the value!"
memoryHook: "Add both pockets into A, subtract B to recover old A into B, then subtract new B to leave old B in A -- or use three XOR lines so addition can never overflow."
version: 1
tags:
  - c-programming
  - swap
  - bitwise-xor
  - operators
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write a **C program** to **swap two numbers without using a third (temporary) variable**.

## Real-Life Story Analogy (Zero Prerequisites)

Suppose **Rahim** holds **10 Taka** (`a = 10`) and **Karim** holds **25 Taka** (`b = 25`), and they want to swap amounts without putting cash on a third table:

1. **Step 1 (`a = a + b`):** Karim hands all his cash to Rahim. Now Rahim holds the **combined pot** (`35`), while Karim still remembers his old note (`25`).
2. **Step 2 (`b = a - b`):** Karim takes the combined pot minus his old amount (`35 - 25 = 10`) -> Karim now holds **Rahim's original 10**!
3. **Step 3 (`a = a - b`):** Rahim subtracts Karim's new amount from the combined pot (`35 - 10 = 25`) -> Rahim now holds **Karim's original 25**!

The **Bitwise XOR** method plays the exact same magic trick at the bit level using a self-canceling key: because $X \oplus X = 0$ and $X \oplus 0 = X$, storing the "combined mask" $a \oplus b$ lets each variable unlock the other's exact bits with zero risk of arithmetic overflow!

## Method 1: Arithmetic Method (`+` and `-`)

```c
#include <stdio.h>

int main(void) {
    int a, b;

    printf("Enter two integers (a and b): ");
    scanf("%d %d", &a, &b);

    printf("Before swap: a = %d, b = %d\n", a, b);

    a = a + b;   /* a holds (a_orig + b_orig) */
    b = a - b;   /* b becomes (a_orig + b_orig) - b_orig = a_orig */
    a = a - b;   /* a becomes (a_orig + b_orig) - a_orig = b_orig */

    printf("After swap : a = %d, b = %d\n", a, b);
    return 0;
}
```

### Dry Run (`a = 10`, `b = 25`)

| Step | Statement | `a` | `b` |
|---|---|---|---|
| Initial | — | `10` | `25` |
| 1 | `a = a + b;` | `35` | `25` |
| 2 | `b = a - b;` | `35` | `10` |
| 3 | `a = a - b;` | `25` | `10` |

## Method 2: Bitwise XOR Method (`^`) — Overflow-Free for Integers

```c
#include <stdio.h>

int main(void) {
    int a = 5, b = 3;

    printf("Before XOR swap: a = %d, b = %d\n", a, b);

    a = a ^ b;   /* a = 5 ^ 3 = 6 */
    b = a ^ b;   /* b = (5 ^ 3) ^ 3 = 5 */
    a = a ^ b;   /* a = (5 ^ 3) ^ 5 = 3 */

    printf("After XOR swap : a = %d, b = %d\n", a, b);
    return 0;
}
```

### Bit-by-Bit Dry Run (`a = 5 = 0101`, `b = 3 = 0011`)

```text
Initial : a = 0101 (5),  b = 0011 (3)
a = a^b : a = 0110 (6),  b = 0011 (3)
b = a^b : a = 0110 (6),  b = 0101 (5)   <-- b now has original a!
a = a^b : a = 0011 (3),  b = 0101 (5)   <-- a now has original b!
```

## Comparing Both Methods

| Criterion | Arithmetic (`+` / `-`) | Bitwise XOR (`^`) |
|---|---|---|
| **Data Types Supported** | `int`, `long`, `float`, `double` | Integer types only (`int`, `char`, `long`) |
| **Overflow Risk** | Yes! `a + b` can overflow `INT_MAX` (Undefined Behavior for signed `int`) | **None** — operates strictly bit-by-bit |
| **Self-Aliasing Trap (`swap(&x, &x)`)** | Fails (`x - x = 0` wipes value) | Fails (`x ^ x = 0` wipes value) — guard with `if (p != q)` |

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Write the complete runnable C program using the `+`/`-` method with a crisp dry-run table, then show the 3-line XOR alternative as a bonus overflow-safe technique.
- **Trap #1 (Why `*` and `/` Is Dangerous):** Avoid `a = a * b; b = a / b; a = a / b;` in exams — if either `a` or `b` is `0`, division by zero crashes the program, and `a * b` overflows far earlier than `a + b`.
- **Trap #2 (Self-Aliasing in Pointer Swaps):** If an MCQ asks what happens when `xorSwap(&arr[i], &arr[j])` runs with `i == j`, both pointers reference the **same address**, so the first line `*p ^= *q` immediately resets the element to **`0`**!
