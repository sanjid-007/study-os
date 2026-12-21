---
id: bpdb-2024-q4
title: 4-Variable K-Map Minimization of F(A, B, C, D) = Sum(2, 8, 9, 11, 13, 15)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Karnaugh Map Minimization
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "Plot minterms {2, 8, 9, 11, 13, 15} on a Gray-coded 4-variable K-Map (rows AB: 00,01,11,10; cols CD: 00,01,11,10).\nThree Essential Prime Implicants cover every 1 uniquely: Quad {9,11,13,15} = AD, Pair {8,9} = A B' C', and isolated cell {2} = A' B' C D'.\nMinimal SOP: F(A, B, C, D) = AD + A B' C' + A' B' C D'."
memoryHook: "One big quad AD eats {9,11,13,15}, pair {8,9} gives A B' C', and lonely m2 (0010) has ZERO adjacent 1s so it stands alone as A' B' C D'!"
version: 1
tags:
  - k-map
  - boolean-minimization
  - digital-logic
  - prime-implicants
  - bpdb
  - buet
  - written
---

## Problem Statement

Find the minimal Sum-of-Products (SOP) Boolean expression using a Karnaugh Map (K-Map) for:

$$F(A, B, C, D) = \Sigma m(2, 8, 9, 11, 13, 15)$$

## Real-Life Story Analogy

Think of a K-Map as a **wrap-around magnetic dartboard** where adjacent squares differ by **exactly one single bit flip** (Gray code order: `00, 01, 11, 10`). Your goal is to blanket every `1` using the **largest possible power-of-2 rectangles** (`8, 4, 2, 1`):
- Four `1`s sitting neatly in a $2 \times 2$ square (`9, 11, 13, 15`) all share `A = 1` and `D = 1` -- one compact 2-letter blanket (`AD`) covers all four at once!
- Cell `8` sits right next to `9` (sharing `A=1, B=0, C=0`), so they pair up cleanly as `A B' C'` (borrowing `9` is totally legal and shrinks `8`'s term from 4 literals to 3!).
- Cell `2` (`0010`) sits surrounded strictly by `0`s on all four sides (even wrapping around the board edges!) -- so it has no partner and must stay a single 4-literal island (`A' B' C D'`).

## Step 1: Binary Expansion of Every Minterm

| Minterm | $A$ | $B$ | $C$ | $D$ | Standard Product Term |
|---|---|---|---|---|---|
| $m_2$ | `0` | `0` | `1` | `0` | $\overline{A}\overline{B}C\overline{D}$ |
| $m_8$ | `1` | `0` | `0` | `0` | $A\overline{B}\overline{C}\overline{D}$ |
| $m_9$ | `1` | `0` | `0` | `1` | $A\overline{B}\overline{C}D$ |
| $m_{11}$ | `1` | `0` | `1` | `1` | $A\overline{B}CD$ |
| $m_{13}$ | `1` | `1` | `0` | `1` | $AB\overline{C}D$ |
| $m_{15}$ | `1` | `1` | `1` | `1` | $ABCD$ |

## Step 2: Plot the 4-Variable K-Map (Gray Code Order!)

```text
                      CD
               00    01    11    10
             +-----+-----+-----+-----+
        00   |  0  |  0  |  0  | [1] |   <- m2 (0010): isolated!
             |  m0 |  m1 |  m3 |  m2 |
             +-----+-----+-----+-----+
        01   |  0  |  0  |  0  |  0  |
             |  m4 |  m5 |  m7 |  m6 |
   AB        +-----+-----+-----+-----+
        11   |  0  | (1) | (1) |  0  |   <- m13, m15  \
             | m12 | m13 | m15 | m14 |                 } Quad (AD)
             +-----+-----+-----+-----+                 /
        10   | <1> |<(1)>| (1) |  0  |   <- m8, m9, m11
             |  m8 |  m9 | m11 | m10 |
             +-----+-----+-----+-----+
               \______/
              Pair (A B' C')
```

## Step 3: Identify All Essential Prime Implicants (EPIs)

1. **Quad (`( )`) = $\{m_9, m_{11}, m_{13}, m_{15}\}$:**
   - Binary codes: `1001, 1011, 1101, 1111`
   - Constant bits across all 4 cells: $A = 1$ and $D = 1$ ($B$ and $C$ both toggle `0 -> 1`).
   - Term: **$AD$** *(Essential: uniquely covers $m_{11}, m_{13}, m_{15}$!)*.

2. **Pair (`< >`) = $\{m_8, m_9\}$:**
   - Binary codes: `1000, 1001`
   - Constant bits: $A = 1, B = 0, C = 0$ ($D$ toggles `0 -> 1`).
   - Check all 4 neighbors of $m_8$ (`1000`): $m_0=0, m_{12}=0, m_{10}=0, m_9=1 \Rightarrow$ $m_9$ is $m_8$'s ONLY `1`-neighbor!
   - Term: **$A\overline{B}\overline{C}$** *(Essential: uniquely covers $m_8$!)*.

3. **Single Cell (`[ ]`) = $\{m_2\}$:**
   - Binary code: `0010`
   - Check all 4 Gray-adjacent neighbors of $m_2$ (`0010`):
     - Flip $A \to m_{10}$ (`1010`) = `0`
     - Flip $B \to m_6$ (`0110`) = `0`
     - Flip $C \to m_0$ (`0000`) = `0`
     - Flip $D \to m_3$ (`0011`) = `0`
   - ZERO `1`-neighbors $\Rightarrow$ cannot merge with any other cell!
   - Term: **$\overline{A}\overline{B}C\overline{D}$** *(Essential: uniquely covers $m_2$!)*.

## Final Minimal SOP Expression

Since all three Prime Implicants are **Essential** and their union covers $\{2, 8, 9, 11, 13, 15\}$ completely, the minimal solution is **unique**:

$$F(A, B, C, D) = AD + A\overline{B}\overline{C} + \overline{A}\overline{B}C\overline{D}$$

### Complete Exhaustive Sanity Check
- $AD = 1$ on `{9, 11, 13, 15}`
- $A\overline{B}\overline{C} = 1$ on `{8, 9}`
- $\overline{A}\overline{B}C\overline{D} = 1$ on `{2}`
- Union = `{2, 8, 9, 11, 13, 15}` -- 100% exact match with zero extra minterms!

## Written Exam Angle

- Always double-check the Gray code header sequence: **`00, 01, 11, 10`** (NEVER `00, 01, 10, 11`!).
- Draw clear loops around each group, write each group's minterm set alongside its simplified term, and box the final SOP equation.

## Exam-Ready MCQ Traps

1. **False Wrap-Around Trap (`m2` and `m8`):** Students often mistakenly try to wrap top-right `m2 (0010)` with bottom-left `m8 (1000)`! Check Hamming distance: `0010` vs `1000` differs in **2 bits** (`A` and `C`) -- diagonal corners are NEVER adjacent unless all 4 corners (`m0, m2, m8, m10`) form a quad!
2. **Reusing Covered `1`s Is Allowed:** Overlapping $m_9$ in BOTH the Quad `{9,11,13,15}` and the Pair `{8,9}` is completely valid ($X + X = X$ by Idempotent Law) and eliminates 1 literal (`D'`) from `m8`.
3. **Optional Factoring:** If asked for gate-minimal multi-level form, you can factor $A$: $F = A(D + \overline{B}\overline{C}) + \overline{A}\overline{B}C\overline{D}$, though standard K-Map questions expect the 2-level SOP form above.
