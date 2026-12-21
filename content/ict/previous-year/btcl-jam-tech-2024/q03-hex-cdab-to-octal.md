---
id: btcl-2024-q3
title: Convert Hexadecimal (CDAB)_16 to Octal
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Number System Conversions
itemType: written
category: previous-year
examSlug: btcl-jam-tech-2024
examInstitute: BTCL
examPost: Junior Assistant Manager (Technical)
examYear: 2024
examDate: "2024-04-05"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "Never convert Hex to Octal via huge decimal divisions; use Binary as a fast bridge: expand each Hex digit to 4 bits, then regroup into 3-bit Octal chunks from right to left.\n(CDAB)_16 -> 1100 1101 1010 1011_2 -> 001 100 110 110 101 011_2 -> (146653)_8."
memoryHook: "Hex to Octal uses the 4-to-3 binary bridge: unpack every hex digit into 4 bits, then repack from the right in groups of 3."
version: 1
tags:
  - number-systems
  - hexadecimal
  - octal
  - digital-logic
  - btcl
  - buet
  - written
---

## Problem Statement

Convert the hexadecimal number $(\text{CDAB})_{16}$ into its equivalent octal number.

## Real-Life Story Analogy

Suppose you have chocolates packed in **4-piece gift boxes** (Hexadecimal, since $16 = 2^4$) and a buyer wants them repacked into **3-piece snack packs** (Octal, since $8 = 2^3$). You would never melt all the chocolates back into liquid cocoa (Decimal) just to re-mold them! Instead, you simply pour the individual chocolates onto a tray (**Binary**, base $2$) and scoop them straight into groups of 3 starting from the right end. Any leftover chocolate at the left end gets padded with imaginary empty slots (`0`s) to complete the last pack of 3.

## Step-by-Step Verified Conversion

### Step 1: Expand Each Hexadecimal Digit Into 4 Bits

Recall the hexadecimal digit values: $A = 10$, $B = 11$, $C = 12$, $D = 13$.

| Hex Digit | Decimal Value | 4-Bit Binary ($8\text{-}4\text{-}2\text{-}1$) |
|---|---|---|
| `C` | `12` | `1100` |
| `D` | `13` | `1101` |
| `A` | `10` | `1010` |
| `B` | `11` | `1011` |

Combining all four nibbles gives the 16-bit binary value:

$$(\text{CDAB})_{16} = (1100\;1101\;1010\;1011)_2$$

### Step 2: Regroup Binary Into 3-Bit Chunks From Right to Left

Take the continuous 16-bit string `1100110110101011` and slice 3 bits at a time starting from the **least significant bit (rightmost)**. Pad the leftmost single `1` with two leading zeros (`001`) to form a full 3-bit group:

```text
Hex (4-bit):   [ 1100 ] [ 1101 ] [ 1010 ] [ 1011 ]
                   C        D        A        B

Regroup (3-bit from right to left):
Bit stream:    001   100   110   110   101   011
Octal digit:    1     4     6     6     5     3
```

### Step 3: Convert Each 3-Bit Group to Octal ($4\text{-}2\text{-}1$)

| 3-Bit Group | Calculation ($4\text{-}2\text{-}1$) | Octal Digit |
|---|---|---|
| `001` | $0 + 0 + 1$ | `1` |
| `100` | $4 + 0 + 0$ | `4` |
| `110` | $4 + 2 + 0$ | `6` |
| `110` | $4 + 2 + 0$ | `6` |
| `101` | $4 + 0 + 1$ | `5` |
| `011` | $0 + 2 + 1$ | `3` |

**Final Answer:**

$$(\text{CDAB})_{16} = (146653)_8$$

### Independent Decimal Cross-Check

- **From Hex:** $12 \times 16^3 + 13 \times 16^2 + 10 \times 16^1 + 11 \times 16^0 = 49{,}152 + 3{,}328 + 160 + 11 = 52{,}651_{10}$
- **From Octal:** $1 \times 8^5 + 4 \times 8^4 + 6 \times 8^3 + 6 \times 8^2 + 5 \times 8^1 + 3 \times 8^0 = 32{,}768 + 16{,}384 + 3{,}072 + 384 + 40 + 3 = 52{,}651_{10}$

Both match to the exact integer (`52,651`).

## Written Exam Angle

- Show both intermediate steps explicitly: **(1) Hex-to-4-bit binary table** and **(2) Right-to-left 3-bit grouping with leading-zero padding**.
- Box the final answer with the base subscript clearly written: $(146653)_8$.

## Exam-Ready MCQ Traps

1. **Grouping From Left to Right Trap:** For integer parts, ALWAYS group 3-bit chunks from **right to left** and pad zeros on the **left**. Grouping left-to-right corrupts every single digit!
2. **Fractional Part Opposite Direction:** If a hex number has a radix point (e.g., `CD.AB`), group bits **right-to-left** before the point and **left-to-right** after the point (padding trailing zeros on the right).
3. **Hex Letter Value Slip:** Double-check `C = 12 (1100)` and `D = 13 (1101)` -- swapping `B (11)` and `D (13)` is the most common rush error.
