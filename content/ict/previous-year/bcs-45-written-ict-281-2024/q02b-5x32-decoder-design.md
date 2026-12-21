---
id: bcs45-ict281-q02b
title: Designing a 5x32 Decoder Using Four 3x8 Decoders and One 2x4 Decoder
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Combinational Circuits & Decoder Expansion
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. Feed the 2 most-significant bits (I4, I3) into the 2x4 decoder so its 4 mutually exclusive outputs (Y0..Y3) drive the Enable (EN) pins of the four 3x8 decoders.\n2. Wire the 3 least-significant bits (I2, I1, I0) in parallel to the select inputs of all four 3x8 decoders.\n3. For any 5-bit input, exactly one 3x8 block is enabled (picking 1 of 4 groups of 8) and activates exactly 1 output line among D0..D31."
memoryHook: "Lakeside Resort has 4 wings of 8 cottages: the Lobby Attendant reads the first 2 lantern shutters to unlock 1 wing, and the Wing Attendant reads the last 3 shutters to open 1 cottage door."
version: 2
tags:
  - digital-logic
  - decoder
  - combinational-circuits
  - block-diagram
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Design a **$5 \times 32$ decoder** using **four $3 \times 8$ decoders** and **one $2 \times 4$ decoder**. Show the complete **block diagram** construction and explain its operation.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Thirty-Two Cottages Without a Giant Panel:** A lakeside resort has **32 private cottages** numbered `0` through `31`, grouped neatly into **4 garden wings** of **8 cottages** each (`0–7`, `8–15`, `16–23`, and `24–31`). Each arriving guest carries a wooden card showing **5 tiny shutters**, each open or closed. Having no giant 32-switch board, the manager uses **one small 4-wing lobby panel** (reads 2 shutters and sends power to 1 of 4 paths) plus **four 8-cottage wing panels** (each reads 3 shutters and unlatches 1 of 8 doors).

**Scene 2 — One Wing Awakens While Three Stay Locked:** When a guest inserts a card, the **Lobby Attendant** checks strictly the **leftmost 2 shutters**. Those two shutters route master power to **exactly one garden wing**, waking up its wing panel while leaving the other three wing panels unpowered and dark so none of their 24 doors can ever open by mistake.

**Scene 3 — One Shared Pattern Opens One Exact Door:** Simultaneously, the **rightmost 3 shutters** travel through a shared corridor tube to all four wing panels at once. Every wing attendant receives the exact same 3-shutter room pattern, yet three attendants sit powerless. Only the single awakened wing attendant unlatches the matching cottage — opening **one and only one door** out of all 32!

**Scene 4 — Why Reversing the Shutters Scrambles the Resort:** Earlier, a hasty carpenter wired the *rightmost* 2 shutters to the lobby and the *leftmost* 3 to the wings. Guests immediately landed at jumbled doors jumping by fours (`0, 4, 8, 12...`) instead of clean contiguous wings. Keeping the leftmost 2 shutters at the lobby and sharing the rightmost 3 across all four wings ensures every card unlocks its exact numbered cottage.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 5-shutter key-card (`open`/`closed`) | **5-Bit Binary Input ($I_4 I_3 I_2 I_1 I_0$)** — represents $2^5 = 32$ unique addresses (`00000` to `11111`). |
| 32 cottage doors (only 1 opens at a time) | **32 One-Hot Outputs ($D_0 \dots D_{31}$)** — exactly one output line is HIGH (`1`) while the other 31 stay LOW (`0`). |
| Small 4-wing Lobby Panel reading leftmost 2 shutters | **$2 \times 4$ Selector Decoder** fed by the two **Most Significant Bits (`MSB`: $I_4, I_3$)** to choose 1 of 4 blocks. |
| Master power line unlocking one wing at a time | **Enable (`EN`) Input Pin** — driven by mutually exclusive outputs $Y_0, Y_1, Y_2, Y_3$ of the $2 \times 4$ decoder. |
| Four 8-cottage Wing Panels sharing rightmost 3 shutters | **Four $3 \times 8$ Output Decoders (`DEC 0`–`DEC 3`)** wired in parallel to the three **Least Significant Bits (`LSB`: $I_2, I_1, I_0$)**. |
| Master resort power switch for the Lobby Panel | **Master Enable (`E`)** on the $2 \times 4$ decoder — when `E = 0`, all 32 outputs become `0`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Architecture & Pin-Mapping Specification

An $n \times 2^n$ binary decoder converts an $n$-bit binary code into $2^n$ mutually exclusive (one-hot) output lines. To build a **$5 \times 32$ decoder** hierarchically from smaller ICs:

- **Stage 1 — Block Selector (One $2 \times 4$ Decoder):**
  - **Inputs:** $I_4$ (MSB) and $I_3$, plus a master active-high enable $E$ (set $E = 1$ for normal operation).
  - **Outputs:** $Y_0, Y_1, Y_2, Y_3$ represent the four minterms of $(I_4, I_3)$:
    $$Y_0 = E \cdot \overline{I_4}\overline{I_3}, \quad Y_1 = E \cdot \overline{I_4}I_3, \quad Y_2 = E \cdot I_4\overline{I_3}, \quad Y_3 = E \cdot I_4 I_3$$
  - Each output $Y_k$ connects directly to the **Enable (`EN`)** pin of $3 \times 8$ decoder `DEC k`.

- **Stage 2 — Output Stage (Four $3 \times 8$ Decoders):**
  - **Inputs:** $I_2, I_1, I_0$ connect in **parallel** to inputs $(A_2, A_1, A_0)$ of all four $3 \times 8$ decoders.
  - **Outputs:**
    - `DEC 0` drives $D_0 \dots D_7$ (active when $Y_0 = 1$)
    - `DEC 1` drives $D_8 \dots D_{15}$ (active when $Y_1 = 1$)
    - `DEC 2` drives $D_{16} \dots D_{23}$ (active when $Y_2 = 1$)
    - `DEC 3` drives $D_{24} \dots D_{31}$ (active when $Y_3 = 1$)

### Truth / Output-Range Mapping Table

| Master $E$ | $I_4$ | $I_3$ | Active $2 \times 4$ Line | Enabled $3 \times 8$ Decoder | Active Output Range (Selected by $I_2 I_1 I_0$) |
|---|---|---|---|---|---|
| `0` | `X` | `X` | None (`0000`) | None | All $D_0 \dots D_{31} = 0$ |
| `1` | `0` | `0` | $Y_0 = 1$ | **DEC 0** | $D_0 \dots D_7$ |
| `1` | `0` | `1` | $Y_1 = 1$ | **DEC 1** | $D_8 \dots D_{15}$ |
| `1` | `1` | `0` | $Y_2 = 1$ | **DEC 2** | $D_{16} \dots D_{23}$ |
| `1` | `1` | `1` | $Y_3 = 1$ | **DEC 3** | $D_{24} \dots D_{31}$ |

### Complete Block Diagram

```text
           I2  I1  I0  (Shared 3-bit bus to all four 3x8 decoders)
            |   |   |
            +---+---+------------------------+
            |   |   |                        |
            |   |   |    +------------+      |
            |   |   +--->| A2  A1  A0 |---> D0
            |   |        |  3x8 DEC 0 |  :
            |   |  +---->| EN         |---> D7
            |   |  |     +------------+
            |   |  |
            |   |  |     +------------+
            |   +--+---->| A2  A1  A0 |---> D8
            |   |  |     |  3x8 DEC 1 |  :
            |   |  | +-->| EN         |---> D15
            |   |  | |   +------------+
+-------+   |   |  | |
| 2x4   |Y0-+---+--+ |   +------------+
|  DEC  |Y1-+---+----+-->| A2  A1  A0 |---> D16  (I2, I1, I0 wired in)
|I4  I3 |Y2-+---+------->| EN  DEC 2  |  :
| EN=E  |Y3-+---+--+     |            |---> D23
+-------+   |   |  |     +------------+
  ^   ^     |   |  |
  |   |     |   |  |     +------------+
  I4  I3    +---+--+---->| A2  A1  A0 |---> D24
                   |     |  3x8 DEC 3 |  :
                   +---->| EN         |---> D31
                         +------------+
```

### Step-by-Step Verification Walkthrough

Trace two concrete 5-bit inputs (with master enable $E = 1$):

1. **Input $I_4 I_3 I_2 I_1 I_0 = (10110)_2 = 22_{10}$:**
   - Upper 2 bits: $I_4 I_3 = 10_2 = 2 \implies$ the $2 \times 4$ decoder asserts **$Y_2 = 1$** and keeps $Y_0 = Y_1 = Y_3 = 0$.
   - Only **DEC 2** (`D16..D23`) is enabled; DEC 0, DEC 1, and DEC 3 output all `0`s.
   - Lower 3 bits: $I_2 I_1 I_0 = 110_2 = 6 \implies$ DEC 2 activates its 6th local line:
     $$\text{Global Index} = (2 \times 8) + 6 = 22 \implies D_{22} = 1$$
   - All other 31 lines remain `0`.

2. **Input $I_4 I_3 I_2 I_1 I_0 = (01011)_2 = 11_{10}$:**
   - Upper 2 bits: $I_4 I_3 = 01_2 = 1 \implies Y_1 = 1$ enables **DEC 1** (`D8..D15`).
   - Lower 3 bits: $I_2 I_1 I_0 = 011_2 = 3 \implies$ local line 3 gives $(1 \times 8) + 3 = 11 \implies D_{11} = 1$.

### Why This Works & Why Not

- **Why the binary decomposition is exact:** Every 5-bit integer $N \in [0, 31]$ splits uniquely via base-8 division into quotient $q = 2 I_4 + I_3 \in \{0, 1, 2, 3\}$ and remainder $r = 4 I_2 + 2 I_1 + I_0 \in \{0, \dots, 7\}$, so $N = 8q + r$. Stage 1 decodes $q$ (enabling block `DEC q`), and Stage 2 decodes $r$ inside that exact block, producing the unique 5-variable minterm $m_{8q+r} = Y_q \cdot (\text{local minterm } r)$.
- **Why swapping MSB and LSB breaks sequential layout:** Wiring $(I_1, I_0)$ to the $2 \times 4$ decoder and $(I_4, I_3, I_2)$ to the $3 \times 8$ decoders yields global index $4r' + q'$, interleaving outputs (`D0, D4, D8, ...` inside DEC 0) instead of contiguous blocks `D0..D7`.
- **Why the Enable (`EN`) pin is mandatory:** Without `EN` pins on the $3 \times 8$ decoders, all four blocks would stay active simultaneously and assert **4 output lines at once** instead of 1, violating the one-hot property of a decoder.
- **Why 4 + 1 = 5 decoders is minimal:** Dividing 32 outputs by 8 outputs per lower-stage IC requires $32 / 8 = 4$ bottom decoders; selecting 1 of 4 enable lines requires $\log_2 4 = 2$ input bits, matching one $2 \times 4$ decoder cleanly.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **State the bit partitioning explicitly:** $I_4, I_3$ (2 MSBs) go to the $2 \times 4$ decoder; $I_2, I_1, I_0$ (3 LSBs) go in parallel to all four $3 \times 8$ decoders.
2. **Draw the block diagram cleanly:** Label every input ($I_4 \dots I_0$), every `EN` pin connection ($Y_0 \dots Y_3$), the master enable $E$, and every output block (`D0..D7`, `D8..D15`, `D16..D23`, `D24..D31`).
3. **Include the 4-row range mapping table** plus **one worked example** (such as `10110` $\to$ `D22`) to prove operation clearly.

### High-Yield Exam Traps
- **Trap 1 — Omitting the Enable (`EN`) Pins:** Drawing wires from $Y_0 \dots Y_3$ into random input pins instead of explicitly labeling `EN` on each $3 \times 8$ block loses major marks.
- **Trap 2 — Reversing MSB and LSB Wiring:** Putting $I_0, I_1$ into the $2 \times 4$ decoder scrambles the output numbering; always send the **uppermost** bits to the selector stage.
- **Trap 3 — Active-Low Real-World Chips (e.g., 74LS138):** In standard exam theory, assume **active-high** inputs/enables unless the question specifies active-low (`EN'`). If an MCQ mentions active-low outputs on the $2 \times 4$ decoder, they must feed active-low enable pins (`EN'`) on the $3 \times 8$ decoders.
