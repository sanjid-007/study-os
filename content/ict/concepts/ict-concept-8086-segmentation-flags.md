---
id: ict-concept-8086-segmentation-flags
title: Intel 8086 Memory Segmentation (20-Bit Address) & Parity Flag Trap
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Computer Architecture
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Intel 8086 reaches 1 MB (20-bit bus) using only 16-bit registers by splitting addresses into Street (Segment) + House Number (Offset): Physical Address = (Segment * 16) + Offset (append one hex 0 to Segment, then add Offset).\nIn 8086 Flags (PSW), Parity Flag P = 1 ALWAYS means an EVEN number of 1-bits in the low byte (NOT odd!), while AC = 1 marks a carry across the 4-bit nibble wall (bit 3 -> bit 4) for BCD math."
memoryHook: "Append one hex zero to Segment and add Offset (348A:4214 -> 38AB4H) to span 1 MB with 16-bit registers, and remember 'P-One = Pair of Ones' (P = 1 means EVEN parity in the low 8 bits!)."
version: 1
tags:
  - concepts
  - intel-8086
  - memory-segmentation
  - flags-register
  - computer-architecture
---

## The Real-Life Story

Two classic 8086 mental models save massive marks across both written and MCQ papers:

- **20-Bit Segmentation = Street + House Number:** Imagine a city with **1,048,576 houses (1 MB)**, yet your stamp only fits **4 hex digits (64 KB)**. Intel solved this by assigning each neighborhood a 4-digit **Street Base (`CS, DS, SS, ES`)** starting on 16-house boundaries (`Segment << 4`, i.e., multiply by `16` = append a trailing hex `0`) and adding a 4-digit **House Offset (`IP, SI, DI, SP, BP, BX`)**. For example, `348AH:4214H` becomes `348A0H + 04214H = 38AB4H`! Bonus: moving a whole program to a new street only requires changing the segment register, never rewriting code offsets.
- **8086 Status Flags = ALU Dashboard Lights:** Right after `09H + 09H = 12H` (`0001 0010`), the ALU flashes: `S=0` (positive MSB), `Z=0` (non-zero), `AC=1` (nibble carry jumped from bit 3 into bit 4), `CY=0` (no carry out of bit 7), and **`P=1`** because `0001 0010` has **two `1`s — an EVEN pair**!

## Why Examiners Love Testing This

- **The #1 Flag Trap (`P = 1` = EVEN, NOT Odd!):** In Intel 8085, 8086, and modern x86 CPUs, **`P = 1`** signals **EVEN parity** (including `00H` which has zero `1`s -> `P = 1`), and it inspects **ONLY the low-order 8 bits** even after a 16-bit operation!
- **Overlapping Logical Addresses Trap:** Two different `Segment:Offset` pairs can point to the exact same physical byte — e.g., `1000:0020` (`10020H`) and `1002:0000` (`10020H`) are identical!
- **Forbidden Direct Segment Immediate Load:** `MOV DS, 2000H` is **illegal** in 8086; you must always route through a general-purpose register (`MOV AX, 2000H; MOV DS, AX`).
