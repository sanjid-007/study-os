---
id: cb-so-it-2024-q16
title: C Program to Find Row Sums and Column Sums of an m x n Matrix in Table Format
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: 2D Arrays, Nested Loops & Formatted Tabular Output
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 16
hasErrata: false
inMistakeVault: true
quickSummary: "1. Read dimensions m (rows) and n (columns), then read all m * n integers into matrix[i][j].\n2. To print the EXACT augmented table format (each row followed by its row sum on the right, and one bottom row of column sums), zero-initialize colSum[MAX_DIM] = {0}, then sweep row-by-row: print each cell, add it to BOTH rowSum and colSum[j], and print rowSum at the right end of that row.\n3. Finally print colSum[0..n-1] along the bottom using uniform width formatting (%4d) -- Time Complexity O(m * n), Space Complexity O(m * n)."
memoryHook: "Shopkeeper reading her 3-day ledger left-to-right: add every expense sideways into today's row subtotal AND drop the same amount downward into that category's piggy-bank jar -- write the daily total on the right, then empty the jars across the bottom!"
version: 2
tags:
  - programming-c
  - 2d-array
  - matrix
  - nested-loops
  - combined-bank
  - written
---

## Problem Statement

**Write a program in any language to find the sum of rows and columns of an $m \times n$ matrix, where $m$ and $n$ are taken as input from the user. Give the output in the following format:**

**Sample Input Matrix ($m = 3, n = 4$):**

| | | | |
|---|---|---|---|
| 1 | 3 | 4 | 2 |
| 2 | 4 | 5 | 3 |
| 3 | 2 | 2 | 5 |

**Sample Output:**

| | | | | |
|---|---|---|---|---|
| 1 | 3 | 4 | 2 | **10** |
| 2 | 4 | 5 | 3 | **14** |
| 3 | 2 | 2 | 5 | **12** |
| **6** | **9** | **11** | **10** | |

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a neighborhood bakery owner named Salma keeping a neat **3-day expense sheet** covering **4 spending categories**: Flour, Sugar, Milk, and Packaging. Each horizontal line is one day (Monday, Tuesday, Wednesday), and each vertical lane is one spending category.

At the end of Wednesday, Salma wants to copy this exact grid onto a clean summary sheet -- with **each day's total written right at the far right edge of its line**, and **each category's 3-day total written neatly along the bottom row** directly beneath its own lane!

Now notice the naive, tiring way vs. Salma's super-clean single-sweep trick:
- **The Clumsy Way:** Copy every number onto the sheet, go back and add every horizontal line one by one, and then squint vertically down every column all over again from scratch. Even worse, if someone forgets to clean out old scratch totals on their notepad first, leftover numbers from yesterday will corrupt today's sums!
- **Salma's Clean Single-Sweep Method:**
  1. Before starting, Salma lines up **4 completely empty glass jars** across the bottom of her desk -- one jar for Flour, one for Sugar, one for Milk, and one for Packaging -- and checks that every single jar starts at **exact zero**!
  2. Next, she reads **Monday's line** from left to right (`1`, `3`, `4`, `2`) with a fresh daily counter starting at **0**:
     - She writes `1`, adds `1` to Monday's counter (`1`), and drops `1` coin into **Jar #1** (Flour -> `1`).
     - She writes `3`, adds `3` to Monday's counter (`4`), and drops `3` coins into **Jar #2** (Sugar -> `3`).
     - She writes `4`, adds `4` to Monday's counter (`8`), and drops `4` coins into **Jar #3** (Milk -> `4`).
     - She writes `2`, adds `2` to Monday's counter (`10`), and drops `2` coins into **Jar #4** (Packaging -> `2`).
     - Reached the end of Monday! She writes Monday's finished total **`10`** right at the end of the line and moves down to a fresh line.
  3. She repeats the exact same smooth habit for **Tuesday** (`2, 4, 5, 3` -> daily total **`14`**; jars grow to `3, 7, 9, 5`) and **Wednesday** (`3, 2, 2, 5` -> daily total **`12`**; jars grow to `6, 9, 11, 10`).
  4. Now comes the magic payoff: **all four vertical column totals are ALREADY completely finished inside the four glass jars!** Salma doesn't even have to look back up at the grid -- she simply empties Jar #1 (`6`), Jar #2 (`9`), Jar #3 (`11`), and Jar #4 (`10`) across the bottom row using neat, equal-width columns so every total sits directly beneath its own lane! And as a quick sanity check, adding the right edge (`10 + 14 + 12 = 36`) matches adding the bottom edge (`6 + 9 + 11 + 10 = 36`)!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **3-day by 4-category expense grid** | **2D Array (`int matrix[MAX_DIM][MAX_DIM]`)** -- stores $m$ rows and $n$ columns in row-major order. |
| **4 glass jars emptied to exact zero beforehand** | **Zero-initialized 1D array (`int colSum[MAX_DIM] = {0};`)** -- prevents random stack garbage from corrupting column totals. |
| **Fresh daily counter reset to 0 on every new day** | **Local `int rowSum = 0;` declared inside the outer `i` loop** -- automatically resets to `0` at the start of every row. |
| **Reading day-by-day (top to bottom) and item-by-item (left to right)** | **Nested `for` loops (`for i = 0..m-1`, `for j = 0..n-1`)** -- visits each `matrix[i][j]` once in cache-friendly row-major order. |
| **Adding each number sideways to today's total AND downward into Jar `#j`** | **Dual accumulation (`rowSum += matrix[i][j]; colSum[j] += matrix[i][j];`)** -- computes both row and column sums in a single $O(m \times n)$ pass! |
| **Writing equal-width boxes so bottom totals align under their lanes** | **Fixed-width `printf` specifier (`printf("%4d", ...)`)** -- right-aligns every number into 4 character columns so the output matches the exact table format. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Verified C Program (Exact Tabular Format)

```c
#include <stdio.h>

#define MAX_DIM 100

int main(void) {
    int m, n;
    int matrix[MAX_DIM][MAX_DIM];
    int colSum[MAX_DIM] = {0};   /* Line A: Crucial zero-initialization! */

    /* Step 1: Read and validate matrix dimensions */
    printf("Enter number of rows (m) and columns (n): ");
    if (scanf("%d %d", &m, &n) != 2 || m <= 0 || n <= 0 || m > MAX_DIM || n > MAX_DIM) {
        printf("Invalid dimensions. Please enter values between 1 and %d.\n", MAX_DIM);
        return 1;
    }

    /* Step 2: Read all m x n matrix elements row-wise */
    printf("Enter the elements of the %d x %d matrix row-wise:\n", m, n);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }

    /* Step 3: Print matrix rows, compute rowSum & colSum simultaneously, print rowSum */
    printf("\nOutput:\n");
    for (int i = 0; i < m; i++) {
        int rowSum = 0;          /* Line B: Resets to 0 for every new row */
        for (int j = 0; j < n; j++) {
            printf("%4d", matrix[i][j]);
            rowSum += matrix[i][j];
            colSum[j] += matrix[i][j];
        }
        printf("%4d\n", rowSum); /* Line C: Print row sum at the right end */
    }

    /* Step 4: Print the bottom row of accumulated column sums */
    for (int j = 0; j < n; j++) {
        printf("%4d", colSum[j]);
    }
    printf("\n");

    return 0;
}
```

### Line-by-Line Key Code Walkthrough

- **`#define MAX_DIM 100` & `int colSum[MAX_DIM] = {0};`:** Declares a fixed maximum capacity so standard C allows compile-time zero-initialization `= {0}`. Every element `colSum[0]` through `colSum[99]` is guaranteed to start at `0`.
- **`if (scanf("%d %d", &m, &n) != 2 || ...)`:** Defensive bounds check verifying two valid integers were read and stay inside `1..100` (preventing out-of-bounds buffer overflow).
- **Input nested loops (`i = 0..m-1`, `j = 0..n-1`):** Reads row `0` left-to-right, then row `1`, up to row `m - 1`.
- **Output & Accumulation outer loop (`for (int i = 0; i < m; i++)`):**
  - `int rowSum = 0;` initializes a clean row accumulator for row `i`.
  - Inner loop (`j = 0..n-1`): prints `matrix[i][j]` in a 4-character column (`%4d`), adds `matrix[i][j]` into `rowSum`, and adds `matrix[i][j]` into `colSum[j]`.
  - `printf("%4d\n", rowSum);` appends row `i`'s total as the $(n+1)$-th entry on the same line and moves to a new line.
- **Final loop (`for (int j = 0; j < n; j++)`):** Prints `colSum[0]`, `colSum[1]`, ..., `colSum[n - 1]` with the exact same `%4d` width so every column sum aligns squarely underneath its column, leaving the bottom-right corner blank just like the sample output!

### Complete Iteration-by-Iteration Dry-Run Trace (`m = 3, n = 4`)

**Initial State before Step 3:** `colSum = [0, 0, 0, 0]`

| Outer `i` | Inner `j` | `matrix[i][j]` | `rowSum` (after add) | `colSum` Array `[0, 1, 2, 3]` (after add) | Printed Output Fragment |
|---|---|---|---|---|---|
| `0` | `0` | `1` | `0 + 1 = 1` | `[1, 0, 0, 0]` | `   1` |
| `0` | `1` | `3` | `1 + 3 = 4` | `[1, 3, 0, 0]` | `   3` |
| `0` | `2` | `4` | `4 + 4 = 8` | `[1, 3, 4, 0]` | `   4` |
| `0` | `3` | `2` | `8 + 2 = 10` | `[1, 3, 4, 2]` | `   2` -> End of Row 0 prints `  10\n` |
| `1` | `0` | `2` | `0 + 2 = 2` | `[3, 3, 4, 2]` | `   2` |
| `1` | `1` | `4` | `2 + 4 = 6` | `[3, 7, 4, 2]` | `   4` |
| `1` | `2` | `5` | `6 + 5 = 11` | `[3, 7, 9, 2]` | `   5` |
| `1` | `3` | `3` | `11 + 3 = 14` | `[3, 7, 9, 5]` | `   3` -> End of Row 1 prints `  14\n` |
| `2` | `0` | `3` | `0 + 3 = 3` | `[6, 7, 9, 5]` | `   3` |
| `2` | `1` | `2` | `3 + 2 = 5` | `[6, 9, 9, 5]` | `   2` |
| `2` | `2` | `2` | `5 + 2 = 7` | `[6, 9, 11, 5]` | `   2` |
| `2` | `3` | `5` | `7 + 5 = 12` | `[6, 9, 11, 10]` | `   5` -> End of Row 2 prints `  12\n` |
| **Final** | `0..3` | -- | -- | `[6, 9, 11, 10]` | Prints `   6   9  11  10\n` |

**Exact Console Output Produced:**

```text
   1   3   4   2  10
   2   4   5   3  14
   3   2   2   5  12
   6   9  11  10
```

*(Mathematical Invariant Check: Sum of row sums $= 10 + 14 + 12 = 36$, and sum of column sums $= 6 + 9 + 11 + 10 = 36$ -- identical, confirming zero arithmetic loss!)*

### Complexity Analysis

- **Time Complexity:** $O(m \times n)$ -- reading input takes $m \cdot n$ steps, combined printing + row/col summing takes $m \cdot n$ steps, and printing `colSum` takes $n$ steps. Total $= O(m \cdot n)$.
- **Space Complexity:** $O(m \times n)$ for `matrix[m][n]` plus $O(n)$ for `colSum[n]`. *(Note: If you do not need to retain the matrix after reading, you can compute and print each row on the fly using only $O(n)$ auxiliary space!)*

### Why This Works & Why Not Other Approaches

- **Why compute `colSum[j]` inside the row loop instead of writing a separate column-major loop (`for j` outer, `for i` inner)?** C stores 2D arrays in **row-major order** (`matrix[0][0], matrix[0][1], ...` sit side-by-side in RAM). Jumping down columns (`matrix[0][j] -> matrix[1][j] -> matrix[2][j]`) strides across memory and causes CPU cache misses on large matrices, AND traverses the entire matrix an extra time unnecessarily! Accumulating `colSum[j] += matrix[i][j]` during the row pass is both cleaner and faster.
- **Why NOT write `int colSum[n] = {0};` (Variable-Length Array with `= {0}`)?** In ISO C99/C11, initializing a Variable-Length Array (VLA) with `= {0}` is a **compile-time syntax error!** Either use a compile-time constant (`#define MAX_DIM 100`) with `= {0}`, OR manually zero a VLA using a `for (int j = 0; j < n; j++) colSum[j] = 0;` loop.
- **Why NOT print `"Row 1 sum = 10"` text lines?** The problem explicitly specifies **"Give the output in the following format"** showing an augmented grid. Ignoring the requested output layout costs heavy formatting marks!

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Clean, compilable C program** with `#include <stdio.h>`, explicit `colSum` zero-initialization, input loops, single-pass print+sum loops, and matching fixed-width `printf("%4d", ...)` formatting.
2. **Trace the exact `3 x 4` sample input** to show the exact grid output (`10, 14, 12` on the right; `6, 9, 11, 10` on the bottom; blank bottom-right cell).
3. **Add 2 lines of Complexity Analysis** (`Time: O(m * n)`, `Space: O(m * n)`).

### High-Yield Exam Traps
- **Uninitialized Stack Garbage Trap:** Writing `int colSum[100];` without `= {0}` leaves random garbage integers in memory, producing nonsense column totals!
- **Forgetting to Reset `rowSum = 0` Inside the Outer Loop:** Declaring `int rowSum = 0;` *outside* `for (int i = 0; ...)` causes Row 2 to include Row 1's sum (`24` instead of `14`)!
- **VLA Initializer Syntax Error in C:** Never write `int colSum[n] = {0};` in C -- use `#define MAX_DIM 100` or an explicit zeroing `for` loop.
- **Format Alignment Trap:** Using plain `"%d "` breaks vertical column alignment as soon as 2-digit numbers (`10`, `14`, `11`) appear beneath 1-digit numbers (`1`, `3`, `4`); always use fixed width (`"%4d"` or `"\t"`).
