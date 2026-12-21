---
id: bcs45-ict281-q02a
title: Universal Gates & Implementing F = AB + CD + E Using NAND Gates Only
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Universal Gates & Boolean Simplification
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "Universal gates (NAND and NOR) can build every other gate (NOT, AND, OR, XOR) on their own without needing any other chip type.\nTo implement F = AB + CD + E using only NAND gates, apply double-negation and De Morgan's Law: F = NAND(NAND(A,B), NAND(C,D), NOT(E)) -- taking 4 NAND gates (with a 3-input output NAND) or 6 two-input NAND gates."
memoryHook: "Double-bar + De Morgan turns any Sum-of-Products (AB + CD + E) into a two-level NAND-NAND tree; a standalone literal E just needs one tied-input NAND inverter."
version: 1
tags:
  - digital-logic
  - universal-gates
  - nand-implementation
  - de-morgan
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What are **universal gates**? Implement the Boolean function $F = AB + CD + E$ using **NAND gates only**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine opening a LEGO workshop where you only buy **one single brick shape**, yet you can snap copies of that brick together to construct walls, windows, wheels, and roofs. Factory managers love this because stocking one standardized brick slashes cost and simplifies manufacturing.

In digital electronics, **NAND** and **NOR** gates are those "do-everything LEGO bricks." Instead of buying separate NOT, AND, and OR chips, a hardware engineer can build an entire processor using only NAND gates (or only NOR gates). Converting an expression like $F = AB + CD + E$ into NAND-only form is simply translating a multi-brick blueprint into an all-NAND blueprint using **double negation** (putting two "NOT" mirrors back-to-back, which cancels out cleanly).

## Part 1: What Are Universal Gates?

A **universal gate** is a logic gate that alone can implement **any Boolean function** without requiring any other gate type. There are exactly two universal gates in digital logic:

1. **NAND Gate** (NOT-AND)
2. **NOR Gate** (NOT-OR)

They are universal because each can mimic the three basic gates (**NOT**, **AND**, **OR**):

| Target Basic Gate | Built Using NAND Only | Built Using NOR Only |
|---|---|---|
| **NOT** ($\overline{A}$) | Tie both inputs: $\overline{A \cdot A}$ | Tie both inputs: $\overline{A + A}$ |
| **AND** ($AB$) | NAND followed by NAND-NOT: $\overline{\overline{AB}}$ | Invert both inputs, then NOR: $\overline{\overline{A} + \overline{B}}$ |
| **OR** ($A + B$) | Invert both inputs, then NAND: $\overline{\overline{A} \cdot \overline{B}}$ | NOR followed by NOR-NOT: $\overline{\overline{A + B}}$ |

## Part 2: Implementing $F = AB + CD + E$ Using NAND Gates Only

### Algebraic Derivation (De Morgan's Law)

Start with the Sum-of-Products (SOP) expression and apply **double complementation** ($\overline{\overline{X}} = X$):

$$F = AB + CD + E = \overline{\overline{AB + CD + E}}$$

Apply De Morgan's Law ($\overline{X + Y + Z} = \overline{X} \cdot \overline{Y} \cdot \overline{Z}$) to the **inner** bar:

$$F = \overline{(\overline{AB}) \cdot (\overline{CD}) \cdot (\overline{E})}$$

Every single operation is now a **NAND**:
- **Gate 1 (2-input NAND):** $G_1 = \overline{AB}$
- **Gate 2 (2-input NAND):** $G_2 = \overline{CD}$
- **Gate 3 (tied-input NAND as NOT):** $G_3 = \overline{E \cdot E} = \overline{E}$
- **Gate 4 (3-input NAND):** $F = \overline{G_1 \cdot G_2 \cdot G_3} = AB + CD + E$

### Option A: Minimal 4-Gate Circuit (Using a 3-Input Output NAND)

```text
A ---\
      [NAND 1]--- (AB)' -----\
B ---/                        \
                               \
C ---\                          [3-in NAND 4]--- F = AB + CD + E
      [NAND 2]--- (CD)' -------/
D ---/                        /
                             /
E ---+-[NAND 3]--- E' ------/
     |  (tied)
     +---/
```

### Option B: Strictly 2-Input NAND Gates (6 Gates Total)

If the hardware library only provides **2-input NAND gates**, combine the first two terms first ($AB + CD$), invert that intermediate sum, and NAND it with $\overline{E}$:

1. $G_1 = \overline{AB}$
2. $G_2 = \overline{CD}$
3. $G_3 = \overline{G_1 \cdot G_2} = \overline{\overline{AB} \cdot \overline{CD}} = AB + CD$
4. $G_4 = \overline{G_3 \cdot G_3} = \overline{AB + CD}$
5. $G_5 = \overline{E \cdot E} = \overline{E}$
6. $G_6 = \overline{G_4 \cdot G_5} = \overline{\overline{AB + CD} \cdot \overline{E}} = AB + CD + E$

```text
A ---\
      [N1]--(AB)'--\
B ---/              \
                     [N3]--(AB+CD)--+-[N4]--(AB+CD)'--\
C ---\              /               +-/                \
      [N2]--(CD)'--/                                    [N6]--- F = AB + CD + E
D ---/                                                 /
                                                      /
E ---+---------------------------------[N5]--- E' ---/
     +---/
```

### Quick Truth-Table Sanity Check

- Let $A=0, B=1, C=0, D=1, E=1$:
  - $G_1 = \overline{0} = 1$, $G_2 = \overline{0} = 1$, $G_3 = \overline{1} = 0$.
  - Output $F = \overline{1 \cdot 1 \cdot 0} = \overline{0} = 1$ (matches $0 + 0 + 1 = 1$).
- Let $A=0, B=1, C=1, D=0, E=0$:
  - $G_1 = 1$, $G_2 = 1$, $G_3 = 1$.
  - Output $F = \overline{1 \cdot 1 \cdot 1} = 0$ (matches $0 + 0 + 0 = 0$).

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** (1) Define universal gate and name both NAND and NOR; (2) Show the double-bar De Morgan step explicitly; (3) Draw the clean labeled gate diagram showing intermediate wire outputs ($\overline{AB}$, $\overline{CD}$, $\overline{E}$).
- **Classic Trap #1 (Forgetting to Invert Standalone Literal $E$):** Feeding raw $E$ directly into the final NAND gate produces $AB + CD + \overline{E}$ instead of $+ E$. Every single-variable SOP term must pass through a tied-input NAND inverter first!
- **Classic Trap #2 (XOR Is NOT Universal):** XOR cannot generate a constant `1` from `0` inputs alone (it is linear), so only **NAND** and **NOR** are universal among standard 2-input gates.
