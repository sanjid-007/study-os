---
id: bcs45-cse-q22a
title: Intel 8086 Microprocessor Block Diagram (BIU + EU) & Key Features
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Intel 8086 Internal Architecture -- BIU, EU & Pipelining
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 15
hasErrata: false
inMistakeVault: false
quickSummary: "1. Intel 8086 splits into two parallel units: BIU (Bus Interface Unit: CS/DS/SS/ES, IP, 20-bit Address Adder, 6-byte Prefetch Queue) and EU (Execution Unit: 16-bit ALU, AX/BX/CX/DX, SP/BP/SI/DI, Flags, Control Unit).\n2. Because BIU prefetches up to 6 instruction bytes into the FIFO queue while EU executes the current instruction, 8086 implements 2-stage instruction pipelining.\n3. Core specs: 16-bit ALU & data bus, 20-bit address bus (1 MB RAM across 64 KB segments), 40-pin DIP, Min/Max modes, 256 vectored interrupts, and hardware MUL/DIV."
memoryHook: "8086 is a 2-person fast-food kitchen: the BIU runner fetches up to 6 upcoming orders onto the Prefetch Queue tray while the EU chef cooks inside the 16-bit ALU without ever leaving the stove."
version: 1
tags:
  - intel-8086
  - computer-architecture
  - microprocessors
  - biu-eu
  - pipelining
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Draw a block diagram of the Intel 8086 microprocessor. Write the features of the 8086 microprocessor.

## Story Analogy: The Two-Person Fast-Food Kitchen (BIU + EU)

Think of an older single-stage CPU (like the 8085) as a **lone street-food vendor**: walk to the pantry to fetch an order, walk back to cook it, walk back to fetch the next order — half the time is wasted walking!

Intel designed the **8086** like a **two-person fast-food kitchen**:
- **BIU (Bus Interface Unit) = The Order Runner:** Stands at the counter talking to memory and I/O ports, computes exact 20-bit shelf addresses (`Segment * 16 + Offset`), and **pre-fetches up to 6 bytes of upcoming orders** onto a **6-byte FIFO tray (Instruction Queue)** while the chef is busy!
- **EU (Execution Unit) = The Head Chef:** Never walks to the storeroom; simply grabs ready instructions off the 6-byte tray, decodes them in the **Control Unit**, crunches numbers in the **16-bit ALU** using scratch bowls (**AX, BX, CX, DX, SP, BP, SI, DI**), and flips status lights on the **Flags Register**.

Because the runner fetches the *next* instruction while the chef executes the *current* one, 8086 achieves **2-stage fetch-execute pipelining**!

## Part 1: Block Diagram of Intel 8086 Microprocessor

```text
+=============================================================================+
|                      INTEL 8086 MICROPROCESSOR (16-BIT)                     |
|                                                                             |
|  +-----------------------------------+   +-------------------------------+  |
|  |       EXECUTION UNIT (EU)         |   |    BUS INTERFACE UNIT (BIU)   |  |
|  |                                   |   |                               |  |
|  |  +-----------+-----+              |   |  +-------------------------+  |  |
|  |  |  AH | AL  | AX  |  General     |   |  |  ES  (Extra Segment)    |  |  |
|  |  |  BH | BL  | BX  |  Purpose     |   |  |  CS  (Code Segment)     |  |  |
|  |  |  CH | CL  | CX  |  Registers   |   |  |  SS  (Stack Segment)    |  |  |
|  |  |  DH | DL  | DX  |              |   |  |  DS  (Data Segment)     |  |  |
|  |  +-----------+-----+              |   |  |  IP  (Instr. Pointer)   |  |  |
|  |  |    SP  (Stack Pointer)   |     |   |  +-----------+-------------+  |  |
|  |  |    BP  (Base Pointer)    |     |   |              |                |  |
|  |  |    SI  (Source Index)    |     |   |              v                |  |
|  |  |    DI  (Dest. Index)     |     |   |      +---------------+        |  |
|  |  +-------------+------------+     |   |      |  20-Bit Addr  |        |  |
|  |                | (16-bit Internal |   |      |  Summer (Sum) |        |  |
|  |                v  Data Bus)       |   |      +-------+-------+        |  |
|  |          +-----------+            |   |              |                |  |
|  |          |  16-bit   |            |   |  +-----------v-------------+  |  |
|  |          |    ALU    |<--+        |   |  |  Bus Control & Timing   |  |  |
|  |          +-----+-----+   |        |   |  |  (Address/Data/Control) |  |  |
|  |                |         |        |   |  +---+------------------+--+  |  |
|  |                v         |        |   |      |                  ^     |  |
|  |          +-----------+   |        |   |      v                  |     |  |
|  |          |  16-bit   |   |        |   |  +-------------------+  |     |  |
|  |          |   FLAGS   |   |        |   |  | 6-Byte Prefetch   |  |     |  |
|  |          +-----------+   |        |   |  | Instruction Queue |  |     |  |
|  |                          |        |   |  | [1][2][3][4][5][6]|  |     |  |
|  |  +-----------------------+-----+  |   |  +---------+---------+  |     |  |
|  |  |  EU Control & Instruction   |<------------------+            |     |  |
|  |  |       Decoder System        |  |   |   (FIFO Byte Stream)    |     |  |
|  |  +-----------------------------+  |   +-------------------------|-----+  |
|  +-----------------------------------+                             |        |
+====================================================================|========+
                                                                     v
                                            20-Bit Address Bus (A0-A19)
                                            16-Bit Multiplexed Data Bus (AD0-AD15)
                                            External Control Signals (RD', WR', M/IO')
```

### Role of Each Functional Unit
- **Bus Interface Unit (BIU):** Handles all external bus traffic (memory read/write, I/O read/write), computes **20-bit physical addresses** (`Segment << 4 + Offset`) via its dedicated adder, maintains segment registers (`CS, DS, SS, ES`) + `IP`, and fills the **6-byte instruction prefetch queue**.
- **Execution Unit (EU):** Decodes and executes instructions fetched from the queue, directs BIU when memory data is needed, performs arithmetic/logic in the **16-bit ALU**, manages **general-purpose (`AX, BX, CX, DX`)** and **pointer/index (`SP, BP, SI, DI`)** registers, and updates the **16-bit Flag Register (PSW)**.

## Part 2: Key Features of Intel 8086 Microprocessor

1. **True 16-Bit Architecture:** 16-bit ALU, 16-bit internal registers, and a 16-bit external data bus (`AD0–AD15`, time-multiplexed with lower 16 address lines).
2. **20-Bit Address Bus (1 MB Memory):** Can directly address $2^{20} = 1,048,576\text{ bytes} = \mathbf{1\text{ MB}}$ of physical memory (`00000H` to `FFFFFH`) and $64\text{ KB}$ ($2^{16}$) of I/O ports.
3. **Memory Segmentation:** Divides the 1 MB memory into logical **64 KB segments** accessed via four 16-bit segment registers (`CS, DS, SS, ES`).
4. **2-Stage Instruction Pipelining (6-Byte Prefetch Queue):** BIU prefetches up to 6 instruction bytes ahead while EU executes, significantly boosting throughput (queue flushes on branches/jumps).
5. **14 Internal 16-Bit Registers:** 4 General Purpose (`AX, BX, CX, DX` — each splittable into 8-bit `H`/`L` halves), 4 Segment (`CS, DS, SS, ES`), 4 Pointer/Index (`SP, BP, SI, DI`), 1 Instruction Pointer (`IP`), and 1 Flag Register (`PSW` with 9 active flags).
6. **Two Operating Modes:**
   - **Minimum Mode (`MN/MX' = 1`):** Single-processor configuration where 8086 generates all bus control signals directly.
   - **Maximum Mode (`MN/MX' = 0`):** Multiprocessor configuration (using an external 8288 Bus Controller and optional 8087 math coprocessor).
7. **Rich Instruction Set & Hardware Arithmetic:** Built-in signed/unsigned **hardware `MUL` and `DIV`**, string operations, bit shifts/rotates, and flexible addressing modes.
8. **256 Vectored Interrupts:** Supports 256 interrupt types (`INT 00H` to `INT FFH`), plus hardware maskable (`INTR`) and non-maskable (`NMI`) interrupt pins.
9. **Hardware Specs:** 40-pin DIP package, single +5V power supply, clock speeds of **5 MHz** (8086), **8 MHz** (8086-2), and **10 MHz** (8086-1).

## Written Exam Angle (How to Score Full Marks)

- **Draw a clean 2-box split diagram (EU on left, BIU on right):** Clearly label the **6-byte instruction queue** bridging BIU to EU, the **20-bit address summer ($\Sigma$)** under `CS/DS/SS/ES/IP`, and the **16-bit ALU + Flags** under `AX/BX/CX/DX/SP/BP/SI/DI`.
- **List 7–8 crisp bullet features with exact numbers** (`16-bit data`, `20-bit address = 1 MB`, `6-byte queue`, `40-pin DIP`, `Min/Max mode`, `256 interrupts`, `hardware MUL/DIV`).

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (8086 vs. 8088 Queue & Data Bus):** Both 8086 and 8088 have a 16-bit internal ALU and 20-bit address bus (1 MB), **BUT** the **8086** has a **16-bit external data bus** and a **6-byte prefetch queue**, whereas the **8088** has an **8-bit external data bus** and a **4-byte prefetch queue**!
- **MCQ Trap #2 (Which Unit Holds `IP`?):** `IP` (Instruction Pointer) lives inside the **BIU** (paired with `CS` to fetch instructions), NOT the EU! Meanwhile `SP, BP, SI, DI` live inside the **EU**.
- **MCQ Trap #3 (When Does the 6-Byte Queue Flush?):** Any **branch, jump, call, return, or interrupt** invalidates the prefetched sequential bytes, forcing the BIU to flush and refill the queue from the new target address.
