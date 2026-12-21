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
quickSummary: "1. LEGv8 is a clean 64-bit RISC load-store teaching ISA (subset of ARMv8-A) with fixed 32-bit instructions, 32 64-bit registers (X0-X30 plus hardwired-zero XZR), and memory accessed strictly via load/store (LDUR/STUR).\n2. Intel 8086 forms a 20-bit physical address via: Physical Address = (CS * 10H) + IP (shift CS left by 1 hex digit / 4 bits, NEVER multiply hex digits by decimal 16!).\n3. For CS = 4000H and IP = 9F20H: (4000H * 10H) + 9F20H = 40000H + 9F20H = 49F20H."
memoryHook: "LEGv8 is the streamlined flight-school trainer cockpit (32 roomy trays, fixed-length command cards), and 8086 avenue stamping shifts 4000 one hex slot left to 40000 before adding 9F20 -> 49F20H (never 64000H!)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Clean Flight-School Trainer Cockpit:** An aviation apprentice named Rafiq wants to fly a modern commercial airliner whose real cockpit bristles with hundreds of extra switches. Instead of overwhelming trainees on day one, the academy builds a **streamlined trainer cockpit** modeled faithfully after the real aircraft. Every command card is the **exact same uniform length** so the autopilot reads cards in smooth rhythm. Inside sit **32 roomy work trays** (with the 32nd tray bolted permanently empty as a guaranteed zero reference), governed by one strict rule: *never do math inside the distant cargo hold* — always lift items into the cockpit trays first, calculate there, and send finished results back down.

**Scene 2 — The City of Sixteen-Wide Avenues:** Later that afternoon, Rafiq visits an old courier depot where every address stamp fits only **four sixteen-symbol digits** (`0–9` and `A–F`), yet the city has **one million houses** requiring **five-digit** door plates (`00000` to `FFFFF`). How do two 4-digit stamps pinpoint a 5-digit door? Every avenue starts at a multiple of sixteen! The **Avenue Stamp** (`4000`) always slides **one slot left** — tucking a trailing zero to become **`40000`** — marking where the avenue begins. Then the courier walks forward by the **House-Steps Stamp** (`9F20`), landing cleanly at door **`49F20`**!

**Scene 3 — Why Multiplying Digits by Decimal Sixteen Fails:** Once, a rookie grabbed Avenue Stamp `4000` and carelessly multiplied the front `4` by ordinary decimal `16` to write `64000`, misdelivering the parcel across town! In a sixteen-based city, scaling up by sixteen never alters the digits themselves — it simply shifts every digit one place left and appends a `0` (`4000` $\to$ `40000`).

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Streamlined trainer cockpit based on a real commercial jet | **LEGv8 Architecture** — a 64-bit **RISC** educational subset of the real-world **ARMv8-A** ISA. |
| Command cards of exact uniform length | **Fixed 32-Bit Instruction Width** — simplifies instruction fetch, decoding, and pipelining. |
| 32 roomy trays with the last tray permanently bolted empty | **32 General-Purpose 64-Bit Registers** (`X0–X30`) plus **`XZR` (`X31`)** hardwired to constant `0`. |
| Never calculate inside cargo hold; bring items to trays first | **Load-Store Architecture** — ALU operations run strictly on registers; memory transfers happen only via `LDUR` / `STUR`. |
| Two 4-digit stamps (`4000` and `9F20`) reaching 1 million 5-digit doors | **Intel 8086 Segmented Memory Addressing** — combines 16-bit `CS` and 16-bit `IP` to address $2^{20} = 1\text{ MB}$ (`00000H–FFFFFH`). |
| Sliding Avenue Stamp one slot left (`4000 -> 40000`) + House-Steps | **Physical Address Formula**: $\text{PA} = (\text{CS} \times 10_{16}) + \text{IP} = (\text{CS} \ll 4) + \text{IP}$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is LEGv8 Architecture?

**LEGv8** is a streamlined **64-bit RISC (Reduced Instruction Set Computer)** load-store instruction set architecture (ISA) created as a clean teaching subset of **ARMv8-A**.

#### Key Architectural Characteristics of LEGv8
1. **64-Bit Data Path & Fixed 32-Bit Instructions:** Operands and memory addresses are **64 bits** wide (doublewords), while every machine instruction is uniformly **32 bits** wide — enabling simple decoding and high-throughput pipelining.
2. **Load-Store Design:** Arithmetic and logical instructions (`ADD`, `SUB`, `AND`, `ORR`, `EOR`) operate **exclusively on registers** (or register + small immediate). Main memory is accessed strictly through dedicated load (`LDUR`) and store (`STUR`) instructions.
3. **32 64-Bit General-Purpose Registers:**
   - `X0–X7`: function arguments and return values
   - `X8`: indirect result location register
   - `X9–X15`: caller-saved temporaries
   - `X19–X27`: callee-saved registers
   - `X28 (SP)`: Stack Pointer, `X29 (FP)`: Frame Pointer, `X30 (LR)`: Link Register
   - **`X31 (XZR)`:** Hardwired permanently to **`0`** (reads always return `0`; writes are ignored)
4. **Regular Instruction Formats:** Six clean, fixed-width formats — **`R`** (register arithmetic), **`I`** (immediate), **`D`** (data transfer `LDUR`/`STUR`), **`B`** (unconditional branch), **`CB`** (conditional branch `CBZ`/`CBNZ`/`B.cond`), and **`IM`** (wide immediate `MOVZ`/`MOVK`).
5. **Memory Organization:** Byte-addressable, **little-endian** 64-bit address space supporting byte, halfword, word, and 64-bit doubleword transfers.

### Part 2: Intel 8086 20-Bit Physical Address Calculation

#### Address Generation Formula (BIU Hardware)

In the Intel 8086, every register is **16 bits** wide, yet the external address bus is **20 bits** wide ($2^{20} = 1,048,576\text{ bytes} = 1\text{ MB}$). Inside the **Bus Interface Unit (BIU)**, a dedicated 20-bit adder shifts the 16-bit segment register left by **4 bits** (equivalent to multiplying by $16_{10} = 10_{16}$, i.e., appending one hexadecimal `0`) and adds the 16-bit offset register:

$$\text{Physical Address} = (\text{Segment Register} \times 10_{16}) + \text{Offset Register}$$

For instruction fetching, the pair is **`CS:IP`** (Code Segment : Instruction Pointer):

$$\text{Physical Address} = (\text{CS} \times 10_{16}) + \text{IP} = (\text{CS} \ll 4) + \text{IP}$$

#### Step-by-Step Calculation for `CS = 4000H`, `IP = 9F20H`

1. **Shift `CS` left by 4 bits (1 hexadecimal digit):**
   $$\text{Segment Base Address} = \text{4000H} \times 10_{16} = \mathbf{40000\text{H}}$$

2. **Add the 16-bit offset `IP = 9F20H` in hexadecimal:**
   ```text
     Segment Base (CS << 4) :   4  0  0  0  0  H
   + Offset       (IP)      :      9  F  2  0  H
   ----------------------------------------------
     20-Bit Physical Addr   :   4  9  F  2  0  H
   ```

$$\text{Physical Address} = \mathbf{49\text{F}20\text{H}}$$

#### 20-Bit Binary Alignment View (How the BIU Hardware Actually Does It)

```text
CS << 4  :  0100  0000  0000  0000  0000   (40000H)
IP       :  0000  1001  1111  0010  0000   (09F20H)
---------------------------------------------------
PA       :  0100  1001  1111  0010  0000   (49F20H)
```

#### Independent Decimal Cross-Check
- $\text{4000H} = 4 \times 16^3 = 16,384 \implies 16,384 \times 16 = 262,144$
- $\text{9F20H} = (9 \times 4096) + (15 \times 256) + (2 \times 16) + 0 = 36,864 + 3,840 + 32 = 40,736$
- Total $= 262,144 + 40,736 = 302,880$
- Convert back to hex: $4(65536) + 9(4096) + 15(256) + 2(16) + 0 = 262,144 + 36,864 + 3,840 + 32 = 302,880 \implies \mathbf{49\text{F}20\text{H}}$ (Exact match!).

### Why This Works & Why Not

- **Why LEGv8 enforces Load-Store and fixed 32-bit instructions:** Decoupling memory access (`LDUR`/`STUR`) from ALU execution keeps instruction lengths uniform and cycle counts predictable, allowing clean 5-stage pipelining (`IF -> ID -> EX -> MEM -> WB`) without variable-length decoding bottlenecks.
- **Why 8086 shifts `CS` by 4 bits instead of adding `CS + IP` directly:** Directly adding two 16-bit numbers would reach only 17 bits (`128 KB`). Shifting `CS` left by 4 bits stretches 16-bit registers across the entire 20-bit (`1 MB`) space while keeping every segment cleanly aligned on a **16-byte paragraph boundary** (addresses ending in `0H`).
- **Why multiplying `4000H` by decimal `16` to get `64000H` is dead wrong:** Because `4000H` is ALREADY written in base 16! Multiplying any base-$b$ number by $b$ shifts its digits one place left (append a `0`): in base 10, $4000_{10} \times 10 = 40000_{10}$; in base 16, $4000_{16} \times 16_{10} = 4000_{16} \times 10_{16} = \mathbf{40000_{16}}$.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Part 1 (LEGv8):** State clearly that LEGv8 is a **64-bit RISC load-store teaching ISA derived from ARMv8-A**, then list 4–5 core hallmarks: fixed 32-bit instructions, 32 64-bit registers (`X0–X30` + hardwired-zero `XZR`), `LDUR`/`STUR` memory access, and regular instruction formats (`R, I, D, B, CB, IM`).
2. **Part 2 (8086 Address):** Write the formula $\text{Physical Address} = (\text{CS} \times 10\text{H}) + \text{IP}$, explicitly show the left-shift step (`4000H -> 40000H`), align the hex column addition (`40000H + 9F20H`), and box **`49F20H`**.

### High-Yield Exam Traps
- **Trap 1 — The Fatal `64000H` Mistake:** Writing `4000H * 16 = 64000H` and answering `6DF20H` is the single most common error on 8086 physical-address questions. Always remember: **$\times 16_{10}$ in hex = append one `0`!**
- **Trap 2 — Decimal Carry Instead of Base-16 Carry:** In other variants (e.g. `49000H + 8F20H`), remember hex carries happen at **16**, not 10 (`9H + 8H = 11H`, because $17 = 16 + 1$).
- **Trap 3 — Confusing LEGv8 Word Size vs. Instruction Width:** LEGv8 has **64-bit** registers and addresses, yet **32-bit** fixed-width instructions (not 64-bit instructions!).
