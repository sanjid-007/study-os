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
sourcePage: Compact IT p.307
hasErrata: true
errataNote: "Major errata on p.307: The printed question asks for Q = A'B + BC(B+C)' (with NO overall bar), whose true output at (A,B,C)=(1,0,1) is Q = 0. However, the book's circuit draws a final NOR gate and its truth table adds an unrequested full-expression overbar Q = (A'B + BC(B+C)')' to output 1. Additionally, the book's circuit omits the NOT gate on input A into the first AND gate."
inMistakeVault: true
memoryHook: "By De Morgan's Law, BC(B + C)' = BC(B'C') = 0 identically for ALL inputs! So Q = A'B + BC(B + C)' simplifies directly to A'B, giving Q = 0 at (1, 0, 1) -- NOT 1."
version: 1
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

## Step-by-Step Evaluation at $(A, B, C) = (1, 0, 1)$

| $A$ | $B$ | $C$ | $\overline{A}$ | $\overline{A}B$ | $BC$ | $B + C$ | $\overline{B + C}$ | $BC(\overline{B + C})$ | $Q = \overline{A}B + BC(\overline{B + C})$ |
|---|---|---|---|---|---|---|---|---|---|
| `1` | `0` | `1` | `0` | `0` | `0` | `1` | `0` | `0` | **`0`** |

### Algebraic Verification (Sanity Check)

Applying **De Morgan's Law** to the second term:

$$BC(\overline{B + C}) = BC(\overline{B}\,\overline{C}) = (B\overline{B})(C\overline{C}) = 0 \cdot 0 = 0$$

Therefore, for **all** inputs $(A, B, C)$:

$$Q = \overline{A}B + 0 = \overline{A}B$$

Plugging in $(A, B, C) = (1, 0, 1)$:

$$Q = \overline{1} \cdot 0 = 0 \cdot 0 = 0$$

*(Note: Only if the original exam sheet actually had a full top overbar $\overline{\overline{A}B + BC(\overline{B + C})}$ would the final gate be a NOR gate giving $Q = \overline{0} = 1$. Always inspect overbars carefully on the exam paper!)*

## Unsimplified Gate-Level Logic Circuit (Direct From Expression)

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
- `1` **NOT** gate to produce $\overline{A}$
- `1` **NOR** gate (or OR + NOT) to produce $\overline{B + C}$
- `3` **AND** gates producing $\overline{A}B$, $BC$, and $BC(\overline{B + C})$
- `1` **OR** gate combining $\overline{A}B$ and $BC(\overline{B + C})$ into $Q$
