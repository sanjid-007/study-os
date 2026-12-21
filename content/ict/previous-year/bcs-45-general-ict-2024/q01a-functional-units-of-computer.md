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
quickSummary: "Every digital computer follows five core functional units: Input Unit (captures raw data), Memory Unit (stores active programs/data), Arithmetic Logic Unit (ALU — performs math & logic), Control Unit (CU — orchestrates fetch-decode-execute via control signals), and Output Unit (presents results).\nInside the Central Processing Unit (CPU), the CU acts as the traffic director while the ALU acts as the calculator, exchanging data continuously with Memory over system buses."
memoryHook: "Restaurant analogy: Waiter takes your order (Input), Kitchen Pantry holds ingredients (Memory), Head Chef directs timing (Control Unit), Line Cook chops and cooks (ALU), and Serving Counter delivers the hot dish (Output)."
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Picture a busy restaurant kitchen fulfilling a customer's dinner order:

1. **Input Unit (The Waiter):** Listens to the customer's order and converts it into a readable kitchen ticket (`Keyboard, Mouse, Scanner`).
2. **Memory Unit (The Kitchen Counter & Pantry):** Holds the recipe instructions and ingredients right beside the chefs so they can grab them instantly (`RAM` + permanent pantry `SSD/HDD`).
3. **Control Unit — CU (The Head Chef):** Does NOT chop onions personally; instead, reads the recipe line by line, calls out timing commands, and coordinates everyone's work so nothing collides!
4. **Arithmetic Logic Unit — ALU (The Line Cook):** Does the actual hands-on transformation — adding spices, comparing temperatures, and combining ingredients (`+, -, *, /, AND, OR, <, >`).
5. **Output Unit (The Serving Window):** Plates the finished meal in a human-friendly form (`Monitor, Printer, Speaker`).

Together, the **CU + ALU (+ fast Registers)** form the **CPU (Central Processing Unit)** — the brain of the computer.

## Block Diagram of Functional Units

```text
                       +-------------------------------------------+
                       |      CENTRAL PROCESSING UNIT (CPU)        |
                       |                                           |
                       |   +-----------------------------------+   |
                       |   |       Control Unit (CU)           |   |
                       |   |  (Fetch, Decode, Control Signals) |   |
                       |   +-----------------+-----------------+   |
                       |                     | Control Signals     |
                       |                     v                     |
+---------------+      |   +-----------------------------------+   |      +---------------+
|  Input Unit   |=====>|   |   Arithmetic Logic Unit (ALU)     |   |=====>|  Output Unit  |
| (Keyboard,    | Data |   |  (+,-,*,/ and AND,OR,NOT,Compare) |   | Data | (Monitor,     |
|  Mouse, Mic)  |      |   +-----------------+-----------------+   |      |  Printer)     |
+---------------+      |                     ^                     |      +---------------+
                       |                     | Data / Instructions |
                       |                     v                     |
                       |   +-----------------------------------+   |
                       |   |        Memory Unit (RAM)          |   |
                       |   |  (Primary RAM + Secondary Disk)   |   |
                       |   +-----------------------------------+   |
                       +-------------------------------------------+

  Legend:  =====> Data Flow       |-----> Control Flow (CU coordinates ALL units)
```

## Detailed Role of Each Functional Unit

1. **Input Unit:** Accepts raw data and instructions from the outside world and encodes them into binary signals the processor understands (e.g., keyboard, mouse, microphone, barcode scanner, touchscreen).
2. **Central Processing Unit (CPU):** Executes program instructions through the **Fetch–Decode–Execute** cycle using two core subunits (assisted by ultra-fast **Registers**):
   - **Arithmetic Logic Unit (ALU):** Performs all **arithmetic operations** (addition, subtraction, multiplication, division) and **logical/comparison operations** (`AND`, `OR`, `XOR`, `NOT`, `<`, `>`, `=`).
   - **Control Unit (CU):** Fetches instructions from memory, decodes opcodes, and sends synchronized timing/control signals to direct data flow between Input, Memory, ALU, and Output. Crucially, the CU **neither processes data nor stores user data itself** — it solely coordinates.
3. **Memory Unit (Storage):**
   - **Primary Memory (RAM / Cache):** Temporarily holds currently executing programs, input operands, and intermediate results for direct CPU access.
   - **Secondary Storage (SSD / HDD):** Stores operating systems, software, and user files permanently across power cycles.
4. **Output Unit:** Translates binary processing results back into human-readable visuals, text, sound, or printed pages (e.g., monitor, printer, projector, speakers).

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Draw the clean labeled block diagram showing **Input -> CPU (CU + ALU) <-> Memory -> Output** with both **data lines** and **control lines**, then describe each unit in 3–4 crisp sentences.
- **Classic MCQ Trap:** The **Control Unit (CU)** does **NOT** execute arithmetic calculations or permanently store files — it strictly generates **control & timing signals** to coordinate all other units.
