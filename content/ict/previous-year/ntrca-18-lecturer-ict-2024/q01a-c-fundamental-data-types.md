---
id: ntrca18-lec-2024-q1a
title: Fundamental Data Types in C (int, char, float, double, void) -- Sizes, Ranges & Modifiers
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: C Fundamental Data Types
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. C has 5 primary (fundamental) data types: char (single characters, 1 byte), int (whole integers, 2 bytes on 16-bit / 4 bytes on modern 32 & 64-bit), float (single-precision decimals, 4 bytes), double (double-precision decimals, 8 bytes), and void (no value / generic pointer).\n2. Type modifiers (signed, unsigned, short, long) customize size and range -- e.g., unsigned doubles the positive upper range by giving up negative numbers (unsigned char: 0 to 255 vs. signed char: -128 to +127).\n3. Always verify exact platform sizes with sizeof(type) and match printf/scanf format specifiers (%c, %d, %u, %ld, %f, %lf)."
memoryHook: "Packing items in a warehouse: 1 tiny matchbox for a single letter (char), medium/large crates for whole counts (short/int/long), precision measuring flasks for decimals (float/double), and an 'Empty/No Box' label for void!"
version: 1
tags:
  - c-programming
  - data-types
  - sizeof
  - modifiers
  - ntrca
  - written
---

## Problem Statement

Describe the **fundamental (primary) data types** used in the **C programming language**, including their sizes, value ranges, modifiers (`signed`, `unsigned`, `short`, `long`), and format specifiers.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Packing Different Goods at a Moving Company.**
Imagine you are packing up a house to move cities. You wouldn't shove a single tiny diamond ring inside a giant refrigerator crate — that wastes huge truck space! Nor would you try cramming a king-sized mattress into a shoebox — it would burst open and spill everywhere!

**Scene 2: Five Standard Box Styles in the Moving Truck.**
A smart moving company keeps five standard container types ready so every item fits safely with zero wasted space:
1. **Tiny Jewelry Box (`1 unit`):** Holds a single small symbol like one letter (`'A'`) or a tiny number (`-128` to `127`).
2. **Sturdy Counting Crate (`2` or `4 units`):** Holds exact whole numbers like student roll numbers, ages, or exam scores — never fractions! You can pick a **Short** crate, **Standard** crate, or **Long** crate, and choose whether to allow negative numbers (**Signed**) or use the entire crate strictly for positive counts (**Unsigned**).
3. **Standard Measuring Pitcher (`4 units`):** Holds decimal amounts like `98.6` degrees or `3.14` — accurate to about 6–7 decimal digits.
4. **High-Precision Lab Beaker (`8 units`):** Holds ultra-precise scientific decimals accurate to 15–16 digits!
5. **The "No Box Needed" Tag (`Empty`):** Used when a worker performs an action (like ringing a bell) and hands *nothing* back!

**Scene 3: C Uses Those Exact Five Containers in RAM.**
When you declare a variable in C (`int age;`, `float gpa;`, `char grade;`), you tell the compiler **exactly how many bytes of RAM to reserve** and **how to interpret the `0`s and `1`s stored inside**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact C Programming Term & What It Does |
|---|---|
| Five standard container styles | **5 Fundamental (Primary) Data Types in C:** `char`, `int`, `float`, `double`, `void` |
| Tiny 1-unit jewelry box for one symbol | **`char` (1 byte / 8 bits):** Stores a single ASCII character or small integer (`%c`) |
| Counting crate for whole numbers (Short / Standard / Long) | **`int` (`short int`, `int`, `long int`, `long long int`):** Stores whole integers with no decimal point (`%d`, `%u`, `%ld`) |
| Standard pitcher vs. high-precision lab beaker | **`float` (4 bytes, ~6–7 digits)** vs. **`double` (8 bytes, ~15–16 digits):** IEEE 754 floating-point real numbers (`%f`, `%lf`) |
| *"No box needed"* tag when nothing is returned | **`void`:** Represents absence of value (functions returning nothing, empty parameter lists, or generic `void*` pointers) |
| Picking whether negative numbers are allowed | **`signed` vs. `unsigned` Modifiers:** `signed` reserves 1 sign bit (`-2^(n-1)` to `2^(n-1)-1`); `unsigned` uses all $n$ bits for non-negative values (`0` to `2^n - 1`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Overview of C Data Types

C organizes data types into four families:
1. **Primary / Fundamental Types:** `char`, `int`, `float`, `double`, `void`
2. **Derived Types:** Arrays, Pointers, Functions
3. **User-Defined Types:** `struct`, `union`, `enum`, `typedef`

### Complete Reference Table of C Fundamental Data Types & Modifiers

*(Note: Under the ISO C standard, exact byte sizes for integer types depend on CPU/compiler architecture — 16-bit legacy vs. modern 32/64-bit GCC/Clang. Notice `short int` is **always at least 2 bytes** by ISO C standard, NEVER 1 byte!)*

| Data Type | Typical Size (Modern 32/64-bit) | Legacy 16-bit Size | Exact Value Range (Modern 32/64-bit) | Format Specifier |
|---|---|---|---|---|
| **`char` / `signed char`** | `1 byte` (8 bits) | `1 byte` | $-128$ to $+127$ | `%c` (char), `%hhd` |
| **`unsigned char`** | `1 byte` (8 bits) | `1 byte` | $0$ to $255$ | `%c`, `%hhu` |
| **`short int` (`signed`)** | `2 bytes` (16 bits) | `2 bytes` | $-32,768$ to $+32,767$ | `%hd` |
| **`unsigned short int`** | `2 bytes` (16 bits) | `2 bytes` | $0$ to $65,535$ | `%hu` |
| **`int` (`signed int`)** | **`4 bytes`** (32 bits) | `2 bytes` | $-2,147,483,648$ to $+2,147,483,647$ | `%d` / `%i` |
| **`unsigned int`** | **`4 bytes`** (32 bits) | `2 bytes` | $0$ to $4,294,967,295$ | `%u` |
| **`long int`** | `4` (Win) or `8` (Linux 64) bytes | `4 bytes` | At least $-2^{31}$ to $2^{31}-1$ | `%ld` |
| **`long long int`** | `8 bytes` (64 bits) | N/A (C99+) | $-9.22 \times 10^{18}$ to $+9.22 \times 10^{18}$ | `%lld` |
| **`float`** | `4 bytes` (32 bits) | `4 bytes` | $\pm 3.4 \times 10^{-38}$ to $\pm 3.4 \times 10^{38}$ (~6–7 sig. digits) | `%f` |
| **`double`** | `8 bytes` (64 bits) | `8 bytes` | $\pm 1.7 \times 10^{-308}$ to $\pm 1.7 \times 10^{308}$ (~15–16 sig. digits) | `%lf` |
| **`long double`** | `10` / `12` / `16 bytes` | `10 bytes` | Up to $\pm 1.1 \times 10^{4932}$ (~18–19 sig. digits) | `%Lf` |
| **`void`** | No value (`0` data) | No value | Used for no-return functions (`void greet(void)`) & generic pointers (`void *p`) | N/A |

### Concrete C Example Demonstrating All 5 Fundamental Types

```c
#include <stdio.h>

void showBanner(void) {  // void: returns nothing & takes no parameters
    printf("=== Student Record ===\n");
}

int main(void) {
    char grade = 'A';           // 1 byte (ASCII 65)
    int roll = 1042;            // 4 bytes (modern 32/64-bit)
    float gpa = 3.85f;          // 4 bytes (single precision)
    double pi = 3.141592653589; // 8 bytes (double precision)

    showBanner();
    printf("Roll: %d | Grade: %c | GPA: %.2f | Pi: %.12lf\n",
           roll, grade, gpa, pi);
    printf("Sizes (bytes): char=%zu, int=%zu, float=%zu, double=%zu\n",
           sizeof(char), sizeof(int), sizeof(float), sizeof(double));
    return 0;
}
```

**Dry-Run Output (on modern 64-bit GCC/Clang):**
```text
=== Student Record ===
Roll: 1042 | Grade: A | GPA: 3.85 | Pi: 3.141592653589
Sizes (bytes): char=1, int=4, float=4, double=8
```

### Why This Works & Why Not

- **Why C has both `float` and `double` instead of just one decimal type:** `float` (4 bytes) saves half the RAM and runs faster on GPUs/graphics arrays where 6–7 digits suffice, whereas `double` (8 bytes, ~15–16 digits) prevents cumulative rounding errors in scientific and engineering calculations.
- **Why the exact range formula works:** For any $n$-bit integer:
  - **Unsigned range:** $0$ to $2^n - 1$ (e.g., 16-bit: $0$ to $65,535$).
  - **Signed (2's complement) range:** $-2^{n-1}$ to $+2^{n-1} - 1$ (e.g., 16-bit: $-32,768$ to $+32,767$).
- **Why you can NEVER declare a plain variable `void x;`:** Because `void` represents *no value / incomplete type*, the compiler wouldn't know how many bytes of RAM to allocate! You CAN, however, declare a generic pointer `void *ptr;` (which always takes the machine's pointer size, e.g., 8 bytes on 64-bit) or a function returning `void`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (6 Marks)
1. **List all 5 fundamental data types clearly:** `int`, `char`, `float`, `double`, and `void`.
2. **Present a clean table** showing **Type, Size (bytes), Value Range, and Format Specifier** (mentioning BOTH 16-bit and modern 32/64-bit sizes for `int` shows sharp accuracy!).
3. **Explain the 4 type modifiers** (`signed`, `unsigned`, `short`, `long`) and the three exact uses of **`void`** (no return value, no parameters, generic `void*` pointer).
4. **Include a 6-line C code snippet** showing declarations and `printf` specifiers.

### High-Yield Exam Traps
1. **Writing `short int` as `1 byte` (`-128` to `127`):** **Incorrect by ISO C standard!** In C, `sizeof(char) == 1`, while `short int` is **always at least 2 bytes (16 bits: `-32,768` to `+32,767`)** on every compliant C compiler!
2. **Using `%f` Instead of `%lf` in `scanf` for `double`:** In `printf`, `%f` works for both `float` and `double` (due to default argument promotion), **but in `scanf`**, reading into a `double` MUST use **`%lf`**, otherwise you corrupt memory!
3. **Forgetting `void` Among the 5 Primary Types:** C has **5** fundamental types (`int`, `char`, `float`, `double`, `void`) — don't stop at four!
