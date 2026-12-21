---
id: bpdb-2024-q7
title: Decimal Conversions -- (423)_10 to Octal and (3000)_10 to Hexadecimal
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Number System Conversions
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "Repeatedly divide the decimal integer by the target base (8 for Octal, 16 for Hex) until quotient reaches 0, then read remainders from BOTTOM (MSB) to TOP (LSB).\n(423)_10 = (647)_8 (check: 6*64 + 4*8 + 7 = 423).\n(3000)_10 = (BB8)_16 (check: 11*256 + 11*16 + 8 = 3000)."
memoryHook: "Divide repeatedly by the target base and collect remainders BOTTOM-UP -- and ALWAYS reverse-check in 5 seconds (6*64+4*8+7=423; 11*256+11*16+8=3000)!"
version: 1
tags:
  - number-systems
  - decimal-to-octal
  - decimal-to-hex
  - digital-logic
  - bpdb
  - buet
  - written
---

## Problem Statement

Convert the following decimal numbers:
- **(i)** $(423)_{10}$ to **Octal** (base 8)
- **(ii)** $(3000)_{10}$ to **Hexadecimal** (base 16)

## Real-Life Story Analogy

Suppose you have `423` loose coins and want to stack them into **Octal trays** where every tray holds `8` coins, and every crate holds `8` trays (`64` coins):
- First divide `423` by `8`: you fill `52` trays and have **`7` loose coins left over** (the rightmost **LSB** digit!).
- Next pack those `52` trays into crates of `8`: you fill `6` crates and have **`4` trays left over** (the middle digit!).
- Those `6` crates aren't enough for a mega-pallet (`6 / 8 = 0` rem **`6`**) -- so `6` is your leftmost **MSB** digit!

Reading from biggest containers down to loose coins (bottom-up remainders): **`6` crates, `4` trays, `7` coins = `(647)_8`**!

## Step-by-Step Verified Solutions

### Part (i): Decimal $(423)_{10}$ to Octal (Base 8)

Repeatedly divide by `8` and record remainders:

| Division | Quotient | Remainder | Significance |
|---|---|---|---|
| $423 \div 8$ | `52` | **`7`** | LSB (read last) |
| $52 \div 8$ | `6` | **`4`** | Middle |
| $6 \div 8$ | `0` | **`6`** | MSB (read first) |

```text
  8 | 423
    +-----
  8 |  52  --- rem 7  (LSB)   ^
    +-----                    |
  8 |   6  --- rem 4          | Read Bottom-Up
    +-----                    |
        0  --- rem 6  (MSB)   |
```

**Result:**

$$(423)_{10} = \mathbf{(647)_8}$$

**Reverse Cross-Check:**
$6 \times 8^2 + 4 \times 8^1 + 7 \times 8^0 = 6 \times 64 + 4 \times 8 + 7 = 384 + 32 + 7 = 423$. Exact!

---

### Part (ii): Decimal $(3000)_{10}$ to Hexadecimal (Base 16)

Recall hexadecimal digits for remainders `10..15`: `10=A, 11=B, 12=C, 13=D, 14=E, 15=F`.

Repeatedly divide by `16` and record remainders:

| Division | Quotient | Remainder (Dec) | Hex Digit | Significance |
|---|---|---|---|---|
| $3000 \div 16$ | `187` ($187 \times 16 = 2992$) | `8` | **`8`** | LSB (read last) |
| $187 \div 16$ | `11` ($11 \times 16 = 176$) | `11` | **`B`** | Middle |
| $11 \div 16$ | `0` | `11` | **`B`** | MSB (read first) |

```text
  16 | 3000
     +------
  16 |  187  --- rem  8  (8)  (LSB)   ^
     +------                          |
  16 |   11  --- rem 11  (B)          | Read Bottom-Up
     +------                          |
          0  --- rem 11  (B)  (MSB)   |
```

**Result:**

$$(3000)_{10} = \mathbf{(\text{BB8})_{16}}$$

**Reverse Cross-Check:**
$11 \times 16^2 + 11 \times 16^1 + 8 \times 16^0 = 11 \times 256 + 11 \times 16 + 8 = 2816 + 176 + 8 = 3000$. Exact!

## Written Exam Angle

- Draw the clean division ladder with an upward arrow labeled **MSB -> LSB** so the examiner sees your exact remainder order.
- Always map `11 -> B` explicitly in the table rather than writing `(11)(11)8` as a final answer.

## Exam-Ready MCQ Traps

1. **Top-Down Reading Trap:** Reading remainders top-to-bottom gives `746` and `8BB` (completely reversed!). Integer remainders are ALWAYS read **bottom-to-top** (whereas fractional conversions multiply by the base and read carries **top-to-bottom**).
2. **Hex Letter Slip:** `10 = A`, `11 = B`, `12 = C`, `13 = D`, `14 = E`, `15 = F` -- writing `C` for `11` is a classic rush mistake under exam pressure.
3. **Quick Speed Check:** For `(3000)_10`, notice `3000` is right below `3072 = 12 * 256 = C00_16` (`3072 - 3000 = 72 = 4*16 + 8`), so `C00 - 48 = BB8_16`!
