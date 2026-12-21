---
id: bcs45-gen-ict-q04b
title: Core Functions of the Arithmetic Logic Unit (ALU)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: CPU Internals & ALU Operations
itemType: written
category: previous-year
examSlug: bcs-45-general-ict-2024
examInstitute: 45th BCS General (BPSC)
examPost: Written ICT
examYear: 2024
examAuthority: BPSC
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. The ALU (Arithmetic Logic Unit) is the CPU's stateless combinational engine that executes four core classes of binary operations: Arithmetic (+, -, *, / via 2's complement), Bitwise Logic (AND, OR, XOR, NOT), Bit-Shift/Rotate, and Comparisons.\n2. Controlled by Control Unit opcodes, it takes operands from CPU Registers, outputs results to the Accumulator/Register File, and updates Status Flags (Zero, Carry, Sign, Overflow) that drive conditional branching.\n3. Key distinctions: the ALU itself has no internal storage (registers hold data), Carry Flag (CF) flags unsigned overflow, and Overflow Flag (OF) flags signed 2's-complement overflow."
memoryHook: "Inside the accounting workshop, the stateless calculator clerk takes two helper trays and a supervisor's card, handles 4 jobs (Math, Switch Logic, Bead Sliding, and Comparing), and flashes 4 corner lamps (Zero, Carry, Negative, Too-Big)!"
version: 2
tags:
  - computer-architecture
  - alu
  - cpu
  - flags-register
  - twos-complement
  - bcs-45-general
  - bpsc
  - written
---

## Problem Statement

What are the **core functions of the Arithmetic Logic Unit (ALU)** in a computer processor?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Stateless Calculator Desk:** Inside a busy accounting hall sits a lightning-fast clerk behind a bare wooden desk with **no storage drawers** of its own. Two helper trays above hold today's pair of numbers, a supervisor overhead flashes colored job cards, an output tray below catches finished answers, and four small corner lamps sit labeled **Zero**, **Carry**, **Negative**, and **Too-Big**.

**Scene 2 — Four Jobs on Instant Demand:** Whenever the supervisor holds up a card, the clerk completes one of four tasks immediately. On an arithmetic card, he adds, subtracts (cleverly flipping digits and adding one so the same adding frame handles subtraction without a second machine!), multiplies, or divides the two tray figures. On a switch-logic card, he compares rows of on/off switches side by side — leaving switches on where both match, where either is on, where only one is on, or flipping every switch upside down. On a sliding card, he slides columns of beads left or right to double or halve figures in one motion.

**Scene 3 — Signal Lamps and Why the Clerk Never Plans:** Whenever the supervisor must choose between Path A and Path B, she asks the clerk to subtract Tray B from Tray A and check the four corner lamps. If **Zero** glows, both numbers matched; if **Too-Big** flashes, a signed total burst past the ledger limit! Keeping the clerk stateless — never planning page order or hoarding accounts in desk drawers — lets him compute at blinding speed while the supervisor orchestrates sequence and the trays hold every figure.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Stateless wooden desk with no storage drawers of its own | **Combinational Logic Circuit (ALU)** — output depends purely on current inputs; the ALU stores nothing internally. |
| Two helper trays above the desk & output tray below | **CPU Input Registers (Operands A & B) and Accumulator / Register File** — fast flip-flop storage feeding operands into and capturing results out of the ALU. |
| Supervisor holding up colored job cards | **Control Unit (CU) & ALU Opcode / Select Lines** — signals telling the ALU exactly which operation to perform this cycle. |
| Flipping digits and adding one so one adding frame handles subtraction | **2's Complement Subtraction** ($A - B = A + (\overline{B} + 1)$) — reuses binary full-adder hardware for both addition and subtraction. |
| Comparing rows of on/off switches side by side | **Bitwise Logical Operations (`AND`, `OR`, `XOR`, `NOT`)** — bit masking, flag manipulation, parity, and logic evaluation. |
| Sliding every column of beads left or right to double or halve | **Bit-Shift & Rotate Operations (`LSL`, `LSR`, `ASR`, `ROL`, `ROR`)** — rapid multiplication/division by powers of $2$ and bit alignment. |
| Four corner lamps (**Zero, Carry, Negative, Too-Big**) guiding Path A vs. Path B | **Status Flags Register / PSW (`ZF`, `CF`, `SF`, `OF`)** — condition bits set by ALU results so the Control Unit executes `if / while` conditional branches. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### ALU Hardware Interface Diagram

```text
          Operand A (from Register)    Operand B (from Register)
                      \                    /
                       v                  v
  Control Unit ---> +------------------------+
  (ALU Opcode /     |                        |---> Status Flags Register
   Select Lines)    |          ALU           |     [ZF | CF | SF | OF]
                    | (Combinational Logic)  |
                    +------------------------+
                                |
                                v
                   Result (to Accumulator / Register File)
```

### Five Core Functions of the ALU

1. **Arithmetic Operations:**
   - **Binary Addition:** Uses cascaded **Full Adders** (ripple-carry or fast carry-lookahead adders) to sum binary integers.
   - **Binary Subtraction via 2's Complement:** Computes $A - B$ as $A + (\overline{B} + 1)$, allowing the same adder circuitry to handle both signed addition and subtraction cleanly.
   - **Multiplication & Division:** Performed via shift-and-add / Booth's algorithm and restoring/non-restoring division (or dedicated hardware multiplier/divider units in modern CPUs).
   - **Increment / Decrement:** Fast $+1$ and $-1$ operations (e.g., loop counters and address pointers).
2. **Logical (Bitwise) Operations:**
   - **`AND`:** Outputs `1` only if both corresponding input bits are `1` (used for **bit masking** — extracting or clearing chosen bits).
   - **`OR`:** Outputs `1` if either input bit is `1` (used for **setting** specific control bits to `1`).
   - **`XOR`:** Outputs `1` when input bits differ (used for **toggling** bits, parity checks, and cryptography).
   - **`NOT` (1's Complement):** Flips every bit (`0 -> 1`, `1 -> 0`).
3. **Bit-Shift & Rotate Operations:**
   - **Logical Shift Left (`LSL`) / Right (`LSR`):** Shifts bits left or right filling empty spots with `0` (fast unsigned multiply/divide by $2^k$).
   - **Arithmetic Shift Right (`ASR`):** Preserves the sign bit (MSB) so negative 2's-complement numbers stay negative when divided by powers of $2$.
   - **Rotate Left / Right (`ROL` / `ROR`):** Wraps shifted-out bits back into the opposite end without losing any bits.
4. **Comparison & Status Flag Generation:**
   - Evaluates relational tests (`==`, `!=`, `<`, `>`, `<=`, `>=`) internally by subtracting $A - B$ and updating the CPU **Flags / Program Status Word (PSW)** register:
     - **Zero Flag (`ZF`):** `1` if the ALU output is all zeros ($A == B$).
     - **Carry Flag (`CF`):** `1` on an **unsigned** carry-out (addition) or borrow (subtraction).
     - **Sign Flag (`SF`):** Copies the MSB of the result (`1` means negative in 2's complement).
     - **Overflow Flag (`OF`):** `1` when a **signed** 2's-complement result exceeds the representable range (e.g., adding two positive numbers yields a negative sign bit).
5. **Control-Unit & Data-Path Execution Integration:**
   - Operates directly under **Control Unit (CU)** select lines over high-speed internal CPU buses for `8/16/32/64-bit` word widths, and scales via **pipelining** and **SIMD** parallel lanes in modern processors.

### Concrete 4-Bit Binary Worked Trace

Trace four core ALU instructions on 4-bit binary operands (where signed 4-bit range is $-8$ to $+7$, and unsigned range is $0$ to $15$):

| Operation | Binary Calculation | 4-Bit Result | Key Status Flags Set |
|---|---|---|---|
| **Compare (`6 - 6`) via 2's Comp.** | `0110 + (~0110 + 1) = 0110 + 1010 = (1)0000` | `0000` (`0`) | **`ZF = 1`** (proves $A == B$ -> branch taken!), `SF = 0`, `OF = 0` |
| **Signed Overflow (`+5 + +4`)** | `0101 + 0100 = 1001` (MSB flipped to `1` = `-7`!) | `1001` | **`OF = 1`** (signed $+9 > +7$ overflowed!), `CF = 0`, `SF = 1` |
| **Bitwise `AND` Masking** | `1101 AND 0011` (keep lower 2 bits) | `0001` | `ZF = 0`, `SF = 0` |
| **Logical Shift Left (`3 << 1`)** | `0011 << 1` (vacated LSB gets `0`) | `0110` (`6`) | Fast multiply by $2$ in 1 clock cycle! |

### Why This Works & Why Not

- **Why keeping the ALU combinational (stateless) with 2's complement works:** Having no internal flip-flop state minimizes gate propagation delay so instructions finish inside a single clock cycle, while 2's complement lets one compact adder circuit execute addition, subtraction, and relational comparisons simply by inverting `B` and feeding `Carry-In = 1`.
- **Why naive alternatives fail:**
  - *Building separate circuits for Add, Subtract, Compare, and Multiply-by-2:* Wastes silicon area, power, and heat compared to reusing a 2's-complement adder + barrel shifter.
  - *Making the ALU decide program flow (merging CU into ALU):* Breaks clean instruction pipelining — separating the decision-maker (CU reading Flags) from the pure calculator (ALU setting Flags) enables superscalar execution and parallel ALU units.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Blueprint:**
  1. Draw the clean **ALU Interface Box** (`Operand A, Operand B + CU Opcode -> ALU -> Result + Flags [ZF, CF, SF, OF]`).
  2. Organize the explanation into **5 clear subsections**: **Arithmetic (mention 2's complement), Bitwise Logic, Shift/Rotate, Comparison & Status Flags, and CU/Register Data-Path Integration**.
  3. Include one tiny 4-bit worked binary example (such as `6 - 6 = 0` setting `ZF = 1`, or `LSL` multiplying by 2) to earn effortless top marks.
- **Common Exam Traps:**
  - **Trap 1 — Combinational vs. Sequential Circuit:** The core ALU is a **combinational circuit** (no internal memory); temporary operands and results live outside the ALU in **CPU Registers / Accumulator**.
  - **Trap 2 — Carry Flag (`CF`) vs. Overflow Flag (`OF`):** **`CF`** detects **unsigned** arithmetic overflow/borrow, whereas **`OF`** detects **signed (2's complement)** overflow! Notice in `+5 + +4 = 1001` above: `CF = 0`, yet `OF = 1`!
  - **Trap 3 — Logical Right Shift vs. Arithmetic Right Shift:** **`LSR`** always inserts `0` at the left (for unsigned numbers), whereas **`ASR`** copies the sign bit (MSB) to preserve negative signs during signed division by 2.
