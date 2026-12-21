---
id: bcs45-cse-q19d
title: Assembly Language Features & 8086 Program to Add and Multiply Two Numbers
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Assembly Language Fundamentals & Intel 8086 Arithmetic Programming
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Assembly language is a low-level, architecture-specific language using human-readable mnemonics (MOV, ADD, MUL) and symbolic labels that map nearly 1-to-1 to CPU machine code via an assembler.\n2. Key features: direct register/hardware control, high speed, compact footprint, symbolic operands, and CPU dependency (non-portable).\n3. In 8086 assembly, ADD AL, NUM2 stores the 8-bit sum in AL, while unsigned MUL BL multiplies AL * BL and places the 16-bit product in AX."
memoryHook: "Assembly is shouting 3-letter walkie-talkie mnemonics straight at the CPU hardware: ADD puts the sum in the destination register, while 8-bit MUL always multiplies AL and drops the 16-bit product in AX."
version: 1
tags:
  - assembly-language
  - intel-8086
  - computer-architecture
  - microprocessors
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What is assembly language? Write its features. Write a program in assembly language to add and multiply two numbers.

## Story Analogy: Commanding a Factory Robot Directly

Imagine controlling a high-speed robotic arm in a factory:

- **Machine language (`10110000 00001010`)** is flipping raw binary circuit-breaker switches by hand — error-prone and exhausting.
- **High-level language (`sum = a + b`)** is handing a polite memo to a manager who decides how the robot moves — easy for humans, slightly further from raw metal.
- **Assembly language (`MOV AL, 10; ADD AL, 5`)** is shouting crisp 3-letter **walkie-talkie commands (mnemonics)** directly to the robot's controller. An **Assembler** converts each walkie-talkie command virtually **1-to-1** into the robot's binary switch pattern, giving you total hardware control and blistering speed.

## Part 1: Definition & Features of Assembly Language

**Assembly language** is a **second-generation (2GL), low-level programming language** that represents a specific processor's binary machine instructions using symbolic operation codes (**mnemonics** like `MOV`, `ADD`, `MUL`, `JMP`) and symbolic memory labels. A system program called an **Assembler** translates assembly source code into executable machine code.

### Key Features of Assembly Language

1. **Human-Readable Mnemonics:** Replaces opaque binary opcodes with short symbolic instructions (`MOV`, `ADD`, `SUB`, `MUL`, `CMP`).
2. **Symbolic Operands & Labels:** Allows naming memory variables (`NUM1`, `SUM`) and jump targets (`LOOP_START`) instead of hardcoding raw hexadecimal addresses.
3. **Near 1-to-1 Machine Mapping:** Almost every assembly instruction translates directly to a single machine instruction, yielding ultra-fast execution and minimal memory size.
4. **Hardware & Architecture Dependent:** Tied closely to a specific CPU's instruction set architecture (ISA) — an Intel 8086 program will not run natively on an ARM processor.
5. **Direct Hardware & Register Control:** Grants unrestricted access to CPU registers, status flags, interrupts, and I/O ports — essential for bootloaders, device drivers, firmware, and embedded real-time systems.
6. **Assembler Directives & Error Reporting:** Supports pseudo-ops (`.DATA`, `.CODE`, `DB`, `DW`) for declaring data in decimal/hex/binary and catches syntax or operand-mismatch errors during assembly.

## Part 2: Intel 8086 Assembly Program to Add and Multiply Two Numbers

Below is a complete, standard **Intel 8086 (MASM/TASM/EMU8086)** program that adds and multiplies two 8-bit unsigned numbers (`NUM1 = 10`, `NUM2 = 5`) and stores both results in memory:

```asm
.MODEL SMALL
.STACK 100H

.DATA
    NUM1    DB 10           ; First 8-bit unsigned number (10)
    NUM2    DB 5            ; Second 8-bit unsigned number (5)
    SUM     DB ?            ; Holds 8-bit sum  (10 + 5 = 15 = 0FH)
    PROD    DW ?            ; Holds 16-bit product (10 * 5 = 50 = 0032H)

.CODE
MAIN PROC
    MOV AX, @DATA           ; Load data segment address into AX
    MOV DS, AX              ; Initialize DS (cannot load immediate directly into DS)

    ; --- Addition: SUM = NUM1 + NUM2 ---
    MOV AL, NUM1            ; AL = 10 (0AH)
    ADD AL, NUM2            ; AL = AL + 5 = 15 (0FH)
    MOV SUM, AL             ; Store sum (15) into memory variable SUM

    ; --- Multiplication: PROD = NUM1 * NUM2 ---
    MOV AL, NUM1            ; AL = 10 (implicit multiplicand for 8-bit MUL)
    MOV BL, NUM2            ; BL = 5  (multiplier operand)
    MUL BL                  ; AX = AL * BL = 10 * 5 = 50 (0032H)
    MOV PROD, AX            ; Store 16-bit product (50) into memory variable PROD

    ; --- Terminate program and return control to DOS ---
    MOV AH, 4CH             ; DOS function 4CH: exit program
    INT 21H                 ; Invoke DOS interrupt
MAIN ENDP
END MAIN
```

### Register Execution Trace

| Step | Instruction | `AL` | `BL` | `AX` | Memory Updated |
|---|---|---|---|---|---|
| 1 | `MOV AL, NUM1` | `0AH` (`10`) | `--` | `--` | -- |
| 2 | `ADD AL, NUM2` | `0FH` (`15`) | `--` | `--` | -- |
| 3 | `MOV SUM, AL` | `0FH` (`15`) | `--` | `--` | `SUM = 15` (`0FH`) |
| 4 | `MOV AL, NUM1` | `0AH` (`10`) | `--` | `--` | -- |
| 5 | `MOV BL, NUM2` | `0AH` (`10`) | `05H` (`5`) | `--` | -- |
| 6 | `MUL BL` | `32H` (`50`) | `05H` (`5`) | `0032H` (`50`) | -- |
| 7 | `MOV PROD, AX` | `32H` (`50`) | `05H` (`5`) | `0032H` (`50`) | `PROD = 50` (`0032H`) |

*(Note: If multiplying two 16-bit numbers `DW`, load `AX` and `BX` and run `MUL BX` — 8086 stores the 32-bit product across `DX:AX`, with the upper 16 bits in `DX` and lower 16 bits in `AX`.)*

## Written Exam Angle (How to Score Full Marks)

- **Structure for 5 marks:** 2-line definition (1 mark) + 4–5 crisp feature bullets (1.5 marks) + clean `.DATA` / `.CODE` 8086 assembly program with inline comments (2.5 marks).
- **Double-check 8086 operand rules:** Never write `ADD NUM1, NUM2` (8086 forbids memory-to-memory operations) and never write `MUL 5` (8086 `MUL` cannot take an immediate operand — load `5` into `BL` first!).

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Implicit Destination of `MUL`):** In 8086, `MUL r/m8` ALWAYS multiplies `AL` and writes the 16-bit product to **`AX`**; `MUL r/m16` ALWAYS multiplies `AX` and writes the 32-bit product to **`DX:AX`**.
- **MCQ Trap #2 (`MUL` vs. `IMUL`):** `MUL` performs **unsigned** multiplication, while `IMUL` performs **signed** (2's complement) multiplication.
- **MCQ Trap #3 (Why `PROD` is `DW`, not `DB`):** Multiplying two 8-bit numbers can yield up to $255 \times 255 = 65025$, which needs **16 bits (`DW`)** so no upper byte is truncated.
