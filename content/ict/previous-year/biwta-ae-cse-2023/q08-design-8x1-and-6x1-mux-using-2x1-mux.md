---
id: biwta-2023-q8
title: Designing a 6x1 MUX (and 8x1 MUX) Using Only 2x1 Multiplexers
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Multiplexers & Combinational Circuits
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 8
hasErrata: false
inMistakeVault: true
quickSummary: "1. An N-to-1 MUX built from 2x1 MUXes needs at least N - 1 blocks and ceil(log2 N) select lines: a minimal 6x1 MUX needs exactly 5 two-to-one MUXes and 3 select lines (S2, S1, S0).\n2. Wire Stage 1 (S0) with 3 MUXes for (d0,d1), (d2,d3), (d4,d5); Stage 2 (S1) with 1 MUX combining the first two outputs; Stage 3 (S2) with 1 MUX choosing between Stage 2's output and the (d4,d5) pair.\n3. Alternatively, you can build a full 8x1 MUX (7 two-to-one MUXes) and tie unused inputs d6, d7 to 0/don't-care—knowing both guarantees full marks."
memoryHook: "A 6-player knockout tournament needs exactly 5 matches (N - 1 = 5) to crown 1 champion—give the third pair a direct bye to the final round!"
version: 1
tags:
  - digital-logic
  - multiplexer
  - mux-design
  - combinational-circuits
  - biwta
  - buet
  - written
---

## Problem Statement

Design a **$6 \times 1$ Multiplexer (MUX)** using only **$2 \times 1$ Multiplexers**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A 6-Player Table-Tennis Knockout Tournament:** Imagine `6` players—`d0, d1, d2, d3, d4, d5`—enter a knockout tournament where every match pits **2 players against each other** and sends **1 winner** forward. How many 1-on-1 matches does it take to pick `1` champion out of `6` players? Every match eliminates `1` player, and to go from `6` players down to `1` winner, you must eliminate `5` players—so you need **exactly 5 matches**!

**Scene 2 -- Setting Up the 3-Round Bracket:**
- **Round 1 (controlled by Switch `S0`):** Pair everyone off into 3 matches: `(d0 vs d1)`, `(d2 vs d3)`, and `(d4 vs d5)`. Flipping `S0 = 0` lets the top player of each pair win; flipping `S0 = 1` lets the bottom player win. Now `3` winners remain!
- **Round 2 (controlled by Switch `S1`):** Pair the first two winners `(Match 1 winner vs Match 2 winner)` in Match 4. What about the Match 3 winner (`d4` or `d5`)? Since there is no 4th pair, Match 3's winner gets a **bye** straight into the Final!
- **Round 3 / Final (controlled by Switch `S2`):** Match 5 pits `Round 2 winner` (if `S2 = 0`, selecting from `d0..d3`) against `Match 3 winner` (if `S2 = 1`, selecting from `d4..d5`).

**Scene 3 -- What If You Already Had an 8-Player Bracket?** If someone handed you a standard 8-player bracket (`7` matches total), you could simply leave slots `d6` and `d7` empty (forfeited/unused). Removing the two useless matches involving those empty slots shrinks the 7-match bracket right back down to our clean **5-match** bracket!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `6` players competing to reach the single podium | **6 Data Input Lines** ($d_0, d_1, d_2, d_3, d_4, d_5$) and **1 Output Line** ($Y$). |
| One 2-player match producing 1 winner | **$2 \times 1$ Multiplexer** — outputs $I_0$ when select $= 0$, $I_1$ when select $= 1$. |
| `3` switches deciding the winner of Rounds 1, 2, 3 | **3 Select Lines** ($S_2, S_1, S_0$), since $\lceil \log_2 6 \rceil = 3$. |
| Minimum `5` matches to pick 1 of 6 players | **Minimum MUX Count Formula**: $N - 1 = 6 - 1 = 5$ (and $8 - 1 = 7$ for an $8 \times 1$ MUX). |
| Unused players `d6, d7` in an 8-slot bracket | **Don't-Care / Unused Select Combinations** (`S2 S1 S0 = 110, 111`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Select Line & Hardware Count Calculation

- **Select lines needed:** $2^2 = 4 < 6 \le 2^3 = 8 \implies \mathbf{3\text{ select lines}}$ ($S_2, S_1, S_0$, where $S_2$ is MSB and $S_0$ is LSB).
- **Minimum $2 \times 1$ MUXes needed for $6 \times 1$ MUX:** $N - 1 = 6 - 1 = \mathbf{5}$.

### Minimal 5-MUX Circuit Diagram for $6 \times 1$ MUX

```text
          Stage 1 (S0)          Stage 2 (S1)          Stage 3 (S2)

d0 ----->|0        |
         | 2x1 M1  |--- m1 --->|0        |
d1 ----->|1        |           | 2x1 M4  |--- m4 --->|0        |
              ^                |         |           | 2x1 M5  |---> Y
d2 ----->|0   |    |--- m2 --->|1        |           |         |
         | 2x1 M2  |                ^                |         |
d3 ----->|1        |                |                |         |
              ^                     S1               |         |
d4 ----->|0   |    |                                 |         |
         | 2x1 M3  |---------------- m3 ------------>|1        |
d5 ----->|1        |                                      ^
              ^                                           |
              |                                           S2
              S0 (tied to M1, M2, M3)
```

### Truth Table Verification

| $S_2$ | $S_1$ | $S_0$ | $m_1$ | $m_2$ | $m_3$ | $m_4$ (from $S_1$) | Final Output $Y$ (from $S_2$) |
|---|---|---|---|---|---|---|---|
| `0` | `0` | `0` | $d_0$ | $d_2$ | $d_4$ | $m_1 = d_0$ | **$d_0$** |
| `0` | `0` | `1` | $d_1$ | $d_3$ | $d_5$ | $m_1 = d_1$ | **$d_1$** |
| `0` | `1` | `0` | $d_0$ | $d_2$ | $d_4$ | $m_2 = d_2$ | **$d_2$** |
| `0` | `1` | `1` | $d_1$ | $d_3$ | $d_5$ | $m_2 = d_3$ | **$d_3$** |
| `1` | `0` | `0` | $d_0$ | $d_2$ | $d_4$ | $m_1 = d_0$ | **$d_4$** |
| `1` | `0` | `1` | $d_1$ | $d_3$ | $d_5$ | $m_1 = d_1$ | **$d_5$** |
| `1` | `1` | `0` | — | — | $d_4$ | — | $d_4$ *(Don't-Care)* |
| `1` | `1` | `1` | — | — | $d_5$ | — | $d_5$ *(Don't-Care)* |

Every valid select code `000` through `101` routes the exact matching input $d_0$ through $d_5$ to output $Y$!

### Note on the Full $8 \times 1$ MUX Tree (7 Two-to-One MUXes)

If you instead want a symmetric $8 \times 1$ MUX (or want unused codes `110` and `111` to output `0` cleanly):
- **Stage 1 (`S0`):** 4 MUXes for `(d0, d1)`, `(d2, d3)`, `(d4, d5)`, and `(d6=0, d7=0)`
- **Stage 2 (`S1`):** 2 MUXes combining pairs `(m1, m2)` and `(m3, m4)`
- **Stage 3 (`S2`):** 1 MUX combining the 2 Stage-2 outputs into $Y$
- Total: $4 + 2 + 1 = 7$ two-to-one MUXes (grounding $d_6 = d_7 = 0$ turns it into a $6 \times 1$ MUX with explicit `0` outputs on invalid codes `110, 111`).

### Why This Works & Why Not

- **Why 2 select lines are NOT enough:** Two select lines give only $2^2 = 4$ combinations (`00, 01, 10, 11`), which can address at most 4 inputs—never 6. You MUST use 3 select lines.
- **Why the 5-MUX design is hardware-optimal:** Eliminating `d6, d7` removes both the 4th Stage-1 MUX and the 2nd Stage-2 MUX, saving 2 multiplexers (28% less hardware) while routing all 6 valid inputs identically!
- **Why select-line order matters (`S0` at Stage 1, `S2` at Stage 3):** Putting `S0` (LSB) at Stage 1 pairs adjacent inputs `(d0, d1), (d2, d3), (d4, d5)` so binary codes `000..101` select `d0..d5` in clean natural order.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Compute the number of select lines: $\lceil \log_2 6 \rceil = 3$ ($S_2, S_1, S_0$).
2. Compute the minimum number of $2 \times 1$ MUXes: $N - 1 = 5$ (and briefly note how a full $8 \times 1$ tree uses $7$ with $d_6, d_7$ tied to `0`).
3. Draw the clean 3-stage block diagram with every input (`d0..d5`), select pin (`S0, S1, S2`), and final output `Y` labeled.
4. Include the 6-row truth table (`000` to `101`) proving your wiring selects `d0` through `d5` accurately.

### High-Yield Exam Traps
1. **Reversing `S0` and `S2`:** Putting `S2` at Stage 1 and `S0` at Stage 3 scrambles the input order so `001` no longer picks `d1`. Always place the LSB (`S0`) at the inputs and the MSB (`S2`) at the final output MUX!
2. **Drawing an $8 \times 1$ MUX Without Mentioning `d6, d7`:** If you draw 7 MUXes for a $6 \times 1$ question, you MUST explicitly tie `d6` and `d7` to `0` (or `Don't Care`)—otherwise you answered $8 \times 1$, not $6 \times 1$!
3. **Forgetting the Formula $N - 1$:** For any $N \times 1$ MUX built from $2 \times 1$ MUXes, the minimum count is always $N - 1$ (e.g., $4 \times 1 \rightarrow 3$, $6 \times 1 \rightarrow 5$, $8 \times 1 \rightarrow 7$, $16 \times 1 \rightarrow 15$).
