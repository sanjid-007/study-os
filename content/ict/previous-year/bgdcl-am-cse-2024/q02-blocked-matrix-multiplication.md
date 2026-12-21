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
quickSummary: "1. Partition each 16x16 matrix (A and B) into four 8x8 quadrants: A = [[A11, A12], [A21, A22]] and B = [[B11, B12], [B21, B22]].\n2. Compute every 8x8 quadrant of C via C_ij = A_i1*B_1j + A_i2*B_2j -- requiring exactly 8 calls to the 8x8 multiplier and 4 calls to an 8x8 adder (4,096 scalar ops total).\n3. Generalizes to 6-loop tiled multiplication (block size BS = 8), maximizing spatial/temporal cache reuse by keeping active tiles inside fast local memory."
memoryHook: "Slice each 16x16 carpet blueprint into a 2x2 grid of 8x8 tiles: the brass press blends tile pairs just like a tiny 2x2 multiplication (8 tile presses + 4 tile sums), keeping each small sheet right on the workbench!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: A Giant Poster and a Small Press.** Imagine a tile workshop asked to blend two giant `16`-by-`16` pattern grids -- Blueprint A and Blueprint B -- to produce a final `16`-by-`16` mosaic chart. The trouble is, the workshop's lightning-fast brass combining press only accepts `8`-by-`8` sheets at a time, and the small wooden workbench beside the press can comfortably hold just three `8`-by-`8` sheets at once. Trying to shove the giant `16`-by-`16` charts straight into the press will not physically fit!

**Scene 2: Slicing Into Four Neat Quadrants.** Instead of giving up on the press, the master craftsperson draws one horizontal cut and one vertical cut right through the center of both giant blueprints. Now Blueprint A becomes four tidy `8`-by-`8` tiles -- Top-Left, Top-Right, Bottom-Left, and Bottom-Right -- and Blueprint B becomes four matching `8`-by-`8` tiles. The final mosaic will also be stitched from four finished `8`-by-`8` quadrants.

**Scene 3: Working Tile by Tile on the Workbench.** To build the final Top-Left quadrant, the master runs the brass press twice: once combining A's Top-Left tile with B's Top-Left tile, and once combining A's Top-Right tile with B's Bottom-Left tile -- then simply lays the two output sheets together and adds matching squares! Repeating that exact rhythm for all four output quadrants takes just **8 press runs** and **4 sheet additions**. Better yet, while an `8`-by-`8` tile sits right on the workbench, every single square on it is reused eight times before an apprentice ever has to walk back to the distant storage shelves to fetch the next sheet.

**Scene 4: Why Shortcuts and Swaps Fail.** An apprentice asks: *"Why not swap the left and right sheets inside the press?"* The master shakes his head -- rows from Blueprint A must always meet columns from Blueprint B; reversing their order scrambles the entire pattern. And trying to work one single tiny square at a time across the full `16`-wide hall would force apprentices to sprint back and forth to the storage shelves again and again, wasting far more time walking than actually pressing tiles!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two giant `16`-by-`16` blueprints | **Input Matrices $A_{16\times 16}$ and $B_{16\times 16}$** stored in main memory (DRAM) |
| Lightning-fast `8`-by-`8` brass combining press | **$8 \times 8$ Hardware Matrix Unit** (systolic array / Tensor Core / SIMD tile engine) |
| Small wooden workbench holding three `8`-by-`8` sheets | **Fast L1 Cache / On-Chip Scratchpad Registers** (sized to hold $3 \times B^2$ elements) |
| Distant storage shelves across the hall | **Slow Main Memory (DRAM)** with high latency and limited bandwidth |
| Slicing each chart into four `8`-by-`8` tiles | **Block Partitioning / Matrix Tiling** with block size $B = 8$ |
| Combining 2 pairs of tiles + adding sheets per quadrant | **Block Matrix Multiplication Formula:** $C_{ij} = \sum_{k=1}^{2} A_{ik} B_{kj}$ |
| Reusing every workbench tile 8 times before fetching next | **Temporal & Spatial Data Locality** (reduces memory traffic by factor $B$) |
| Not swapping Blueprint A and Blueprint B in the press | **Non-Commutativity of Matrix Multiplication** ($A_{ik} B_{kj} \ne B_{kj} A_{ik}$) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Block Partitioning ($16 \times 16 \to 2 \times 2$ Grid of $8 \times 8$ Blocks)

Partition matrices $A$, $B$, and result $C = A \times B$ along row index `8` and column index `8` into four $8 \times 8$ submatrices each:

$$A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}, \quad B = \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix}, \quad C = \begin{bmatrix} C_{11} & C_{12} \\ C_{21} & C_{22} \end{bmatrix}$$

```text
  16x16 Matrix A                16x16 Matrix B                16x16 Result C
+--------+--------+           +--------+--------+           +--------+--------+
|  A11   |  A12   | (rows 0-7)|  B11   |  B12   | (rows 0-7)|  C11   |  C12   |
| (8x8)  | (8x8)  |     x     | (8x8)  | (8x8)  |     =     | (8x8)  | (8x8)  |
+--------+--------+           +--------+--------+           +--------+--------+
|  A21   |  A22   | (rows8-15)|  B21   |  B22   | (rows8-15)|  C21   |  C22   |
| (8x8)  | (8x8)  |           | (8x8)  | (8x8)  |           | (8x8)  | (8x8)  |
+--------+--------+           +--------+--------+           +--------+--------+
```

### Step 2: Block-Level Multiplication Equations

Because inner block dimensions match ($8 = 8$), block matrix algebra mirrors ordinary $2 \times 2$ matrix multiplication:

$$C_{11} = (A_{11} \times B_{11}) + (A_{12} \times B_{21})$$
$$C_{12} = (A_{11} \times B_{12}) + (A_{12} \times B_{22})$$
$$C_{21} = (A_{21} \times B_{11}) + (A_{22} \times B_{21})$$
$$C_{22} = (A_{21} \times B_{12}) + (A_{22} \times B_{22})$$

#### Exact Operation Count Proof
- **Hardware block multiplications (`HW_MatMul_8x8`):** $2^3 = \mathbf{8}$ calls.
- **Hardware block additions (`HW_MatAdd_8x8`):** $\mathbf{4}$ additions (one per output quadrant).
- **Scalar multiply-add equivalence:** Each $8 \times 8$ block multiplication executes $8^3 = 512$ scalar multiply-adds. Across $8$ calls:
  $$8 \times 8^3 = 8 \times 512 = 4{,}096 = 16^3$$
  The exact mathematical result is bit-for-bit identical (for integer/exact arithmetic) to standard $16 \times 16$ multiplication!

### Step 3: Algorithms (Hardware-Tile Pseudocode & Complete C Tiled Implementation)

#### Version A: Explicit $8 \times 8$ Hardware-Unit Algorithm
```text
Algorithm BlockedMatMul_16x16(A[0..15][0..15], B[0..15][0..15]):
    // Block(M, p, q) slices rows [8p .. 8p+7] and cols [8q .. 8q+7]

    For p = 0 to 1:                          // Output block row
        For q = 0 to 1:                      // Output block column
            C_tile = ZeroMatrix(8, 8)
            For r = 0 to 1:                  // Shared inner block index
                A_tile = LoadTile8x8(A, p, r)
                B_tile = LoadTile8x8(B, r, q)
                Prod   = HW_MatMul_8x8(A_tile, B_tile)
                C_tile = HW_MatAdd_8x8(C_tile, Prod)
            StoreTile8x8(C, p, q, C_tile)

    Return C
```

#### Version B: General $N \times N$ 6-Loop Tiled Algorithm in C (`BS = 8`)
```c
#include <stdio.h>

#define N  16
#define BS 8

void blockedMatMul(const int A[N][N], const int B[N][N], int C[N][N]) {
    /* Step 1: Zero-initialize output matrix C */
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            C[i][j] = 0;
        }
    }

    /* Step 2: Outer 3 loops iterate across 8x8 tiles */
    for (int ii = 0; ii < N; ii += BS) {
        for (int jj = 0; jj < N; jj += BS) {
            for (int kk = 0; kk < N; kk += BS) {
                /* Step 3: Inner 3 loops multiply one 8x8 tile inside cache/HW unit */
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

### Concrete Cache-Miss & Memory Traffic Walkthrough

Suppose an on-chip cache holds $3 B^2$ elements (just enough for one active $B \times B$ tile of $A$, one of $B$, and one of $C$, where $B = 8$ and $3 \times 64 = 192$ words), while the full matrices ($N \times N$, e.g., large $N \gg B$) cannot fit together in fast cache:

| Metric | Naive 3-Loop (`i-j-k`) | Blocked 6-Loop (Tile Size $B$) |
|---|---|---|
| **Arithmetic Operations** | $N^3$ multiply-adds | $N^3$ multiply-adds (unchanged) |
| **Memory Reads of $A$ & $B$** | Up to $O(N^3)$ (columns of $B$ stream out of cache every row!) | $O\!\left(\dfrac{N^3}{B}\right)$ (each loaded tile serves $B^3$ ops) |
| **For $N = 16, B = 8$ Tile Loads** | Naive column sweep of $B$ reloads $16 \times 256 = 4{,}096$ reads if $B$ doesn't fit | Only $8$ tile loads of $A$ + $8$ tile loads of $B$ = $16 \times 64 = 1{,}024$ element reads (**4x fewer transfers**, and **$B\times$ fewer** as $N$ grows!) |
| **Cache-Line Miss Ratio (line size $L$)** | $\Theta\!\left(N^3\right)$ (column stride jumps across cache lines) | $\Theta\!\left(\dfrac{N^3}{B \cdot L}\right)$ |

### Dry-Run Trace on One Quadrant Entry (`C[0][0]`)
For `p = 0, q = 0`:
- `r = 0`: `HW_MatMul_8x8(A11, B11)` computes $\sum_{k=0}^{7} A[0][k] \cdot B[k][0]$.
- `r = 1`: `HW_MatMul_8x8(A12, B21)` computes $\sum_{k=8}^{15} A[0][k] \cdot B[k][0]$.
- `HW_MatAdd_8x8` sums both partial products: $\sum_{k=0}^{7} A[0][k]B[k][0] + \sum_{k=8}^{15} A[0][k]B[k][0] = \sum_{k=0}^{15} A[0][k]B[k][0] = C[0][0]$.

### Why This Works & Why Not

- **Why block multiplication works mathematically:** Matrix multiplication is a sum over index $k \in \{0, \dots, 15\}$. Addition is associative, so splitting that dot product cleanly at $k = 8$ into two partial sums (`0..7` and `8..15`) produces the exact same entry for every $(i, j)$ simultaneously across an entire $8 \times 8$ block.
- **Why Strassen's algorithm is a notable alternative:** Applying **Strassen's divide-and-conquer** at the $2 \times 2$ block level computes $C$ using only **7** $8 \times 8$ block multiplications (instead of 8) plus **18** $8 \times 8$ block additions/subtractions, lowering asymptotic complexity from $O(N^3)$ to $O(N^{\log_2 7}) \approx O(N^{2.81})$. However, for a fixed $16 \times 16$ problem on fast $8 \times 8$ hardware, standard blocked multiplication is simpler, needs fewer temporary buffers, and avoids extra floating-point rounding error.
- **Why you cannot shrink block size to `BS = 1` or grow it past cache capacity:** `BS = 1` degenerates back to naive multiplication with zero tile reuse, while making `BS` too large so $3B^2 > \text{Cache Size}$ causes the active tiles to evict each other (cache thrashing!).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Draw the $2 \times 2$ block partitioning diagram of $A$, $B$, and $C$ clearly labeling each block as $8 \times 8$.
2. Write all four exact block equations ($C_{11}, C_{12}, C_{21}, C_{22}$) and state the exact hardware count: **8 block multiplications + 4 block additions**.
3. Provide clean, zero-initialized blocked pseudocode (or 6-loop C code) using safe bounds `i < ii + BS && i < N` so it generalizes even when $N$ is not a multiple of `BS`.
4. Add a concise 2-line architectural note on **cache locality** (reducing memory traffic by factor $B$) and mention **Strassen's 7-multiply** optimization as a bonus insight.

### High-Yield Traps to Avoid
1. **Reversing Multiplication Order ($B_{11} A_{11}$):** Matrix multiplication is **not commutative**! Always keep the row-block of $A$ on the left and the column-block of $B$ on the right ($A_{ik} B_{kj}$).
2. **Forgetting to Zero-Initialize `C`:** In the 6-loop tiled algorithm, inner iterations **accumulate** (`C[i][j] += ...`) across multiple `kk` tile passes. Overwriting `C[i][j] = sum` without initializing `C` to `0` first produces garbage values!
3. **Thinking Tiling Reduces $O(N^3)$ Operations:** Standard blocked multiplication executes the exact same $N^3$ scalar multiplications -- its huge real-world speedup comes from **hardware compatibility and slashing slow DRAM cache misses**, not fewer arithmetic operations.
