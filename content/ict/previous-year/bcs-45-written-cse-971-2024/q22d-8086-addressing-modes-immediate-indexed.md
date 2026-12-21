---
id: bcs45-cse-q22d
title: Why Addressing Modes Are Required + Immediate & Indexed Addressing Modes in 8086
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Intel 8086 Addressing Modes -- Immediate & Indexed
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 18
hasErrata: false
inMistakeVault: false
quickSummary: "1. Addressing modes specify how a CPU locates instruction operands -- providing programming flexibility, shorter instruction size, fast register/constant access, array/table traversal, and program relocatability.\n2. Immediate Mode embeds the constant operand directly inside the instruction itself (e.g., MOV AX, 1234H; ADD AL, 05H) -- fast (zero data-memory reads), valid only as source, and illegal directly into segment registers.\n3. Indexed Mode computes the memory Effective Address by adding an optional displacement to index register SI or DI (EA = [SI or DI] + disp; e.g., MOV AL, [SI + 0400H]), ideal for stepping cleanly through arrays."
memoryHook: "Immediate mode hands the chef raw ingredients right inside the order slip (MOV AL, 25H); Indexed mode tells the courier 'start at building 0400H and walk SI apartments down the array' (MOV AL, [SI + 0400H])."
version: 1
tags:
  - intel-8086
  - addressing-modes
  - immediate-mode
  - indexed-mode
  - computer-architecture
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Why are addressing modes required in a microprocessor? Describe immediate addressing mode and indexed addressing mode with examples for the 8086 microprocessor.

## Story Analogy: Two Ways to Tell a Courier Where the Package Is

When a CPU executes an instruction like `MOV`, the **addressing mode** tells the processor *where to find the data*:

- **Immediate Addressing Mode = Handing the Cash Directly Inside the Note:** Instead of writing an address, you tape a literal `$50` bill straight onto the order slip (*"Load literal `25H` into `AL` right now!"* -> `MOV AL, 25H`). No trip to the warehouse needed!
- **Indexed Addressing Mode = Starting Point + Counter Offset:** Suppose a street (`DS`) has a row of 100 apartments starting at Door `0400H`, and your clipboard counter **`SI`** tracks which apartment you're visiting (`0, 1, 2, ...`). You tell the courier: *"Deliver to Door `0400H + SI`!"* (`MOV [SI + 0400H], AL`). Incrementing `SI` lets one single instruction walk cleanly across an entire array!

## Part 1: Why Addressing Modes Are Required in a Microprocessor

An **addressing mode** is the rule by which a CPU interprets the operand field of an instruction to compute the **Effective Address (EA)** or value of its operand. Microprocessors need multiple addressing modes for five core reasons:

1. **Programming Flexibility:** Allows instructions to access hardcoded constants, high-speed internal registers, fixed memory variables, or runtime-computed pointers effortlessly.
2. **Compact Code Size (Memory Density):** Embedding a full 20-bit physical address in every instruction wastes code memory. Register, indirect, and displacement modes shrink instruction byte length significantly.
3. **Efficient Data Structure Support:** Essential for indexing **arrays, strings, lookup tables, structures, and stacks** inside loops without rewriting instruction opcodes at runtime.
4. **Reduced Memory Access & Higher Speed:** Immediate and register addressing fetch operands with **zero extra data-memory bus cycles**, accelerating hot loops.
5. **Program Relocatability:** Relative, based, and indexed modes let programs run from any loaded memory segment without hardcoding absolute physical addresses.

## Part 2: Immediate Addressing Mode in Intel 8086

### Definition
In **Immediate Addressing Mode**, the actual 8-bit or 16-bit constant operand is stored **directly inside the instruction machine code**, immediately following the opcode byte(s). The CPU reads the data during the instruction fetch itself — **no data-memory read cycle is required**.

```text
Instruction in Memory (CS:IP):
+------------------+--------------------+
|   Opcode (MOV)   | Immediate Data 25H |  ---> Loaded straight into AL!
+------------------+--------------------+
```

### Intel 8086 Examples
- **`MOV AL, 25H`** — Loads 8-bit immediate constant `25H` directly into register `AL`.
- **`MOV BX, 1234H`** — Loads 16-bit immediate constant `1234H` directly into register `BX`.
- **`ADD CX, 000AH`** — Adds immediate value `10` (`000AH`) directly to `CX`.

### Key Rules for Immediate Mode in 8086
- Immediate data can **ONLY be the source operand** — never the destination (`MOV 25H, AL` is invalid).
- Immediate data **cannot be loaded directly into a Segment Register** (`MOV DS, 2000H` is **illegal** in 8086; always load into `AX` first, then `MOV DS, AX`).

## Part 3: Indexed Addressing Mode in Intel 8086

### Definition
In **Indexed Addressing Mode**, the memory operand's **Effective Address (EA)** (offset within the Data Segment `DS`) is computed by adding an **Index Register (`SI` — Source Index or `DI` — Destination Index)** to an optional **8-bit or 16-bit constant displacement** (array base offset):

$$\text{EA} = [\text{SI or DI}] + \text{Displacement (8-bit or 16-bit)}$$
$$\text{Physical Address} = (\text{DS} \times 16_{10}) + \text{EA}$$

*(When displacement $= 0$, e.g., `MOV AX, [SI]`, it reduces to Register Indirect mode using an index register.)*

```text
DS (Data Segment) = 2000H  --(<< 4)-->  20000H
Displacement      = 0400H             + 00400H
SI (Index Reg)    = 0010H             + 00010H
                                      --------
20-Bit Physical Address               = 20410H  ---> Read byte into AL!
```

### Intel 8086 Examples & Worked Physical Address Trace
- **`MOV AL, [SI + 0400H]`** (equivalently `MOV AL, 0400H[SI]` or `MOV AL, ARR[SI]`):
  - Suppose `DS = 2000H` and `SI = 0010H`.
  - $\text{EA} = 0010\text{H} + 0400\text{H} = 0410\text{H}$.
  - $\text{Physical Address} = (2000\text{H} \times 16) + 0410\text{H} = 20000\text{H} + 0410\text{H} = \mathbf{20410\text{H}}$.
  - Copies the byte stored at physical address `20410H` into `AL`.
- **`MOV [DI + 05H], BL`** — Stores `BL` at physical address $(\text{DS} \times 16) + \text{DI} + 05\text{H}$.
- **Why it shines for arrays:** Placing the array base address in displacement `ARR` and incrementing `SI` (`INC SI` for byte arrays, `ADD SI, 2` for 16-bit word arrays) traverses `ARR[0], ARR[1], ARR[2], ...` cleanly inside a loop!

### Quick Context: Where They Fit Among 8086 Data Addressing Modes

| Addressing Mode | Syntax Example | Effective Address (EA) |
|---|---|---|
| **Immediate** | `MOV AX, 1234H` | No EA (operand is inside instruction) |
| **Register** | `MOV AX, BX` | No EA (operand inside CPU register) |
| **Direct** | `MOV AX, [2000H]` | `EA = 2000H` |
| **Register Indirect** | `MOV AX, [BX]` | `EA = [BX]` |
| **Based** | `MOV AX, [BX + 10H]` | `EA = [BX] + 10H` (or `BP` using `SS`) |
| **Indexed** | `MOV AL, [SI + 0400H]` | `EA = [SI] + 0400H` (or `DI` using `DS`) |
| **Based-Indexed** | `MOV AX, [BX + SI + 04H]` | `EA = [BX] + [SI] + 04H` (ideal for 2-D arrays!) |

## Written Exam Angle (How to Score Full Marks)

- **Worth 6 marks (2 + 2 + 2):** Give 5 crisp bullet reasons for needing addressing modes, then define **Immediate Mode** (with 2 valid examples + segment-register restriction) and **Indexed Mode** (with the `EA = [SI/DI] + disp` formula + the worked `DS=2000H, SI=0010H -> 20410H` address calculation!).

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Which Registers Can Be Used in 8086 Memory Indexing?):** ONLY four 16-bit registers can sit inside square brackets `[...]` in 8086: **Base registers (`BX, BP`)** and **Index registers (`SI, DI`)**! Writing `MOV AL, [AX]` or `MOV AL, [CX]` is a syntax error in 8086!
- **MCQ Trap #2 (Default Segment Register Rule):** `[SI]`, `[DI]`, and `[BX]` default to **Data Segment (`DS`)**, whereas **`[BP]`** defaults to **Stack Segment (`SS`)**! (Exception: string destination instructions like `MOVSB`/`STOSB` use **`ES:DI`**!)
- **MCQ Trap #3 (`MOV DS, 2000H` Is Illegal):** Immediate operands can NEVER be moved directly into `CS, DS, SS, ES` in 8086 — always route through a general-purpose register (`MOV AX, 2000H; MOV DS, AX`).
