---
id: ntrca18-at-2024-q7
title: What Is a Code? BCD vs. Binary Code & The Base-3 (Ternary) Number System
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Digital Codes & Number Systems
itemType: written
category: previous-year
examSlug: ntrca-18-asst-teacher-ict-2024
examInstitute: 18th NTRCA
examPost: Assistant Teacher (ICT)
examYear: 2024
examDate: "2024-07-12"
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Computer Code is a standardized rule that maps human symbols (digits, letters, punctuation) into unique binary bit patterns (0s and 1s) so computers can store, process, and transmit them (e.g., BCD, ASCII, Unicode).\n2. Binary converts a whole decimal number into one pure base-2 number (e.g., 15_10 = 1111_2, 4 bits), whereas BCD (Binary Coded Decimal, 8421) encodes EACH decimal digit separately into its own 4-bit group (15_10 = 0001 0101_BCD, 8 bits; 1010–1111 are invalid).\n3. The Base-3 (Ternary) Number System has radix r = 3, uses exactly 3 digits {0, 1, 2}, and assigns positional weights 3^0, 3^1, 3^2, ... (e.g., 25_10 = 221_3)."
memoryHook: "Pure Binary packs all 15 apples into one compact 4-bit basket (1111), while BCD insists on packing digit '1' and digit '5' in two separate labeled 4-bit egg cartons (0001 and 0101) so cash registers and digital clocks can read them instantly!"
version: 1
tags:
  - digital-codes
  - bcd
  - binary-code
  - ternary-number-system
  - digital-logic
  - ntrca
  - written
---

## Problem Statement

1. What is a **Code** in digital systems?
2. Write the key differences between **BCD (Binary Coded Decimal)** and **Pure Binary Code**.
3. Explain the **Base-3 (Ternary) Number System** with conversion examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Turning Words Into Flashlight Blinks.**
Imagine two scouts camping across a dark valley with only a single flashlight. The flashlight can only do two things: **ON** or **OFF**. To send messages like `"HELP"` or `"25"`, both scouts must first agree on a **secret dictionary** (a **Code**) — for example, agreeing on exact blink patterns for every letter and every digit.

**Scene 2: Two Different Ways to Blink the Number `25`.**
Now watch two different ways to encode the decimal number **`25`** using `1`s and `0`s:
- **Compact Pure Packing:** Convert the entire number `25` at once into powers of 2 ($16 + 8 + 1$) -> **`11001`** (just 5 blinks!). Very space-saving, great for math, *but hard for a simple digital wall clock to separate into tens and ones digits!*
- **Digit-by-Digit Packing:** Take the `'2'` (`0010`) and the `'5'` (`0101`) completely separately and pack each digit into its own 4-blink box -> **`0010 0101`** (8 blinks!). It uses more blinks, *but each digit drives one 7-segment display screen on a calculator or digital watch directly!*

**Scene 3: Counting With Three Fingers Instead of Two or Ten.**
Finally, imagine an alien species that only has **3 digits** (`0`, `1`, `2`) on its counting board instead of our 10 decimal digits (`0`–`9`) or a computer's 2 binary digits (`0`, `1`). Whenever a column passes `2`, it resets to `0` and carries `1` into the next column worth **3 times** as much (`1`, `3`, `9`, `27`, `81`...). That is the **Base-3 (Ternary) Number System**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Digital Logic Term & What It Does |
|---|---|
| Shared blink dictionary mapping symbols to ON/OFF patterns | **Code (Binary Encoding):** Standardized mapping of numbers, letters, and symbols into unique binary strings (`BCD`, `ASCII`, `EBCDIC`, `Unicode`) |
| Compact 5-blink representation of `25` (`11001`) | **Pure Binary Number System (Base 2):** Positional base-2 representation using minimal bits |
| Separate 4-bit box for `'2'` and `'5'` (`0010 0101`) | **BCD (Binary Coded Decimal, 8421 Code):** Encodes each individual decimal digit `0`–`9` into a fixed 4-bit nibble |
| Unused 4-bit boxes (`1010` to `1111`) in digit packing | **Invalid BCD States:** 6 unused 4-bit combinations (`10` through `15`) wasted by BCD |
| Counting board with digits `{0, 1, 2}` and columns `1, 3, 9, 27` | **Base-3 / Ternary Number System ($r = 3$):** Positional system with radix `3`, symbols `{0, 1, 2}`, and place weights $3^k$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is a Code?

In computer science and digital electronics, a **Code** is a standardized set of rules that translates human-readable information (decimal digits, alphabets, punctuation marks, and control commands) into unique combinations of binary bits (`0` and `1`) so digital hardware can store, process, and transmit it reliably.
- **Common Categories:**
  - **Numeric Codes:** Pure Binary, **BCD (8421)**, Excess-3, Gray Code.
  - **Alphanumeric Codes:** **ASCII** (7/8-bit), **EBCDIC** (8-bit), **Unicode / UTF-8** (supports Bangla, English, Emoji, and all world scripts).

---

### Part 2: Differences Between BCD and Pure Binary Code

| Feature | BCD (Binary Coded Decimal -- 8421) | Pure Binary Code (Base 2) |
|---|---|---|
| **How It Represents Numbers** | Encodes **each decimal digit (`0`–`9`) separately** into its own 4-bit binary group. | Converts the **entire decimal number as a whole** into base-2 positional form. |
| **Example: $(15)_{10}$** | `0001 0101` (`1` = `0001`, `5` = `0101`) -> **8 bits** | `1111` ($8+4+2+1$) -> **4 bits** |
| **Example: $(25)_{10}$** | `0010 0101` -> **8 bits** | `11001` ($16+8+1$) -> **5 bits** |
| **Storage / Bit Efficiency** | **Less efficient** (needs more bits for any number $\ge 10$; wastes 6 codes `1010`–`1111` per nibble). | **More efficient** (uses the minimum possible bits; all $2^n$ bit patterns are valid). |
| **Conversion to/from Decimal** | **Very fast & trivial** (simple 1-to-1 lookup per digit). | **Slower** (requires repeated division by 2 or summing powers of 2). |
| **Arithmetic Hardware** | **More complex** (requires `+6` / `0110` correction whenever a digit sum exceeds `9`). | **Simple & fast** (standard binary adders & 2's complement directly inside CPUs). |
| **Primary Applications** | Digital clocks, calculators, 7-segment displays, financial/decimal billing systems (exact decimal rounding). | General-purpose CPUs, RAM, registers, ALUs, and scientific computing. |

---

### Part 3: The Base-3 (Ternary) Number System

A **Base-3 (Ternary)** number system is a positional number system with **base (radix) $r = 3$**.

- **Allowed Digits (Symbols):** Exactly **3 digits**: $\{0, 1, 2\}$. *(Digits `3` through `9` never appear in base-3!)*
- **Positional Weights:** Each digit position $k$ (counting right-to-left from `0` for integers, and `-1, -2, ...` after the ternary point) carries weight $3^k$:
  $$\dots, \; 3^3 (=27), \; 3^2 (=9), \; 3^1 (=3), \; 3^0 (=1) \;.\; 3^{-1} (=\tfrac{1}{3}), \; 3^{-2} (=\tfrac{1}{9}), \dots$$
- **General Value Formula:**
  $$(d_n \dots d_1 d_0 . d_{-1} d_{-2})_3 = \sum_{k} d_k \times 3^k$$

#### Worked Conversion Examples

1. **Ternary to Decimal: Convert $(2102)_3$ to Decimal:**
   $$(2102)_3 = (2 \times 3^3) + (1 \times 3^2) + (0 \times 3^1) + (2 \times 3^0)$$
   $$= (2 \times 27) + (1 \times 9) + (0 \times 3) + (2 \times 1) = 54 + 9 + 0 + 2 = \mathbf{(65)_{10}}$$

2. **Decimal to Ternary (Repeated Division by 3): Convert $(25)_{10}$ to Base-3:**
   - $25 \div 3 = 8$, remainder **`1`** (LSB)
   - $8 \div 3 = 2$, remainder **`2`**
   - $2 \div 3 = 0$, remainder **`2`** (MSB)
   - Reading remainders bottom-to-top: **$(25)_{10} = (221)_3$**.
   - **Check:** $2 \times 9 + 2 \times 3 + 1 \times 1 = 18 + 6 + 1 = 25$. Exact!

3. **Counting Table (Decimal `0` to `9` in Base-3):**
   `0 -> 0`, `1 -> 1`, `2 -> 2`, `3 -> 10`, `4 -> 11`, `5 -> 12`, `6 -> 20`, `7 -> 21`, `8 -> 22`, `9 -> 100`.

### Why This Works & Why Not

- **Why calculators & banking apps still use BCD despite wasting bits:** In pure binary floating-point, simple base-10 fractions like `$0.10 + $0.20` produce repeating binary fractions (`0.30000000000000004`!), which causes penny-rounding errors in accounting! BCD represents decimal digits **exactly** and maps straight onto 7-segment display decoders.
- **Why computers use Base-2 instead of Base-3 (Ternary) even though Base-3 is theoretically denser:** Mathematically, the most radix-economical integer base is **3** (closest integer to Euler's number $e \approx 2.718$!). However, physical transistors easily and reliably distinguish **2 voltage levels** (`0V = OFF`, `3.3V = ON`) with huge noise margin — adding a middle third voltage level makes circuits far more sensitive to electrical noise and harder to manufacture at nanoscale.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (1 + 4 + 5 = 10 Marks)
1. **Part 1 (1 Mark):** Crisp 2-line definition of **Code** + 2 examples (`BCD`, `ASCII`, `Unicode`).
2. **Part 2 (4 Marks):** Clean 5–6 row comparison table between **BCD** and **Pure Binary**, ALWAYS including a side-by-side worked example like **$(15)_{10} = (0001\;0101)_{\text{BCD}} = (1111)_2$**.
3. **Part 3 (5 Marks):** Define the **Base-3 (Ternary) Number System** (radix `3`, digits `{0, 1, 2}`, place weights $3^k$), show a small counting table (`0`–`9`), AND work out **one Base-3 -> Decimal** plus **one Decimal -> Base-3** conversion!

### High-Yield Exam Traps
1. **Confusing "Base-3 System" ("তিনভিত্তিক সংখ্যা পদ্ধতি") With "3 Types of Number Systems":** Read carefully! *"তিনভিত্তিক সংখ্যা পদ্ধতি"* literally means **Base-3 (Ternary) Number System** (radix = 3, digits `0, 1, 2`) — NOT listing Binary, Octal, and Hexadecimal!
2. **Writing `1010` as a Valid BCD Digit:** In BCD, `10` is NEVER `1010` — it is two digits `'1'` and `'0'` -> **`0001 0000`**!
3. **Comparing BCD and Binary on Single Digits (`0`–`9`):** For `0` through `9`, BCD and 4-bit binary look identical (`9 = 1001`). Always pick a **2-digit example** like `15` or `25` so the difference jumps off the page!
