---
id: bcs45-gen-ict-q01b
title: Volatile vs. Non-Volatile Memory With Examples (RAM vs. ROM/SSD)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Memory Types & Volatility
itemType: written
category: previous-year
examSlug: bcs-45-general-ict-2024
examInstitute: 45th BCS General (BPSC)
examPost: Written ICT
examYear: 2024
examAuthority: BPSC
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "Volatile memory requires continuous electrical power to retain data and clears instantly when power is lost (e.g., DRAM, SRAM, CPU Cache/Registers).\nNon-volatile memory preserves stored data permanently even when switched off (e.g., ROM, PROM, EPROM, EEPROM, Flash/SSD, HDD, Optical discs)."
memoryHook: "Volatile RAM is a whiteboard wiped clean the instant the classroom lights go out; Non-volatile ROM/SSD is an ink-printed notebook that keeps every word in the dark!"
version: 1
tags:
  - computer-architecture
  - memory
  - volatile
  - non-volatile
  - ram
  - rom
  - bcs-45-general
  - bpsc
  - written
---

## Problem Statement

What are **Volatile** and **Non-Volatile Memory**? Explain with examples and highlight their key differences.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine working on an essay in a classroom during a sudden load-shedding power cut:

- **Volatile Memory (RAM / Cache)** is like a **live digital chalkboard powered by electricity** — blazingly fast to scribble on and erase (`Read/Write`), so you compose your active draft there. The millisecond the power plug is pulled, the screen goes black and **everything unsaved vanishes**!
- **Non-Volatile Memory (ROM / SSD / HDD)** is like your **bound paper diary (or carved stone plaque for ROM)** — slower to write into than the chalkboard, yet even if the power stays off for five years, every word remains safely intact when you switch the lights back on!

## 1. Volatile Memory

**Volatile memory** is computer memory that **requires a continuous power supply** to retain its stored information. As soon as electrical power is turned off or interrupted, all contents are immediately lost.

- **Key Role:** Serves as the computer's high-speed active workspace holding the running OS, open applications, and current data.
- **Primary Example — RAM (Random Access Memory):** Supports both high-speed reading and writing (**Read/Write memory**). Two main types:
  - **DRAM (Dynamic RAM):** Stores each bit as an electrical charge in a tiny capacitor + transistor; needs constant periodic **refreshing** (used for main system RAM).
  - **SRAM (Static RAM):** Uses flip-flop circuits (typically 6 transistors/bit); needs **no refreshing**, much faster and more expensive (used for **CPU L1/L2/L3 Cache**).

## 2. Non-Volatile Memory

**Non-Volatile memory** retains its stored data **permanently even without electrical power**. Turning off or restarting the computer does not erase its contents.

- **Primary Example — ROM (Read-Only Memory):** Permanent primary memory chip holding critical startup firmware (such as **BIOS/UEFI**). Common variants:
  - **MROM (Mask ROM):** Factory hard-wired during chip fabrication.
  - **PROM (Programmable ROM):** Blank chip programmed **once** by blowing internal fuses.
  - **EPROM (Erasable PROM):** Erased by shining **ultraviolet (UV) light** through a quartz window, then reprogrammed.
  - **EEPROM (Electrically Erasable PROM):** Erased and rewritten **electrically** byte-by-byte without removing the chip.
  - **Flash Memory:** Fast block-erasable evolution of EEPROM powering **SSDs, USB pen drives, SD cards, and modern UEFI BIOS chips**.
- **Other Non-Volatile Secondary Examples:** **HDDs** (magnetic platters), **SSDs**, **Optical Discs** (CD/DVD/Blu-ray), and **Magnetic Tape**.

## Side-by-Side Comparison

| Feature | Volatile Memory | Non-Volatile Memory |
|---|---|---|
| **Power Dependency** | Data **lost** immediately when power turns off. | Data **retained** permanently without power. |
| **Access Speed** | **Very fast** (nanoseconds). | Slower than RAM (microseconds for Flash/ROM; milliseconds for HDD). |
| **CPU Direct Access** | Directly addressable by the CPU over the memory bus. | Boot ROM is CPU-direct; secondary storage (SSD/HDD) loads into RAM first. |
| **Typical Capacity & Cost** | Smaller capacity (GBs), higher cost per GB. | Huge capacity (GBs–TBs), lower cost per GB. |
| **Core Examples** | **DRAM, SRAM (Cache), CPU Registers** | **ROM (MROM/PROM/EPROM/EEPROM), Flash/SSD, HDD** |

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Define both categories cleanly, explicitly name **DRAM vs. SRAM** under RAM and **MROM/PROM/EPROM/EEPROM/Flash** under ROM, and include a crisp 5-row comparison table.
- **Classic MCQ Trap #1:** **ROM is Primary Memory AND Non-Volatile!** Never assume "all primary memory is volatile" — RAM is volatile primary memory, while ROM is non-volatile primary memory.
- **Classic MCQ Trap #2:** **EPROM** is erased using **UV light**, whereas **EEPROM / Flash** is erased **electrically**.
