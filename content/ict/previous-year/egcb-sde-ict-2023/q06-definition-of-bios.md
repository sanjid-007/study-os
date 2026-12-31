---
id: egcb-2023-q6
title: Definition and Role of BIOS in a Computer
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: BIOS, Firmware & Boot Process
category: previous-year
itemType: written
difficulty: easy
examSlug: egcb-sde-ict-2023
examInstitute: EGCB
examPost: Sub-Divisional Engineer (ICT)
examYear: 2023
examDate: "2023-01-28"
examAuthority: BUET
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  BIOS (Basic Input/Output System) is non-volatile firmware stored on a motherboard chip (ROM/Flash) that wakes up the computer the instant you press power.
  It runs POST (Power-On Self-Test) to check RAM/CPU/drives, initializes basic hardware, and hands control to the OS bootloader (modern PCs use its successor, UEFI).
memoryHook: "BIOS is the cockpit's pre-flight checklist run the instant you flip the power switch — checking engines before handing control to the pilot (OS)."
tags:
  - bios
  - uefi
  - firmware
  - booting
  - computer-architecture
---

## Problem Statement

What is BIOS? Explain its main functions briefly.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an airplane sitting completely dark and asleep on a runway. The main pilot (Windows or Linux) isn't even awake in the cockpit yet!

The moment you flip the main battery switch, a **tiny built-in starter checklist** hardwired into the dashboard wakes up automatically. In two seconds, it checks whether the engines, fuel gauges, lights, and landing gear are plugged in and healthy. If anything critical is broken, it sounds warning beeps immediately! If everything passes, it goes to the crew cabin, wakes up the main pilot, and steps quietly aside so the pilot can fly the plane.

That permanent built-in wake-up checklist on your motherboard is **BIOS**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Built-in wake-up checklist stored permanently in the dashboard | **BIOS Firmware** (stored in non-volatile Flash/EEPROM on the motherboard) |
| Checking engines, gauges, and landing gear before takeoff | **POST (Power-On Self-Test)** |
| Warning beeps if hardware is missing or faulty | **POST Beep Codes** |
| Waking up the main pilot to fly the plane | **Bootstrap Loader** loading the **Operating System** from SSD/HDD |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

**BIOS (Basic Input/Output System)** is low-level **non-volatile firmware** stored on a ROM/Flash memory chip on the motherboard. It is the **very first software** executed by the CPU when a PC is powered on.

### Core Functions of BIOS
1. **POST (Power-On Self-Test):** Verifies essential hardware (CPU, RAM, GPU, keyboard, storage controllers) is present and working.
2. **Hardware Initialization & Setup Utility:** Initializes chipset/hardware settings stored in CMOS/NVRAM (boot order, system clock, virtualization, Secure Boot).
3. **Bootstrap Loading:** Scans configured boot devices (SSD, HDD, USB, PXE network) for the OS bootloader (MBR/EFI) and loads the Operating System kernel into RAM.
4. **Low-Level I/O Services:** Provides basic hardware drivers before the OS loads its own drivers.

### Why This Works & Why Not
- **Why BIOS cannot live on RAM:** RAM is volatile (wiped clean when power turns off). Without non-volatile firmware on the motherboard, the CPU wouldn't even know how to talk to the SSD to read the Operating System!
- **BIOS vs. UEFI:** Modern computers use **UEFI** (*Unified Extensible Firmware Interface*) — the modern successor to legacy BIOS — supporting disks > 2 TB (GPT), graphical mouse menus, faster booting, and **Secure Boot**.

## 4. Written Exam Blueprint & Common Traps

1. **Expand BIOS:** **Basic Input/Output System** (non-volatile motherboard firmware).
2. **Mention the 3 key tasks:** **POST**, hardware initialization/settings, and launching the **OS bootloader**.
3. **Common Trap:** Calling BIOS "software stored on the hard disk" — BIOS lives on a **motherboard Flash/ROM chip**, which is why you can open BIOS setup even with ZERO hard drives installed!
