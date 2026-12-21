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
quickSummary: "1. In standard 8-bit signed binary, +55 = 00110111 -> 1's complement = 11001000 -> +1 gives 2's complement = 11001001 (-55: -128 + 64 + 8 + 1 = -55).\n2. Never skip the leading sign bit (0) before taking 2's complement; taking raw 6-bit 110111 drops the sign bit and wrongly produces 001001 (+9).\n3. Clocked J-K flip-flop has 2 inputs (4 modes: Hold/Reset/Set/Toggle; Q_next = J*Q' + K'*Q); Clocked D flip-flop has 1 input (Q_next = D), immune to race-around and ideal for registers."
memoryHook: "Pad +55 to 8 bits (00110111) before flipping and adding 1 to roll the counter backward to 11001001 (-55); meanwhile J-K is a 2-button 4-mode stage switch (Hold/Off/On/Toggle) while D is a 1-button snapshot camera (Q_next = D)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

This question connects two clever everyday ideas: first, how to write **negative numbers** on a mechanical counter that has no minus sign; second, comparing **two styles of orchestra-timed memory switches**.

**Scene 1 -- Driving a Counter Backward to Represent `-55`:**
Imagine a tiny bicycle distance meter with **8 little ON/OFF tiles** (`0` or `1`) sitting at all zeros (`00000000`). Pedal forward 55 clicks, and the tiles show the forward pattern for `+55` (`00110111`). Notice the very leftmost tile is `0`, which serves as your **"Forward / Positive" direction sign**.

Now suppose you want to represent **minus 55 (`-55`)** using those exact same 8 tiles -- without painting a minus symbol anywhere! How? Start at all zeros and spin the wheel **backward 55 clicks**! One click backward past zero flips every tile to maximum (`11111111` = `-1`), two clicks backward gives `-2`, and 55 clicks backward lands cleanly on `11001001` (notice the leftmost direction tile is now `1`, marking **"Backward / Negative"**!). Better yet, there is a lightning-fast shortcut to find that exact backward landing spot without counting 55 clicks by hand: **flip every tile upside down, then click forward by `1`!** And watch the magic proof: if you ever add `+55` clicks forward onto `-55` (`00110111 + 11001001`), the 8-tile wheel rolls cleanly back to all zeros (`00000000`)!

*(Why 8 tiles -- and why 6 tiles fails completely!)* If your cheap meter only had **6 tiles** (`110111` for 55), every single tile is already occupied just holding the size `55` -- there is **no leftmost direction tile left**! Flipping and adding 1 on only 6 tiles completely corrupts the sign and produces `001001` (`+9` instead of `-55`)!

**Scene 2 -- Two Synchronized Stage Light Boxes Obeying a Conductor's Baton:**
Now step backstage at a theater where spotlights are ONLY allowed to change color at the exact beat when the **conductor taps his baton** (so lamps never blink randomly in the middle of a song). Two different stage control boxes wait for that tap:

- **Control Box A (The 2-Button Smart Switch):** Has **two buttons** -- a **"Turn ON" button** and a **"Turn OFF" button**. On the conductor's beat:
  - Press neither button -> lamp **holds** whatever it was showing.
  - Press only OFF -> lamp turns **OFF**.
  - Press only ON -> lamp turns **ON**.
  - Press **BOTH buttons together** -> lamp cleverly **flips (toggles)** to the exact opposite of what it was showing! (This makes it awesome for rhythm blinkers and counters! One warning: on an older level-sensitive box, if the conductor holds his baton pressed down too long while both buttons are held, the lamp flips ON-OFF-ON-OFF wildly like a runaway disco strobe -- solved by making the box react ONLY to the razor-sharp instant the baton *strikes*!)
- **Control Box B (The 1-Button Snapshot Camera):** Has **just ONE button** (`ON` or `OFF`). On the conductor's beat, it simply photographs whatever your single button says and copies it straight onto the lamp! Because there is only one button, you can *never* press two conflicting buttons together -- so runaway strobe flickering is **100% impossible**! It cannot flip on its own without extra wiring, yet for cleanly storing a snapshot or passing data down a line of lamps, this 1-button camera is unbeatable.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 8-tile counter rolling backward 55 clicks past zero | **8-Bit 2's Complement Signed Representation:** Represents $-55$ as `11001001` (range $[-128, +127]$). |
| Leftmost "Forward (`0`) / Backward (`1`)" tile | **Sign Bit (MSB):** `0` for non-negative numbers, `1` for negative numbers (weight $-2^{n-1} = -128$ in 8-bit). |
| Shortcut: flip every tile upside down, then add `1` | **1's Complement + 1 Rule:** Invert all bits (`00110111 -> 11001000`) and add `1` (`11001001`). |
| 6-tile counter failing (`110111 -> 001001 = +9`) | **Missing Sign-Bit Truncation Trap:** 6-bit signed range is only $[-32, +31]$; $+55$ requires at least 7 bits (standard 8-bit byte). |
| Conductor's baton beat synchronizing changes | **Clock Signal (`CLK`) / Edge Triggering:** Controls the exact instant sequential elements update their stored output `Q`. |
| **Control Box A** (2 buttons: Hold / Off / On / Flip) | **Clocked J-K Flip-Flop:** Universal 2-input flip-flop ($J$=Set, $K$=Reset; $Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$). |
| Runaway disco strobe when baton stays held down | **Race-Around Condition:** In level-triggered J-K with $J=K=1$ and clock pulse width $t_p > t_{pd}$; fixed by **Edge-Triggered** or **Master-Slave J-K**. |
| **Control Box B** (1-button instant snapshot camera) | **Clocked D (Data/Delay) Flip-Flop:** 1-input flip-flop ($Q_{n+1} = D$), immune to race-around, ideal for shift registers and CPU latches. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Step-by-Step 2's Complement of $(+55)_{10}$

Computing the 2's complement of $(+55)_{10}$ negates it to produce the signed binary representation of **$(-55)_{10}$**.

#### Step 1: Convert Magnitude $55_{10}$ to Binary (Repeated Division by 2)

| Division | Quotient | Remainder | Bit Position |
|---|---|---|---|
| $55 \div 2$ | `27` | **`1`** | $2^0$ (LSB) |
| $27 \div 2$ | `13` | **`1`** | $2^1$ |
| $13 \div 2$ | `6` | **`1`** | $2^2$ |
| $6 \div 2$ | `3` | **`0`** | $2^3$ |
| $3 \div 2$ | `1` | **`1`** | $2^4$ |
| $1 \div 2$ | `0` | **`1`** | $2^5$ |

Reading remainders bottom-up: $(55)_{10} = (110111)_2$ (6 magnitude bits; check: $32 + 16 + 4 + 2 + 1 = 55$).

#### Step 2: Represent $(+55)_{10}$ in Standard 8-Bit Signed Binary (1 Byte)
Because 6-bit 2's complement only covers $[-32, +31]$, $+55$ requires at least **7 bits** (`0110111`). In standard **8-bit computer arithmetic** (range $[-128, +127]$):

$$(+55)_{10} = \mathbf{00110111}_2$$

#### Step 3: Compute 1's Complement (Invert All 8 Bits)
$$\text{1's Complement} = \mathbf{11001000}_2$$

#### Step 4: Add `1` to Obtain the 2's Complement
```text
  1 1 0 0 1 0 0 0    (1's complement of +55)
+               1
-----------------
  1 1 0 0 1 0 0 1    (2's complement = -55 in 8-bit signed binary)
```

**Final Verified Answer:** **$(11001001)_2$** *(in standard 8-bit signed form; minimal 7-bit signed form is $(1001001)_2$)*.

#### Two Independent Mathematical Proofs
1. **Signed Positional Weights ($-128, 64, 32, 16, 8, 4, 2, 1$):**
   $$-1(128) + 1(64) + 0(32) + 0(16) + 1(8) + 0(4) + 0(2) + 1(1) = -128 + 73 = \mathbf{-55}$$
2. **Additive Inverse Check ($+55 + (-55) = 0$):**
   ```text
     0 0 1 1 0 1 1 1   (+55)
   + 1 1 0 0 1 0 0 1   (-55)
   -----------------
   (1) 0 0 0 0 0 0 0 0  --> Discard carry-out --> 00000000 (0)!
   ```
*(Mental Speed Shortcut: Scan `00110111` right-to-left, copy all bits up to and including the **first `1`** (`...1`), then invert every remaining bit to its left (`0011011 -> 1100100`) -> **`11001001`**!)*

### Part 2: Clocked J-K Flip-Flop vs. Clocked D Flip-Flop

#### Characteristic Tables & Equations

**Clocked J-K Flip-Flop** -- $Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$:

| Clock | $J$ | $K$ | Next State $Q_{n+1}$ | Operating Mode |
|---|---|---|---|---|
| Active Edge | `0` | `0` | $Q_n$ | **Hold** (No change) |
| Active Edge | `0` | `1` | `0` | **Reset** (Clear) |
| Active Edge | `1` | `0` | `1` | **Set** |
| Active Edge | `1` | `1` | $\overline{Q_n}$ | **Toggle** (Complement) |

**Clocked D Flip-Flop** -- $Q_{n+1} = D$:

| Clock | $D$ | Next State $Q_{n+1}$ | Operating Mode |
|---|---|---|---|
| Active Edge | `0` | `0` | **Reset** (Follows $D$) |
| Active Edge | `1` | `1` | **Set** (Follows $D$) |

#### How a D Flip-Flop Is Derived From a J-K Flip-Flop
```text
           +---------+
D ---+---->| J     Q |---> Q   (When D=1 -> J=1, K=0 -> Set Q=1)
     |     |   J-K   |         (When D=0 -> J=0, K=1 -> Reset Q=0)
CLK -|---->|>CLK     |
     |     |         |
     +-[!]-| K    Q' |---> Q'  (J=K=1 can NEVER occur!)
           +---------+
```

#### Comprehensive Side-by-Side Comparison

| Dimension | Clocked J-K Flip-Flop | Clocked D Flip-Flop |
|---|---|---|
| **Data Inputs** | **2 inputs** ($J$ = Set, $K$ = Reset) + Clock. | **1 input** ($D$ = Data / Delay) + Clock. |
| **Characteristic Equation** | $Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$ | $Q_{n+1} = D$ |
| **Operating Modes** | 4 modes: **Hold, Reset, Set, Toggle**. | 2 modes: **Reset (`0`) and Set (`1`)** -- transparent copy of $D$ on clock edge. |
| **Built-in Toggle** | Native when $J = K = 1$. | Not native (requires external feedback $D = \overline{Q}$). |
| **Hardware Complexity** | Higher (requires internal cross-feedback from $Q$ and $\overline{Q}$ to input gates). | Simpler (can be built by tying $K = \overline{J}$ via 1 NOT gate on a J-K/S-R latch). |
| **Race-Around Condition** | Can occur in **level-triggered** J-K when $J = K = 1$ and $t_p > t_{pd}$ (fixed via Edge-Triggering or Master-Slave). | **Completely immune** because conflicting inputs `1, 1` can never occur. |
| **Versatility** | Known as the **Universal Flip-Flop** (easily simulates D, T, or S-R). | Specialized for clean single-bit capture and 1-clock-cycle delay. |
| **Key Applications** | Binary/decade counters, frequency dividers, finite state machines. | Shift registers, CPU pipeline registers, data latches, RAM buffers. |

### Why This Works & Why Not Other Approaches

- **Why Computers Use 2's Complement Instead of Sign-Magnitude or 1's Complement:** Both Sign-Magnitude and 1's complement suffer from **two different codes for zero** (`+0` and `-0`) and require complicated end-around carry or separate subtraction circuitry. 2's complement has **one unique zero (`00000000`)**, extends negative range by 1 extra value (`-128`), and lets a single hardware adder perform subtraction cleanly via $A - B = A + (\text{2's comp of } B)$!
- **Why J-K Replaced S-R, Yet D Dominates Modern CPUs:** J-K solved S-R's forbidden `S = R = 1` indeterminate state by turning `J = K = 1` into Toggle. However, inside modern registers and pipelines you simply need to latch a data bus bit cleanly with minimum wiring and zero toggle hazards -- making the 1-input **D Flip-Flop** the universal workhorse of modern VLSI chips!

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks
1. **Part 1:** Show repeated division (`55 -> 110111`), explicitly state **"in standard 8-bit signed binary: `00110111`"**, show 1's complement (`11001000`), add `1` (`11001001`), and write the 1-line check `-128 + 64 + 8 + 1 = -55`.
2. **Part 2:** Write both characteristic equations + characteristic tables, then present a crisp **6–7 row comparison table** highlighting inputs, modes, toggle, race-around, and applications.

### High-Yield Exam Traps to Avoid
- **Trap #1 (The Missing Sign-Bit Disaster):** Taking 2's complement of raw 6-bit `110111` gives `001001` (`+9`!), totally destroying the negative sign because `110111` lacked the leading `0` sign bit of `+55`. ALWAYS pad to **8 bits (`00110111`)** (or at least 7 bits `0110111`) first!
- **Trap #2 (Converting J-K to D and T):** Tie **$K = \overline{J}$** (via a NOT gate) -> **D Flip-Flop**; tie **$J = K = T$** together -> **T (Toggle) Flip-Flop**.
- **Trap #3 (Solving J-K Race-Around):** Level-triggered J-K oscillates when $J=K=1$ during a wide clock pulse; **Edge-Triggered** or **Master-Slave** design eliminates race-around completely.
