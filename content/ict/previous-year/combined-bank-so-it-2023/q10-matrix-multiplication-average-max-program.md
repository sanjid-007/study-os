---
id: cb-so-it-2023-q10
title: Program for Two Matrices of Different Dimensions -- Multiplication, Average & Maximum
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: 2D Arrays, Matrix Operations & Dimension Validation
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 10
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Two matrices A (m x n) and B (p x q) can be multiplied into C (m x q) ONLY IF columns of A equal rows of B (n == p); each cell is C[i][j] = sum over k of A[i][k] * B[k][j].\n2. Always read A and B and compute their averages FIRST (average works for ANY dimensions!), then guard multiplication and max(C) with if (n == p).\n3. Initialize maxC = C[0][0] (NEVER 0, which fails for all-negative matrices!) and initialize C[i][j] = 0 before accumulating the inner k-loop."
memoryHook: "Inner dimensions must shake hands (m x [n] and [p] x q -> n == p), outer dimensions set C's size (m x q), and always start max at C[0][0], never 0!"
tags:
  - matrix-multiplication
  - 2d-arrays
  - c-programming
  - average
  - maximum
  - combined-bank
  - written
---

## Problem Statement

Write a program in any language that takes two matrices **A** and **B** as inputs, ensures your code handles matrices of **different dimensions**, and:
- **A)** Finds matrix **C**, which is the multiplication of **A** and **B**.
- **B)** Finds the **average** of elements in **A** and in **B**.
- **C)** Finds the **maximum** value from matrix **C**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Nadia runs a small bakery supply shop and tracks her numbers on two printed grids:
- **Grid A** lists **2 cake recipes** across **3 ingredients** (flour, sugar, butter) — a **2 rows by 3 columns** grid.
- **Grid B** lists those **3 ingredients** across **2 suppliers** (Supplier 1's price and Supplier 2's price) — a **3 rows by 2 columns** grid.

Notice that Grid A and Grid B have **different shapes** ($2 \times 3$ vs. $3 \times 2$)! Now Nadia needs three quick answers:

1. **Finding the Average of Each Grid (Part B):**
   To find the average number inside Grid A, Nadia simply adds up all $2 \times 3 = 6$ numbers in Grid A and divides by $6$. She does the exact same thing for Grid B (adds all $3 \times 2 = 6$ numbers and divides by $6$). Notice an awesome fact: **finding averages NEVER cares whether the two grids match shapes!** Even if Grid A had 2 ingredients and Grid B had 5, averages still work perfectly!

2. **Multiplying Grid A by Grid B to Build the Cost Table Grid C (Part A):**
   To find how much **Recipe 1** costs at **Supplier 1**, Nadia walks across **Row 1 of Grid A** (flour, sugar, butter needed) while walking down **Column 1 of Grid B** (flour, sugar, butter prices), multiplying each matching pair and adding them up!
   Wait — what if Grid A listed **3 ingredients**, but Grid B only listed prices for **4 ingredients**? The pairing would NOT line up! So before multiplying, Nadia **must check one golden rule**:
   > **Number of columns in Grid A MUST equal number of rows in Grid B!**
   When they match ($3 = 3$), the new Cost Table **Grid C** naturally has **2 rows** (the recipes from A) and **2 columns** (the suppliers from B).

3. **Finding the Highest Cost in Grid C (Part C):**
   Finally, Nadia wants the single biggest cost in Grid C. She writes down the **very first number in the top-left corner of Grid C** as her current champion, then scans every other cell in Grid C. Whenever she spots a bigger number, she updates her champion! (Why start with the top-left cell instead of starting at `0`? Because if all numbers in a grid were negative — like profit losses `-50, -20, -10` — starting at `0` would falsely report `0` as the maximum even though `0` isn't even in the grid!)

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Grid A ($m \times n$) and Grid B ($p \times q$)** | **2D Arrays (`A[m][n]`, `B[p][q]`)** -- Rectangular matrices with independent row/column dimensions. |
| **"Columns of A must equal Rows of B"** | **Matrix Multiplication Compatibility Check (`n == p`)** -- Necessary and sufficient condition for $C = A \times B$ to exist. |
| **Walking across row $i$ of A & down col $j$ of B** | **Triple Nested Loop (`i`, `j`, `k`)** -- Computes $C[i][j] = \sum_{k=0}^{n-1} A[i][k] \cdot B[k][j]$. |
| **Sum of all cells divided by cell count** | **Arithmetic Mean (`(double)sum / (rows * cols)`)** -- Uses floating-point casting to avoid integer truncation. |
| **Starting champion at top-left cell** | **`maxC = C[0][0]` Initialization** -- Handles positive, zero, and all-negative matrices safely. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete, Verified C Program

This program cleanly handles **any valid dimensions** (including when $n \neq p$: it still computes Part B averages gracefully and explains why Parts A and C cannot be computed!).

```c
#include <stdio.h>

#define MAX 100

void input_matrix(int mat[][MAX], int rows, int cols, char name) {
    printf("Enter elements of Matrix %c (%d x %d):\n", name, rows, cols);
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            scanf("%d", &mat[i][j]);
        }
    }
}

double calculate_average(int mat[][MAX], int rows, int cols) {
    long long sum = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            sum += mat[i][j];
        }
    }
    return (double)sum / (rows * cols);
}

void multiply_matrices(int A[][MAX], int B[][MAX], int C[][MAX],
                       int m, int n, int q) {
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < q; j++) {
            C[i][j] = 0;  // Crucial: initialize accumulator to 0
            for (int k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
}

int find_max(int mat[][MAX], int rows, int cols) {
    int maxVal = mat[0][0];  // Crucial: start at first element, NOT 0
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (mat[i][j] > maxVal) {
                maxVal = mat[i][j];
            }
        }
    }
    return maxVal;
}

int main(void) {
    int A[MAX][MAX], B[MAX][MAX], C[MAX][MAX];
    int m, n, p, q;

    printf("Enter rows and columns of Matrix A (m n): ");
    scanf("%d %d", &m, &n);
    printf("Enter rows and columns of Matrix B (p q): ");
    scanf("%d %d", &p, &q);

    if (m <= 0 || n <= 0 || p <= 0 || q <= 0 ||
        m > MAX || n > MAX || p > MAX || q > MAX) {
        printf("Invalid matrix dimensions (must be between 1 and %d).\n", MAX);
        return 1;
    }

    input_matrix(A, m, n, 'A');
    input_matrix(B, p, q, 'B');

    // Part B: Averages work for ANY dimensions of A and B
    double avgA = calculate_average(A, m, n);
    double avgB = calculate_average(B, p, q);
    double combinedAvg = (avgA * (m * n) + avgB * (p * q)) / (m * n + p * q);

    printf("\n--- Part B: Averages ---\n");
    printf("Average of Matrix A: %.2f\n", avgA);
    printf("Average of Matrix B: %.2f\n", avgB);
    printf("Combined Average of A and B: %.2f\n", combinedAvg);

    // Part A & C: Check multiplication compatibility (n == p)
    if (n != p) {
        printf("\n--- Part A & C ---\n");
        printf("Cannot multiply A (%d x %d) and B (%d x %d): columns of A (%d) != rows of B (%d).\n",
               m, n, p, q, n, p);
        return 0;
    }

    multiply_matrices(A, B, C, m, n, q);

    printf("\n--- Part A: Matrix C = A x B (%d x %d) ---\n", m, q);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < q; j++) {
            printf("%d\t", C[i][j]);
        }
        printf("\n");
    }

    int maxC = find_max(C, m, q);
    printf("\n--- Part C: Maximum in Matrix C ---\n");
    printf("Maximum value in Matrix C: %d\n", maxC);

    return 0;
}
```

### Step-by-Step Concrete Dry Run (Different Dimensions: $2 \times 3$ and $3 \times 2$)

Suppose:
$$A_{2 \times 3} = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}, \qquad B_{3 \times 2} = \begin{pmatrix} 7 & 8 \\ 9 & 10 \\ 11 & 12 \end{pmatrix}$$

1. **Part B — Averages:**
   - Sum of $A = 1+2+3+4+5+6 = 21$; Count $= 2 \times 3 = 6 \implies \text{avgA} = 21 / 6 = \mathbf{3.50}$
   - Sum of $B = 7+8+9+10+11+12 = 57$; Count $= 3 \times 2 = 6 \implies \text{avgB} = 57 / 6 = \mathbf{9.50}$
   - Combined average of all elements in $A$ and $B$: $(21 + 57) / 12 = 78 / 12 = \mathbf{6.50}$

2. **Dimension Check:** Columns of $A$ ($n = 3$) $==$ Rows of $B$ ($p = 3$) $\implies$ **Compatible!** Result $C$ will be $2 \times 2$.

3. **Part A — Matrix Multiplication ($C = A \times B$):**
   - $C[0][0] = (1 \times 7) + (2 \times 9) + (3 \times 11) = 7 + 18 + 33 = \mathbf{58}$
   - $C[0][1] = (1 \times 8) + (2 \times 10) + (3 \times 12) = 8 + 20 + 36 = \mathbf{64}$
   - $C[1][0] = (4 \times 7) + (5 \times 9) + (6 \times 11) = 28 + 45 + 66 = \mathbf{139}$
   - $C[1][1] = (4 \times 8) + (5 \times 10) + (6 \times 12) = 32 + 50 + 72 = \mathbf{154}$
   $$C_{2 \times 2} = \begin{pmatrix} 58 & 64 \\ 139 & 154 \end{pmatrix}$$

4. **Part C — Maximum in Matrix $C$:**
   - Start `maxVal = C[0][0] = 58` -> compare `64` (new max: `64`) -> compare `139` (new max: `139`) -> compare `154` (new max: `154`).
   - Final Maximum = **`154`**.

### Complexity Analysis
- **Averages (Part B):** $O(mn + pq)$ time, $O(1)$ extra space.
- **Matrix Multiplication (Part A):** $O(m \cdot n \cdot q)$ time (three nested loops), $O(mq)$ space for $C$.
- **Maximum of $C$ (Part C):** $O(mq)$ time, $O(1)$ extra space.

### Why This Works & Why Not

- **Why compute Part B BEFORE exiting on `n != p`?** If you exit the program immediately when `n != p`, you fail to answer Part B (averages of A and B) for incompatible-dimension matrices! Computing averages first and guarding only multiplication/max with `if (n != p)` handles *all* dimension pairs cleanly.
- **Why cast `(double)sum / (rows * cols)`?** In C, dividing `int / int` drops the decimal part (e.g., `21 / 6` would give `3` instead of `3.50`)!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **Clean Modular Functions (6 marks):** Separate functions for `calculate_average()`, `multiply_matrices()`, and `find_max()` make your handwritten exam code much cleaner and easier for examiners to grade.
2. **Dimension & Edge-Case Guards (2 marks):** Explicitly check `m, n, p, q > 0` and `n == p` before multiplying (while still printing Part B averages even if `n != p`!).
3. **Sample Input/Output Trace (2 marks):** Add a tiny $2 \times 3$ by $3 \times 2$ dry-run box at the end to prove your loop bounds (`i < m`, `j < q`, `k < n`) are 100% bug-free.

### Common Exam Traps
- **Trap 1 (Integer Division):** Writing `return sum / (rows * cols);` in C truncates `3.50` to `3.00`. Always cast `(double)sum` or `(float)sum`!
- **Trap 2 (Garbage Memory in `C[i][j]`):** Forgetting `C[i][j] = 0;` right before the `k`-loop adds products onto random stack garbage!
- **Trap 3 (`max = 0` Bug):** Setting `int maxVal = 0;` fails whenever every cell in `C` is negative. Always initialize `int maxVal = mat[0][0];`.
- **Trap 4 (Swapping Loop Limits):** Confusing `q` and `n` in the inner loops — remember: `i` runs `0..m-1` (rows of A), `j` runs `0..q-1` (cols of B), and `k` runs `0..n-1` (shared inner dimension).
