---
id: bpsc-ap-cse-2023-q4b
title: Difference Between sizeof c+1 and sizeof(c+1) in C/C++ (Precedence & Integer Promotion)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Operator Precedence, sizeof Operator & Integer Promotion
itemType: written
category: previous-year
difficulty: hard
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 8
hasErrata: false
inMistakeVault: true
quickSummary: "1. Because unary sizeof has higher operator precedence than binary +, 'sizeof c + 1' parses as '(sizeof c) + 1' — it computes the byte size of c and adds 1 to that number.\n2. In 'sizeof(c + 1)', parentheses force sizeof to measure the byte size of the RESULTING TYPE of the expression (c + 1) at compile time without ever evaluating c + 1.\n3. Watch the classic type trap: for 4-byte 'int c', sizeof c+1 = 5 and sizeof(c+1) = 4; for 1-byte 'char c', sizeof c+1 = 2, whereas sizeof(c+1) = 4 due to C integer promotion of char + int to int!"
memoryHook: "Weighing a box versus weighing a box with a brick inside: 'sizeof c + 1' weighs the box c FIRST and adds 1 kg on paper, while 'sizeof(c + 1)' checks what size shipping container you need to hold (c + 1) — and putting an int brick (1) next to a tiny char letter upgrades it to a 4-byte int box!"
version: 1
tags:
  - sizeof
  - operator-precedence
  - integer-promotion
  - c-programming
  - cpp
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

What is the **difference between `sizeof c+1` and `sizeof(c+1)`**? *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Two Very Different Warehouse Rules:** Imagine a shipping clerk who uses a special scale that never weighs the actual contents — it only looks at the **standard shipping-box size** (1-unit envelope, 4-unit standard crate, or 8-unit jumbo crate). Now compare two written orders handed to the clerk:
- **Order A (No Brackets around the `+ 1`):** *"Measure the box size of item `c`, and then add 1 to the number you write down."* Because "measure box size" happens *first*, the clerk checks `c`'s box size and literally adds `+ 1` to the answer!
- **Order B (Brackets wrapping `c + 1` together):** *"Imagine combining item `c` with a standard 4-unit block (`1`), and tell me the box size of that combined result."* Notice the clerk does **not** add 1 to the final measurement — the clerk only reports the box size required for the combined type!

**Scene 2 — The Surprising Tiny-Envelope Twist:**
- If `c` is already a standard **4-unit crate**: Order A measures `4` and adds `1` $\to$ **`5`**. Order B combines two 4-unit crates (still a 4-unit crate type) $\to$ **`4`**.
- Now what if `c` is a tiny **1-unit envelope**? Order A measures the envelope (`1`) and adds `1` $\to$ **`2`**. But under Order B, combining a tiny 1-unit envelope with a standard 4-unit block (`1`) automatically upgrades the package into a standard **4-unit crate** $\to$ **`4`**! Suddenly Order B gives a *larger* number (`4`) than Order A (`2`)!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Checking the standard box size without opening the package | **`sizeof` Unary Operator** — evaluated at **compile time** based strictly on the operand's **type** (never evaluates runtime values). |
| Measuring `c` first, then adding `+ 1` to the number | **`sizeof c + 1` $\equiv$ `(sizeof c) + 1`** because unary `sizeof` has **higher precedence** than binary `+`. |
| Checking the box size of the combined package `(c + 1)` | **`sizeof(c + 1)`** — returns `sizeof(typeof(c + 1))` using C/C++'s **usual arithmetic conversions**. |
| Tiny 1-unit envelope upgraded to a 4-unit crate when combined with `1` | **Integer Promotion:** `char` (`1` byte) + `int` literal `1` (`4` bytes) promotes to **`int`** (`4` bytes)! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Core Syntactic & Semantic Difference

In C and C++, `sizeof` is a **unary operator** (not a function!), and it sits at **higher operator precedence** (unary level) than binary addition `+`.

| Expression | How the Compiler Parses It | Meaning |
|---|---|---|
| **`sizeof c + 1`** | `(sizeof c) + 1` | Computes the size of variable `c` in bytes, then **adds integer `1`** to that byte count. |
| **`sizeof(c + 1)`** | `sizeof (c + 1)` | Determines the **result type** of the expression `c + 1` (applying integer promotion / usual arithmetic conversions) and returns that type's size in bytes. |

*(Both expressions produce a result of unsigned integer type `size_t`.)*

### Complete Case-by-Case Verification (Standard 64-bit / 32-bit LP64/LLP64 Systems)

Assume `sizeof(char) = 1`, `sizeof(short) = 2`, `sizeof(int) = 4`, `sizeof(double) = 8`:

| Declaration of `c` | `sizeof c + 1` $\equiv$ `(sizeof c) + 1` | Result Type of `(c + 1)` | `sizeof(c + 1)` | Key Observation |
|---|---|---|---|---|
| `int c = 10;` | `4 + 1` = **`5`** | `int + int` $\to$ `int` | **`4`** | `sizeof c + 1` is larger by 1 |
| `double c = 3.5;` | `8 + 1` = **`9`** | `double + int` $\to$ `double` | **`8`** | `1` converts to `double` |
| **`char c = 'A';`** | `1 + 1` = **`2`** | `char + int` $\to$ **`int`** *(promoted!)* | **`4`** | **Surprise! `sizeof(c + 1)` is LARGER (`4 > 2`)!** |
| **`short c = 5;`** | `2 + 1` = **`3`** | `short + int` $\to$ **`int`** *(promoted!)* | **`4`** | **Integer promotion again (`4 > 3`)!** |
| `int *c;` *(64-bit ptr)* | `8 + 1` = **`9`** | `int* + int` $\to$ `int*` (pointer arith.) | **`8`** | Pointer size stays 8 bytes |

### Verifiable C Program & Exact Output

```c
#include <stdio.h>

int main(void) {
    int i = 10;
    char ch = 'A';
    double d = 2.5;

    printf("int:    sizeof i+1 = %zu, sizeof(i+1) = %zu\n", sizeof i + 1, sizeof(i + 1));
    printf("char:   sizeof ch+1 = %zu, sizeof(ch+1) = %zu\n", sizeof ch + 1, sizeof(ch + 1));
    printf("double: sizeof d+1 = %zu, sizeof(d+1) = %zu\n", sizeof d + 1, sizeof(d + 1));

    // Compile-time non-evaluation proof:
    printf("side-effect test: %zu, i is still %d\n", sizeof(++i), i);
    return 0;
}
```

**Exact Output (on standard 4-byte `int`, 8-byte `double` system):**
```text
int:    sizeof i+1 = 5, sizeof(i+1) = 4
char:   sizeof ch+1 = 2, sizeof(ch+1) = 4
double: sizeof d+1 = 9, sizeof(d+1) = 8
side-effect test: 4, i is still 10
```

### Important Rule on Parentheses With `sizeof`

- For an **expression / variable**, parentheses are **optional**: both `sizeof c` and `sizeof(c)` are valid.
- For a **type name**, parentheses are **mandatory**: `sizeof(int)` is valid, while `sizeof int` is a **compile-time syntax error**!

### Why This Works & Why Not

- **Why `sizeof(c + 1)` does NOT evaluate `c + 1`:** `sizeof` is resolved at **compile time** (except for C99 Variable-Length Arrays). The compiler inspects only the static type of `c + 1` and substitutes a constant `size_t` value — so even `sizeof(c++)` never increments `c`!
- **Why `char c` yields `4` for `sizeof(c + 1)` instead of `1`:** In C/C++, the literal `1` has type `int`, and integer operands narrower than `int` (`char`, `short`) undergo **integer promotion** to `int` before addition. Therefore `c + 1` has type `int` (`4` bytes), NOT `char` (`1` byte).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the exact **operator precedence** rule immediately: unary `sizeof` binds tighter than binary `+`, so `sizeof c + 1` parses as `(sizeof c) + 1`, whereas `sizeof(c + 1)` applies `sizeof` to the expression `(c + 1)`.
2. Show the standard **`int c`** example first (`sizeof c + 1` = `4 + 1 = 5`, `sizeof(c + 1)` = `sizeof(int) = 4`).
3. Add the **`char c` Integer Promotion** case (`sizeof c + 1 = 2` vs. `sizeof(c + 1) = 4`) — this immediately separates a top-scoring candidate from everyone else!
4. Mention that `sizeof` is a **compile-time unary operator** (not a runtime function) and does not actually execute `c + 1`.

### High-Yield Exam Traps
- **Trap 1 — Assuming `sizeof(c + 1)` always equals `sizeof(c)`:** FALSE for `char` and `short`! Because `1` is an `int` literal, `char + int` promotes to `int`, making `sizeof(c + 1) == sizeof(int) == 4` even though `sizeof(c) == 1`.
- **Trap 2 — Thinking `sizeof` actually computes `10 + 1 = 11`:** `sizeof(c + 1)` NEVER computes `11` at runtime (and `sizeof(c++)` does NOT increment `c`); it only inspects the *data type* of `c + 1` at compile time.
- **Trap 3 — Calling `sizeof` a built-in library function:** `sizeof` is a **language operator**, which is precisely why `sizeof c` works without parentheses!
