---
id: ntrca18-at-2024-q10
title: Simplify X = A'BC + AB'C + ABC' + ABC and Implement Using Only NAND and Only NOR Gates
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Simplification & Universal Gate Realization
itemType: written
category: previous-year
examSlug: ntrca-18-asst-teacher-ict-2024
examInstitute: 18th NTRCA
examPost: Assistant Teacher (ICT)
examYear: 2024
examDate: "2024-07-12"
questionOrder: 10
hasErrata: false
inMistakeVault: true
quickSummary: "1. Simplify X = A'BC + AB'C + ABC' + ABC by duplicating ABC (idempotent law: ABC = ABC + ABC + ABC) and factoring pairwise: X = BC(A'+A) + AC(B'+B) + AB(C'+C) = AB + BC + CA (the 3-input Majority / Full Adder Carry-Out function!).\n2. NAND-only implementation (4 NAND gates): Double-negate SOP -> X = ((AB)' . (BC)' . (CA)')' -- three 2-input NAND gates feeding one 3-input NAND gate.\n3. NOR-only implementation (4 NOR gates): Use the exact dual POS form X = (A+B)(B+C)(C+A), then double-negate -> X = ((A+B)' + (B+C)' + (C+A)')' -- three 2-input NOR gates feeding one 3-input NOR gate!"
memoryHook: "Three judges vote (A, B, C) and a proposal passes whenever AT LEAST TWO say Yes (Majority Vote = AB + BC + CA)! Beautifully, SOP and POS are perfect twins here, so it takes ONLY 4 NAND gates OR ONLY 4 NOR gates!"
version: 1
tags:
  - boolean-simplification
  - nand-implementation
  - nor-implementation
  - majority-function
  - digital-logic
  - ntrca
  - written
---

## Problem Statement

Simplify the Boolean equation:

$$X = \bar{A}BC + A\bar{B}C + AB\bar{C} + ABC$$

and implement the simplified expression using:
1. **Only `NAND` gates**, and
2. **Only `NOR` gates**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Three Judges Voting on a Talent Show.**
Imagine three judges — **Judge A**, **Judge B**, and **Judge C** — sitting behind buzzer buttons. A contestant advances to the finals if **at least 2 out of 3 judges** press YES! Look at the four exact winning combinations:
- Judge B and C say YES, A says NO ($\bar{A}BC$)
- Judge A and C say YES, B says NO ($A\bar{B}C$)
- Judge A and B say YES, C says NO ($AB\bar{C}$)
- All three judges A, B, and C say YES ($ABC$)

**Scene 2: The Smart Shortcut Every Producer Notices.**
Wait — do you really need four giant complicated rules to check if at least two judges pressed YES? Of course not! Just check if **ANY PAIR** of judges both pressed YES:
- Did **A & B** both press YES? *Instant win — who cares what C pressed!*
- Did **B & C** both press YES? *Instant win — who cares what A pressed!*
- Did **C & A** both press YES? *Instant win — who cares what B pressed!*

So those four clunky 3-judge combinations collapse cleanly into three tiny 2-judge checks: **`AB + BC + CA`**!

**Scene 3: A Hidden Symmetry That Makes Building Circuits Effortless.**
Even cooler: saying *"at least two judges say YES"* is 100% identical to saying *"in every pair of judges, at least ONE says YES!"* (Think about it: if two judges said NO, that pair would have zero YESes!). That hidden twin rule turns out to be `(A + B)(B + C)(C + A)` — which means we can build the exact same scoreboard with **4 NAND gates** (using the first form) OR **4 NOR gates** (using the twin form)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Digital Logic Term & What It Does |
|---|---|
| Four explicit 3-judge winning votes | **Canonical Sum of Minterms:** $X = \sum m(3, 5, 6, 7) = \bar{A}BC + A\bar{B}C + AB\bar{C} + ABC$ |
| Counting the "all-3 YES" vote once per pair without changing the rule | **Idempotent Law ($P = P + P + P$):** Duplicates $ABC$ to pair cleanly with $\bar{A}BC$, $A\bar{B}C$, and $AB\bar{C}$ |
| Simplifying to *"any pair says YES"* | **Minimized SOP (Majority / Full-Adder Carry-Out):** $X = AB + BC + CA$ |
| Twin rule: *"every pair has at least one YES"* | **Minimized POS (Self-Dual Form):** $X = (A+B)(B+C)(C+A)$ |
| Double-flipping SOP to build with `NAND` only | **De Morgan's Law (`NAND-NAND` realization):** $AB + BC + CA = \overline{\overline{AB} \cdot \overline{BC} \cdot \overline{CA}}$ |
| Double-flipping POS to build with `NOR` only | **De Morgan's Law (`NOR-NOR` realization):** $(A+B)(B+C)(C+A) = \overline{\overline{A+B} + \overline{B+C} + \overline{C+A}}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Step-by-Step Algebraic Simplification

Given:
$$X = \bar{A}BC + A\bar{B}C + AB\bar{C} + ABC$$

1. **Apply Idempotent Law ($ABC = ABC + ABC + ABC$):**
   $$X = (\bar{A}BC + ABC) + (A\bar{B}C + ABC) + (AB\bar{C} + ABC)$$
2. **Factor common pairs from each group (Distributive Law):**
   $$X = BC(\bar{A} + A) + AC(\bar{B} + B) + AB(\bar{C} + C)$$
3. **Apply Complement Law ($\bar{P} + P = 1$) and Identity Law ($Q \cdot 1 = Q$):**
   $$X = BC(1) + AC(1) + AB(1)$$
   $$\therefore \mathbf{X = AB + BC + CA}$$

#### Complete Truth Table Verification (All 8 Combinations)

| `A` | `B` | `C` | Original $X$ ($\sum m(3,5,6,7)$) | Simplified SOP ($AB + BC + CA$) | Dual POS ($(A+B)(B+C)(C+A)$) |
|---|---|---|---|---|---|
| `0` | `0` | `0` | `0` | `0` | `0·0·0 = 0` |
| `0` | `0` | `1` | `0` | `0` | `0·1·1 = 0` |
| `0` | `1` | `0` | `0` | `0` | `1·1·0 = 0` |
| `0` | `1` | `1` | **`1`** ($\bar{A}BC$) | **`1`** ($BC$) | `1·1·1 = 1` |
| `1` | `0` | `0` | `0` | `0` | `1·0·1 = 0` |
| `1` | `0` | `1` | **`1`** ($A\bar{B}C$) | **`1`** ($CA$) | `1·1·1 = 1` |
| `1` | `1` | `0` | **`1`** ($AB\bar{C}$) | **`1`** ($AB$) | `1·1·1 = 1` |
| `1` | `1` | `1` | **`1`** ($ABC$) | **`1`** | `1·1·1 = 1` |

Every single row matches 100%!

---

### Part 2: Implementation Using ONLY `NAND` Gates (4 Gates Total)

Apply **Double Negation** and **De Morgan's Theorem** ($\overline{P + Q + R} = \bar{P} \cdot \bar{Q} \cdot \bar{R}$) directly to the simplified SOP:

$$X = AB + BC + CA = \overline{\overline{AB + BC + CA}} = \overline{(\overline{AB}) \cdot (\overline{BC}) \cdot (\overline{CA})}$$

This is a clean **2-level `NAND-NAND` circuit** using **3 two-input NAND gates** + **1 three-input NAND gate** (**4 NAND gates total**):

```text
   A ---+---[ NAND ]o--- (AB)' ---+
   B ---+---[  1   ]              |
                                  |
   B ---+---[ NAND ]o--- (BC)' ---+---[ NAND ]o--- X = AB + BC + CA
   C ---+---[  2   ]              |   [  4   ]
                                  |
   C ---+---[ NAND ]o--- (CA)' ---+
   A ---+---[  3   ]
```

---

### Part 3: Implementation Using ONLY `NOR` Gates (4 Gates Total)

First convert $X = AB + BC + CA$ into its exact equivalent **Product of Sums (POS)** form:
$$(A + B)(B + C)(C + A) = (B + AC)(C + A) = BC + AB + AC + AC = AB + BC + CA = X$$

*(Equivalently, from the Truth Table zeros $m_0, m_1, m_2, m_4$, K-map grouping of `0`s directly yields POS $(A+B)(B+C)(C+A)$!)*

Now apply **Double Negation** and **De Morgan's Theorem** ($\overline{P \cdot Q \cdot R} = \bar{P} + \bar{Q} + \bar{R}$):

$$X = (A + B)(B + C)(C + A) = \overline{\overline{(A + B)(B + C)(C + A)}} = \overline{(\overline{A + B}) + (\overline{B + C}) + (\overline{C + A})}$$

This is a clean **2-level `NOR-NOR` circuit** using **3 two-input NOR gates** + **1 three-input NOR gate** (**4 NOR gates total**):

```text
   A ---+---[ NOR ]o--- (A+B)' ---+
   B ---+---[  1  ]               |
                                  |
   B ---+---[ NOR ]o--- (B+C)' ---+---[ NOR ]o--- X = (A+B)(B+C)(C+A) = AB + BC + CA
   C ---+---[  2  ]               |   [  4  ]
                                  |
   C ---+---[ NOR ]o--- (C+A)' ---+
   A ---+---[  3  ]
```

### Why This Works & Why Not

- **Why SOP maps naturally to `NAND-NAND` while POS maps naturally to `NOR-NOR`:**
  - In a 2-level `AND-OR` circuit (SOP), putting inverting bubbles at every AND output and every OR input cancels out (`bubble-to-bubble = wire`), turning every `AND` into `NAND` and the final bubbled-input `OR` into `NAND` by De Morgan's Law!
  - In a 2-level `OR-AND` circuit (POS), putting bubbles at every OR output and every AND input turns every `OR` into `NOR` and the final bubbled-input `AND` into `NOR`!
- **Why converting SOP $AB + BC + CA$ directly into NOR without using POS wastes gates:** If you lazily replaced each `AND` with 3 NORs and the 3-input `OR` with 2 NORs, you would waste **11 NOR gates** instead of just **4 NOR gates**! Recognizing the self-dual POS form $(A+B)(B+C)(C+A)$ cuts the NOR circuit by nearly 3x!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (2 + 8 = 10 Marks)
1. **Simplification (2–3 Marks):** Clearly state the Idempotent Law step ($ABC = ABC + ABC + ABC$) so the examiner sees how every pair simplifies cleanly to **`X = AB + BC + CA`**.
2. **NAND-Only Realization (3.5–4 Marks):** Write the De Morgan double-negation equation $X = \overline{\overline{AB} \cdot \overline{BC} \cdot \overline{CA}}$ and draw the crisp 4-gate `NAND-NAND` diagram.
3. **NOR-Only Realization (3.5–4 Marks):** Prove the POS equivalence $X = (A+B)(B+C)(C+A)$, write the De Morgan double-negation equation $X = \overline{\overline{A+B} + \overline{B+C} + \overline{C+A}}$, and draw the crisp 4-gate `NOR-NOR` diagram!

### High-Yield Exam Traps
1. **Misreading the Overbars in the Question:** Notice each of the first three terms has ONLY **ONE** negated variable ($\bar{A}BC$, $A\bar{B}C$, $AB\bar{C}$), NOT two! That's why $ABC$ pairs cleanly with all three to produce $AB + BC + CA$.
2. **Forgetting to Convert to POS Before NOR Realization:** Building `AB + BC + CA` with NOR gates via POS takes just **4 gates** (and is zero-error to verify!), whereas building SOP directly with NOR gates requires inverters everywhere and easily introduces wiring bugs.
3. **Missing the Final Output Gate Bubble:** Both Level-1 and Level-2 gates in `NAND-NAND` and `NOR-NOR` implementations MUST have output inversion bubbles (`o`)!
