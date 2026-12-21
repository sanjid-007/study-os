---
id: sb-adba-2024-q14
title: Boolean Logic Circuit & Evaluation of Q = C' + A'B + B'C(B' + C') at (0, 0, 1)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra Simplification, Absorption & Logic Gates
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 14
hasErrata: false
inMistakeVault: true
quickSummary: "1. Expand the third term carefully: B'C(B' + C') = B'B'C + B'CC' = B'C + 0 = B'C (do NOT accidentally drop C's sign!).\n2. Simplify step by step using Absorption (X' + XY = X' + Y): Q = C' + A'B + B'C = C' + B' + A'B = C' + B' + A' = (ABC)' (a single 3-input NAND gate!).\n3. At (A, B, C) = (0, 0, 1): C' = 0, A'B = 0, and B'C(B' + C') = 1*1*(1 + 0) = 1 -> Q = 1."
memoryHook: "Expand B'C(B' + C') = B'C (never B'C'!), then absorb twice: C' + B'C + A'B collapses cleanly to A' + B' + C' = (ABC)' (a 3-input NAND gate), giving Q = 1 for EVERY input except (1, 1, 1)."
version: 1
tags:
  - digital-logic
  - boolean-algebra
  - absorption-law
  - nand-gate
  - sonali-bank
  - written
---

## Problem Statement

Simplify and draw the logic circuit for the Boolean expression:

$$Q = \overline{C} + \overline{A}B + \overline{B}C(\overline{B} + \overline{C})$$

and evaluate the output $Q$ for input $(A, B, C) = (0, 0, 1)$.

## Story Analogy: Three Fault Sensors Wired to One Alarm

Think of $Q$ as a **machine safety alarm** monitoring three switches $A$, $B$, and $C$:
- Even though the raw expression looks tangled with three branches, once you untangle the algebra, the alarm rings if **Switch A is OFF**, OR **Switch B is OFF**, OR **Switch C is OFF** ($\overline{A} + \overline{B} + \overline{C}$).
- In other words, the **only** combination that keeps the alarm quiet ($Q = 0$) is when **ALL THREE switches are ON**: $(A, B, C) = (1, 1, 1)$!
- Since our test input $(0, 0, 1)$ has both $A = 0$ and $B = 0$, the alarm immediately rings: **$Q = 1$**!

## Step-by-Step Verified Algebraic Simplification

Start with the given expression:

$$Q = \overline{C} + \overline{A}B + \overline{B}C(\overline{B} + \overline{C})$$

1. **Distribute the third term:**

$$\overline{B}C(\overline{B} + \overline{C}) = \overline{B}\overline{B}C + \overline{B}C\overline{C}$$

   Since $\overline{B}\overline{B} = \overline{B}$ (Idempotent Law) and $C\overline{C} = 0$ (Complement Law):

$$\overline{B}C(\overline{B} + \overline{C}) = \overline{B}C + 0 = \overline{B}C$$

2. **Substitute back into $Q$:**

$$Q = \overline{C} + \overline{A}B + \overline{B}C$$

3. **Apply the Redundancy / Absorption Law ($\overline{X} + XY = \overline{X} + Y$) on $\overline{C} + \overline{B}C$:**

$$\overline{C} + \overline{B}C = \overline{C} + \overline{B}$$

   So:

$$Q = \overline{C} + \overline{B} + \overline{A}B$$

4. **Apply Absorption a second time on $\overline{B} + \overline{A}B$:**

$$\overline{B} + \overline{A}B = \overline{B} + \overline{A}$$

5. **Final Simplified Expression (by De Morgan's Law):**

$$Q = \overline{A} + \overline{B} + \overline{C} = \overline{A \cdot B \cdot C}$$

## Direct Verification at $(A, B, C) = (0, 0, 1)$

Always cross-check BOTH the original unsimplified formula AND the simplified formula:

- **Original expression:**
  - $\overline{C} = \overline{1} = 0$
  - $\overline{A}B = \overline{0} \cdot 0 = 1 \cdot 0 = 0$
  - $\overline{B}C(\overline{B} + \overline{C}) = \overline{0} \cdot 1 \cdot (\overline{0} + \overline{1}) = 1 \cdot 1 \cdot (1 + 0) = \mathbf{1}$
  - $Q = 0 + 0 + 1 = \mathbf{1}$
- **Simplified expression ($\overline{A} + \overline{B} + \overline{C}$):**
  - $Q = \overline{0} + \overline{0} + \overline{1} = 1 + 1 + 0 = \mathbf{1}$ (Exact match!)

| $A$ | $B$ | $C$ | $\overline{C}$ | $\overline{A}B$ | $\overline{B}C(\overline{B}+\overline{C})$ | $Q$ |
|---|---|---|---|---|---|---|
| `0` | `0` | `1` | `0` | `0` | `1` | **`1`** |

## Simplified Logic Circuit Diagrams

**Option A — Basic Gates ($\overline{A} + \overline{B} + \overline{C}$):**

```text
A ---[ NOT ]---+
               |
B ---[ NOT ]---+---[ 3-input OR ]---> Q = A' + B' + C'
               |
C ---[ NOT ]---+
```

**Option B — Single Universal Gate ($\overline{ABC}$ = 1 NAND Gate):**

```text
A ---+
B ---+---[ 3-input NAND ]---> Q = (ABC)'
C ---+
```

## Exam Tips & Common Traps

- **Careful With Complement Multiplication:** $\overline{B}C \cdot \overline{B} = \overline{B}C$ (because $\overline{B}\cdot\overline{B} = \overline{B}$). Never accidentally write $\overline{B}\overline{C}$ -- flipping $C$ to $\overline{C}$ produces the completely wrong answer `0` at `(0, 0, 1)`.
- **Always Double-Check by Plugging Numbers Into the Original Formula:** Substituting `(0, 0, 1)` directly into the untouched question takes 5 seconds and catches any algebra slip immediately.
