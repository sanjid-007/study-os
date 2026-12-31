---
id: bapex-2023-q5
title: Logic Circuit Analysis and Simplification to XOR (AND + NOR + NOR)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Logic Circuit Analysis & Boolean Simplification
itemType: written
category: previous-year
examSlug: bapex-agm-ict-2023
examInstitute: BAPEX
examPost: Assistant General Manager (ICT)
examYear: 2023
examDate: "2023-01-20"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. The circuit feeds inputs A and B into an AND gate (AB) and a NOR gate (NOT(A + B)), then feeds both outputs into a final NOR gate: F = NOT(AB + NOT(A + B)).\n2. By De Morgan's Law, F = NOT(AB) * (A + B) = (A' + B')(A + B) = A'B + AB' = A XOR B.\n3. Truth table confirms F = 1 strictly when A and B are DIFFERENT: (A=0, B=1) and (A=1, B=0)."
memoryHook: "The top gate catches 'both switches ON', the bottom gate catches 'both switches OFF', and the final NOR gate rejects both of those—so the bulb lights up ONLY when the two switches disagree (XOR)!"
version: 1
tags:
  - digital-logic
  - boolean-algebra
  - de-morgan
  - xor
  - nor-gate
  - bapex
  - buet
  - written
---

## Problem Statement

Given the logic circuit below with two inputs $A$ and $B$:
- An **AND** gate takes inputs $A$ and $B$ to produce $AB$.
- A **NOR** gate takes inputs $A$ and $B$ to produce $\overline{A + B}$.
- A final **NOR** gate takes both intermediate outputs ($AB$ and $\overline{A + B}$) to produce the final output $F$.

```text
A ---+----->|     |
     |      | AND |---- AB -----------------+
B ---|--+-->|     |                         |
     |  |                                   +-->|     |
     |  |                                       | NOR |O---> F
     +--|-->|     |                         +-->|     |
        |   | NOR |O--- NOT(A + B) ---------+
        +-->|     |
```

Write the **Boolean function** for which the output $F$ is `1` (derive the simplified expression and truth table).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Two-Switch Hallway Light Detector:** Imagine two light switches `A` and `B` controlling an alarm lamp `F` through three tiny guard stations:
- **Guard 1 (Top Station):** Sounds a bell ONLY if **both switches are ON** (`1` and `1`).
- **Guard 2 (Bottom Station):** Sounds a bell ONLY if **both switches are OFF** (`0` and `0`).
- **Final Boss Guard (Right Station):** Turns the lamp **ON** ONLY when **NEITHER** Guard 1 nor Guard 2 sounds their bell!

**Scene 2 -- Testing All Four Switch Combinations:**
- Both OFF (`0, 0`): Guard 2 rings $\rightarrow$ Boss keeps lamp **OFF (`0`)**.
- Both ON (`1, 1`): Guard 1 rings $\rightarrow$ Boss keeps lamp **OFF (`0`)**.
- `A` OFF, `B` ON (`0, 1`): Neither guard rings $\rightarrow$ Boss turns lamp **ON (`1`)**!
- `A` ON, `B` OFF (`1, 0`): Neither guard rings $\rightarrow$ Boss turns lamp **ON (`1`)**!

Look at what this clever circuit really checks: the lamp turns ON if and only if the two switches are **different**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Guard 1 ringing only when both inputs are `1` | **AND Gate**: $G_1 = A \cdot B$. |
| Guard 2 ringing only when both inputs are `0` | **NOR Gate**: $G_2 = \overline{A + B}$. |
| Boss turning output `1` only when neither guard rings | **Final NOR Gate**: $F = \overline{G_1 + G_2} = \overline{AB + \overline{A + B}}$. |
| Output `1` strictly when the two inputs differ | **XOR (Exclusive-OR) Function**: $F = \overline{A}B + A\overline{B} = A \oplus B$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Read the Raw Expression from the Circuit

1. Top AND gate output: $X = AB$
2. Bottom NOR gate output: $Y = \overline{A + B}$
3. Final NOR gate output:
   $$F = \overline{X + Y} = \overline{AB + \overline{A + B}}$$

### Step 2: Algebraic Proof via De Morgan's Law

$$F = \overline{AB + \overline{A + B}}$$

Apply **De Morgan's Law** ($\overline{P + Q} = \overline{P} \cdot \overline{Q}$):

$$F = \overline{AB} \cdot \overline{\overline{A + B}}$$

Apply **Double Negation** ($\overline{\overline{Z}} = Z$) and **De Morgan's Law** on $\overline{AB}$:

$$F = (\overline{A} + \overline{B})(A + B)$$

Distribute and simplify ($\overline{A}A = 0$ and $\overline{B}B = 0$):

$$F = \overline{A}A + \overline{A}B + \overline{B}A + \overline{B}B = 0 + \overline{A}B + A\overline{B} + 0$$

$$F = \overline{A}B + A\overline{B} = \mathbf{A \oplus B}$$

### Step 3: Complete Truth Table Verification

| $A$ | $B$ | $AB$ | $A + B$ | $\overline{A + B}$ | $AB + \overline{A + B}$ | $F = \overline{AB + \overline{A + B}}$ |
|---|---|---|---|---|---|---|
| `0` | `0` | `0` | `0` | `1` | `1` | **`0`** |
| `0` | `1` | `0` | `1` | `0` | `0` | **`1`** |
| `1` | `0` | `0` | `1` | `0` | `0` | **`1`** |
| `1` | `1` | `1` | `1` | `0` | `1` | **`0`** |

The rows where $F = 1$ are $(A=0, B=1)$ and $(A=1, B=0)$, giving the Sum-of-Products (SOP) form:

$$F = \overline{A}B + A\overline{B} = A \oplus B$$

### Why This Works & Why Not

- **Why $AB + \overline{A + B}$ is XNOR:** Remember $\overline{A + B} = \overline{A}\overline{B}$! So the intermediate OR sum $AB + \overline{A}\overline{B}$ is literally **XNOR** ($A \odot B$, true when $A = B$). Putting the inversion bubble of the final NOR gate on top flips XNOR straight into **XOR** ($A \oplus B$)!
- **Why spotting the NOR bubbles is essential:** If you miss the inversion bubble on the final gate, you get XNOR ($AB + \overline{A}\overline{B}$) instead of XOR ($\overline{A}B + A\overline{B}$)—the exact opposite output on every row!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Label every intermediate wire directly from left to right: $AB$, $\overline{A + B}$, and $F = \overline{AB + \overline{A + B}}$.
2. Show the clean 4-row truth table including intermediate columns to prove $F = 1$ at `(0, 1)` and `(1, 0)`.
3. Show the 3-line De Morgan algebraic simplification ending in $F = \overline{A}B + A\overline{B} = A \oplus B$.

### High-Yield Exam Traps
1. **Missing an Inversion Bubble:** Treating a NOR gate as an OR gate flips the final truth table completely. Always check every gate output for a small circle (bubble)!
2. **Breaking the Bar Wrongly in De Morgan's Law:** $\overline{AB + \overline{A + B}}$ is NOT $\overline{AB} + (A + B)$—remember *"break the line, change the sign"* (`+` turns into `·`)!
3. **Writing Only the Unsimplified Expression:** The prompt asks for the function whose output is `1`—always simplify down to $F = \overline{A}B + A\overline{B} = A \oplus B$!
