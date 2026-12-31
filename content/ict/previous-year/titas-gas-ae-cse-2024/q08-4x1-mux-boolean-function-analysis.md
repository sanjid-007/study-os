---
id: titas-2024-q8
title: 4x1 Multiplexer Circuit Analysis -- Deriving F(A, B, C) = (A·B) XOR C = Sum m(1, 3, 5, 6)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Multiplexer Circuit Analysis
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 10
hasErrata: false
inMistakeVault: true
quickSummary: "1. In the given 4x1 MUX circuit, select lines are S1 = B and S0 = C, while data inputs are wired to I0 = 0, I1 = 1, I2 = A, and I3 = A' (via an inverter on A).\n2. Apply the standard 4x1 MUX output equation F = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3 = B'C'(0) + B'C(1) + BC'(A) + BC(A') = B'C + ABC' + A'BC.\n3. Checking all 8 rows of (A, B, C) gives canonical minterms F(A, B, C) = Sum m(1, 3, 5, 6), minimal SOP F = A'C + B'C + ABC', and ultra-compact form F(A, B, C) = (A·B) XOR C!"
memoryHook: "A 4-track railway selector switch controlled by (B, C): Track 00 sends '0', Track 01 sends '1', Track 10 sends A straight through, and Track 11 flips A upside down (A') -- plug all four into the MUX equation and out pops (A·B) XOR C!"
version: 1
tags:
  - multiplexer
  - 4x1-mux
  - boolean-algebra
  - k-map
  - digital-logic
  - titas-gas
  - buet
  - written
---

## Problem Statement

Determine the **Boolean function $F(A, B, C)$** (in simplified algebraic form, minterm list $\sum m$, and full truth table) implemented by the given **4×1 Multiplexer (MUX)** circuit, where:
- Select lines: **$S_1 = B$**, **$S_0 = C$**
- Data inputs: **$I_0 = 0$**, **$I_1 = 1$**, **$I_2 = A$**, **$I_3 = \bar{A}$** (with a `NOT` gate on `A` feeding $I_3$).

```text
               +-------------+
   A --+-[>|o--| I3          |
       +-------| I2   4x1    |
   1 ----------| I1   MUX    |-----> F(A, B, C)
   0 ----------| I0  S1  S0  |
               +-----+---+---+
                     |   |
                     B   C
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: A 4-Channel TV Selector Box Controlled by Two Switches.**
Imagine a tiny TV selector box with **4 input ports** (`Channel 0`, `Channel 1`, `Channel 2`, `Channel 3`) and **1 single screen** (`F`). Two switches on the bottom — **`B` (left digit)** and **`C` (right digit)** — form a 2-bit channel number (`00`, `01`, `10`, `11`) that decides which exact input port appears on the screen!

**Scene 2: Checking What Is Plugged Into Each of the 4 Ports.**
Walk behind the box and read the four cables plugged into the 4 input ports:
- **Channel `00` (`B = 0, C = 0`):** Plugged into constant **`0`** (screen is ALWAYS dark!).
- **Channel `01` (`B = 0, C = 1`):** Plugged into constant **`1`** (screen is ALWAYS bright!).
- **Channel `10` (`B = 1, C = 0`):** Plugged straight into wire **`A`** (screen mirrors whatever `A` is!).
- **Channel `11` (`B = 1, C = 1`):** Plugged into a flip-box on `A` (**`NOT A`** — screen shows the exact opposite of `A`!).

**Scene 3: Watching the Surprisingly Simple Pattern Emerge!**
Look closely at what that 4-port selector actually does to all 8 combinations of `(A, B, C)`:
- Whenever `A` and `B` are **NOT both `1`** (`A·B = 0`), the screen simply outputs **`C`**!
- Whenever `A` and `B` **ARE both `1`** (`A·B = 1`), the screen outputs **`NOT C`**!
Wait — outputting `C` when a switch is `0`, and flipping `C` when a switch is `1`, is the exact textbook definition of **XOR**! So this entire 4×1 MUX quietly computes **`(A · B) XOR C`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Digital Logic Term & What It Does |
|---|---|
| 4-channel selector box routing 1 of 4 inputs to 1 screen | **4×1 Multiplexer (MUX):** Combinational selector using $2$ select lines ($S_1, S_0$) to pass 1 of $2^2 = 4$ data inputs ($I_0$–$I_3$) to output $F$ |
| Bottom switches `(B, C)` picking channel `00, 01, 10, 11` | **Select Lines (`S1 = B`, `S0 = C`):** Binary selector code picking active channel $I_k$ |
| Cables plugged into ports `I0..I3` (`0, 1, A, A'`) | **Data Inputs:** Logic values routed to output $F$ for each $(B, C)$ combination |
| Adding up all 4 channel rules into one formula | **Characteristic 4×1 MUX Equation:** $F = \bar{S}_1\bar{S}_0 I_0 + \bar{S}_1 S_0 I_1 + S_1 \bar{S}_0 I_2 + S_1 S_0 I_3$ |
| Listing every input row where the screen lights up (`1`) | **Canonical Sum of Minterms:** $F(A, B, C) = \sum m(1, 3, 5, 6)$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Write the Standard 4×1 MUX Characteristic Equation

For any 4×1 Multiplexer with select lines $(S_1, S_0)$ and data inputs $(I_0, I_1, I_2, I_3)$:

$$F = \bar{S}_1 \bar{S}_0 I_0 + \bar{S}_1 S_0 I_1 + S_1 \bar{S}_0 I_2 + S_1 S_0 I_3$$

### Step 2: Substitute the Exact Circuit Connections

From the given schematic:
- $S_1 = B$, $S_0 = C$
- $I_0 = 0$, $I_1 = 1$, $I_2 = A$, $I_3 = \bar{A}$

Substituting directly into the MUX equation:

$$F(A, B, C) = \bar{B}\bar{C}(0) + \bar{B}C(1) + B\bar{C}(A) + BC(\bar{A})$$

$$F(A, B, C) = \bar{B}C + AB\bar{C} + \bar{A}BC$$

---

### Step 3: Complete 8-Row Truth Table Verification (MSB = `A`, LSB = `C`)

| Minterm | `A` | `B` (`S1`) | `C` (`S0`) | Selected Input Line | Output $F(A, B, C)$ | Check $(AB) \oplus C$ |
|---|---|---|---|---|---|---|
| $m_0$ | `0` | `0` | `0` | $I_0 = 0$ | **`0`** | $0 \oplus 0 = 0$ |
| $m_1$ | `0` | `0` | `1` | $I_1 = 1$ | **`1`** | $0 \oplus 1 = 1$ |
| $m_2$ | `0` | `1` | `0` | $I_2 = A = 0$ | **`0`** | $0 \oplus 0 = 0$ |
| $m_3$ | `0` | `1` | `1` | $I_3 = \bar{A} = 1$ | **`1`** | $0 \oplus 1 = 1$ |
| $m_4$ | `1` | `0` | `0` | $I_0 = 0$ | **`0`** | $0 \oplus 0 = 0$ |
| $m_5$ | `1` | `0` | `1` | $I_1 = 1$ | **`1`** | $0 \oplus 1 = 1$ |
| $m_6$ | `1` | `1` | `0` | $I_2 = A = 1$ | **`1`** | $1 \oplus 0 = 1$ |
| $m_7$ | `1` | `1` | `1` | $I_3 = \bar{A} = 0$ | **`0`** | $1 \oplus 1 = 0$ |

Every single row matches 100%!

---

### Step 4: Canonical Minterm List, Minimal SOP (K-Map) & Compact XOR Form

1. **Canonical Sum of Minterms:**
   $$F(A, B, C) = \sum m(1, 3, 5, 6)$$

2. **3-Variable K-Map Simplification (Minimal SOP):**
   ```text
            BC
        A \ 00  01  11  10
        --+----------------
        0 |  0 | 1 | 1 | 0   (m1, m3 -> group A'C)
        1 |  0 | 1 | 0 | 1   (m1, m5 -> group B'C; m6 alone -> ABC')
   ```
   - Pair $\{m_1, m_3\} = \bar{A}C$
   - Pair $\{m_1, m_5\} = \bar{B}C$
   - Isolated $\{m_6\} = AB\bar{C}$

   $$\mathbf{F(A, B, C) = \bar{A}C + \bar{B}C + AB\bar{C}}$$

   *(Verify algebraically from Step 2: $\bar{B}C + \bar{A}BC = C(\bar{B} + \bar{A}B) = C(\bar{B} + \bar{A}) = \bar{A}C + \bar{B}C$! Exact match!)*

3. **Ultra-Compact XOR Form (via De Morgan's Law):**
   $$F(A, B, C) = (\bar{A} + \bar{B})C + (AB)\bar{C} = (\overline{AB})C + (AB)\bar{C} = \mathbf{(A \cdot B) \oplus C}$$

### Why This Works & Why Not

- **Why a 4×1 MUX (only 2 select lines!) can implement ANY 3-variable Boolean function $F(A, B, C)$:** Even though a 4×1 MUX only has 2 select pins ($S_1, S_0$), feeding the 3rd variable ($A$, $\bar{A}$, `0`, or `1`) onto the 4 data inputs lets you program the output for **all $2^3 = 8$ minterms** independently — cutting hardware size in half compared to an 8×1 MUX!
- **Why pin order $(S_1, S_0) = (B, C)$ MUST be checked carefully:** Notice $I_3$ is on TOP and $I_0$ is on the BOTTOM in this schematic, while $S_1 = B$ is on the left and $S_0 = C$ is on the right! Swapping $S_1$ and $S_0$ (or reversing $I_0$ and $I_3$) completely changes the resulting Boolean function! Always read pin labels directly off the diagram box!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **List all pin assignments explicitly first:** $S_1 = B$, $S_0 = C$, $I_0 = 0$, $I_1 = 1$, $I_2 = A$, $I_3 = \bar{A}$.
2. **Write the general 4×1 MUX equation** and substitute to obtain $F = \bar{B}C + AB\bar{C} + \bar{A}BC$.
3. **Write the complete 8-row truth table** (confirming **$F(A, B, C) = \sum m(1, 3, 5, 6)$**).
4. **Simplify cleanly to BOTH** minimal SOP (**$\bar{A}C + \bar{B}C + AB\bar{C}$**) AND compact XOR form (**$(A \cdot B) \oplus C$**) — guaranteed full BUET marks!

### High-Yield Exam Traps
1. **Reading $I_0$ at the Top Instead of the Bottom:** Look closely at the MUX box — here **`I3` is at the top** (`A'`) and **`I0` is at the bottom** (`0`)! Always match each wire to its printed pin label (`I0, I1, I2, I3`), never assume top = `I0`!
2. **Missing the Inverter Bubble on `I3`:** `A` goes straight to `I2`, while `A` passes through a **`NOT` gate** into `I3` (`A'`)!
3. **Stopping Before Simplifying $\bar{B}C + \bar{A}BC$:** Remember the Absorption/Redundancy identity $\bar{B} + \bar{A}B = \bar{B} + \bar{A}$, which cleanly simplifies $\bar{B}C + \bar{A}BC$ into $\bar{A}C + \bar{B}C = (\overline{AB})C$!
