---
id: bpsc-ap-ict-2023-q2a
title: Difference Between Interpreter and Compiler, and the Six Phases of a Compiler
track: ict
trackLabel: ICT & Computer
subject: compiler-design
subjectLabel: Compiler Design
topic: Compilers vs. Interpreters & Compilation Phases
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Compiler translates an entire source program into standalone machine/object code at once (fast execution, lists all errors after scanning; e.g., C, C++, Go), whereas an Interpreter translates and executes one statement at a time (no separate executable, easier debugging, slower execution; e.g., Python, Ruby).\n2. The six standard phases of a compiler are: (1) Lexical Analysis, (2) Syntax Analysis, (3) Semantic Analysis, (4) Intermediate Code Generation, (5) Code Optimization, and (6) Target Code Generation.\n3. Throughout all six phases, two helper modules — the Symbol Table Manager and Error Handler — work alongside every stage."
memoryHook: "A Compiler is a Book Translator who translates an entire novel into Bangla before handing you a fast-reading printed book, while an Interpreter is a Live UN Speech Translator converting one sentence at a time on the spot!"
version: 1
tags:
  - compiler
  - interpreter
  - compiler-phases
  - lexical-analysis
  - compiler-design
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Explain the **difference between an interpreter and a compiler**. Write down the **phases of a compiler**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Two Ways to Read a Foreign Recipe Book:** Suppose you have a delicious French cookbook, and you only read English. You have two choices:
- **Choice A (The Full-Book Translator):** Hire a translator to translate the *entire* 300-page cookbook into a finished English printed book beforehand. Translation takes a bit of upfront wait time, and the translator hands you a complete list of every typo found in the French book before printing. Once the English book is printed, you can cook from it **at lightning speed** every single day without ever paying the translator again!
- **Choice B (The Kitchen-Side Live Translator):** Invite a live translator to stand right beside your stove and translate **one sentence at a time** as you cook. You start cooking immediately with zero waiting, and if sentence 3 has a typo, they stop right at sentence 3 so you can fix it on the spot. However, cooking takes longer every time because they must re-translate every sentence again tomorrow!

**Scene 2 — Inside the Full-Book Translator's 6-Room Factory:** That full-book translator actually runs a neat 6-station assembly line: (1) chopping text into individual words, (2) checking sentence grammar, (3) verifying real meaning ("don't multiply apples by Tuesday!"), (4) writing a clean neutral rough draft, (5) trimming clumsy repetitive steps, and (6) printing the final polished English book!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Full-book translator producing a standalone English book | **Compiler** (translates entire source code into machine code/executable; e.g., GCC for C/C++). |
| Live kitchen translator converting one sentence at a time | **Interpreter** (translates & executes statement by statement; e.g., Python, Ruby, Bash). |
| Station 1: Chopping text into valid words | **Phase 1: Lexical Analysis (Scanner)** $\to$ Token stream. |
| Station 2: Checking sentence grammar | **Phase 2: Syntax Analysis (Parser)** $\to$ Parse tree / AST. |
| Station 3: Checking logical meaning & type compatibility | **Phase 3: Semantic Analysis** $\to$ Type-checked annotated AST. |
| Station 4: Writing a clean neutral rough draft | **Phase 4: Intermediate Code Generation** $\to$ Three-Address Code (IR). |
| Station 5: Trimming clumsy redundant steps | **Phase 5: Code Optimization** $\to$ Faster, leaner IR. |
| Station 6: Printing the final machine-ready book | **Phase 6: Target Code Generation** $\to$ Assembly / Machine code. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Differences Between Compiler and Interpreter

| Criterion | Compiler | Interpreter |
|---|---|---|
| **Translation Unit** | Translates the **entire source program** at once into machine/object code | Translates and executes **one statement/line at a time** |
| **Executable Output** | Generates a **standalone object/executable file** (`.exe`, ELF) | Does **not** generate a standalone native executable file |
| **Execution Speed** | **Very fast** (CPU runs native machine instructions directly) | **Slower** (translation happens repeatedly during execution) |
| **Error Reporting** | Scans whole program and displays **all syntax/semantic errors together** | Stops immediately at the **first error** encountered on a line |
| **Debugging Convenience** | Slightly slower edit-compile-run loop | **Easier interactive debugging** and rapid prototyping |
| **Memory Usage** | Requires extra disk/RAM to store intermediate object & executable files | Uses less memory for stored binaries (no separate `.o`/`.exe`) |
| **Classic Examples** | **C, C++, Rust, Go, Fortran** | **Python, Ruby, PHP, JavaScript (classic), Bash** |

*(Note: Modern languages like **Java** and **C#** combine both — a compiler produces **bytecode**, and a virtual machine interprets + **JIT-compiles** hot code at runtime!)*

### Part 2: The Six Phases of a Compiler

```text
  Source Program (e.g., position = initial + rate * 60)
         |
         v
  +--------------------------------------+
  |  1. Lexical Analysis (Scanner)       |  <---+
  +--------------------------------------+      |
         |  Token Stream                        |
         v                                      |
  +--------------------------------------+      |   +----------------------+
  |  2. Syntax Analysis (Parser)         |  <---+---| Symbol Table Manager |
  +--------------------------------------+      |   |         &            |
         |  Parse Tree / AST                    |   |    Error Handler     |
         v                                      |   +----------------------+
  +--------------------------------------+      |             |
  |  3. Semantic Analysis                |  <---+             |
  +--------------------------------------+      |             |
         |  Type-Checked AST                    |             |
         v                                      |             |
  +--------------------------------------+      |             |
  |  4. Intermediate Code Generator      |  <---+             |
  +--------------------------------------+      |             |
         |  Three-Address Code (IR)             |             |
         v                                      |             |
  +--------------------------------------+      |             |
  |  5. Code Optimizer                   |  <---+             |
  +--------------------------------------+      |             |
         |  Optimized IR                        |             |
         v                                      |             |
  +--------------------------------------+      |             |
  |  6. Target Code Generator            |  <---+             |
  +--------------------------------------+
         |
         v
  Target Machine / Assembly Code
```

### Concrete Walkthrough Across All 6 Phases (`position = initial + rate * 60`)

1. **Lexical Analysis:** Strips whitespace/comments and groups characters into tokens: `<id,1> <=> <id,2> <+> <id,3> <*> <60>`.
2. **Syntax Analysis:** Verifies grammatical structure against the language's CFG and builds a **Syntax Tree** honoring `*` higher precedence than `+`.
3. **Semantic Analysis:** Checks types and declarations (e.g., inserts `inttofloat(60)` if `rate` is `float`).
4. **Intermediate Code Generation:** Emits machine-independent **Three-Address Code (TAC)**:
   - `t1 = inttofloat(60)`
   - `t2 = id3 * t1`
   - `t3 = id2 + t2`
   - `id1 = t3`
5. **Code Optimization:** Eliminates redundant temporaries and constant-folds at compile time:
   - `t1 = id3 * 60.0`
   - `id1 = id2 + t1`
6. **Target Code Generation:** Maps optimized IR to actual CPU registers and assembly instructions (`MULF`, `ADDF`, `MOVF`).

### Why This Works & Why Not

- **Why splitting a compiler into Front-End (Phases 1–4) and Back-End (Phases 5–6) works:** Supporting $M$ programming languages across $N$ CPU architectures only requires $M$ front-ends + $N$ back-ends sharing a common Intermediate Representation ($M + N$ modules like LLVM/GCC) instead of $M \times N$ separate compilers!
- **Why neither Compiler nor Interpreter kills the other:** Compilers win where raw speed and low latency matter (OS kernels, game engines, databases), while interpreters win for fast scripting, data science, and instant cross-platform development.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present a neat **6-row Compiler vs. Interpreter comparison table** (translation unit, execution speed, executable generation, error handling, memory, examples).
2. Draw the vertical **6-phase Compiler Pipeline diagram** with **Symbol Table** and **Error Handler** side boxes.
3. List all **6 phases in exact order** with a 1-line description of what each phase takes as input and produces as output.

### High-Yield Exam Traps
- **Trap 1 — Putting Compiler Phases Out of Order:** Memorize the exact sequence: **Lexical $\to$ Syntax $\to$ Semantic $\to$ Intermediate Code $\to$ Code Optimization $\to$ Target Code Generation** (`L-S-S-I-O-C`).
- **Trap 2 — Answering only one half of the question:** Both *"Difference between interpreter and compiler"* AND *"phases of a compiler"* carry separate marks — give equal clear structure to both!
