---
id: bnmpc-2024-q1
title: Full Meanings & Roles of VIRUS, DOS, and SSD
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Core ICT Terminology & Hardware
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "VIRUS = Vital Information Resources Under Seize (self-replicating malware that attaches to host files/programs).\nDOS = Disk Operating System (classic single-user, command-line OS like MS-DOS); SSD = Solid-State Drive (fast, silent NAND flash storage with no spinning platters)."
memoryHook: "VIRUS hijacks vital files, DOS runs your PC from a text disk prompt, and SSD stores data on lightning-fast silicon flash chips instead of spinning disks."
version: 1
tags:
  - virus
  - dos
  - ssd
  - hardware
  - ict-basics
  - bnmpc
  - written
---

## Problem Statement

Write the full meanings of **VIRUS**, **DOS**, and **SSD**, and briefly explain each term.

## Real-Life Story Analogy

Picture a busy office filing room:
- **SSD (Solid-State Drive)** is an **instant electronic vault** where every folder lights up on command with zero spinning wheels or mechanical arms (unlike an old spinning filing carousel / HDD).
- **DOS (Disk Operating System)** is the **old-school text-only clerk** who manages every folder strictly through typed paper commands (`DIR`, `COPY`, `DEL`) -- no mouse, no colorful desktop icons.
- **VIRUS (Vital Information Resources Under Seize)** is a **forged sticky memo** stapled onto a legitimate report: whenever someone opens that report, the sticky memo photocopies itself onto other files and sabotages the office records.

## Verified Full Meanings & Technical Roles

| Acronym | Standard Exam Full Meaning | Technical Role & Key Characteristics |
|---|---|---|
| **VIRUS** | **Vital Information Resources Under Seize** | Malicious self-replicating code that attaches itself to a legitimate host program or document; requires user execution (running the host file) to spread, corrupt data, or steal resources. |
| **DOS** | **Disk Operating System** | A classic single-user, single-tasking, command-line (CLI) operating system (e.g., `MS-DOS`, `PC-DOS`) stored on and managing disk storage without a built-in GUI. |
| **SSD** | **Solid-State Drive** | Non-volatile secondary storage built on **NAND flash memory** chips with **no moving mechanical parts** -- offering dramatically faster random read/write speeds, lower power draw, silent operation, and higher shock resistance than an HDD. |

## Quick SSD vs. HDD Snapshot (Bonus Distinction)

| Feature | SSD (Solid-State Drive) | HDD (Hard Disk Drive) |
|---|---|---|
| Storage Medium | Semiconductor NAND flash chips | Spinning magnetic platters + actuator arm |
| Speed (Access Time) | Microseconds (~0.1 ms, NVMe up to 7,000+ MB/s) | Milliseconds (~5–15 ms, SATA ~150 MB/s) |
| Durability & Noise | Silent, shock-resistant, zero moving parts | Audible spin/click, sensitive to physical drops |

## Written Exam Angle

- Write the exact full meaning in bold on its own line first, then add 1–2 concise sentences explaining what it does (storage type for SSD, OS paradigm for DOS, host-attached replication for VIRUS).
- Note that `VIRUS` was coined in computing by analogy to biological viruses (and popularized in ICT curricula with the backronym *Vital Information Resources Under Seize*).

## Exam-Ready MCQ Traps

1. **DOS vs. DoS Trap:** Uppercase **`DOS`** (Disk Operating System) is a classic operating system, whereas mixed-case **`DoS`** (**Denial of Service**) is a cyberattack that floods a server with traffic! Read the question context carefully.
2. **Virus vs. Worm Trap:** A **Virus** requires a host file and human action (e.g., running an infected `.exe`) to spread; a **Worm** is standalone and spreads automatically across networks without a host file.
3. **SSD Volatility Trap:** SSDs use **NAND flash**, which is **non-volatile** (data persists after power-off), NOT volatile like DRAM!
