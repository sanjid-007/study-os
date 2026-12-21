---
id: bcs45-cse-q22b
title: Interpreting Intel 8086 Program Status Word (S=0, Z=0, AC=1, P=1, CY=0)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Intel 8086 Flag Register (PSW) & Parity/Carry Semantics
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 16
hasErrata: false
inMistakeVault: true
quickSummary: "1. Given 8086 PSW (S=0, Z=0, AC=1, P=1, CY=0): S=0 (positive / MSB=0), Z=0 (non-zero result), AC=1 (carry/borrow between bit 3 and bit 4 nibbles), P=1 (EVEN count of 1-bits in low byte), CY=0 (no carry/borrow out of MSB).\n2. Critical Fact: In Intel 8086/8085/x86, Parity Flag PF = 1 ALWAYS means EVEN parity (even number of 1s in the lower 8 bits), NEVER odd parity.\n3. Concrete verified example: 09H + 09H = 12H (0001 0010 -> MSB=0, non-zero, bit 3->4 carry AC=1, two 1-bits = even so P=1, no bit-7 carry CY=0)."
memoryHook: "On the warehouse accountant's 5-lamp board, the Even-Pairs Lamp (P = 1) lights up ONLY when the pins pair up evenly -- remember 'P-One = Pair of Ones' in the low byte, proven in one glance by 09H + 09H = 12H (0001 0010)."
version: 2
tags:
  - intel-8086
  - flags-register
  - psw
  - parity-flag
  - computer-architecture
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What is the meaning of the following Program Status Word (PSW) for the 8086 microprocessor?

| `S` | `Z` | `AC` | `P` | `CY` |
|---|---|---|---|---|
| `0` | `0` | `1` | `1` | `0` |

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Five-Lamp Inspection Board:** Imagine a warehouse where an accountant totals box counts on a mechanical adding machine. Right above the machine sits a neat panel of **five colored inspection lamps**. After every calculation, those five lamps automatically click ON (`1`) or OFF (`0`) so the supervisor can read the result's health at one glance without re-checking the receipt.

**Scene 2 -- Reading Direction and Emptiness (`0, 0`):** Today a tally finishes and the board shows **`0, 0, 1, 1, 0`**. The **Minus Lamp** is OFF (`0`), meaning the final balance is positive rather than a shortage. Beside it, the **Empty Lamp** is also OFF (`0`), confirming the shelf count is not zero. Together, those two unlit lamps promise a strictly positive stock count.

**Scene 3 -- The Mid-Shelf Spill and the Even-Pairs Lamp (`1, 1`):** Next, the third lamp -- the **Mid-Shelf Carry Lamp** -- glows ON (`1`). That means the right-hand section of the dial filled past capacity and spilled a carry across the middle divider into the left-hand section, a vital cue whenever decimal ten-pack adjustments are needed. Beside it, the fourth lamp -- the **Even-Pairs Lamp** -- is also glowing ON (`1`). New clerks misread this lamp constantly: it lights up *only* when the raised pins on the lower counter group cleanly into **even pairs** (zero, two, four, six, or eight pins), staying dark whenever a lonely odd pin remains!

**Scene 4 -- Checking the Far-Left Edge (`0`):** Finally, the fifth lamp -- the **Top-Edge Spill Lamp** -- stays OFF (`0`), confirming the entire sum fit comfortably inside the dial without spilling off the far-left edge. One glance tells the whole story.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Five-lamp inspection board above the adding machine | **Status Flags** inside the Intel 8086 **16-bit Flag Register (PSW)** used by conditional jumps (`JZ`, `JNS`, `JC`, `JPE`) |
| Minus Lamp OFF (`0` = positive balance) | **Sign Flag `S` (`SF`, Bit 7) = `0`** -- MSB of result is `0`, meaning a **positive (non-negative)** signed result |
| Empty Lamp OFF (`0` = not empty) | **Zero Flag `Z` (`ZF`, Bit 6) = `0`** -- result is **non-zero** |
| Mid-Shelf Carry Lamp ON (`1` = spilled across middle divider) | **Auxiliary Carry Flag `AC` (`AF`, Bit 4) = `1`** -- carry (or borrow) occurred between **Bit 3 (lower nibble) and Bit 4 (upper nibble)**, used by BCD instructions (`DAA`/`DAS`) |
| Even-Pairs Lamp ON (`1` = lower pins pair up evenly) | **Parity Flag `P` (`PF`, Bit 2) = `1`** -- the **lower 8 bits** of the result contain an **EVEN number of `1` bits (even parity)** |
| Top-Edge Spill Lamp OFF (`0` = fit cleanly inside dial) | **Carry Flag `CY` (`CF`, Bit 0) = `0`** -- **no carry-out / no borrow** from the most significant bit (no unsigned overflow) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Intel 8086 16-Bit Flag Register (PSW) Architecture

Intel 8086 has a **16-bit Flag Register (PSW)** with **9 active flags**: **6 Status Flags** (`CF/CY`, `PF/P`, `AF/AC`, `ZF/Z`, `SF/S`, `OF`) set automatically by ALU operations, and **3 Control Flags** (`TF`, `IF`, `DF`) controlled by software. The 5 given flags sit in the lower byte (compatible with the Intel 8085 flag byte):

```text
Bit:  15  14  13  12   11   10   9    8    7    6    5    4    3    2    1    0
     +---+---+---+---+----+----+----+----+----+----+----+----+----+----+----+----+
     | - | - | - | - | OF | DF | IF | TF | SF | ZF | -  | AF | -  | PF | -  | CF |
     +---+---+---+---+----+----+----+----+----+----+----+----+----+----+----+----+
                       |   <--Control--> |  0 |  0 |    |  1 |    |  1 |    |  0 |
                                           (S)  (Z)      (AC)       (P)      (CY)
```

### Exact Interpretation of Every Given Flag Bit

| Flag | Full Name & Bit Position | Given Bit | Exact Meaning in Intel 8086 |
|---|---|---|---|
| **`S`** (`SF`) | **Sign Flag** (Bit 7) | **`0`** | Mirrors the MSB of the result (Bit 7 for 8-bit ops, Bit 15 for 16-bit ops). `S = 0` means the signed result is **positive (non-negative)**. |
| **`Z`** (`ZF`) | **Zero Flag** (Bit 6) | **`0`** | Set to `1` only when every result bit equals `0`. `Z = 0` means the result is **non-zero**. |
| **`AC`** (`AF`) | **Auxiliary Carry Flag** (Bit 4) | **`1`** | Set to `1` when addition generates a carry out of Bit 3 into Bit 4 (or subtraction borrows from Bit 4 into Bit 3). `AC = 1` confirms a **nibble-boundary carry/borrow** (used internally by `DAA`/`DAS` for BCD arithmetic). |
| **`P`** (`PF`) | **Parity Flag** (Bit 2) | **`1`** | Counts `1` bits in the **least significant byte (low 8 bits)** of the result. `P = 1` means **EVEN parity** (an even number of `1` bits: `0, 2, 4, 6`, or `8`). |
| **`CY`** (`CF`) | **Carry Flag** (Bit 0) | **`0`** | Records carry-out from (or borrow into) the MSB. `CY = 0` means **no carry-out / no borrow** (no unsigned overflow). |

**Combined Summary:** The last ALU instruction produced a **strictly positive (`S = 0`), non-zero (`Z = 0`) result** with **no carry out of the MSB (`CY = 0`)**, **a carry between the lower and upper nibble (`AC = 1`)**, and an **even number of `1` bits in its lower 8 bits (`P = 1`)**.

### Verified Concrete 8086 Dry-Run Producing `S=0, Z=0, AC=1, P=1, CY=0`

Execute the 8-bit addition `MOV AL, 09H; ADD AL, 09H`:

```text
          Bit:   7 6 5 4   3 2 1 0
                 -------   -------
          09H =  0 0 0 0   1 0 0 1
        + 09H =  0 0 0 0   1 0 0 1
        --------------------------
Carry:             0 0 1   0 0 1      <-- Carry crossed Bit 3 -> Bit 4! (AC = 1)
          12H =  0 0 0 1   0 0 1 0    <-- No carry out of Bit 7!        (CY = 0)
```

Bit-by-bit flag check on result `AL = 12H = 0001 0010_2`:
- **`S = 0`:** Bit 7 (MSB) is `0` $\implies$ positive.
- **`Z = 0`:** `12H != 00H` $\implies$ non-zero.
- **`AC = 1`:** Lower nibble `1001 + 1001 = (1)0010` pushed a carry into Bit 4.
- **`P = 1`:** Low 8 bits `0001 0010` contain **two** `1` bits (`2` is **even**) $\implies$ **EVEN parity (`PF = 1`)**.
- **`CY = 0`:** No carry spilled out of Bit 7.

*(Contrast check: `00H + 01H = 01H = 0000 0001_2` has **one** `1` bit -- odd count -- which sets **`P = 0`**!)*

### Why This Works & Why Not

- **Why `PF = 1` Means EVEN Parity (Hardware Gate Logic):** Inside the 8086 ALU, the Parity Flag is computed by an 8-input **XNOR** parity tree over bits $D_0 \dots D_7$:
  $$\text{PF} = \overline{D_7 \oplus D_6 \oplus D_5 \oplus D_4 \oplus D_3 \oplus D_2 \oplus D_1 \oplus D_0}$$
  Whenever the count of `1` bits is even (`0, 2, 4, 6, 8`), the XOR sum equals `0`, so its complement outputs **`PF = 1`** (even `0000 0000` gives `PF = 1`!). This directly supports even-parity verification in serial communication protocols (`JPE` / `JPO`).
- **Why `PF` Only Inspects the Lower 8 Bits Even in 16-Bit Operations:** Intel preserved 100% compatibility with 8-bit 8080/8085 software and byte-oriented ASCII serial transmission. Therefore, even during `ADD AX, BX`, `PF` checks **only `AL` (bits 0–7)** and ignores `AH` (bits 8–15).
- **Why Both `AC` and `CY` Exist (and Why `CY` Is Not `OF`):** `CY` detects carry across the full register width (unsigned overflow), whereas `AC` detects carry across the 4-bit nibble boundary because **packed BCD** packs two decimal digits (`0–9`) per byte, and `DAA` needs `AC` to add `06H` whenever a decimal digit overflows `9`. Meanwhile, **signed** 2's-complement overflow is tracked separately by the **Overflow Flag (`OF`, Bit 11)**, NOT `CY`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Sketch the 16-bit 8086 Flag Register bar** showing Bits `15..0` and highlighting the 5 given positions (`SF=0, ZF=0, AF=1, PF=1, CF=0`).
2. **Explain each of the 5 flags individually** -- state BOTH its general definition AND what its exact given value (`0` or `1`) signifies.
3. **Write a crisp 2-sentence combined conclusion**, then prove mastery with the exact binary trace **`09H + 09H = 12H` (`0001 0010`)**.

### Common Traps to Avoid
- **Trap 1 -- Writing `P = 1` means ODD parity (The #1 Microprocessor Mistake!):** In Intel 8085, 8086, and all modern x86 CPUs, **`PF = 1` ALWAYS means EVEN parity** (even count of `1` bits, including zero `1`s) and **`PF = 0` means ODD parity**. Never swap them!
- **Trap 2 -- Checking all 16 bits for `PF`:** Even in 16-bit instructions (`ADD AX, BX`), `PF` evaluates **only the lowest 8 bits (`AL`)**, never the full 16-bit register!
- **Trap 3 -- Equating `CY` with Signed Overflow:** `CY` (`CF`) flags **unsigned** overflow; **signed** overflow is flagged by `OF` (Bit 11).
