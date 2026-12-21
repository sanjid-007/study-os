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
quickSummary: "1. Never convert Hex to Octal through huge decimal divisions; use Binary as an exact lossless bridge (since 16 = 2^4 and 8 = 2^3).\n2. Expand each Hex digit to 4 bits: C=1100, D=1101, A=1010, B=1011 -> 1100 1101 1010 1011_2.\n3. Regroup into 3-bit chunks from RIGHT to LEFT (pad left with 00): 001 100 110 110 101 011_2 = (146653)_8 (independent decimal check: 52,651)."
memoryHook: "Unpack four 4-slot truffle gift trays into one straight row of 16 spots, then scoop into 3-slot snack boxes strictly from the right end -- padding the lone leftmost spot with two empty wrappers gives (146653)_8!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Repacking Gift Boxes Without Melting Everything Down.** Imagine a candy shop counter holding four deluxe gift trays lined up side by side. Each deluxe tray has **four tidy slots** (each slot holds either a dark truffle or an empty white wrapper). A wholesale buyer walks in and asks you to repack the entire line of candy into smaller **three-slot snack packs**. A nervous apprentice grabs a calculator to weigh the whole counter in grams, melt all the chocolates into one giant pot, and divide everything by hand -- slow, messy, and almost guaranteed to trigger a sloppy arithmetic mistake!

**Scene 2: The Single-Row Bridge.** The experienced shopkeeper laughs and chooses a far cleaner shortcut. Since both the 4-slot deluxe trays and the 3-slot snack packs are built out of the exact same individual slot size, she simply opens all four deluxe trays and lays all sixteen spots out in **one straight continuous row** -- keeping every dark truffle and empty wrapper in its exact position.

**Scene 3: Scooping Right to Left and Padding the Left End.** Next, starting strictly from the **rightmost end** of the row (where the smallest-value pieces sit), she scoops exact bundles of three spots at a time into snack boxes. After filling five neat 3-slot boxes, a single lone spot remains at the far left end. Instead of discarding it or squeezing four spots into one box, she simply places **two empty white wrappers to its left** to complete the sixth 3-slot box -- adding zero extra truffles while keeping every box uniform!

**Scene 4: Why Starting From the Left Ruins Everything.** What if the apprentice tried scooping groups of three starting from the **left** end instead? Every single box boundary would shift sideways, completely scrambling the value of the whole row! Working strictly from right to left keeps the alignment exact and finishes the repack in seconds.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 4-slot deluxe gift trays (`C`, `D`, `A`, `B`) | **Hexadecimal Digits (Base 16, $16 = 2^4$)** -- each digit encodes exactly 4 bits (1 nibble) |
| 3-slot snack packs (`1, 4, 6, 6, 5, 3`) | **Octal Digits (Base 8, $8 = 2^3$)** -- each digit encodes exactly 3 bits |
| Melting everything into bulk grams and re-dividing | **Intermediate Decimal (Base-10) Conversion** (slow and error-prone via $52{,}651$) |
| Laying all 16 individual dark/empty slots in one straight row | **Binary Bridge (Base 2)**: `(CDAB)_16 = 1100110110101011_2` |
| Scooping groups of 3 strictly from the rightmost end | **Right-to-Left 3-Bit Grouping** starting from the Least Significant Bit (LSB) |
| Placing two empty white wrappers beside the lone left spot | **Leading-Zero Padding** (`1 -> 001`) on the Most Significant Bit (MSB) side |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Why Binary Is an Exact Bridge Between Base 16 and Base 8

Because $16 = 2^4$ and $8 = 2^3$ are both integer powers of $2$:
- Every single **hexadecimal digit** corresponds bijectively to a unique **4-bit binary block** (weights `8-4-2-1`).
- Every single **octal digit** corresponds bijectively to a unique **3-bit binary block** (weights `4-2-1`).

Thus, converting $(\text{CDAB})_{16} \to (\text{?})_8$ requires zero long divisions -- only 4-bit expansion followed by 3-bit regrouping!

### Step 1: Expand Each Hexadecimal Digit Into 4 Bits

Recall hexadecimal letter values: $A = 10$, $B = 11$, $C = 12$, $D = 13$, $E = 14$, $F = 15$.

| Hex Digit | Decimal Value | Weighted Sum ($8\text{-}4\text{-}2\text{-}1$) | 4-Bit Binary |
|---|---|---|---|
| `C` | `12` | $8 + 4 + 0 + 0$ | `1100` |
| `D` | `13` | $8 + 4 + 0 + 1$ | `1101` |
| `A` | `10` | $8 + 0 + 2 + 0$ | `1010` |
| `B` | `11` | $8 + 0 + 2 + 1$ | `1011` |

Concatenating all four 4-bit blocks gives the exact 16-bit binary representation:

$$(\text{CDAB})_{16} = (1100\;1101\;1010\;1011)_2$$

### Step 2: Regroup the 16-Bit Binary Stream Into 3-Bit Chunks (Right to Left)

Take `1100110110101011` and slice 3 bits at a time from **right (LSB) to left (MSB)**. Since $16 = 5 \times 3 + 1$, pad the lone leftmost `1` with two leading zeros (`001`) to make six full 3-bit groups:

```text
Hex (4-bit):     [ 1100 ] [ 1101 ] [ 1010 ] [ 1011 ]
                     C        D        A        B

Continuous bits: 1 100 110 110 101 011
Pad left w/ 00:  001  100  110  110  101  011
                  |    |    |    |    |    |
Octal digits:     1    4    6    6    5    3
```

### Step 3: Convert Each 3-Bit Group to an Octal Digit ($4\text{-}2\text{-}1$)

| 3-Bit Group (Left -> Right) | Weighted Sum ($4\text{-}2\text{-}1$) | Octal Digit |
|---|---|---|
| `001` | $0 + 0 + 1$ | **`1`** |
| `100` | $4 + 0 + 0$ | **`4`** |
| `110` | $4 + 2 + 0$ | **`6`** |
| `110` | $4 + 2 + 0$ | **`6`** |
| `101` | $4 + 0 + 1$ | **`5`** |
| `011` | $0 + 2 + 1$ | **`3`** |

**Verified Final Answer:**

$$(\text{CDAB})_{16} = (146653)_8$$

### Independent Decimal Cross-Check Proof (`52,651`)

Verify both sides in base 10 to prove 100% arithmetic accuracy:

- **From Hexadecimal $(\text{CDAB})_{16}$:**
  $$12 \times 16^3 + 13 \times 16^2 + 10 \times 16^1 + 11 \times 16^0$$
  $$= 12(4096) + 13(256) + 10(16) + 11(1)$$
  $$= 49{,}152 + 3{,}328 + 160 + 11 = \mathbf{52{,}651_{10}}$$

- **From Octal $(146653)_8$:**
  $$1 \times 8^5 + 4 \times 8^4 + 6 \times 8^3 + 6 \times 8^2 + 5 \times 8^1 + 3 \times 8^0$$
  $$= 1(32768) + 4(4096) + 6(512) + 6(64) + 5(8) + 3(1)$$
  $$= 32{,}768 + 16{,}384 + 3{,}072 + 384 + 40 + 3 = \mathbf{52{,}651_{10}}$$

Both sides equal **$52{,}651_{10}$** identically!

### Why This Works & Why Not

- **Why right-to-left grouping preserves value:** In positional notation, the rightmost bit has weight $2^0 = 8^0$, the next 3 bits start at $2^3 = 8^1$, then $2^6 = 8^2$, and so on. Adding leading zeros on the far left adds $0 \times 2^{16} + 0 \times 2^{17} = 0$, leaving the integer value unchanged.
- **Why grouping left-to-right fails catastrophically:** Grouping `1100110110101011` from the left would slice `110 011 011 010 101 1` and pad the *right* (`100`), secretly multiplying the entire integer by $2^2 = 4$ (yielding wrong octal `633254_8 = 210,604_10`)!
- **Why decimal bridge is discouraged under exam time pressure:** Converting `CDAB_16 -> 52,651_10` and then repeatedly dividing `52,651` by `8` six times takes 4x longer and invites silly arithmetic errors, whereas the 4-bit-to-3-bit binary bridge takes under 25 seconds!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Show the explicit **Step 1 table/mapping** from each hex digit (`C, D, A, B`) to its 4-bit binary nibble (`1100 1101 1010 1011`).
2. Explicitly write *"Regrouping into 3-bit groups from right to left (padding two leading zeros on the left)"* and display `001 100 110 110 101 011`.
3. Map each 3-bit group clearly to its octal digit and box the final answer with base subscript: **$(146653)_8$**.

### High-Yield Traps to Avoid
1. **Grouping Left-to-Right Trap:** For integer numbers, ALWAYS group from **right to left** and pad zeros on the **left**!
2. **Fractional Part Opposite Direction:** If a question contains a radix point (e.g., `CD.AB_16`), group **right-to-left** for the integer part (pad left) and **left-to-right** for the fractional part (pad trailing zeros on the **right**).
3. **Letter Value Mix-Up:** Under exam rush, students frequently swap `B (11 = 1011)` with `D (13 = 1101)` or write `C = 13`. Anchor on `A = 10`, count up carefully (`B=11, C=12, D=13, E=14, F=15`), and double-check every nibble's `8-4-2-1` sum!
