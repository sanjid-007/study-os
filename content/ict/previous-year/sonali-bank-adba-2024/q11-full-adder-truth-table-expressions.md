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
quickSummary: "1. A 1-bit Full Adder adds 3 single-bit inputs (A, B, and carry-in Cin) just like adding one vertical column in school arithmetic including a carry from the right.\n2. Sum (S) = 1 when an ODD number of inputs are 1 -> S = A XOR B XOR Cin; Carry-Out (Cout) = 1 when AT LEAST TWO inputs are 1 -> Cout = AB + Cin(A XOR B) = AB + BCin + ACin.\n3. Hardware implementation: 2 Half Adders (2 XOR + 2 AND gates) combined with 1 OR gate."
memoryHook: "Pair-box coin counter: 3 clerks drop 0 or 1 coin each -> keep a loose coin (Sum) only on an ODD count (1 or 3), and pass a sealed pair left (Carry-Out) whenever AT LEAST TWO coins arrive (2 or 3)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Think back to adding two multi-digit numbers on paper in primary school, such as `47 + 38`. When you add the rightmost column (`7 + 8 = 15`), you only add **two** digits, write down `5`, and carry `1` to the left. Now move your pencil to the tens column: you CANNOT add just `4` and `3`! You have to add **three** things together -- the top digit (`4`), the bottom digit (`3`), AND the leftover `1` carried from the right!

**Scene 1: The "Bundle-of-Two" Coin Counter**
Now imagine a tiny bank counter that uses a super-simple coin rule: **every single tray can hold at most `1` loose coin** (`0` or `1`). The instant **two** coins land together, you MUST wrap those two coins into **one sealed pair-packet** and pass that packet to the clerk sitting on your left!

Three people can hand you coins at the same time:
- **Customer A** hands you either `0` or `1` coin.
- **Customer B** hands you either `0` or `1` coin.
- **The Neighbor Clerk on your right** may hand you `0` or `1` leftover pair-packet from the previous column.

How many coins can possibly land on your desk in total? Only **0, 1, 2, or 3**! Look how simple your hands' decision is in every single case:
- **0 coins arrive:** Your tray stays empty (`0`), and you pass nothing left (`0`).
- **1 coin arrives:** Not enough to make a pair! You keep `1` loose coin in your tray, and pass nothing left (`0`).
- **2 coins arrive:** Perfect pair! Wrap both into `1` sealed packet and pass it left (`1`), leaving your tray empty (`0`).
- **3 coins arrive:** Wrap two coins into `1` sealed packet and pass it left (`1`), while `1` leftover loose coin stays in your tray (`1`).

Pause and notice two gorgeous common-sense patterns:
1. **Does a loose coin stay in your tray?** YES if and only if an **ODD number** (`1` or `3`) of coins arrived!
2. **Do you pass a sealed packet to the left?** YES if and only if **AT LEAST TWO** (`2` or `3`) coins arrived!

**Scene 2: Splitting the Job Between Two Simple Helpers**
Suppose you don't have a fancy 3-coin counter -- you only have **two simple 2-coin helpers** who can each add just two coins at a time:
- **Helper 1** takes Customer A's coin and Customer B's coin. Helper 1 tells you: *"Here is our loose coin so far, and here is whether A and B already made a pair."*
- **Helper 2** takes Helper 1's loose coin and adds the Neighbor Clerk's leftover coin. That gives the **final loose coin** for your tray, plus whether this second step made a pair!
- **One Final Watcher** checks both helpers and asks: *"Did **EITHER** Helper 1 **OR** Helper 2 bundle a pair?"* (Notice both helpers can NEVER make a pair at the exact same time, because at most 3 coins ever arrived!) If either helper bundled a pair, pass `1` packet to the clerk on the left!

That entire two-helper counter desk can now be lined up side-by-side -- 8 desks, 32 desks, or 64 desks in a row -- to add numbers of ANY size!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **`0` or `1` coin** | **Binary Bit (`0` or `1`)** -- Single base-2 digit processed by digital hardware. |
| **Customer A, Customer B, Neighbor Clerk** | **Inputs $A$, $B$, and $C_{\text{in}}$ (Carry-In)** -- The two operand bits plus the carry from the less significant bit stage. |
| **Loose coin kept in your tray** | **Sum Output ($S$)** -- The resulting bit for the current column. |
| **Sealed pair-packet passed to the left** | **Carry-Out ($C_{\text{out}}$)** -- The carry bit forwarded to the next higher bit column. |
| **"Keep `1` only when an ODD number (`1` or `3`) arrive"** | **3-Input XOR Function ($S = A \oplus B \oplus C_{\text{in}}$)** -- Odd-parity detector built by cascading two 2-input XOR gates. |
| **"Pass `1` whenever AT LEAST TWO (`2` or `3`) arrive"** | **3-Input Majority Function ($C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)$)** -- Outputs `1` when 2 or 3 inputs are `1`. |
| **Simple 2-coin helper** | **Half Adder** -- Adds 2 bits only (1 XOR gate for partial sum + 1 AND gate for partial carry). |
| **Final watcher ("Did EITHER helper bundle a pair?")** | **OR Gate** -- Combines the two Half Adder carries into the final $C_{\text{out}}$. |
| **Lining up desks side-by-side for huge numbers** | **Ripple-Carry Adder (Multi-bit Binary Adder)** -- Chaining $n$ Full Adders ($C_{\text{out}}$ of bit $i$ feeds $C_{\text{in}}$ of bit $i+1$). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Formal Definition & Logic Circuit Architecture

A **1-bit Full Adder** is a **combinational logic circuit** with **3 inputs** ($A, B, C_{\text{in}}$) and **2 outputs** ($S, C_{\text{out}}$) that computes the arithmetic sum of three single-bit binary numbers.

Built from **2 Half Adders + 1 OR gate** (total: **2 XOR, 2 AND, 1 OR**):

```text
                Half Adder 1                 Half Adder 2
         +----------------------+     +------------------------+
A ---+---|---\                  |     |                        |
     |   |    [ XOR 1 ]-- P ----|--+--|---\                    |
B ---|-+-|---/           (A^B)  |  |  |    [ XOR 2 ]-----------+---> S = A XOR B XOR Cin
     | | |                      |  |  |---/                    |
     | | |                      |  |  | ^                      |
     | | |                      |  |  | |                      |
Cin -|-|-|----------------------|--|--+-+--+                   |
     | | |                      |  |       |                   |
     | | |                      |  +---[ AND 2 ]--- C2 ---+    |
     | | |                      |   Cin*(A XOR B)         |    |
     | | |                      +-------------------------+----+
     | | |                                                +---[ OR ]---> Cout = AB + Cin(A XOR B)
     +-|-|-------[ AND 1 ]---------------- C1 ------------+
       +-|-------/   (AB)
         +----------------------+
```

Intermediate signals:
- $P = A \oplus B$ (Half Adder 1 Sum)
- $C_1 = A \cdot B$ (Half Adder 1 Carry)
- $S = P \oplus C_{\text{in}} = A \oplus B \oplus C_{\text{in}}$ (Half Adder 2 Sum)
- $C_2 = C_{\text{in}} \cdot P = C_{\text{in}}(A \oplus B)$ (Half Adder 2 Carry)
- $C_{\text{out}} = C_1 + C_2 = AB + C_{\text{in}}(A \oplus B)$ (Final OR gate)

---

### B. Complete 8-Row Truth Table

| Row ($m_i$) | $A$ | $B$ | $C_{\text{in}}$ | Decimal Sum ($A+B+C_{\text{in}}$) | 2-Bit Binary `(Cout S)` | Sum ($S$) | Carry-Out ($C_{\text{out}}$) |
|---|---|---|---|---|---|---|---|
| $m_0$ | `0` | `0` | `0` | `0` | `00` | **`0`** | **`0`** |
| $m_1$ | `0` | `0` | `1` | `1` | `01` | **`1`** | **`0`** |
| $m_2$ | `0` | `1` | `0` | `1` | `01` | **`1`** | **`0`** |
| $m_3$ | `0` | `1` | `1` | `2` | `10` | **`0`** | **`1`** |
| $m_4$ | `1` | `0` | `0` | `1` | `01` | **`1`** | **`0`** |
| $m_5$ | `1` | `0` | `1` | `2` | `10` | **`0`** | **`1`** |
| $m_6$ | `1` | `1` | `0` | `2` | `10` | **`0`** | **`1`** |
| $m_7$ | `1` | `1` | `1` | `3` | `11` | **`1`** | **`1`** |

---

### C. Step-by-Step Algebraic Proof of Both Expressions

#### 1. Sum Expression ($S$)
Read all rows where $S = 1$ (minterms $m_1, m_2, m_4, m_7$):

$$S = \overline{A}\overline{B}C_{\text{in}} + \overline{A}B\overline{C_{\text{in}}} + A\overline{B}\overline{C_{\text{in}}} + ABC_{\text{in}}$$

Group terms by $C_{\text{in}}$ and $\overline{C_{\text{in}}}$:

$$S = C_{\text{in}}(\overline{A}\overline{B} + AB) + \overline{C_{\text{in}}}(\overline{A}B + A\overline{B})$$

Recall that $\overline{A}B + A\overline{B} = A \oplus B$ and $\overline{A}\overline{B} + AB = \overline{A \oplus B}$ (XNOR). Let $P = A \oplus B$:

$$S = C_{\text{in}}\overline{P} + \overline{C_{\text{in}}}P = P \oplus C_{\text{in}} = \mathbf{A \oplus B \oplus C_{\text{in}}}$$

#### 2. Carry-Out Expression ($C_{\text{out}}$)
Read all rows where $C_{\text{out}} = 1$ (minterms $m_3, m_5, m_6, m_7$):

$$C_{\text{out}} = \overline{A}BC_{\text{in}} + A\overline{B}C_{\text{in}} + AB\overline{C_{\text{in}}} + ABC_{\text{in}}$$

**Form 1 (Direct Circuit Form -- 2 Half Adders + OR):**
Factor $C_{\text{in}}$ from the first two terms and $AB$ from the last two terms:

$$C_{\text{out}} = C_{\text{in}}(\overline{A}B + A\overline{B}) + AB(\overline{C_{\text{in}}} + C_{\text{in}})$$

Since $\overline{C_{\text{in}}} + C_{\text{in}} = 1$ and $\overline{A}B + A\overline{B} = A \oplus B$:

$$C_{\text{out}} = \mathbf{AB + C_{\text{in}}(A \oplus B)}$$

**Form 2 (Equivalent Minimized SOP Form -- 3-Pair Majority):**
Duplicate $ABC_{\text{in}}$ twice using Idempotent Law ($X + X = X$) to pair with each of the other three terms:

$$C_{\text{out}} = (\overline{A}BC_{\text{in}} + ABC_{\text{in}}) + (A\overline{B}C_{\text{in}} + ABC_{\text{in}}) + (AB\overline{C_{\text{in}}} + ABC_{\text{in}})$$

$$C_{\text{out}} = BC_{\text{in}}(\overline{A} + A) + AC_{\text{in}}(\overline{B} + B) + AB(\overline{C_{\text{in}}} + C_{\text{in}}) = \mathbf{AB + BC_{\text{in}} + AC_{\text{in}}}$$

Both forms are 100% logically identical!

---

### D. Concrete Multi-Bit Walkthrough: Adding `0110 (6) + 0111 (7)` Using 4 Full Adders

Watch four 1-bit Full Adders chain together from right (Bit 0) to left (Bit 3), starting with initial $C_{\text{in}} = 0$:

| Bit Position | $A_i$ | $B_i$ | $C_{\text{in}}$ | Total `1`s | $S_i = A_i \oplus B_i \oplus C_{\text{in}}$ | $C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)$ | Passed To |
|---|---|---|---|---|---|---|---|
| **Bit 0 (LSB)** | `0` | `1` | `0` | `1` | **`1`** | `0` | Bit 1 $C_{\text{in}}$ |
| **Bit 1** | `1` | `1` | `0` | `2` | **`0`** | `1` | Bit 2 $C_{\text{in}}$ |
| **Bit 2** | `1` | `1` | `1` | `3` | **`1`** | `1` | Bit 3 $C_{\text{in}}$ |
| **Bit 3 (MSB)** | `0` | `0` | `1` | `1` | **`1`** | `0` | Final Carry |

Read the Sum bits from Bit 3 down to Bit 0: **`1101` in binary = $8 + 4 + 0 + 1 = 13$** ($6 + 7 = 13$, exact match!).

---

### E. Why This Works & Why Not Other Approaches

- **Why not use Half Adders alone for multi-bit addition?**
  A Half Adder only accepts 2 inputs ($A, B$) and has **no $C_{\text{in}}$ pin**. It works only for the rightmost bit (Bit 0), where there is no incoming carry. From Bit 1 upward, you MUST accept $C_{\text{in}}$ -- requiring a Full Adder.
- **Why does the 2-Half-Adder + OR design use fewer gates than direct SOP?**
  The direct SOP form $C_{\text{out}} = AB + BC_{\text{in}} + AC_{\text{in}}$ requires **3 AND gates + 1 three-input OR gate** for Carry alone (plus 2 XORs for Sum = 6 gates). Because the Sum path ALREADY computes $A \oplus B$, reusing that wire inside $C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)$ saves an AND gate (only **2 XOR + 2 AND + 1 OR = 5 gates**)!
- **Why can't $C_1$ and $C_2$ ever both be `1` at the same time?**
  If $C_1 = AB = 1$, then $A = 1$ and $B = 1$, which makes $A \oplus B = 0$, forcing $C_2 = C_{\text{in}} \cdot 0 = 0$. Therefore, the final OR gate could even be replaced by an XOR gate with identical behavior (though an OR gate is simpler and faster in hardware).

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **1-sentence Definition:** State that a 1-bit Full Adder adds 3 bits ($A, B, C_{\text{in}}$) to produce Sum ($S$) and Carry-Out ($C_{\text{out}}$).
2. **Complete 8-Row Truth Table:** List inputs `000` through `111` cleanly with both $S$ and $C_{\text{out}}$ columns.
3. **Algebraic Derivation:** Derive $S = A \oplus B \oplus C_{\text{in}}$ and $C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)$ (also note the equivalent SOP form $AB + BC_{\text{in}} + AC_{\text{in}}$).
4. **Neatly Labeled Logic Diagram:** Draw **2 XOR + 2 AND + 1 OR** clearly showing how two Half Adders connect via one OR gate.

### Common Exam Traps to Avoid
- **Instant Truth-Table Zero-Error Check:** Never guess rows from memory -- simply add $A + B + C_{\text{in}}$ in decimal (`0, 1, 2, 3`) and write the 2-bit binary answer (`00, 01, 10, 11`). Left bit = $C_{\text{out}}$, right bit = $S$.
- **Half Adder vs. Full Adder Gate Count MCQ:** Half Adder = `1 XOR + 1 AND` (2 gates); Full Adder = `2 Half Adders + 1 OR` = `2 XOR + 2 AND + 1 OR` (5 gates).
- **Missing the $m_7$ Row (`1, 1, 1`):** Students sometimes mistakenly write $S = 0, C_{\text{out}} = 1$ for `1 + 1 + 1`. Remember `1 + 1 + 1 = 3 = 11` in binary -> **BOTH $S = 1$ AND $C_{\text{out}} = 1$**!
