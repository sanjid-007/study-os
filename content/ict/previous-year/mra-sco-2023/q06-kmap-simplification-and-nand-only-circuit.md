---
id: mra-sco-2023-q6
title: K-Map Simplification and NAND-Only Realization of F(A, B, C, D)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Karnaugh Maps & NAND-Only Implementation
category: previous-year
itemType: written
difficulty: hard
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Expanding F = A'B'C'D' + AB'CD' + AB'C'D' + A'B'CD' + A'CD gives minterms m(0, 2, 3, 7, 8, 10).
  On a 4-variable K-Map, the 4 corners (m0, m2, m8, m10) give B'D' and the vertical pair (m3, m7) gives A'CD -> Minimal SOP is F = B'D' + A'CD (NOT A'CD'!).
  Using Double Negation + De Morgan's Law, the NAND-only form is F = ((B'D')' · (A'CD)')'.
memoryHook: "4 K-Map corners always collapse to B'D' (B=0, D=0); pair (0011, 0111) has C=1 AND D=1 so it's A'CD — then double-bar + De Morgan turns SOP straight into 2-level NAND-NAND!"
tags:
  - k-map
  - boolean-algebra
  - nand-implementation
  - digital-logic
---

## Problem Statement

Simplify the following 4-variable Boolean function using a **Karnaugh Map (K-Map)** and implement the minimized expression using **only NAND gates**:

$$F(A, B, C, D) = \overline{A}\,\overline{B}\,\overline{C}\,\overline{D} + A\overline{B}C\overline{D} + A\overline{B}\,\overline{C}\,\overline{D} + \overline{A}\,\overline{B}C\overline{D} + \overline{A}CD$$

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is programming a 4-switch vault alarm (`A, B, C, D`) with a messy list of 5 long alarm rules. If he wires all 5 rules directly, he'll waste a whole box of mixed chips!

Instead, he lays all 16 switch combinations on a **4×4 checkerboard grid** and puts a `1` on every winning tile. Immediately two super-clean patterns jump out:
1. All **4 outer corners** of the checkerboard have `1`s — wrapping around like a globe, all 4 corners share one tiny rule: **"B is OFF and D is OFF"**!
2. Two neighboring tiles sitting right on top of each other (`m3` and `m7`) share one tiny rule: **"A is OFF, C is ON, and D is ON"**!

Finally, Rahim wants to build the entire circuit using **only one single chip type (NAND)** — and a neat 2-step algebraic mirror trick ("flip twice") converts ANY two-step `AND -> OR` circuit directly into an identical two-step **`NAND -> NAND`** circuit!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| 4×4 wrap-around checkerboard grid | **4-Variable Karnaugh Map (K-Map)** in Gray Code (`00, 01, 11, 10`) |
| 4 outer corners (`m0, m2, m8, m10`) | **Wrap-Around Quad -> $\overline{B}\,\overline{D}$** |
| Vertical pair (`m3, m7`) | **Adjacent Pair -> $\overline{A}CD$** |
| Mirror trick ("double negation") converting `AND-OR` to `NAND-NAND` | **De Morgan's Law:** $X + Y = \overline{\overline{X} \cdot \overline{Y}}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Convert All Product Terms to Standard Minterms
- $\overline{A}\,\overline{B}\,\overline{C}\,\overline{D} \to 0000 = \mathbf{m_0}$
- $\overline{A}\,\overline{B}C\overline{D} \to 0010 = \mathbf{m_2}$
- $A\overline{B}\,\overline{C}\,\overline{D} \to 1000 = \mathbf{m_8}$
- $A\overline{B}C\overline{D} \to 1010 = \mathbf{m_{10}}$
- $\overline{A}CD = \overline{A}(B + \overline{B})CD = \overline{A}\,\overline{B}CD + \overline{A}BCD \to 0011, 0111 = \mathbf{m_3, m_7}$

So $F(A, B, C, D) = \sum m(0, 2, 3, 7, 8, 10)$.

### Step 2: Plot & Group on the 4-Variable K-Map
```text
           CD
       00   01   11   10
     +----+----+----+----+
  00 | 1* | 0  | 1# | 1* |   (m0, m1, m3, m2)
     +----+----+----+----+
  01 | 0  | 0  | 1# | 0  |   (m4, m5, m7, m6)
AB   +----+----+----+----+
  11 | 0  | 0  | 0  | 0  |   (m12, m13, m15, m14)
     +----+----+----+----+
  10 | 1* | 0  | 0  | 1* |   (m8, m9, m11, m10)
     +----+----+----+----+
```
- **Quad (`*` = 4 corners `m0, m2, m8, m10`):** Across rows `00` & `10`, $B = 0$ stays constant (`A` cancels). Across cols `00` & `10`, $D = 0$ stays constant (`C` cancels). Term = **$\overline{B}\,\overline{D}$**.
- **Pair (`#` = vertical `m3, m7`):** Across rows `00` & `01`, $A = 0$ stays constant (`B` cancels). In column `11`, $C = 1$ and $D = 1$. Term = **$\overline{A}CD$**.

**Exact Minimal SOP Expression:**
$$F = \overline{B}\,\overline{D} + \overline{A}CD$$

### Step 3: Verify Every Minterm Independently
- `m0 (0000)`: $\overline{B}\overline{D} = 1 \implies F = 1$ (check!)
- `m2 (0010)`: $\overline{B}\overline{D} = 1 \implies F = 1$ (check!)
- `m3 (0011)`: $\overline{A}CD = 1 \implies F = 1$ (check!)
- `m7 (0111)`: $\overline{A}CD = 1 \implies F = 1$ (check!)
- `m8 (1000)`: $\overline{B}\overline{D} = 1 \implies F = 1$ (check!)
- `m10 (1010)`: $\overline{B}\overline{D} = 1 \implies F = 1$ (check!)
- Spot check `m6 (0110)`: $\overline{B}\overline{D} = 0$, $\overline{A}CD = 0 \implies F = 0$ (check! Notice why the wrong term $\overline{A}C\overline{D}$ would have wrongly given `1` for `m6` and `0` for `m3, m7`!).

### Step 4: Convert to NAND-Only Form & Draw Circuit
Apply double negation and De Morgan's Law:
$$F = \overline{\overline{\overline{B}\,\overline{D} + \overline{A}CD}} = \overline{\bigl(\overline{\overline{B}\,\overline{D}}\bigr) \cdot \bigl(\overline{\overline{A}CD}\bigr)}$$

```text
B --+-[NAND]--- B' --\
    +-/               [NAND]--- (B'D')' --\
D --+-[NAND]--- D' --/                     \
    +-/                                     [NAND]---> F = B'D' + A'CD
A --+-[NAND]--- A' --\                     /
    +-/               [3-in NAND]-(A'CD)'-/
C -------------------/
D ------------------/
```
*(Total: 3 tied-input NAND inverters for $A', B', D'$, 2 first-level NANDs, and 1 output NAND = **6 NAND gates** if complemented inputs aren't directly available, or **3 NAND gates** if $A', B', D'$ are given.)*

### Why This Works & Why Not
- **Why EVERY 2-level SOP (`AND -> OR`) maps 1-to-1 to `NAND -> NAND`:** Putting inverting bubbles on the outputs of the first-level ANDs (turning them into NANDs) and on the inputs of the final OR (turning it into a NAND by De Morgan) cancels the two bubbles on every wire!

## 4. Written Exam Blueprint & Common Traps

1. **Expand any partial term (`A'CD`) into full minterms (`m3, m7`) first** before plotting the K-Map.
2. **Double-check column `11` is `CD` (NOT `CD'`)!** Writing `A'CD'` instead of `A'CD` is a lethal typo!
3. **Never stop at SOP** when the prompt asks for **NAND-only** — always write the double-negation De Morgan formula and draw the `NAND -> NAND` diagram!
