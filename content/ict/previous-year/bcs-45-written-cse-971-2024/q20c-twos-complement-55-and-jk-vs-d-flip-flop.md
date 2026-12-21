---
id: bcs45-cse-q20c
title: 2's Complement of (+55)_10 & Clocked J-K vs. Clocked D Flip-Flop
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: 2's Complement Signed Representation & Sequential Flip-Flops
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 7
hasErrata: false
inMistakeVault: true
quickSummary: "1. In standard 8-bit signed binary, +55 = 00110111 -> 1's complement = 11001000 -> +1 gives 2's complement = 11001001 (-55 in 8-bit signed: -128 + 64 + 8 + 1 = -55).\n2. Always include the leading sign bit (0) before taking 2's complement; using only 6 bits (110111) loses the sign bit and produces 001001 (+9).\n3. Clocked J-K flip-flop has 2 inputs (Hold/Reset/Set/Toggle; Q_next = J*Q' + K'*Q); Clocked D flip-flop has 1 input (Q_next = D), built for clean storage/shift registers with zero race-around."
memoryHook: "Pad +55 to 8 bits (00110111) before flipping and adding 1 to get 11001001 (-55); meanwhile, J-K is a 4-mode switch (Hold/Reset/Set/Toggle) whereas D is a 1-button copy-cat camera (Q_next = D)."
version: 1
tags:
  - digital-logic
  - twos-complement
  - flip-flops
  - jk-flip-flop
  - d-flip-flop
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write the 2's complement of $(+55)_{10}$. Show the differences between a clocked J-K flip-flop and a clocked D flip-flop.

## Story Analogy: Odometer Reversal & Smart Switch vs. Camera Shutter

- **2's Complement (`+55` -> `-55`):** Think of an 8-bit binary odometer that counts `00000000` (0) forward to `+55` (`00110111`). If you drive **backward** 55 clicks from `00000000`, the odometer rolls under to `11001001`! Adding `+55` (`00110111`) and `-55` (`11001001`) rolls the 8-bit counter cleanly back to `00000000` (discarding the carry-out). Notice why an **8-bit (or at least 7-bit) width** is essential: you need a leading `0` sign bit on `+55` so the machine knows `+55` is positive and `-55` starts with `1` (negative)!
- **Clocked J-K vs. Clocked D Flip-Flop:** Both wait patiently for the **conductor's baton (clock edge)** before changing state. A **J-K flip-flop** is a **2-button smart switch** with 4 commands (Hold, Turn OFF, Turn ON, or Flip/Toggle!). A **D (Data/Delay) flip-flop** is a **1-button camera shutter**: whatever `0` or `1` stands in front of lens `D` at the exact clock tick gets photographed straight onto output `Q`.

## Part 1: 2's Complement of $(+55)_{10}$

Taking the 2's complement of $(+55)_{10}$ produces the signed binary representation of **$(-55)_{10}$**.

### Step 1: Convert $55_{10}$ to Binary (Repeated Division by 2)

| Division | Quotient | Remainder |
|---|---|---|
| $55 \div 2$ | `27` | `1` (LSB) |
| $27 \div 2$ | `13` | `1` |
| $13 \div 2$ | `6` | `1` |
| $6 \div 2$ | `3` | `0` |
| $3 \div 2$ | `1` | `1` |
| $1 \div 2$ | `0` | `1` (MSB of magnitude) |

Reading remainders bottom-up: $(55)_{10} = (110111)_2$ (6 magnitude bits).

### Step 2: Represent $(+55)_{10}$ in Standard 8-Bit Signed Binary

Because 6-bit signed 2's complement only covers $[-32, +31]$, $+55$ requires at least **7 bits** (`0110111`), and in standard 8-bit computer arithmetic (**1 byte**, range $[-128, +127]$):

$$(+55)_{10} = \mathbf{00110111}_2$$

### Step 3: Compute 1's Complement (Invert Every Bit)

$$\text{1's Complement} = \mathbf{11001000}_2$$

### Step 4: Add `1` to Obtain 2's Complement

```text
  1 1 0 0 1 0 0 0   (1's complement)
+               1
-----------------
  1 1 0 0 1 0 0 1   (2's complement = -55 in 8-bit signed binary)
```

**Final Answer (8-bit standard):** $\mathbf{(11001001)_2}$ *(or $(1001001)_2$ in minimal 7-bit signed form)*.

### Independent Mathematical Verification

1. **Weighted signed sum:** $-128 + 64 + 8 + 1 = -128 + 73 = \mathbf{-55}$.
2. **Additive inverse check:** `00110111 + 11001001 = (1)00000000` -> discarding carry-out gives `00000000` ($0$).

*(Fast Mental Shortcut: Scan `00110111` from right to left, copy bits unchanged up through the **first `1`**, then flip all remaining bits to the left -> keeps rightmost `1`, flips `0011011` to `1100100` -> `11001001`!)*

## Part 2: Clocked J-K Flip-Flop vs. Clocked D Flip-Flop

### Characteristic Tables

**Clocked J-K Flip-Flop** ($Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$):

| Clock | $J$ | $K$ | Next State $Q_{n+1}$ | Mode |
|---|---|---|---|---|
| Active Edge | `0` | `0` | $Q_n$ | **Hold** (No change) |
| Active Edge | `0` | `1` | `0` | **Reset** (Clear) |
| Active Edge | `1` | `0` | `1` | **Set** |
| Active Edge | `1` | `1` | $\overline{Q_n}$ | **Toggle** (Complement) |

**Clocked D Flip-Flop** ($Q_{n+1} = D$):

| Clock | $D$ | Next State $Q_{n+1}$ | Mode |
|---|---|---|---|
| Active Edge | `0` | `0` | **Reset** (Follows $D$) |
| Active Edge | `1` | `1` | **Set** (Follows $D$) |

### Side-by-Side Comparison

| Comparison Dimension | Clocked J-K Flip-Flop | Clocked D Flip-Flop |
|---|---|---|
| **Data Inputs** | **2 inputs** ($J$ = Set, $K$ = Reset) + Clock. | **1 input** ($D$ = Data/Delay) + Clock. |
| **Characteristic Equation** | $Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$ | $Q_{n+1} = D$ |
| **Operating Modes** | 4 modes: **Hold, Reset, Set, Toggle**. | 2 modes: **Reset (`0`), Set (`1`)** — transparently copies $D$ on clock edge. |
| **Toggle Capability** | Built-in when $J = K = 1$. | Not native (requires external feedback wiring $D = \overline{Q}$). |
| **Internal Feedback & Hardware** | Cross-coupled NAND/NOR gates with feedback from $Q$ and $\overline{Q}$ to input gates (higher gate complexity). | Simpler; can be built from a J-K or S-R flip-flop by tying $K = \overline{J}$ (or $R = \overline{S}$) via a single NOT gate. |
| **Race-Around Condition** | Can occur in **level-triggered** J-K when $J = K = 1$ and clock pulse width $t_p > t_{pd}$ (solved via Master-Slave or edge-triggering). | **Immune** to race-around condition because input `1, 1` never occurs simultaneously inside the latch. |
| **Versatility** | Known as the **Universal Flip-Flop** (can easily emulate D, T, or SR). | Specialized for clean single-bit data capture and delay. |
| **Primary Applications** | Binary counters, frequency dividers, finite state machines. | Shift registers, data latches, CPU pipeline registers, RAM buffers. |

## Written Exam Angle (How to Score Full Marks)

- **Always state the bit-width explicitly** (8-bit signed byte) for 2's complement so the leading sign bit `0 -> 1` is unmistakable, and include the 1-line check `-128 + 64 + 8 + 1 = -55`.
- **Include characteristic equations + a 6-row comparison table** for J-K vs. D flip-flops to secure every mark effortlessly.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (The Missing Sign-Bit Trap):** Never take the 2's complement of raw 6-bit `110111` directly — flipping `110111` and adding `1` yields `001001` (`+9`!), completely losing the negative sign bit because `110111` lacked the leading `0` sign bit of `+55`. Always pad to **8 bits (`00110111`)** (or at least 7 bits `0110111`) first!
- **MCQ Trap #2 (Converting J-K to D and T):** Tie **$K = \overline{J}$** (via a NOT gate) -> **D Flip-Flop**. Tie **$J = K = T$** together -> **T (Toggle) Flip-Flop**.
- **MCQ Trap #3 (Race-Around Fix):** Level-triggered J-K flip-flops oscillate repeatedly when $J=K=1$ during a wide clock high pulse; **Edge-Triggered** or **Master-Slave J-K** flip-flops eliminate race-around completely.
