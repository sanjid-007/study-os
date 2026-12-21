---
id: bcs45-cse-q20d
title: Complete Truth Table of (A XOR B) OR (NOT A) OR (NOT C)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Propositional Logic, Truth Tables & Boolean Equivalence
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 8
hasErrata: false
inMistakeVault: true
quickSummary: "1. Evaluate all 8 rows of F = (A XOR B) OR (NOT A) OR (NOT C): F is False (0) ONLY when A = T, B = T, C = T (1, 1, 1), and True (1) for all other 7 rows!\n2. Why? An OR expression is False ONLY if ALL three terms are simultaneously False: NOT A = F (so A = T), NOT C = F (so C = T), and A XOR B = F (so B = A = T).\n3. Algebraic shortcut: (A XOR B) + A' + C' simplifies cleanly to A' + B' + C' = (ABC)' -- a 3-input NAND!"
memoryHook: "An OR of three safety switches fails ONLY when every single switch is OFF: A = T kills NOT A, C = T kills NOT C, and B = T matches A to kill A XOR B -- so ONLY (T, T, T) outputs False!"
version: 1
tags:
  - digital-logic
  - truth-table
  - propositional-logic
  - xor
  - de-morgan
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Determine the truth table of:

$$(A \oplus B) \lor (\neg A) \lor (\neg C)$$

## Story Analogy: Three Emergency Door Releases

Imagine an auditorium exit door wired with **three parallel `OR` release triggers** — if **even ONE** trigger fires (`True`), the door pops open (`True`). The door stays **locked (`False`)** *only* if all three triggers fail simultaneously:

1. **Trigger 1 (`NOT A`):** Fails only when **$A = \text{True}$**.
2. **Trigger 2 (`NOT C`):** Fails only when **$C = \text{True}$**.
3. **Trigger 3 (`A XOR B`):** Fires whenever $A$ and $B$ *differ*, so it fails only when **$B$ matches $A$** -> since $A = \text{True}$, we must also have **$B = \text{True}$**!

Therefore, out of all $2^3 = 8$ rows, **ONLY the single row $(A, B, C) = (T, T, T)$ outputs `False` (`0`)** — every other 7 rows output **`True` (`1`)**!

## Complete Verified Truth Table

Let $X = A \oplus B$ and $F = (A \oplus B) \lor (\neg A) \lor (\neg C)$:

| Row | $A$ | $B$ | $C$ | $X = A \oplus B$ | $\neg A$ | $\neg C$ | $F = X \lor (\neg A) \lor (\neg C)$ |
|---|---|---|---|---|---|---|---|
| 1 | `T` (`1`) | `T` (`1`) | `T` (`1`) | `F` (`0`) | `F` (`0`) | `F` (`0`) | **`F` (`0`)** |
| 2 | `T` (`1`) | `T` (`1`) | `F` (`0`) | `F` (`0`) | `F` (`0`) | `T` (`1`) | **`T` (`1`)** |
| 3 | `T` (`1`) | `F` (`0`) | `T` (`1`) | `T` (`1`) | `F` (`0`) | `F` (`0`) | **`T` (`1`)** |
| 4 | `T` (`1`) | `F` (`0`) | `F` (`0`) | `T` (`1`) | `F` (`0`) | `T` (`1`) | **`T` (`1`)** |
| 5 | `F` (`0`) | `T` (`1`) | `T` (`1`) | `T` (`1`) | `T` (`1`) | `F` (`0`) | **`T` (`1`)** |
| 6 | `F` (`0`) | `T` (`1`) | `F` (`0`) | `T` (`1`) | `T` (`1`) | `T` (`1`) | **`T` (`1`)** |
| 7 | `F` (`0`) | `F` (`0`) | `T` (`1`) | `F` (`0`) | `T` (`1`) | `F` (`0`) | **`T` (`1`)** |
| 8 | `F` (`0`) | `F` (`0`) | `F` (`0`) | `F` (`0`) | `T` (`1`) | `T` (`1`) | **`T` (`1`)** |

## 2-Second Algebraic Proof (Why It Equals a 3-Input NAND)

Expand $A \oplus B = A'B + AB'$ and apply Boolean algebra laws:

$$\begin{aligned}
F &= (A'B + AB') + A' + C' \\
  &= (A' + A'B) + AB' + C' && \text{(Commutative \& Associative)} \\
  &= A' + AB' + C' && \text{(Absorption: } A' + A'B = A'\text{)} \\
  &= (A' + A)(A' + B') + C' && \text{(Distributive Law)} \\
  &= 1 \cdot (A' + B') + C' && \text{(Complement: } A' + A = 1\text{)} \\
  &= A' + B' + C' \\
  &= \overline{A \cdot B \cdot C} && \text{(De Morgan's Law = 3-input NAND!)}
\end{aligned}$$

Because $\overline{A \cdot B \cdot C}$ is `0` (`False`) if and only if $A = B = C = 1$ (`T, T, T`), the formula is **satisfiable (contingency)** — neither a tautology nor a contradiction!

## Written Exam Angle (How to Score Full Marks)

- **Show intermediate columns cleanly:** Include columns for $A \oplus B$, $\neg A$, and $\neg C$ before the final column so the examiner can trace every row instantly.
- **Double-check Row 1 (`T, T, T`) before moving on:** `T XOR T` is **`F`** (same inputs -> `0`), `NOT T` is **`F`**, `NOT T` is **`F`**, and `F OR F OR F` is **`F`**. Never carelessly write `T` all the way down the final column!

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Is It a Tautology?):** NO! Many students glance at 7 `T`s and guess *"Tautology"*. Because Row `(T, T, T)` evaluates to **`F`**, the formula is a **Contingency** (satisfiable, not valid/tautology).
- **MCQ Trap #2 (XOR Truth Rule):** Remember **XOR = "Strictly Different"**: `T XOR T = F` and `F XOR F = F`; only `(T, F)` and `(F, T)` give `T`.
- **MCQ Trap #3 (Instant Falsification Method):** For any OR-of-terms formula, find the assignment that makes **every term False** first — that pinpoints every `0` row in under 5 seconds!
