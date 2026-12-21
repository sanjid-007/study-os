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
quickSummary: "1. Given 8086 PSW (S=0, Z=0, AC=1, P=1, CY=0): S=0 (positive/MSB=0), Z=0 (non-zero result), AC=1 (carry/borrow between lower & upper nibble, bit 3 -> bit 4), P=1 (EVEN number of 1-bits in low byte!), CY=0 (no carry/borrow out of MSB).\n2. Critical Trap: In Intel 8086/8085, Parity Flag P = 1 ALWAYS means EVEN parity (even count of 1s in the lower 8 bits), NEVER odd!\n3. Verified concrete example producing these exact 5 flags: 09H + 09H = 12H (0001 0010 -> MSB=0, non-zero, nibble carry 1, two 1s = even -> P=1, no MSB carry)."
memoryHook: "P = 1 means EVEN parity (remember 'P-One = Pair of Ones' in the low byte!) -- and 09H + 09H = 12H (0001 0010) proves all five flags S=0, Z=0, AC=1, P=1, CY=0 in one glance."
version: 1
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

## Story Analogy: The ALU's 5-Light Dashboard

Right after the 8086 ALU finishes an addition or subtraction, it flashes a **5-light status dashboard** (part of the 16-bit Flag Register / PSW) so subsequent conditional jumps (`JZ`, `JNS`, `JC`, `JPE`) know what just happened:

- **Sign Light (`S = 0`):** Green -> *"The leftmost sign bit is `0`, so the signed answer is **positive**!"*
- **Zero Light (`Z = 0`):** Off -> *"The answer is **NOT zero**!"* (Together with `S = 0`, the signed number is strictly $> 0$!)
- **Half-Carry / Nibble Light (`AC = 1`):** Lit -> *"A carry jumped across the middle wall from the lower 4 bits (bits 0–3) into the upper 4 bits (bits 4–7)!"* (Used by BCD instructions like `DAA`.)
- **Even-Parity Light (`P = 1`):** Lit -> *"Count the `1` bits in the **bottom 8 bits** — they pair up cleanly (**EVEN number of `1`s** — like `0, 2, 4, 6, 8`)!"*
- **Overflow-Carry Light (`CY = 0`):** Off -> *"No carry spilled off the leftmost edge (no unsigned overflow)!"*

## Intel 8086 16-Bit Flag Register (PSW) Layout

Intel 8086 has a **16-bit Flag Register** containing **9 active flags**: **6 Status Flags** (`CF/CY, PF/P, AF/AC, ZF/Z, SF/S, OF`) and **3 Control Flags** (`TF, IF, DF`):

```text
Bit:  15  14  13  12   11   10   9    8    7    6    5    4    3    2    1    0
     +---+---+---+---+----+----+----+----+----+----+----+----+----+----+----+----+
     | - | - | - | - | OF | DF | IF | TF | SF | ZF | -  | AF | -  | PF | -  | CF |
     +---+---+---+---+----+----+----+----+----+----+----+----+----+----+----+----+
                       |   <--Control--> |  0 |  0 |    |  1 |    |  1 |    |  0 |
                                           (S)  (Z)      (AC)       (P)      (CY)
```

## Detailed Meaning of Each Given Flag Value

| Flag | Full Name (Bit Pos) | Given Value | Exact Meaning in Intel 8086 |
|---|---|---|---|
| **`S`** (`SF`) | **Sign Flag** (Bit 7) | **`0`** | Copies the MSB of the result (bit 7 in 8-bit, bit 15 in 16-bit). `S = 0` indicates the result is **positive (non-negative)**. |
| **`Z`** (`ZF`) | **Zero Flag** (Bit 6) | **`0`** | Set to `1` only when all bits of the result equal zero. `Z = 0` indicates the result is **non-zero**. |
| **`AC`** (`AF`) | **Auxiliary Carry Flag** (Bit 4) | **`1`** | Tracks carry-out from bit 3 to bit 4 (or borrow from bit 4 to bit 3). `AC = 1` indicates **there WAS a carry/borrow between the lower nibble and upper nibble** (used for BCD arithmetic adjustment via `DAA`/`DAS`). |
| **`P`** (`PF`) | **Parity Flag** (Bit 2) | **`1`** | Checks the number of `1` bits in the **least significant byte (low 8 bits)** of the result. `P = 1` indicates an **EVEN number of `1` bits (even parity)**. |
| **`CY`** (`CF`) | **Carry Flag** (Bit 0) | **`0`** | Tracks carry-out from (or borrow into) the MSB. `CY = 0` indicates **no carry-out / no borrow (no unsigned overflow)** from the most significant bit. |

### Overall Combined Interpretation
The most recent ALU operation produced a **strictly positive (`S=0`), non-zero (`Z=0`) result** with **no carry out of the MSB (`CY=0`)**, **a carry across the nibble boundary from bit 3 to bit 4 (`AC=1`)**, and an **even number of `1` bits in its lower 8 bits (`P=1`)**.

## Verified Concrete 8086 Example Producing These Exact 5 Flags

Consider the 8-bit addition `09H + 09H` (`MOV AL, 09H; ADD AL, 09H`):

```text
          Bit:   7 6 5 4   3 2 1 0
                 -------   -------
          09H =  0 0 0 0   1 0 0 1
        + 09H =  0 0 0 0   1 0 0 1
        --------------------------
Carry:             0 0 1   0 0 1      <-- Carry from bit 3 to bit 4! (AC = 1)
          12H =  0 0 0 1   0 0 1 0    <-- No carry out of bit 7!     (CY = 0)
```

Verify all 5 flags on result `12H = 0001 0010`:
- **`S = 0`:** Bit 7 (MSB) is `0` -> **positive**.
- **`Z = 0`:** `12H != 00H` -> **non-zero**.
- **`AC = 1`:** Lower nibble `1001 + 1001 = (1)0010` generated a carry from bit 3 into bit 4.
- **`P = 1`:** Result `0001 0010` contains **two** `1` bits (`2` is **even**!) -> **even parity**.
- **`CY = 0`:** Bit 7 produced no carry-out.

## Written Exam Angle (How to Score Full Marks)

- **Define each flag AND interpret its exact given bit (`0` or `1`)** cleanly in 5 subsections plus a compact summary table.
- **Add the `09H + 09H = 12H` verified binary trace** — examiners instantly recognize deep hardware mastery when you demonstrate an exact instruction matching the given PSW.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (The #1 Microprocessor Trap: `P = 1` Means EVEN, NOT Odd!):** In Intel 8085, 8086, and modern x86 CPUs, **`PF = 1` = EVEN number of `1`s** (including zero `1`s: `00000000` has `P = 1`!) and **`PF = 0` = ODD number of `1`s**. Never confuse `P = 1` with odd parity!
- **MCQ Trap #2 (Parity Checks ONLY the Low 8 Bits):** Even during a **16-bit** 8086 addition (`ADD AX, BX`), the Parity Flag `P` inspects **ONLY the lower 8 bits (`AL`)**, ignoring the upper byte (`AH`)!
- **MCQ Trap #3 (`CY` vs. `OF`):** Carry Flag (`CY/CF`) detects **unsigned** overflow; Overflow Flag (`OF`, bit 11) detects **signed 2's complement** overflow (when adding two positives yields a negative, or two negatives yield a positive).
