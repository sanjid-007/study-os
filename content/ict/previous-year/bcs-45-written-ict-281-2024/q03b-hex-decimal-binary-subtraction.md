---
id: bcs45-ict281-q03b
title: Hex-to-Decimal Conversion (39.B8)16 & Binary Subtraction (1100101001 - 1100110110)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Number Systems & Binary Arithmetic
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "Expand (39.B8)_16 by powers of 16: 3*16 + 9*1 + 11/16 + 8/256 = 48 + 9 + 0.6875 + 0.03125 = 57.71875 in decimal.\nFor 1100101001_2 - 1100110110_2 (809 - 822), the second number is larger, giving -0000001101_2 (-1101_2 = -13 in decimal, or 1111110011 in 10-bit 2's complement)."
memoryHook: "Hex fractional places divide by 16 and 256 (11/16 = 0.6875, 8/256 = 0.03125); when subtracting a larger binary number from a smaller one, swap to find magnitude and attach a minus sign (or check via 2's complement)."
version: 1
tags:
  - digital-logic
  - number-systems
  - hexadecimal
  - binary-subtraction
  - twos-complement
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

1. Convert $(39.\text{B8})_{16}$ into **decimal**.
2. Find the difference: $(1100101001)_2 - (1100110110)_2$.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine a currency that bundles coins in groups of **16** instead of **10**:
- A "sixteen-note" is worth `16`, a single coin is worth `1`, a first fractional slice is worth `1/16` (`0.0625`), and a tiny sliver is worth `1/256` (`0.00390625`).
- Having **`39.B8`** in hex-currency literally means **3** sixteen-notes (`48`), **9** single coins (`9`), **11** (`B`) sixteenths (`0.6875`), and **8** two-hundred-fifty-sixths (`0.03125`). Add the pile together and you have **`57.71875`**.

Now imagine checking your bank balance: you have **809** Taka (`1100101001`) and owe **822** Taka (`1100110110`). Because the bill is larger than your cash, you end up **13 Taka in debt** (`-1101` in signed binary, or `1111110011` inside a 10-bit computer register using 2's complement).

## Part 1: Convert $(39.\text{B8})_{16}$ to Decimal

Recall hexadecimal letter values: $\text{A}=10,\; \text{B}=11,\; \text{C}=12,\; \text{D}=13,\; \text{E}=14,\; \text{F}=15$.

Multiply each digit by its positional weight ($16^1, 16^0, 16^{-1}, 16^{-2}$):

$$(39.\text{B8})_{16} = (3 \times 16^1) + (9 \times 16^0) + (11 \times 16^{-1}) + (8 \times 16^{-2})$$

Compute each term carefully:
- $3 \times 16^1 = 3 \times 16 = 48$
- $9 \times 16^0 = 9 \times 1 = 9$
- $11 \times 16^{-1} = \dfrac{11}{16} = 0.6875$
- $8 \times 16^{-2} = \dfrac{8}{256} = \dfrac{1}{32} = 0.03125$

Sum the integer and fractional parts:

$$(39.\text{B8})_{16} = (48 + 9) + (0.6875 + 0.03125) = \mathbf{57.71875_{10}}$$

## Part 2: Binary Subtraction $(1100101001)_2 - (1100110110)_2$

Let $A = (1100101001)_2$ and $B = (1100110110)_2$. Both are 10-bit binary numbers.

Compare from MSB to LSB: the top 5 bits (`11001`) are identical; at bit 4 (weight $2^4 = 16$), $A$ has `0` while $B$ has `1`. Therefore **$A < B$**, so the result is **negative**!

### Method A: Magnitude Subtraction ($-(B - A)$)

Compute $B - A$ column by column from right (LSB) to left (MSB):

```text
  Position :  9 8 7 6 5 4 3 2 1 0
  B (822)  :  1 1 0 0 1 1 0 1 1 0
- A (809)  :  1 1 0 0 1 0 1 0 0 1
----------------------------------
  B - A    :  0 0 0 0 0 0 1 1 0 1  (= 13)
```

Step-by-step borrows (right to left):
- Bit 0: `0 - 1` -> borrow from bit 1 (`1` becomes `0`); `2 - 1 = 1`
- Bit 1: `0 - 0 = 0`
- Bit 2: `1 - 0 = 1`
- Bit 3: `0 - 1` -> borrow from bit 4 (`1` becomes `0`); `2 - 1 = 1`
- Bit 4: `0 - 0 = 0`
- Bits 5–9: `11001 - 11001 = 00000`

Since $A < B$, attach the negative sign:

$$(1100101001)_2 - (1100110110)_2 = \mathbf{-(0000001101)_2 = -(1101)_2 = -13_{10}}$$

### Method B: 10-Bit 2's Complement Verification

1. **1's complement of $B$ (`1100110110`):** `0011001001`
2. **2's complement of $B$ (add 1):** `0011001010`
3. **Add $A + (-B)$:**
   ```text
     1100101001   (A)
   + 0011001010   (2's comp of B)
   ------------
     1111110011   (No carry-out -> negative result!)
   ```
4. **Verify magnitude** by taking 2's complement of `1111110011`:
   - 1's complement = `0000001100`
   - Add 1 = `0000001101` $= 8 + 4 + 1 = 13 \implies \mathbf{-13_{10}}$.

### Decimal Cross-Check

- $A = 512 + 256 + 32 + 8 + 1 = 809$
- $B = 512 + 256 + 32 + 16 + 4 + 2 = 822$
- $A - B = 809 - 822 = \mathbf{-13}$ (Exact match!)

## Written Exam Angle & MCQ Traps

- **Trap #1 (Digit Transcription Slip in Hex):** Double-check every digit when expanding $(39.\text{B8})_{16}$ — writing $3 \times 16^0$ instead of $9 \times 16^0$ is an easy careless slip that drops the answer by 6.
- **Trap #2 (Forgetting That $A < B$):** Directly subtracting $A - B$ with borrows without noticing $A < B$ leaves an unhandled end-around borrow. Always compare MSB-first (or show the 2's complement method AND state both `-(1101)_2` and `-13` in decimal).
