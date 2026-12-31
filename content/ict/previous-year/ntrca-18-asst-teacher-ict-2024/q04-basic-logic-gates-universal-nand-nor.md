---
id: ntrca18-at-2024-q4
title: Basic Logic Gates (AND, OR, NOT) & Why NAND and NOR Are Called Universal Gates
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Basic & Universal Logic Gates
itemType: written
category: previous-year
examSlug: ntrca-18-asst-teacher-ict-2024
examInstitute: 18th NTRCA
examPost: Assistant Teacher (ICT)
examYear: 2024
examDate: "2024-07-12"
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Basic Logic Gates are the 3 fundamental Boolean hardware circuits -- AND (multiplication: 1 only if all inputs are 1), OR (addition: 1 if any input is 1), and NOT (inversion: flips 0 to 1 and 1 to 0) -- from which all compound digital circuits are built.\n2. NAND and NOR are called Universal Gates because EACH of them alone can construct all three basic gates (NOT, AND, OR) and therefore any digital logic circuit without needing any other gate.\n3. Proof via De Morgan's Law: NAND builds NOT (1 gate), AND (2 gates), OR (3 gates); NOR builds NOT (1 gate), OR (2 gates), AND (3 gates)."
memoryHook: "Three basic kitchen ingredients -- strict 'Both Keys' lock (AND), friendly 'Either Bell' buzzer (OR), and 'Opposite Day' switch (NOT) -- can ALL be built from just ONE universal super-part (NAND alone, or NOR alone)!"
version: 1
tags:
  - basic-gates
  - universal-gates
  - nand
  - nor
  - truth-table
  - digital-logic
  - ntrca
  - written
---

## Problem Statement

What are **Basic Logic Gates**? Explain why **NAND** and **NOR** gates are called **Universal Gates**, proving how each one constructs all three basic logic gates.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Three Everyday Switches That Control Almost Every Machine.**
Walk through any home or bank vault, and you will see three simple decision rules everywhere:
- **The Dual-Key Bank Vault (`AND`):** The vault opens **ONLY** if *both* the Manager's key **AND** the Guard's key are turned at the same time. If even one key is missing, the door stays locked!
- **The Two-Door House Doorbell (`OR`):** The bell inside rings if a guest presses the Front Gate button **OR** the Back Gate button (or both!). It stays silent only when nobody presses either button.
- **The Automatic Night Lamp (`NOT`):** When daylight is **ON**, the porch lamp switches **OFF**. When daylight is **OFF**, the lamp switches **ON** — it always outputs the exact opposite!

**Scene 2: The Magic All-in-One Relay.**
Now imagine an electrical engineer shows up with a box full of just **ONE** special relay switch called **"Not-Both"** (it stays ON *unless* both inputs are ON). She proves something amazing:
- Wire both inputs of one "Not-Both" switch together -> it acts identically to the **Opposite Night Lamp**!
- Put two "Not-Both" switches in a row -> the second flips the first back, acting identically to the **Dual-Key Vault**!
- Put two "Not-Both" switches as inverters before a third one -> by flipping all inputs and the output, it acts identically to the **Two-Door Doorbell**!

**Scene 3: Why We Call It "Universal."**
Because every complex computer circuit (adders, memory, CPUs) is built from those three basic rules, any single switch that can recreate all three basic rules by itself can build **the entire computer universe**! That is why **NAND** and **NOR** earn the crown of **Universal Gates**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Digital Logic Term & What It Does |
|---|---|
| Three core everyday switch rules (Dual-Key, Two-Door, Opposite) | **Basic Logic Gates (`AND`, `OR`, `NOT`):** The 3 fundamental Boolean operations (`A·B`, `A+B`, `A'`) |
| Dual-Key Vault (both must be ON) | **`AND` Gate ($Y = A \cdot B$):** Outputs `1` only when ALL inputs are `1` |
| Two-Door Bell (at least one ON) | **`OR` Gate ($Y = A + B$):** Outputs `1` when AT LEAST ONE input is `1` |
| Automatic Night Lamp (exact opposite) | **`NOT` Gate / Inverter ($Y = \bar{A}$):** Outputs the complement of its single input |
| One magic switch recreating all three basic rules alone | **Universal Gate (`NAND` and `NOR`):** Single gate type capable of implementing `NOT`, `AND`, `OR`, and any Boolean expression |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Basic Logic Gates (Definition, Expressions & Truth Tables)

**Basic Logic Gates** are the three foundational digital circuits that implement the three elementary operations of Boolean algebra (**AND**, **OR**, **NOT**). Every compound gate (`XOR`, `XNOR`, `NAND`, `NOR`) and every combinational/sequential circuit can be constructed from these three gates.

| Input `A` | Input `B` | `AND` ($A \cdot B$) | `OR` ($A + B$) | `NOT A` ($\bar{A}$) | `NAND` ($\overline{A \cdot B}$) | `NOR` ($\overline{A + B}$) |
|---|---|---|---|---|---|---|
| `0` | `0` | `0` | `0` | `1` | `1` | `1` |
| `0` | `1` | `0` | `1` | `1` | `1` | `0` |
| `1` | `0` | `0` | `1` | `0` | `1` | `0` |
| `1` | `1` | `1` | `1` | `0` | `0` | `0` |

---

### Part 2: Why `NAND` Is a Universal Gate (Algebraic Proof + Circuits)

A `NAND` gate computes $Y = \overline{A \cdot B}$. It implements all three basic gates as follows:

1. **`NOT` Gate Using 1 `NAND` Gate:**
   $$Y = \overline{A \cdot A} = \overline{A} \quad \text{(Idempotent Law)}$$
   ```text
   A --+--[ NAND ]o-- A'
       +--[      ]
   ```

2. **`AND` Gate Using 2 `NAND` Gates:**
   $$Y = \overline{\overline{A \cdot B}} = A \cdot B \quad \text{(Involution / Double Negation)}$$
   ```text
   A --[ NAND ]o--+--[ NAND ]o-- A·B
   B --[      ]   +--[      ]
   ```

3. **`OR` Gate Using 3 `NAND` Gates:**
   $$Y = \overline{\overline{A} \cdot \overline{B}} = \overline{\overline{A}} + \overline{\overline{B}} = A + B \quad \text{(De Morgan's Law)}$$
   ```text
   A --+-[ NAND ]o-- A' --[      ]
       +-[      ]         [ NAND ]o-- A + B
   B --+-[ NAND ]o-- B' --[      ]
       +-[      ]
   ```

Since `NAND` alone implements `NOT`, `AND`, and `OR`, it can implement **any** Boolean function -> **`NAND` is a Universal Gate.**

---

### Part 3: Why `NOR` Is a Universal Gate (Algebraic Proof + Circuits)

A `NOR` gate computes $Y = \overline{A + B}$. It implements all three basic gates as follows:

1. **`NOT` Gate Using 1 `NOR` Gate:**
   $$Y = \overline{A + A} = \overline{A} \quad \text{(Idempotent Law)}$$
   ```text
   A --+--[ NOR ]o-- A'
       +--[     ]
   ```

2. **`OR` Gate Using 2 `NOR` Gates:**
   $$Y = \overline{\overline{A + B}} = A + B \quad \text{(Double Negation)}$$
   ```text
   A --[ NOR ]o--+--[ NOR ]o-- A + B
   B --[     ]   +--[     ]
   ```

3. **`AND` Gate Using 3 `NOR` Gates:**
   $$Y = \overline{\overline{A} + \overline{B}} = \overline{\overline{A}} \cdot \overline{\overline{B}} = A \cdot B \quad \text{(De Morgan's Law)}$$
   ```text
   A --+-[ NOR ]o-- A' --[     ]
       +-[     ]         [ NOR ]o-- A·B
   B --+-[ NOR ]o-- B' --[     ]
       +-[     ]
   ```

Since `NOR` alone implements `NOT`, `OR`, and `AND`, it can implement **any** Boolean function -> **`NOR` is a Universal Gate.**

### Why This Works & Why Not

- **Why `NAND` and `NOR` are universal while `AND` and `OR` are NOT:** `AND` and `OR` lack **negation** — if you feed `0` into any network made only of `AND` and `OR` gates, the output can never become `1`. Adding inversion (`NOT`) inside `NAND` and `NOR` gives both negation and binary combination in one package, and **De Morgan's Theorem** bridges `AND` and `OR` through negation!
- **Practical Hardware Benefit:** Chip manufacturers stock and fabricate standardized `NAND` (e.g., `7400` IC) or `NOR` (e.g., `7402` IC) cells across an entire chip, lowering design complexity, transistor count, and manufacturing cost.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (2 + 4 + 4 = 10 Marks)
1. **Part 1 (2 Marks):** Define **Basic Logic Gates**, list all three (**AND, OR, NOT**), and draw a compact combined truth table + standard gate symbols.
2. **Part 2 (4 Marks):** Prove **`NAND` is Universal** by showing `NOT` (1 NAND), `AND` (2 NANDs), and `OR` (3 NANDs) — each with BOTH the **Boolean equation** AND the **drawn logic circuit**.
3. **Part 3 (4 Marks):** Prove **`NOR` is Universal** by showing `NOT` (1 NOR), `OR` (2 NORs), and `AND` (3 NORs) — each with BOTH the **Boolean equation** AND the **drawn logic circuit**.

### High-Yield Exam Traps
1. **Writing Only Definitions Without Diagrams/Equations:** For a `2 + 4 + 4 = 10` mark exam question, writing "NAND can build all basic gates" without drawing the 3 circuits for NAND and 3 circuits for NOR loses more than half the marks!
2. **Swapping the 2-Gate and 3-Gate Rules:** Remember: **`NAND` builds `AND` in 2 gates and `OR` in 3 gates**; **`NOR` builds `OR` in 2 gates and `AND` in 3 gates**.
3. **Forgetting to State De Morgan's Law:** Explicitly naming De Morgan's Law ($\overline{\bar{A}\cdot\bar{B}} = A+B$ and $\overline{\bar{A}+\bar{B}} = A\cdot B$) shows crystal-clear conceptual mastery.
