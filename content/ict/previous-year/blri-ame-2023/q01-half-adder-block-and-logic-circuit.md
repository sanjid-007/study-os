---
id: blri-2023-q1
title: Half Adder Circuit — Block Diagram, Truth Table & Logic Circuit
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic & Architecture
topic: Combinational Arithmetic Circuits
itemType: written
category: previous-year
difficulty: easy
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Half Adder is a combinational circuit that adds two 1-bit binary numbers (A and B) and outputs two bits: Sum (S) and Carry (C).\n2. Boolean equations: Sum S = A XOR B (high when inputs differ), Carry C = A AND B (high only when both inputs are 1).\n3. Built with just 1 XOR gate + 1 AND gate; called 'Half' because it has no Carry-In input, so chaining multi-bit adders requires Full Adders."
memoryHook: "Adding two single coins (0 or 1): Sum lights up only when one hand has a coin (XOR), and Carry overflows to the next column only when BOTH hands have a coin (AND)!"
tags:
  - half-adder
  - digital-logic
  - combinational-circuits
  - xor-and-gates
  - blri
  - written
---

## Problem Statement

What is a **Half Adder** circuit? Explain it with a **block diagram**, **truth table**, **Boolean expressions**, and **logic circuit**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Friends Pooling Single Taka Coins:** Imagine Rahim (`Person A`) and Karim (`Person B`) are standing at a snack counter where each person can bring either `0` coin or `1` coin. A tiny toy cash register counts their combined coins into two trays: a **Single-Coin Tray** (which can only hold `0` or `1` coin) and an **Overflow Box** (worth `2` coins).

**Scene 2 -- Testing All Four Combinations:**
- Neither brings a coin (`0 + 0`): Single tray = `0`, Overflow box = `0`.
- Only Karim brings a coin (`0 + 1`): Single tray = `1`, Overflow box = `0`.
- Only Rahim brings a coin (`1 + 0`): Single tray = `1`, Overflow box = `0`.
- Both bring a coin (`1 + 1 = 2`): Two coins cannot fit in the Single-Coin Tray! So the register puts **`0`** in the Single-Coin Tray and drops **`1`** bundle into the Overflow Box (`10` in binary = `2`).

**Scene 3 -- Why It Is Only "Half" the Job:** This simple register works great for adding the rightmost column of two numbers, where no overflow comes from the right. But for any column further left—which might *also* receive an overflow bundle from the previous column—this toy register has no third slot to accept that incoming overflow! That is why engineers call it a **Half** Adder: you need two of them (plus one small merge gate) to build a **Full** Adder!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Rahim's coin (`0` or `1`) and Karim's coin (`0` or `1`) | **Two 1-bit Binary Inputs** $A$ and $B$. |
| Single-Coin Tray (`1` when exactly one person brings a coin) | **Sum Output ($S$)** computed by an **XOR Gate** ($S = A \oplus B$). |
| Overflow Box (`1` only when both bring a coin) | **Carry Output ($C$)** computed by an **AND Gate** ($C = A \cdot B$). |
| Missing third slot for an incoming overflow from the right | Absence of a **Carry-In ($C_{\text{in}}$)** terminal — the defining limitation of a Half Adder vs. a Full Adder. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition
A **Half Adder** is a fundamental **combinational digital circuit** that performs the arithmetic addition of **two 1-bit binary digits** ($A$ and $B$) and produces two 1-bit outputs:
- **Sum ($S$):** The least significant bit of the addition.
- **Carry ($C$):** The carry-out bit generated when both inputs are `1`.

### Block Diagram

```text
          +--------------+
  A ----->|              |-----> Sum (S)
          |  HALF ADDER  |
  B ----->|              |-----> Carry (C)
          +--------------+
```

### Truth Table

| Input $A$ | Input $B$ | Binary Sum ($A + B$) | Sum ($S$) | Carry ($C$) |
|:---:|:---:|:---:|:---:|:---:|
| `0` | `0` | `00` | `0` | `0` |
| `0` | `1` | `01` | `1` | `0` |
| `1` | `0` | `01` | `1` | `0` |
| `1` | `1` | `10` | `0` | `1` |

### Boolean Expressions

From the minterms where each output is `1`:
- **Sum:** $S = \bar{A}B + A\bar{B} = A \oplus B$
- **Carry:** $C = A \cdot B$

### Logic Circuit Diagram

```text
A ----+---------------\
      |                ) XOR )-----> Sum (S = A XOR B)
B ----|---+-----------/
      |   |
      |   |   +-------+
      +---|-->|       |
          |   |  AND  |------------> Carry (C = A . B)
          +-->|       |
              +-------+
```

### Why This Works & Why Not

- **Why a Half Adder needs only 2 gates (XOR + AND):** In base-2 arithmetic, $1 + 1 = 10_2$, so the low bit flips back to `0` (exact XOR truth table!) while the carry bit turns `1` only for `(1, 1)` (exact AND truth table!).
- **Why a Half Adder CANNOT be cascaded alone for 4-bit or 8-bit addition:** Only the least significant bit (LSB, bit 0) has no carry-in. Bits 1, 2, 3... must add *three* bits ($A_i$, $B_i$, and $C_{\text{in}}$ from the previous bit), requiring **Full Adders** (each built from **2 Half Adders + 1 OR gate**).
- **Why NAND-only Half Adder is popular in real IC fabrication:** A Half Adder can be built using just **5 two-input NAND gates** (universal gate), simplifying transistor manufacturing.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp 2-line definition (combinational circuit adding two 1-bit inputs $A, B$ to produce Sum $S$ and Carry $C$).
2. Draw the **Block Diagram** (2 inputs $A, B$; 2 outputs $S, C$).
3. Write the **4-row Truth Table** (`00, 01, 10, 11`).
4. Derive the **Boolean Equations**: $S = A \oplus B = \bar{A}B + A\bar{B}$ and $C = A \cdot B$.
5. Draw the **Logic Gate Circuit** (1 XOR gate + 1 AND gate sharing inputs $A$ and $B$).

### High-Yield Exam Traps
1. **Using an OR Gate Instead of XOR for Sum:** When $A = 1, B = 1$, an OR gate outputs `1`, falsely saying $1 + 1 = 11_2 = 3$! Sum MUST be **XOR** so $1 + 1$ gives `Sum = 0, Carry = 1`.
2. **Adding a Third Input `Cin`:** A 3-input adder is a **Full Adder**, NOT a Half Adder! Keep Half Adder strictly to 2 inputs ($A, B$).
3. **Forgetting to Mention Its Limitation:** Adding one sentence noting that a Half Adder cannot handle a carry-in (hence Full Adders are needed for multi-bit addition) earns extra clarity points.
