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
quickSummary: "1. Volatile memory needs continuous electrical power and wipes clean instantly on power loss (DRAM main memory, SRAM CPU cache, CPU registers).\n2. Non-volatile memory retains data permanently without power (primary ROM family: MROM, PROM, EPROM, EEPROM, Flash; secondary SSD, HDD, optical discs).\n3. Key distinction: RAM is volatile primary memory, whereas ROM is non-volatile primary memory -- never equate 'primary' with 'volatile'."
memoryHook: "During a town-hall blackout, the electrically lit drafting board wipes completely dark (Volatile RAM/Cache), while the engraved brass wall plaque (ROM) and ink ledger book (SSD/HDD) keep every word intact!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Glowing Board and Scratch Glass:** Village treasurer Rafiq is drafting the annual festival budget inside a town hall prone to evening power cuts. In front of him stands a large, electrically powered glowing board where he can scribble, erase, and recalculate totals effortlessly. Its glowing lines slowly fade unless a gentle electrical pulse refreshes them every split second. Right beside his elbow sits a smaller, far pricier crystal scratch glass holding the exact numbers he is summing this instant — blazingly fast and needing no re-tracing while electricity flows.

**Scene 2 — The Brass Plaque and Ink Ledger:** Bolted to the wall is an engraved brass plaque bearing the hall's permanent opening-ceremony rules, stamped at the foundry so nobody can erase them. On the wooden desk rests a thick ink-and-paper ledger book. Writing into the ledger takes longer than scribbling on the glowing board, so Rafiq runs live drafts on the glowing board first and copies finished pages into the ledger.

**Scene 3 — The Blackout and Why Both Are Needed:** Suddenly, a storm knocks out the town's electricity! Both the glowing board and crystal scratch glass go pitch black instantly — every unsaved figure vanishes forever. When Rafiq lights a lantern, the brass wall plaque and every finalized ink page in the ledger remain untouched. Why didn't Rafiq abandon the fragile glowing board and do all scratch math straight in the ink ledger? Flipping pages and rewriting ink ten thousand times a minute would freeze the meeting; he needs *both* blazingly fast temporary workspaces and permanent records.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Electrically lit glowing board that wipes dark on blackout | **Volatile Memory (RAM)** — requires continuous electrical power to hold active data and programs; clears instantly when power drops. |
| Large glowing board needing constant periodic electrical pulses | **DRAM (Dynamic RAM)** — stores each bit in a tiny capacitor + transistor; must be periodically refreshed; serves as main system memory. |
| Tiny, pricier scratch glass beside Rafiq's elbow needing no refresh | **SRAM (Static RAM)** — stores each bit in a flip-flop circuit (typically 6 transistors); needs no refresh; ultra-fast and used for **CPU Cache (L1/L2/L3)**. |
| Engraved brass plaque with permanent opening rules intact in the dark | **ROM (Read-Only Memory)** — **non-volatile primary memory** soldered on the motherboard holding permanent startup firmware (BIOS/UEFI). |
| Thick ink-and-paper ledger keeping finalized pages safely without power | **Non-Volatile Secondary Storage (SSD, HDD, Optical Discs)** — permanent high-capacity storage preserving OS, apps, and user files across power cycles. |
| Copying finished board totals into the ink ledger before the blackout | **Saving a file (`Ctrl+S`)** — flushing active edited data from volatile RAM down to non-volatile Flash/SSD or HDD storage. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Volatile Memory

**Volatile memory** is computer memory that **requires a continuous electrical power supply** to maintain its stored bits. The moment power is cut or interrupted, all contents are lost immediately.

- **Role:** Acts as the CPU's high-speed working space holding the running Operating System, active applications, open files, and intermediate calculations.
- **Core Examples:**
  - **DRAM (Dynamic Random Access Memory):** Each memory cell uses **1 transistor + 1 microscopic capacitor** (`1T1C`). Because capacitors leak electrical charge within milliseconds, a memory controller must **periodically refresh** every row. High density and affordable — used for main system RAM (DDR4/DDR5).
  - **SRAM (Static Random Access Memory):** Each cell uses a **latch/flip-flop** (typically **6 transistors**, `6T`). Holds its bit indefinitely as long as power is supplied with **no refresh cycle**. Much faster, larger per bit, and far more expensive — used inside **CPU Cache (L1, L2, L3)**.
  - **CPU Registers:** Flip-flop storage directly inside the CPU core (fastest volatile storage in the entire machine, sub-nanosecond access).

### 2. Non-Volatile Memory

**Non-volatile memory** preserves its stored binary data **permanently even when electrical power is removed**. Turning off or unplugging the machine leaves every stored bit intact.

- **Primary Non-Volatile Example — ROM (Read-Only Memory) Family:**
  - **MROM (Mask ROM):** Permanently hard-wired during factory silicon fabrication; cannot be modified afterward.
  - **PROM (Programmable ROM):** Manufactured blank; programmed **once** by selectively blowing microscopic internal fuses.
  - **EPROM (Erasable PROM):** Erased completely by exposing the chip's quartz window to **ultraviolet (UV) light**, then reprogrammed.
  - **EEPROM (Electrically Erasable PROM):** Erased and rewritten **electrically** byte-by-byte in-circuit without physical removal.
  - **Flash Memory (NAND / NOR):** High-speed block-erasable evolution of EEPROM powering **SSDs, USB pen drives, SD cards, smartphone storage, and modern UEFI BIOS chips**.
- **Secondary Non-Volatile Examples:** **HDDs** (spinning magnetic platters), **SSDs** (NAND Flash), **Optical Discs** (CD/DVD/Blu-ray), and **Magnetic Tape** (archival backup).

### Concrete Walkthrough: What Happens During a Sudden Power Cut?

Trace editing `essay.docx` on a desktop PC without a UPS:

1. **Opening the file:** The OS copies `essay.docx` from **non-volatile SSD** into **volatile DRAM** so the CPU can read and edit characters in nanoseconds.
2. **Typing 3 new paragraphs (unsaved):** Those keystrokes live exclusively in **volatile DRAM** (and briefly in **volatile SRAM Cache**).
3. **Power fails:** DRAM capacitors discharge within milliseconds and SRAM latches drop to zero — the 3 unsaved paragraphs vanish, while the earlier saved copy on the **SSD** survives untouched.
4. **Power returns:** Because **DRAM is completely empty**, the CPU wakes up by reading permanent boot instructions from **non-volatile ROM (BIOS/UEFI Flash)**, which then reloads the Operating System from the **SSD** back into fresh **DRAM**.

### Side-by-Side Comparison: Volatile vs. Non-Volatile Memory

| Criterion | Volatile Memory | Non-Volatile Memory |
|---|---|---|
| **Power Dependency** | Requires constant electricity; data **vanishes** immediately on power loss. | Retains stored data **permanently** even with power off. |
| **Access Speed** | **Extremely fast** (nanoseconds for DRAM/SRAM). | Slower than RAM (microseconds for Flash/ROM; milliseconds for HDD). |
| **CPU Direct Addressability** | Directly addressable by the CPU over the memory bus. | Primary **ROM** is CPU-direct; secondary **SSD/HDD** loads into RAM first. |
| **Cost & Capacity** | Higher cost per GB; smaller typical capacity (8–64 GB RAM; MBs of Cache). | Lower cost per GB; massive capacity (hundreds of GBs to multi-TB). |
| **Write Endurance & Role** | Virtually unlimited fast read/write cycles; active execution workspace. | Permanent boot code (ROM) and long-term file/OS persistence (Flash wears over finite erase cycles). |
| **Key Examples** | **DRAM, SRAM (Cache), CPU Registers** | **ROM (MROM/PROM/EPROM/EEPROM), Flash/SSD, HDD, Optical Discs** |

### Why This Works & Why Not

- **Why computers use a hybrid memory hierarchy:** Combining tiny ultra-fast volatile SRAM/DRAM with huge cheap non-volatile Flash/HDD gives the CPU near-instantaneous working speed *and* affordable permanent storage simultaneously.
- **Why pure non-volatile (replacing RAM with SSD/ROM) fails:** Even fast NVMe SSDs are orders of magnitude slower in random byte access than DRAM and suffer finite write/erase wear limits — running live CPU variables straight off Flash would cripple performance and burn out the storage cells rapidly.
- **Why pure volatile (no ROM/SSD) fails:** Every single time the machine lost power, both the boot instructions and every user file would evaporate permanently, leaving an empty machine unable even to start itself.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Blueprint:**
  1. Define **Volatile** and **Non-Volatile Memory** cleanly in 2 sentences each.
  2. Explicitly explain **DRAM (capacitor + refresh)** vs. **SRAM (flip-flop, cache, no refresh)** under Volatile Memory, and list the **ROM evolution (MROM -> PROM -> EPROM -> EEPROM -> Flash)** plus **SSD/HDD** under Non-Volatile Memory.
  3. Close with a neat **6-row comparison table** covering Power Dependency, Speed, CPU Access, Cost/Capacity, Role, and Examples.
- **Common Exam Traps:**
  - **Trap 1 — "All Primary Memory is Volatile":** **FALSE!** Both RAM and ROM are **Primary Memory** (directly accessed by the CPU), yet **RAM is volatile** while **ROM is non-volatile**.
  - **Trap 2 — EPROM vs. EEPROM Erasure:** **EPROM** requires **ultraviolet (UV) light** through a quartz window to erase the entire chip, whereas **EEPROM** and **Flash** are erased **electrically**.
  - **Trap 3 — Mixing DRAM and SRAM Roles:** Main system memory sticks are **DRAM** (slower, cheaper, needs refresh); **CPU Cache** is **SRAM** (faster, costlier, no refresh).
