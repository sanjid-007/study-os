---
id: ntrca18-at-2024-q8
title: Add (9D.AB6)_16 and (306.51)_10 in Binary + Valid Number Systems for (110101)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Mixed-Base Number Conversion & Binary Addition
itemType: written
category: previous-year
examSlug: ntrca-18-asst-teacher-ict-2024
examInstitute: 18th NTRCA
examPost: Assistant Teacher (ICT)
examYear: 2024
examDate: "2024-07-12"
questionOrder: 8
hasErrata: false
inMistakeVault: true
quickSummary: "1. Convert both numbers to binary: (9D.AB6)_16 = (10011101.101010110110)_2 = 157.66943359375_10, and (306.51)_10 = (100110010.1000001010001111...)_2.\n2. Adding them gives (464.17943359375)_10 = (111010000.0010110111101111...)_2 (exact integer part 111010000_2 = 464, repeating binary fraction).\n3. Since the highest digit in (110101) is 1, it can validly belong to ANY positional number system with base r >= 2 -- including Binary (base 2), Octal (base 8), Decimal (base 10), and Hexadecimal (base 16), though its value differs in each base!"
memoryHook: "Adding apples in Hex and oranges in Decimal? Convert both into Binary baskets first! And never fall for the (110101) trap: digits 0 and 1 live inside Binary, Octal, Decimal, AND Hexadecimal alike!"
version: 1
tags:
  - number-systems
  - hex-to-binary
  - decimal-to-binary
  - binary-addition
  - digital-logic
  - ntrca
  - written
---

## Problem Statement

1. Add **$(9D.AB6)_{16}$** and **$(306.51)_{10}$**, and express the final sum in **Binary**.
2. Which **number system(s)** can the number **`(110101)`** (written without a subscript) belong to? Explain your reasoning.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Adding Two Foreign Price Tags.**
Suppose you buy a jacket priced in **Euros** (`9D.AB6` in Base-16) and a backpack priced in **Dollars** (`306.51` in Base-10), and your bank demands the total bill in **Taka** (Base-2 Binary). You can NEVER add raw Euro numbers straight onto raw Dollar numbers — first you must convert *both* amounts into one shared currency, add them cleanly, and verify the total!

**Scene 2: The Sneaky Unlabeled Tag `(110101)`.**
Next, your friend holds up a price tag that simply says **`110101`** with **no currency symbol** printed next to it! If you shout *"That MUST be Binary!"*, wait a second! Look at the digits used: only `0` and `1`.
- Does **Binary** (digits `0–1`) allow `110101`? **Yes!** (worth `53` in decimal)
- Does **Octal** (digits `0–7`) allow `110101`? **Yes!** (worth `36,929` in decimal)
- Does **Decimal** (digits `0–9`) allow `110101`? **Yes!** (worth `110,101`!)
- Does **Hexadecimal** (digits `0–9, A–F`) allow `110101`? **Yes!** (worth `1,114,369`!)

Without a base subscript, any number system whose alphabet contains `0` and `1` can validly claim `(110101)`!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Digital Logic Term & What It Does |
|---|---|
| Converting Euro (`Hex`) directly to Taka (`Binary`) | **Direct 4-Bit Grouping ($16 = 2^4$):** Every 1 Hex digit expands cleanly into an exact 4-bit binary nibble |
| Converting Dollar (`Decimal`) integer & cents separately | **Repeated Division by 2** (integer part) and **Repeated Multiplication by 2** (fractional part) |
| Matching decimal point & adding column by column | **Fixed-Point Binary Addition:** Align the binary points, add right-to-left with binary carries (`1 + 1 = 10_2`, `1 + 1 + 1 = 11_2`) |
| Checking which alphabets contain digits `0` and `1` | **Radix Validity Rule:** A numeral is valid in base $r$ if and only if every digit $d < r$ (so $\max(\text{digit}) + 1 = 1 + 1 = 2 \implies r \ge 2$) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Compute $(9D.AB6)_{16} + (306.51)_{10}$ in Binary

#### Step 1: Convert $(9D.AB6)_{16}$ Directly to Binary (4 Bits per Hex Digit)

| Hex Digit | `9` | `D` (`13`) | `.` | `A` (`10`) | `B` (`11`) | `6` |
|---|---|---|---|---|---|---|
| **4-Bit Binary** | `1001` | `1101` | `.` | `1010` | `1011` | `0110` |

$$(9D.AB6)_{16} = (10011101.101010110110)_2$$

*(Decimal cross-check: $9 \times 16 + 13 = 157$; $\frac{10}{16} + \frac{11}{256} + \frac{6}{4096} = 0.625 + 0.04296875 + 0.00146484375 = 0.66943359375 \implies 157.66943359375_{10}$.)*

---

#### Step 2: Convert $(306.51)_{10}$ to Binary

**A. Integer Part $(306)_{10}$ (Repeated Division by 2):**
- $306 \div 2 = 153$, rem **`0`** (LSB)
- $153 \div 2 = 76$, rem **`1`**
- $76 \div 2 = 38$, rem **`0`**
- $38 \div 2 = 19$, rem **`0`**
- $19 \div 2 = 9$, rem **`1`**
- $9 \div 2 = 4$, rem **`1`**
- $4 \div 2 = 2$, rem **`0`**
- $2 \div 2 = 1$, rem **`0`**
- $1 \div 2 = 0$, rem **`1`** (MSB)

Reading remainders bottom-to-top: **$(306)_{10} = (100110010)_2$** *(Check: $256 + 32 + 16 + 2 = 306$)*.

**B. Fractional Part $(0.51)_{10}$ (Repeated Multiplication by 2):**

| Step | Multiplication | Integer Bit | Remaining Fraction |
|---|---|---|---|
| 1 | $0.51 \times 2 = 1.02$ | **`1`** | $0.02$ |
| 2 | $0.02 \times 2 = 0.04$ | **`0`** | $0.04$ |
| 3 | $0.04 \times 2 = 0.08$ | **`0`** | $0.08$ |
| 4 | $0.08 \times 2 = 0.16$ | **`0`** | $0.16$ |
| 5 | $0.16 \times 2 = 0.32$ | **`0`** | $0.32$ |
| 6 | $0.32 \times 2 = 0.64$ | **`0`** | $0.64$ |
| 7 | $0.64 \times 2 = 1.28$ | **`1`** | $0.28$ |
| 8 | $0.28 \times 2 = 0.56$ | **`0`** | $0.56$ |
| 9 | $0.56 \times 2 = 1.12$ | **`1`** | $0.12$ |
| 10 | $0.12 \times 2 = 0.24$ | **`0`** | $0.24$ |
| 11 | $0.24 \times 2 = 0.48$ | **`0`** | $0.48$ |
| 12 | $0.48 \times 2 = 0.96$ | **`0`** | $0.96$ |

So $(0.51)_{10} \approx (0.100000101000\dots)_2$ (non-terminating binary fraction).
Combining both parts:
$$(306.51)_{10} \approx (100110010.100000101000\dots)_2$$

---

#### Step 3: Binary Addition (Aligned at the Binary Point)

```text
    010011101 . 101010110110   ( =  9D.AB6_16  = 157.66943359375_10 )
  + 100110010 . 100000101000... ( = 306.51_10  = 306.51000000000_10 )
  ------------------------------------------------------------------
    111010000 . 001011011110... ( = 464.17943359375_10 )
```

Let's verify BOTH integer and fractional sums independently in Decimal!
- Decimal Sum: $157.66943359375 + 306.51 = \mathbf{464.17943359375_{10}}$.
- Integer part $464$: $256 + 128 + 64 + 16 = \mathbf{(111010000)_2}$. Exact match!
- Fractional part $0.17943359375$:
  - $\times 2 = 0.3588671875 \to \mathbf{0}$
  - $\times 2 = 0.717734375 \to \mathbf{0}$
  - $\times 2 = 1.43546875 \to \mathbf{1}$
  - $\times 2 = 0.8709375 \to \mathbf{0}$
  - $\times 2 = 1.741875 \to \mathbf{1}$
  - $\times 2 = 1.48375 \to \mathbf{1}$
  - $\times 2 = 0.9675 \to \mathbf{0}$
  - $\times 2 = 1.935 \to \mathbf{1}$
  - $\times 2 = 1.87 \to \mathbf{1}$
  - $\times 2 = 1.74 \to \mathbf{1}$
  - $\times 2 = 1.48 \to \mathbf{1}$
  - $\times 2 = 0.96 \to \mathbf{0}$

$$\therefore \mathbf{(9D.AB6)_{16} + (306.51)_{10} \approx (111010000.001011011110\dots)_2}$$

*(Note: Going up to 16 fractional bits gives `111010000.0010110111101111..._2`.)*

---

### Part 2: Which Number System(s) Can `(110101)` Belong To?

In any positional number system of base $r$, the valid digit set is $\{0, 1, \dots, r-1\}$.
- The digits present in **`110101`** are only **`0`** and **`1`**, so the maximum digit is `1`.
- Therefore, the minimum possible base is $r_{\min} = 1 + 1 = 2$.
- Consequently, `(110101)` can validly belong to **ALL four standard number systems** (and in fact any base $r \ge 2$):

| Possible Number System | Base ($r$) | Valid Digits | Equivalent Decimal Value of `110101` |
|---|---|---|---|
| **Binary** *(most commonly intended)* | $2$ | `0, 1` | $32 + 16 + 4 + 1 = \mathbf{53_{10}}$ |
| **Octal** | $8$ | `0–7` | $1\cdot 8^5 + 1\cdot 8^4 + 1\cdot 8^2 + 1 = \mathbf{36,929_{10}}$ |
| **Decimal** | $10$ | `0–9` | **$\mathbf{110,101_{10}}$** |
| **Hexadecimal** | $16$ | `0–9, A–F` | $1\cdot 16^5 + 1\cdot 16^4 + 1\cdot 16^2 + 1 = \mathbf{1,114,369_{10}}$ |

### Why This Works & Why Not

- **Why `(0.51)_10` never terminates in binary:** A decimal fraction $\frac{p}{q}$ (in lowest terms) terminates in base-2 **if and only if** the denominator $q$ is a pure power of $2$. Here $0.51 = \frac{51}{100} = \frac{51}{2^2 \times 5^2}$. Because of the prime factor $5^2$ in the denominator, $(0.51)_{10}$ repeats infinitely in binary — so in an exam, computing 8–12 fractional bits and ending with `...` is the exact mathematically honest form!
- **Why you can cross-check via Decimal without losing marks:** Adding in Decimal ($157.66943359375 + 306.51 = 464.17943359375$) and converting the sum to Binary takes only seconds and catches any silly binary carry slip immediately!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (5 + 5 = 10 Marks)
1. **Part 1 (5 Marks):**
   - Show the 4-bit hex expansion for $(9D.AB6)_{16} = (10011101.101010110110)_2$.
   - Show division-by-2 for $306$ (`100110010`) and multiplication-by-2 for $0.51$ (`0.100000101000...`).
   - Align the binary points neatly, show the carry from the fractional sum (`.101... + .100... = 1.001...`) into the integer column, and box **`(111010000.001011011110...)_2`**.
2. **Part 2 (5 Marks):**
   - State the radix validity rule ($\text{every digit} < r \implies r \ge 2$).
   - Explicitly list **Binary (2), Octal (8), Decimal (10), and Hexadecimal (16)** (plus general base $r \ge 2$) and note that **without a subscript, it is ambiguous** — though in ICT contexts it is most commonly Binary (`53_10`).

### High-Yield Exam Traps
1. **Forgetting the Carry From the Fractional Part:** Notice $157 + 306 = 463$ (`111001111_2`), NOT `464`! The fractional sum `.10101... + .10000...` produces a carry of **`1`** across the binary point, bumping `463` up to **`464` (`111010000_2`)**!
2. **Falling for the "Only Binary" Trap on `(110101)`:** Students who write *"It is a Binary number because it has 0 and 1"* miss half the credit! Examiners specifically award full marks for explaining that `0` and `1` exist in **Binary, Octal, Decimal, and Hexadecimal** (every base $\ge 2$).
3. **Reading Multiplication-by-2 Bits Backwards:** Integer remainders (division by 2) are read **bottom-to-top**; fractional carries (multiplication by 2) are read **top-to-bottom**!
