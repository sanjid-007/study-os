---
id: bcs45-cse-q20a
title: Convert (E)_16 to Decimal, Octal & Binary + Next 4 Terms of Hex Sequence 6FC, 6FE
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Number Systems & Hexadecimal Arithmetic
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. Hex digit E equals 14 (NOT 15 -- F is 15!): Decimal = (14)_10, Binary = (1110)_2, Octal = (16)_8.\n2. Sequence 6FC, 6FE increases by +2 each step in base 16 (since E - C = 14 - 12 = 2).\n3. Adding +2 to 6FE triggers a double hex rollover (E+2 = 10_16, F+1 = 10_16, 6+1 = 7), giving the next four terms: 700, 702, 704, 706."
memoryHook: "Count A=10, B=11, C=12, D=13, E=14 (1110_2 = 16_8), F=15 -- and treat 6FE like a base-16 odometer just 2 clicks before rolling straight onto 700, 702, 704, 706."
version: 1
tags:
  - number-systems
  - hexadecimal
  - binary-conversion
  - octal
  - digital-logic
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write the decimal, octal, and binary form of the number $(E)_{16}$. Write the next four numbers in the following hexadecimal sequence:

`6FC, 6FE, ___, ___, ___, ___`

## Story Analogy: The 16-Symbol Car Odometer

Think of hexadecimal as a **car odometer with 16 symbols per wheel** instead of 10: after `0` through `9`, the wheel shows `A (10)`, `B (11)`, `C (12)`, `D (13)`, **`E (14)`**, and finally **`F (15)`** before clicking back to `0` and carrying `1` to the wheel on its left!

- Because **`E`** is one notch *below* the maximum `F (15)`, its decimal value is **`14`** (just `1` shy of all-ones `1111` -> so binary is `1110`).
- Now watch the odometer at **`6FE`** moving forward in jumps of **+2** (`6FC -> 6FE`): one click pushes `E` to `F` (`6FF`), and the second click forces a **double rollover** (`F -> 0`, cascading `F -> 0`, bumping `6 -> 7`), landing cleanly on **`700`**! From there, adding `+2` three more times smoothly clicks through **`702, 704, 706`**.

## Part 1: Converting $(E)_{16}$ to Decimal, Binary, and Octal

First, verify the hexadecimal letter-to-decimal mapping:

| Hex Digit | `A` | `B` | `C` | `D` | **`E`** | `F` |
|---|---|---|---|---|---|---|
| **Decimal** | `10` | `11` | `12` | `13` | **`14`** | `15` |
| **4-Bit Binary** | `1010` | `1011` | `1100` | `1101` | **`1110`** | `1111` |

### 1. Hexadecimal to Decimal
$$(E)_{16} = 14 \times 16^0 = 14 \times 1 = \mathbf{(14)_{10}}$$

### 2. Hexadecimal to Binary
Express $14$ as a sum of powers of $2$ ($8 + 4 + 2 + 0 = 14$):

$$(E)_{16} = \mathbf{(1110)_2}$$

*Verification:* $1\cdot 2^3 + 1\cdot 2^2 + 1\cdot 2^1 + 0\cdot 2^0 = 8 + 4 + 2 + 0 = 14$.

### 3. Hexadecimal to Octal
Group the binary bits `1110` into **3-bit chunks from right to left** (pad leading zeros on the left):

```text
Binary:       001   110
               |     |
Octal digit:   1     6
```

$$(E)_{16} = (001\,110)_2 = \mathbf{(16)_8}$$

*Verification via decimal:* $1 \times 8^1 + 6 \times 8^0 = 8 + 6 = 14$.

**Summary of Part 1:**
- **Decimal:** $(14)_{10}$
- **Octal:** $(16)_8$
- **Binary:** $(1110)_2$

## Part 2: Next Four Numbers in `6FC, 6FE, ___, ___, ___, ___`

### Step 1: Identify the Common Difference
Compare the first two terms:
- `6FC` ends in `C` ($12_{10}$).
- `6FE` ends in `E` ($14_{10}$).
- Difference: $(6\text{FE})_{16} - (6\text{FC})_{16} = 14 - 12 = \mathbf{+2_{16}}$.

### Step 2: Add `+2` Four Times in Base 16

1. **1st next term (`6FE + 2`):**
   - Units place: `E (14) + 2 = 16` -> write **`0`**, carry `1`.
   - Sixteens place: `F (15) + 1 (carry) = 16` -> write **`0`**, carry `1`.
   - 256s place: `6 + 1 (carry) = 7` -> write **`7`**.
   - Result: **`700`**
2. **2nd next term (`700 + 2`):** **`702`**
3. **3rd next term (`702 + 2`):** **`704`**
4. **4th next term (`704 + 2`):** **`706`**

### Decimal Cross-Check Table

| Hex Term | Base-16 Expansion | Decimal Equivalent | Step |
|---|---|---|---|
| `6FC` | $6(256) + 15(16) + 12$ | `1788` | Start |
| `6FE` | $6(256) + 15(16) + 14$ | `1790` | `+2` |
| **`700`** | $7(256) + 0(16) + 0$ | `1792` | `+2` |
| **`702`** | $7(256) + 0(16) + 2$ | `1794` | `+2` |
| **`704`** | $7(256) + 0(16) + 4$ | `1796` | `+2` |
| **`706`** | $7(256) + 0(16) + 6$ | `1798` | `+2` |

**Final Sequence:** `6FC, 6FE, 700, 702, 704, 706`

## Written Exam Angle (How to Score Full Marks)

- **Show intermediate grouping for Octal:** Writing `1110 -> 001 110 -> 16_8` proves you didn't guess and guards against careless division slips.
- **Explicitly show the base-16 carry at `6FE + 2 = 700`:** Showing the carry propagation from `E + 2 = 16` and `F + 1 = 16` instantly convinces the examiner you understand base-16 arithmetic.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Confusing `E` with `F`):** A classic rush-hour mistake is writing `E = 15` (`1111_2`, `17_8`). Always anchor on **`A = 10`** and **`F = 15`**, which locks **`E = 14`** (`1110_2`, `16_8`).
- **MCQ Trap #2 (Inventing a `G` Digit):** Never write `6FG` after `6FE` — hexadecimal stops at **`F` (`15`)**, so `6FF + 1 = 700` and `6FE + 2 = 700`.
- **MCQ Trap #3 (Octal Grouping Direction):** Always group binary digits into 3-bit blocks from **right to left** (`001 110`), NOT left to right (`111 0` -> wrong!).
