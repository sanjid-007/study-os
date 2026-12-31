---
id: mra-sco-2023-q3
title: Call by Value in C — Previous Value vs. Function Return Output
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Call by Value & Parameter Passing
category: previous-year
itemType: written
difficulty: easy
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  In C Call by Value, passing x = 5 into square(int num) copies the value 5 into a separate local parameter num — modifying num inside the function NEVER changes the caller's original variable x.
  Therefore, printing x and square(x) outputs: Previous value of x: 5, Result of square function: 25.
memoryHook: "Call by Value hands the helper a PHOTOCOPY of your number — squaring the photocopy gives 25 while your original sheet still says 5!"
tags:
  - c-programming
  - call-by-value
  - functions
---

## Problem Statement

Write a simple C program demonstrating **Call by Value** where a function computes the square of a number, and display both the **unchanged original value** of the variable and the **returned result** of the function. Explain the output.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim writes the number **`5`** on his original notebook page. He takes a **photocopy** of that page and hands the photocopy to Karim, asking: *"Please square this number and tell me the answer."*

Karim scribbles all over the photocopy, multiplies `5 × 5 = 25`, and shouts back **`25`**. Now Rahim looks down at his own original notebook — what number is still written there? **`5`**! Because Karim only worked on a separate photocopy, Rahim's original variable was never touched!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Rahim's original notebook (`x = 5`) | **Actual Argument (`x`)** in `main()` |
| Photocopy handed to Karim (`num = 5`) | **Formal Parameter (`int num`)** in `square()` |
| Modifying photocopy without affecting original | **Call by Value** (C's default parameter passing) |
| Shouting back `25` | **`return num * num;`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```c
#include <stdio.h>

int square(int num) {
    num = num * num; // Modifies ONLY the local copy 'num'
    return num;
}

int main(void) {
    int x = 5;
    int result = square(x);

    printf("Previous (original) value of x: %d\n", x);
    printf("Result of square function: %d\n", result);
    return 0;
}
```

### Exact Verified Output
```text
Previous (original) value of x: 5
Result of square function: 25
```

### Why This Works & Why Not
- **Why `x` stays `5` even though `square()` did `num = num * num`:** `x` (in `main`'s stack frame) and `num` (in `square`'s stack frame) live at **two completely different memory addresses**.
- **When you actually WANT the function to modify `x`:** Pass its memory address (`&x`) using **Call by Reference (Pointers)**: `void squareInPlace(int *p) { *p = (*p) * (*p); }`.

## 4. Written Exam Blueprint & Common Traps

1. **Write clean ISO C** (`int square(int num)` + `int main(void)`), explicitly showing `x` remains `5` while `square(x)` returns `25`.
2. **Classic Trap:** Calling `printf("%d %d", x, modify(&x))` if a function mutates `x` — in C, function argument evaluation order inside `printf` is **unspecified**, so always compute `int result = square(x);` on its own line first for clean, safe code!
