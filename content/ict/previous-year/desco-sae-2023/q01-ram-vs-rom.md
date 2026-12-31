---
id: desco-sae-2023-q1
title: Difference Between RAM and ROM
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Primary Memory (RAM vs. ROM)
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-sae-2023
examInstitute: DESCO
examPost: Sub-Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  RAM (Random Access Memory) is fast, volatile read/write working memory holding active OS and running apps — everything in RAM disappears when power turns off.
  ROM (Read-Only Memory) is non-volatile permanent memory storing essential startup firmware (BIOS/UEFI) — its data survives power loss.
memoryHook: "RAM = your study desk (huge fast workspace, wiped clean when lights go out); ROM = a laminated instruction card glued to the wall (permanent even in a blackout)!"
tags:
  - ram
  - rom
  - memory
  - computer-architecture
---

## Problem Statement

Write down the differences between RAM and ROM.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is working in an office with two very different places for papers:

- **His Wide Office Desk (`RAM`):** Every morning he spreads open his active folders, calculator, and scratchpads across the desk so he can read, scribble, erase, and shuffle papers at lightning speed. **The catch:** every night when the office lights switch off, the janitor clears the entire desk completely empty!
- **The Engraved Metal Instruction Plaque Bolted to the Wall (`ROM`):** Printed once at the factory, this plaque lists the exact wake-up instructions needed every morning to open the building. Even if the city loses power for a month, those instructions stay permanently readable on the wall!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Wide fast desk cleared whenever lights go out | **RAM** (Volatile Read/Write Working Memory) |
| Engraved wall plaque surviving every power cut | **ROM** (Non-Volatile Firmware Memory) |
| Morning wake-up steps on the wall | **BIOS / UEFI Boot Firmware** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | RAM (Random Access Memory) | ROM (Read-Only Memory) |
| --- | --- | --- |
| **Volatility** | **Volatile** (loses all data when power turns off) | **Non-Volatile** (retains data permanently without power) |
| **Read / Write Access** | **Read & Write** continuously at high speed | Primarily **Read-Only** (special flashing needed for EEPROM/Flash) |
| **Primary Purpose** | Holds currently running OS, applications, and active data | Stores permanent startup firmware (**BIOS/UEFI**, embedded firmware) |
| **Capacity** | Large (8 GB – 64 GB+ on PCs; TBs on servers) | Small (a few MBs for BIOS/UEFI chip) |
| **Speed** | **Very fast** (nanosecond access) | Slower than modern DDR RAM |
| **Cost per GB** | Higher | Lower per chip |
| **Common Types** | **SRAM** (Cache), **DRAM** (DDR4, DDR5) | **MROM**, **PROM**, **EPROM**, **EEPROM**, Flash |

### Why This Works & Why Not
- **Why computers need BOTH:** Without ROM, a powered-off PC wouldn't know how to wake up and find Windows/Linux on the SSD. Without RAM, the CPU would crawl trying to run active programs directly off slower storage!

## 4. Written Exam Blueprint & Common Traps

1. **Draw a clean 6-row table:** Full Form, Volatility, Read/Write, Purpose, Capacity, and Types.
2. **Common Trap:** Confusing **ROM** with a **Hard Disk / SSD** — ROM is primary non-volatile semiconductor memory on the motherboard (BIOS/firmware), whereas HDD/SSD is **secondary storage**!
