---
id: sb-adba-2024-q11
title: Full Adder Logic Circuit -- Truth Table & Sum / Carry-Out Expressions
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Combinational Circuits & Binary Adders
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Full Adder adds 3 single-bit inputs (A, B, Cin) like adding one column of school arithmetic with a leftover carry from the previous column.\n2. Sum (S) = 1 when an ODD number of inputs are 1 -> S = A XOR B XOR Cin; Carry-Out (Cout) = 1 when AT LEAST TWO inputs are 1 -> Cout = AB + Cin(A XOR B).\n3. Hardware: built from 2 Half Adders (2 XOR + 2 AND) joined by 1 OR gate."
memoryHook: "Full Adder counts how many of (A, B, Cin) are 1: S = odd-1s detector (A XOR B XOR Cin), Cout = majority-of-3 detector (at least two 1s -> AB + Cin(A XOR B))."
version: 1
tags:
  - digital-logic
  - full-adder
  - combinational-circuits
  - truth-table
  - sonali-bank
  - written
---

## Problem Statement

Construct the **Truth Table** and derive the **Logical Expressions** for Sum ($S$) and Carry-Out ($C_{\text{out}}$) from a **1-bit Full Adder** circuit (taking bits $A$, $B$, and carry-in $C_{\text{in}}$, built from two XOR gates, two AND gates, and one OR gate).

## Story Analogy: Adding One Column on Paper

Remember adding two multi-digit numbers in school? When you add the tens column, you actually add **three numbers**:
- Top digit ($A$)
- Bottom digit ($B$)
- Any leftover carry from the column on the right ($C_{\text{in}}$)

In binary, each of $A$, $B$, and $C_{\text{in}}$ is either `0` or `1`, so their total count of `1`s can only be `0`, `1`, `2`, or `3` (`00`, `01`, `10`, `11` in binary):
- **Sum ($S$)** is the **right digit** (equals `1` when **1 or 3** inputs are `1` -- an **odd** count!).
- **Carry-Out ($C_{\text{out}}$)** is the **left digit** carried to the next column (equals `1` when **2 or 3** inputs are `1` -- a **majority**!).

## Full Adder Circuit Architecture (2 Half Adders + 1 OR Gate)

```text
A ---+---[ XOR ]---+---[ XOR ]-------------------------> S = A XOR B XOR Cin
     |             |      ^
B ---+---+         |      |
     |   |         +------|---[ AND ]---+
     |   |                |             |
Cin -|---|----------------+             +---[ OR ]-----> Cout = AB + Cin(A XOR B)
     |   |                              |
     +---|--------------------[ AND ]---+
         +--------------------+
```

## Complete Full Adder Truth Table (8 Combinations)

| $A$ | $B$ | $C_{\text{in}}$ | Count of `1`s (Decimal) | Binary `(Cout S)` | Sum ($S$) | Carry-Out ($C_{\text{out}}$) |
|---|---|---|---|---|---|---|
| `0` | `0` | `0` | `0` | `00` | **`0`** | **`0`** |
| `0` | `0` | `1` | `1` | `01` | **`1`** | **`0`** |
| `0` | `1` | `0` | `1` | `01` | **`1`** | **`0`** |
| `0` | `1` | `1` | `2` | `10` | **`0`** | **`1`** |
| `1` | `0` | `0` | `1` | `01` | **`1`** | **`0`** |
| `1` | `0` | `1` | `2` | `10` | **`0`** | **`1`** |
| `1` | `1` | `0` | `2` | `10` | **`0`** | **`1`** |
| `1` | `1` | `1` | `3` | `11` | **`1`** | **`1`** |

## Step-by-Step Logical Expression Derivation

### 1. Sum ($S$)
Collect all rows where $S = 1$ (minterms $m_1, m_2, m_4, m_7$):

$$S = \overline{A}\overline{B}C_{\text{in}} + \overline{A}B\overline{C_{\text{in}}} + A\overline{B}\overline{C_{\text{in}}} + ABC_{\text{in}}$$

$$S = C_{\text{in}}(\overline{A}\overline{B} + AB) + \overline{C_{\text{in}}}(\overline{A}B + A\overline{B}) = C_{\text{in}} \oplus (A \oplus B) = A \oplus B \oplus C_{\text{in}}$$

### 2. Carry-Out ($C_{\text{out}}$)
Collect all rows where $C_{\text{out}} = 1$ (minterms $m_3, m_5, m_6, m_7$):

$$C_{\text{out}} = \overline{A}BC_{\text{in}} + A\overline{B}C_{\text{in}} + AB\overline{C_{\text{in}}} + ABC_{\text{in}}$$

$$C_{\text{out}} = AB(\overline{C_{\text{in}}} + C_{\text{in}}) + C_{\text{in}}(\overline{A}B + A\overline{B}) = AB + C_{\text{in}}(A \oplus B)$$

*(Equivalently in expanded SOP form: $C_{\text{out}} = AB + BC_{\text{in}} + AC_{\text{in}}$.)*

## Exam Tips & Common MCQ Traps

- **Half Adder vs. Full Adder:** A **Half Adder** adds only 2 bits ($A, B$, no $C_{\text{in}}$: `1 XOR + 1 AND`); a **Full Adder** adds 3 bits ($A, B, C_{\text{in}}$) and requires **2 Half Adders + 1 OR gate** (`2 XOR + 2 AND + 1 OR`).
- **Instant Truth-Table Verification:** Simply add $A + B + C_{\text{in}}$ in decimal (`0, 1, 2, 3`) and write the 2-bit binary answer (`00, 01, 10, 11`) -- left bit is $C_{\text{out}}$, right bit is $S$. Zero chance of a sign mistake!
