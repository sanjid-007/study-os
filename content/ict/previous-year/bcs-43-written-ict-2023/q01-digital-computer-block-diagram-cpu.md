---
id: bcs43-ict-2023-q1
title: Block Diagram of a Digital Computer and Explanation of the CPU
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Digital Computer Organization & CPU Architecture
itemType: written
category: previous-year
difficulty: easy
examSlug: bcs-43-written-ict-2023
examInstitute: "43rd BCS (BPSC)"
examPost: "Written Exam (ICT)"
examYear: 2023
examAuthority: "BPSC"
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A digital computer has five core functional units: Input Unit, Memory Unit (Primary + Secondary), Control Unit (CU), Arithmetic Logic Unit (ALU), and Output Unit.\n2. The Central Processing Unit (CPU) combines the CU (fetches/decodes instructions and sends timing signals), the ALU (performs math and logic), and ultra-fast Registers (tiny on-chip scratchpads).\n3. Data moves Input -> Memory <-> CPU -> Output over buses, while the Control Unit directs every unit through the Fetch-Decode-Execute-Store cycle."
memoryHook: "In a bustling bakery kitchen, the Counter Clerk takes orders (Input), the Prep Table & Pantry hold active and stored recipes (Memory), the Head Baker calls every step's timing (Control Unit), the Mixing Chef weighs and compares ingredients (ALU), and the Pickup Window hands out the warm cake (Output)."
version: 1
tags:
  - computer-architecture
  - block-diagram
  - cpu
  - alu-cu
  - von-neumann
  - bcs-43
  - bpsc
  - written
---

## Problem Statement

Draw the **block diagram of a digital computer** and explain its **Central Processing Unit (CPU)**. *(Original prompt: একটি ডিজিটাল কম্পিউটারের ব্লক চিত্র এঁকে সেটির কেন্দ্রীয় প্রক্রিয়াকরণ অংশ (সিপিইউ) ব্যাখ্যা করুন।)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Taking Orders and Organizing the Kitchen:** Imagine a popular neighborhood bakery that bakes custom birthday cakes on demand. When a customer walks in and describes the cake they want, a counter clerk writes the order onto a standardized kitchen ticket so everyone inside can read it without confusion. Right behind the counter sit two storage zones: a fast-access wooden prep table holding today's active order tickets and bowls of measured flour, and a large cool pantry down the hall storing bulk sacks of sugar and flour for future days.

**Scene 2 — Inside the Bakery's Command Center:** At the heart of the kitchen works a tight three-part command team:
- **The Head Baker (the Coordinator):** Stands beside the prep table, picks up the next step on the order ticket, reads what it means, and calls out exact timing signals to everyone ("Bring two cups of flour from the table! Mix now! Check if the batter is thick enough!"). Notice that the Head Baker never mixes batter herself and never stores sacks of flour in her apron — her sole job is directing traffic in the right order.
- **The Mixing Chef (the Doer):** Whenever the Head Baker calls for measuring, adding, halving, or checking whether the oven is hotter than $180^\circ\text{C}$, the Mixing Chef performs the actual math and comparisons immediately.
- **The Small Apron Bowls (Instant Reach):** Right at the Mixing Chef's fingertips sit a few tiny metal bowls holding the exact spoonfuls currently being combined, so she does not have to walk back to the prep table mid-stir.

**Scene 3 — Serving the Cake and Why Skipping Any Role Fails:** Once the cake is baked and placed back on the prep table, the pickup-window attendant boxes it neatly and hands it to the customer. If you removed the Head Baker, the Mixing Chef would not know which step comes next; if you removed the tiny fingertip bowls, every single scoop would stall waiting on slow trips across the room; and if you tried to bake directly from the distant pantry without the prep table, every order would take ten times longer.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Counter Clerk turning spoken wishes into standard kitchen tickets | **Input Unit** (keyboard, mouse, scanner, microphone) — converts human data into binary (`0`s and `1`s). |
| Fast-access Prep Table holding active tickets and bowls | **Primary Memory (RAM & Cache)** — fast temporary workspace holding running programs and active data. |
| Large Pantry down the hall holding bulk supplies | **Secondary Storage (SSD / HDD)** — permanent non-volatile storage for files and software. |
| The three-part Kitchen Command Team at the center | **Central Processing Unit (CPU)** — the processing brain combining **CU + ALU + Registers**. |
| Head Baker reading steps and calling synchronized timing signals | **Control Unit (CU)** — fetches instructions, decodes them, and sends control/timing signals to every unit. |
| Mixing Chef doing all additions, measurements, and checks | **Arithmetic Logic Unit (ALU)** — executes arithmetic (`+, -, *, /`) and logical comparisons (`AND, OR, NOT, <, >, =`). |
| Tiny fingertip metal bowls right beside the Mixing Chef | **CPU Registers** (PC, IR, Accumulator, MAR, MDR) — ultra-fast on-chip storage holding immediate operands. |
| Pickup-Window Attendant boxing and serving the finished cake | **Output Unit** (monitor, printer, speakers) — translates binary results back into human-readable form. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Block Diagram of a Digital Computer (Von Neumann Organization)

A general-purpose digital computer follows the **stored-program architecture**, where instructions and data are stored in memory and move across shared system buses under Control Unit supervision:

```text
                       +-------------------------------------------+
                       |      CENTRAL PROCESSING UNIT (CPU)        |
                       |                                           |
                       |   +-----------------------------------+   |
                       |   |        Control Unit (CU)          |   |
                       |   | (Fetch, Decode & Timing Signals)  |   |
                       |   +-----------------+-----------------+   |
                       |                     | Control Lines       |
                       |                     v                     |
+---------------+      |   +-----------------------------------+   |      +---------------+
|  Input Unit   |=====>|   |   Arithmetic Logic Unit (ALU)     |   |=====>|  Output Unit  |
| (Keyboard,    | Data |   | (+, -, *, / & AND, OR, NOT, Cmp)  |   | Data | (Monitor,     |
|  Mouse, Mic)  |      |   +-----------------+-----------------+   |      |  Printer)     |
+---------------+      |   |   Registers (PC, IR, ACC, MAR)    |   |      +---------------+
                       |   +-----------------+-----------------+   |
                       |                     ^                     |
                       |                     | Data / Instructions |
                       |                     v                     |
                       |   +-----------------------------------+   |
                       |   |           Memory Unit             |   |
                       |   |  Primary (RAM, ROM, Cache) +      |   |
                       |   |  Secondary Storage (SSD / HDD)    |   |
                       +-------------------------------------------+

  Legend:   =====> Data Flow       -----> Control Flow (CU directs all units)
```

### Detailed Explanation of the Central Processing Unit (CPU)

The **CPU** is the central brain of a digital computer that fetches instructions from memory, interprets them, executes operations on data, and coordinates every peripheral. It consists of three tightly coupled internal components:

1. **Control Unit (CU):**
   - Acts as the central nervous system of the computer.
   - Reads the next instruction address from the **Program Counter (PC)**, fetches the instruction from main memory, decodes its opcode, and generates synchronized electrical **control signals** over the Control Bus.
   - Directs when the Input Unit reads data, when Memory reads/writes, which operation the ALU performs, and when the Output Unit displays results.
   - Crucially, the CU does **not** perform arithmetic itself and does **not** permanently store user data.

2. **Arithmetic Logic Unit (ALU):**
   - Performs all **arithmetic operations** (binary addition, subtraction via 2's complement, multiplication, division).
   - Performs all **logical and comparison operations** (`AND`, `OR`, `XOR`, `NOT`, bit-shifts, and comparisons `<`, `>`, `=`).
   - Updates CPU **Status Flags** (Zero, Carry, Sign, Overflow) after operations so the CU can execute conditional branches (`if`/`else`, loops).

3. **Registers (High-Speed Internal Storage):**
   - Tiny, fastest-in-the-system memory cells built directly inside the CPU chip.
   - Key registers include:
     - **Program Counter (PC):** Holds the memory address of the *next* instruction to fetch.
     - **Instruction Register (IR):** Holds the *current* instruction being decoded and executed.
     - **Accumulator (ACC) & General-Purpose Registers:** Hold operands going into the ALU and immediate results coming out.
     - **MAR (Memory Address Register) & MDR (Memory Data Register):** Interface between the CPU and main memory.

### The CPU Instruction Cycle (Walkthrough: Computing `15 + 25`)

1. **Fetch:** The CU uses the **PC** to fetch the `ADD` instruction from RAM into the **IR** and increments the PC.
2. **Decode:** The CU decodes the `ADD` opcode and identifies the memory addresses of operands `15` and `25`.
3. **Execute:** Operands `15` and `25` load into CPU registers; the CU signals the **ALU** to add them, producing `40` and setting status flags.
4. **Store:** The CU writes `40` back into RAM (or keeps it in a register) and then signals the Output Unit when ready to display `40`.

### Why This Works & Why Not

- **Why separating CU, ALU, and Memory works:** Because instructions live in memory just like data (the **stored-program concept**), the exact same physical CPU can run a word processor one second and a banking database the next simply by loading different instructions into RAM.
- **Why not run without Registers or Primary RAM:** Accessing an SSD takes microseconds to milliseconds, whereas CPU clock cycles take fractions of a nanosecond. Without registers and fast Primary RAM sitting close to the ALU, the CPU would spend over 99% of its time sitting idle waiting for data.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw a clean, labeled **Block Diagram** showing Input Unit, Output Unit, Memory Unit (Primary + Secondary), and a clear enclosing box for the **CPU** containing **Control Unit**, **ALU**, and **Registers**.
2. Distinguish **Data Flow arrows** (solid) from **Control Signal arrows** (dashed) radiating from the Control Unit to every other unit.
3. Dedicate clear sub-headings to the three CPU parts (**CU**, **ALU**, **Registers**) and list the 4-step **Fetch-Decode-Execute-Store** cycle in 4 crisp bullets.

### High-Yield Exam Traps
- **Trap 1 — Claiming the CU calculates or stores files:** The Control Unit *only* fetches, decodes, and sends timing/control signals; all math belongs strictly to the **ALU**.
- **Trap 2 — Forgetting Control Lines in the Diagram:** Drawing only `Input -> CPU -> Output` without showing CU control signals misses half of what makes the architecture work.
- **Trap 3 — Placing Input/Output or Hard Disk Inside the CPU Box:** Only **CU, ALU, and Registers** (plus on-chip L1/L2 cache) live inside the CPU box; RAM, SSD, keyboard, and monitor sit outside the CPU and connect via system buses.
