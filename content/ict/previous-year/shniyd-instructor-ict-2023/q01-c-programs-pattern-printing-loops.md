---
id: shniyd-2023-q1
title: C Programs for Number Triangle Pattern and Repeated Line Output
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & Programming
topic: Loops & Pattern Printing in C
itemType: written
category: previous-year
difficulty: easy
examSlug: shniyd-instructor-ict-2023
examInstitute: SHNIYD
examPost: Instructor (ICT)
examYear: 2023
examDate: "2023-05-20"
examAuthority: SHNIYD
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Part (a) prints a right-angled number triangle (1 / 1 2 / 1 2 3) using nested loops: outer loop controls row i = 1..rows, inner loop prints j = 1..i, followed by a newline after each row.\n2. Part (b) prints 'Start' on 4 consecutive lines using a single for loop running i = 1..rows (with rows = 4), printing Start followed by a newline each iteration.\n3. Always write standard ISO C (int main(void) with return 0;), avoid unused variables, and trace loop bounds carefully so row count and newline placement match the exact sample output."
memoryHook: "Outer loop = which FLOOR (row i) you are on; Inner loop = walking across rooms 1 through i on that floor, then pressing Enter for a new line to climb to the next floor!"
tags:
  - c-programming
  - nested-loops
  - pattern-printing
  - for-loop
  - shniyd
  - written
---

## Problem Statement

Write standard **C programs** to generate each of the following sample outputs:

**(a)** Sample Output (for `rows = 3`):
```text
1
1 2
1 2 3
```

**(b)** Sample Output (for `rows = 4`):
```text
Start
Start
Start
Start
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Typing Stairs on a Typewriter (Part a):** Imagine Rahim sits at a mechanical typewriter to type a growing staircase of numbers across `3` lines:
- On **Line 1**, he types counting from `1` up to `1` (`1`), then hits the carriage-return lever to jump to a fresh line.
- On **Line 2**, he types counting from `1` up to `2` (`1 2`), then hits return.
- On **Line 3**, he types counting from `1` up to `3` (`1 2 3`), then hits return.

Notice the super simple rule! **Line number `i` always counts from `1` up to `i`**!

**Scene 2 -- Stamping Four Shipping Boxes in a Row (Part b):** Now Rahim has `4` shipping boxes lined up on a desk and one rubber stamp reading `"Start"`. He doesn't need two counters—just ONE simple counter (`Box 1, Box 2, Box 3, Box 4`) stamping `"Start"` once on each box and moving down to the next line every time!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Counting lines `1, 2, 3` downward | **Outer `for` Loop** (`for (int i = 1; i <= rows; i++)`) controlling row count. |
| Counting numbers `1` through `i` across the current line | **Inner `for` Loop** (`for (int j = 1; j <= i; j++)`) controlling columns per row. |
| Hitting the carriage-return lever after finishing each line | Newline escape sequence **`"\n"`** (`printf("\n");`). |
| Stamping `"Start"` once per box from `1` to `4` | **Single `for` Loop** (`for (int i = 1; i <= rows; i++) printf("Start\n");`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Program (a): Number Triangle Pattern (`1` / `1 2` / `1 2 3`)

```c
#include <stdio.h>

int main(void) {
    int rows = 3; // Or read dynamically with: scanf("%d", &rows);

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", j);
        }
        printf("\n");
    }

    return 0;
}
```

#### Dry-Run Trace (`rows = 3`)

| Outer `i` | Inner `j` Values Executed | Printed on Current Line | After Inner Loop |
|---:|---|---|---|
| `1` | `j = 1` | `1` | `\n` (newline) |
| `2` | `j = 1, 2` | `1 2` | `\n` (newline) |
| `3` | `j = 1, 2, 3` | `1 2 3` | `\n` (newline) |

- **Time Complexity:** $1 + 2 + \dots + R = \frac{R(R + 1)}{2} = O(R^2)$; **Space Complexity:** $O(1)$.

---

### Program (b): Printing `"Start"` on Consecutive Lines

```c
#include <stdio.h>

int main(void) {
    int rows = 4; // Or read dynamically with: scanf("%d", &rows);

    for (int i = 1; i <= rows; i++) {
        printf("Start\n");
    }

    return 0;
}
```

#### Dry-Run Trace (`rows = 4`)

| Iteration `i` | Condition `i <= 4` | Output Printed |
|---:|---|---|
| `1` | True | `Start` + newline |
| `2` | True | `Start` + newline |
| `3` | True | `Start` + newline |
| `4` | True | `Start` + newline |
| `5` | False (loop ends) | — |

- **Time Complexity:** $O(R)$; **Space Complexity:** $O(1)$.

### Why This Works & Why Not

- **Why `int main(void)` returning `0` beats `void main()`:** Standard ISO C (C99/C11/C17/C23) specifies that `main` returns **`int`** (`0` signals successful exit to the OS). Writing `void main()` is non-standard legacy compiler syntax and can lose style marks in modern CSE/IT evaluations!
- **Why Part (a) needs TWO loops while Part (b) needs ONLY ONE:** In Part (a), BOTH the number of rows AND the number of items printed *within* each row vary (`1, 2, 3`), requiring nested loops. In Part (b), every line prints a fixed literal `"Start"`, so a single loop is cleaner, faster, and avoids declaring an unused variable `j`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write two separate, complete, compilable C programs labeled **(a)** and **(b)**—both with `#include <stdio.h>`, `int main(void)`, and `return 0;`.
2. In **(a)**, clearly show outer loop `i = 1..rows`, inner loop `j = 1..i` printing `j`, and `printf("\n");` **outside** the inner loop.
3. In **(b)**, use a single clean `for` loop printing `"Start\n"` `4` times (you can either hardcode `rows = 3` / `rows = 4` or read `rows` via `scanf("%d", &rows)` and state the sample input!).

### High-Yield Exam Traps
1. **Putting `printf("\n");` INSIDE the Inner Loop of Part (a):** That prints every single digit on its own separate line (`1\n1\n2\n1\n2\n3`) instead of rows (`1` / `1 2` / `1 2 3`)! Always place `printf("\n");` *after* the inner loop closes.
2. **Printing `i` Instead of `j` in Part (a):** Printing `i` outputs `1` / `2 2` / `3 3 3`! Because the numbers increase *across* each row (`1 2 3`), you MUST print the inner counter **`j`**.
3. **Forgetting `\n` in Part (b):** Writing `printf("Start");` without `\n` prints `StartStartStartStart` glued onto one single line!
