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
quickSummary: "1. VIRUS = Vital Information Resources Under Seize (host-attached, self-replicating malware requiring user execution to spread).\n2. DOS = Disk Operating System (classic single-user, single-tasking, command-line operating system such as MS-DOS).\n3. SSD = Solid-State Drive (fast, silent, shock-resistant non-volatile NAND flash storage with zero moving parts)."
memoryHook: "In the city archives, the silent light-up wall of cubbies is an SSD, the strict text-slip-only head clerk is DOS, and the forged sticky note stapled onto a ledger that photocopies itself when opened is a VIRUS!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Upgrading From a Spinning Carousel to a Silent Wall of Vaults.**
Picture a bustling municipal archives hall that stores millions of birth certificates and land deeds. For decades, files sat inside a noisy motorized carousel that had to spin round and round while a heavy mechanical arm swung back and forth to pull out a folder. Dropping or bumping the cabinet broke the spinning mechanism, and clerks wasted precious seconds waiting for the wheel to turn. One spring, the city replaces the carousel with a **silent electronic wall of solid cubbies** with zero wheels, zero motors, and zero swinging arms. Any folder lights up instantly on demand, survives bumps easily, uses far less electricity, and keeps every document completely safe even when the building's lights are switched off at night.

**Scene 2: The Strict Old-School Head Clerk.**
Running the archives desk back in the 1980s was a disciplined, no-nonsense **text-only head clerk**. There were no colorful picture buttons, no pointing pointers, and no juggling five tasks at once. If you wanted to inspect a drawer, copy a file, or erase an old receipt, you walked up and handed over an exact typed paper command slip — one job at a time. He was remarkably lightweight and fast because he spent zero energy painting decorative menus, though newcomers had to memorize his exact command vocabulary.

**Scene 3: The Sabotaging Sticky Memo.**
One rainy afternoon, a troublemaker slips a **forged sticky memo** stapled cleanly onto the inside cover of a normal tax ledger. On its own, that sticky memo cannot walk across the hallway — it sits quietly inside the folder doing nothing. The moment an unsuspecting clerk opens that ledger to read it, however, the memo secretly springs to life, photocopies itself onto other clean ledgers on the desk, scribbles over vital balance sheets, and slows the entire office down!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Silent wall of solid cubbies with zero moving parts (keeps data when power is off) | **SSD (Solid-State Drive)** — non-volatile secondary storage built on **NAND flash memory** chips with no spinning platters or mechanical arms |
| Noisy spinning carousel with a swinging arm | **HDD (Hard Disk Drive)** — legacy electromechanical storage using rotating magnetic platters and a read/write head |
| Strict text-slip-only head clerk running one task at a time | **DOS (Disk Operating System)** — classic single-user, single-tasking, command-line (CLI) operating system (e.g., `MS-DOS`, `PC-DOS`) |
| Forged sticky memo stapled to a normal ledger that copies itself when opened | **VIRUS (Vital Information Resources Under Seize)** — malicious self-replicating program that attaches to a host file and spreads when the user runs that host |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Verified Full Meanings & Technical Roles

| Acronym | Standard Exam Full Meaning | Core Technical Definition & Key Traits |
|---|---|---|
| **VIRUS** | **Vital Information Resources Under Seize** | A type of self-replicating malware that attaches its code to a legitimate host file (`.exe`, document macro, boot sector). It stays dormant until the host is executed, then replicates to other files and executes a payload (data corruption, theft, or system disruption). |
| **DOS** | **Disk Operating System** | A classic single-user, single-tasking operating system controlled strictly through a **Command-Line Interface (CLI)** (commands like `DIR`, `CD`, `COPY`, `DEL`, `FORMAT`) that resides on and manages disk storage without a built-in Graphical User Interface (GUI). Examples: `MS-DOS`, `IBM PC-DOS`, `FreeDOS`. |
| **SSD** | **Solid-State Drive** | High-speed **non-volatile** secondary storage that stores bits electrically in **NAND flash memory** transistors inside integrated circuits. Because it has no moving mechanical parts, it delivers microsecond random access, silent operation, low power draw, and strong shock resistance. |

### Architecture & Behavioral Comparison Snapshots

#### A. SSD vs. HDD (Storage Hardware Comparison)

| Feature | SSD (Solid-State Drive) | HDD (Hard Disk Drive) |
|---|---|---|
| **Storage Medium** | Semiconductor NAND flash memory chips | Rotating magnetic platters + actuator arm |
| **Access Time & Speed** | Microseconds (~0.1 ms); NVMe reaches 3,500–7,000+ MB/s | Milliseconds (~5–15 ms seek + rotational latency); ~100–200 MB/s |
| **Noise, Power & Shock** | Silent, low power, drop-resistant (no moving parts) | Audible spin/seek click, higher power, fragile to physical drops |
| **Cost per GB** | Higher per GB (dropping steadily) | Lower per GB (ideal for huge cold archives) |

#### B. VIRUS vs. Worm vs. Trojan (Malware Distinction)

```text
  VIRUS  ---> Attaches to a HOST file ---> Spreads when USER runs the host
  WORM   ---> Standalone program      ---> Self-propagates automatically over networks
  TROJAN ---> Disguised as useful app ---> Does NOT self-replicate; tricks user into installing it
```

### Why This Works & Why Not

- **Why SSDs Boot Operating Systems Dramatically Faster Than HDDs:** Booting an OS reads thousands of tiny scattered files. An HDD must physically move its actuator arm and wait for spinning platters for every random file (millisecond delays); an SSD addresses NAND flash pages purely electronically in microseconds.
- **Why Not Confuse `SSD` With `RAM`:** Both use fast solid-state silicon chips with zero moving parts, **but** RAM (DRAM) is **volatile** (wipes clean on power loss) and acts as primary memory, whereas an SSD uses **non-volatile** NAND flash to retain files permanently across reboots.
- **Why `VIRUS` Needs a Host File (Unlike a Worm):** By design, a computer virus injects its instructions into an existing executable or document so it borrows the host's execution trigger when a human clicks or opens the file. Note also that historically the term *virus* was borrowed from biology, and *Vital Information Resources Under Seize* became the widely tested ICT exam backronym.

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Write each exact full meaning verbatim** in bold on its own line (`Vital Information Resources Under Seize`, `Disk Operating System`, `Solid-State Drive`).
2. **Add 2 crisp technical sentences per term**:
   - **VIRUS:** Mention *host file attachment*, *self-replication upon execution*, and *malicious payload*.
   - **DOS:** Mention *single-user*, *single-tasking*, *CLI text commands (`DIR`, `COPY`)*, and `MS-DOS`.
   - **SSD:** Mention *non-volatile NAND flash*, *no moving parts*, *high speed*, and *shock resistance*.
3. **Include a mini 3-row SSD vs. HDD table** if the question carries higher marks (4–6 marks).

### High-Yield Exam Traps
1. **`DOS` vs. `DoS` Case-Sensitivity Trap:** All-caps **`DOS`** means **Disk Operating System**; mixed-case **`DoS`** means **Denial of Service** (a network flooding cyberattack). Always check surrounding context (`VIRUS` and `SSD` here confirm `Disk Operating System`!).
2. **Virus vs. Worm Trap:** If an MCQ says *"replicates automatically across a network without attaching to a host file"*, that is a **Worm**, NOT a **Virus**.
3. **SSD Volatility Trap:** SSDs are **non-volatile** secondary storage — never call an SSD volatile memory!
