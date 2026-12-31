---
id: titas-2024-q1c
title: RISC vs. CISC Computer Architecture -- Fill in the Gaps & Core Comparison
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: RISC vs. CISC Architecture
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Exact Fill-in-the-Gaps Answers: (i) Pipelining is less efficient due to instruction complexity and variability -> CISC; (ii) Emphasis on hardware simplicity and efficiency -> RISC; (iii) Complex decoding due to variable instruction length -> CISC; (iv) Each instruction typically executes in a single clock cycle -> RISC.\n2. RISC (Reduced Instruction Set Computer -- ARM, RISC-V, MIPS) uses fixed-length simple instructions, Load/Store memory architecture, large register files, hardwired control, and smooth single-cycle pipelining.\n3. CISC (Complex Instruction Set Computer -- x86/x86-64) uses variable-length rich instructions, memory-to-memory operations, microprogrammed control, and complex multi-cycle decoding."
memoryHook: "RISC is a sleek conveyor-belt sandwich line where every station takes 1 identical second (fixed length, simple hardware, smooth pipelining); CISC is a master Swiss-army chef doing 10 fancy steps in one giant variable-time order (rich instructions, complex decoding)!"
version: 1
tags:
  - risc
  - cisc
  - pipelining
  - computer-architecture
  - titas-gas
  - buet
  - written
---

## Problem Statement

Fill in the gaps with either **`RISC`** or **`CISC`**, and briefly justify each answer:

1. Pipelining is less efficient due to instruction complexity and variability: **`_____`**
2. Emphasis on hardware simplicity and efficiency: **`_____`**
3. Complex decoding due to variable instruction length: **`_____`**
4. Each instruction typically executes in a single clock cycle: **`_____`**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Competing Fast-Food Kitchens.**
Imagine two burger shops trying to serve 1,000 hungry office workers at lunchtime:
- **Kitchen A (`RISC` -- The Uniform Conveyor Belt):** Every single job on the line is broken into tiny, identical **1-second steps** (Step 1: toast bun, Step 2: drop patty, Step 3: add cheese). Every order slip is the **exact same size**. Because every station finishes in 1 uniform beat, burgers glide down the assembly line seamlessly with zero traffic jams! The hardware stays super simple, cool, and energy-efficient!
- **Kitchen B (`CISC` -- The One-Line Mega-Menu):** To save paper, the menu offers giant all-in-one combo commands like *"Make-Double-Bacon-Melt-With-Fries-And-Shakes"* on order slips of **widely varying lengths** (some 1 word long, some 15 words long!). The kitchen staff need a heavy decoder desk just to figure out where one order ends and the next begins, and because one order takes 1 second while the next takes 12 seconds, an assembly-line conveyor belt constantly stalls!

**Scene 2: Matching Every Clue Instantly.**
Now read the four clues in the exam question:
- *Messy assembly line (less efficient pipelining)* -> Kitchen B (**`CISC`**)!
- *Simple, efficient hardware* -> Kitchen A (**`RISC`**)!
- *Hard to read variable-length order slips* -> Kitchen B (**`CISC`**)!
- *Every step finishes in 1 neat clock beat* -> Kitchen A (**`RISC`**)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Computer Architecture Term & What It Does |
|---|---|
| Uniform 1-second assembly belt with identical-size order slips | **RISC (Reduced Instruction Set Computer):** Fixed-length instructions (e.g., 32-bit), Load/Store model, single-cycle execution, smooth pipelining (`ARM`, `MIPS`, `RISC-V`) |
| Giant all-in-one combo commands on variable-length slips | **CISC (Complex Instruction Set Computer):** Variable-length instructions (`1–15 bytes` on x86), multi-cycle memory-to-memory ops (`x86`, `x86-64`) |
| Heavy decoder desk figuring out variable-length orders | **Complex Variable-Length Instruction Decoding (`CISC`):** Requires intricate decoder logic & microcode translation |
| Smooth conveyor belt finishing 1 burger per beat | **High-Efficiency Instruction Pipelining (`RISC`):** Fixed format + uniform execution time keeps pipeline stages full (CPI $\approx 1$) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Verified Answers With Technical Justifications

| # | Exam Statement | Exact Answer | Why (1-Line Architecture Proof) |
|---|---|---|---|
| **(i)** | Pipelining is less efficient due to instruction complexity and variability | **`CISC`** | Multi-cycle complex instructions with uneven execution durations create frequent pipeline stalls and structural/data hazards. |
| **(ii)** | Emphasis on hardware simplicity and efficiency | **`RISC`** | RISC keeps the ISA minimal and delegates complex sequences to the **compiler**, leaving silicon space for large register files, caches, and low power draw. |
| **(iii)** | Complex decoding due to variable instruction length | **`CISC`** | x86 instructions vary from `1` to `15` bytes, forcing complex parallel boundary-finding decoders (whereas RISC instructions are fixed `32-bit` words decoded trivially in 1 cycle). |
| **(iv)** | Each instruction typically executes in a single clock cycle | **`RISC`** | Simple hardwired register-to-register ALU instructions achieve an ideal **Cycles Per Instruction (`CPI`) $\approx 1$** via pipelining. |

### Complete RISC vs. CISC Quick-Reference Comparison Table

| Dimension | RISC (`ARM`, `RISC-V`, `MIPS`) | CISC (`Intel x86`, `AMD64`, `VAX`) |
|---|---|---|
| **Instruction Length** | **Fixed** (e.g., `32 bits`) | **Variable** (e.g., `1–15 bytes` on x86) |
| **Instruction Complexity** | Small set of simple instructions | Large set of rich, complex instructions |
| **Execution Time** | Typically **1 clock cycle** per instruction (pipelined) | **Multiple clock cycles** per complex instruction |
| **Memory Access Model** | Strict **Load/Store** (only `LOAD`/`STORE` touch RAM; ALU operates purely on registers) | **Memory-to-Memory** allowed directly inside ALU instructions |
| **Control Unit Design** | **Hardwired** control (fast, simple silicon) | **Microprogrammed** control (internal microcode ROM) |
| **General-Purpose Registers** | **Many** (`32`+ registers) | **Fewer** (`8–16` registers) |
| **Pipelining Efficiency** | **Very high** (uniform stages) | **Harder / less efficient** natively |
| **Where Complexity Lives** | **Software / Compiler** | **Hardware / CPU Decoder** |
| **Code Size (RAM Footprint)** | Larger (more instructions per high-level task) | Smaller (compact high-density machine code) |

### Why This Works & Why Not

- **Why smartphones & tablets run RISC (`ARM`) while traditional PCs ran CISC (`x86`):** RISC's simple hardwired decoders draw dramatically less power and heat, giving phones all-day battery life! Early 1970s/80s computers chose CISC because RAM was tiny and expensive — compact complex instructions saved precious memory bytes.
- **How modern Intel/AMD `x86-64` CPUs bridge BOTH worlds:** Modern CISC processors keep `x86` backwards compatibility on the outside, *but* their complex frontend decoder translates variable-length `x86` instructions into fixed-length **RISC-like micro-operations (`µops`)** internally so their backend execution engine can still run super-fast pipelining!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Write all four answers cleanly in exact order:**
   - (i) **`CISC`**
   - (ii) **`RISC`**
   - (iii) **`CISC`**
   - (iv) **`RISC`**
2. **Add a 1-line justification next to each** (if time permits) so there is zero doubt you truly understand the hardware trade-off!

### High-Yield Exam Traps
1. **Misreading "(i) Pipelining is LESS efficient...":** Read the word **"less"** carefully! *High* pipelining efficiency = **RISC**; *less* efficient pipelining = **CISC**!
2. **Assuming RISC Always Has Faster Total Program Runtime:** Remember the CPU Performance Equation: $\text{Time} = \text{Instruction Count} \times \text{CPI} \times \text{Clock Cycle}$. RISC lowers **CPI** and **Clock Cycle**, while CISC lowers **Instruction Count**!
3. **Mixing Up Where Complexity Lives:** **RISC** pushes complexity into the **Compiler** (keeping hardware simple); **CISC** puts complexity into the **Hardware** (keeping assembly/compiler code compact).
