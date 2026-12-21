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
quickSummary: "Pi(0, 5, 6, 8, 13, 14) lists MAXTERMS where F = 0, so F = 1 at the complement minterms Sigma(1, 2, 3, 4, 7, 9, 10, 11, 12, 15).\nUsing an 8:1 MUX with select lines S2=A, S1=B, S0=C, pair each (D=0, D=1) column to get: I0=D, I1=1, I2=D', I3=D, I4=D, I5=1, I6=D', I7=D."
memoryHook: "Pi means ZEROES (maxterms), not ones! Pair each 8:1 MUX channel across D=0 and D=1: (0,1)->D, (1,0)->D', (1,1)->1, (0,0)->0."
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Think of an **$8:1$ Multiplexer** as an 8-channel TV remote where the first 3 bits ($A, B, C$) pick which of the 8 channels (`I0` to `I7`) is displayed on screen. Each channel only has to handle **two remaining scenes**: when the 4th switch $D$ is OFF (`0`) and when $D$ is ON (`1`).

Now look at the symbol **$\Pi$ (capital Pi)** in $\Pi(0, 5, 6, 8, 13, 14)$: think of it as a **blacklist of banned seat numbers** (`0, 5, 6, 8, 13, 14`) where the output light must stay **OFF (`0`)**. Every other seat number (`1, 2, 3, 4, 7, 9, 10, 11, 12, 15`) gets a green light (**`1`**). For each of the 8 channels, we simply peek at its two seats ($D=0$ and $D=1$) and wire that channel directly to `0`, `1`, `D`, or `D'`.

## Step 1: Convert Maxterms ($\Pi$) to Minterms ($\Sigma$)

Because $\Pi(0, 5, 6, 8, 13, 14)$ is Product-of-Maxterms (POS) notation, $F = 0$ at indices $\{0, 5, 6, 8, 13, 14\}$ and $F = 1$ everywhere else among $\{0, 1, \dots, 15\}$:

$$F(A, B, C, D) = \Sigma(1, 2, 3, 4, 7, 9, 10, 11, 12, 15)$$

*(Quick sanity check: $6\text{ zeros} + 10\text{ ones} = 16\text{ total combinations}$.)*

## Step 2: Derive the $8:1$ MUX Data Inputs ($S_2 = A,\; S_1 = B,\; S_0 = C$)

An **$8:1$ MUX** has 3 select lines ($A, B, C$) and 8 data inputs ($I_0 \dots I_7$). Each channel $I_k$ corresponds to minterm $2k$ (when $D = 0$) and minterm $2k + 1$ (when $D = 1$).

| MUX Input | Select ($A B C$) | When $D = 0$ (Index $\to F$) | When $D = 1$ (Index $\to F$) | Required Input Expression |
|---|---|---|---|---|
| **$I_0$** | `0 0 0` | $m_0 \to 0$ | $m_1 \to 1$ | **$D$** |
| **$I_1$** | `0 0 1` | $m_2 \to 1$ | $m_3 \to 1$ | **$1$ ($V_{CC}$)** |
| **$I_2$** | `0 1 0` | $m_4 \to 1$ | $m_5 \to 0$ | **$D'$** |
| **$I_3$** | `0 1 1` | $m_6 \to 0$ | $m_7 \to 1$ | **$D$** |
| **$I_4$** | `1 0 0` | $m_8 \to 0$ | $m_9 \to 1$ | **$D$** |
| **$I_5$** | `1 0 1` | $m_{10} \to 1$ | $m_{11} \to 1$ | **$1$ ($V_{CC}$)** |
| **$I_6$** | `1 1 0` | $m_{12} \to 1$ | $m_{13} \to 0$ | **$D'$** |
| **$I_7$** | `1 1 1` | $m_{14} \to 0$ | $m_{15} \to 1$ | **$D$** |

### Implementation Table Shortcut (Row-by-Row View)

Circle every **minterm** ($F = 1$) in the 2-row table below:

```text
          I0   I1   I2   I3   I4   I5   I6   I7
D' (D=0):  0   (2)  (4)   6    8  (10) (12)  14
D  (D=1): (1)  (3)   5   (7)  (9) (11)  13  (15)
------------------------------------------------
Input  :   D    1    D'   D    D    1    D'   D
```

Rule for each column:
- Neither circled $\to 0$
- Both circled $\to 1$
- Only top ($D'$) circled $\to D'$
- Only bottom ($D$) circled $\to D$

## Step 3: $8:1$ Multiplexer Logic Diagram

```text
   D ----+-------------> I0
   1 ----+-------------> I1       +-------------+
   D' ---+-------------> I2       |             |
   D ----+-------------> I3       |   8 : 1     |
   D ----+-------------> I4       |    MUX      |-------> F(A, B, C, D)
   1 ----+-------------> I5       |             |
   D' ---+-------------> I6       |             |
   D ----+-------------> I7       +-------------+
                                     ^   ^   ^
                                     |   |   |
                                    S2  S1  S0
                                     |   |   |
                                     A   B   C
```

*(Feed $D$ through a single NOT gate to generate $D'$, and connect logic HIGH $V_{CC}$ to $I_1$ and $I_5$.)*

### Bonus Minimal-Hardware Observation ($4:1$ MUX Shortcut)

Notice the symmetry: $(I_0, I_1, I_2, I_3) = (D, 1, D', D)$ is **identical** to $(I_4, I_5, I_6, I_7) = (D, 1, D', D)$! That means $F$ is completely **independent of $A$** (because maxterms $\{8, 13, 14\} = \{0, 5, 6\} + 8$). Therefore, a single **$4:1$ MUX** with select lines $S_1 = B, S_0 = C$ and inputs $I_0 = D, I_1 = 1, I_2 = D', I_3 = D$ implements the exact same function! Mentioning this after the standard $8:1$ MUX solution impresses any examiner.

## Step 4: Verification Against Every Maxterm

| Input $(A B C D)$ | Decimal | Selected Channel | Channel Value | Matches $\Pi$ ($F=0$)? |
|---|---|---|---|---|
| `0000` | `0` | $I_0 = D$ | $0$ | Yes |
| `0101` | `5` | $I_2 = D'$ | $1' = 0$ | Yes |
| `0110` | `6` | $I_3 = D$ | $0$ | Yes |
| `1000` | `8` | $I_4 = D$ | $0$ | Yes |
| `1101` | `13` | $I_6 = D'$ | $1' = 0$ | Yes |
| `1110` | `14` | $I_7 = D$ | $0$ | Yes |

## Written Exam Angle & MCQ Traps

- **Trap #1 (Treating $\Pi$ as $\Sigma$):** The single biggest mistake in digital logic exams is circling $\{0, 5, 6, 8, 13, 14\}$ as `1`s instead of `0`s. That yields the exact logical complement $\overline{F}$! Always convert $\Pi \to \Sigma$ on line 1 of your answer.
- **Trap #2 (Wrong MUX Size):** A general $n$-variable function always fits on a $2^{n-1}:1$ MUX (here $n=4 \implies 8:1$ MUX) using only one NOT gate.
