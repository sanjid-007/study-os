---
id: bcs45-ict281-q02c
title: Implementing F(A, B, C, D) = Pi(0, 5, 6, 8, 13, 14) Using an 8:1 Multiplexer
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Multiplexer Implementation & Maxterms
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 3
hasErrata: false
inMistakeVault: true
quickSummary: "1. Pi(0, 5, 6, 8, 13, 14) specifies MAXTERMS where F = 0, so first flip to the complement MINTERMS where F = 1: Sigma(1, 2, 3, 4, 7, 9, 10, 11, 12, 15).\n2. Wire A, B, C to select lines S2, S1, S0 of an 8:1 MUX and pair each channel across D=0 and D=1 to get strictly: I0=D, I1=1, I2=D', I3=D, I4=D, I5=1, I6=D', I7=D.\n3. Bonus symmetry: I0..I3 identical to I4..I7 means F is independent of A (could even shrink to a 4:1 MUX on B, C)."
memoryHook: "Greenhouse blacklist Pi lists the 6 dry cacti (0s), not the 10 thirsty plants (1s); pair each of the 8 pipes across morning (D=0) and afternoon (D=1) to wire D, 1, D', D twice in a row."
version: 2
tags:
  - digital-logic
  - multiplexer
  - maxterms
  - pos-to-sop
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Implement the Boolean function $F(A, B, C, D) = \Pi(0, 5, 6, 8, 13, 14)$ using a **Multiplexer (MUX)**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Reading the Greenhouse Blacklist Right:** A botanical greenhouse has **16 glass planters** numbered `0` through `15`, controlled by four wall levers. The first three levers turn an **8-pipe rotary selector wheel** to pick one pipe, and the fourth lever toggles between the **morning slot** (down) and **afternoon slot** (up) on that pipe. Before leaving, the head gardener hands his helper a **Do-Not-Water Blacklist** of six delicate desert cacti that must stay **DRY (OFF)**: planters **`0, 5, 6, 8, 13, and 14`**. Rule number one: *never confuse a blacklist with a watering list!* Crossing off those six dry cacti leaves **10 thirsty planters** (`1, 2, 3, 4, 7, 9, 10, 11, 12, 15`) that must stay **WATERED (ON)**.

**Scene 2 — Setting Each of the 8 Pipes in Pairs:** Each pipe on the rotary wheel serves just one pair of slots (morning and afternoon). Checking each pipe's pair gives four simple attachments: hook to the always-open **main tap** if **both** slots are thirsty (Pipes `1` and `5`); follow the **fourth lever directly** if **only afternoon** is thirsty (Pipes `0, 3, 4, 7`); follow the **opposite of the fourth lever** if **only morning** is thirsty (Pipes `2` and `6`); or cap the pipe shut if **neither** needs water.

**Scene 3 — The Fatal Flip & A Hidden Shortcut:** If a careless apprentice mistakes the six blacklisted numbers for the *only* planters to water, every cactus drowns while every thirsty orchid dries out! Better yet, once all 8 pipes are set, the helper spots a neat surprise: Pipes `0–3` match Pipes `4–7` identically, proving the very first lever has no effect at all — so even a compact 4-pipe wheel could run the entire greenhouse!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 16 numbered planters (`0..15`) | **16 Truth-Table Rows ($2^4$)** for the 4 Boolean variables $(A, B, C, D)$. |
| Do-Not-Water Blacklist (`0, 5, 6, 8, 13, 14`) | **Product of Maxterms ($\Pi(0, 5, 6, 8, 13, 14)$)** — lists every row where output $F = 0$. |
| Remaining 10 thirsty planters (`1, 2, 3, 4, 7, 9, 10, 11, 12, 15`) | **Sum of Minterms ($\Sigma(1, 2, 3, 4, 7, 9, 10, 11, 12, 15)$)** — complement index set where $F = 1$. |
| 8-pipe rotary selector wheel steered by first 3 levers | **$8:1$ Multiplexer (MUX)** with select lines $S_2 = A,\; S_1 = B,\; S_0 = C$ and data inputs $I_0 \dots I_7$. |
| Morning slot vs. Afternoon slot on each pipe | **Remaining Data Variable $D$** — top row $D = 0$ (even index $2k$) paired with bottom row $D = 1$ (odd index $2k + 1$). |
| Always-open tap / direct lever / opposite lever / capped shut | **MUX Data Input Assignments:** logic `1` ($V_{CC}$), `$D$`, `$D'$` (via 1 NOT gate), or logic `0` (GND). |
| Pipes `0–3` identical to Pipes `4–7` | **Variable Redundancy ($A$ drops out)** — enables optional minimization down to a **$4:1$ MUX** on $(B, C)$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Convert Maxterm List ($\Pi$) to Minterm List ($\Sigma$)

In canonical Product-of-Sums (POS) notation, $\Pi(0, 5, 6, 8, 13, 14)$ states that $F = 0$ at decimal indices $\{0, 5, 6, 8, 13, 14\}$. Therefore, $F = 1$ at every remaining index in $\{0, 1, \dots, 15\}$:

$$F(A, B, C, D) = \Pi(0, 5, 6, 8, 13, 14) = \Sigma(1, 2, 3, 4, 7, 9, 10, 11, 12, 15)$$

*(Sanity check: $6\text{ maxterms} + 10\text{ minterms} = 16\text{ total rows}$.)*

### Step 2: Derive the $8:1$ MUX Data Inputs ($S_2 = A,\; S_1 = B,\; S_0 = C$)

A 4-variable function fits cleanly on a $2^{4-1}:1 = \mathbf{8:1}$ **MUX** by placing $(A, B, C)$ on the three select lines $(S_2, S_1, S_0)$ and expressing each of the 8 data inputs $I_0 \dots I_7$ as a function of the fourth variable $D$.

For channel $I_k$, the pair of truth-table indices is $m_{2k}$ (when $D = 0$) and $m_{2k+1}$ (when $D = 1$):

| MUX Input | Select $(A B C)$ | Row $D = 0$ (Index $\to F$) | Row $D = 1$ (Index $\to F$) | Required Data Input |
|---|---|---|---|---|
| **$I_0$** | `0 0 0` | $0 \to \mathbf{0}$ | $1 \to \mathbf{1}$ | **$I_0 = D$** |
| **$I_1$** | `0 0 1` | $2 \to \mathbf{1}$ | $3 \to \mathbf{1}$ | **$I_1 = 1$** ($V_{CC}$) |
| **$I_2$** | `0 1 0` | $4 \to \mathbf{1}$ | $5 \to \mathbf{0}$ | **$I_2 = D'$** |
| **$I_3$** | `0 1 1` | $6 \to \mathbf{0}$ | $7 \to \mathbf{1}$ | **$I_3 = D$** |
| **$I_4$** | `1 0 0` | $8 \to \mathbf{0}$ | $9 \to \mathbf{1}$ | **$I_4 = D$** |
| **$I_5$** | `1 0 1` | $10 \to \mathbf{1}$ | $11 \to \mathbf{1}$ | **$I_5 = 1$** ($V_{CC}$) |
| **$I_6$** | `1 1 0` | $12 \to \mathbf{1}$ | $13 \to \mathbf{0}$ | **$I_6 = D'$** |
| **$I_7$** | `1 1 1` | $14 \to \mathbf{0}$ | $15 \to \mathbf{1}$ | **$I_7 = D$** |

#### Implementation Table Method (Circle Minterms Where $F = 1$)

```text
          I0   I1   I2   I3   I4   I5   I6   I7
D' (D=0):  0   (2)  (4)   6    8  (10) (12)  14
D  (D=1): (1)  (3)   5   (7)  (9) (11)  13  (15)
------------------------------------------------
Result :   D    1    D'   D    D    1    D'   D
```

Column rule:
- Neither index circled $\implies 0$
- Both indices circled $\implies 1$
- Only top ($D'$) circled $\implies D'$
- Only bottom ($D$) circled $\implies D$

### Step 3: Complete $8:1$ MUX Circuit Diagram

```text
   D ----+-------------> I0
   1 ----+-------------> I1       +---------------+
   D' ---+-------------> I2       |               |
   D ----+-------------> I3       |    8 : 1      |
   D ----+-------------> I4       |     MUX       |-------> F(A, B, C, D)
   1 ----+-------------> I5       |               |
   D' ---+-------------> I6       |               |
   D ----+-------------> I7       +---------------+
                                     ^    ^    ^
                                     |    |    |
                                    S2   S1   S0
                                     |    |    |
                                     A    B    C
```

*(Only one external `NOT` gate is needed to generate $D'$ from $D$; logic HIGH `1` connects to $V_{CC}$.)*

### Step 4: Exhaustive Verification Against All 6 Maxterms (and Sample Minterms)

| Input $(A B C D)$ | Decimal Index | Selected Channel | Driven Input | Evaluated Output $F$ | Expected Value |
|---|---|---|---|---|---|
| `0 0 0 0` | `0` | $I_0 = D$ | $0$ | **`0`** | `0` (Maxterm) |
| `0 1 0 1` | `5` | $I_2 = D'$ | $1' = 0$ | **`0`** | `0` (Maxterm) |
| `0 1 1 0` | `6` | $I_3 = D$ | $0$ | **`0`** | `0` (Maxterm) |
| `1 0 0 0` | `8` | $I_4 = D$ | $0$ | **`0`** | `0` (Maxterm) |
| `1 1 0 1` | `13` | $I_6 = D'$ | $1' = 0$ | **`0`** | `0` (Maxterm) |
| `1 1 1 0` | `14` | $I_7 = D$ | $0$ | **`0`** | `0` (Maxterm) |
| `0 0 1 0` | `2` | $I_1 = 1$ | $1$ | **`1`** | `1` (Minterm) |
| `1 1 0 0` | `12` | $I_6 = D'$ | $0' = 1$ | **`1`** | `1` (Minterm) |

### Bonus Hardware Reduction ($4:1$ MUX Observation)

Notice the exact symmetry across the two halves of the input vector:
$$(I_0, I_1, I_2, I_3) = (D,\; 1,\; D',\; D) = (I_4, I_5, I_6, I_7)$$

Because every maxterm shifts by $+8$ ($\{8, 13, 14\} = \{0, 5, 6\} + 8$), the variable $A$ cancels out algebraically! Therefore, a single **$4:1$ MUX** with select lines $S_1 = B,\; S_0 = C$ and inputs $I_0 = D,\; I_1 = 1,\; I_2 = D',\; I_3 = D$ realizes the exact same function $F(A, B, C, D)$. Including this remark after the standard $8:1$ MUX design earns top examiner credit.

### Why This Works & Why Not

- **Why Shannon's Expansion guarantees an $8:1$ MUX always works for any 4-variable function:** Expanding $F(A, B, C, D)$ around $(A, B, C)$ yields:
  $$F = \sum_{k=0}^{7} m_k(A, B, C) \cdot F_k(D)$$
  Each cofactor $F_k(D)$ is a 1-variable function of $D$, and there are only $2^{2^1} = 4$ possible 1-variable Boolean functions: $\{0, 1, D, D'\}$. Thus any $n$-variable function fits on a $2^{n-1}:1$ MUX using at most one inverter.
- **Why circling $\Pi$ indices directly fails:** A multiplexer sums minterms where the output is **`1`**. Circling $\{0, 5, 6, 8, 13, 14\}$ instead of its complement yields $(I_0 \dots I_7) = (D', 0, D, D', D', 0, D, D')$, which implements $\overline{F}$ — wrong on all 16 input combinations!
- **Why an $8:1$ MUX is superior to a $16:1$ MUX here:** A $16:1$ MUX works trivially by wiring `0` to indices `0, 5, 6, 8, 13, 14` and `1` to the rest, yet wastes twice the hardware when an $8:1$ MUX (or even a $4:1$ MUX via symmetry) handles it cleanly.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Line 1 Conversion:** Explicitly write $F(A, B, C, D) = \Pi(0, 5, 6, 8, 13, 14) = \Sigma(1, 2, 3, 4, 7, 9, 10, 11, 12, 15)$ before touching the MUX table.
2. **State Select-Line Assignment:** Clearly specify $S_2 = A,\; S_1 = B,\; S_0 = C$ (MSB to LSB) and $D$ as the data-input variable.
3. **Show the 2-Row Implementation Table** circling the 10 minterms and clearly listing all 8 data inputs: $I_0 = D,\; I_1 = 1,\; I_2 = D',\; I_3 = D,\; I_4 = D,\; I_5 = 1,\; I_6 = D',\; I_7 = D$.
4. **Draw the labeled $8:1$ MUX diagram** (plus a 2-line note highlighting the optional $4:1$ MUX simplification).

### High-Yield Exam Traps
- **Trap 1 — Confusing $\Pi$ (Maxterms) with $\Sigma$ (Minterms):** The single deadliest trap in Digital Logic written exams. Always ask yourself on second 1: *"Is the symbol $\Pi$ (zeros) or $\Sigma$ (ones)?"*
- **Trap 2 — Misordering Select Lines:** If you wire $A$ to $S_0$ instead of $S_2$, the column indices in the implementation table are no longer consecutive pairs $(0,1), (2,3), \dots, (14,15)$. Stick strictly to $S_2 = A,\; S_1 = B,\; S_0 = C$ so column $k$ always holds $(2k, 2k+1)$.
- **Trap 3 — Forgetting the NOT Gate for $D'$:** Always explicitly indicate where $D'$ comes from (passing $D$ through one NOT gate) on your circuit diagram.
