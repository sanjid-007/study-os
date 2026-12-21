---
id: bcs45-cse-q20e
title: 2-to-1 Multiplexer Logic Circuit & MUX vs. DEMUX Comparison
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Combinational Circuits -- Multiplexers & Demultiplexers
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. A 2-to-1 Multiplexer (MUX) selects 1 of 2 inputs (I0, I1) via 1 select line (S) onto 1 output Y = S'*I0 + S*I1 -- built using 1 NOT, 2 AND, and 1 OR gate.\n2. MUX = Many-to-One Data Selector (2^n inputs -> 1 output, parallel-to-serial at transmitter); DEMUX = One-to-Many Data Distributor (1 input -> 2^n outputs, serial-to-parallel at receiver).\n3. Both are combinational circuits using n select lines; tying a DEMUX's data input to 1 turns it into a Decoder."
memoryHook: "A MUX is a TV source selector funneling 2^n cables onto 1 screen (Y = S'I0 + SI1); a DEMUX is a railway track switch steering 1 incoming train onto 1 of 2^n platforms."
version: 2
tags:
  - digital-logic
  - multiplexer
  - demultiplexer
  - combinational-circuits
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Draw the logic circuit of a two-input multiplexer. Compare between a multiplexer and a demultiplexer.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine two everyday switching machines that do exact opposite jobs: one sits behind your living-room TV, and the other sits at a busy train station yard.

**Scene 1 -- Many Cables Sharing One TV Screen (The Source Selector):**
Your living room has **one single TV screen**, yet you own **two devices** -- Device 0 (a Game Console) and Device 1 (a Movie Player). If you twisted both cables directly onto the back of the TV at the same time, the game and the movie would smash into each other and ruin the screen!

Instead, you plug both devices into a small **Source Selector Box** controlled by **one simple knob**:
- Turn the knob to **Position 0**: Inside the box, a gate opens wide for the Game Console while a second gate **slams shut** on the Movie Player. Because only one gate is open, ONLY the Game Console travels smoothly through the shared exit pipe onto the TV screen.
- Turn the knob to **Position 1**: A little mechanical reverser flips the two gates -- now the Game Console's gate slams shut while the Movie Player's gate swings wide open, so ONLY the Movie Player reaches the TV screen!

Notice the golden math of selector knobs: 1 knob has 2 positions (picks between **2** cables); 2 knobs have 4 combos (picks between **4** cables); 3 knobs pick between **8** cables. Every extra knob **doubles** the number of inputs you can funnel down into that single screen!

**Scene 2 -- One Incoming Train Steering Onto Many Platforms (The Track Distributor):**
Now walk out to a grand railway junction and flip the entire picture backward! Here, **ONE single main railway track** brings a train into the yard, while **multiple empty platforms** (Platform 0, Platform 1, Platform 2, Platform 3) fan out ahead. The stationmaster pulls his **track-switch levers** so the iron points align with Platform 1, guiding that single incoming train cleanly onto Platform 1 while all other platforms stay completely empty.

**Scene 3 -- Teaming Both Up to Save Millions of Dollars on One Long Cable:**
Why do communication engineers ALWAYS pair a Selector and a Distributor together? Suppose a telecom company wants to send **8 separate phone calls** across an ocean from City A to City B. Laying 8 separate undersea cables costs a fortune! Instead, they lay just **ONE fast cable**:
- At **City A (Sending End)**, a **Selector** rapidly cycles its knobs (`0, 1, 2, ..., 7`), taking tiny slices of each call in turn and placing them one-after-another onto the **single undersea cable**.
- At **City B (Receiving End)**, a **Distributor** flips its levers in exact lockstep (`0, 1, 2, ..., 7`), peeling each slice right back out onto Phone 0, Phone 1, ..., Phone 7!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Source Selector Box funneling 2 devices onto 1 TV screen | **2-to-1 Multiplexer (MUX) / Data Selector:** Combinational circuit routing 1 of $2^n$ inputs ($I_0, I_1$) to 1 single output ($Y$). |
| One knob controlling which internal gate opens | **Select Line ($S$):** $n = 1$ select line chooses among $2^1 = 2$ inputs ($S=0 \to I_0$, $S=1 \to I_1$). |
| Little reverser + two doorway gates + shared exit pipe | **Gate-Level 2:1 MUX Circuit:** **1 NOT gate** ($\overline{S}$), **2 AND gates** ($\overline{S}I_0$ and $SI_1$), and **1 OR gate** ($Y = \overline{S}I_0 + SI_1$). |
| Railway Track Switch routing 1 train onto 1 of many platforms | **Demultiplexer (DEMUX) / Data Distributor:** Combinational circuit routing 1 data input ($D$) to 1 of $2^n$ outputs ($Y_0 \dots Y_{2^n-1}$). |
| Every extra knob doubles the cables (`1->2, 2->4, 3->8`) | **Select-Line Law ($N = 2^n \iff n = \log_2 N$):** $n$ select lines address $2^n$ channels (NEVER $2n$!). |
| City A placing 8 side-by-side calls onto 1 shared cable | **Parallel-to-Serial Conversion (TDM Transmitter):** MUX shares one communication channel across multiple sources. |
| City B peeling 1 cable back out to 8 separate phones | **Serial-to-Parallel Conversion (TDM Receiver):** DEMUX separates the shared stream back to individual destinations. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: 2-to-1 Multiplexer (Two-Input MUX)

A **2-to-1 Multiplexer** has **$2^1 = 2$ data inputs** ($I_0, I_1$), **$n = 1$ select line** ($S$), and **1 single output** ($Y$).

#### Boolean Expression
$$Y = \overline{S} \cdot I_0 + S \cdot I_1$$

#### Function / Truth Table

| Select Input $S$ | $\overline{S}$ | Upper AND Output ($\overline{S} \cdot I_0$) | Lower AND Output ($S \cdot I_1$) | Final Output $Y$ |
|---|---|---|---|---|
| `0` | `1` | $1 \cdot I_0 = I_0$ | $0 \cdot I_1 = 0$ | **$I_0$** |
| `1` | `0` | $0 \cdot I_0 = 0$ | $1 \cdot I_1 = I_1$ | **$I_1$** |

#### Gate-Level Logic Circuit Diagram
**Hardware Required:** **1 NOT gate**, **2 two-input AND gates**, and **1 two-input OR gate**.

```text
I0 ---------------------------+
                              +---[ AND ]---+
S ----+---[ NOT ]---(S')------+    (S'I0)   |
      |                                     +---[ OR ]---> Y = S'I0 + SI1
      |                                     |
      +-----------------------+---[ AND ]---+
                              |    (SI1)
I1 ---------------------------+
```

#### Compact Standard Block Symbol
```text
           +--------+
I0 ------->| 0      |
           |  2:1   |
           |  MUX   |-------> Y
I1 ------->| 1      |
           +---+----+
               ^
               |
               S (Select)
```

#### Signal-Tracing Walkthrough (Proving Clean Isolation)
- **Case 1 (`S = 0`, suppose `I0 = 1`, `I1 = 0`):** NOT gate turns `S = 0` into `S' = 1`. Upper AND computes `1 AND I0 = I0` (`1`). Lower AND computes `0 AND I1 = 0` (completely blocks `I1` no matter whether `I1` is `0` or `1`!). OR gate computes `I0 OR 0 = I0` (`1`).
- **Case 2 (`S = 1`, suppose `I0 = 1`, `I1 = 0`):** NOT gate turns `S = 1` into `S' = 0`. Upper AND computes `0 AND I0 = 0` (completely blocks `I0`!). Lower AND computes `1 AND I1 = I1` (`0`). OR gate computes `0 OR I1 = I1` (`0`).

### Part 2: Multiplexer (MUX) vs. Demultiplexer (DEMUX)

```text
   Parallel Inputs            Single Shared Channel            Parallel Outputs
   I0..I(2^n-1) ---> [ MUX ] =======================> [ DEMUX ] ---> Y0..Y(2^n-1)
                        ^                                 ^
                        | n Select Lines                  | n Select Lines
```

| Comparison Feature | Multiplexer (MUX) | Demultiplexer (DEMUX) |
|---|---|---|
| **Common Alias** | **Data Selector** | **Data Distributor** |
| **Signal Direction** | **Many-to-One** (combines multiple lines onto one line). | **One-to-Many** (steers one line onto one of many outputs). |
| **Number of Data Inputs** | $2^n$ data inputs (e.g., 2, 4, 8, 16). | $1$ single data input ($D$). |
| **Number of Data Outputs** | $1$ single output line ($Y$). | $2^n$ output lines (e.g., 2, 4, 8, 16). |
| **Number of Select Lines** | $n$ select lines (where inputs $= 2^n$). | $n$ select lines (where outputs $= 2^n$). |
| **Logic Circuit Type** | Combinational circuit (no clock/memory). | Combinational circuit (no clock/memory). |
| **Data Format Conversion** | **Parallel-to-Serial** conversion. | **Serial-to-Parallel** conversion. |
| **Role in TDM Communication** | Placed at the **Transmitter** end to share one link. | Placed at the **Receiver** end to split channels back out. |
| **Special Digital Logic Role** | **Universal Logic Generator** (can implement any $n$-variable Boolean function directly by wiring truth-table bits to data inputs). | **Decoder with Enable** (holding data input $D = 1$ converts a $1:2^n$ DEMUX into an $n$-to-$2^n$ binary decoder). |

### Why This Works & Why Not Other Approaches

- **Why Not Connect $I_0$ and $I_1$ Straight Into an OR Gate?** Without select-gated AND gates, $Y = I_0 + I_1$ mixes both sources permanently -- whenever $I_1 = 1$, $Y$ gets stuck at `1` even when you want to watch $I_0 = 0$!
- **Why the Single NOT Gate Is Essential:** Feeding $S$ into one AND gate and $\overline{S}$ into the other guarantees **strict mutual exclusion** -- at any instant, *exactly one* AND gate passes its signal while the other forces a clean `0` onto the OR gate.
- **Why Build Big MUXes From Trees of 2:1 MUXes?** A clean binary tree of **$N - 1$** two-input MUXes constructs any $N:1$ MUX modularly (e.g., a `4:1` MUX needs `4 - 1 = 3` two-input MUXes; a `16:1` MUX needs `16 - 1 = 15`!).

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks
1. **Part 1 (2:1 MUX):** Write the Boolean equation $Y = \overline{S}I_0 + SI_1$, draw the 2-row Function Table, and draw the crisp **1 NOT + 2 AND + 1 OR** gate-level circuit (plus optional compact trapezoid block symbol).
2. **Part 2 (Comparison):** Present an **8-row neat comparison table** highlighting Data Selector vs. Distributor, Many-to-One vs. One-to-Many, $2^n$ vs. $1$, Parallel-to-Serial vs. Serial-to-Parallel, and Transmitter vs. Receiver.

### High-Yield Exam Traps to Avoid
- **Trap #1 (Writing `2n` Instead of `$2^n$`):** A MUX with $n = 3$ select lines has $2^3 = \mathbf{8}$ data inputs (NOT $2 \times 3 = 6$!). Always write the exponent clearly as **$2^n$**.
- **Trap #2 (Select Line Count Formula):** For an $N:1$ MUX or $1:N$ DEMUX, select lines $n = \log_2 N$ (e.g., a `16:1` MUX needs $\log_2 16 = \mathbf{4}$ select lines).
- **Trap #3 (Counting 2:1 MUXes to Build an $N:1$ MUX):** Always **$N - 1$** (e.g., `8:1` needs `7`; `16:1` needs `15`; `32:1` needs `31`).
