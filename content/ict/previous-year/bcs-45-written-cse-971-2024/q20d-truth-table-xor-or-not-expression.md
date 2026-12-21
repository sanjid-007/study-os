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
quickSummary: "1. Evaluating all 8 rows of F = (A XOR B) OR (NOT A) OR (NOT C): F is False (0) ONLY when A=T, B=T, C=T (1,1,1), and True (1) for all other 7 rows!\n2. Why? An OR-chain is False ONLY when ALL three parts fail simultaneously: NOT A = F (A=T), NOT C = F (C=T), and A XOR B = F (B must match A = T).\n3. Algebraically, (A XOR B) + A' + C' simplifies to A' + B' + C' = (ABC)' -- a 3-input NAND (Contingency, NOT a tautology)."
memoryHook: "An auditorium door with three parallel release handles stays locked ONLY when every handle fails at once: A=T kills NOT A, C=T kills NOT C, and B=T matches A to kill A XOR B -- so ONLY (T, T, T) gives False!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an auditorium emergency exit door monitored by three safety guards standing at three corners of the hall: **Alice**, **Bilal**, and **Champa**. Every minute, each guard holds up either a **Green Flag (Yes)** or a **Red Flag (No)**, giving $2 \times 2 \times 2 = 8$ possible flag combinations across the three guards.

**Scene 1 -- Three Parallel Release Handles:**
The exit door is wired to **three completely independent release handles** sitting side by side. The door rule is wonderfully forgiving: if **even ONE** of the three handles pulls, the exit door springs wide **OPEN**! The ONLY way the exit door stays **LOCKED** is if **all three handles fail to pull at the exact same moment**.

Here is what makes each handle pull:
- **Handle 1 (The "Disagreement" Handle):** Pulls whenever Alice and Bilal wave **different** flag colors (one Green, one Red). If Alice and Bilal wave the *same* color, Handle 1 stays dead limp.
- **Handle 2 (The "Alice-is-Red" Handle):** Pulls whenever Alice waves a **Red Flag**. It stays limp ONLY when Alice waves **Green**.
- **Handle 3 (The "Champa-is-Red" Handle):** Pulls whenever Champa waves a **Red Flag**. It stays limp ONLY when Champa waves **Green**.

**Scene 2 -- Hunting Down Every Single Locked Case in 5 Seconds:**
Before filling out a big 8-row chart slowly, play detective and ask: *"Which flag combination keeps the exit door **LOCKED**?"* Remember, EVERY single handle must fail simultaneously!
1. To keep **Handle 2** limp, **Alice MUST wave Green**.
2. To keep **Handle 3** limp, **Champa MUST wave Green**.
3. To keep **Handle 1** limp, Bilal must agree with Alice -- and since Alice is already waving Green, **Bilal MUST ALSO wave Green**!

Stop and admire what just happened! Out of all 8 combinations in the entire universe, there is **ONLY ONE single combination** that keeps the door LOCKED: **(Alice = Green, Bilal = Green, Champa = Green)**! Change *any* single guard's flag to Red, and at least one handle instantly fires, swinging the door **OPEN**!

**Scene 3 -- Catching the Classic Careless Inspector Mistake:**
Imagine a rushed inspector testing 7 different combinations and watching the door pop OPEN seven times in a row. He casually scribbles *"Always Open!"* on his clipboard -- completely forgetting that when **all three guards wave Green**, Alice and Bilal *agree* (killing Handle 1), Alice is NOT Red (killing Handle 2), and Champa is NOT Red (killing Handle 3), leaving the door solidly **LOCKED**! Checking that single all-Green case catches the #1 trap immediately.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Three guards (Alice, Bilal, Champa) waving Green or Red | **Three Boolean / Propositional Variables ($A, B, C$):** Each takes `T`/`1` (Green) or `F`/`0` (Red), creating $2^3 = 8$ truth-table rows. |
| "If even ONE handle pulls, the door opens" | **Logical Disjunction (`OR`, $\lor$):** Outputs `T` (`1`) if at least one term is `T`; outputs `F` (`0`) ONLY when ALL terms are `F`. |
| **Handle 1:** Alice and Bilal wave *different* colors | **Exclusive-OR (`XOR`, $A \oplus B$):** `T` when $A \neq B$; **`F` when $A = B$** (so `T XOR T = F`!). |
| **Handle 2:** Alice waves Red | **Logical Negation (`NOT A`, $\neg A$ / $A'$):** Inverts $A$ (`T -> F`, `F -> T`). |
| **Handle 3:** Champa waves Red | **Logical Negation (`NOT C`, $\neg C$ / $C'$):** Inverts $C$ (`T -> F`, `F -> T`). |
| Locked ONLY when all three wave Green (`T, T, T`) | **3-Input NAND Equivalence ($\overline{A \cdot B \cdot C}$):** Outputs `0` iff $A = B = C = 1$, and `1` for the other 7 rows. |
| 7 OPEN rows + 1 LOCKED row (NOT always open!) | **Contingency (Satisfiable, Not a Tautology):** Has at least one `T` and at least one `F` row. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Verified 8-Row Truth Table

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

#### Spot-Checking the Two Most Tricky Rows
- **Row 1 (`A=T, B=T, C=T`):**
  - $A \oplus B = T \oplus T = \mathbf{F}$ (same inputs -> `0`)
  - $\neg A = \neg T = \mathbf{F}$
  - $\neg C = \neg T = \mathbf{F}$
  - $F = F \lor F \lor F = \mathbf{F}$ (`0`) -- the ONLY False row!
- **Row 7 (`A=F, B=F, C=T`):**
  - $A \oplus B = F \oplus F = F$, $\neg C = F$, **but** $\neg A = \neg F = \mathbf{T}$!
  - $F = F \lor T \lor F = \mathbf{T}$ (`1`).

### Independent Algebraic Proof (Proving It Collapses to a Single 3-Input NAND Gate!)

Rewrite $\oplus$ in standard Boolean form ($A \oplus B = A'B + AB'$), $\lor$ as $+$, and $\neg$ as $'$:

$$\begin{aligned}
F &= (A'B + AB') + A' + C' && \text{(Definition of XOR)} \\
  &= (A' + A'B) + AB' + C' && \text{(Commutative \& Associative Laws)} \\
  &= A' + AB' + C' && \text{(Absorption Law: } A' + A'B = A'\text{)} \\
  &= (A' + A)(A' + B') + C' && \text{(Distributive Law)} \\
  &= 1 \cdot (A' + B') + C' && \text{(Complement Law: } A' + A = 1\text{)} \\
  &= A' + B' + C' && \text{(Identity Law)} \\
  &= \overline{A \cdot B \cdot C} && \text{(De Morgan's Law = 3-input NAND!)}
\end{aligned}$$

Since $\overline{A \cdot B \cdot C} = 0$ if and only if $A \cdot B \cdot C = 1$ (meaning $A=1, B=1, C=1$), this confirms algebraically -- with zero room for human error -- that **Row `(T, T, T)` is `F` (`0`) and all other 7 rows are `T` (`1`)**!

### Why This Works & Why Not Other Approaches

- **Why the Falsification Shortcut + Algebraic Proof Beats Blind Row-by-Row Guessing:** Filling 8 rows mechanically under exam stress often leads to one flipped bit (especially forgetting `T XOR T = F` on Row 1). Solving "when are all OR terms simultaneously False?" takes 5 seconds and cross-checks your whole table!
- **Surprising Hardware Payoff:** Implementing $(A \oplus B) \lor (\neg A) \lor (\neg C)$ literally as written requires 1 XOR gate, 2 NOT gates, and a 3-input OR gate (4 gates). Proving equivalence to $\overline{A \cdot B \cdot C}$ replaces all 4 gates with **one single 3-input NAND gate**!

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks
1. **Include all 3 intermediate helper columns** ($A \oplus B$, $\neg A$, $\neg C$) right before the final output column so every single row is transparently verified.
2. **Order rows cleanly** (either `TTT -> FFF` or binary `000 -> 111`) and circle or bold the unique `F` (`0`) row `(T, T, T)`.
3. **Add the 4-line De Morgan verification** ($F = A' + B' + C' = \overline{ABC}$) underneath -- examiners love airtight verification!

### High-Yield Exam Traps to Avoid
- **Trap #1 (Confusing `XOR` With `OR` on Row 1):** `T OR T = T`, **but** `T XOR T = F`! Because `XOR` means *"strictly different"*, equal inputs `(T, T)` and `(F, F)` ALWAYS give `F` (`0`).
- **Trap #2 (Wrongly Calling It a Tautology):** Seeing seven `T`s tricks rushed students into marking *"Tautology"*. A tautology must be `T` on **ALL 8 rows**; because `(T, T, T)` is `F`, this formula is a **Contingency** (satisfiable, not valid).
- **Trap #3 (Operator Precedence):** Evaluate `NOT` ($\neg$) and parenthesized `XOR` ($\oplus$) *before* combining with `OR` ($\lor$).
