---
id: bpsc-ap-ict-2023-q3b
title: 4-Variable K-Map Simplification of Y = sum m(0, 2, 6, 7, 8, 10, 14, 15)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Karnaugh Map (K-Map) Minimization & Redundant Prime Implicants
itemType: written
category: previous-year
difficulty: hard
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. Mapping the 8 minterms (A'B'C'D' + A'B'CD' + A'BCD' + A'BCD + AB'C'D' + AB'CD' + ABCD' + ABCD) gives m(0, 2, 6, 7, 8, 10, 14, 15) on a 4-variable Gray-code K-map.\n2. Two essential quads cover ALL 8 ones cleanly: the 4-corner wrap-around quad {m0, m2, m8, m10} = B'D', and the right-middle 2x2 quad {m6, m7, m14, m15} = BC.\n3. Minimal SOP answer: Y = B'D' + BC. Do NOT add the vertical quad {m2, m6, m14, m10} = CD' — it is a classic redundant prime implicant (consensus term)!"
memoryHook: "Folding the K-map paper into a donut brings all 4 outer corners together into one clean quad (B'D'), the right-middle 2x2 block makes the second quad (BC), and every single 1 is already covered — skip the tempting vertical stripe (CD') so you don't pay for an unnecessary extra gate!"
version: 1
tags:
  - k-map
  - boolean-simplification
  - prime-implicants
  - consensus-theorem
  - digital-logic
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Simplify the following Boolean function using a **K-map**:

$$Y = \bar{A}\bar{B}\bar{C}\bar{D} + \bar{A}\bar{B}C\bar{D} + \bar{A}BC\bar{D} + \bar{A}BCD + A\bar{B}\bar{C}\bar{D} + A\bar{B}C\bar{D} + ABC\bar{D} + ABCD$$

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Painting 8 Lamp Switches on a Magic Wrapping Board:** Imagine a 4-by-4 grid of 16 smart lamps where **8 specific lamps** must turn ON, and the other 8 must stay OFF. Instead of wiring 8 separate complicated four-button switches (one for each lamp!), you can buy **big rectangular group-switches** that turn ON 4 neighboring lamps at once. Even better, this board is secretly shaped like a rolled-up donut — the top edge touches the bottom edge, and the left edge touches the right edge, meaning **all four corners touch each other**!

**Scene 2 — Covering All 8 Lit Lamps With Just TWO Group-Switches:** Look closely at which lamps are lit:
- All **4 corner lamps** are lit! Wrapping the board around lets **one single 4-lamp switch** cover all four corners at once!
- Right in the middle-right of the board sits a clean **2-by-2 square of 4 lit lamps**! A **second 4-lamp switch** covers all four of those at once!

Wait — count how many lit lamps are covered so far: $4 + 4 = 8$! **Every single lit lamp is already ON!**

**Scene 3 — Avoiding the Wasteful Third Switch Trap:** A hasty electrician also notices that the far-right column has 4 lit lamps stacked vertically and wants to buy a **third** 4-lamp switch for that column. Stop! Every single lamp in that right column is *already* lit by the Corner Switch (top & bottom) or the Middle-Right Switch (middle two). Buying that third switch adds cost, heat, and wires without lighting a single new lamp!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| 4-by-4 donut-wrapped grid of 16 switches | **4-Variable Karnaugh Map (K-Map)** ordered in **Gray Code** (`00, 01, 11, 10`). |
| The 8 lit lamps (`m0, m2, m6, m7, m8, m10, m14, m15`) | **Minterms** $\sum m(0, 2, 6, 7, 8, 10, 14, 15)$ in canonical Sum-of-Products (SOP) form. |
| Single group-switch covering all 4 corners | **Wrap-Around Essential Quad 1:** $\{m_0, m_2, m_8, m_{10}\} \implies \bar{B}\bar{D}$. |
| Single group-switch covering the right-middle 2x2 square | **Essential Quad 2:** $\{m_6, m_7, m_{14}, m_{15}\} \implies BC$. |
| Tempting vertical column switch that adds zero new lamps | **Redundant Prime Implicant** ($\{m_2, m_6, m_{14}, m_{10}\} = C\bar{D}$) — must be **omitted** for minimal SOP! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Convert Each Product Term to Binary & Minterm Index

Assign each uncomplemented variable $= 1$ and each complemented variable $= 0$ in bit order $(A, B, C, D)$:

| # | Term in $Y$ | Binary $(A B C D)$ | Minterm |
|---|---|---|---|
| 1 | $\bar{A}\bar{B}\bar{C}\bar{D}$ | `0000` | $m_0$ |
| 2 | $\bar{A}\bar{B}C\bar{D}$ | `0010` | $m_2$ |
| 3 | $\bar{A}BC\bar{D}$ | `0110` | $m_6$ |
| 4 | $\bar{A}BCD$ | `0111` | $m_7$ |
| 5 | $A\bar{B}\bar{C}\bar{D}$ | `1000` | $m_8$ |
| 6 | $A\bar{B}C\bar{D}$ | `1010` | $m_{10}$ |
| 7 | $ABC\bar{D}$ | `1110` | $m_{14}$ |
| 8 | $ABCD$ | `1111` | $m_{15}$ |

So $Y(A, B, C, D) = \sum m(0, 2, 6, 7, 8, 10, 14, 15)$.

### Step 2: Plot the 4-Variable K-Map (Gray Code Order `00, 01, 11, 10`)

| $AB \setminus CD$ | `00` ($\bar{C}\bar{D}$) | `01` ($\bar{C}D$) | `11` ($CD$) | `10` ($C\bar{D}$) |
|---|---|---|---|---|
| **`00` ($\bar{A}\bar{B}$)** | **`1`** *(m0)* | `0` *(m1)* | `0` *(m3)* | **`1`** *(m2)* |
| **`01` ($\bar{A}B$)** | `0` *(m4)* | `0` *(m5)* | **`1`** *(m7)* | **`1`** *(m6)* |
| **`11` ($AB$)** | `0` *(m12)* | `0` *(m13)* | **`1`** *(m15)* | **`1`** *(m14)* |
| **`10` ($A\bar{B}$)** | **`1`** *(m8)* | `0` *(m9)* | `0` *(m11)* | **`1`** *(m10)* |

### Step 3: Form Maximum Power-of-2 Essential Groups (Quads)

1. **Quad 1 — Four-Corner Wrap-Around $\{m_0, m_2, m_8, m_{10}\}$:**
   - Rows: `00` ($\bar{A}\bar{B}$) and `10` ($A\bar{B}$) $\implies A$ changes (`0/1`), **$\bar{B}$ stays constant**.
   - Columns: `00` ($\bar{C}\bar{D}$) and `10` ($C\bar{D}$) $\implies C$ changes (`0/1`), **$\bar{D}$ stays constant**.
   - Simplified term: **$\bar{B}\bar{D}$** *(Essential because $m_0$ and $m_8$ are ONLY covered by this quad!)*

2. **Quad 2 — Right-Middle $2 \times 2$ Block $\{m_7, m_6, m_{15}, m_{14}\}$:**
   - Rows: `01` ($\bar{A}B$) and `11` ($AB$) $\implies A$ changes (`0/1`), **$B$ stays constant**.
   - Columns: `11` ($CD$) and `10` ($C\bar{D}$) $\implies D$ changes (`1/0`), **$C$ stays constant**.
   - Simplified term: **$BC$** *(Essential because $m_7$ and $m_{15}$ are ONLY covered by this quad!)*

3. **Coverage Check:**
   - Quad 1 covers $\{m_0, m_2, m_8, m_{10}\}$ (4 ones).
   - Quad 2 covers $\{m_6, m_7, m_{14}, m_{15}\}$ (4 ones).
   - Union = $\{m_0, m_2, m_6, m_7, m_8, m_{10}, m_{14}, m_{15}\}$ = **ALL 8 minterms covered!**
   - Notice the vertical column `CD = 10` ($\{m_2, m_6, m_{14}, m_{10}\} = C\bar{D}$) contains **zero uncovered `1`s** — it is a **redundant prime implicant** and MUST NOT be included!

### Final Simplified Minimal SOP Expression

$$Y = \bar{B}\bar{D} + BC$$

### Independent Algebraic Verification (Double-Check!)

Let's verify $Y = \bar{B}\bar{D} + BC$ directly against the original 8 minterms without using the K-map at all:
- Expand $\bar{B}\bar{D}$ across all $(A, C)$ combinations:
  $$\bar{B}\bar{D} = (A + \bar{A})\bar{B}(C + \bar{C})\bar{D} = \bar{A}\bar{B}\bar{C}\bar{D} + \bar{A}\bar{B}C\bar{D} + A\bar{B}\bar{C}\bar{D} + A\bar{B}C\bar{D} = m_0 + m_2 + m_8 + m_{10}$$
- Expand $BC$ across all $(A, D)$ combinations:
  $$BC = (A + \bar{A})BC(D + \bar{D}) = \bar{A}BC\bar{D} + \bar{A}BCD + ABC\bar{D} + ABCD = m_6 + m_7 + m_{14} + m_{15}$$
- Sum = exact original 8 minterms! Also note by the **Consensus Theorem**: $\bar{B}\bar{D} + BC + C\bar{D} = \bar{B}\bar{D} + BC$, proving $C\bar{D}$ is strictly redundant!

### Why This Works & Why Not

- **Why Gray Code (`00, 01, 11, 10`) is mandatory on K-map axes:** Adjacent cells must differ by **strictly 1 bit** so that combining $2^k$ adjacent cells eliminates $k$ variables cleanly (using $X + \bar{X} = 1$). Writing binary `00, 01, 10, 11` breaks adjacency between `01` and `10` (2 bits change!) and yields wrong answers.
- **Why omitting the redundant quad $C\bar{D}$ matters:** Including $C\bar{D}$ produces a *logically valid* function ($\bar{B}\bar{D} + BC + C\bar{D}$), NOT the **minimal simplified** function — wasting an extra 2-input AND gate and widening the OR gate!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. List all 8 minterm indices clearly: $Y = \sum m(0, 2, 6, 7, 8, 10, 14, 15)$.
2. Draw the crisp $4 \times 4$ K-map with Gray-code labels (`00, 01, 11, 10`) on both `AB` rows and `CD` columns, placing `1` in all 8 exact cells and `0` in the other 8.
3. Circle **exactly two quads**: the **4-corner wrap-around quad** ($\bar{B}\bar{D}$) and the **right-middle $2 \times 2$ quad** ($BC$).
4. Box the final minimal answer clearly: **$Y = \bar{B}\bar{D} + BC$** (noting that $A$ drops out completely and the column quad $C\bar{D}$ is redundant!).

### High-Yield Exam Traps
- **Trap 1 — Adding the Redundant Vertical Quad $C\bar{D}$:** Many students spot column `10` (`m2, m6, m14, m10`), circle it *in addition* to the other two quads, and write $Y = \bar{B}\bar{D} + BC + C\bar{D}$. That loses simplification marks because every cell in $C\bar{D}$ is already covered!
- **Trap 2 — Missing the 4-Corner Wrap-Around:** Forgetting that K-map edges wrap top-to-bottom AND left-to-right causes students to break `{m0, m2, m8, m10}` into two wasteful pairs ($\bar{A}\bar{B}\bar{D} + A\bar{B}\bar{D}$) instead of one clean quad ($\bar{B}\bar{D}$)!
- **Trap 3 — Wrong Axis Order (`10` before `11`):** Always double-check your K-map rows and columns read **`00, 01, 11, 10`**!
