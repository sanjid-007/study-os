---
id: bcs45-ict281-q06b
title: LEGv8 Architecture & 8086 20-Bit Physical Address Calculation (CS=4000H, IP=9F20H)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: RISC Architecture (LEGv8) & 8086 Memory Segmentation
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 7
hasErrata: false
inMistakeVault: true
quickSummary: "LEGv8 is a streamlined 64-bit RISC load-store instruction set (the teaching subset of ARMv8-A) with fixed 32-bit instructions, 32 64-bit registers (X0-X30 plus hardwired-zero XZR), and register-only arithmetic.\nIn 8086 segmentation, Physical Address = (CS * 10H) + IP (shift CS left by one hex digit, NEVER multiply hex digits by decimal 16!): for CS = 4000H and IP = 9F20H, Physical Address = 40000H + 9F20H = 49F20H."
memoryHook: "Multiplying a hex segment by 16 simply appends ONE zero in hex (4000H -> 40000H); never compute 4 * 16 = 64 in hex! 40000H + 9F20H = 49F20H."
version: 1
tags:
  - computer-architecture
  - legv8
  - armv8
  - "8086"
  - physical-address
  - segmentation
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

1. What is **LEGv8 architecture**?
2. In the Intel **8086 processor**, the code segment register contains `CS = 4000H` and the instruction pointer contains `IP = 9F20H`. Find the **20-bit physical memory address** accessed by the processor.

## Real-Life Story Analogy (Zero Prerequisites)

**Part 1 (LEGv8):** Imagine learning to fly a commercial Boeing jet. Instead of throwing you into a cockpit with 400 dials on day one, flight school puts you in a **clean trainer cockpit** that uses the exact same core controls as the real jet without obscure edge-case switches. **LEGv8** is that clean 64-bit RISC trainer architecture — a crisp teaching subset of the real-world **ARMv8-A** processor powering modern smartphones and laptops.

**Part 2 (8086 Physical Address):** The 8086 has 16-bit registers (`0000H` to `FFFFH`), yet it needs to reach **20-bit** house addresses (`00000H` to `FFFFFH`, 1 MB total). How? Think of **Street Number (`CS`) + House Number (`IP`)** in base-16:
- Every street starts at a multiple of `16` (`10H`), so the street sign `4000H` actually starts at coordinate **`40000H`** (just append one `0` at the right!).
- Walk **`9F20H`** steps down that street: `40000H + 9F20H = 49F20H`.

## Part 1: What Is LEGv8 Architecture?

**LEGv8** is a 64-bit **RISC (Reduced Instruction Set Computer)** load-store instruction set architecture derived as an educational subset of **ARMv8-A**.

### Core Architectural Characteristics
- **64-bit Data & Addresses, Fixed 32-bit Instructions:** Every instruction is uniformly 32 bits wide, simplifying decoding and pipelining.
- **Load-Store Design:** Arithmetic and logic instructions (`ADD`, `SUB`, `AND`, `ORR`) operate **only on registers**. Memory is accessed strictly through dedicated load (`LDUR`) and store (`STUR`) instructions.
- **32 General-Purpose 64-bit Registers:** `X0` through `X30` (with special roles like stack pointer `SP = X28`, frame pointer `FP = X29`, link register `LR = X30`) plus **`XZR` (`X31`)**, which is hardwired to constant `0`.
- **Clean Instruction Formats:** Six regular formats — `R` (register arithmetic), `I` (immediate), `D` (data transfer), `B` (unconditional branch), `CB` (conditional branch), and `IM` (wide immediate).
- **Byte-Addressable, Little-Endian Memory:** Supports 64-bit doubleword transfers (`LDUR`/`STUR`) alongside byte/halfword/word variants.

## Part 2: 8086 20-Bit Physical Address Calculation

### Formula

Inside the 8086 Bus Interface Unit (BIU), the 16-bit segment register (`CS`) is shifted left by **4 bits** (equivalent to multiplying by $16_{10} = 10_{16}$, i.e., appending one hexadecimal `0`) and added to the 16-bit offset (`IP`):

$$\text{Physical Address} = (\text{CS} \times 10_{16}) + \text{IP} = (\text{CS} \ll 4) + \text{IP}$$

### Step-by-Step Calculation

Given:
- Code Segment Register: $\text{CS} = \text{4000H}$
- Instruction Pointer: $\text{IP} = \text{9F20H}$

1. **Shift `CS` left by 4 bits (1 hex digit):**
   $$\text{Base Address} = \text{4000H} \times 10_{16} = \mathbf{40000\text{H}}$$

2. **Add the 16-bit offset `IP` in hexadecimal:**
   ```text
     4 0 0 0 0 H   (Segment Base = CS << 4)
   +   9 F 2 0 H   (Offset = IP)
   -------------
     4 9 F 2 0 H   (20-bit Physical Address)
   ```

$$\text{Physical Address} = \mathbf{49\text{F}20\text{H}}$$

### Independent Decimal Cross-Check

- $\text{4000H} = 4 \times 16^3 = 16,384 \implies 16,384 \times 16 = 262,144$
- $\text{9F20H} = 9(4096) + 15(256) + 2(16) + 0 = 36,864 + 3,840 + 32 = 40,736$
- Total $= 262,144 + 40,736 = 302,880$
- Back to hex: $302,880 = 4(65536) + 9(4096) + 15(256) + 2(16) + 0 = \mathbf{49\text{F}20\text{H}}$ (Verified!).

## Written Exam Angle & MCQ Traps

- **Deadly Trap #1 (Decimal Multiplication on a Hex Number):** NEVER compute `4000H × 16 = 64000H`! In base-16, multiplying by $16_{10}$ is multiplying by `10H` — it shifts every hex digit one slot left (`4000H -> 40000H`), just like multiplying a decimal number by 10 appends a zero (`4000 -> 40000`).
- **Trap #2 (Hex Addition Carries):** Remember carries happen at **16**, not 10 (e.g., `9H + 8H = 11H`, because $17 = 16 + 1$). Always check each nibble column carefully.
- **Quick MCQ Check:** What is the maximum physical address of an 8086? `FFFFH × 10H + FFFFH` wraps around at 20 bits; without wrap-around `FFFF0H + 000FH = FFFFFH` ($1\text{ MB} - 1$).
