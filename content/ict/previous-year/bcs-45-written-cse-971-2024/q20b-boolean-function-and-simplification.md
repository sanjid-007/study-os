---
id: bcs45-cse-q20b
title: Boolean Function & Simplification of F = A'B'C + A'BC + AB'
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra Laws, Minimization & K-Map Verification
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Boolean function maps binary input variables (0 or 1) to a single binary output using Boolean operators (AND, OR, NOT) and constants.\n2. Factor A'C out of the first two terms: F = A'C(B' + B) + AB' = A'C(1) + AB' = A'C + AB'.\n3. K-map check confirms A'C + AB' is already minimal (2 essential prime implicants covering minterms m1, m3, m4, m5)."
memoryHook: "If the room alarm rings whenever A is OFF and C is ON regardless of whether B is OFF or ON (A'B'C + A'BC), B does not matter -- drop B to get A'C + AB'."
version: 1
tags:
  - digital-logic
  - boolean-algebra
  - simplification
  - k-map
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What is a Boolean function? How can we simplify the following Boolean function?

$$F = A'B'C + A'BC + AB'$$

## Story Analogy: Dropping the Useless Switch on a Door Lock

Imagine an office vault door controlled by three switches ($A, B, C$) with three opening rules:

- **Rule 1 ($A'B'C$):** Open if $A$ is OFF, $B$ is OFF, and $C$ is ON.
- **Rule 2 ($A'BC$):** Open if $A$ is OFF, $B$ is ON, and $C$ is ON.
- **Rule 3 ($AB'$):** Open if $A$ is ON and $B$ is OFF.

Look closely at Rules 1 and 2: whenever **$A$ is OFF and $C$ is ON**, the door opens if $B$ is OFF *and* it also opens if $B$ is ON! So Switch $B$ is completely irrelevant in that case — Rules 1 and 2 collapse into a single simpler rule: **$A'C$**. Combined with Rule 3, the whole vault needs just **two rules**: $A'C + AB'$.

## Part 1: What Is a Boolean Function?

A **Boolean function** is a mathematical expression formed from binary variables (each taking only values `0` or `1`), binary constants (`0`, `1`), and logical operators (**AND** $\cdot$, **OR** $+$, **NOT** $'$ or $\overline{\phantom{x}}$) that maps every combination of $n$ binary inputs to a single binary output:

$$F: \{0, 1\}^n \to \{0, 1\}$$

Every Boolean function can be represented in three equivalent ways:
1. An **algebraic expression** (e.g., $F = A'C + AB'$),
2. A **truth table** listing all $2^n$ input rows, or
3. A **digital logic gate circuit**.

Simplifying a Boolean function reduces the number of terms and literals, which directly lowers the **gate count, chip area, power consumption, and propagation delay** of the resulting hardware circuit.

## Part 2: Step-by-Step Algebraic Simplification

Given:
$$F = A'B'C + A'BC + AB'$$

| Step | Expression | Boolean Law Applied |
|---|---|---|
| 1 | $F = A'B'C + A'BC + AB'$ | Given expression |
| 2 | $F = A'C(B' + B) + AB'$ | **Distributive Law** (factor out $A'C$) |
| 3 | $F = A'C \cdot 1 + AB'$ | **Complement Law** ($B' + B = 1$) |
| 4 | $F = \mathbf{A'C + AB'}$ | **Identity Law** ($X \cdot 1 = X$) |

**Final Simplified Expression:**
$$F = A'C + AB'$$

## K-Map & Truth-Table Verification (Proving Minimality)

Expand $AB' = AB'(C' + C) = AB'C' + AB'C$, so the minterms of $F$ are $\sum m(1, 3, 4, 5)$:

```text
           BC
        00   01   11   10
      +----+----+----+----+
A = 0 |  0 |  1 |  1 |  0 |   <-- Group 1 (m1, m3) = A'C
      +----+----+----+----+
A = 1 |  1 |  1 |  0 |  0 |   <-- Group 2 (m4, m5) = AB'
      +----+----+----+----+
```

- **Group 1 (`m1, m3`):** Essential prime implicant covering `m3` -> $A'C$.
- **Group 2 (`m4, m5`):** Essential prime implicant covering `m4` -> $AB'$.
- Notice that `m1` and `m5` also form a vertical pair ($B'C$), which is the **redundant consensus term** — since `m1` and `m5` are already covered by the two essential groups, no further reduction is possible!

| $A$ | $B$ | $C$ | $A'B'C$ | $A'BC$ | $AB'$ | Original $F$ | Simplified $A'C + AB'$ |
|---|---|---|---|---|---|---|---|
| `0` | `0` | `0` | `0` | `0` | `0` | `0` | `0` |
| `0` | `0` | `1` | `1` | `0` | `0` | **`1`** | **`1`** |
| `0` | `1` | `0` | `0` | `0` | `0` | `0` | `0` |
| `0` | `1` | `1` | `0` | `1` | `0` | **`1`** | **`1`** |
| `1` | `0` | `0` | `0` | `0` | `1` | **`1`** | **`1`** |
| `1` | `0` | `1` | `0` | `0` | `1` | **`1`** | **`1`** |
| `1` | `1` | `0` | `0` | `0` | `0` | `0` | `0` |
| `1` | `1` | `1` | `0` | `0` | `0` | `0` | `0` |

## Written Exam Angle (How to Score Full Marks)

- **Name each Boolean law beside every algebraic step** (Distributive, Complement, Identity) — examiners award step marks for citing the laws, not just writing the final expression.
- **Bonus minimality check:** Sketching the tiny 2x4 K-map takes 15 seconds and proves conclusively that $A'C + AB'$ cannot be simplified further.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Redundant Consensus Term):** By the **Consensus Theorem** ($XY + X'Z + YZ = XY + X'Z$), adding $B'C$ to $A'C + AB'$ does NOT change the function, so $A'C + AB' + B'C$ is equivalent to $A'C + AB'$ — never include the redundant `B'C` group in a minimal SOP!
- **MCQ Trap #2 (Hardware Savings):** Original $F = A'B'C + A'BC + AB'$ needs **8 literals** and 3 product terms; simplified $F = A'C + AB'$ needs only **4 literals** and 2 product terms (cutting literal cost in half).
