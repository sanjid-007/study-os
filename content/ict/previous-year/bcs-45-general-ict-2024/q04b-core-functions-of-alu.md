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
quickSummary: "The ALU (Arithmetic Logic Unit) is the CPU's combinational execution engine that performs four core categories of operations on binary inputs: Arithmetic (add, subtract via 2's complement, multiply, divide), Bitwise Logic (AND, OR, XOR, NOT), Bit-Shift/Rotate operations, and Comparisons.\nGuided by Control Unit opcode signals, it reads operands from CPU registers, writes results back to registers/accumulator, and updates Status Flags (Zero, Carry, Sign, Overflow) that drive branching decisions."
memoryHook: "If the Control Unit is the orchestra conductor waving a baton, the ALU is the workshop engine doing 4 jobs: Math (+,-,*,/), Logic (AND/OR/XOR/NOT), Shifting bits, and setting Flags (Z, C, S, V)!"
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Picture a lightning-fast accountant sitting inside the CPU with two inbox trays (`Input Registers A & B`), an instruction slip handed down by the boss (`Control Unit Opcode`), an outbox tray (`Result Register / Accumulator`), and four glowing warning bulbs (`Status Flags`):

- Boss hands a slip saying **`ADD`** $\to$ accountant adds Tray A + Tray B, puts the sum in the outbox, and turns on the **Overflow bulb** if the number didn't fit!
- Boss hands a slip saying **`COMPARE (A - B)`** $\to$ accountant checks whether Tray A equals Tray B and lights the **Zero (`Z`) bulb** so the next `if` statement knows whether to jump!

That combinational powerhouse — taking binary inputs + a control code and outputting a result + status flags — is the **ALU**.

## ALU Block Interface Diagram

```text
          Operand A (from Regs)    Operand B (from Regs)
                    \                  /
                     v                v
   Control Unit --> +------------------+
   (ALU Opcode)     |                  |---> Status Flags Register
                    |       ALU        |     (Zero, Carry, Sign, Overflow)
                    |                  |
                    +------------------+
                             |
                             v
                    Result (to Accumulator / Register File)
```

## Core Functions of the ALU

### 1. Arithmetic Operations
- **Addition:** Adds binary integers (and handles carry propagation across full adders).
- **Subtraction:** Implemented cleanly in hardware as addition using **2's complement** ($A - B = A + (\overline{B} + 1)$), letting the exact same adder circuitry handle both addition and subtraction.
- **Multiplication & Division:** Executed via shift-and-add / Booth's algorithm (multiplication) and restoring/non-restoring division circuits (or dedicated hardware multipliers/dividers in modern CPUs).
- **Increment / Decrement:** Fast $+1$ and $-1$ operations on operands.

### 2. Logical (Bitwise) Operations
- **`AND`, `OR`, `XOR`:** Operates bitwise across corresponding bit positions of two operands (used for bit masking, flag clearing/setting, parity, and cryptography).
- **`NOT` (1's Complement):** Inverts every bit (`0 -> 1`, `1 -> 0`).

### 3. Bit-Shift & Rotate Operations
- **Logical Shift Left/Right (`LSL` / `LSR`):** Shifts bits left or right filling vacated positions with `0` (fast unsigned multiply/divide by powers of 2).
- **Arithmetic Shift Right (`ASR`):** Preserves the sign bit (MSB) during signed division by powers of 2.
- **Rotate (`ROL` / `ROR`):** Wraps shifted-out bits around to the opposite end.

### 4. Comparison & Status Flag Generation
- Compares two operands (`==`, `!=`, `<`, `>`, `<=`, `>=`) internally by subtracting $A - B$ and setting **Status Flags** in the CPU Flags/PSW Register without necessarily saving the numeric difference:
  - **Zero Flag (`ZF`):** Set to `1` if the result is `0` ($A == B$).
  - **Carry Flag (`CF`):** Set to `1` on unsigned carry-out or borrow.
  - **Sign / Negative Flag (`SF`):** Mirrors the MSB of the result (`1` = negative in 2's complement).
  - **Overflow Flag (`OF`):** Set to `1` when a **signed** arithmetic operation exceeds the representable bit range (e.g., adding two large positives produces a negative sign bit).

### 5. Control Integration & Data-Path Execution
- Responds to **Control Unit (CU)** select signals specifying the exact operation and operand width (`8/16/32/64-bit`).
- Interfaces directly with ultra-fast **CPU Registers** via internal buses and supports **pipelining / SIMD parallelism** in modern processors for high throughput.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Draw the clean ALU input/output box (`A, B + Control Opcode -> ALU -> Result + Flags`), then structure your points into **Arithmetic, Logical, Shift/Rotate, Comparison/Flags**, and **Register/CU Data-Path Interaction**.
- **Classic MCQ Trap #1 (Combinational vs. Sequential):** The core ALU itself is a **combinational logic circuit** (it has no internal memory; outputs depend solely on current inputs) — temporary results are stored outside the ALU inside **Registers / Accumulator**.
- **Classic MCQ Trap #2 (Carry vs. Overflow):** **Carry Flag (`CF`)** detects **unsigned** overflow, whereas **Overflow Flag (`OF`)** detects **signed (2's complement)** overflow!
