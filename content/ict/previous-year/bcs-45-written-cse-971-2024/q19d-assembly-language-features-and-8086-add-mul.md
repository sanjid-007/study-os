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
quickSummary: "1. Assembly language is a low-level, processor-specific language using human-readable mnemonics (MOV, ADD, MUL) and symbolic labels that an assembler translates nearly 1-to-1 into machine code.\n2. Key features: direct register/hardware control, high speed, compact size, symbolic names, and architecture dependency (non-portable).\n3. In Intel 8086 assembly, ADD AL, NUM2 stores the 8-bit sum in AL, while unsigned 8-bit MUL BL always multiplies AL * BL and places the 16-bit product in AX."
memoryHook: "Assembly is shouting 3-letter walkie-talkie codes directly to a factory robot's workbench: ADD leaves the sum in your right-hand cup (AL), while 8-bit MUL automatically pours AL * BL into a double-wide bowl (AX) so big products never spill."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine you own a factory with an ultra-fast robotic arm that picks up numbered metal blocks from storage bins, combines them at a workbench, and stores the results back into bins. How do you give orders to this robot?

**Scene 1 -- Three Ways to Command the Robot:**
- **Way 1 (Flipping Raw Electrical Switches):** You could open the robot's metal breaker box and flip sixteen tiny ON/OFF switches in a row (`ON-OFF-ON-ON-OFF-OFF-OFF-OFF...`) for every single move. The robot obeys instantly, yet one tiny switch mistake crashes the arm, and reading a page of 500 switch patterns drives any human crazy.
- **Way 2 (Writing a Polite Office Memo):** At the other extreme, you could write an everyday English memo to a floor manager: *"Please add Bin A and Bin B, then multiply them."* That memo is super easy for humans to read, and you could hand the exact same memo to a completely different brand of factory tomorrow. The catch is that the manager stands between you and the metal -- you cannot control individual gears, timers, or exact microsecond movements.
- **Way 3 (Walkie-Talkie 3-Letter Shorthand):** Now picture the sweet spot right next to the metal. You hold a walkie-talkie and bark crisp, memorable 3-letter action words directly at the robot's workbench: *"MOVE 10 into Cup A"*, *"ADD 5 into Cup A"*, *"MULTIPLY Cup A by Cup B"*. A lightning-fast translator clerk sits right beside the robot with a simple 1-to-1 lookup chart turning every 3-letter word directly into the exact switch pattern! Better still, the clerk lets you stick readable name tags (`FIRST_NUM`, `SECOND_NUM`, `TOTAL`, `PRODUCT`) onto storage bins instead of memorizing raw shelf numbers like Shelf #4092.

**Scene 2 -- The Superpowers and the One Big Catch:**
Because every 3-letter command maps directly onto one single robot action, your job runs at **maximum physical speed** with **zero wasted movements**, and you can reach every internal cup, warning lamp, and factory doorway directly. The one catch? Those 3-letter walkie-talkie codes are wired specifically for *this exact model* of robot. If you walk into a competitor's factory with a totally different robotic arm, your walkie-talkie script will not work without rewriting it for their model.

**Scene 3 -- Adding vs. Multiplying at the Workbench:**
Watch how our specific workbench adds and multiplies `10` and `5`. First, the robot cannot mash two warehouse bins directly against each other in mid-air -- it must bring at least one number onto its workbench cups!
- **To Add (`10 + 5`):** Pick up `10` from the `FIRST_NUM` bin into your small right-hand cup. Pour `5` from the `SECOND_NUM` bin right on top of it -- your small right-hand cup now holds `15`. Carry that `15` over to the `TOTAL` bin.
- **To Multiply (`10 * 5`):** Multiplication has a clever hardware safety rule! Even two small 1-cup numbers (like `200 * 200 = 40,000`) can multiply into a huge result that overflows a single small cup. So the robot's built-in multiplier ALWAYS reads the first number from the small right-hand cup (`10`), reads the second number from a neighbor cup (`5` -- never shouted raw without placing it in a cup or bin first!), and automatically drops the answer (`50`) into a **double-wide bowl** made of two joined cups so nothing ever spills over! Finally, the robot stores that double-wide bowl safely into the double-wide `PRODUCT` bin.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Flipping raw ON/OFF electrical switches | **Machine Language (1GL):** Raw binary opcodes (`10110000...`) executed directly by the CPU; unreadable and error-prone for humans. |
| Polite English memo portable to any factory | **High-Level Language (3GL):** Portable human-friendly languages (C, Python, Java) translated by compilers/interpreters. |
| Crisp 3-letter walkie-talkie codes (`MOVE`, `ADD`, `MUL`) | **Assembly Language (2GL) Mnemonics:** Symbolic low-level instructions (`MOV`, `ADD`, `MUL`) representing CPU machine instructions. |
| Translator clerk with a 1-to-1 lookup chart | **Assembler:** System translator (e.g., MASM, TASM, NASM) that converts assembly code into binary machine code nearly 1-to-1. |
| Friendly bin name tags (`FIRST_NUM`, `TOTAL`) | **Symbolic Operands & Labels:** Human-readable names for memory variables and jump targets instead of hardcoded hex addresses. |
| Codes wired specifically for one robot model | **Architecture / ISA Dependency:** Non-portable; Intel 8086 assembly will not run natively on an ARM or RISC-V CPU. |
| Small right-hand cup holding the first number | **Accumulator Low Byte (`AL`):** 8-bit register used as destination for `ADD` and the **mandatory implicit multiplicand** for 8-bit `MUL`. |
| Neighbor cup holding the second number | **General-Purpose Register (`BL`):** Holds the explicit multiplier operand for `MUL BL` (since 8086 `MUL` forbids immediate operands). |
| Double-wide bowl catching the multiplication result | **16-Bit Accumulator (`AX = AH:AL`):** Automatically receives the full 16-bit unsigned product of `AL * r/m8`. |
| Single-width bin vs. double-wide bin | **`DB` (Define Byte, 8-bit) vs. `DW` (Define Word, 16-bit):** Ensures `PROD` has 16 bits to hold products up to `255 * 255 = 65,025`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Definition & Features of Assembly Language

**Assembly language** is a **second-generation (2GL), low-level programming language** that represents a specific microprocessor's binary instruction set using short symbolic operation codes (**mnemonics** such as `MOV`, `ADD`, `SUB`, `MUL`, `JMP`) and symbolic memory labels. A translator program called an **Assembler** converts assembly source files into executable machine code.

#### Key Features of Assembly Language
1. **Human-Readable Mnemonics:** Replaces raw binary machine opcodes with intuitive symbolic abbreviations (`MOV`, `ADD`, `MUL`, `CMP`).
2. **Symbolic Labels & Variables:** Programmers name variables (`NUM1`, `SUM`) and jump targets (`LOOP_START`) instead of tracking raw hexadecimal addresses manually.
3. **Near 1-to-1 Machine Mapping:** Almost every assembly instruction assembles into one exact machine instruction, delivering maximum execution speed and tiny memory footprint.
4. **Hardware / ISA Dependent (Non-Portable):** Tied strictly to a specific processor family's Instruction Set Architecture (ISA) -- 8086 code cannot run unmodified on ARM or MIPS CPUs.
5. **Direct Hardware & Register Control:** Provides direct access to CPU registers, status flags, I/O ports, stack pointers, and hardware interrupts -- indispensable for bootloaders, device drivers, real-time firmware, and embedded systems.
6. **Assembler Directives & Pseudo-Ops:** Includes directives like `.MODEL`, `.DATA`, `.CODE`, `DB`, and `DW` to lay out memory segments and verify operand size/syntax errors at assembly time.

### Part 2: Intel 8086 Assembly Program (Add & Multiply Two Numbers)

Below is a complete, standard **Intel 8086 (MASM / TASM / EMU8086)** program that adds and multiplies two 8-bit unsigned numbers (`NUM1 = 10`, `NUM2 = 5`) and stores both results in memory:

```asm
.MODEL SMALL
.STACK 100H

.DATA
    NUM1    DB 10           ; First 8-bit unsigned integer (0AH)
    NUM2    DB 5            ; Second 8-bit unsigned integer (05H)
    SUM     DB ?            ; 8-bit storage for sum     (10 + 5 = 15 = 0FH)
    PROD    DW ?            ; 16-bit storage for product (10 * 5 = 50 = 0032H)

.CODE
MAIN PROC
    MOV AX, @DATA           ; Load segment address of .DATA into AX
    MOV DS, AX              ; Initialize DS (cannot move immediate directly into DS)

    ; --- Step 1: Addition (SUM = NUM1 + NUM2) ---
    MOV AL, NUM1            ; AL = 10 (0AH)
    ADD AL, NUM2            ; AL = AL + NUM2 = 10 + 5 = 15 (0FH)
    MOV SUM, AL             ; Store 8-bit sum (15) into memory variable SUM

    ; --- Step 2: Multiplication (PROD = NUM1 * NUM2) ---
    MOV AL, NUM1            ; AL = 10 (0AH) -- mandatory implicit multiplicand
    MOV BL, NUM2            ; BL = 5  (05H) -- explicit multiplier register
    MUL BL                  ; Unsigned AX = AL * BL = 10 * 5 = 50 (0032H)
    MOV PROD, AX            ; Store full 16-bit product (50) into memory PROD

    ; --- Step 3: Clean Program Exit to DOS ---
    MOV AH, 4CH             ; DOS function 4CH: terminate process
    INT 21H                 ; Invoke DOS software interrupt
MAIN ENDP
END MAIN
```

### Line-by-Line Register & Memory Dry Run

| Line | Instruction | `AL` | `BL` | `AX` (Full 16-Bit) | Memory / System Effect |
|---|---|---|---|---|---|
| 1 | `MOV AX, @DATA` | -- | -- | `DataSeg` | Loads `.DATA` base address into `AX` |
| 2 | `MOV DS, AX` | -- | -- | `DataSeg` | Points `DS` to `.DATA` so `NUM1`, `NUM2`, `SUM`, `PROD` resolve |
| 3 | `MOV AL, NUM1` | `0AH` (`10`) | `--` | `??0AH` | Reads `NUM1 = 10` from RAM into `AL` |
| 4 | `ADD AL, NUM2` | `0FH` (`15`) | `--` | `??0FH` | Computes `10 + 5 = 15` (`0FH`) inside `AL` |
| 5 | `MOV SUM, AL` | `0FH` (`15`) | `--` | `??0FH` | Writes **`SUM = 15` (`0FH`)** to RAM |
| 6 | `MOV AL, NUM1` | `0AH` (`10`) | `--` | `??0AH` | Reloads `NUM1 = 10` into `AL` (overwriting previous sum) |
| 7 | `MOV BL, NUM2` | `0AH` (`10`) | `05H` (`5`) | `??0AH` | Loads `NUM2 = 5` into `BL` |
| 8 | `MUL BL` | `32H` (`50`) | `05H` (`5`) | **`0032H` (`50`)** | Hardware unsigned multiply: `AX = AL * BL` (`AH=00H, AL=32H`) |
| 9 | `MOV PROD, AX` | `32H` (`50`) | `05H` (`5`) | `0032H` (`50`) | Writes **`PROD = 50` (`0032H`)** to RAM |
| 10 | `MOV AH, 4CH; INT 21H` | `32H` | `05H` | `4C32H` | Returns control cleanly to DOS |

*(16-Bit Extension Note: If `NUM1` and `NUM2` are 16-bit `DW` variables, load `AX` and `BX` and run `MUL BX` -- 8086 writes the 32-bit unsigned product across the register pair **`DX:AX`**, with the upper 16 bits in `DX` and lower 16 bits in `AX`.)*

### Why This Works & Why Not Other Approaches

- **Why We Reload `MOV AL, NUM1` Before `MUL BL`:** `ADD AL, NUM2` overwrote `AL` with the sum `15`. Reloading `NUM1` (`10`) ensures we multiply `10 * 5 = 50` rather than `15 * 5 = 75`!
- **Why Not Write `ADD NUM1, NUM2`?** Intel 8086 hardware forbids memory-to-memory arithmetic in a single instruction -- at least one operand MUST reside in a CPU register (`AL`).
- **Why Not Write `MUL 5`?** In 8086, `MUL` accepts only a register or memory operand (`r/m8` or `r/m16`), NEVER an immediate constant -- so we load `NUM2` into `BL` first.
- **Why Not Write `MOV DS, @DATA`?** 8086 lacks an instruction to load an immediate constant directly into a segment register (`DS`, `SS`, `ES`) -- routing through `AX` is mandatory.
- **Why Not Declare `PROD DB ?`?** Two 8-bit unsigned integers can multiply up to $255 \times 255 = 65{,}025$, which requires 16 bits (`DW`); storing into an 8-bit `DB` would silently chop off the upper byte `AH`!

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks (5 Marks = 1 + 1.5 + 2.5)
1. **Definition (1 Mark):** State clearly that Assembly is a 2GL low-level, architecture-specific language using mnemonics translated nearly 1-to-1 by an **Assembler**.
2. **Features (1.5 Marks):** Write **5–6 crisp bullet points** (mnemonics, symbolic labels, near 1-to-1 mapping/speed, direct hardware access, CPU dependency, assembler directives).
3. **8086 Program (2.5 Marks):** Write the clean `.DATA` / `.CODE` program with inline comments and a 3-line verification (`10 + 5 = 15`, `10 * 5 = 50`).

### High-Yield Exam Traps to Avoid
- **Trap #1 (Implicit Destination of `MUL`):** `MUL r/m8` ALWAYS multiplies `AL` and stores the 16-bit product in **`AX`**; `MUL r/m16` ALWAYS multiplies `AX` and stores the 32-bit product in **`DX:AX`**.
- **Trap #2 (`MUL` vs. `IMUL`):** `MUL` performs **unsigned** multiplication; **`IMUL`** performs **signed (2's complement)** multiplication.
- **Trap #3 (Forgetting `DS` Initialization):** Without `MOV AX, @DATA` followed by `MOV DS, AX`, referencing `NUM1` or `SUM` reads/writes the wrong segment in memory!
