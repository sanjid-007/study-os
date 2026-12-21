---
id: btcl-2024-q5
title: Design a Half Adder Using a 2:4 Decoder and OR Gates
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Combinational Circuits & Decoders
itemType: written
category: previous-year
examSlug: btcl-jam-tech-2024
examInstitute: BTCL
examPost: Junior Assistant Manager (Technical)
examYear: 2024
examDate: "2024-04-05"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "An active-high 2:4 decoder generates all 4 minterms D0..D3 of inputs (x, y). For a Half Adder, Sum S = m1 + m2 = D1 + D2 (1 two-input OR gate) and Carry C = m3 = D3 (direct wire, no gate needed).\nOnly ONE 2:4 decoder and ONE 2-input OR gate are needed."
memoryHook: "A 2:4 decoder is a minterm vending machine: drop x and y in, OR buttons D1 and D2 for Sum, and tap D3 straight out for Carry."
version: 1
tags:
  - half-adder
  - decoder
  - combinational-logic
  - digital-logic
  - btcl
  - buet
  - written
---

## Problem Statement

Design a Half Adder circuit using a `2:4` decoder and an `OR` gate.

## Real-Life Story Analogy

Think of a `2:4` decoder as a 4-light elevator panel with two toggle switches `x` and `y`: depending on how you flip the two switches (`00`, `01`, `10`, `11`), **exactly one** of the four bulbs (`D0`, `D1`, `D2`, `D3`) lights up!
Now you want a Half Adder that turns on:
- The **Sum (`S`)** lamp whenever *only one* switch is up (`01` or `10`) -- so you simply wire bulbs `D1` and `D2` together through an **OR** gate!
- The **Carry (`C`)** lamp whenever *both* switches are up (`11`) -- bulb `D3` already lights up exclusively for `11`, so you just tap a straight wire from `D3` without needing any extra gate!

## Step 1: Truth Table of a Half Adder

A Half Adder adds two 1-bit binary inputs $x$ and $y$ to produce Sum ($S$) and Carry ($C$):

| Input $x$ | Input $y$ | Minterm | Sum ($S$) | Carry ($C$) |
|---|---|---|---|---|
| `0` | `0` | $m_0$ | `0` | `0` |
| `0` | `1` | $m_1$ | `1` | `0` |
| `1` | `0` | $m_2$ | `1` | `0` |
| `1` | `1` | $m_3$ | `0` | `1` |

From the truth table:
- $S(x, y) = \overline{x}y + x\overline{y} = x \oplus y = \Sigma m(1, 2)$
- $C(x, y) = x \cdot y = \Sigma m(3)$

## Step 2: Truth Table of an Active-High 2:4 Decoder

A `2:4` decoder activates exactly one output line corresponding to the binary value of $(x, y)$:

| Input $x$ | Input $y$ | $D_0 = \overline{x}\overline{y}$ | $D_1 = \overline{x}y$ | $D_2 = x\overline{y}$ | $D_3 = xy$ |
|---|---|---|---|---|---|
| `0` | `0` | `1` | `0` | `0` | `0` |
| `0` | `1` | `0` | `1` | `0` | `0` |
| `1` | `0` | `0` | `0` | `1` | `0` |
| `1` | `1` | `0` | `0` | `0` | `1` |

## Step 3: Mapping Decoder Outputs to Half Adder Outputs

Comparing both tables row by row:

$$S = D_1 + D_2$$

$$C = D_3$$

- **Hardware Required:** `1` active-high `2:4` decoder + `1` two-input `OR` gate.

## Block Diagram

```text
                +-------------+
                |             |-- D0 (unused)
                |             |
   x ---------->|    2 : 4    |-- D1 ----+
                |             |          |  +------+
                |   Decoder   |          +->|  OR  |-----> S = D1 + D2 (Sum)
   y ---------->|             |          +->| Gate |
                |             |-- D2 ----+  +------+
                |             |
                |             |-- D3 --------------------> C = D3      (Carry)
                +-------------+
```

## Written Exam Angle

- Always present three crisp artifacts in order: **(1) Half Adder truth table**, **(2) 2:4 Decoder truth table**, and **(3) Boolean equations ($S = D_1 + D_2$, $C = D_3$) + neat block diagram**.
- Clearly leave $D_0$ unconnected (or labeled unused) and wire $D_3$ directly to $C$.

## Exam-Ready MCQ Traps

1. **Active-Low Decoder Trap:** If an exam specifies an **active-low** `2:4` decoder (outputs $\overline{D_0}\dots\overline{D_3}$), replace the `OR` gate with a **`NAND`** gate ($S = \overline{\overline{D_1} \cdot \overline{D_2}} = D_1 + D_2$) and add a **`NOT`** gate for Carry ($C = \overline{\overline{D_3}}$).
2. **Full Adder Extension:** To build a **Full Adder** with a decoder, you need a **`3:8` decoder** + **two 4-input OR gates**: $S = D_1 + D_2 + D_4 + D_7$ and $C_{\text{out}} = D_3 + D_5 + D_6 + D_7$.
3. **Zero-Gate Carry:** Students sometimes add a redundant 1-input OR gate on $D_3$; $C = D_3$ needs **0** gates.
