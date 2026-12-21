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
quickSummary: "1. Intel 8086 splits into two parallel internal units: BIU (CS/DS/SS/ES, IP, 20-bit Address Summer, Bus Control, 6-byte Prefetch Queue) and EU (16-bit ALU, AX/BX/CX/DX, SP/BP/SI/DI, 16-bit Flags, Control/Decoder).\n2. Because BIU prefetches up to 6 upcoming instruction bytes into the FIFO queue while EU executes the current instruction, 8086 implements 2-stage instruction pipelining.\n3. Key features: true 16-bit ALU & data bus, 20-bit address bus (1 MB RAM across 64 KB segments), 14x 16-bit registers, Min/Max operating modes, 256 vectored interrupts, hardware MUL/DIV, and 40-pin DIP at 5-10 MHz."
memoryHook: "Intel 8086 runs like a two-person fast-food kitchen: the Counter Runner (BIU) lines up 6 upcoming recipe cards on the pass-through tray (Prefetch Queue) while the Head Chef (EU) cooks continuously at the 16-bit ALU stove without leaving the counter."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Slow Lone Vendor:** Picture a lone street-food vendor running a busy stall by himself. First he walks across the street to the storage shed for the next order ticket and ingredients. Then he walks back, cooks the meal, serves it, and only afterward walks back to the shed for the next ticket. Half his shift vanishes into empty footsteps while the hot stove sits idle.

**Scene 2 -- Two Partners Working Side by Side:** Now upgrade that stall into a two-person fast-food kitchen where two specialists work at the same moment. The **Counter Runner** owns every trip to the outside storage aisles: calculating exact shelf locations, fetching supplies, delivering finished boxes, and grabbing up to **six upcoming recipe cards** ahead of time whenever the aisle is clear.

**Scene 3 -- The Pass-Through Tray and the Head Chef:** The runner lines those six cards neatly in arrival order on a **sliding pass-through tray**. On the other side, the **Head Chef** never leaves the stove. The chef grabs the oldest card off the front of the tray, reads the cooking step, mixes ingredients inside a wide double-sized bowl using tabletop prep cups, and flips indicator lights on the board whenever a batch finishes empty, negative, or overflowing.

**Scene 4 -- The Speedup and the One Catch:** Because the runner fetches *future* cards while the chef cooks *today's* meal, plates fly out far faster than any lone vendor could match. The only snag: if a customer suddenly switches their order mid-meal, the pre-stacked cards on the tray become wrong, so the runner must sweep the tray clean and fetch the new sequence from scratch.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Lone vendor walking, cooking, then walking again | **Non-Pipelined Sequential CPU** (e.g., Intel 8085 alternating strictly between fetch and execute) |
| Counter Runner managing outside storage trips & shelf coordinates | **Bus Interface Unit (BIU)** -- handles external bus cycles, segment registers (`CS, DS, SS, ES`), `IP`, and the 20-bit Address Summer |
| Sliding pass-through tray holding up to 6 recipe cards in order | **6-Byte FIFO Instruction Prefetch Queue** bridging BIU to EU |
| Head Chef decoding cards & cooking continuously at the stove | **Execution Unit (EU)** -- Control Unit, Instruction Decoder, and **16-bit ALU** |
| Double-sized mixing bowl & tabletop prep cups | **16-bit ALU** plus General-Purpose (`AX, BX, CX, DX`) and Pointer/Index (`SP, BP, SI, DI`) Registers |
| Kitchen status lights (empty, negative, overflowing) | **16-bit Flag Register (PSW)** updated after ALU operations |
| Runner fetching next cards while Chef cooks current dish | **2-Stage Fetch-Execute Instruction Pipelining** (overlapped execution) |
| Sweeping the tray clean on a sudden order change | **Prefetch Queue Flush** triggered by jumps, calls, returns, or interrupts |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Internal Block Diagram of Intel 8086 Microprocessor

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
|  |          |  FLAGS    |   |        |   |  | 6-Byte Prefetch   |  |     |  |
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
                                            Control Signals (RD', WR', M/IO', ALE)
```

### Functional Responsibilities & Register Roster (14 x 16-Bit Registers)

| Unit | Internal Registers | Core Responsibilities |
|---|---|---|
| **BIU (Bus Interface Unit)** | 4 Segment Registers (`CS, DS, SS, ES`) + Instruction Pointer (`IP`) | Drives external memory & I/O bus cycles; computes **20-bit physical addresses** via $(\text{Segment} \ll 4) + \text{Offset}$; prefetches up to **6 instruction bytes** into the FIFO queue whenever at least 2 bytes are free. |
| **EU (Execution Unit)** | 4 General Purpose (`AX, BX, CX, DX`, each splittable into 8-bit `H`/`L` halves) + 4 Pointer/Index (`SP, BP, SI, DI`) + 16-bit `FLAGS` (PSW) | Fetches opcode bytes from the BIU queue; decodes instructions; executes 16-bit arithmetic/logic in the **ALU**; updates status flags; requests memory operands from BIU when needed. |

### Step-by-Step Pipelining Walkthrough (Non-Pipelined vs. 8086 BIU+EU Overlap)

```text
Non-Pipelined CPU (Sequential):
  Cycle:   1       2       3       4       5       6
          [Fetch I1][Exec I1][Fetch I2][Exec I2][Fetch I3][Exec I3]  --> 6 phases

Intel 8086 (2-Stage Pipelined BIU + EU):
  BIU:    [Fetch I1][Fetch I2][Fetch I3][Fetch I4] ...
  EU:               [Exec  I1][Exec  I2][Exec  I3] ...               --> 4 phases!
  (If I2 is a JMP/CALL: BIU flushes prefetched I3/I4 and fetches target address.)
```

### Part 2: Key Features of the Intel 8086 Microprocessor

1. **True 16-Bit Architecture:** 16-bit ALU, 16-bit internal registers, and a 16-bit external data bus (`AD0–AD15`, time-multiplexed with lower 16 address lines to fit inside 40 pins).
2. **20-Bit Address Bus (1 MB Physical Memory):** Directly addresses $2^{20} = 1{,}048{,}576\text{ bytes} = \mathbf{1\text{ MB}}$ (`00000H`–`FFFFFH`) plus $2^{16} = 64\text{ KB}$ of I/O port addresses.
3. **Memory Segmentation:** Organizes the 1 MB address space into logical **64 KB segments** pointed to by `CS`, `DS`, `SS`, and `ES`.
4. **2-Stage Instruction Pipelining (6-Byte Prefetch Queue):** BIU prefetches up to 6 instruction bytes into a FIFO queue while EU executes, dramatically reducing bus-wait stalls.
5. **14 Internal 16-Bit Registers:** 4 General Purpose (`AX, BX, CX, DX`), 4 Segment (`CS, DS, SS, ES`), 4 Pointer/Index (`SP, BP, SI, DI`), 1 Instruction Pointer (`IP`), and 1 Flag Register (`PSW` with 9 active flags).
6. **Two Operating Modes (`MN/MX'` Pin):**
   - **Minimum Mode (`MN/MX' = 1`):** Single-processor system; 8086 generates all bus control signals directly.
   - **Maximum Mode (`MN/MX' = 0`):** Multiprocessor system; uses an external **8288 Bus Controller** and supports coprocessors like the **8087** math coprocessor.
7. **Powerful Instruction Set & Hardware Arithmetic:** Supports built-in signed/unsigned **hardware `MUL` and `DIV`**, flexible addressing modes, string operations (`MOVSB`/`CMPSB`), and bit shifts/rotates.
8. **256 Vectored Interrupts:** Supports 256 interrupt vectors (`INT 00H`–`INT FFH`), plus maskable (`INTR`) and non-maskable (`NMI`) hardware interrupt pins.
9. **Physical & Electrical Specs:** 40-pin DIP package, single `+5V` supply, and clock options of **5 MHz** (`8086`), **8 MHz** (`8086-2`), and **10 MHz** (`8086-1`).

### Why This Works & Why Not

- **Why Splitting BIU and EU Boosts Throughput:** Memory bus transfers are significantly slower than internal ALU operations. Decoupling the BIU lets it saturate the external bus during EU execution cycles, hiding instruction-fetch latency behind ALU work without doubling clock frequency.
- **Why 6 Bytes (Not 4 or 64) and Why Multiplexed Pins?** Because 8086 fetches 2 bytes per 16-bit memory cycle, 6 bytes gives 3 full word-fetches of cushion -- enough to keep the EU fed during average variable-length x86 instructions without wasting silicon area (whereas the 8-bit external bus **8088** uses a **4-byte** queue). Similarly, time-multiplexing `AD0–AD15` fits 20 address lines + 16 data lines + control pins into an affordable **40-pin DIP** package, at the small cost of needing external latches (`74LS373` controlled by `ALE`) to demultiplex addresses.
- **Why Pipelining Has a Penalty on Branches:** Sequential prefetching assumes the next instruction sits at the next sequential address. Any `JMP`, `CALL`, `RET`, conditional branch taken, or interrupt invalidates the queued bytes, forcing a **queue flush** and brief refill stall.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Draw a spacious 2-compartment block diagram (EU left, BIU right):** Clearly show `AX..DX` (with `H/L` halves), `SP/BP/SI/DI`, `16-bit ALU`, `FLAGS`, and `EU Control` on the left; `CS/DS/SS/ES/IP`, `20-bit Address Summer`, `Bus Control`, and the **6-byte Prefetch Queue** feeding left into EU Control on the right.
2. **Add 2 crisp paragraphs explaining BIU vs. EU roles** and how they create **2-stage pipelining**.
3. **List 8–9 numbered features with exact numeric specs** (`16-bit data`, `20-bit address = 1 MB`, `6-byte queue`, `14x 16-bit registers`, `Min/Max mode`, `256 interrupts`, `hardware MUL/DIV`, `40-pin DIP`, `5/8/10 MHz`).

### Common Traps to Avoid
- **Trap 1 -- Confusing Intel 8086 with Intel 8088:** Both share a 16-bit internal ALU and 20-bit address bus (1 MB), **but 8086 has a 16-bit external data bus & 6-byte queue**, while **8088 has an 8-bit external data bus & 4-byte queue**.
- **Trap 2 -- Placing `IP` inside the EU:** `IP` (Instruction Pointer) resides inside the **BIU** alongside `CS` to generate instruction-fetch addresses; `SP, BP, SI, DI` reside inside the **EU**.
- **Trap 3 -- Forgetting Queue Flush on Jumps:** Prefetching only speeds up straight-line code; every taken branch/jump/call/interrupt flushes the 6-byte queue.
