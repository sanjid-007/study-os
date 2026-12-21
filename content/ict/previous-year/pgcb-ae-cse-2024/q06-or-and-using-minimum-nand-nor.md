---
id: pgcb-2024-q6
title: Implementing OR & AND Gates Using Minimum NAND and NOR Gates
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Universal Gates (NAND & NOR)
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. Universal-gate minimums using NAND only: AND takes 2 NAND gates (double inversion), while OR takes 3 NAND gates (invert both inputs, then NAND via De Morgan's Law).\n2. Universal-gate minimums using NOR only: OR takes 2 NOR gates (double inversion), while AND takes 3 NOR gates (invert both inputs, then NOR via De Morgan's Law).\n3. Fast symmetry rule: same-family conversion (AND from NAND, OR from NOR) takes 2 gates; cross-family conversion (OR from NAND, AND from NOR) takes 3 gates."
memoryHook: "Canceling a backwards switch's own output flip takes 2 switches (AND from 2 NAND, OR from 2 NOR); flipping BOTH front doors first to cross families takes 3 switches (OR from 3 NAND, AND from 3 NOR)!"
version: 2
tags:
  - universal-gates
  - nand-gate
  - nor-gate
  - de-morgan
  - digital-logic
  - pgcb
  - buet
  - written
---

## Problem Statement

Implement a 2-input **AND gate** and a 2-input **OR gate** using the **minimum number** of:
1. **NAND gates only**
2. **NOR gates only**

Show the Boolean proof (using De Morgan's Laws) and logic circuit diagram for each implementation.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Everyday Vault Rules.**
Imagine a vault using two simple door switches run by Guard A and Guard B. The **Both-Keys Switch** opens a door only when *both* guards turn their keys together. The **Either-Key Switch** opens whenever *at least one* guard turns a key.

**Scene 2: A Shipment of Backwards Switches.**
By mistake, the supplier delivers only *backwards* switches! Crate 1 holds **Opposite-of-Both Switches**: they stay open *unless* both guards turn their keys (turning both keys locks the door). Crate 2 holds **Opposite-of-Either Switches**: they stay open *only* when neither guard turns a key. Luckily, wiring *both* keyholes of either backwards switch to one single guard's key creates a simple **Flipper** that reverses open to shut and shut to open.

**Scene 3: Same-Family Takes 2 Switches.**
Need a normal **Both-Keys Switch** from Crate 1 (**Opposite-of-Both**)? Just wire one switch, then attach one Flipper on its outlet to undo the backwards flip. Double-flipping restores normal behavior in **2 switches**! Symmetrically, building an **Either-Key Switch** from Crate 2 (**Opposite-of-Either**) takes one switch plus one outlet Flipper -- **2 switches**!

**Scene 4: Crossing Families Takes 3 Switches.**
What if you need an **Either-Key Switch** from Crate 1? An outlet Flipper only gives "Both-Keys"! Instead, put one Flipper in front of Guard A's key and a second Flipper in front of Guard B's key, feeding both into one Opposite-of-Both switch. Now it stays locked *only* when both original keys are untouched -- meaning *either* key opens the door! Two front flippers plus one switch equals **3 switches** (and symmetrically, building **Both-Keys** from Crate 2 also takes **3 switches**)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Both-Keys Switch (opens only if both A and B are ON) | **2-Input AND Gate ($Y = A \cdot B$):** Outputs `1` only when $A = 1$ and $B = 1$ |
| Either-Key Switch (opens if A or B or both are ON) | **2-Input OR Gate ($Y = A + B$):** Outputs `1` whenever $A = 1$ or $B = 1$ |
| Crate 1: Opposite-of-Both Switch | **2-Input NAND Gate ($Y = \overline{A \cdot B}$):** Universal gate behaving as AND followed by NOT |
| Crate 2: Opposite-of-Either Switch | **2-Input NOR Gate ($Y = \overline{A + B}$):** Universal gate behaving as OR followed by NOT |
| Wiring both keyholes to one single key (Flipper) | **1-Gate NOT Inverter:** $\text{NAND}(A, A) = \overline{A \cdot A} = \overline{A}$ and $\text{NOR}(A, A) = \overline{A + A} = \overline{A}$ |
| Flipping backwards twice to restore the original rule | **Double Negation (Involution Law):** $\overline{\overline{X}} = X$ (gives 2-gate same-family circuits) |
| Placing two Flippers on the front inputs to swap Both/Either | **De Morgan's Laws:** $\overline{\overline{A} \cdot \overline{B}} = A + B$ and $\overline{\overline{A} + \overline{B}} = A \cdot B$ (gives 3-gate cross-family circuits) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Fundamental 1-Gate Inverter Building Block

Tying both inputs of either universal gate together applies the Idempotent Law ($A \cdot A = A$ and $A + A = A$):

$$\text{NAND}(A, A) = \overline{A \cdot A} = \overline{A}, \qquad \text{NOR}(A, A) = \overline{A + A} = \overline{A}$$

### Part 1: Implementing AND & OR Using Minimum NAND Gates

#### (a) 2-Input AND Gate Using **2 NAND Gates**

**Boolean Proof (Double Negation):**

$$Y = A \cdot B = \overline{\overline{A \cdot B}} = \text{NAND}\big(\text{NAND}(A, B),\; \text{NAND}(A, B)\big)$$

- **Gate 1** computes $P = \overline{A \cdot B}$.
- **Gate 2** (tied inputs) inverts $P$: $Y = \overline{P \cdot P} = \overline{P} = \overline{\overline{A \cdot B}} = A \cdot B$.

```text
  A ---+------+                +------+
       | NAND |o--- (A.B)' -+->| NAND |o-----> Y = ((A.B)')' = A . B
  B ---+------+             +->|      |
       (Gate 1)                +------+
                               (Gate 2)
```

#### (b) 2-Input OR Gate Using **3 NAND Gates**

**Boolean Proof (Double Negation + De Morgan's Law):**

$$Y = A + B = \overline{\overline{A + B}} = \overline{\overline{A} \cdot \overline{B}} = \text{NAND}\big(\text{NAND}(A, A),\; \text{NAND}(B, B)\big)$$

- **Gate 1** (tied inputs) computes $\overline{A} = \text{NAND}(A, A)$.
- **Gate 2** (tied inputs) computes $\overline{B} = \text{NAND}(B, B)$.
- **Gate 3** computes $\overline{\overline{A} \cdot \overline{B}} = A + B$ by De Morgan's Law.

```text
  A --+--+------+
      +->| NAND |o-- A' --+
         +------+         |  +------+
         (Gate 1)         +->| NAND |o-----> Y = (A' . B')' = A + B
                          +->|      |
  B --+--+------+         |  +------+
      +->| NAND |o-- B' --+  (Gate 3)
         +------+
         (Gate 2)
```

### Part 2: Implementing OR & AND Using Minimum NOR Gates

#### (a) 2-Input OR Gate Using **2 NOR Gates**

**Boolean Proof (Double Negation):**

$$Y = A + B = \overline{\overline{A + B}} = \text{NOR}\big(\text{NOR}(A, B),\; \text{NOR}(A, B)\big)$$

- **Gate 1** computes $Q = \overline{A + B}$.
- **Gate 2** (tied inputs) inverts $Q$: $Y = \overline{Q + Q} = \overline{Q} = \overline{\overline{A + B}} = A + B$.

```text
  A ---+-----+                +-----+
       | NOR |o--- (A+B)' -+->| NOR |o-----> Y = ((A+B)')' = A + B
  B ---+-----+             +->|     |
       (Gate 1)               +-----+
                              (Gate 2)
```

#### (b) 2-Input AND Gate Using **3 NOR Gates**

**Boolean Proof (Double Negation + De Morgan's Law):**

$$Y = A \cdot B = \overline{\overline{A \cdot B}} = \overline{\overline{A} + \overline{B}} = \text{NOR}\big(\text{NOR}(A, A),\; \text{NOR}(B, B)\big)$$

- **Gate 1** (tied inputs) computes $\overline{A} = \text{NOR}(A, A)$.
- **Gate 2** (tied inputs) computes $\overline{B} = \text{NOR}(B, B)$.
- **Gate 3** computes $\overline{\overline{A} + \overline{B}} = A \cdot B$ by De Morgan's Law.

```text
  A --+--+-----+
      +->| NOR |o-- A' --+
         +-----+         |  +-----+
         (Gate 1)        +->| NOR |o-----> Y = (A' + B')' = A . B
                         +->|     |
  B --+--+-----+         |  +-----+
      +->| NOR |o-- B' --+  (Gate 3)
         +-----+
         (Gate 2)
```

### Truth-Table Verification of Both 3-Gate De Morgan Circuits

| $A$ | $B$ | $\overline{A}$ | $\overline{B}$ | $\text{NAND}(\overline{A}, \overline{B}) = A + B$ | $\text{NOR}(\overline{A}, \overline{B}) = A \cdot B$ |
|---|---|---|---|---|---|
| `0` | `0` | `1` | `1` | `0` (`OR` exact!) | `0` (`AND` exact!) |
| `0` | `1` | `1` | `0` | `1` (`OR` exact!) | `0` (`AND` exact!) |
| `1` | `0` | `0` | `1` | `1` (`OR` exact!) | `0` (`AND` exact!) |
| `1` | `1` | `0` | `0` | `1` (`OR` exact!) | `1` (`AND` exact!) |

### Complete Universal-Gate Minimum Count Table

| Target 2-Input Gate | Minimum **NAND** Gates | Minimum **NOR** Gates |
|---|---|---|
| **NOT** | `1` | `1` |
| **AND** | **`2`** | **`3`** |
| **OR** | **`3`** | **`2`** |
| **XOR** | `4` | `5` |
| **XNOR** | `5` | `4` |

### Why This Works & Why Not

- **Why 2 gates are strictly minimum for AND-from-NAND (and OR-from-NOR):** A single 2-input NAND produces `1` when $(A, B) = (0, 0)$, whereas AND must output `0` -- so 1 gate cannot implement AND. Adding 1 inverter gate restores AND cleanly, proving `2` is optimal.
- **Why 2 NAND gates CANNOT build OR (and 2 NOR gates CANNOT build AND):** With only 2 NAND gates, Gate 1 can only compute $\overline{A}$, $\overline{B}$, or $\overline{A \cdot B}$. Feeding any combination of Gate 1's output with $A$, $B$, or itself into Gate 2 produces at most $\{A, B, A \cdot B, \overline{A} + B, A + \overline{B}\}$ -- never symmetric $A + B$! Both inputs must be inverted before the final NAND, so **3 gates** is the proven theoretical minimum.
- **Why chip designers love NAND/NOR universality:** Manufacturing an entire IC using a single repeating transistor cell (especially CMOS NAND) reduces silicon area, simplifies fabrication, and guarantees every Boolean function can be realized.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **State the 4 exact minimum gate counts clearly** in a mini summary box (`AND = 2 NAND / 3 NOR`; `OR = 3 NAND / 2 NOR`).
2. **Write the 1-line De Morgan / Double-Negation Boolean derivation** directly above every circuit diagram.
3. **Draw all 4 logic circuits clearly** with explicit inversion bubbles (`o`) on every NAND/NOR output, explicitly showing **tied inputs** for every 1-gate inverter and labeling intermediate wires (`A'`, `B'`, `(A.B)'`, `(A+B)'`).

### High-Yield Exam Traps
1. **Swapping `2` and `3` Under Exam Pressure:** Use the name-match trick: **N-AND matches AND (`2`), N-OR matches OR (`2`)** -- crossing over always costs **`3`**!
2. **Forgetting the Output Inversion Bubble (`o`):** Drawing plain AND or OR gate symbols without the small circle (`o`) at the output tip invalidates the universal-gate diagram and costs heavy marks.
3. **XOR vs. XNOR Symmetry Trap:** Remember the exact same mirror rule holds for XOR/XNOR: **XOR = `4` NAND / `5` NOR**, while **XNOR = `5` NAND / `4` NOR**.
