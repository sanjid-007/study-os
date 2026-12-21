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
quickSummary: "Route the 2 most-significant bits (I4, I3) into the 2x4 decoder so its 4 outputs act as mutually exclusive Enable pins for the four 3x8 decoders.\nWire the 3 least-significant bits (I2, I1, I0) in parallel to every 3x8 decoder so only the enabled block fires its selected line among D0..D31."
memoryHook: "Upper bits pick the building floor (2x4 decoder enables 1 of 4 blocks); lower bits pick the room number (3x8 decoder activates 1 of 8 rooms)."
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Picture a 4-floor hotel with 8 rooms on every floor (32 rooms total, numbered `0` through `31`). When a delivery courier arrives with a 5-bit room code, two attendants work together:

1. **The Lobby Attendant (the $2 \times 4$ decoder)** reads ONLY the **first 2 digits** ($I_4, I_3$) and unlocks the elevator to **exactly one floor** (Floor 0, 1, 2, or 3), keeping the other three floors locked (`EN = 0`).
2. **The Floor Attendants (the four $3 \times 8$ decoders)** all hear the **last 3 digits** ($I_2, I_1, I_0$), but only the attendant on the **unlocked floor** opens the matching room door (`0` through `7` on that floor).

Result: out of 32 rooms, **one and only one** room opens for every 5-bit input!

## Architecture & Pin Mapping

A $5 \times 32$ decoder accepts 5 binary inputs $I_4 I_3 I_2 I_1 I_0$ (where $I_4$ is the MSB and $I_0$ is the LSB) and activates exactly one of 32 outputs $D_0 \dots D_{31}$.

- **Selector Stage ($2 \times 4$ Decoder):**
  - Inputs: $I_4$ (MSB), $I_3$
  - Master Enable: $E$ (active-high, tied to logic `1` or external chip-enable)
  - Outputs $Y_0, Y_1, Y_2, Y_3$ connect directly to the **Enable (`EN`)** pin of the four $3 \times 8$ decoders (`DEC 0` through `DEC 3`).
- **Output Stage (Four $3 \times 8$ Decoders):**
  - Inputs $I_2, I_1, I_0$ are connected in **parallel** to the select inputs ($A_2, A_1, A_0$) of all four $3 \times 8$ decoders.
  - Because $Y_0 \dots Y_3$ are mutually exclusive, at any instant **exactly one** $3 \times 8$ decoder is active while the other three output all `0`s.

### Output Range Table

| $I_4$ | $I_3$ | Active $2 \times 4$ Output | Enabled $3 \times 8$ Block | Active Output Range ($I_2 I_1 I_0$) |
|---|---|---|---|---|
| `0` | `0` | $Y_0 = 1$ | **DEC 0** | $D_0 \dots D_7$ |
| `0` | `1` | $Y_1 = 1$ | **DEC 1** | $D_8 \dots D_{15}$ |
| `1` | `0` | $Y_2 = 1$ | **DEC 2** | $D_{16} \dots D_{23}$ |
| `1` | `1` | $Y_3 = 1$ | **DEC 3** | $D_{24} \dots D_{31}$ |

## Block Diagram Construction

```text
           I2  I1  I0 (shared bus to all four 3x8 decoders)
            |   |   |
            +---+---+------------------------+
            |   |   |                        |
            |   |   |    +------------+      |
            |   |   +--->| A2  A1  A0 |---> D0
            |   |        |  3x8 DEC 0 | ...
            |   |  +---->| EN         |---> D7
            |   |  |     +------------+
            |   |  |
            |   |  |     +------------+
            |   +--+---->| A2  A1  A0 |---> D8
            |   |  |     |  3x8 DEC 1 | ...
            |   |  | +-->| EN         |---> D15
            |   |  | |   +------------+
+-------+   |   |  | |
| 2x4   |Y0-+---+--+ |   +------------+
|  DEC  |Y1-+---+----+-->| A2  A1  A0 |---> D16  (I2,I1,I0 wired in)
|I4  I3 |Y2-+---+------->| EN  DEC 2  | ...
|  EN=E |Y3-+---+--+     |            |---> D23
+-------+   |   |  |     +------------+
  ^   ^     |   |  |
  |   |     |   |  |     +------------+
  I4  I3    +---+--+---->| A2  A1  A0 |---> D24
                   |     |  3x8 DEC 3 | ...
                   +---->| EN         |---> D31
                         +------------+
```

## Worked Verification Trace

Suppose the 5-bit input is $I_4 I_3 I_2 I_1 I_0 = (10110)_2 = 22_{10}$:

1. **Upper 2 bits** $I_4 I_3 = 10_2 = 2 \implies$ the $2 \times 4$ decoder asserts **$Y_2 = 1$** (and $Y_0 = Y_1 = Y_3 = 0$).
2. Only **DEC 2** (`D16..D23`) is enabled; DEC 0, DEC 1, and DEC 3 are completely disabled (`0`).
3. **Lower 3 bits** $I_2 I_1 I_0 = 110_2 = 6 \implies$ DEC 2 activates its 6th local output:
   $$\text{Output index} = 2 \times 8 + 6 = 22 \implies D_{22} = 1$$

Every other output ($D_0 \dots D_{21}, D_{23} \dots D_{31}$) stays `0`.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Always label MSB vs. LSB clearly ($I_4, I_3$ into $2 \times 4$; $I_2, I_1, I_0$ shared across all four $3 \times 8$ blocks), explicitly label the **Enable (`EN`)** pin on every $3 \times 8$ block, and include the 4-row range mapping table.
- **Classic Trap #1 (Swapping MSB and LSB):** If you feed $I_1, I_0$ into the $2 \times 4$ decoder instead of $I_4, I_3$, outputs will be interleaved out of sequential order ($D_0, D_4, D_8, \dots$) rather than clean contiguous blocks.
- **Classic Trap #2 (Decoder Count Formula for MCQs):** To build an $n \times 2^n$ decoder from $k \times 2^k$ decoders, the bottom layer needs $2^n / 2^k = 2^{n-k}$ decoders. Here $32 / 8 = 4$ blocks of $3 \times 8$, enabled by one $2 \times 4$ decoder (5 decoders total).
