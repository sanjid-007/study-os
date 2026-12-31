---
id: bpsc-ap-ict-2023-q1a
title: Call by Value vs. Call by Reference and C Swap Program Using Call by Value
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Parameter Passing Mechanisms in C
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. In Call by Value, a copy of each argument's value is passed to separate local parameters, so changes inside the function do NOT affect the caller's original variables.\n2. In Call by Reference (implemented in C using pointers), the memory address of each variable is passed, so modifying *a and *b inside the function directly changes the caller's originals.\n3. Therefore, calling swap(a, b) by value swaps the local copies inside swap() (20, 10) while main()'s original a = 10 and b = 20 remain unchanged!"
memoryHook: "Call by Value hands your friend a photocopy of your notes (if they scribble on it, your original stays untouched), whereas Call by Reference hands them the actual locker key to your original notebook!"
version: 1
tags:
  - call-by-value
  - call-by-reference
  - pointers
  - swap
  - c-programming
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Mention **two basic differences** between **'Call by Value'** and **'Call by Reference'**. Write a **simple program in C** to swap two integer values using **'Call by value'**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Handing Over a Photocopy:** Imagine you have two prized handwritten pages sitting on your desk: Page A says `10`, and Page B says `20`. You ask your friend to swap them — **but** instead of letting your friend touch your desk, you hand them two **photocopies** (`Copy A = 10` and `Copy B = 20`). Your friend walks into the next room, happily swaps their two photocopies (`Copy A = 20`, `Copy B = 10`), and throws their scratch papers away when finished. When you look back down at your own desk, your original pages still say **`A = 10` and `B = 20`**!

**Scene 2 — Handing Over the Actual Desk Keys:** Now imagine instead that you hand your friend the **exact room keys** to your own desk drawers. When your friend unlocks your drawers and swaps the original pages inside, your original pages really DO become `A = 20` and `B = 10`!

The first method protects your original work from accidental edits, while the second method lets a helper directly update your originals when you truly want permanent changes.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Original pages sitting on your desk | **Actual Arguments** in `main()` (`int a = 10, b = 20;`). |
| Photocopies handed to your friend in another room | **Formal Parameters** in **Call by Value** (`void swap(int x, int y)` — separate stack memory slots). |
| Swapping photocopies leaves originals untouched | Modifications inside a Call-by-Value function **do not affect** the caller's variables. |
| Handing over exact keys to your desk drawers | **Call by Reference** (passing memory addresses `&a, &b` to pointer parameters `int *x, int *y` in C). |
| Friend swapping originals inside your desk | Dereferencing `*x, *y` directly mutates `main()`'s original memory addresses. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Differences Between Call by Value and Call by Reference

| Feature | Call by Value | Call by Reference *(via Pointers in C)* |
|---|---|---|
| **1. What Is Passed** | A **copy of the actual value** is passed to the formal parameters. | The **memory address (reference)** of the actual variable is passed (`&a, &b`). |
| **2. Effect on Caller's Variables** | Changes made inside the called function **do NOT modify** the original variables in the caller. | Changes made via dereferencing (`*x, *y`) **directly modify** the original variables in the caller. |
| **3. Memory Allocation** | Separate memory locations are allocated for actual and formal parameters. | Both actual and formal parameters access the **same memory location**. |
| **4. Safety & Performance** | Safer (protects caller data from accidental mutation), but copying large structs costs extra memory/time. | Faster for large structures (no copying), but must be used carefully to avoid unintended side effects. |

### Complete C Program: Swapping Two Integers Using Call by Value

```c
#include <stdio.h>

void swap(int x, int y);  // Function prototype (Call by Value)

int main(void) {
    int a = 10;
    int b = 20;

    printf("Before swapping in main: a = %d, b = %d\n", a, b);
    swap(a, b);  // Copies of 10 and 20 are passed
    printf("After swapping in main:  a = %d, b = %d\n", a, b);

    return 0;
}

void swap(int x, int y) {
    int temp;
    temp = x;
    x = y;
    y = temp;
    printf("Inside swap function:    x = %d, y = %d\n", x, y);
}
```

### Exact Program Output

```text
Before swapping in main: a = 10, b = 20
Inside swap function:    x = 20, y = 10
After swapping in main:  a = 10, b = 20
```

### Step-by-Step Memory Walkthrough

1. In `main()`, `a` (`10`) lives at stack address `0x1000` and `b` (`20`) lives at `0x1004`.
2. Calling `swap(a, b)` pushes a new stack frame with **brand-new local variables** `x = 10` (at `0x2000`) and `y = 20` (at `0x2004`).
3. Inside `swap()`, `temp = x (10)`, `x = y (20)`, `y = temp (10)`. Printing inside `swap()` shows `x = 20, y = 10`.
4. When `swap()` returns, its stack frame (`0x2000`, `0x2004`) is popped and destroyed. Back in `main()`, `0x1000` (`a`) and `0x1004` (`b`) were never touched — so `main()` still prints **`a = 10, b = 20`**!

### Why This Works & Why Not

- **Why Call by Value fails to permanently swap `main()`'s variables:** Because C passes arguments strictly **by value** by default, `swap(a, b)` only ever sees independent copies in its own stack frame.
- **How to actually swap `main()`'s variables permanently (for contrast):** Pass addresses `swap(&a, &b)` into `void swap(int *x, int *y)` and swap `*x` and `*y` — that simulates Call by Reference in C so `main()` prints `a = 20, b = 10`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present **at least 2–3 crisp differences** in a neat 2-column table (**what is passed**, **whether caller's original variable changes**, **memory locations**).
2. Write the complete, compilable C program (`#include <stdio.h>`, prototype, `int main(void)` returning `0`, and `void swap(int a, int b)`).
3. Explicitly write the **exact 3-line Output** showing that values swapped *inside* `swap()` (`20, 10`) yet remained **unchanged** in `main()` (`10, 20`) — examiners specifically check whether you understood that!

### High-Yield Exam Traps
- **Trap 1 — Writing `After swapping in main: a = 20, b = 10` for Call by Value!** That's the #1 fatal error on this question. Under **Call by Value**, `main()`'s `a` and `b` MUST stay `10` and `20`!
- **Trap 2 — Accidentally writing pointer swap (`*a, *b`) when asked for Call by Value:** Read the prompt carefully — it explicitly asks for a C swap program using **'Call by value'**, precisely to test whether you know how Call by Value behaves!
