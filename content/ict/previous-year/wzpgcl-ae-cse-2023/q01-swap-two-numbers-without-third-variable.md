---
id: wzpgcl-2023-q1
title: Program to Swap Two Numbers Without Using a Third Variable
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & Programming
topic: Operators, Bitwise Logic & Swapping in C
itemType: written
category: previous-year
difficulty: easy
examSlug: wzpgcl-ae-cse-2023
examInstitute: WZPGCL
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-05-27"
examAuthority: WZPGCL
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Arithmetic Method (+ and -): a = a + b; b = a - b; a = a - b; (e.g., a=10, b=25 -> a=35 -> b=10 -> a=25).\n2. Bitwise XOR Method (no overflow!): a = a ^ b; b = a ^ b; a = a ^ b; using the identity (x ^ y) ^ y = x.\n3. Watch two classic traps: Arithmetic swap can overflow on huge integers (a + b > INT_MAX), while XOR swap zeroes out the value if a and b refer to the exact same memory address!"
memoryHook: "Combine both wallets into pocket A (a = a + b), hand A's original money to pocket B (b = a - b), then subtract B's new money from pocket A (a = a - b)!"
tags:
  - swap-without-temp
  - bitwise-xor
  - c-programming
  - arithmetic-swap
  - wzpgcl
  - written
---

## Problem Statement

Write a program (in C) to **swap two numbers without using a third (temporary) variable**, and trace it step by step.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Trading Coins Without an Empty Table:** Imagine Rahim holds `10` taka in his left hand (`Hand A`) and `25` taka in his right hand (`Hand B`). Usually, swapping what is in two hands is easy if you have a table (`a third spot`): put `10` on the table, move `25` to the left hand, pick `10` off the table into the right hand. Now imagine there is **no table**—you can only combine and take away cash directly between the two hands!

**Scene 2 -- The Three-Step Coin Swap:**
1. **Combine everything into Hand A:** Pour Hand B's `25` into Hand A! Now Hand A holds **`35`** (`10 + 25`), while Hand B still remembers `25`.
2. **Pull out Hand A's original share into Hand B:** Take the total (`35`) minus Hand B's old `25`, leaving **`10`**, and put that in Hand B! Now Hand B holds **`10`** (Rahim's old left-hand amount!).
3. **Pull out Hand B's original share for Hand A:** Take the total (`35`) minus Hand B's new `10`, leaving **`25`**, and keep it in Hand A!

Check both hands now: Hand A holds **`25`**, Hand B holds **`10`**—perfectly swapped with **zero extra table space**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| No empty table allowed | **In-Place Swap ($O(1)$ extra space)** — zero temporary variable `temp`. |
| Combining cash in Hand A (`a = a + b`) | **Arithmetic Addition/Subtraction Swap**: `a = a + b; b = a - b; a = a - b;`. |
| Blending bit patterns reversibly without ever growing bigger | **Bitwise XOR Swap**: `a = a ^ b; b = a ^ b; a = a ^ b;` (overflow-free!). |
| Hand A's pockets bursting if both hands hold billions of coins | **Signed Integer Overflow** (`a + b > INT_MAX`) in the arithmetic method. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Arithmetic Swap (`+` and `-`) — Standard C Program

```c
#include <stdio.h>

int main(void) {
    int a, b;
    printf("Enter two integers (a and b): ");
    scanf("%d %d", &a, &b);

    printf("Before swap: a = %d, b = %d\n", a, b);

    a = a + b;  // Step 1: a holds sum (a_old + b_old)
    b = a - b;  // Step 2: b becomes (a_old + b_old) - b_old = a_old
    a = a - b;  // Step 3: a becomes (a_old + b_old) - a_old = b_old

    printf("After swap:  a = %d, b = %d\n", a, b);
    return 0;
}
```

#### Step-by-Step Dry Run (`a = 10, b = 25`)

| Statement | Value of `a` | Value of `b` | Algebraic Meaning |
|---|---:|---:|---|
| Initial | `10` | `25` | $a_0, b_0$ |
| `a = a + b;` | **`35`** | `25` | $a = a_0 + b_0$ |
| `b = a - b;` | `35` | **`10`** | $b = (a_0 + b_0) - b_0 = a_0$ |
| `a = a - b;` | **`25`** | `10` | $a = (a_0 + b_0) - a_0 = b_0$ |

### Method 2: Bitwise XOR Swap (`^`) — Zero Overflow!

```c
if (&a != &b) {   // Guard against aliasing the exact same memory variable!
    a = a ^ b;
    b = a ^ b;    // (a_old ^ b_old) ^ b_old = a_old
    a = a ^ b;    // (a_old ^ b_old) ^ a_old = b_old
}
```

#### Bit-Level Dry Run (`a = 5 (0101)`, `b = 3 (0011)`)
1. `a = 0101 ^ 0011 = 0110` (`6`)
2. `b = 0110 ^ 0011 = 0101` (`5` -> original `a`!)
3. `a = 0110 ^ 0101 = 0011` (`3` -> original `b`!)

### Why This Works & Why Not

- **Why Arithmetic (`+ / -`) works cleanly for small/normal numbers—and when it fails:** Addition and subtraction are exact inverses, so it works for positive, negative, and zero values alike. However, if `a = 2,000,000,000` and `b = 2,000,000,000` in 32-bit signed `int`, `a + b` triggers **signed integer overflow** (undefined behavior in C!).
- **Why Multiplication/Division (`a = a * b; b = a / b; a = a / b;`) is dangerous:** It crashes immediately with **Division by Zero** if either `a == 0` or `b == 0`, AND overflows even faster than addition!
- **Why XOR swap beats arithmetic on overflow—with ONE hidden trap:** XOR operates bit-by-bit with zero carry, so it can **never overflow**! *However*, if you write a pointer function `swap(int *x, int *y)` and someone calls `swap(&arr[i], &arr[i])` with the same address (`x == y`), the first step `*x = *x ^ *x` wipes the value to **`0`**! Always check `if (x != y)`!
- **Why production code still prefers a 3rd `temp` variable:** Modern optimizing compilers keep `temp` inside a single CPU register (zero RAM cost!) with zero overflow or aliasing bugs and better readability!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the clean, complete C program using **Arithmetic (`+ / -`)** (`a = a + b; b = a - b; a = a - b;`) with `int main(void)` and `return 0;`.
2. Show a **3-row dry-run trace** (`a = 10, b = 25` -> `a = 25, b = 10`).
3. Add a brief **Bonus Alternative (Bitwise XOR `^`)** showing you know the overflow-safe approach too!

### High-Yield Exam Traps
1. **Writing `a = a + b; a = a - b; b = a - b;` in the Wrong Order:** Line 2 MUST update **`b`** first (`b = a - b;`) before updating `a` (`a = a - b;`), otherwise you erase the sum too early!
2. **Using `*` and `/` When One Value Might Be `0`:** Avoid multiply/divide swap because `0` causes runtime crash (`SIGFPE`).
3. **Forgetting Pointer Aliasing in XOR Swap:** When using pointers `swap(int *p, int *q)`, always guard with `if (p != q)` before XOR-swapping!
