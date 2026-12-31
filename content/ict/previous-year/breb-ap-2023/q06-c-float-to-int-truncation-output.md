---
id: breb-2023-q6
title: C Output Problem — Floating-Point Arithmetic and Integer Truncation (57)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Type Promotion & Integer Truncation
itemType: written
category: previous-year
examSlug: breb-ap-2023
examInstitute: BREB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-18"
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. First evaluate the right-hand side in floating-point arithmetic: 5 * 10.5 = 52.5, then 52.5 + 5.0 = 57.5.\n2. Assigning 57.5 into 'int a' performs implicit float-to-int conversion, which TRUNCATES toward zero (chops off .5—it does NOT round up to 58!).\n3. Therefore a stores 57, and printf(\"%d\", a) outputs: 57."
memoryHook: "C's int container is a ruthless knife, not a polite math teacher—when 57.5 walks into an int box, C slices off the .5 cleanly and keeps 57, never rounding up to 58!"
version: 1
tags:
  - c-programming
  - type-conversion
  - truncation
  - float-to-int
  - output-tracing
  - breb
  - written
---

## Problem Statement

Find the exact output of the following C program:

```c
#include <stdio.h>

int main() {
    float p = 10.5;
    int a = 5 * p + 5.0;
    printf("%d", a);
    return 0;
}
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Measuring Ribbon vs. Counting Whole Shirts:** Imagine a tailor calculating fabric cost on a calculator: `5` meters at `10.5` Taka per meter equals **`52.5` Taka**, plus a `5.0` Taka stitching fee equals **`57.5` Taka**.

**Scene 2 -- Pouring `57.5` Into a Whole-Number Coin Box:** Now suppose the cashier's register can ONLY store **whole Taka notes** (zero paisa coins allowed!). When `57.5` Taka arrives at that strict whole-number box, does the box kindly round up to `58`? **NO!** It simply throws away every fractional paisa after the decimal point—whether it is `.1`, `.5`, or even `.99`—and keeps strictly **`57`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Calculating `5 * 10.5 + 5.0` with decimals kept intact | **Usual Arithmetic Conversions (Type Promotion)** — `5` promotes to `float`, then `52.5f` promotes to `double` for `+ 5.0`, yielding `57.5`. |
| Throwing away everything after the decimal point | **Implicit Floating-to-Integer Truncation** — assigning `double` `57.5` to `int a` truncates toward zero (`57`). |
| Printing the stored whole number | **`printf("%d", a)`** — formats signed `int` value `57`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Evaluation Trace

1. `float p = 10.5;`
   - `10.5` is exact in binary floating-point ($10.5 = 8 + 2 + \frac{1}{2} = 1010.1_2$), so `p` stores **`10.5f`** with zero precision error!
2. `5 * p` (multiplication has higher precedence than addition):
   - `5` (`int`) is promoted to `float` (`5.0f`).
   - `5.0f * 10.5f = 52.5f` (exact in binary!).
3. `52.5f + 5.0`:
   - `5.0` is a `double` literal, so `52.5f` is promoted to `double` (`52.5`).
   - `52.5 + 5.0 = 57.5` (`double`, also exact in binary!).
4. `int a = 57.5;`:
   - By the C standard, converting a floating-point value to an integer **truncates** (discards) the fractional part toward zero: `57.5` $\rightarrow$ **`57`**.
5. `printf("%d", a);`:
   - Outputs **`57`**.

### Final Output

```text
57
```

### Why This Works & Why Not

- **Why the answer is `57` and NOT `58`:** In C, implicit float-to-int conversion **NEVER rounds**—it always **truncates toward zero** (`57.99` becomes `57`, and `-57.99` becomes `-57`). To actually round to the nearest integer in C, you would need `round()` from `<math.h>` (or `int a = (int)(val + 0.5);` for positive numbers).
- **Why the answer is NOT `55`:** Multiplication (`*`) happens *before* truncation—`p` is NOT truncated to `10` before computing `5 * p`! The entire right-hand expression `5 * p + 5.0` finishes in floating-point (`57.5`) FIRST, and truncation happens ONLY at the final assignment to `int a`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Show the arithmetic step clearly: `5 * 10.5 + 5.0 = 52.5 + 5.0 = 57.5`.
2. Explicitly state **truncation toward zero** during `double` $\rightarrow$ `int` assignment (`57.5 -> 57`).
3. Box the exact output: **`57`**.

### High-Yield Exam Traps
1. **Rounding `57.5` Up to `58` (Most Common Trap!):** Everyday school math rounds `.5` up to `58`, so students reflexively write `58`. In C/C++/Java, integer assignment ALWAYS chops off `.5`, yielding **`57`**!
2. **Truncating `p = 10.5` Early to `10`:** Computing `5 * 10 + 5 = 55` is wrong—`p` is a `float`, so `5 * p` stays `52.5` until the final `int a = ...` assignment!
3. **Writing `57.0` or `57.5` as Output:** The format specifier is `"%d"` printing `int a`, so no decimal point is printed—strictly **`57`**.
