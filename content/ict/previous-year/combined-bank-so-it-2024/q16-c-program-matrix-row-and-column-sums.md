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
quickSummary: "1. Read matrix dimensions m (rows) and n (columns), then read all m * n integers into matrix[i][j].\n2. To print the EXACT required grid format (each row followed by its row sum, and a final bottom row of column sums), maintain a zero-initialized colSum[n] array while looping row-by-row: print each element, add it to BOTH rowSum and colSum[j], then print rowSum at the end of the row!\n3. Finally, print colSum[0..n-1] on the bottom line using matching fixed column widths (e.g., %4d) -- Time Complexity O(m * n), Space Complexity O(m * n)."
memoryHook: "One smart pass over the spreadsheet: as you print each cell matrix[i][j], add it sideways into rowSum AND downward into colSum[j] -- then print rowSum at the right margin and colSum[] along the bottom!"
version: 1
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

## Story Analogy: A Shopkeeper's Daily Expense Ledger

Picture a shopkeeper tallying a 3-day, 4-category expense table (Tea, Rent, Supplies, Delivery):
- As she reads across **Monday's row** (`1, 3, 4, 2`), she keeps a running tally in her head (`rowSum = 10`) and writes **`10`** right at the end of Monday's line.
- At the exact same moment, she drops each number into four small piggy-banks underneath each column (`colSum[0..3]`).
- By the time she finishes writing Wednesday's row (`3, 2, 2, 5 -> 12`), all four column piggy-banks are already completely totaled (`6, 9, 11, 10`) -- she just empties them onto the bottom line!

## Complete Verified C Program (Exact Tabular Output)

```c
#include <stdio.h>

#define MAX_DIM 100

int main(void) {
    int m, n;
    int matrix[MAX_DIM][MAX_DIM];
    int colSum[MAX_DIM] = {0};

    printf("Enter number of rows (m) and columns (n): ");
    if (scanf("%d %d", &m, &n) != 2 || m <= 0 || n <= 0 || m > MAX_DIM || n > MAX_DIM) {
        printf("Invalid dimensions. Please enter values between 1 and %d.\n", MAX_DIM);
        return 1;
    }

    printf("Enter the elements of the %d x %d matrix row-wise:\n", m, n);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &matrix[i][j]);
        }
    }

    printf("\nMatrix with Row Sums (right) and Column Sums (bottom):\n");
    for (int i = 0; i < m; i++) {
        int rowSum = 0;
        for (int j = 0; j < n; j++) {
            printf("%4d", matrix[i][j]);
            rowSum += matrix[i][j];
            colSum[j] += matrix[i][j];
        }
        printf("%4d\n", rowSum);
    }

    /* Print the bottom row containing each column's sum */
    for (int j = 0; j < n; j++) {
        printf("%4d", colSum[j]);
    }
    printf("\n");

    return 0;
}
```

## Step-by-Step Dry-Run Verification

Given $m = 3$, $n = 4$, and input matrix:
- Row `i = 0`: elements `1, 3, 4, 2`
  - `rowSum = 1 + 3 + 4 + 2 = 10`
  - `colSum` updates to `[1, 3, 4, 2]`
  - Prints: `   1   3   4   2  10`
- Row `i = 1`: elements `2, 4, 5, 3`
  - `rowSum = 2 + 4 + 5 + 3 = 14`
  - `colSum` updates to `[1+2, 3+4, 4+5, 2+3] = [3, 7, 9, 5]`
  - Prints: `   2   4   5   3  14`
- Row `i = 2`: elements `3, 2, 2, 5`
  - `rowSum = 3 + 2 + 2 + 5 = 12`
  - `colSum` updates to `[3+3, 7+2, 9+2, 5+5] = [6, 9, 11, 10]`
  - Prints: `   3   2   2   5  12`
- Final loop (`j = 0..3`):
  - Prints: `   6   9  11  10`

Exact console output produced:

```text
   1   3   4   2  10
   2   4   5   3  14
   3   2   2   5  12
   6   9  11  10
```

*(Sanity check: sum of row sums $= 10 + 14 + 12 = 36$, and sum of column sums $= 6 + 9 + 11 + 10 = 36$ -- matches identically!)*

## Complexity Analysis

- **Time Complexity:** $O(m \times n)$ -- each element is read once and visited once during the combined sum-and-print loop, plus $O(n)$ to print `colSum[]`.
- **Space Complexity:** $O(m \times n)$ to store the matrix (plus $O(n)$ for `colSum[]`).
  *(Fun optimization note: you do not even need to store the 2D `matrix` array if you compute and print sums immediately as rows are read -- reducing auxiliary space to just $O(n)$ for `colSum[]`! However, storing `matrix[i][j]` keeps input and formatted output cleanly separated for exams.)*

## Written Exam Angle (Full-Marks Structure)

1. **Pay strict attention to the output format!** Many candidates lose marks by printing separate text lines (`"Sum of row 1: 10"`) instead of printing the **exact augmented grid** shown in the prompt.
2. Initialize **`colSum[MAX_DIM] = {0};`** explicitly (uninitialized local arrays in C contain garbage values!).
3. Use fixed-width specifiers (`%4d` or `\t`) so every column sum aligns directly beneath its matching column.
4. Show a **3-line complexity note** ($O(m \cdot n)$ time) and trace the sample output to prove correctness.

## Exam Tips & Common MCQ Traps

- **Garbage Value Trap in C:** Writing `int colSum[100];` without `= {0}` leaves random stack garbage in every element, ruining all column sums! Note also that VLAs (`int colSum[n] = {0};`) are **illegal** in standard C99/C11 (`= {0}` initializer is forbidden on Variable-Length Arrays) -- either use a fixed constant (`#define MAX_DIM 100`) or initialize a VLA with a `for` loop (`colSum[j] = 0;`).
- **Row-Major Memory Order in C:** C stores 2D arrays **row by row** in contiguous memory (`matrix[0][0], matrix[0][1], ...`). Looping with `i` outer and `j` inner gives superior CPU cache locality!
