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
quickSummary: "1. Plot minterms {2, 8, 9, 11, 13, 15} on a Gray-coded 4-variable K-Map (rows AB: 00, 01, 11, 10; cols CD: 00, 01, 11, 10).\n2. All 3 groups are Essential Prime Implicants: Quad {9, 11, 13, 15} = AD, Pair {8, 9} = AB'C' (reusing m9), and isolated cell {2} = A'B'CD'.\n3. Unique minimal SOP: F(A, B, C, D) = AD + AB'C' + A'B'CD'."
memoryHook: "On the glowing courtyard floor, one 2x2 rug covers {9, 11, 13, 15} as AD, tile 8 borrows neighbor 9 under a 2-tile rug as AB'C', and lonely corner tile 2 sits surrounded by dark tiles on all four sides as A'B'CD'!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Glowing Courtyard Floor:** Picture a square courtyard tiled into `16` stones (4 rows by 4 columns), controlled by four wall switches (`A`, `B`, `C`, `D`). Each stone glows for one exact On/Off switch pattern. Cleverly, the builder numbered rows and columns so stepping to *any* immediate neighbor—left, right, up, down, or wrapping smoothly from one edge to the opposite edge—flips **only one switch**. Tonight, six stones glow: `#2, #8, #9, #11, #13, #15`.

**Scene 2 -- Blanketing With the Biggest Rugs:** The electrician wants the shortest wiring checklist, so she covers every glowing stone with the **largest rectangular rugs** holding `8`, `4`, `2`, or `1` glowing stones (never touching dark stones!). Each time a rug doubles in size, one entire wall switch stops mattering because the rug covers both its On and Off states.

**Scene 3 -- Placing Three Exact Rugs:**
- Stones `#9, #11, #13, #15` form a neat `2`-by-`2` glowing square. One 4-stone rug blankets all four at once—dropping switches `B` and `C` so only `A` (On) and `D` (On) matter!
- Stone `#8` glows right beside `#9`, surrounded by dark stones on its other three sides. Reusing `#9` under a second `2`-stone rug is completely allowed, shrinking `#8`'s checklist from four switches down to three (`A` On, `B` Off, `C` Off)!
- Finally, stone `#2` glows alone in the top-right corner with every touching neighbor dark—even wrapping across the borders. Stretching diagonally to `#8` fails because diagonal jumps flip *two* switches at once, so `#2` gets its own 1-stone mat checking all four switches.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 16-stone wrap-around courtyard floor | **4-Variable Karnaugh Map (K-Map)** — a $4 \times 4$ toroidal truth table where opposite edges are adjacent. |
| One-switch flip between every touching tile | **Gray Code Ordering (`00, 01, 11, 10`)** — ensures geometrically adjacent cells have Hamming distance `1`. |
| Six glowing stones (`#2, 8, 9, 11, 13, 15`) | **Minterms ($\Sigma m$)** — input combinations where $F(A, B, C, D) = 1$. |
| Largest power-of-2 rectangular rugs (`1, 2, 4, 8`) | **Prime Implicants (PIs)** — maximal valid groups of $2^k$ adjacent `1`-cells; each group of $2^k$ cells eliminates $k$ variables. |
| Three unavoidable rugs (no other rug covers `#15`, `#8`, or `#2`) | **Essential Prime Implicants (EPIs)** — prime implicants that cover at least one minterm no other prime implicant can cover. |
| Sharing tile `#9` under two rugs | **Idempotent Law ($X + X = X$)** — reusing an already-covered `1` to enlarge another group is valid and minimizes literal count. |
| Shortest wiring checklist summing the rugs | **Minimal Sum-of-Products (SOP)** — OR of the minimized AND terms. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Binary Expansion of Every Minterm

| Minterm | $A$ | $B$ | $C$ | $D$ | Canonical Product Term |
|---|---|---|---|---|---|
| $m_2$ | `0` | `0` | `1` | `0` | $\overline{A}\overline{B}C\overline{D}$ |
| $m_8$ | `1` | `0` | `0` | `0` | $A\overline{B}\overline{C}\overline{D}$ |
| $m_9$ | `1` | `0` | `0` | `1` | $A\overline{B}\overline{C}D$ |
| $m_{11}$ | `1` | `0` | `1` | `1` | $A\overline{B}CD$ |
| $m_{13}$ | `1` | `1` | `0` | `1` | $AB\overline{C}D$ |
| $m_{15}$ | `1` | `1` | `1` | `1` | $ABCD$ |

### Step 2: Plot the 4-Variable K-Map (Gray Code Order)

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

### Step 3: Essential Prime Implicant (EPI) Derivation & Neighbor Proof

1. **Quad (`( )`) = $\{m_9, m_{11}, m_{13}, m_{15}\}$:**
   - Binary codes: `1001, 1011, 1101, 1111`.
   - Variables $B$ (`0 -> 1`) and $C$ (`0 -> 1`) both change; **$A = 1$** and **$D = 1$** stay constant across all `4` cells.
   - Simplified term: **$AD$**.
   - **Essential?** Yes — uniquely covers $m_{11}$, $m_{13}$, and $m_{15}$.

2. **Pair (`< >`) = $\{m_8, m_9\}$:**
   - Binary codes: `1000, 1001`.
   - Variable $D$ toggles (`0 -> 1`); **$A = 1, B = 0, C = 0$** stay constant.
   - Check all 4 Hamming-distance-1 neighbors of $m_8$ (`1000`):
     - Flip $A \to m_0$ (`0000`) = `0`
     - Flip $B \to m_{12}$ (`1100`) = `0`
     - Flip $C \to m_{10}$ (`1010`) = `0`
     - Flip $D \to m_9$ (`1001`) = **`1`** (the ONLY `1`-neighbor of $m_8$!)
   - Simplified term: **$A\overline{B}\overline{C}$** (`AB'C'`).
   - **Essential?** Yes — uniquely covers $m_8$.

3. **Isolated Cell (`[ ]`) = $\{m_2\}$:**
   - Binary code: `0010`.
   - Check all 4 Hamming-distance-1 neighbors of $m_2$ (`0010`):
     - Flip $A \to m_{10}$ (`1010`) = `0`
     - Flip $B \to m_6$ (`0110`) = `0`
     - Flip $C \to m_0$ (`0000`) = `0`
     - Flip $D \to m_3$ (`0011`) = `0`
   - Zero `1`-neighbors exist, so $m_2$ cannot combine with any cell.
   - Simplified term: **$\overline{A}\overline{B}C\overline{D}$** (`A'B'CD'`).
   - **Essential?** Yes — uniquely covers $m_2$.

### Final Minimal SOP Expression & Exhaustive Sanity Check

Since all three prime implicants are **Essential** and cover every `1` in the map, the minimal 2-level SOP expression is **unique**:

$$F(A, B, C, D) = AD + A\overline{B}\overline{C} + \overline{A}\overline{B}C\overline{D}$$

| Term | Minterms Covered (`F = 1`) | Literal Count |
|---|---|---|
| $AD$ | $\{9, 11, 13, 15\}$ | `2` |
| $A\overline{B}\overline{C}$ | $\{8, 9\}$ | `3` |
| $\overline{A}\overline{B}C\overline{D}$ | $\{2\}$ | `4` |
| **Union** | **$\{2, 8, 9, 11, 13, 15\}$** (Exact match, `0` extra minterms!) | **`9` total literals** |

### Why This Works & Why Not

- **Why Gray code (`00, 01, 11, 10`) works and binary (`00, 01, 10, 11`) does NOT:** Boolean reduction relies on the Combining Theorem $XY + X\overline{Y} = X$, which cancels a variable *only* when two cells differ in **exactly 1 bit**. In standard binary order, `01` sits next to `10` (a **2-bit** jump), breaking visual adjacency completely.
- **Why overlapping $m_9$ saves hardware:** Leaving $m_8$ ungrouped yields $A\overline{B}\overline{C}\overline{D}$ (`4` literals). Reusing $m_9$ uses $m_9 + m_9 = m_9$ so $m_8 + m_9 = A\overline{B}\overline{C}(\overline{D} + D) = A\overline{B}\overline{C}$ (`3` literals), saving an input pin on the AND gate!
- **Why $m_2$ and $m_8$ CANNOT wrap together:** $m_2 = 0010$ and $m_8 = 1000$ differ in **two** bits ($A$ and $C$, Hamming distance `2`). Opposite diagonal corners only combine if *all four* corners $\{m_0, m_2, m_8, m_{10}\}$ are `1` (forming a quad $\overline{B}\overline{D}$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Label axes (`AB` on rows, `CD` on columns) in strict **Gray code** (`00, 01, 11, 10`) and write each cell's small minterm index inside the corner to avoid misplotting.
2. Circle every group clearly on the map, list each group's minterm set alongside its simplified product term, and state that all three are Essential Prime Implicants.
3. Box the final minimal SOP equation: $F(A, B, C, D) = AD + A\overline{B}\overline{C} + \overline{A}\overline{B}C\overline{D}$.

### High-Yield Exam Traps
1. **Binary Row/Column Order Slip (`00, 01, 10, 11`):** Swapping the last two rows or columns puts `m8..m11` above `m12..m15` and destroys adjacency—always double-check `11` comes BEFORE `10`!
2. **False Corner-Wrap Between `m2` and `m8`:** Top-right (`0010`) and bottom-left (`1000`) are NOT adjacent! Always verify a suspected wrap-around pair differs in strictly **1 bit**.
3. **Leaving `m8` Ungrouped:** Forgetting that an already-covered `1` (`m9`) can be reused produces the non-minimal answer $AD + A\overline{B}\overline{C}\overline{D} + \overline{A}\overline{B}C\overline{D}$, losing marks for failing to minimize completely.
