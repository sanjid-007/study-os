---
id: ntrca18-at-2024-q3
title: Arithmetic Logic Unit (ALU) -- Definition, Architecture & Working Mechanism With Diagram
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Arithmetic Logic Unit (ALU)
itemType: written
category: previous-year
examSlug: ntrca-18-asst-teacher-ict-2024
examInstitute: 18th NTRCA
examPost: Assistant Teacher (ICT)
examYear: 2024
examDate: "2024-07-12"
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. The ALU (Arithmetic Logic Unit) is the digital combinational circuit inside the CPU that executes all arithmetic operations (+, -, *, /), bitwise logical operations (AND, OR, NOT, XOR), comparisons (<, ==, >), and bit shifts.\n2. It receives input operands from Registers/Accumulator, takes an operation-select signal (Opcode) from the Control Unit (CU), outputs the computed result back to the Accumulator/Result Register, and updates the Status/Flag Register (Zero, Carry, Sign, Overflow).\n3. Internally, the ALU uses adders (Ripple/Carry-Lookahead), logic gates, shifters, and a multiplexer that selects the requested operation."
memoryHook: "The ALU is a factory workshop's smart calculator bench: two trays drop in numbers (Operands), the supervisor flips a dial to pick '+' or 'Compare' (Control Signal), the answer slides onto the output tray (Accumulator), and warning lights blink if the answer is zero or spilled over (Status Flags)."
version: 1
tags:
  - alu
  - cpu
  - control-unit
  - status-flags
  - computer-architecture
  - ntrca
  - written
---

## Problem Statement

What is an **ALU (Arithmetic Logic Unit)**? Describe its **working mechanism** with a clearly labeled block diagram.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Inside a Precision Accounting Desk.**
Imagine an automated bank clerk sitting at a tiny high-speed calculation desk. The clerk does NOT decide which customer walks in next — that's the floor manager's job. The clerk does NOT walk down to the basement archive either. The clerk has one razor-sharp specialty: **performing math and yes/no checks at lightning speed**!

**Scene 2: How Every Single Calculation Happens at the Desk.**
On the clerk's desk sit four neat trays and a row of colored indicator bulbs:
1. **Two Input Trays (`Tray A` and `Tray B`):** Hold the two numbers that need to be worked on right now (for example, `Account Balance = 5000` and `Withdrawal = 5000`).
2. **The Manager's Dial:** The floor manager turns a dial pointing to a specific job: *Add, Subtract, Multiply, Compare, or Check Match*. Here, the manager sets the dial to **Subtract**.
3. **The Output Tray:** The clerk immediately calculates `5000 - 5000 = 0` and places **`0`** in the Output Tray so it can be written back to the customer's ledger.
4. **The Warning Bulbs:** Because the answer came out exact zero, the clerk flips ON the **`ZERO` light**! If the customer had tried withdrawing `6000`, the **`NEGATIVE` light** would flash instead. Now the floor manager can simply glance at those colored lights to decide *"Should we approve or block the transaction?"*

**Scene 3: That Desk Is the ALU Inside Every CPU.**
Every game frame, spreadsheet formula, and `if (marks >= 40)` decision in your computer passes through that exact tiny electronic bench inside the CPU — the **Arithmetic Logic Unit (ALU)**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| High-speed math & yes/no checking desk inside the bank | **ALU (Arithmetic Logic Unit):** Combinational digital circuit inside the CPU that performs all arithmetic and logical operations |
| Floor manager turning the operation dial | **Control Unit (CU) & Operation Select Signal (`Opcode`):** Decodes instructions and tells the ALU *which* operation to execute |
| Two Input Trays (`Tray A` and `Tray B`) | **Operand Input Registers (e.g., Accumulator `A` & Temporary Register `B`):** Supply the binary operands directly to the ALU |
| Output Tray holding the answer | **Result / Accumulator Register:** Stores the computed output before moving it to another register or RAM |
| Row of colored warning bulbs (`ZERO`, `NEGATIVE`, `OVERFLOW`) | **Status / Flag Register (`Z`, `C`, `S`, `O`, `P`):** Records conditions of the latest result so the CU can execute conditional branches (`if`/`while`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition

The **ALU (Arithmetic Logic Unit)** is the core computational subsystem of a **Central Processing Unit (CPU)** responsible for executing all **arithmetic calculations**, **bitwise logical operations**, **relational comparisons**, and **bit-shifting operations** on binary data under the direction of the **Control Unit (CU)**.

### Labeled Working Block Diagram of an ALU

```text
           Operand A (from Accumulator / Register)     Operand B (from Register / Memory Bus)
                          |                                           |
                          v                                           v
         +----------------+-------------------------------------------+----------------+
         |                                    ALU                                      |
         |   +-------------------+    +-------------------+    +-------------------+   |
Control  |   |  Arithmetic Unit  |    |    Logic Unit     |    |   Shifter Unit    |   |
Unit  ------>| (Add, Sub, Mul,   |    | (AND, OR, NOT,    |    | (Shift Left/Right,|   |
(Opcode) |   |  Div, Inc, Dec)   |    |  XOR, Compare)    |    |  Rotate)          |   |
         |   +---------+---------+    +---------+---------+    +---------+---------+   |
         |             |                        |                        |             |
         |             +------------+-----------+------------+-----------+             |
         |                          |                        |                         |
         |                          v                        |                         |
         |             +-------------------------+           |                         |
         |             |   Output Multiplexer    |           |                         |
         |             |  (Selects active unit)  |           |                         |
         |             +------------+------------+           |                         |
         +--------------------------|------------------------|-------------------------+
                                    |                        |
                                    v                        v
                          +-------------------+    +-------------------+
                          |   Result Output   |    | Status / Flag Reg |
                          | (To Accumulator / |    | (Z, C, S, O, P)   |
                          |  Register / RAM)  |    +-------------------+
                          +-------------------+
```

### Core Categories of Operations Executed by the ALU

1. **Arithmetic Operations:** Addition (`+`), Subtraction (`-`, via 2's complement addition), Multiplication (`*`), Division (`/`), Increment (`+1`), and Decrement (`-1`).
2. **Logical (Bitwise) Operations:** `AND`, `OR`, `NOT`, `XOR`, `NAND`, `NOR` — used for bit masking, clearing/setting flags, and cryptography.
3. **Comparison / Relational Operations:** Tests `A == B`, `A > B`, `A < B`, `A != B` (internally performed by computing `A - B` and checking the **Zero (`Z`)** and **Sign (`S`)** flags without always saving the difference!).
4. **Bit-Shift & Rotate Operations:** Logical/Arithmetic Shift Left (fast multiplication by $2^k$), Shift Right (fast division by $2^k$), and Rotate bits.

### Step-by-Step Working Mechanism (Concrete Trace: `CMP R1, R2` or `SUB 12, 12`)

1. **Fetch & Decode (CU):** The Control Unit fetches the instruction (e.g., `SUB R1, R2`), decodes it, and sends the `SUB` control code (`Opcode`) to the ALU's internal multiplexer.
2. **Load Operands:** Values `R1 = 12` (`00001100`) and `R2 = 12` (`00001100`) are routed onto the ALU's `Input A` and `Input B` buses.
3. **Execute Operation:** The Arithmetic Unit computes $12 + (-12)$ using 2's complement full adders: `00001100 + 11110100 = (1) 00000000`.
4. **Update Status Flags:**
   - **Zero Flag (`Z`) = `1`** (because result is `0`)
   - **Sign Flag (`S`) = `0`** (MSB is `0`, non-negative)
   - **Carry Flag (`C`) = `1`** (carry-out from MSB)
   - **Overflow Flag (`O`) = `0`** (no signed wrap-around)
5. **Write Back Result:** The output `00000000` is routed from the ALU output bus to the destination register (or Accumulator), and the CU reads `Z = 1` to execute the next conditional jump (`JZ` / `if (a == b)`).

### Why This Works & Why Not

- **Why the ALU does NOT store permanent data itself:** The ALU is a **combinational** (stateless) circuit built from adders, logic gates, and multiplexers. Keeping it stateless lets signals ripple through at gigahertz speeds, while separate **Registers** outside the ALU latch inputs and outputs cleanly on each clock edge.
- **Why Status Flags are essential for programming:** Without the Status/Flag register (`Z`, `S`, `C`, `O`), a CPU could do math like a dumb pocket calculator, *but could NEVER run an `if`, `else`, `while`, or `for` loop!* Every branch decision in software relies on flags set by the ALU!
- **Why subtraction uses the same Adder circuit:** By inverting `B` and feeding `Carry-in = 1` (2's complement), the exact same hardware adder computes both `A + B` and `A - B`, cutting transistor count and chip area in half!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Define ALU cleanly** (expand **Arithmetic Logic Unit** and identify it as the computational core inside the CPU).
2. **Draw the labeled block diagram** showing **Operand A & B inputs**, **Control Unit signal input**, internal **Arithmetic + Logic + Shifter blocks**, **Result/Accumulator output**, and **Status/Flag Register output**.
3. **Explain the 4 operation groups** (Arithmetic, Logical, Comparison, Bit-Shift) and walk through the **5-step working cycle** (CU command -> Operand load -> Compute -> Flag update -> Write-back).
4. **List key status flags** (`Zero`, `Carry`, `Sign`, `Overflow`, `Parity`) to stand out on a 10-mark question!

### High-Yield Exam Traps
1. **Confusing ALU with Control Unit (CU):** The **CU** fetches, decodes, and directs signals like a traffic police officer — it NEVER does math. The **ALU** performs the actual math and logic!
2. **Forgetting Status Flags in the Diagram:** Many students draw only `Inputs -> ALU -> Output`. Including the **Control Signal input** and **Status/Flag Register output** is what separates a 10/10 diagram from a 6/10 diagram!
3. **Thinking ALU Only Does Arithmetic:** Remember all four roles: **Arithmetic**, **Bitwise Logic**, **Comparisons**, and **Bit Shifting**.
