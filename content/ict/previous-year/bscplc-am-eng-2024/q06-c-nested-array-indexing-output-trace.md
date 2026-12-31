---
id: bscplc-2024-q6
title: C Program Output Trace -- Nested Array Indexing b[a[2]]
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: Programming in C
topic: C Arrays -- 0-Based Indexing & Nested Subscript Evaluation
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. C arrays always use 0-based indexing: a[] = {0, 1, 2, 3, 4} has a[0]=0, a[1]=1, a[2]=2; b[] = {10, 20, 30, 40, 50} has b[0]=10, b[1]=20, b[2]=30.\n2. Evaluate nested subscripts from the INSIDE out: first compute a[2] = 2, then substitute it into b[a[2]] -> b[2] = 30.\n3. Exact printed output: 30."
memoryHook: "Two rows of numbered lockers starting at Locker #0: open Locker #2 in Row A to find the slip saying 'Go to Locker #2 in Row B', then open Row B Locker #2 to pull out 30!"
version: 1
tags:
  - programming-c
  - arrays
  - output-tracing
  - zero-based-indexing
  - bscplc
  - buet
  - written
---

## Problem Statement

Print the **output** of the following C program:

```c
#include <stdio.h>

int main() {
    int a[] = {0, 1, 2, 3, 4};
    int b[] = {10, 20, 30, 40, 50};
    printf("%d", b[a[2]]);
    return 0;
}
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Rows of Lockers Starting at Zero.** Imagine walking into a gym with two rows of five small lockers -- **Row A** on the left and **Row B** on the right. Every row numbers its doors starting from **`0`** (`0, 1, 2, 3, 4`), NOT from `1`!
- Inside **Row A** sit plain clue slips: Locker `0` holds `0`, Locker `1` holds `1`, **Locker `2` holds `2`**, Locker `3` holds `3`, Locker `4` holds `4`.
- Inside **Row B** sit cash envelopes: Locker `0` holds `10`, Locker `1` holds `20`, **Locker `2` holds `30`**, Locker `3` holds `40`, Locker `4` holds `50`.

**Scene 2: Following the Inner Clue First.** Someone hands you a riddle: *"Open Row B at whatever number you find inside Row A, Locker #2!"*
- **Step 1 (Inside first!):** You walk to Row A, open **Locker #2** (the *third* door from the left, since counting starts at `0`), and read the slip: **`2`**.
- **Step 2 (Outside next!):** Now the riddle simplifies to *"Open Row B, Locker #2!"* You walk to Row B, open **Locker #2** (again the *third* door from the left), and pull out **`30`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact C Programming Concept |
|---|---|
| Row A and Row B of 5 lockers each | **1-D Integer Arrays** `int a[5]` and `int b[5]` (size inferred by initializer list) |
| Numbering doors `0, 1, 2, 3, 4` | **Zero-Based Indexing** (index `2` is the **3rd** element!) |
| Opening Row A Locker #2 first, then Row B | **Inside-Out Evaluation of Nested Subscripts**: `b[a[2]]` $\to$ `b[2]` |
| Pulling out `30` and announcing it | `printf("%d", 30)` printing integer `30` to standard output |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Memory Layout Table (0-Based Indices)

```text
Index:     [0]   [1]   [2]   [3]   [4]
         +-----+-----+-----+-----+-----+
Array a: |  0  |  1  | [2] |  3  |  4  |
         +-----+-----+-----+-----+-----+
                        |
                        +-------> value = 2 (used as index into b!)
                                       |
         +-----+-----+-----+-----+-----+
Array b: | 10  | 20  | [30]| 40  | 50  |
         +-----+-----+-----+-----+-----+
Index:     [0]   [1]   [2]   [3]   [4]
```

### Step-by-Step Expression Evaluation

1. **Array Initialization:**
   - `a[] = {0, 1, 2, 3, 4}` $\implies$ `a[0] = 0`, `a[1] = 1`, `a[2] = 2`, `a[3] = 3`, `a[4] = 4`.
   - `b[] = {10, 20, 30, 40, 50}` $\implies$ `b[0] = 10`, `b[1] = 20`, `b[2] = 30`, `b[3] = 40`, `b[4] = 50`.
2. **Evaluate Inner Subscript `a[2]`:**
   - Element at index `2` of `a` is `2`.
3. **Substitute Into Outer Subscript `b[a[2]]`:**
   - `b[a[2]]` becomes `b[2]`.
   - Element at index `2` of `b` is **`30`**.
4. **Execute `printf("%d", 30);`:**
   - Prints **`30`** (with no trailing newline).

**Final Output:**
```text
30
```

### Why This Works & Why Not

- **Why `int a[] = {0, 1, 2, 3, 4};` compiles cleanly without specifying `[5]`:** In C, omitting the array size inside `[]` is legal whenever an initializer list `{...}` is supplied; the compiler automatically sets the length to `5`.
- **Why `b[a[2]]` is equivalent to `*(b + *(a + 2))`:** In C pointer arithmetic, `arr[i]` is literally defined as `*(arr + i)`. Here `*(a + 2)` yields `2`, and `*(b + 2)` moves 2 `int`s past the base address of `b` and dereferences `30`.
- **What would happen if `a[2]` were `5` or `-1`?** Accessing `b[5]` or `b[-1]` goes **out of bounds** (Undefined Behavior in C -- C performs NO automatic bounds checking!). Here `2` is safely within `0..4`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Show the 2-line evaluation trace clearly:
   - `a[2] = 2` (0-based indexing: 3rd element of `a`)
   - `b[a[2]] = b[2] = 30` (3rd element of `b`)
2. Clearly box **Output: `30`**.

### High-Yield Traps to Avoid
1. **1-Based Counting Mistake (Answering `20` or `10`):** Thinking `a[2]` is the *2nd* element (`1`) gives `b[1] = 20` (WRONG!). C arrays ALWAYS start at index **`0`**, so index `2` is the **3rd** element!
2. **Adding Extra Text Not in `printf`:** The code prints ONLY `30` (`printf("%d", ...)` has no extra words). Don't write `"Output: 30"` as if the program printed the word `"Output:"` -- clearly separate your label from the exact stdout `30`.
