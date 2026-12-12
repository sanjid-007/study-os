---
id: cb-ame-2024-q8
title: Boolean Logic Circuit & Evaluation of Q = A'B + BC(B + C)' at (1, 0, 1)
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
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
memoryHook: "By De Morgan's Law, BC(B + C)' = BC(B'C') = 0 identically for ALL inputs! So Q = A'B + BC(B + C)' collapses to A'B, giving Q = 0 at (1, 0, 1)."
version: 2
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

## Plain-English Intuition

Look at the second term, $BC(\overline{B + C})$:
- $BC$ is `1` **only** when BOTH $B$ and $C$ are `1`.
- $\overline{B + C}$ is `1` **only** when BOTH $B$ and $C$ are `0`.
- Can $B$ and $C$ be simultaneously `1` AND `0`? **Impossible!**

So that entire second term is **always `0`** no matter what values you plug in. The whole expression is just $\overline{A}B$ in disguise!

## Step-by-Step Evaluation at $(A, B, C) = (1, 0, 1)$

| $A$ | $B$ | $C$ | $\overline{A}$ | $\overline{A}B$ | $BC$ | $B + C$ | $\overline{B + C}$ | $BC(\overline{B + C})$ | $Q = \overline{A}B + BC(\overline{B + C})$ |
|---|---|---|---|---|---|---|---|---|---|
| `1` | `0` | `1` | `0` | `0` | `0` | `1` | `0` | `0` | **`0`** |

### Algebraic Proof (De Morgan's Law)

$$BC(\overline{B + C}) = BC(\overline{B}\,\overline{C}) = (B\overline{B})(C\overline{C}) = 0 \cdot 0 = 0$$

Therefore, for every possible input triple $(A, B, C)$:

$$Q = \overline{A}B + 0 = \overline{A}B$$

Substituting $(A, B, C) = (1, 0, 1)$:

$$Q = \overline{1} \cdot 0 = 0 \cdot 0 = 0$$

## Gate-Level Logic Circuit (Direct From Expression)

```
A ----|>o----+
             | [ AND ]--------------------\
B -----------+                             \
  |                                         +---> [ OR ] ----> Q = A'B + BC(B+C)'
  +----------+                             /
  |          | [ AND ]----+               /
C ----+------+            | [ AND ]------/
  |   |                   |
  |   +------+            |
  +----------+ [ NOR ]----+   (NOR(B, C) = (B + C)')
```

### Gate Count Breakdown
- `1` **NOT** gate on input $A$ to produce $\overline{A}$
- `1` **NOR** gate (or OR + NOT) on $B, C$ to produce $\overline{B + C}$
- `3` **AND** gates producing $\overline{A}B$, $BC$, and $BC(\overline{B + C})$
- `1` **OR** gate combining both product terms into $Q$

## Exam Tips & Common Traps

1. **Watch Every Overbar Carefully:** Check whether an expression ends in a top-level bar over the entire sum (which turns the final `OR` gate into a `NOR` gate and flips `0` -> `1`). Here there is NO outer bar, so the final gate is a standard `OR` gate.
2. **Never Forget the NOT Gate on $\overline{A}$:** Always draw an explicit inverter (or input bubble) on $A$ before feeding it into the first `AND` gate.
3. **Draw the Direct Circuit Unless Asked to Simplify:** If the prompt says *"Draw the logic circuit of the Boolean expression"* without saying *"minimize first"*, draw the unsimplified gate network directly from the formula and optionally note the De Morgan simplification ($\overline{A}B$) underneath.
