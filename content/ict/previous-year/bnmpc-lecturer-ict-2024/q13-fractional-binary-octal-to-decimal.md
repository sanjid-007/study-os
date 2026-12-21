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
quickSummary: "Multiply every digit by base^position: powers go 0, +1, +2... to the LEFT of the radix point and -1, -2, -3... to the RIGHT.\n(1101.11)_2 = 8 + 4 + 0 + 1 + 0.5 + 0.25 = (13.75)_10.\n(145.23)_8 = 64 + 32 + 5 + 2/8 + 3/64 = 101 + 0.25 + 0.046875 = (101.296875)_10."
memoryHook: "Left of the dot climbs positive powers (0, 1, 2...); right of the dot dives negative powers (-1, -2...) -- and NEVER round 3/64 (0.046875) to 0.05!"
version: 1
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

## Real-Life Story Analogy

Think of positional notation like a currency cash register with a decimal point in the middle:
- In **Decimal (Base 10)**, bills to the left of the dot grow by $\times 10$ (`1, 10, 100`), while coins to the right shrink by $\div 10$ (`1/10, 1/100`).
- In **Binary (Base 2)**, bills to the left grow by $\times 2$ (`1, 2, 4, 8`), and coins to the right shrink by $\div 2$ (`1/2 = 0.5`, `1/4 = 0.25`).
- In **Octal (Base 8)**, bills to the left grow by $\times 8$ (`1, 8, 64`), and coins to the right shrink by $\div 8$ (`1/8 = 0.125`, `1/64 = 0.015625`).

Just multiply each digit by its exact coin/bill value and add them up!

## Step-by-Step Verified Solutions

### Part (i): Binary to Decimal -- $(1101.11)_2$

Assign positional weights of base $2$:

```text
Digit:      1      1      0      1    .    1       1
Power:     2^3    2^2    2^1    2^0       2^-1    2^-2
Weight:     8      4      2      1        0.5     0.25
```

Expand and sum:

$$\begin{aligned}
(1101.11)_2 &= (1 \times 2^3) + (1 \times 2^2) + (0 \times 2^1) + (1 \times 2^0) + (1 \times 2^{-1}) + (1 \times 2^{-2}) \\
&= 8 + 4 + 0 + 1 + \frac{1}{2} + \frac{1}{4} \\
&= 13 + 0.5 + 0.25 \\
&= \mathbf{(13.75)_{10}}
\end{aligned}$$

---

### Part (ii): Octal to Decimal -- $(145.23)_8$

Assign positional weights of base $8$:

```text
Digit:      1      4      5    .     2          3
Power:     8^2    8^1    8^0       8^-1       8^-2
Weight:    64      8      1        1/8        1/64
```

Expand and sum carefully (keep exact fractions before converting to decimal!):

$$\begin{aligned}
(145.23)_8 &= (1 \times 8^2) + (4 \times 8^1) + (5 \times 8^0) + (2 \times 8^{-1}) + (3 \times 8^{-2}) \\
&= (1 \times 64) + (4 \times 8) + (5 \times 1) + \frac{2}{8} + \frac{3}{64} \\
&= 64 + 32 + 5 + 0.25 + 0.046875 \\
&= 101 + 0.296875 \\
&= \mathbf{(101.296875)_{10}}
\end{aligned}$$

**Exact Precision Check on $\frac{3}{64}$:**
- $\frac{1}{64} = 0.015625$
- $3 \times 0.015625 = 0.046875$ (Verify: $0.046875 \times 64 = 3.000000$).
- Total fractional part: $\frac{2}{8} + \frac{3}{64} = \frac{16 + 3}{64} = \frac{19}{64} = 0.296875$.

## Final Answers Summary

- **(i)** $(1101.11)_2 = \mathbf{(13.75)_{10}}$
- **(ii)** $(145.23)_8 = \mathbf{(101.296875)_{10}}$

## Written Exam Angle

- Always write out the explicit power expansion line (`... + 2 * 8^-1 + 3 * 8^-2`) before evaluating.
- Never prematurely round negative powers of 8 (like $\frac{3}{64} = 0.046875$) to 2 decimal places (`0.05`) -- terminating fractions in base 2 and base 8 have **exact** decimal expansions!

## Exam-Ready MCQ Traps

1. **Power Index Offset Trap:** Immediately to the left of the point is power **`0`** ($b^0 = 1$), NOT power `1`; immediately to the right is power **`-1`** ($b^{-1}$), NOT `0`.
2. **Premature Rounding Trap:** Calling $3 \times 8^{-2} = 0.05$ gives a wrong answer (`101.3`) instead of the exact **`101.296875`**. Memorize $1/8 = 0.125$ and $1/64 = 0.015625$ for instant speed!
3. **Invalid Octal Digit Trap:** Octal digits can only be `0–7`; if an exam asks to convert `(148.2)_8`, flag it as invalid immediately.
