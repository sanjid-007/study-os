---
id: bcs45-gen-ict-q01a
title: Functional Units of a Computer (Input, ALU, CU, Memory, Output) With Block Diagram
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Basic Computer Organization (Von Neumann Architecture)
itemType: written
category: previous-year
examSlug: bcs-45-general-ict-2024
examInstitute: 45th BCS General (BPSC)
examPost: Written ICT
examYear: 2024
examAuthority: BPSC
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Every digital computer relies on five coordinated functional units: Input Unit, Memory Unit, Control Unit (CU), Arithmetic Logic Unit (ALU), and Output Unit.\n2. Inside the CPU, the CU orchestrates fetch-decode-execute timing via control signals (never doing math or holding user files), while the ALU executes arithmetic and logic.\n3. Data flows Input -> Memory <-> CPU (ALU + Registers) -> Output over system buses, while the CU sends control lines to every unit."
memoryHook: "In the spice-restaurant kitchen, the Waiter writes the slip (Input), the Counter & Pantry hold recipes and goods (Memory), the Head Chef calls timing without chopping (Control Unit), the Line Cook mixes and compares (ALU), and the Serving Window plates the meal (Output)."
version: 2
tags:
  - computer-architecture
  - functional-units
  - von-neumann
  - cpu
  - alu-cu
  - bcs-45-general
  - bpsc
  - written
---

## Problem Statement

Describe the **functional units of a computer** with a neat **block diagram**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Taking the Order and Stocking the Kitchen:** Picture a busy neighborhood restaurant fulfilling a customer's dinner order for spicy chicken biryani. A customer speaks their wish at the table, and a waiter translates those spoken words into a neat order slip in the kitchen's house shorthand, placing it beside the stove. Right nearby sit two storage areas: a quick-reach prep counter holding today's active recipes and chopped spices, and a locked storeroom down the hall holding bulk sacks of rice for future days.

**Scene 2 — The Head Chef and the Line Cook:** At the center work two distinct specialists. The head chef stands above the counter reading the recipe step by step, checking the wall clock, and calling crisp timing orders: "Weigh two cups of rice from the counter! Add salt! Check whether the broth is boiling!" Notice what the head chef never does: she neither chops onions herself nor stuffs raw ingredients into her pockets. Instead, the line cook beside her performs every actual measurement, mixing, addition, and heat comparison, setting the finished pot right back on the prep counter.

**Scene 3 — Serving the Dish and Why Skipping Roles Fails:** Finally, the serving-window helper plates the cooked biryani and delivers it to the guest in a form they can enjoy. Skip any role and the kitchen collapses: without the waiter's shorthand slip, the cook cannot read raw spoken wishes; if the head chef drops timing calls to chop carrots herself, pans burn and helpers collide; and without a quick prep counter beside the stove, the cook wastes every minute walking to the distant storeroom.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Customer's spoken order translated into house shorthand by the Waiter | **Input Unit** (keyboard, mouse, scanner, mic) — captures outside data/instructions and converts them into binary signals. |
| Quick-reach Prep Counter holding active recipes & ingredients | **Primary Memory (RAM & Cache)** — high-speed active workspace holding currently running programs, operands, and intermediate results. |
| Locked Storeroom holding bulk supplies for future days | **Secondary Storage (SSD / HDD)** — permanent long-term storage keeping the OS, applications, and user files across power cycles. |
| Head Chef reading steps and calling synchronized timing commands | **Control Unit (CU)** — fetches instructions from memory, decodes opcodes, and issues control/timing signals to coordinate all other units. |
| Line Cook measuring, mixing, adding, and comparing heat | **Arithmetic Logic Unit (ALU)** — executes all arithmetic (`+, -, *, /`) and logical/comparison (`AND, OR, XOR, NOT, <, >, =`) operations. |
| Head Chef + Line Cook + small spice bowls right in the cook's hands | **Central Processing Unit (CPU)** = **CU + ALU + ultra-fast Registers**, forming the processing brain of the computer. |
| Serving-Window Attendant plating the finished meal for the guest | **Output Unit** (monitor, printer, speakers, projector) — translates binary processing results back into human-readable form. |
| Pass-through paths carrying ingredients vs. Head Chef's voice commands | **System Buses** — **Data Bus** & **Address Bus** carry data/locations, while the **Control Bus** carries CU timing and read/write signals. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Von Neumann Architecture Block Diagram

Every general-purpose digital computer follows the **stored-program (Von Neumann) organization**, where both program instructions and data reside in memory and move across shared pathways under the Control Unit's supervision:

```text
                       +-------------------------------------------+
                       |      CENTRAL PROCESSING UNIT (CPU)        |
                       |                                           |
                       |   +-----------------------------------+   |
                       |   |       Control Unit (CU)           |   |
                       |   |  (Fetch, Decode, Timing Signals)  |   |
                       |   +-----------------+-----------------+   |
                       |                     | Control Signals     |
                       |                     v                     |
+---------------+      |   +-----------------------------------+   |      +---------------+
|  Input Unit   |=====>|   |   Arithmetic Logic Unit (ALU)     |   |=====>|  Output Unit  |
| (Keyboard,    | Data |   | (+, -, *, / & AND, OR, NOT, Cmp)  |   | Data | (Monitor,     |
|  Mouse, Mic)  |      |   |      [+ Ultra-Fast Registers]     |   |      |  Printer)     |
+---------------+      |   +-----------------+-----------------+   |      +---------------+
                       |                     ^                     |
                       |                     | Data / Instructions |
                       |                     v                     |
                       |   +-----------------------------------+   |
                       |   |           Memory Unit             |   |
                       |   | Primary (RAM/Cache) + Secondary   |   |
                       |   |           (SSD / HDD)             |   |
                       +-------------------------------------------+

  Legend:  =====> Data Flow       -----> Control Flow (CU directs ALL units)
```

### Detailed Role of Each Functional Unit

1. **Input Unit:**
   - Accepts raw external data and program instructions from users or sensors and encodes them into machine-readable binary (`0`s and `1`s).
   - Transfers encoded data into **Primary Memory** under Control Unit direction.
   - *Examples:* Keyboard, mouse, microphone, optical/barcode scanner, touchscreen.
2. **Memory Unit (Storage Unit):**
   - **Primary (Main) Memory:** Directly addressable by the CPU; holds currently executing instructions, active input operands, and intermediate results (**RAM** for volatile read/write workspace, **ROM** for permanent startup firmware, and **CPU Cache** for ultra-fast bridging).
   - **Secondary (Auxiliary) Storage:** High-capacity, non-volatile storage (**SSD, HDD, optical discs**) that retains operating systems and user files when power is off; programs load from secondary storage into primary RAM before execution.
3. **Central Processing Unit (CPU):**
   - Executes instructions via the continuous **Fetch -> Decode -> Execute -> Store** cycle using three internal pieces:
   - **Control Unit (CU):** Reads the next instruction address from the Program Counter, fetches the instruction from memory, decodes its opcode, and sends electrical **control signals** to tell Input, Memory, ALU, and Output exactly *what* to do and *when*. Crucially, the CU does **not** perform math or permanently store user data.
   - **Arithmetic Logic Unit (ALU):** Performs all binary **arithmetic** (addition, subtraction via 2's complement, multiplication, division) and **logic/comparison** (`AND, OR, XOR, NOT, <, >, =`), updating CPU **Status Flags** (Zero, Carry, Sign, Overflow) that enable decision-making and branching.
   - **Registers:** Tiny, ultra-fast storage slots inside the CPU (such as Accumulator, Instruction Register, Program Counter) holding immediate operands during an active cycle.
4. **Output Unit:**
   - Receives processed binary results from Memory/CPU and converts them into human-perceptible visuals, text, sound, or printed pages.
   - *Examples:* Monitor, laser/inkjet printer, speakers, projector, plotter.

### Concrete Step-by-Step Walkthrough: Computing `12 + 8`

Trace how all five units collaborate to compute `12 + 8 = 20`:

1. **Input Unit:** User types `12`, `+`, `8` on the keyboard; the Input Unit converts keystrokes into binary and places them into **Memory (RAM)** at designated addresses.
2. **Fetch & Decode (CU):** The **Control Unit** reads the `ADD` instruction from RAM into the Instruction Register and decodes it, realizing two operands must be added.
3. **Execute (ALU + Registers):** Guided by CU control lines, `12` (`00001100`) and `8` (`00001000`) load from RAM into CPU Registers; the **ALU** adds them to produce `20` (`00010100`) and sets status flags (`Zero = 0`, `Carry = 0`).
4. **Store (Memory):** The CU signals the result `20` to be written back into **Memory (RAM)**.
5. **Output Unit:** Finally, the CU directs the **Output Unit** to fetch `20` from memory, render the glyphs `"20"`, and illuminate pixels on the monitor.

### Why This Works & Why Not

- **Why separating CU, ALU, and Memory works:** Separating orchestration (CU) from computation (ALU) lets a single general-purpose processor run *any* software simply by changing the stored instructions in Memory (the core power of the Von Neumann stored-program concept). Separating fast Primary RAM from cheap Secondary SSD gives both nanosecond execution speed and terabytes of permanent storage at affordable cost.
- **Why naive alternatives fail:**
  - *Processing directly from Secondary Disk (skipping Primary RAM):* Disks are thousands to millions of times slower than CPU clock cycles; the ALU would sit idle waiting for data.
  - *Hard-wiring one machine per task (no stored-program CU + Memory):* Changing from payroll to weather calculation would require physically rewiring circuits instead of loading a new program into RAM.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Blueprint:**
  1. Start with a 1-sentence definition of the **Von Neumann / five functional units** model.
  2. Draw a clean, boxed **Block Diagram** explicitly labeling **Input -> CPU (CU + ALU + Registers) <-> Memory -> Output** with a legend distinguishing **Data Flow** lines from **Control Flow** lines.
  3. Explain each of the 5 units in 3–4 crisp bullets (naming Primary vs. Secondary under Memory, and CU vs. ALU inside CPU), plus a brief 3-line Fetch-Decode-Execute trace.
- **Common Exam Traps:**
  - **Trap 1 — What the Control Unit does NOT do:** The **CU** never performs arithmetic calculations and never stores user files; its sole job is **instruction fetch/decode and generating control/timing signals**.
  - **Trap 2 — Missing Control Lines in the Diagram:** Many examinees only draw data arrows (`Input -> CPU -> Output`) and forget the dashed **Control Lines** radiating from the **CU** to Input, Memory, ALU, and Output — examiners deduct marks for omitting control flow.
  - **Trap 3 — Confusing CPU with the Whole Computer:** The CPU comprises only **CU + ALU + Registers**; Input, Output, and Main/Secondary Memory are external functional units communicating with the CPU over system buses.
