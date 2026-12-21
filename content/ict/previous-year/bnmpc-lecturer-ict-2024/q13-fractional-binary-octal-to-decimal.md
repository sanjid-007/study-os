---
id: bnmpc-2024-q13
title: Fractional Number Conversions -- (1101.11)_2 and (145.23)_8 to Decimal
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Fractional Number System Conversions
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 13
hasErrata: false
inMistakeVault: true
quickSummary: "1. Multiply every digit by base^position: exponents climb 0, +1, +2... to the LEFT of the radix point and drop -1, -2, -3... to the RIGHT.\n2. (1101.11)_2 = 8 + 4 + 0 + 1 + 0.5 + 0.25 = (13.75)_10.\n3. (145.23)_8 = 64 + 32 + 5 + 2/8 + 3/64 = 101 + 0.25 + 0.046875 = (101.296875)_10 (keep exact decimals, never round 3/64 to 0.05!)."
memoryHook: "Left of the cash-register divider multiplies by the island's coin rule (0, +1, +2...), right of the divider shrinks by fractions (-1, -2...): Twin-Coin (1101.11)_2 = 13.75 and Octet-Spice (145.23)_8 = 101.296875!"
version: 2
tags:
  - number-systems
  - binary-to-decimal
  - octal-to-decimal
  - fractional-conversion
  - digital-logic
  - bnmpc
  - written
---

## Problem Statement

Convert the following fractional numbers to Decimal (base 10):
- **(i)** $(1101.11)_2 = (?)_{10}$
- **(ii)** $(145.23)_8 = (?)_{10}$

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Whimsical Islands With Different Cash Trays.**
Imagine a traveling spice trader visiting two friendly islands whose marketplace cash boxes follow different stacking rules from our everyday ten-by-ten banknotes. Every cash box has a neat **wooden center divider** separating whole bills on the left from small fractional coins on the right, and the very first slot immediately left of the divider is ALWAYS worth **1 whole unit**.

**Scene 2: Counting Cash on Twin-Coin Island.**
On **Twin-Coin Island**, every slot you step **left** from the `1`-unit tray **doubles** in worth (`1`, `2`, `4`, `8`), and every slot you step **right** across the divider cuts worth cleanly in **half** (a `half-coin = 0.5`, then a `quarter-coin = 0.25`). The trader opens a purse showing trays `1, 1, 0, 1` to the left of the divider and `1, 1` to the right. Adding up the exact worth of every tray: one `8`-bill, one `4`-bill, zero `2`-bills, one `1`-bill, one `half-coin`, and one `quarter-coin` equals **`13.75`**!

**Scene 3: Counting Cash on Octet Spice Island — Without Lazy Rounding!**
Next, the trader sails to **Octet Spice Island**, where every slot to the **left** of the `1`-unit tray multiplies by **eight** (`1`, `8`, `64`), and every tiny scoop to the **right** of the divider shrinks by **one-eighth** (`one-eighth = 0.125`, then `one sixty-fourth = 0.015625`). His ledger reads `1, 4, 5` to the left and `2, 3` to the right: that is one `64`-note (`64`), four `8`-notes (`32`), five `1`-notes (`5`) — giving `101` whole units — plus two eighth-scoops (`0.25`) and three sixty-fourth scoops (`0.046875`), totaling **`101.296875`**. A careless apprentice suggests rounding those three tiny sixty-fourth scoops to `0.05` to save ink — and the merchant firmly refuses, because an honest ledger never throws away exact coin fractions!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Wooden center divider between whole bills and small coins | **Radix Point (`.` — Binary Point / Octal Point)** — separates the integer part (exponents $\ge 0$) from the fractional part (exponents $\le -1$) |
| Twin-Coin Island (`x 2` left, `/ 2` right) | **Binary Number System (Base $b = 2$)** — digits $\in \{0, 1\}$, positional weights $\dots, 2^3, 2^2, 2^1, 2^0 . 2^{-1}, 2^{-2}, \dots$ |
| Octet Spice Island (`x 8` left, `/ 8` right) | **Octal Number System (Base $b = 8$)** — digits $\in \{0, 1, 2, 3, 4, 5, 6, 7\}$, positional weights $\dots, 8^2, 8^1, 8^0 . 8^{-1}, 8^{-2}, \dots$ |
| Multiplying coins in each tray by tray worth and summing | **Positional Polynomial Expansion** — $\sum_{k} d_k \cdot b^k$ converting any base-$b$ number to Decimal (Base $10$) |
| Refusing to round three sixty-fourth scoops to `0.05` | **Exact Terminating Decimal Expansion** — because $2$ and $8 = 2^3$ divide powers of $10$, every finite binary or octal fraction has an exact terminating decimal value |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### General Positional-Weight Formula

For any number $(d_m \dots d_1 d_0 . d_{-1} d_{-2} \dots d_{-p})_b$ in base $b$, its exact Decimal (base 10) value is:

$$\text{Value}_{10} = \sum_{k=-p}^{m} d_k \cdot b^k = d_m b^m + \dots + d_1 b^1 + d_0 b^0 + d_{-1} b^{-1} + d_{-2} b^{-2} + \dots + d_{-p} b^{-p}$$

---

### Part (i): Binary to Decimal — $(1101.11)_2$

#### Positional Weight Breakdown

```text
Position:    +3     +2     +1     0   .   -1      -2
Digit:        1      1      0     1   .    1       1
Power:       2^3    2^2    2^1   2^0  .  2^-1    2^-2
Weight:       8      4      2     1   .   0.5    0.25
Term:         8      4      0     1   .   0.5    0.25
```

#### Step-by-Step Proof

$$\begin{aligned}
(1101.11)_2 &= (1 \times 2^3) + (1 \times 2^2) + (0 \times 2^1) + (1 \times 2^0) + (1 \times 2^{-1}) + (1 \times 2^{-2}) \\
&= (1 \times 8) + (1 \times 4) + (0 \times 2) + (1 \times 1) + \frac{1}{2} + \frac{1}{4} \\
&= 8 + 4 + 0 + 1 + 0.5 + 0.25 \\
&= 13 + 0.75 \\
&= \mathbf{(13.75)_{10}}
\end{aligned}$$

---

### Part (ii): Octal to Decimal — $(145.23)_8$

#### Positional Weight Breakdown

```text
Position:    +2     +1      0    .    -1          -2
Digit:        1      4      5    .     2           3
Power:       8^2    8^1    8^0   .   8^-1        8^-2
Weight:      64      8      1    .   1/8         1/64
Exact Val:   64     32      5    .  0.25       0.046875
```

#### Step-by-Step Proof

$$\begin{aligned}
(145.23)_8 &= (1 \times 8^2) + (4 \times 8^1) + (5 \times 8^0) + (2 \times 8^{-1}) + (3 \times 8^{-2}) \\
&= (1 \times 64) + (4 \times 8) + (5 \times 1) + \frac{2}{8} + \frac{3}{64} \\
&= 64 + 32 + 5 + 0.25 + 0.046875 \\
&= 101 + 0.296875 \\
&= \mathbf{(101.296875)_{10}}
\end{aligned}$$

#### Exact Fraction Cross-Check (Zero Rounding Error)
- Integer part: $64 + 32 + 5 = 101$.
- Fractional part as one common fraction:

$$\frac{2}{8} + \frac{3}{64} = \frac{16}{64} + \frac{3}{64} = \frac{19}{64}$$

- Long-division verification: $19 \div 64 = 0.296875$ (reverse check: $0.296875 \times 64 = 19.000000$, exact!).
- Also verify $\frac{1}{64} = 0.015625 \implies 3 \times 0.015625 = 0.046875$.

### Final Verified Answers

| Sub-Question | Input Number | Exact Decimal Result |
|---|---|---|
| **(i)** | $(1101.11)_2$ | **$(13.75)_{10}$** |
| **(ii)** | $(145.23)_8$ | **$(101.296875)_{10}$** |

### Why This Works & Why Not

- **Why Negative Exponents Sit Immediately to the Right of the Radix Point:** Moving one slot left multiplies place value by $b$, so moving one slot right divides place value by $b$: $\frac{b^1}{b} = b^0 = 1$, then $\frac{b^0}{b} = b^{-1} = \frac{1}{b}$, then $\frac{b^{-1}}{b} = b^{-2} = \frac{1}{b^2}$. There is never a gap at $0$!
- **Why Every Finite Binary or Octal Fraction Terminates Cleanly in Base 10:** Because $2$ and $8 = 2^3$ only have prime factor $2$, which divides $10 = 2 \times 5$. Specifically, $8^{-k} = 2^{-3k} = \frac{5^{3k}}{10^{3k}}$, guaranteeing an exact decimal ending within $3k$ decimal digits (for $k = 2$, $3 \times 2 = 6$ digits: `.296875`).
- **Why Not Round $\frac{3}{64}$ to `0.05` (or Use Digit `8` in Octal):** Rounding `0.046875` to `0.05` introduces a needless error of $+0.003125$, producing the wrong exam answer `101.30` instead of `101.296875`. Likewise, valid octal digits must strictly stay in `{0, 1, 2, 3, 4, 5, 6, 7}` — any digit `8` or `9` makes an octal number invalid.

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Write the explicit positional-power expansion line first** (showing $b^2, b^1, b^0, b^{-1}, b^{-2}$ clearly) before simplifying.
2. **Convert negative powers to exact fractions first** ($\frac{2}{8} + \frac{3}{64} = \frac{19}{64} = 0.296875$) so arithmetic errors are impossible.
3. **Always attach the destination subscript `_{10}`** on your final boxed answers: `(13.75)_{10}` and `(101.296875)_{10}`.

### High-Yield Exam Traps
1. **Exponent-Index Shift Trap:** Immediately left of the dot is **`0`** ($b^0 = 1$), NOT `1`; immediately right of the dot is **`-1`** ($b^{-1}$), NOT `0`! Starting at `1` on the left doubles binary answers or multiplies octal answers by 8!
2. **Premature Rounding Trap:** Writing `3/64 ≈ 0.05` -> `101.30` loses full credit. Memorize three exact building blocks for instant exam speed: $1/2 = 0.5$, $1/4 = 0.25$, $1/8 = 0.125$, and $1/64 = 0.015625$.
3. **Illegal Octal Digit Trap:** If an MCQ sneaks an `8` or `9` into an octal number (like `(148.2)_8`), flag it as **invalid** immediately instead of blindly plugging `8` into the formula!
