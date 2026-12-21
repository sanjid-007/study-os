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
quickSummary: "1. Swap two variables without a temporary variable using Arithmetic: a = a + b; b = a - b; a = a - b; (works for integers and floats, but a + b can overflow INT_MAX).\n2. Overflow-free integer alternative uses Bitwise XOR: a ^= b; b ^= a; a ^= b; (relies on X ^ X = 0 and X ^ 0 = X).\n3. Never use multiply/divide (crashes on zero and overflows earlier), and when swapping pointers/array slots guard against self-aliasing (p == q), otherwise the value is wiped to 0."
memoryHook: "Nabil and Sadia swap coin piles with no third bowl by pouring everything into Nabil's bowl first (or using a self-canceling light-switch mask when bowls are nearly full) -- just never swap a bowl with itself or it empties to zero!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Two Coin Bowls and No Spare Table:** At a morning market, **Nabil** (`10` gold coins) and **Sadia** (`25` gold coins) want to swap their exact coin counts, yet the cramped counter has **no third empty bowl** to set either pile down temporarily.

**Scene 2 — The Combined-Pot Trick:** Nabil pours **both piles together** into his bowl (`10 + 25 = 35`). Even though Nabil's original `10` is blended in, Sadia still knows her starting `25`! So Sadia subtracts her old count from the pot (`35 - 25 = 10`) — now she holds Nabil's exact original `10`. Next, Nabil subtracts Sadia's new `10` from the pot (`35 - 10 = 25`), leaving himself with Sadia's exact original `25`. Swap finished with zero extra bowls!

**Scene 3 — When Bowls Are Nearly Full (The Self-Canceling Lamp Trick):** The next day both bowls arrive nearly brimming — pouring them together would spill coins onto the floor! So they switch to a row of **ON/OFF toggle lamps** where flipping any pattern twice cancels itself cleanly back to the start. Blending both lamp rows into one combined mask never overflows the row; blending Sadia's lamps against that mask recovers Nabil's pattern, and blending Nabil's new pattern against the mask recovers Sadia's!

**Scene 4 — Two Classic Blunders:** Avoid *multiply and divide* because multiplying spills the bowl far sooner and a **`0`**-coin bowl crashes division outright. Worse still, trying either trick to swap a **single bowl with itself** subtracts or toggles the bowl against itself — wiping it completely empty to **`0`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| No third empty bowl on the counter | **In-Place Swap Without a Temporary Variable (`temp`)** — $O(1)$ extra memory using only `a` and `b`. |
| Pouring both piles into Nabil's bowl, then subtracting back | **Arithmetic Swap (`+` / `-`)**: `a = a + b; b = a - b; a = a - b;`. |
| Nearly full bowl spilling coins onto the floor | **Signed Integer Overflow (`a + b > INT_MAX`)** — Undefined Behavior in C. |
| Self-canceling row of ON/OFF toggle lamps (never spills over) | **Bitwise XOR Swap (`^`)**: `a ^= b; b ^= a; a ^= b;` — uses $x \oplus x = 0$ and $x \oplus 0 = x$ with zero overflow risk. |
| Multiply/divide crashing when a bowl holds `0` | **Division-by-Zero Runtime Crash** (`SIGFPE`) in `a = a * b; b = a / b; a = a / b;`. |
| Swapping one bowl with itself and wiping it to `0` | **Self-Aliasing Bug (`swap(&x, &x)` or `swap(&arr[i], &arr[i])`)** — both `*p -= *q` and `*p ^= *q` zero out the shared memory cell! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Arithmetic Method (`+` and `-`)

#### Algebraic Proof
Let initial values be $a_0$ and $b_0$:
1. $a_1 = a_0 + b_0$
2. $b_1 = a_1 - b_0 = (a_0 + b_0) - b_0 = \mathbf{a_0}$
3. $a_2 = a_1 - b_1 = (a_0 + b_0) - a_0 = \mathbf{b_0}$

#### Runnable C Program (Arithmetic Swap)

```c
#include <stdio.h>

int main(void) {
    int a, b;

    printf("Enter two integers (a and b): ");
    if (scanf("%d %d", &a, &b) != 2) {
        printf("Invalid input.\n");
        return 1;
    }

    printf("Before swap: a = %d, b = %d\n", a, b);

    a = a + b;   /* a holds (a_0 + b_0) */
    b = a - b;   /* b becomes (a_0 + b_0) - b_0 = a_0 */
    a = a - b;   /* a becomes (a_0 + b_0) - a_0 = b_0 */

    printf("After swap : a = %d, b = %d\n", a, b);
    return 0;
}
```

#### Dry-Run Trace (`a = 10`, `b = 25`)

| Step | Statement Executed | Value of `a` | Value of `b` |
|---|---|---|---|
| Initial | — | `10` | `25` |
| 1 | `a = a + b;` | `35` | `25` |
| 2 | `b = a - b;` | `35` | **`10`** (old `a` restored!) |
| 3 | `a = a - b;` | **`25`** (old `b` restored!) | `10` |

### Method 2: Bitwise XOR Method (`^`) — Overflow-Free for Integers

#### Bitwise Algebraic Proof
Using XOR identities — **commutativity** ($x \oplus y = y \oplus x$), **associativity**, **self-inverse** ($x \oplus x = 0$), and **identity** ($x \oplus 0 = x$):
1. $a_1 = a_0 \oplus b_0$
2. $b_1 = a_1 \oplus b_0 = (a_0 \oplus b_0) \oplus b_0 = a_0 \oplus (b_0 \oplus b_0) = a_0 \oplus 0 = \mathbf{a_0}$
3. $a_2 = a_1 \oplus b_1 = (a_0 \oplus b_0) \oplus a_0 = b_0 \oplus (a_0 \oplus a_0) = b_0 \oplus 0 = \mathbf{b_0}$

#### Runnable C Program (Bitwise XOR Swap)

```c
#include <stdio.h>

void xor_swap(int *p, int *q) {
    if (p == q) {
        return;  /* Mandatory self-aliasing guard! */
    }
    *p = *p ^ *q;
    *q = *p ^ *q;
    *p = *p ^ *q;
}

int main(void) {
    int a = 5, b = 3;

    printf("Before XOR swap: a = %d, b = %d\n", a, b);
    xor_swap(&a, &b);
    printf("After XOR swap : a = %d, b = %d\n", a, b);
    return 0;
}
```

#### Bit-by-Bit Dry-Run Trace (`a = 5 = 0101_2`, `b = 3 = 0011_2`)

```text
Initial   :  a = 0101 (5),   b = 0011 (3)
a = a ^ b :  a = 0110 (6),   b = 0011 (3)   [combined difference mask]
b = a ^ b :  a = 0110 (6),   b = 0101 (5)   [0110 ^ 0011 = 0101 -> old a!]
a = a ^ b :  a = 0011 (3),   b = 0101 (5)   [0110 ^ 0101 = 0011 -> old b!]
```

### Side-by-Side Comparison of Swap Techniques

| Criterion | Arithmetic (`+` / `-`) | Bitwise XOR (`^`) | Multiply / Divide (`*` / `/`) |
|---|---|---|---|
| **Supported Types** | `int`, `long`, `float`, `double` | **Integer types only** (`int`, `char`, `long`) | Numeric types (non-zero only) |
| **Overflow Risk** | **Yes** (`a + b > INT_MAX` is UB for signed `int`) | **None** (strictly bit-by-bit, no carries) | **Severe** (`a * b` overflows much earlier) |
| **Zero-Value Safety** | Safe | Safe | **Crashes** if `a == 0` or `b == 0` (divide by zero) |
| **Self-Aliasing (`p == q`)** | **Fails** (wipes value to `0`) | **Fails** (wipes value to `0`) | **Fails** (sets value to `1`) |

### Why This Works & Why Not

- **Why both techniques work without extra storage:** Both encode an **invertible combination** of $(a_0, b_0)$ into `a` (either the sum $a_0 + b_0$ or the XOR mask $a_0 \oplus b_0$). Because `b` still holds $b_0$, applying the inverse operation (`-` or `^`) immediately extracts $a_0$ into `b`, and applying it once more extracts $b_0$ into `a`.
- **Why XOR is immune to overflow while `+`/`-` is not:** XOR acts independently on every bit column with **zero carry propagation**, so the result can never exceed the bit width of the integer. In contrast, adding two large signed `int`s (e.g., `2,000,000,000 + 2,000,000,000`) overflows 32-bit `INT_MAX` (`2,147,483,647`), causing **Undefined Behavior** in C.
- **Why XOR does NOT work on `float` or `double`:** C forbids the bitwise `^` operator on floating-point types (compile-time error), so arithmetic `+`/`-` (or a standard `temp` variable) is needed for floats.
- **Why real-world compilers still prefer a `temp` variable outside interview/exam constraints:** A normal 3-line swap with `temp` has no aliasing bug, no overflow bug, works on any struct/float/pointer, and allows modern CPUs to run instructions in parallel (the 3 arithmetic/XOR lines have strict sequential data dependencies).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Write the complete runnable C program** using the clean Arithmetic (`+`/`-`) method (`#include <stdio.h>`, input/output, and the 3 swap lines).
2. **Include a 4-row dry-run trace table** (e.g., `a = 10, b = 25` $\to$ `a = 25, b = 10`) to prove correctness unmistakably.
3. **Add the 3-line Bitwise XOR (`^`) method** right below as the overflow-free integer alternative (with a quick 4-bit trace for `5` and `3`).

### High-Yield Exam Traps
- **Trap 1 — Using `*` and `/` in Your Main Answer:** Examiners immediately penalize `a = a * b; b = a / b; a = a / b;` because passing `0` triggers a **Division-by-Zero crash** and multiplication overflows far earlier than addition.
- **Trap 2 — The Self-Aliasing Trap (`xorSwap(&arr[i], &arr[j])` when `i == j`):** Favorite MCQ question! When both pointers point to the same address, `*p ^= *q` computes `x ^ x = 0`, permanently destroying the original value unless guarded by `if (p != q)`.
- **Trap 3 — One-Liner Undefined Behavior (`a ^= b ^= a ^= b;`):** Never write chained swaps like `a = a + b - (b = a);` or `a ^= b ^= a ^= b;` in C! Modifying the same variable twice without an intervening sequence point is **Undefined Behavior** under ISO C. Always write three separate statements!
