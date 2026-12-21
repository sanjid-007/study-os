---
id: cb-ame-2024-q8
title: Boolean Logic Circuit & Evaluation of Q = A'B + BC(B + C)' at (1, 0, 1)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra, De Morgan's Law & Gate-Level Circuits
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 8
hasErrata: false
inMistakeVault: true
quickSummary: "1. Draw the direct circuit: 1 NOT (A'), 1 AND (A'B), 1 NOR ((B+C)'), 1 3-input AND (BC(B+C)'), feeding 1 final OR gate.\n2. At (A, B, C) = (1, 0, 1): A'B = 0*0 = 0 and BC(B+C)' = 0*0 = 0, so Q = 0.\n3. Fast check: By De Morgan's Law, BC(B+C)' = BC(B'C') = 0 for ALL inputs, so Q always equals A'B."
memoryHook: "Build the circuit directly from two alarm branches -- A'B and BC * NOR(B, C) -- feeding one OR gate, and check your math in 2 seconds by remembering BC(B + C)' always cancels to 0 by De Morgan's Law, leaving Q = A'B = 0 at (1, 0, 1)."
version: 3
tags:
  - digital-logic
  - boolean-algebra
  - logic-gates
  - de-morgan
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Draw the logic circuit for the Boolean expression:

$$Q = \overline{A}B + BC(\overline{B + C})$$

and evaluate $Q$ for input $(A, B, C) = (1, 0, 1)$.

## Story Analogy: The Two-Path Security Alarm

Think of $Q$ as a **security alarm with two parallel trigger paths** joined by an `OR` gate (`+`) -- if **either** path outputs `1`, the alarm rings:

- **Path 1 ($\overline{A}B$):** Rings only if **Switch A is OFF (`0`)** AND **Switch B is ON (`1`)**.
- **Path 2 ($BC(\overline{B + C})$):** Rings only if **B and C are BOTH ON (`1`)** AND **neither B nor C is ON (`0`)** at the exact same instant -- which is logically **impossible** (this branch is always `0`)!

## Logic Circuit Diagram for $Q = \overline{A}B + BC(\overline{B + C})$

**Gates required (direct unsimplified form):**
- **1 NOT gate:** converts $A \to \overline{A}$
- **1 2-input AND gate:** computes $\overline{A}B$
- **1 NOR gate** *(or OR + NOT)*: computes $\overline{B + C}$
- **1 3-input AND gate** *(or two 2-input ANDs)*: computes $BC(\overline{B + C})$
- **1 OR gate:** combines both paths to produce $Q$

```text
A ---[ NOT ]---+
       (A')    |
               +---[ AND ]-------------------------------+
B -------------+    (A'B)                                |
                                                         |
B -------------------------------+                       +---[ OR ]---> Q
                                 |                       |
B ---+                           +---[ 3-input AND ]-----+
     +---[ NOR ]----(B + C)'-----+     BC(B + C)'
C ---+                           |
                                 |
C -------------------------------+
```

*(Exam drawing tip: Draw 3 vertical input rails for $A$, $B$, and $C$ on the far left of your answer sheet and tap wires off them into each gate so no lines look tangled.)*

## Step-by-Step Evaluation at $(A, B, C) = (1, 0, 1)$

Substitute $A = 1$, $B = 0$, $C = 1$ into $Q = \overline{A}B + BC(\overline{B + C})$:

1. **First term ($\overline{A}B$):**
   - $\overline{A} = \overline{1} = 0$
   - $\overline{A}B = 0 \cdot 0 = \mathbf{0}$
2. **Second term ($BC(\overline{B + C})$):**
   - $B + C = 0 + 1 = 1$
   - $\overline{B + C} = \overline{1} = 0$
   - $B \cdot C = 0 \cdot 1 = 0$
   - $BC(\overline{B + C}) = 0 \cdot 0 = \mathbf{0}$
3. **Final Output ($Q$):**

$$Q = 0 + 0 = \mathbf{0}$$

| $A$ | $B$ | $C$ | $\overline{A}$ | $\overline{A}B$ | $BC$ | $B + C$ | $\overline{B + C}$ | $BC(\overline{B + C})$ | $Q$ |
|---|---|---|---|---|---|---|---|---|---|
| `1` | `0` | `1` | `0` | `0` | `0` | `1` | `0` | `0` | **`0`** |

## Written Exam Angle (How to Score Full Marks)

- **Draw the unsimplified circuit first:** Unless the prompt explicitly says *"Simplify and draw"*, examiners grade your diagram directly against the given expression $Q = \overline{A}B + BC(\overline{B + C})$.
- **Bonus verification line:** Show the 3-step substitution to reach $Q = 0$, then add a 1-line check (*"Note: By De Morgan's Law, $BC(\overline{B+C}) = 0$, so $Q$ always simplifies to $\overline{A}B$."*) to lock in full marks.

## Exam-Ready Facts & Common MCQ Traps

- **The Hidden De Morgan Shortcut (2-Second MCQ Saver):**

$$BC(\overline{B + C}) = BC(\overline{B} \cdot \overline{C}) = (B \cdot \overline{B})(C \cdot \overline{C}) = 0 \cdot 0 = 0$$

  So for **every** input triple $(A, B, C)$, the entire formula collapses to:

$$Q = \overline{A}B + 0 = \mathbf{\overline{A}B}$$

  Double-check at $(1, 0, 1)$: $\overline{1} \cdot 0 = 0$. If an MCQ instead asks for $(0, 1, 1)$, you can answer instantly: $\overline{0} \cdot 1 = 1$.
- **MCQ Trap #1 (Operator Precedence):** Always follow **Parentheses -> NOT -> AND -> OR** -- never combine terms across `+` before evaluating the bar over $(\overline{B+C})$.
- **MCQ Trap #2 (NOR vs. Inverted Inputs):** $\overline{B + C}$ is a **NOR** gate (equal to $\overline{B} \cdot \overline{C}$), **NOT** $\overline{B} + \overline{C}$.
- **MCQ Trap #3 (Check for an Outer Bar):** Always verify whether a top-level bar covers the entire sum (which would turn the final `OR` into a `NOR` and flip `0` to `1`). Here there is no outer bar.
