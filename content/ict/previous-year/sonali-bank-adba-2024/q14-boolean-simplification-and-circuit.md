---
id: sb-adba-2024-q14
title: Boolean Logic Circuit & Evaluation of Q = C' + A'B + (BC)'(B + C)' at (0, 0, 1)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra Simplification, De Morgan's Law & Logic Gates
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
quickSummary: "1. Apply De Morgan's Law to BOTH full overbars: (BC)' = B' + C' and (B + C)' = B'C', so (BC)'(B + C)' = (B' + C')(B'C') = B'C' + B'C' = B'C'.\n2. Absorb B'C' into C': Q = C' + A'B + B'C' = C'(1 + B') + A'B = C' + A'B (needs just 2 NOTs, 1 AND, 1 OR).\n3. At (A, B, C) = (0, 0, 1): C' = 0 and A'B = 1*0 = 0 -> Q = 0."
memoryHook: "Break both continuous overbars with De Morgan's Law: (BC)'(B + C)' collapses to B'C', which immediately gets swallowed by C' via Absorption (C' + B'C' = C'), leaving Q = C' + A'B = 0 at (0, 0, 1)."
version: 2
tags:
  - digital-logic
  - boolean-algebra
  - de-morgan
  - absorption-law
  - sonali-bank
  - written
---

## Problem Statement

Simplify and draw the logic circuit for the Boolean expression:

$$Q = \overline{C} + \overline{A}B + \overline{BC}(\overline{B + C})$$

and evaluate the output $Q$ for input $(A, B, C) = (0, 0, 1)$.

## Story Analogy: The Redundant Backup Alarm

Think of $Q$ as a **factory alarm with 3 trigger wires** connected to one bell (`OR`):
- **Wire 1 ($\overline{C}$):** Rings whenever **Switch C is OFF** (`0`).
- **Wire 2 ($\overline{A}B$):** Rings whenever **Switch A is OFF** (`0`) AND **Switch B is ON** (`1`).
- **Wire 3 ($\overline{BC}(\overline{B + C})$):** Requires *not both B & C on* AND *both B & C OFF* -- which simply means **both B and C must be OFF** ($\overline{B}\overline{C}$)!

Notice the funny trick: whenever **both B and C are OFF**, **C is already OFF**, so **Wire 1 ($\overline{C}$) is ALREADY ringing the bell!** Wire 3 never adds anything new -- you can snip it away completely, leaving just **$Q = \overline{C} + \overline{A}B$**!

At $(A, B, C) = (0, 0, 1)$, Switch C is ON (`1`, so Wire 1 is quiet) and Switch B is OFF (`0`, so Wire 2 is quiet) -> the bell stays silent: **$Q = 0$**.

## Step-by-Step Verified Algebraic Simplification

Start with the given expression:

$$Q = \overline{C} + \overline{A}B + \overline{BC}(\overline{B + C})$$

1. **Apply De Morgan's Law to both full overbars:**
   - $\overline{BC} = \overline{B} + \overline{C}$
   - $\overline{B + C} = \overline{B} \cdot \overline{C}$

   Substitute into $Q$:

$$Q = \overline{C} + \overline{A}B + (\overline{B} + \overline{C})(\overline{B}\cdot\overline{C})$$

2. **Expand the product:**

$$(\overline{B} + \overline{C})(\overline{B}\cdot\overline{C}) = \overline{B}\overline{B}\overline{C} + \overline{B}\overline{C}\overline{C}$$

   Using the Idempotent Law ($\overline{B}\overline{B} = \overline{B}$ and $\overline{C}\overline{C} = \overline{C}$):

$$= \overline{B}\overline{C} + \overline{B}\overline{C} = \overline{B}\overline{C}$$

3. **Substitute back and apply Absorption ($X + XY = X$):**

$$Q = \overline{C} + \overline{A}B + \overline{B}\overline{C} = \overline{C}(1 + \overline{B}) + \overline{A}B$$

   Since $1 + \overline{B} = 1$:

$$Q = \overline{C} \cdot 1 + \overline{A}B = \mathbf{\overline{C} + \overline{A}B}$$

## Direct Verification at $(A, B, C) = (0, 0, 1)$

Cross-check BOTH the original expression and the simplified expression:

- **Original expression:**
  - $\overline{C} = \overline{1} = 0$
  - $\overline{A}B = \overline{0} \cdot 0 = 1 \cdot 0 = 0$
  - $\overline{BC} = \overline{0 \cdot 1} = \overline{0} = 1$
  - $\overline{B + C} = \overline{0 + 1} = \overline{1} = 0$
  - $\overline{BC}(\overline{B + C}) = 1 \cdot 0 = 0$
  - $Q = 0 + 0 + 0 = \mathbf{0}$
- **Simplified expression ($Q = \overline{C} + \overline{A}B$):**
  - $Q = \overline{1} + (\overline{0} \cdot 0) = 0 + (1 \cdot 0) = \mathbf{0}$ (Exact match!)

| $A$ | $B$ | $C$ | $\overline{A}$ | $\overline{C}$ | $\overline{A}B$ | $Q = \overline{C} + \overline{A}B$ |
|---|---|---|---|---|---|---|
| `0` | `0` | `1` | `1` | `0` | `0` | **`0`** |

## Simplified Logic Circuit Diagram ($Q = \overline{C} + \overline{A}B$)

Gates required: **2 NOT gates**, **1 2-input AND gate**, and **1 2-input OR gate**.

```text
A ---[ NOT ]---+
       (A')    |
               +---[ AND ]---+
B -------------+    (A'B)    |
                             +---[ OR ]---> Q = C' + A'B
                             |
C ---[ NOT ]-----------------+
       (C')
```

## Exam Tips & Common Traps

- **Watch Continuous Overbars Carefully:** A single long bar over $\overline{BC}$ is a **NAND** ($\overline{B} + \overline{C}$), completely different from $\overline{B}C$ (bar only on $B$). Likewise, $\overline{B + C}$ is a **NOR** ($\overline{B}\overline{C}$), NOT $\overline{B} + \overline{C}$.
- **Fast Intuition Shortcut for $\overline{BC}(\overline{B + C})$:** Whenever $\overline{B + C} = 1$, *both* $B$ and $C$ are `0`, which automatically guarantees $BC = 0 \implies \overline{BC} = 1$. Therefore, $\overline{BC}$ is redundant next to $\overline{B + C}$, so the product collapses immediately to $\overline{B + C} = \overline{B}\overline{C}$!
