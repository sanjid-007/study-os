---
id: bgdcl-2024-q2
title: Blocked Matrix Multiplication Algorithm (Multiplying Two 16x16 Matrices on an 8x8 Matrix Processor)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Block Matrix Multiplication & Hardware Tiling
itemType: written
category: previous-year
examSlug: bgdcl-am-cse-2024
examInstitute: BGDCL
examPost: Assistant Manager (CSE)
examYear: 2024
examDate: "2024-03-15"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "Partition each 16x16 matrix (A and B) into four 8x8 quadrants: A = [[A11, A12], [A21, A22]] and B = [[B11, B12], [B21, B22]].\nCompute each of the four 8x8 quadrants of C = A * B via C_ij = A_i1*B_1j + A_i2*B_2j -- executing exactly 8 hardware 8x8 matrix multiplications and 4 matrix additions (generalizable to any N x N matrix via 6-loop tiled/blocked multiplication with block size B = 8)."
memoryHook: "Split each 16x16 matrix into a 2x2 grid of 8x8 tiles: multiplying a 2x2 grid of tiles works JUST like a tiny 2x2 matrix multiply (8 tile-multiplies + 4 tile-adds)!"
version: 1
tags:
  - computer-architecture
  - algorithms
  - matrix-multiplication
  - tiling
  - divide-and-conquer
  - bgdcl
  - buet
  - written
---

## Problem Statement

You are given two **$16 \times 16$ matrices** ($A$ and $B$), but your processor only natively supports **$8 \times 8$ matrix operations** (e.g., an $8 \times 8$ hardware matrix/systolic unit or cache tile). Explain how to multiply them and write the **blocked (tiled) matrix multiplication algorithm**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine you need to print a massive **$16 \times 16$ poster**, but your printer only accepts **$8 \times 8$ sheets** at a time. You don't throw away the printer — you cut the big blueprint into **4 tidy quadrants** (`Top-Left, Top-Right, Bottom-Left, Bottom-Right`), feed manageable $8 \times 8$ tiles through the machine one by one, and stitch the 4 output quadrants together!

Amazingly, **Block Matrix Algebra** lets you treat each $8 \times 8$ submatrix just like a single scalar number in a tiny **$2 \times 2$ matrix multiplication**!

## Step 1: Block Partitioning (Divide $16 \times 16$ into Four $8 \times 8$ Submatrices)

Split $A$, $B$, and output $C = A \times B$ along row `8` and column `8` into four $8 \times 8$ submatrices each:

$$A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}, \quad B = \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix}, \quad C = \begin{bmatrix} C_{11} & C_{12} \\ C_{21} & C_{22} \end{bmatrix}$$

```text
  16x16 Matrix A                16x16 Matrix B                16x16 Result C
+--------+--------+           +--------+--------+           +--------+--------+
|  A11   |  A12   | (8 rows)  |  B11   |  B12   | (8 rows)  |  C11   |  C12   |
| (8x8)  | (8x8)  |     x     | (8x8)  | (8x8)  |     =     | (8x8)  | (8x8)  |
+--------+--------+           +--------+--------+           +--------+--------+
|  A21   |  A22   | (8 rows)  |  B21   |  B22   | (8 rows)  |  C21   |  C22   |
| (8x8)  | (8x8)  |           | (8x8)  | (8x8)  |           | (8x8)  | (8x8)  |
+--------+--------+           +--------+--------+           +--------+--------+
```

## Step 2: Compute Output Submatrices Using the $8 \times 8$ Processor

Apply standard row-by-column matrix multiplication at the **block level**:

$$C_{11} = (A_{11} \times B_{11}) + (A_{12} \times B_{21})$$
$$C_{12} = (A_{11} \times B_{12}) + (A_{12} \times B_{22})$$
$$C_{21} = (A_{21} \times B_{11}) + (A_{22} \times B_{21})$$
$$C_{22} = (A_{21} \times B_{12}) + (A_{22} \times B_{22})$$

- **Hardware Operation Count:** Exactly **8 calls** to the $8 \times 8$ matrix multiplier (`HW_MatMul_8x8`) + **4** $8 \times 8$ matrix additions (`HW_MatAdd_8x8`).
- **Step 3 (Assemble):** Place $C_{11}, C_{12}, C_{21}, C_{22}$ into their respective quadrants of the $16 \times 16$ result matrix $C$.

## Step 3: Clean Algorithm (Both Hardware-Call & General Blocked Pseudocode)

### Version A: Explicit Hardware-Tile Algorithm (`N = 16`, Block Size `B = 8`)

```text
Algorithm BlockedMatMul_16x16(A[0..15][0..15], B[0..15][0..15]):
    // 1. Partition A and B into 2x2 grids of 8x8 blocks
    //    Block(M, p, q) extracts rows [8p .. 8p+7], cols [8q .. 8q+7]

    For p = 0 to 1:                     // Output block row
        For q = 0 to 1:                 // Output block column
            C_block = ZeroMatrix(8, 8)
            For r = 0 to 1:             // Inner shared block index
                A_sub = ExtractBlock8x8(A, p, r)
                B_sub = ExtractBlock8x8(B, r, q)
                P_sub = HW_MatMul_8x8(A_sub, B_sub)     // 8x8 processor call
                C_block = HW_MatAdd_8x8(C_block, P_sub) // Accumulate partial sum
            StoreBlock8x8(C, p, q, C_block)

    Return C
```

### Version B: General $N \times N$ Tiled Algorithm (Block Size `BS = 8`, C-Style)

```c
#define N  16
#define BS 8

void blockedMatMul(int A[N][N], int B[N][N], int C[N][N]) {
    /* Initialize result matrix C to 0 */
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            C[i][j] = 0;

    /* Outer 3 loops step over 8x8 tiles */
    for (int ii = 0; ii < N; ii += BS) {
        for (int jj = 0; jj < N; jj += BS) {
            for (int kk = 0; kk < N; kk += BS) {
                /* Inner 3 loops multiply one 8x8 tile (fits inside 8x8 hardware unit) */
                for (int i = ii; i < ii + BS && i < N; i++) {
                    for (int j = jj; j < jj + BS && j < N; j++) {
                        int sum = C[i][j];
                        for (int k = kk; k < kk + BS && k < N; k++) {
                            sum += A[i][k] * B[k][j];
                        }
                        C[i][j] = sum;
                    }
                }
            }
        }
    }
}
```

## Complexity & Architectural Benefit

- **Scalar Arithmetic Complexity:** Still $O(N^3)$ ($16^3 = 4,096$ scalar multiply-adds; $8 \times 8^3 = 4,096$ exact match!).
- **Why Tiling Matters in Real CPUs/GPUs:** Keeps active $8 \times 8$ tiles resident inside fast L1 cache / Tensor Core / systolic array registers, slashing main-memory bandwidth traffic dramatically.
- **Bonus Algorithmic Optimization:** **Strassen's Algorithm** applied to the $2 \times 2$ block level computes $C$ using only **7** $8 \times 8$ block multiplications (instead of 8) at the cost of **18** $8 \times 8$ block additions/subtractions — reducing asymptotic complexity from $O(N^3)$ to $O(N^{\log_2 7}) \approx O(N^{2.81})$.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Draw the $2 \times 2$ quadrant partition of $A, B, C$, write all four exact equations ($C_{11} \dots C_{22}$), state **8 block multiplications + 4 block additions**, and provide clean zero-initialized blocked pseudocode (with strict `< min(ii + BS, N)` bounds so there is no off-by-one bug!).
- **Classic Trap (Matrix Multiplication Is NOT Commutative!):** Never write $B_{11} A_{11}$ instead of $A_{11} B_{11}$ — order matters (`Row-block of A` on the left $\times$ `Col-block of B` on the right)!
