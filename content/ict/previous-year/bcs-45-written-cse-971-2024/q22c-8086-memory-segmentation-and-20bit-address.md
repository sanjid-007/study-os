---
id: bcs45-cse-q22c
title: Why Memory Segmentation Is Needed in 8086 & 5 Techniques to Generate 20-Bit Physical Addresses
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Intel 8086 Memory Segmentation & 20-Bit Physical Address Generation
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 17
hasErrata: false
inMistakeVault: false
quickSummary: "1. 8086 has 16-bit registers (max 64 KB) but a 20-bit address bus (1 MB); Memory Segmentation bridges this gap via Physical Address = (Segment * 16) + Offset (shift segment left 4 bits + add 16-bit offset).\n2. Segmentation also separates Code (CS), Data (DS/ES), and Stack (SS), enables easy program relocation, supports multiprogramming, and maintains 8080/8085 compatibility.\n3. Five 20-bit address generation techniques for 16-bit CPUs: (1) Memory Segmentation, (2) Memory Bank Switching, (3) Memory Paging (MMU/Page Tables), (4) External Address Latch, and (5) Address Extension Hardware."
memoryHook: "With only 4-digit house numbers (64 KB), mail letters across a 1-million-house city (1 MB) by writing Street * 16 + House Number (Segment << 4 + Offset) -- and remember the 5 address-widening tricks: Segmentation, Bank Switching, Paging, External Latch, and Address Extension."
version: 1
tags:
  - intel-8086
  - memory-segmentation
  - physical-address
  - computer-architecture
  - microprocessors
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Why is memory segmentation needed in the 8086 microprocessor? What are the 5 techniques to generate a 20-bit physical address in a 16-bit microprocessor?

## Story Analogy: Mailing Letters Across a 1-Million-House City

Imagine a city with **1,048,576 houses ($1\text{ MB} = 2^{20}$ addresses)**, yet your postal stamp only holds **4 hex digits** (`0000H–FFFFH` = 65,536 houses = $64\text{ KB}$). How can a 4-digit notebook address every single house in the entire city?

You split the city into **Streets (`Segment Register`)** and **House Numbers (`Offset Register`)**! Every street begins at a 16-house paragraph boundary (`Street × 16`, i.e., append one trailing `0` in hex), and you add the 4-digit house number to pinpoint the exact door:

- Street = `348AH` -> Street start = `348A0H`
- House Offset = `4214H`
- Exact City Address = `348A0H + 04214H = 38AB4H`!

Bonus perks: every neighborhood keeps its own houses separate (Code Street `CS`, Data Street `DS`, Stack Street `SS`), and if the city relocates an entire company to a new street, nobody changes their internal office numbers (`Offsets`) — only the **Street sign (`Segment Register`)** changes!

## Part 1: Why Memory Segmentation Is Needed in Intel 8086

1. **Bridging 16-Bit Registers to a 20-Bit Address Bus (1 MB Space):** A single 16-bit register can only address $2^{16} = 64\text{ KB}$, while 8086's 20-bit address bus addresses $2^{20} = 1\text{ MB}$. Pairing a 16-bit **Segment Base** (`CS, DS, SS, ES`) with a 16-bit **Offset** (`IP, SI, DI, SP, BP, BX`) lets the BIU generate any 20-bit physical address across the entire 1 MB RAM.
2. **Modular Separation of Code, Data, and Stack:** Program instructions (`CS`), variables (`DS` / `ES`), and procedure call frames (`SS`) live in cleanly separated logical segments — preventing accidental overwriting of instructions by data or stack growth.
3. **Effortless Program Relocation:** Machine instructions store only 16-bit relative offsets. The OS can load the exact same binary anywhere in physical memory simply by updating the segment registers — zero instruction patching needed!
4. **Support for Multiprogramming & Protection:** Multiple user tasks can coexist in 1 MB RAM using distinct segment registers without colliding in each other's memory spaces.
5. **Handling Large Data Structures & Legacy Compatibility:** Data larger than 64 KB can span multiple segments (`DS` + `ES`), while keeping each segment within 64 KB made migrating older 16-bit-address Intel 8080/8085 software smooth.

### How 8086 Computes a 20-Bit Physical Address

$$\text{Physical Address (20-bit)} = (\text{Segment Register} \times 16_{10}) + \text{Offset} = (\text{Segment} \ll 4) + \text{Offset}$$

```text
Segment Register (16-bit):   [ 3 | 4 | 8 | A ] --(shift left 4 bits)--> 3 4 8 A 0 H
Offset Register  (16-bit):   [ 4 | 2 | 1 | 4 ] --(add directly)-------> + 0 4 2 1 4 H
                                                                        -------------
20-Bit Physical Address:                                                3 8 A B 4 H
```

*(Default Segment:Offset pairs in 8086: `CS:IP` for instruction fetch, `SS:SP` / `SS:BP` for stack access, `DS:SI` / `DS:BX` for general data, and `ES:DI` for string destination.)*

## Part 2: Five Techniques to Generate a 20-Bit Physical Address in a 16-Bit Microprocessor

| # | Technique | How It Generates a 20-Bit Address | Trade-Off / Example |
|---|---|---|---|
| **1** | **Memory Segmentation** *(8086 native method)* | BIU shifts a 16-bit **Segment Register** left by 4 bits (`× 16`) and adds a 16-bit **Offset** inside a dedicated 20-bit adder (`Segment << 4 + Offset`). | Fast, built on-chip, enables relocatable code/data/stack; segments can overlap every 16 bytes. |
| **2** | **Memory Bank Switching** | Divides 1 MB physical RAM into sixteen **64 KB banks**; a bank-select register activates one 64 KB bank at a time while the CPU outputs normal 16-bit addresses inside that bank. | Cheap hardware, zero CPU redesign; switching banks requires extra software overhead and only one bank is directly visible at once. |
| **3** | **Memory Paging (MMU / Page Tables)** | Splits logical & physical memory into fixed-size **pages/frames**; an MMU maps the upper bits of a 16-bit logical address via a page table to wider frame bits, concatenating the page offset to form a 20-bit address. | Eliminates external fragmentation and adds fine-grained memory protection; requires page table storage & TLB hardware. |
| **4** | **External Address Latch (Extended Register)** | Connects an external 4-bit hardware latch holding the upper address lines (`A16–A19`) while the CPU drives `A0–A15`; concatenating both produces a 20-bit bus address. | Simple board-level expansion for embedded 16-bit controllers; software must explicitly write the latch before crossing 64 KB boundaries. |
| **5** | **Address Extension Hardware (Dedicated Mapping Unit)** | Adds external address-extension logic (base/mapper registers outside the core ALU) that dynamically translates 16-bit logical windows into wider 20-bit physical address spaces. | Keeps the 16-bit ISA intact while expanding physical RAM capacity; adds external chip cost and bus latency. |

## Written Exam Angle (How to Score Full Marks)

- **Always include the exact 8086 formula AND a worked hex addition** (`348AH:4214H -> 348A0H + 04214H = 38AB4H`) right beneath your 5 reasons for segmentation.
- **Number all 5 techniques boldly** (Segmentation, Bank Switching, Paging, External Address Latch, Address Extension) with 2 crisp sentences explaining the mechanism of each.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Overlapping Segments & Non-Unique Logical Addresses):** Because segment bases step by **16 bytes (1 paragraph)**, multiple `Segment:Offset` pairs map to the **exact same 20-bit physical address**! Example: `1000:0020` -> `10020H` and `1002:0000` -> `10020H`!
- **MCQ Trap #2 (Total Segments vs. Active Segments):** The 1 MB memory can hold $1\text{ MB} / 64\text{ KB} = \mathbf{16}$ non-overlapping 64 KB segments, yet 8086 can keep at most **4 segments active simultaneously** (`CS, DS, SS, ES`, max $4 \times 64\text{ KB} = 256\text{ KB}$ active at once).
- **MCQ Trap #3 (Multiply by `10H`, NOT `10` Decimal!):** In hex, shifting left by 4 bits multiplies by **$16_{10} = 10_{16}$** (appending one hex `0`). Never multiply a decimal segment value by `10`!
