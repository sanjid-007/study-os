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
quickSummary: "Intel 8085 is an 8-bit microprocessor (16-bit address bus -> 64 KB RAM, non-pipelined, no memory segmentation, no hardware MUL/DIV), whereas Intel 8086 is a 16-bit microprocessor (20-bit address bus -> 1 MB RAM, 6-byte instruction prefetch queue via BIU+EU pipelining, segmented memory, and hardware MUL/DIV).\n8086 also supports both Minimum (single-CPU) and Maximum (multiprocessor) modes, while 8085 runs only in single-processor mode."
memoryHook: "8085 = 8-bit single-lane kitchen (64 KB, fetch-then-execute); 8086 = 16-bit two-chef pipeline (BIU prefetches 6 bytes while EU cooks, 1 MB segmented memory)."
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Compare two roadside kitchens:

- **Intel 8085 (One Solo Chef, Narrow Counter):** The chef carries **8 plates** at a time (8-bit data bus), works from a small **64-shelf pantry** (64 KB memory), and cannot even look at the next recipe until the current dish is completely served (**no pipelining**). If a customer asks to multiply or divide a bill, the chef has to add/subtract by hand repeatedly (**no hardware MUL/DIV**).
- **Intel 8086 (Two Coordinated Chefs, Wide Counter):** A runner (**BIU — Bus Interface Unit**) pre-fetches up to **6 upcoming recipe cards** into a queue while the head cook (**EU — Execution Unit**) cooks the current dish (**2-stage pipelining**). They carry **16 plates** at once (16-bit data bus), organize a huge **1 MB warehouse into 4 labeled zones** (`CS, DS, SS, ES` segmentation), have a built-in calculator for **MUL/DIV**, and can even team up with partner chefs in **Maximum Mode** (multiprocessor support)!

## Side-by-Side Comparison: Intel 8085 vs. Intel 8086

| Feature | Intel 8085 | Intel 8086 |
|---|---|---|
| **Word Size / Data Bus** | **8-bit** data bus (ALU is 8-bit) | **16-bit** data bus (ALU is 16-bit) |
| **Address Bus Width** | **16-bit** | **20-bit** |
| **Addressable Memory** | $2^{16} = \mathbf{64\text{ KB}}$ | $2^{20} = \mathbf{1\text{ MB}}$ |
| **Pipelining / Queue** | **No pipelining** (no instruction queue; strict fetch $\to$ execute) | **Pipelined** via BIU + EU with a **6-byte instruction prefetch queue** |
| **Memory Segmentation** | **Not supported** (flat 64 KB space) | **Supported** (4 segments of 64 KB each: `CS`, `DS`, `SS`, `ES`) |
| **Operating Modes** | Single-processor mode only | **Minimum Mode** (single CPU) & **Maximum Mode** (multiprocessor / 8087 coprocessor) |
| **MUL & DIV Instructions** | **Not available** in hardware (must simulate via loops) | **Built-in hardware** `MUL`, `IMUL`, `DIV`, `IDIV` instructions |
| **Flags Register** | **5 active flags** in an 8-bit flag register (`S, Z, AC, P, CY`) | **9 active flags** in a 16-bit flag register (6 status + 3 control: `TF, IF, DF`) |
| **Clock Speed** | ~3 MHz (up to 5–6 MHz in 8085A-2) | 5 MHz, 8 MHz, or 10 MHz |
| **Transistor Count** | ~6,500 transistors | ~29,000 transistors |
| **IC Package** | 40-pin DIP (uses multiplexed `AD0–AD7`) | 40-pin DIP (uses multiplexed `AD0–AD15` and `A16/S3–A19/S6`) |

## Key Architectural Highlight: Why 8086 Feels Twice as Modern

```text
Intel 8086 Two-Unit Pipeline:
+----------------------------+       +----------------------------+
|  BIU (Bus Interface Unit)  |       |   EU (Execution Unit)      |
|  - Segment Regs (CS,DS..)  |       |   - General Regs (AX..DX)  |
|  - 20-bit Address Adder    | ====> |   - 16-bit ALU & Flags     |
|  - 6-Byte Prefetch Queue   | FIFO  |   - Instruction Decoder    |
+----------------------------+       +----------------------------+
```

Because the **BIU** fetches upcoming instruction bytes over the bus **at the same time** the **EU** decodes and executes the current instruction, the 8086 overlaps fetch and execute cycles — cutting idle bus time dramatically compared to the sequential 8085.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Always include at least **8 crisp comparison rows** (Data bus, Address bus/Memory size, Pipelining/Queue, Segmentation, Operating Modes, MUL/DIV, Flags, Clock/Transistors).
- **Classic MCQ Trap #1 (Pin Count):** Both 8085 and 8086 come in a **40-pin DIP** package! Do not guess "8086 has 64 pins" — 8086 fits a 20-bit address bus + 16-bit data bus into 40 pins by time-multiplexing `AD0–AD15` and `A16/S3–A19/S6`.
- **Classic MCQ Trap #2 (Queue Size):** The 8086 has a **6-byte** instruction queue (whereas the 8088, with its 8-bit external data bus, has a **4-byte** queue).
