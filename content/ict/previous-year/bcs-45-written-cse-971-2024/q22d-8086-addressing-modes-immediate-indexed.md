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
quickSummary: "1. Addressing modes define how a CPU locates operands -- delivering programming flexibility, compact instruction size, fast constant/register access, clean array traversal, and program relocatability.\n2. Immediate Mode embeds a constant directly inside the instruction (e.g., MOV AL, 25H; MOV BX, 1234H) -- zero extra data-memory reads, source-only, and illegal directly into segment registers.\n3. Indexed Mode computes memory Effective Address by adding SI or DI to an optional displacement (EA = [SI or DI] + disp; Physical = DS*16 + EA; e.g., MOV AL, [SI + 0400H]), ideal for stepping across arrays."
memoryHook: "In Farhana's catering kitchen, Immediate Mode staples a 25-gram sugar sachet straight onto the order slip (zero pantry trips), while Indexed Mode tells a helper to start at Locker 400 and walk forward by his mechanical clicker counter."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why One Single Way of Writing Orders Fails:** Imagine Farhana running a catering kitchen with hundreds of numbered storage lockers down a long hallway. If every kitchen order slip had to spell out the exact floor, corridor, and locker number for every pinch of salt, simple recipes would become huge, clumsy booklets. Helpers would waste half the day jogging down the corridor just for a spoonful of sugar, and moving the kitchen to another floor would break every old slip. Clearly, the kitchen needs different shorthand ways to tell a cook where an ingredient sits.

**Scene 2 -- Stapling the Ingredient Straight onto the Slip:** For a fixed amount -- "pour 25 grams of sugar right now" -- Farhana sends no runner to the hallway. She staples a tiny pre-measured 25-gram sugar sachet right onto the order slip so the cook pours it straight in with zero pantry trips. You can only take sugar *from* that stapled sachet, never pour soup back *into* a printed number. And house policy forbids stapling a slip straight onto the main floor sign; a manager must copy the new floor number onto his clipboard first.

**Scene 3 -- Walking Down a Row of Lockers:** Later, Farhana must inspect 50 lunchboxes lined up starting at Locker 400 on Floor 20. Writing 50 separate slips would be absurd. Instead, she gives her helper one reusable slip -- *"Go to Floor 20, start at Locker 400, and step forward by your hand clicker"* -- starting at 0. After each box, he clicks up by 1 and obeys the exact same slip again, walking cleanly through all 50 boxes.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Shorthand ways to tell a cook where an ingredient sits | **Addressing Modes** -- rules telling the CPU how to locate or compute an instruction's operand |
| Paper order slip read by the cook | **Machine Instruction** (opcode + operand specification fetched from code memory) |
| Pre-measured 25g sugar sachet stapled straight onto the slip | **Immediate Operand** (constant value embedded right inside the instruction bytes) |
| Zero trips down the storage hallway | **Zero Extra Data-Memory Bus Cycles** (operand arrives during instruction fetch itself) |
| Cannot pour soup back into a printed label | **Source-Only Restriction** (immediate constants can never be the destination operand) |
| Passing a new floor number through a manager's clipboard first | **Segment Register Load Rule** (8086 forbids `MOV DS, 2000H`; must route via `AX` first) |
| Floor 20 of the building | **Data Segment (`DS`)** shifted left by 4 bits ($\text{DS} \times 16_{10}$) to form the segment base |
| Starting at Locker 400 | **Constant Displacement** (8-bit or 16-bit fixed offset, e.g., `0400H`, marking an array's base) |
| Mechanical hand clicker starting at 0 and clicking up by 1 | **Index Register (`SI` or `DI`)** incremented in a loop (`INC SI` or `ADD SI, 2`) |
| Walking all 50 lunchboxes with one reusable slip | **Indexed Addressing Mode** (`MOV AL, [SI + 0400H]`) traversing an entire array with one instruction |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Why Addressing Modes Are Required in a Microprocessor

An **addressing mode** specifies the rule by which a processor interprets the operand field(s) of an instruction to obtain either the operand's value directly or its **Effective Address (EA)** in memory. Microprocessors require multiple addressing modes for five core reasons:

1. **Programming Flexibility:** Lets instructions seamlessly access hardcoded constants, high-speed internal registers, fixed global variables, or runtime-computed pointers.
2. **Compact Code Size (Instruction Density):** Encoding a full 20-bit physical address in every instruction bloats program size. Register, indirect, and short displacement modes keep instructions compact.
3. **Efficient Data Structure Support:** Enables loops to step cleanly across **arrays, strings, lookup tables, records, and stacks** without modifying instruction opcodes at runtime.
4. **Reduced Memory Traffic & Higher Speed:** Immediate and register modes supply operands with **zero extra data-memory read cycles**, dramatically speeding up tight loops.
5. **Program Relocatability:** Relative, based, and indexed addressing allow compiled code to execute cleanly from any loaded memory segment without hardcoding absolute physical addresses.

### Part B: Immediate Addressing Mode in Intel 8086

In **Immediate Addressing Mode**, the actual 8-bit or 16-bit constant operand is stored **directly inside the instruction machine code**, immediately following the opcode byte(s). The CPU retrieves the constant as part of the normal instruction fetch from `CS:IP` -- **no data-memory bus cycle is needed**.

```text
Instruction Stream in Code Segment (CS:IP):
+------------------+--------------------+
|   Opcode (MOV)   | Immediate Data 25H |  ---> Loaded directly into AL
+------------------+--------------------+
```

**Intel 8086 Examples:**
- `MOV AL, 25H` -- Copies the 8-bit constant `25H` directly into register `AL`.
- `MOV BX, 1234H` -- Copies the 16-bit constant `1234H` directly into register `BX`.
- `ADD CX, 000AH` -- Adds immediate decimal `10` (`000AH`) directly to `CX`.

**Mandatory 8086 Rules for Immediate Mode:**
- An immediate value can **only be the source operand**, never the destination (`MOV 25H, AL` is illegal).
- An immediate value **cannot be loaded directly into a Segment Register** (`CS, DS, SS, ES`). Thus `MOV DS, 2000H` is illegal; you must route it through a general-purpose register:
  ```asm
  MOV AX, 2000H
  MOV DS, AX
  ```

### Part C: Indexed Addressing Mode in Intel 8086

In **Indexed Addressing Mode**, the operand resides in memory, and its 16-bit **Effective Address (EA)** (offset inside the Data Segment `DS`) is computed by adding an **Index Register (`SI` -- Source Index or `DI` -- Destination Index)** to an optional **8-bit or 16-bit signed displacement**:

$$\text{EA} = [\text{SI or DI}] + \text{Displacement}$$

$$\text{Physical Address (20-bit)} = (\text{DS} \times 16_{10}) + \text{EA}$$

*(When the displacement is $0$, e.g., `MOV AX, [SI]`, it simplifies to Register Indirect mode using an index register.)*

```text
DS (Data Segment) = 2000H  --(shift left 4 bits)-->  20000H
Displacement      = 0400H                          + 00400H
SI (Index Reg)    = 0010H                          + 00010H
                                                   --------
20-Bit Physical Address                            = 20410H  ---> Read byte into AL
```

**Worked Physical Address Walkthrough:**
- **Instruction:** `MOV AL, [SI + 0400H]` *(also written `MOV AL, 0400H[SI]` or `MOV AL, ARR[SI]`)*
- **Given:** `DS = 2000H`, `SI = 0010H`.
- **Step 1 (Compute EA):** $\text{EA} = 0010\text{H} + 0400\text{H} = 0410\text{H}$.
- **Step 2 (Compute 20-bit Physical Address):**
  $$\text{PA} = (2000\text{H} \times 16_{10}) + 0410\text{H} = 20000\text{H} + 0410\text{H} = \mathbf{20410\text{H}}$$
- **Effect:** Reads the byte stored at physical address `20410H` and loads it into `AL`.
- **Second Example (Store):** `MOV [DI + 05H], BL` stores the byte in `BL` at $(\text{DS} \times 16_{10}) + \text{DI} + 05\text{H}$.
- **Array Loop Pattern:** Setting the array start offset as displacement `ARR` and executing `INC SI` (for byte arrays) or `ADD SI, 2` (for 16-bit word arrays) visits `ARR[0], ARR[1], ARR[2], ...` inside a single compact loop.

### Comparison: Where Immediate & Indexed Fit in 8086 Data Addressing Modes

| Addressing Mode | 8086 Syntax Example | Effective Address (EA) | Typical Use Case |
|---|---|---|---|
| **Immediate** | `MOV AX, 1234H` | None (inside instruction) | Initializing counters, constants, bitmasks |
| **Register** | `MOV AX, BX` | None (inside CPU register) | Fastest temporary arithmetic & moves |
| **Direct** | `MOV AX, [2000H]` | `EA = 2000H` | Accessing a single fixed global variable |
| **Register Indirect** | `MOV AX, [BX]` | `EA = [BX]` | Dereferencing a dynamic pointer |
| **Based** | `MOV AX, [BX + 10H]` | `EA = [BX] + 10H` (or `BP` in `SS`) | Accessing struct fields or stack frames |
| **Indexed** | `MOV AL, [SI + 0400H]` | `EA = [SI] + 0400H` (or `DI` in `DS`) | Stepping through 1-D arrays & strings |
| **Based-Indexed** | `MOV AX, [BX + SI + 04H]` | `EA = [BX] + [SI] + 04H` | Accessing 2-D arrays & tables inside structs |

### Why This Works & Why Not

- **Why multiple modes outperform a single absolute-address architecture:** Hardcoding full 20-bit addresses in every instruction bloats code, breaks relocation across segments, and forces slow memory reads even for tiny constants like `1` or `0`.
- **Why Immediate Mode cannot replace memory modes:** Because the constant is baked permanently into the read-only code stream (`CS:IP`), Immediate Mode cannot hold user inputs or changing runtime variables -- and 8086 omits direct immediate-to-segment-register opcodes to save opcode space since segment changes are infrequent.
- **Why Indexed Mode beats Direct Mode for arrays:** Direct Mode (`MOV AL, [0400H]`, `MOV AL, [0401H]`, ...) would require $N$ separate instructions for an $N$-element array; Indexed Mode decouples the fixed base (`0400H`) from the changing offset (`SI`/`DI`), letting one instruction process thousands of elements.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Why Required (2 marks):** Define *addressing mode* in 1 crisp sentence, then list 5 numbered reasons (flexibility, compact code, array/data-structure traversal, reduced memory accesses, relocatability).
2. **Immediate Mode (2 marks):** Give the definition, draw the 2-box `[Opcode | Immediate Data]` sketch, write 2 valid examples (`MOV AL, 25H`, `MOV BX, 1234H`), and note the two 8086 restrictions (source-only; cannot load segment registers directly).
3. **Indexed Mode (2 marks):** State $\text{EA} = [\text{SI or DI}] + \text{Displacement}$ and $\text{PA} = (\text{DS} \times 16_{10}) + \text{EA}$, then show the complete numeric walkthrough (`MOV AL, [SI + 0400H]` with `DS = 2000H`, `SI = 0010H` -> `20410H`).

### High-Yield Exam Traps
- **Trap 1 -- Illegal Registers Inside `[...]`:** In 8086, ONLY four 16-bit registers may appear inside memory brackets: **Base registers (`BX`, `BP`)** and **Index registers (`SI`, `DI`)**. Writing `MOV AL, [AX]` or `MOV AL, [CX]` is a syntax error.
- **Trap 2 -- Default Segment Register Rule:** `[SI]`, `[DI]`, and `[BX]` default to **Data Segment (`DS`)**, whereas **`[BP]`** defaults to **Stack Segment (`SS`)**. *(Special case: string destination operations like `MOVSB`/`STOSB` pair `DI` with Extra Segment **`ES:DI`**.)*
- **Trap 3 -- `MOV DS, 2000H` Is Always Invalid:** Never move an immediate constant straight into `CS`, `DS`, `SS`, or `ES`; always load a general-purpose register (`AX`) first, then copy to the segment register.
