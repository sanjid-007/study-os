---
id: bscplc-2024-q2
title: Computer Architecture Short Answers -- Data Bus, Program Counter, ALU, OS & Motherboard
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Core Hardware Components, Buses, CPU Registers & System Software
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. (a) Data Bus carries actual data between CPU, memory, and I/O devices; (b) Program Counter (PC) holds the memory address of the next instruction to fetch.\n2. (c) Arithmetic Logic Unit (ALU) executes arithmetic (+, -, *, /) and logical (AND, OR, NOT, compare) operations; (d) Operating System (OS) bridges hardware and application software.\n3. (e) Motherboard is the main printed circuit board (PCB) interfacing the microprocessor, RAM, and peripherals."
memoryHook: "In a busy factory: Data Bus is the cargo highway, Program Counter is the foreman's 'next step' bookmark, ALU is the calculator workbench, OS is the floor manager, and Motherboard is the concrete factory floor bolting everything together!"
version: 1
tags:
  - computer-architecture
  - data-bus
  - program-counter
  - alu
  - operating-system
  - motherboard
  - bscplc
  - buet
  - written
---

## Problem Statement

Complete the following five questions using a **maximum of three words** for each answer:

- **(a)** Which bus transfers data between CPU/memory and I/O devices?
- **(b)** Which register contains the address of the next instruction to be executed?
- **(c)** Which unit performs arithmetic and logical operations?
- **(d)** Which system software connects hardware and software?
- **(e)** Microprocessor and other peripherals are interfaced with which board?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Inside a Busy Custom-Furniture Workshop.** Imagine walking into a smooth-running furniture workshop where five essential parts keep every order moving without chaos:
1. **The Cargo Road (Data Bus):** A wide two-way lane carrying wood planks, screws, and finished chairs back and forth between the storage warehouse, the master workbench, and the delivery dock.
2. **The Next-Line Bookmark (Program Counter):** A bright red clip on the checklist that ALWAYS points to the **page and line number of the very next step** the carpenter will read next!
3. **The Cutting & Measuring Workbench (ALU):** The exact table where real numbers and checks happen -- adding lengths, subtracting cuts, and checking *"Is Board A longer than Board B?"*
4. **The Workshop Manager (Operating System):** Customers never walk directly into the saw room and touch spinning blades -- the workshop manager translates customer requests into safe machine commands and coordinates every tool.
5. **The Giant Wooden Floorboard (Motherboard):** The single sturdy baseplate onto which the workbench, storage shelves, power cables, and every external plug are bolted and wired together!

**Scene 2: Instant Recall.** Every time you see one of these five classic exam questions, just picture which of the five workshop roles it describes -- and answer in 1 to 3 crisp words!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Answer (Max 3 Words) | Word Count |
|---|---|---|
| Two-way cargo road carrying actual goods | **(a) Data Bus** | 2 words |
| Red bookmark pointing to the next checklist line | **(b) Program Counter** *(PC)* | 2 words |
| Workbench doing math and comparisons | **(c) Arithmetic Logic Unit** *(ALU)* | 3 words |
| Workshop manager bridging customers & tools | **(d) Operating System** *(OS)* | 2 words |
| Sturdy baseplate wiring every part together | **(e) Motherboard** | 1 word |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Verified Answers & Technical Roles

| Question | Exact Answer (<= 3 Words) | Concise Technical Explanation |
|---|---|---|
| **(a)** Transfers data between CPU/memory and I/O devices | **Data Bus** | **Bidirectional** set of parallel lines (e.g., 32-bit or 64-bit wide) that carries actual data and instructions. Contrast with **Address Bus** (unidirectional, carries memory addresses) and **Control Bus** (carries Read/Write/Clock/Interrupt signals). |
| **(b)** Register holding address of the next instruction | **Program Counter** | Also called **Instruction Pointer (IP)** in x86 CPUs. After fetching an instruction, the CPU automatically increments `PC` so it points to the next sequential instruction (or loads a jump target on branches). |
| **(c)** Unit performing arithmetic and logical operations | **Arithmetic Logic Unit** | Core execution block of the CPU handling addition, subtraction, increment/decrement, bitwise AND/OR/XOR/NOT, shifts, and comparisons (setting flags like Zero, Carry, Sign). *(Note: the ALU is a functional **unit**, not a register, though its input/output often uses the Accumulator register!)* |
| **(d)** System software connecting hardware and software | **Operating System** | Acts as the **intermediary/resource manager** between physical hardware (CPU, RAM, disk, I/O) and user/application software, providing process scheduling, memory management, file systems, and device drivers. |
| **(e)** Main circuit board interfacing microprocessor & peripherals | **Motherboard** | Also called **System Board** or **Mainboard** -- the central multi-layer PCB housing the CPU socket, chipset, RAM slots, buses, BIOS/UEFI firmware chip, and peripheral I/O connectors. |

### System Bus & Component Interaction Diagram

```text
+-------------------------------------------------------------------+
|                           MOTHERBOARD                             |
|                                                                   |
|   +-------------------------------+       +-------------------+   |
|   |              CPU              |       |    Main Memory    |   |
|   |  +------------+  +---------+  |       |      (RAM)        |   |
|   |  |  Program   |  |   ALU   |  |       +-------------------+   |
|   |  |  Counter   |  | (Math & |  |                 ^             |
|   |  | (Next Addr)|  |  Logic) |  |                 |             |
|   |  +------------+  +---------+  |                 v             |
|   +-------------------------------+    +----------------------+   |
|                  ^                     |  <=== DATA BUS ===>  |   |
|                  +-------------------->|  --- ADDRESS BUS --> |   |
|                                        |  <-- CONTROL BUS --> |   |
|                                        +----------------------+   |
|                                                     ^             |
|                                                     v             |
|                                           +-------------------+   |
|                                           |    I/O Devices    |   |
|                                           +-------------------+   |
+-------------------------------------------------------------------+
        Managed & bridged to user apps by: OPERATING SYSTEM (OS)
```

### Why This Works & Why Not

- **Why `Data Bus` (not `Address Bus` or `Control Bus`) for (a):** Only the **Data Bus** transfers actual data payloads between memory/CPU and I/O devices. The Address Bus only selects *where* to read/write, and the Control Bus only sends timing/command signals.
- **Why `Program Counter` (not `Instruction Register`) for (b):** This is a favorite BUET trap! The **Program Counter (PC)** holds the **address of the NEXT instruction**, whereas the **Instruction Register (IR)** holds the **actual binary machine code of the CURRENT instruction** being decoded!
- **Why `Motherboard` (not `Microcontroller`) for (e):** The prompt asks *"with which **board**?"* A microcontroller is a single integrated chip, whereas the **Motherboard** is the main printed circuit board that interfaces the microprocessor and all peripherals.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Strictly obey the **"Maximum three words"** constraint for every blank!
   - (a) `Data Bus`
   - (b) `Program Counter`
   - (c) `Arithmetic Logic Unit`
   - (d) `Operating System`
   - (e) `Motherboard`
2. Write clear, unambiguous standard terms without adding long sentences that violate the word limit.

### High-Yield Traps to Avoid
1. **Exceeding the 3-Word Limit:** Writing `"The Data Bus transfers data"` breaks the explicit *"Maximum three words"* rule and risks losing marks!
2. **Confusing Program Counter (PC) vs. Instruction Register (IR):** PC = **address of NEXT instruction**; IR = **bit pattern of CURRENT instruction**.
3. **Writing "Microcontroller" Instead of "Motherboard" for (e):** Read the exact noun *"which **board**?"* -- the board interfacing the microprocessor and peripherals is always the **Motherboard** (1 word!).
