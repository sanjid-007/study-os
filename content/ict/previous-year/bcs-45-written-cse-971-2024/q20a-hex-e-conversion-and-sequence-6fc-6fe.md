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
quickSummary: "1. Hex digit E equals 14 (NOT 15 -- F is 15!): Decimal = (14)_10, Binary = (1110)_2, Octal = (16)_8.\n2. Sequence 6FC, 6FE increases by +2 each step in base 16 (since E - C = 14 - 12 = 2).\n3. Adding +2 to 6FE causes a double rollover (E+2 = 10_16, F+1 = 10_16, 6+1 = 7), yielding the next four terms: 700, 702, 704, 706."
memoryHook: "Anchor A=10 and F=15 so E is ALWAYS 14 (1110 in binary, 16 in octal) -- and watch the 16-notch odometer at 6FE click twice (6FF -> 700) before cruising smoothly to 702, 704, 706."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Look at the little mechanical mileage counter inside an old car dashboard. Normally, each spinning wheel has **10 notches** painted around its rim: `0, 1, 2, 3, 4, 5, 6, 7, 8, 9`. The instant a wheel rolls past its final notch `9`, it clicks back to `0` and bumps the wheel to its left up by `1` -- that is why `699` flips cleanly over to `700`.

**Scene 1 -- The 16-Notch Racing Counter & Discovering What `E` Really Means:**
Now imagine an engineer builds a special racing mileage counter where every spinning wheel has **16 notches** instead of 10! The first ten notches carry the familiar symbols `0` through `9`. Because the wheel needs six more single-character labels before rolling back to `0`, the painter adds the first six letters of the alphabet right after `9`:
- `A` stands for **10**, `B` for **11**, `C` for **12**, `D` for **13**, **`E` for 14**, and **`F` for 15**.

Look carefully at **`E`**: it is NOT the very last notch on the wheel -- **`F` (15)** is! `E` sits **one click below the top**, so `E` simply stands for a pile of **14 apples**.

**Scene 2 -- Packing Those Exact Same 14 Apples in Four Market Crates:**
No matter how you box up those 14 apples, the pile itself never changes -- only the packaging label changes!
- **Everyday 10-apple crates:** 1 full box of ten + 4 loose apples = **`14`**.
- **8-apple farm cartons:** 1 full carton of eight + 6 loose apples = **`16`** (one 8-pack and six singles: $8 + 6 = 14$!).
- **Four special doubling trays (holding 8, 4, 2, and 1 apple):** Fill the 8-tray (**1**), fill the 4-tray (**1** -> total 12), fill the 2-tray (**1** -> total 14!), and leave the 1-tray empty (**0**). Reading those four trays from left to right spells **`1 1 1 0`**!

**Scene 3 -- Watching the 16-Notch Counter Jump by +2 Past `6FE`:**
Now glance down at the three spinning wheels of the 16-notch counter. First it reads **`6 F C`**, and at the next checkpoint it reads **`6 F E`**. Comparing the rightmost wheel, `C` (12) jumped to `E` (14) -- the car is ticking forward by **+2 notches per checkpoint**!

Watch closely what happens when we add **+2** to **`6 F E`**:
- **First click (+1):** The rightmost wheel moves from `E` (14) to its very last notch `F` (15). The display now reads **`6 F F`**.
- **Second click (+1):** There is **NO letter `G`** on a 16-notch wheel! Pushing past `F` snaps the rightmost wheel back to **`0`** and kicks a carry (`+1`) into the middle wheel. Wait -- the middle wheel is ALREADY sitting on `F`! So that middle wheel ALSO snaps back to **`0`** and kicks a carry (`+1`) into the left wheel, bumping `6` up to **`7`**! Like dominoes falling from right to left, `6FE + 2` lands cleanly on **`7 0 0`**!

Once the double rollover finishes at `700`, the wheels have plenty of room left. Adding `+2` three more times smoothly clicks onto **`702`**, **`704`**, and **`706`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Spinning counter with 16 notches (`0-9`, `A-F`) | **Hexadecimal Number System (Base 16):** Compact positional system where each hex digit represents 4 binary bits ($16 = 2^4$). |
| Letters `A=10, B=11, C=12, D=13, E=14, F=15` | **Hexadecimal Digits `A`-`F`:** Standard symbols for values 10 through 15; `E` is strictly **14**, `F` is **15**. |
| Everyday 10-apple crates (`14`) | **Decimal Form $(14)_{10}$:** Base-10 value of $(E)_{16}$. |
| 8-apple farm cartons (`16`) | **Octal Form $(16)_8$:** Base-8 value ($1 \times 8^1 + 6 \times 8^0 = 14$). |
| Doubling trays of sizes 8, 4, 2, 1 (`1110`) | **4-Bit Binary Form $(1110)_2$:** Base-2 expansion $1\cdot 2^3 + 1\cdot 2^2 + 1\cdot 2^1 + 0\cdot 2^0 = 14$. |
| Stepping from `6FC` (12) to `6FE` (14) | **Arithmetic Progression in Base 16:** Common difference $d = (6\text{FE})_{16} - (6\text{FC})_{16} = +2_{16}$. |
| Domino rollover `6FE + 2 -> 700` (no letter `G`) | **Base-16 Carry Propagation:** Whenever a column sum reaches $16_{10} = 10_{16}$, write `0` and carry `1` to the next column left. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Converting $(E)_{16}$ to Decimal, Binary, and Octal

Reference table for hexadecimal letters `A` through `F`:

| Hex Digit | `A` | `B` | `C` | `D` | **`E`** | `F` |
|---|---|---|---|---|---|---|
| **Decimal (Base 10)** | `10` | `11` | `12` | `13` | **`14`** | `15` |
| **4-Bit Binary (Base 2)** | `1010` | `1011` | `1100` | `1101` | **`1110`** | `1111` |
| **Octal (Base 8)** | `12` | `13` | `14` | `15` | **`16`** | `17` |

#### 1. Hexadecimal to Decimal
$$(E)_{16} = 14 \times 16^0 = 14 \times 1 = \mathbf{(14)_{10}}$$

#### 2. Hexadecimal to Binary
Express $14_{10}$ as a sum of descending powers of 2 ($8 + 4 + 2 + 0 = 14$):
$$(E)_{16} = \mathbf{(1110)_2}$$

*Verification:* $1 \cdot 2^3 + 1 \cdot 2^2 + 1 \cdot 2^1 + 0 \cdot 2^0 = 8 + 4 + 2 + 0 = 14$.

#### 3. Hexadecimal to Octal (Two Independent Proofs)
- **Method A (Binary 3-Bit Grouping, Right-to-Left):** Pad `1110` on the left with zeros to form complete 3-bit groups:
  ```text
  Binary (padded):    001    110
                       |      |
  Octal digit:         1      6
  ```
  $$(E)_{16} = (001\,110)_2 = \mathbf{(16)_8}$$
- **Method B (Repeated Division of Decimal `14` by `8`):**
  - $14 \div 8 = 1$ remainder **`6`** (LSD)
  - $1 \div 8 = 0$ remainder **`1`** (MSD)
  - Reading remainders bottom-up gives **$(16)_8$** ($1 \times 8 + 6 \times 1 = 14$).

**Final Part 1 Answers:**
- **Decimal:** $(14)_{10}$
- **Octal:** $(16)_8$
- **Binary:** $(1110)_2$

### Part 2: Next Four Terms of `6FC, 6FE, ___, ___, ___, ___`

#### Step 1: Find the Step Size
$$(6\text{FE})_{16} - (6\text{FC})_{16} = E_{16} - C_{16} = 14 - 12 = \mathbf{+2_{16}}$$

#### Step 2: Column-by-Column Base-16 Addition Proof (`6FE + 2`)

```text
Carry:      (1) (1)
             6   F   E     (F = 15, E = 14)
          +          2
          ------------
             7   0   0
```
- **Units column ($16^0$):** $E + 2 = 14 + 2 = 16_{10} = 10_{16}$ -> write **`0`**, carry **`1`**.
- **Sixteens column ($16^1$):** $F + 1 = 15 + 1 = 16_{10} = 10_{16}$ -> write **`0`**, carry **`1`**.
- **256s column ($16^2$):** $6 + 1 = 7$ -> write **`7`**.
- **1st next term:** **`700`**

#### Step 3: Remaining Three Terms (`+2` Each)
- **2nd next term:** $(700)_{16} + 2 = \mathbf{702}$
- **3rd next term:** $(702)_{16} + 2 = \mathbf{704}$
- **4th next term:** $(704)_{16} + 2 = \mathbf{706}$

#### Independent Decimal Cross-Check Table

| Term # | Hex Term | Base-16 Positional Expansion | Decimal Value | Increment |
|---|---|---|---|---|
| Given 1 | `6FC` | $6(256) + 15(16) + 12$ | `1788` | Start |
| Given 2 | `6FE` | $6(256) + 15(16) + 14$ | `1790` | `+2` |
| **Next 1** | **`700`** | $7(256) + 0(16) + 0$ | `1792` | `+2` |
| **Next 2** | **`702`** | $7(256) + 0(16) + 2$ | `1794` | `+2` |
| **Next 3** | **`704`** | $7(256) + 0(16) + 4$ | `1796` | `+2` |
| **Next 4** | **`706`** | $7(256) + 0(16) + 6$ | `1798` | `+2` |

**Complete Verified Sequence:** `6FC, 6FE, 700, 702, 704, 706`

### Why This Works & Why Not Other Approaches

- **Why Binary Grouping Works Directly for Hex and Octal:** Because $16 = 2^4$ and $8 = 2^3$, every single hex digit maps cleanly to 4 bits and every single octal digit maps cleanly to 3 bits without any messy base-10 conversion in the middle.
- **Why Grouping From Left to Right Fails:** Grouping `1110` left-to-right into `111 0` (and padding right to `111 000`) multiplies the number by 4 and turns `14` into `70_8 = 56`! For integer parts, ALWAYS group from **right (LSB) to left (MSB)** and pad leading zeros on the **left** (`001 110 -> 16_8`).
- **Why Not Write `6FG` or `6F10`:** Base 16 stops strictly at `F` (`15`). Writing `6FG` invents a nonexistent digit, and writing `6F10` fails to propagate the carry out of the units column!

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks
1. **Part 1:** State `E = 14`, then show all three converted forms clearly boxed (`Decimal = (14)_10`, `Octal = (16)_8`, `Binary = (1110)_2`) with the `001 110 -> 16_8` grouping step shown explicitly.
2. **Part 2:** State the common difference `+2`, show the column carry for `6FE + 2 = 700`, and list all four blanks cleanly (`700, 702, 704, 706`).

### High-Yield Exam Traps to Avoid
- **Trap #1 (Confusing `E` with `F`):** Under exam time pressure, students often write `E = 15`, producing wrong answers `1111_2` and `17_8`. Always lock **`A = 10`** and **`F = 15`** first -- that guarantees **`E = 14`**, **`(1110)_2`**, and **`(16)_8`**!
- **Trap #2 (Inventing `6FG`):** Never write `G` in hexadecimal! After `6FE`, `+1` gives `6FF`, and `+2` triggers a double rollover to **`700`**.
- **Trap #3 (Forgetting Base Subscripts):** Always write `(14)_10`, `(16)_8`, `(1110)_2` so `16` is unmistakably base 8, not base 10!
