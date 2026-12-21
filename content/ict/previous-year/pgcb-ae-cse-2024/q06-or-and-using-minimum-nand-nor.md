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
quickSummary: "Because NAND and NOR are universal gates, any basic gate can be built from them via De Morgan's Laws.\nExact minimum counts: AND uses 2 NAND gates (or 3 NOR gates); OR uses 3 NAND gates (or 2 NOR gates).\nRule of thumb: building the SAME family (AND from NAND, OR from NOR) takes 2 gates; building the OPPOSITE family (OR from NAND, AND from NOR) takes 3 gates!"
memoryHook: "Same-family = 2 gates (AND via 2 NAND, OR via 2 NOR); Cross-family = 3 gates via De Morgan bubble-pushing (OR via 3 NAND, AND via 3 NOR)!"
version: 1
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

## Real-Life Story Analogy

Think of **NAND** as an **"AND gate with an inverter bubble stuck on its nose"**, and **NOR** as an **"OR gate with an inverter bubble stuck on its nose"**:
- **Building the SAME gate (AND from NAND, or OR from NOR) -> Only 2 Gates!** You already have the right gate -- just glue a 1-gate inverter (a tied-input NAND/NOR) right on the nose to cancel the bubble (`double NOT = original`)!
- **Building the OPPOSITE gate (OR from NAND, or AND from NOR) -> 3 Gates!** Remember De Morgan's magic swap: *inverting BOTH inputs before a NAND turns it into an OR* ($\overline{\overline{A}\cdot\overline{B}} = A + B$), and *inverting BOTH inputs before a NOR turns it into an AND* ($\overline{\overline{A}+\overline{B}} = A \cdot B$). Two input inverters + one final gate = **3 gates**!

## Key Building Block: NOT Gate (`1` Gate)

Tying both inputs of a NAND or NOR gate together creates an inverter:
- $\text{NAND}(A, A) = \overline{A \cdot A} = \overline{A}$
- $\text{NOR}(A, A) = \overline{A + A} = \overline{A}$

---

## Part 1: Using Minimum NAND Gates

### (a) AND Gate Using **2 NAND Gates**

**Boolean Proof:**

$$Y = A \cdot B = \overline{\overline{A \cdot B}} = \text{NAND}\big(\text{NAND}(A, B),\; \text{NAND}(A, B)\big)$$

```text
  A ---+------+            +------+
       | NAND |o---+------>| NAND |o-----> Y = A . B
  B ---+------+    +------>|      |
        (Gate 1)           +------+
                            (Gate 2)
```

### (b) OR Gate Using **3 NAND Gates**

**Boolean Proof (De Morgan's Law):**

$$Y = A + B = \overline{\overline{A + B}} = \overline{\overline{A} \cdot \overline{B}} = \text{NAND}\big(\text{NAND}(A, A),\; \text{NAND}(B, B)\big)$$

```text
  A --+--+------+
      +->| NAND |o-- A' --+
         +------+         |  +------+
          (Gate 1)        +->| NAND |o-----> Y = (A' . B')' = A + B
                          +->|      |
  B --+--+------+         |  +------+
      +->| NAND |o-- B' --+   (Gate 3)
         +------+
          (Gate 2)
```

---

## Part 2: Using Minimum NOR Gates

### (a) OR Gate Using **2 NOR Gates**

**Boolean Proof:**

$$Y = A + B = \overline{\overline{A + B}} = \text{NOR}\big(\text{NOR}(A, B),\; \text{NOR}(A, B)\big)$$

```text
  A ---+-----+            +-----+
       | NOR |o---+------>| NOR |o-----> Y = A + B
  B ---+-----+    +------>|     |
       (Gate 1)           +-----+
                           (Gate 2)
```

### (b) AND Gate Using **3 NOR Gates**

**Boolean Proof (De Morgan's Law):**

$$Y = A \cdot B = \overline{\overline{A \cdot B}} = \overline{\overline{A} + \overline{B}} = \text{NOR}\big(\text{NOR}(A, A),\; \text{NOR}(B, B)\big)$$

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

## Master Minimum Universal-Gate Count Cheat Sheet

| Target Gate | Minimum **2-Input NAND** Gates | Minimum **2-Input NOR** Gates |
|---|---|---|
| **NOT** | `1` | `1` |
| **AND** | **`2`** | **`3`** |
| **OR** | **`3`** | **`2`** |
| **XOR** | `4` | `5` |
| **XNOR** | `5` | `4` |

## Written Exam Angle

- Always show BOTH the **De Morgan Boolean derivation** AND the **labeled circuit diagram** explicitly showing tied inputs for inverter gates, plus state the exact minimum count clearly (`2` vs `3`).

## Exam-Ready MCQ Traps

1. **Swapping `2` vs `3` Under Rush:** Remember the symmetry trick: **N-AND loves AND (`2`), N-OR loves OR (`2`)** -- crossing over costs `3`!
2. **XOR vs. XNOR Symmetry Trap:** Same symmetry holds! **XOR** takes **`4` NAND / `5` NOR**, while **XNOR** takes **`5` NAND / `4` NOR**!
3. **Double-Inversion Rule:** Never forget the output inversion bubble (`o`) when drawing NAND/NOR symbols -- omitting the bubble turns your diagram into plain AND/OR gates and forfeits marks.
