---
id: bcs43-ict-2023-q2
title: Main Functions of an Operating System and Two Popular Examples
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Operating System Overview & Core Functions
itemType: written
category: previous-year
difficulty: easy
examSlug: bcs-43-written-ict-2023
examInstitute: "43rd BCS (BPSC)"
examPost: "Written Exam (ICT)"
examYear: 2023
examAuthority: "BPSC"
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. An Operating System (OS) is system software acting as the bridge between users/applications and computer hardware, managing all resources fairly and safely.\n2. Its core functions are Process Management, Memory Management, File Management, Device/I-O Management, Security & Protection, User Interface/Coordination, and Error Detection.\n3. Two widely used popular Operating Systems are Microsoft Windows and Linux (other major examples include macOS and Android)."
memoryHook: "An Operating System is the Hotel General Manager: assigning rooms cleanly (Memory), scheduling staff shifts (CPU/Processes), organizing locked filing cabinets (Files), sharing the single hotel printer (Devices), checking guest keycards (Security), and logging broken bulbs (Error Detection)."
version: 1
tags:
  - operating-systems
  - os-functions
  - process-management
  - memory-management
  - bcs-43
  - bpsc
  - written
---

## Problem Statement

What are the **main functions of an Operating System**? Name **two popular Operating Systems**. *(Original prompt: একটি অপারেটিং সিস্টেম এর প্রধান কাজগুলো কী কী? দুটি জনপ্রিয় অপারেটিং সিস্টেম এর নাম লিখুন।)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — A Busy Hotel Without a Manager:** Imagine a 100-room city hotel with guests arriving nonstop, only one elevator, one front-desk printer, and a shared storeroom. If there were no General Manager, two guests would walk into the same bedroom at midnight, three people would print on top of each other's paper, anyone could open someone else's safe, and nobody would notice when the water heater broke.

**Scene 2 — Enter the Hotel General Manager:** Now place a sharp, organized General Manager at the center of the hotel. Guests never have to wire electricity or fix plumbing themselves — they simply ask the front desk, and the Manager quietly coordinates every resource behind the scenes:
- **Room Assignment:** Tracks which rooms are free and which are occupied, gives each arriving guest a clean private room, and reclaims the room the moment they check out.
- **Staff Shift Scheduling:** When five guests need room service at once, the Manager rotates staff quickly in fair turns so nobody waits forever.
- **Locked Filing Cabinets:** Organizes every guest record into labeled folders and drawers so documents are found in seconds and never mixed up.
- **Shared Equipment Control:** Places a polite queue in front of the single hotel printer and elevator so jobs finish cleanly one by one.
- **Keycard Security:** Ensures every guest can open only their own room and blocks intruders from entering staff-only zones.
- **Front Desk & Maintenance Logs:** Gives guests a simple counter to talk to, monitors how fast requests are served, and records detailed incident reports whenever something malfunctions.

**Scene 3 — Why Guests Love It:** Because the General Manager handles every messy detail safely and invisibly, guests can focus purely on enjoying their stay.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| The Hotel General Manager sitting between guests and building systems | **Operating System (OS)** — system software bridging users/apps and raw hardware. |
| Assigning free bedrooms and reclaiming them at checkout | **Memory Management** — allocating and deallocating RAM safely among running programs. |
| Rotating staff fairly across competing guest requests | **Processor / Process Management** — CPU scheduling, context switching, and process synchronization. |
| Organizing records into labeled cabinets and folders | **File Management** — directory hierarchy, file creation/deletion, permissions, and disk storage mapping. |
| Queuing jobs for the single printer and elevator | **Device (I/O) Management** — coordinating peripherals via device drivers, buffers, and spooling. |
| Keycards blocking guests from entering each other's rooms | **Security & Protection** — user authentication, access control, and memory isolation. |
| Front desk counter and performance/maintenance logs | **User Interface (GUI/CLI), Performance Accounting & Error Detection** (logs, dumps, recovery). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of an Operating System

An **Operating System (OS)** is the core system software that acts as an **intermediary between computer users/application programs and physical computer hardware**. It has two overarching goals: making the computer convenient to use (abstraction) and utilizing hardware resources efficiently and securely (resource allocation).

### Main Functions of an Operating System

1. **Memory Management:**
   - Keeps track of every byte/frame of Primary Memory (RAM) — which parts are in use and by which process, and which parts are free.
   - Allocates memory when a process requests it and deallocates (reclaims) it when the process finishes.
   - Supports **Virtual Memory** (paging/swapping) so multiple large programs can run smoothly even when physical RAM is limited.

2. **Processor (Process) Management:**
   - Manages the full lifecycle of running programs (**processes** and **threads**): creation, scheduling, suspension, synchronization, and termination.
   - Uses **CPU Scheduling algorithms** (such as Round Robin, Priority, Multilevel Feedback Queue) to share CPU cores fairly among competing processes so multitasking feels seamless.
   - Handles **inter-process communication (IPC)** and prevents/resolves **deadlocks**.

3. **Device (I/O) Management:**
   - Tracks all attached hardware devices (keyboard, SSD, printer, network card, display) using **device drivers** and **I/O controllers**.
   - Decides which process gets a device, when, and for how long, using **buffering**, **caching**, and **spooling** (e.g., print queue) to match fast CPUs with slower peripherals.

4. **File Management:**
   - Organizes raw disk sectors into human-friendly **files and directories (folders)**.
   - Handles creating, reading, writing, renaming, copying, backing up, and deleting files while enforcing file ownership and read/write/execute permissions.

5. **Security and Protection:**
   - Protects user data and system resources from unauthorized access via passwords, biometrics, encryption, and access control lists (ACLs).
   - Enforces **process isolation** (user mode vs. kernel mode) so one buggy program cannot overwrite another program's memory or crash the OS.

6. **Job Accounting and System Performance Control:**
   - Monitors CPU usage, RAM consumption, response times, and disk I/O to keep track of resource usage per user/process and tune overall system throughput.

7. **User Interface (Coordination with Users & Software):**
   - Provides a **Graphical User Interface (GUI)** (windows, icons, touch) and/or **Command-Line Interface (CLI)** (terminal/shell) so users can interact with hardware effortlessly.
   - Coordinates compilers, interpreters, and libraries so applications can request hardware services cleanly via **system calls**.

8. **Error Detection and Handling:**
   - Continuously watches for hardware faults (memory parity errors, disk read failures, power drops) and software errors (division by zero, illegal memory access).
   - Logs error messages, generates crash dumps/traces for debugging, and isolates failing processes to keep the overall machine running.

### Two Popular Operating Systems

1. **Microsoft Windows** (e.g., Windows 10, Windows 11) — the most widely used desktop and enterprise workstation OS, known for its user-friendly GUI and broad software/hardware ecosystem.
2. **Linux** (e.g., Ubuntu, Fedora, Debian, Red Hat) — a powerful open-source Unix-like OS dominating cloud servers, supercomputers, cybersecurity, and developer workstations.

*(Other notable popular operating systems include **macOS** for Apple computers and **Android / iOS** for smartphones.)*

### Why This Works & Why Not

- **Why centralized OS control works:** Applications simply call standardized **system calls** (like `open()`, `read()`, `malloc()`) instead of writing custom low-level code for every brand of hard drive or printer. One OS update secures and accelerates every app running on top of it.
- **Why letting apps access hardware directly fails:** Without an OS acting as referee, a single misbehaving app could monopolize 100% of the CPU forever, overwrite another app's bank password in RAM, or send garbled bytes to the hard disk simultaneously with another program, corrupting the entire file system.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Begin with a crisp 2-line **definition** of an Operating System (intermediary + resource manager).
2. List **6 to 8 core functions** with bold headings and 2–3 clear sentences each (always include **Memory, Process, File, Device/I-O, Security, User Interface, and Error Detection**).
3. Clearly answer the second part of the prompt in a dedicated final line: name **two popular Operating Systems** (e.g., **Windows** and **Linux**) with a 1-line note on each.

### High-Yield Exam Traps
- **Trap 1 — Skipping the second sub-question:** In the rush of writing 7–8 OS functions, many students forget to name two popular Operating Systems at the end and lose easy guaranteed marks.
- **Trap 2 — Naming application software as an OS:** Never list *MS Office*, *Chrome*, or *Oracle* as an Operating System — those are application programs that run *on top* of an OS.
- **Trap 3 — Writing vague one-word bullets:** Writing just "Memory, CPU, Files" without briefly explaining *what* the OS actually does (allocating/deallocating, scheduling, organizing/protecting) earns only partial credit.
