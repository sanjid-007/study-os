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
quickSummary: "1. An active-high 2-to-4 decoder takes inputs (x, y) and activates exactly one minterm output line D0..D3 (D0 = x'y', D1 = x'y, D2 = xy', D3 = xy).\n2. Half Adder outputs map directly to those minterms: Sum S = m1 + m2 = D1 + D2 (one 2-input OR gate) and Carry C = m3 = D3 (direct wire, zero gates).\n3. Total hardware required: ONE active-high 2-to-4 decoder and ONE 2-input OR gate (D0 remains unused)."
memoryHook: "Wire the workshop's 4-bulb sorting box straight to the two goal lamps: combine Bulb 1 and Bulb 2 through one Either-One box for Sum, and run a plain wire straight from Bulb 3 for Carry!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Two-Switch Inspection Board.** Imagine an electrical workshop with two wall switches -- Switch X and Switch Y -- where each switch can only be flipped **Down** (counting as `0`) or **Up** (counting as `1`). Together, there are exactly four possible positions the two switches can sit in: both down (`00`), only Y up (`01`), only X up (`10`), or both up (`11`). Mounted below them is a neat pre-built **4-Bulb Sorting Box** wired so that for every switch position, **strictly one** of its four bulbs glows bright while the other three stay dark:
- **Bulb 0** glows ONLY when both switches are down (`00`).
- **Bulb 1** glows ONLY when only Y is up (`01`).
- **Bulb 2** glows ONLY when only X is up (`10`).
- **Bulb 3** glows ONLY when both switches are up (`11`).

**Scene 2: Building a Two-Lamp Adding Board.** Now the foreman asks an apprentice to wire two final indicator lamps that show the total count of raised switches (`0 + 0 = 0`, `0 + 1 = 1`, `1 + 0 = 1`, and `1 + 1 = 2`, written in two-lamp style as "0 here, carry 1 to the next column"):
- The **Single-Up Lamp** must glow whenever *exactly one* switch is up -- meaning either position `01` **or** position `10`.
- The **Both-Up Lamp** must glow ONLY when *both* switches are up -- position `11`.

**Scene 3: One Simple Combiner Box and One Straight Wire.** Look how effortlessly the 4-Bulb Sorting Box solves the whole job! Since Bulb 1 already detects `01` and Bulb 2 already detects `10`, the apprentice simply feeds wires from Bulb 1 and Bulb 2 into a single **"Either-One" combiner box** -- if either bulb glows, the Single-Up Lamp lights up! Better yet, Bulb 3 *already* glows exclusively when both switches are up (`11`), so the apprentice needs **zero extra boxes** for the Both-Up Lamp -- just one plain wire straight from Bulb 3! Bulb 0 stays cleanly unplugged, and the entire adding machine works flawlessly for all four switch positions.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two wall switches X and Y (Down = `0`, Up = `1`) | **1-Bit Binary Inputs ($x, y$)** of the Half Adder |
| Pre-built 4-Bulb Sorting Box lighting strictly 1 bulb | **Active-High `2:4` Decoder** generating all 4 minterms $D_0, D_1, D_2, D_3$ |
| Bulb 0, Bulb 1, Bulb 2, Bulb 3 | **Minterms $m_0 = \overline{x}\overline{y}$, $m_1 = \overline{x}y$, $m_2 = x\overline{y}$, $m_3 = xy$** |
| Single-Up Lamp + Both-Up Lamp | **Half Adder Outputs:** Sum ($S = x \oplus y$) and Carry ($C = x \cdot y$) |
| "Either-One" combiner box taking Bulb 1 and Bulb 2 | **2-Input `OR` Gate** realizing $S = D_1 + D_2$ |
| Plain straight wire from Bulb 3 (no extra box) | **Direct Connection ($C = D_3$)** requiring `0` external gates |
| Leaving Bulb 0 cleanly unplugged | **Unused Output ($D_0$)** since `0 + 0` yields $S = 0, C = 0$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Half Adder Truth Table & Canonical Sum-of-Minterms

A **Half Adder** is a combinational circuit that adds two 1-bit binary operands $x$ and $y$ to produce a 1-bit **Sum ($S$)** and a 1-bit **Carry ($C$)**:

| Input $x$ | Input $y$ | Binary Sum ($x + y$) | Minterm Index | Sum ($S$) | Carry ($C$) |
|---|---|---|---|---|---|
| `0` | `0` | `00` | $m_0$ | `0` | `0` |
| `0` | `1` | `01` | $m_1$ | `1` | `0` |
| `1` | `0` | `01` | $m_2$ | `1` | `0` |
| `1` | `1` | `10` | $m_3$ | `0` | `1` |

Reading the `1`-rows in Sum-of-Minterms (canonical SOP) form:

$$S(x, y) = \overline{x}y + x\overline{y} = x \oplus y = \sum m(1, 2)$$

$$C(x, y) = x \cdot y = \sum m(3)$$

### Step 2: Active-High `2:4` Decoder Truth Table

An active-high `2:4` decoder decodes the 2-bit input $(x, y)$ into 4 mutually exclusive minterm outputs $D_0, D_1, D_2, D_3$ (assuming Enable $E = 1$):

| Input $x$ | Input $y$ | $D_0 = \overline{x}\overline{y}$ | $D_1 = \overline{x}y$ | $D_2 = x\overline{y}$ | $D_3 = xy$ |
|---|---|---|---|---|---|
| `0` | `0` | **`1`** | `0` | `0` | `0` |
| `0` | `1` | `0` | **`1`** | `0` | `0` |
| `1` | `0` | `0` | `0` | **`1`** | `0` |
| `1` | `1` | `0` | `0` | `0` | **`1`** |

### Step 3: Exact Output Equations & Hardware Count

Because each decoder output equals its corresponding minterm ($D_k = m_k$):

$$S = D_1 + D_2 \quad \text{(implemented using ONE 2-input OR gate)}$$

$$C = D_3 \quad \text{(direct wire from } D_3\text{; ZERO extra gates needed)}$$

- **Minimal Hardware Summary:** `1` active-high `2:4` decoder + `1` two-input `OR` gate (`D0` left unconnected).

### Complete Circuit Block Diagram

```text
                 +---------------+
                 |               |--- D0  (Unused / No Connection)
                 |               |
   x ----------->|     2 : 4     |--- D1 ---+
                 |               |          |   +-------+
                 |    Decoder    |          +-->|  OR   |------> S = D1 + D2 (Sum)
   y ----------->|  (Active-High)|          +-->| Gate  |
                 |               |--- D2 ---+   +-------+
                 |               |
                 |               |--- D3 ----------------------> C = D3      (Carry)
                 +---------------+
                       ^
                       |
                    E = 1 (Enable, if present)
```

### Input-by-Input Dry-Run Verification

| Applied `(x, y)` | Active Decoder Line | `OR(D1, D2)` -> `S` | Direct `D3` -> `C` | Matches `x + y`? |
|---|---|---|---|---|
| `(0, 0)` | `D0 = 1` (others `0`) | `0 + 0 = 0` | `0` | `0 + 0 = 00` (Exact match) |
| `(0, 1)` | `D1 = 1` (others `0`) | `1 + 0 = 1` | `0` | `0 + 1 = 01` (Exact match) |
| `(1, 0)` | `D2 = 1` (others `0`) | `0 + 1 = 1` | `0` | `1 + 0 = 01` (Exact match) |
| `(1, 1)` | `D3 = 1` (others `0`) | `0 + 0 = 0` | `1` | `1 + 1 = 10` (Exact match) |

### Why This Works & Why Not

- **Why a decoder + OR gates can implement ANY Boolean function of $n$ variables:** Every $n$-variable Boolean function has a unique canonical Sum-of-Minterms expansion. An $n : 2^n$ decoder pre-computes every single minterm $m_0 \dots m_{2^n - 1}$ in hardware, so summing the required minterms with OR gates directly synthesizes any combinational output -- even multiple outputs (`S` and `C`) sharing the same single decoder!
- **Why you do NOT need an OR gate for Carry ($C$):** Since $C = \Sigma m(3)$ contains only **one** minterm, tapping $D_3$ directly saves a gate and avoids unnecessary propagation delay.
- **What changes if the `2:4` decoder is Active-Low (like IC 74139)?** An active-low decoder outputs inverted minterms $\overline{D_k}$ (`0` when selected, `1` otherwise). By De Morgan's Law:
  - $S = D_1 + D_2 = \overline{\overline{D_1} \cdot \overline{D_2}}$ -> replace the `OR` gate with a **`NAND` gate**!
  - $C = D_3 = \overline{\overline{D_3}}$ -> add one **`NOT` gate** (inverter) on $\overline{D_3}$!
- **Why a Half Adder cannot add multi-bit columns directly (vs. Full Adder):** A Half Adder has no `Carry-In` ($C_{\text{in}}$) input, so it works only for the least-significant bit position. Extending to a **Full Adder** ($x, y, C_{\text{in}}$) uses a **`3:8` decoder** + **two 4-input OR gates**: $S = D_1 + D_2 + D_4 + D_7$ and $C_{\text{out}} = D_3 + D_5 + D_6 + D_7$.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Draw the **Half Adder Truth Table** and write canonical minterm equations: $S = \Sigma m(1, 2)$ and $C = \Sigma m(3)$.
2. Draw the **`2:4` Decoder Truth Table** clearly listing $D_0, D_1, D_2, D_3$ as $\overline{x}\overline{y}, \overline{x}y, x\overline{y}, xy$.
3. State explicitly: $S = D_1 + D_2$ and $C = D_3$ (1 decoder + 1 two-input OR gate).
4. Draw the crisp labeled **block diagram** showing `x, y` entering the `2:4` decoder, `D0` unused, `D1` & `D2` entering the `OR` gate -> `S`, and `D3` wired straight to `C`.

### High-Yield Traps to Avoid
1. **Active-High vs. Active-Low Confusion:** Standard textbook problems assume an **active-high** decoder (use `OR`). If a question puts bubbles on the decoder outputs (active-low), switch `OR` -> **`NAND`** and invert $\overline{D_3}$ for `C`!
2. **Adding a Redundant Gate on `D3`:** Never waste a second OR gate on `D3` alone; Carry connects directly (`C = D3`) with `0` extra gates.
3. **Swapping MSB/LSB Pin Order (`x, y`):** Keep input ordering consistent between both tables (`x` as MSB weight `2`, `y` as LSB weight `1`), so `01 -> D1` and `10 -> D2`.
