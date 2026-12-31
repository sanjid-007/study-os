---
id: egcb-2023-q3
title: Boolean Algebra Simplification of Y = A·B + (A·B)'
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra Laws (Complement Law)
category: previous-year
itemType: written
difficulty: easy
examSlug: egcb-sde-ict-2023
examInstitute: EGCB
examPost: Sub-Divisional Engineer (ICT)
examYear: 2023
examDate: "2023-01-28"
examAuthority: BUET
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  By the Boolean Complement Law (X + X' = 1), letting X = A·B immediately gives Y = A·B + (A·B)' = 1 for ALL possible values of A and B.
  Never misapply De Morgan's Law to change "+" into "·" unless there is an outer overbar covering the entire sum!
memoryHook: "Something OR Not-Something (X + X') is ALWAYS TRUE (1) — like saying 'Either it is raining right now, OR it is NOT raining right now!'"
tags:
  - boolean-algebra
  - digital-logic
  - complement-law
  - demorgans-law
---

## Problem Statement

Simplify the Boolean expression:
$$Y = A \cdot B + \overline{A \cdot B}$$

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim makes a bet with his friend Karim about the weather outside right now:

*"Karim, I promise you that at this exact second, **EITHER** both the sun is shining AND the sky is blue, **OR** it is NOT the case that both the sun is shining AND the sky is blue!"*

Karim laughs right away — **Rahim wins that bet 100% of the time, no matter what the weather is!**
- If both conditions are TRUE (`1`), the first half of his sentence is TRUE -> he wins (`1`).
- If either or both conditions are FALSE (`0`), the second half ("NOT both") is TRUE -> he STILL wins (`1`).

Whenever you take **any** statement $X$ and join it with its exact opposite $\overline{X}$ using **OR**, the result is ALWAYS TRUE (`1`)!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| "Sun is shining AND sky is blue" | Composite Boolean term $X = A \cdot B$ |
| "NOT (both sun shining and sky blue)" | Its exact complement $\overline{X} = \overline{A \cdot B}$ |
| "Either $X$ OR NOT-$X$" | **$X + \overline{X}$** |
| Always winning the bet regardless of weather | **Complement Law: $X + \overline{X} = 1$** (Tautology) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Direct Complement Law (1 Line)
Let $X = A \cdot B$. Then:
$$Y = A \cdot B + \overline{A \cdot B} = X + \overline{X} = \mathbf{1}$$

### Method 2: De Morgan's Law + Distributive / Absorption Verification
Apply De Morgan's Law ONLY to the barred term $\overline{A \cdot B} = \overline{A} + \overline{B}$:
$$Y = AB + \overline{A} + \overline{B}$$
Group $AB + \overline{A}$ using the Redundancy / Absorption identity ($\overline{A} + AB = \overline{A} + B$):
$$Y = (\overline{A} + B) + \overline{B} = \overline{A} + (B + \overline{B}) = \overline{A} + 1 = \mathbf{1}$$

### Method 3: Exhaustive Truth Table Proof
| $A$ | $B$ | $A \cdot B$ | $\overline{A \cdot B}$ | $Y = A \cdot B + \overline{A \cdot B}$ |
| :---: | :---: | :---: | :---: | :---: |
| `0` | `0` | `0` | `1` | **`1`** |
| `0` | `1` | `0` | `1` | **`1`** |
| `1` | `0` | `0` | `1` | **`1`** |
| `1` | `1` | `1` | `0` | **`1`** |

Every single row outputs **`1`**, confirming $Y = 1$ identically!

### Why This Works & Why Not
- **Why $Y$ is NOT $\overline{A} + \overline{B}$ or $\overline{A}B$:** Notice the overbar sits ONLY over the second term $\overline{A \cdot B}$, NOT over the entire expression. A huge algebra mistake is dropping a double-bar or flipping the middle `+` sign when no bar sits over the `+`!
- **Hardware meaning:** This entire expression needs **zero logic gates** — it can just be wired straight to logic HIGH ($+V_{CC}$ / `1`)!

## 4. Written Exam Blueprint & Common Traps

1. **Write the 2-line proof cleanly:** Let $X = A \cdot B \implies Y = X + \overline{X} = \mathbf{1}$ (by the Complement Law).
2. **Add the 4-row truth table** if extra marks are offered — takes 15 seconds and guarantees 100% credit.
3. **Classic Trap:** Misapplying De Morgan's Law to the middle `+` sign (turning `A·B + (A·B)'` into `(AB)·(AB)' = 0` or `A'B'`). Remember: De Morgan ONLY splits a bar that sits directly OVER an operator!
