---
id: bcs45-ict281-q05a
title: Differences Between Intel 8085 and 8086 Microprocessors
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Microprocessor Architecture (8085 vs 8086)
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. Intel 8085 is an 8-bit CPU (16-bit address bus -> 64 KB flat memory, non-pipelined, no hardware MUL/DIV, 5 flags, single-CPU mode only).\n2. Intel 8086 is a 16-bit CPU (20-bit address bus -> 1 MB segmented memory across CS/DS/SS/ES, 2-stage BIU+EU pipeline with a 6-byte prefetch queue, hardware MUL/DIV, 9 flags, plus Minimum & Maximum multiprocessor modes).\n3. Surprise commonality: BOTH chips use a 40-pin DIP package -- 8086 achieves 20 address + 16 data lines in 40 pins via time-multiplexing (AD0-AD15 and A16/S3-A19/S6)."
memoryHook: "Old Corner Bakery (8085) is one solo baker with an 8-pastry tray and 64-shelf flat pantry; Grand Dual-Team Bakery (8086) doubles to 16 pastries, a 1-million-slot zoned warehouse, and a Runner who prefetches 6 recipe cards ahead!"
version: 2
tags:
  - computer-architecture
  - microprocessor
  - "8085"
  - "8086"
  - pipelining
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Differentiate between the **Intel 8085** and **Intel 8086** microprocessors.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Old Corner Bakery (Solo Baker, Single-File Work):** Compare two neighboring bakeries from different eras. Inside the **Old Corner Bakery**, one solo baker carries narrow **8-pastry trays** and draws supplies from a modest **64-shelf flat pantry**. Everything happens strictly one step at a time: fetch one recipe card, bake the whole order, and *only then* walk back for the next card. With no built-in multiply or divide scales, bulk orders require slow repeated adding or subtracting by hand, and the cramped floor has room for only one baker with no partner allowed.

**Scene 2 — The Grand Dual-Team Bakery (Two Partners & A Zoned Warehouse):** Next door opens the **Grand Dual-Team Bakery**. Every tray doubles to **16 pastries**, and the pantry expands into a **one-million-slot warehouse** organized into **four labeled zones** (Recipes, Ingredients, Scratchpad Stack, and Extra Supplies). Even smarter, labor splits between **two partners working simultaneously**: a nimble **Runner** stays busy fetching up to **6 upcoming recipe cards** onto a waiting rail *while* the **Head Baker** bakes nonstop at the oven!

**Scene 3 — Built-In Scales, Teaming Up & The 40-Door Surprise:** The Grand Bakery also installs dedicated multiply/divide calculators, expands its overhead alert board from **5 lamps** to **9** (adding control switches for step-by-step inspection and belt direction), and adds a **Team Mode** so outside math specialists can join the floor. Astonishingly, **both bakeries operate behind the exact same 40-door storefront** — the Grand Bakery pulls this off by letting its wider doors share alternating beats: passing warehouse slot numbers on Beat 1, then sliding pastry trays through those very same doors on Beat 2!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Old Corner Bakery vs. Grand Dual-Team Bakery | **Intel 8085 (1976, 8-bit)** vs. **Intel 8086 (1978, 16-bit)** microprocessors. |
| 8-pastry tray vs. 16-pastry tray | **Data Bus & ALU Width**: 8-bit (8085) vs. 16-bit (8086). |
| 64-shelf flat pantry vs. 1-million-slot 4-zone warehouse | **Address Space & Segmentation**: 16-bit flat `64 KB` (8085) vs. 20-bit segmented `1 MB` across `CS, DS, SS, ES` (8086). |
| Runner fetching 6 upcoming cards while Head Baker cooks | **2-Stage Pipelining (`BIU` + `EU`) with 6-Byte Instruction Prefetch Queue** in 8086 (vs. non-pipelined sequential execution in 8085). |
| Adding repeatedly by hand vs. built-in multiply/divide scales | **Hardware `MUL` / `DIV` Instructions**: absent in 8085 (software loops needed), built into 8086 (`MUL, IMUL, DIV, IDIV`). |
| 5 alert lamps vs. 9 alert & control switches | **Flag Register**: 8-bit with **5 active flags** (`S, Z, AC, P, CY`) in 8085 vs. 16-bit with **9 active flags** (6 status + 3 control `TF, IF, DF`) in 8086. |
| Solo-only floor vs. Solo or Team Mode | **Operating Modes**: single-processor only (8085) vs. **Minimum Mode** (single CPU) & **Maximum Mode** (multiprocessor / 8087 coprocessor) in 8086. |
| Same 40-door storefront sharing beats for slots and trays | **40-Pin DIP Package with Time-Multiplexed Pins**: `AD0–AD7` on 8085; `AD0–AD15` and `A16/S3–A19/S6` on 8086. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Comprehensive Comparison Table: Intel 8085 vs. Intel 8086

| Parameter | Intel 8085 | Intel 8086 |
|---|---|---|
| **Processor Size / Data Bus** | **8-bit** data bus and 8-bit ALU | **16-bit** data bus and 16-bit ALU |
| **Address Bus Width** | **16-bit** ($A_0 \dots A_{15}$) | **20-bit** ($A_0 \dots A_{19}$) |
| **Maximum Addressable Memory** | $2^{16} = \mathbf{64\text{ KB}}$ | $2^{20} = \mathbf{1\text{ MB}}$ |
| **Instruction Queue & Pipelining** | **No instruction queue**; non-pipelined (strict Fetch $\to$ Decode $\to$ Execute) | **6-byte FIFO prefetch queue**; 2-stage pipelining via independent **BIU** and **EU** |
| **Memory Segmentation** | **Not supported** (single flat 64 KB space) | **Supported** (four 64 KB segments via `CS`, `DS`, `SS`, `ES` registers) |
| **Operating Modes** | Single-processor mode only | **Minimum Mode** (single CPU, `MN/MX' = 1`) and **Maximum Mode** (multiprocessor / coprocessor, `MN/MX' = 0`) |
| **Arithmetic Instructions (`MUL`/`DIV`)** | **Not supported** in hardware (must be emulated with shift-and-add loops) | **Supported directly** in hardware (`MUL`, `IMUL`, `DIV`, `IDIV`) |
| **Flag Register** | 8-bit register with **5 active flags** (`S, Z, AC, P, CY`) | 16-bit register with **9 active flags**: 6 status (`CF, PF, AF, ZF, SF, OF`) + 3 control (`TF, IF, DF`) |
| **Clock Frequency** | ~3 MHz (up to 5–6 MHz in 8085A-2) | 5 MHz (8086), 8 MHz (8086-2), 10 MHz (8086-1) |
| **Transistor Count** | ~6,500 transistors | ~29,000 transistors |
| **IC Package & Pin Multiplexing** | **40-pin DIP** (`AD0–AD7` multiplexed) | **40-pin DIP** (`AD0–AD15` and `A16/S3–A19/S6` multiplexed) |
| **I/O Address Space** | 8-bit I/O port address ($2^8 = 256$ ports) | 16-bit I/O port address ($2^{16} = 65,536$ ports) |

### Architectural Walkthrough: How 8086 Pipelining Beats 8085 Sequential Execution

```text
Intel 8085 (Sequential -- Bus sits idle during Execute):
[ Fetch Inst 1 ] -> [ Exec Inst 1 ] -> [ Fetch Inst 2 ] -> [ Exec Inst 2 ]

Intel 8086 (Two-Unit Pipeline -- BIU prefetches while EU executes):
+--------------------------------+      +--------------------------------+
|   BIU (Bus Interface Unit)     |      |     EU (Execution Unit)        |
|  - Segment Regs (CS,DS,SS,ES)  |      |  - General Regs (AX,BX,CX,DX)  |
|  - Instruction Pointer (IP)    | ===> |  - Pointers & Index (SP,BP,SI) |
|  - 20-bit Physical Addr Adder  | 6-B  |  - 16-bit ALU & 9 Active Flags |
|  - 6-Byte FIFO Prefetch Queue  | FIFO |  - Instruction Decoder & CU    |
+--------------------------------+      +--------------------------------+
```

- **How it works step-by-step:** Whenever the external memory bus is free and at least **2 bytes** of space open in the 6-byte FIFO queue, the **BIU** automatically fetches the next instruction word from memory using $(\text{CS} \times 10_{16}) + \text{IP}$. Meanwhile, the **EU** reads ready instruction bytes straight from the queue at internal CPU speed without waiting on external memory cycles.
- **Exception (Branch Flush):** When the EU executes a `JMP`, `CALL`, or taken conditional branch, the prefetched sequential bytes in the queue become stale, so the BIU **flushes** the queue and refills from the new target address.

### Why This Works & Why Not

- **Why 8086 uses segmented memory instead of making every register 20 bits wide:** Widening every general-purpose register and pointer to 20 bits would have bloated opcode sizes and broken clean 16-bit word alignment. Instead, combining a 16-bit segment register shifted left by 4 bits with a 16-bit offset reaches $2^{20} = 1\text{ MB}$ cleanly while keeping programs **relocatable** (changing `CS`/`DS` relocates code/data without modifying internal offsets).
- **Why 8086 does NOT need 64 pins despite having 20 address + 16 data lines:** In the late 1970s, 40-pin DIP packages were the cost-effective standard. By **time-division multiplexing** `AD0–AD15` (address during clock cycle `T1`, latched externally via the `ALE` signal; data during `T2–T4`), Intel packed a 20-bit address bus, 16-bit data bus, power, clock, and control lines into 40 pins.
- **Why 8085 cannot run true multiprocessor systems out of the box:** Without a dedicated bus-controller handshake mode like 8086's **Maximum Mode** (`RQ'/GT'`, `LOCK'`, plus external 8288 Bus Controller), the 8085 only provides basic DMA `HOLD`/`HLDA` pins rather than full multiprocessor / math-coprocessor (`8087`) bus arbitration.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Present a clean 9–10 row side-by-side table** covering the highest-weight features first: Data Bus/ALU size, Address Bus & Memory Capacity (`64 KB` vs. `1 MB`), Pipelining/Prefetch Queue (`None` vs. `6 bytes`), Memory Segmentation, Operating Modes (`Min/Max`), `MUL`/`DIV` support, Flag Count (`5` vs. `9`), Clock Speed, and Transistor Count.
2. **Draw the small BIU + EU block diagram** showing the 6-byte FIFO queue to illustrate *why* 8086 throughput dramatically exceeds 8085.
3. **Mention the shared 40-pin DIP package** and explain pin multiplexing (`AD0–AD7` vs. `AD0–AD15`) to signal deep mastery.

### High-Yield Exam Traps
- **Trap 1 — Guessing Different Pin Counts:** Both Intel 8085 and Intel 8086 are **40-pin DIP** ICs! Never claim "8086 has 64 pins."
- **Trap 2 — Mixing Up 8086 vs. 8088 Prefetch Queue Sizes:** The **8086** (16-bit external data bus) has a **6-byte** instruction queue, whereas the **8088** (8-bit external data bus) has a **4-byte** queue.
- **Trap 3 — Confusing Flag Register Width with Active Flag Count:** The 8085 has an **8-bit** flag register with **5** active flags; the 8086 has a **16-bit** flag register with **9** active flags (6 status + 3 control: `TF, IF, DF`).
