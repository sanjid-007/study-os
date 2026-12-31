---
id: bricm-2024-q10
title: Universal Logic Gates (NAND & NOR) -- Definition and Construction of Basic Gates
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Universal Gates
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Universal Gate is a single type of logic gate that can build ANY other logic gate (NOT, AND, OR, XOR, XNOR) and any Boolean circuit all by itself. The two universal gates are NAND and NOR.\n2. Using NAND only: NOT(A) = A NAND A (1 gate); AND(A,B) = NOT(A NAND B) (2 gates); OR(A,B) = (A NAND A) NAND (B NAND B) (3 gates).\n3. Using NOR only: NOT(A) = A NOR A (1 gate); OR(A,B) = NOT(A NOR B) (2 gates); AND(A,B) = (A NOR A) NOR (B NOR B) (3 gates)."
memoryHook: "NAND and NOR are like the master 2x4 LEGO brick of digital electronics: tie the two inputs together to get NOT, invert the output to get AND/OR, or invert both inputs first via De Morgan's Law to flip AND into OR!"
version: 1
tags:
  - universal-gates
  - nand
  - nor
  - de-morgan
  - digital-logic
  - bricm
  - written
---

## Problem Statement

What is a **Universal Gate**? Name the universal gates and show how the basic logic gates (**NOT**, **AND**, and **OR**) are constructed using universal gates.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Toy Factory With Too Many Brick Molds.**
Imagine you run a small toy factory that makes three different plastic building blocks: a Triangle block, a Square block, and a Bridge block. Keeping three completely separate giant molding machines running costs three times the electricity, spare parts, and repair work.

**Scene 2: Discovering One "Master Brick" That Replaces All Three.**
One day your chief designer invents a single clever **Master Block**. By snapping just **1** Master Block upside down, it acts identically to a Triangle block. Snap **2** Master Blocks end-to-end, and they behave exactly like a Square block. Snap **3** Master Blocks together in a Y-shape, and they behave exactly like a Bridge block! Suddenly, your entire factory only needs **one single mold** to build *any* toy castle on Earth.

**Scene 3: Silicon Chip Factories Do the Exact Same Thing.**
Inside real computer processors, building separate microscopic circuits for NOT, AND, and OR gates on the same silicon wafer is harder and more expensive than mass-producing **one single simple gate** millions of times. Because **NAND** and **NOR** gates are each a "Master Block" (and even simpler to build with CMOS transistors than plain AND/OR!), engineers can construct entire CPUs out of NAND (or NOR) gates alone!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Digital Logic Term & What It Does |
|---|---|
| Three separate specialized toy blocks | **Basic Logic Gates (`NOT`, `AND`, `OR`):** Fundamental Boolean building blocks |
| One "Master Block" that can build any shape alone | **Universal Gate (`NAND` and `NOR`):** Functionally complete gates capable of realizing any Boolean function alone |
| Snapping 1 Master Block with both pins tied together | **Inverter (`NOT` Gate):** `A NAND A = A'` and `A NOR A = A'` |
| Snapping 2 Master Blocks in series | **Double-Negation Cancellation:** `NAND -> NOT = AND` (2 NANDs) and `NOR -> NOT = OR` (2 NORs) |
| Snapping 3 Master Blocks in a Y-shape | **De Morgan's Law Conversion:** Inverting inputs before a NAND creates `OR` (3 NANDs); inverting inputs before a NOR creates `AND` (3 NORs) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition

A **Universal Gate** is a logic gate that is **functionally complete** — meaning any basic logic gate (`NOT`, `AND`, `OR`) and therefore any arbitrary Boolean function or digital circuit can be constructed using **only** copies of that single gate type.

The two universal logic gates are:
1. **NAND Gate** ($Y = \overline{A \cdot B}$)
2. **NOR Gate** ($Y = \overline{A + B}$)

### Part A: Constructing Basic Gates Using `NAND` Gates Only

1. **`NOT` Gate Using 1 NAND Gate:**
   Tie both inputs together ($B = A$):
   $$Y = \overline{A \cdot A} = \overline{A}$$
   ```text
        +---+
   A ---|   |
        |   |o--- A'  (NOT A)
   A ---|   |
        +---+
   ```

2. **`AND` Gate Using 2 NAND Gates:**
   Invert the output of a NAND gate using a second NAND configured as NOT:
   $$Y = \overline{\overline{A \cdot B}} = A \cdot B$$
   ```text
        +---+            +---+
   A ---|   |      +-----|   |
        |   |o-----+     |   |o--- A·B  (A AND B)
   B ---|   |      +-----|   |
        +---+            +---+
   ```

3. **`OR` Gate Using 3 NAND Gates (De Morgan's Theorem):**
   Invert both inputs first, then feed into a third NAND gate:
   $$Y = \overline{\overline{A} \cdot \overline{B}} = \overline{\overline{A}} + \overline{\overline{B}} = A + B$$
   ```text
        +---+
   A -+-|   |o--- A' --+
      +-|   |          |  +---+
        +---+          +--|   |
                          |   |o--- A + B  (A OR B)
        +---+          +--|   |
   B -+-|   |o--- B' --+  +---+
      +-|   |
        +---+
   ```

### Part B: Constructing Basic Gates Using `NOR` Gates Only

1. **`NOT` Gate Using 1 NOR Gate:**
   Tie both inputs together:
   $$Y = \overline{A + A} = \overline{A}$$
   ```text
        +---+
   A ---|   |
        |   |o--- A'  (NOT A)
   A ---|   |
        +---+
   ```

2. **`OR` Gate Using 2 NOR Gates:**
   Invert the output of a NOR gate using a second NOR configured as NOT:
   $$Y = \overline{\overline{A + B}} = A + B$$
   ```text
        +---+            +---+
   A ---|   |      +-----|   |
        |   |o-----+     |   |o--- A + B  (A OR B)
   B ---|   |      +-----|   |
        +---+            +---+
   ```

3. **`AND` Gate Using 3 NOR Gates (De Morgan's Theorem):**
   Invert both inputs first, then feed into a third NOR gate:
   $$Y = \overline{\overline{A} + \overline{B}} = \overline{\overline{A}} \cdot \overline{\overline{B}} = A \cdot B$$
   ```text
        +---+
   A -+-|   |o--- A' --+
      +-|   |          |  +---+
        +---+          +--|   |
                          |   |o--- A·B  (A AND B)
        +---+          +--|   |
   B -+-|   |o--- B' --+  +---+
      +-|   |
        +---+
   ```

### Minimum Gate Count Verification Table

| Target Basic Gate | Minimum `NAND` Gates | Minimum `NOR` Gates | Truth Check (`A=1, B=0`) |
|---|---|---|---|
| **`NOT` ($\bar{A}$)** | **1** | **1** | `NAND(1,1) = 0`; `NOR(1,1) = 0` |
| **`AND` ($A \cdot B$)** | **2** | **3** | `NAND`: `NOT(NAND(1,0))=NOT(1)=0`; `NOR`: `NOR(0,1)=0` |
| **`OR` ($A + B$)** | **3** | **2** | `NAND`: `NAND(0,1)=1`; `NOR`: `NOT(NOR(1,0))=NOT(0)=1` |

### Why This Works & Why Not

- **Why `AND`, `OR`, and `XOR` are NOT universal gates:**
  - `AND` and `OR` are **monotonic** — if all inputs are `0`, their output is always `0` (`0 AND 0 = 0`, `0 OR 0 = 0`), and if all inputs are `1`, their output is always `1`. Neither can ever flip a `1` into a `0`, so neither can build a `NOT` gate!
  - `XOR` is linear and cannot create non-linear `AND`/`OR` products.
  - Only `NAND` and `NOR` combine a binary operation with **inversion**, breaking monotonicity and giving complete expressive power!
- **Why CMOS hardware prefers `NAND` over `AND`:** In CMOS transistor technology, a 2-input `NAND` gate takes only **4 transistors**, whereas a plain 2-input `AND` gate actually requires **6 transistors** (a 4-transistor `NAND` followed by a 2-transistor `NOT` inverter!). Thus `NAND` is both smaller and faster!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Define Universal Gate** cleanly (one gate type that can realize `NOT`, `AND`, `OR`, and any Boolean circuit alone) and name **NAND** and **NOR**.
2. **Show algebraic proofs using Idempotent Law & De Morgan's Law** for `NOT`, `AND`, and `OR` from BOTH `NAND` and `NOR`.
3. **Draw clear gate diagrams** for all 6 constructions (or at least all 3 basic gates using NAND + the summary table for NOR).
4. **State the exact minimum gate counts** (`1, 2, 3` for NAND -> NOT, AND, OR; `1, 3, 2` for NOR -> NOT, AND, OR).

### High-Yield Exam Traps
1. **Forgetting De Morgan's Law on the 3-Gate Case:** Remember the easy symmetry:
   - `NAND` gives `AND` cheaply (**2** gates), and needs **3** gates for `OR`.
   - `NOR` gives `OR` cheaply (**2** gates), and needs **3** gates for `AND`.
2. **Missing the Inversion Bubble (`o`):** Drawing a NAND/NOR diagram without the tiny output bubble turns it into an AND/OR gate and invalidates the entire proof!
3. **Claiming `XOR` or `XNOR` Is a Universal Gate:** Neither `XOR` nor `XNOR` is universal — ONLY **NAND** and **NOR** are universal 2-input logic gates.
