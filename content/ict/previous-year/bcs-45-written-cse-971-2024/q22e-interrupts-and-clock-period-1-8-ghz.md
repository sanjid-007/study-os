---
id: bcs45-cse-q22e
title: Interrupts With Example & Clock Period Calculation for a 1.8 GHz Processor
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: CPU Interrupt Handling & Clock Frequency / Cycle Time
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 19
hasErrata: false
inMistakeVault: false
quickSummary: "1. An Interrupt is an urgent hardware or software signal that pauses the CPU's current program, saves execution state (Flags & PC/CS:IP) on the stack, runs an Interrupt Service Routine (ISR), and resumes smoothly via IRET.\n2. Main types: Hardware Interrupts (Maskable INTR like keyboard/mouse; Non-Maskable NMI like power failure) and Software Interrupts (programmed syscalls like INT 21H; exceptions like divide-by-zero).\n3. For f = 1.8 GHz = 1.8 * 10^9 Hz, clock period T = 1 / f = 1 / (1.8 * 10^9) = 5.556 * 10^-10 s = 0.5556 ns (555.56 ps)."
memoryHook: "An interrupt is a doorbell while reading: slip a bookmark onto your page (push PC & Flags to stack), answer the door (run ISR), and return to your exact sentence (IRET); meanwhile T = 1 / f turns 1.8 GHz into 5/9 ns = 0.5556 ns."
version: 1
tags:
  - interrupts
  - clock-period
  - computer-architecture
  - microprocessors
  - intel-8086
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define Interrupt with an example. If the processor speed is $1.8\text{ GHz}$, find the corresponding time period.

## Story Analogy: The Doorbell While Reading & the Superhuman Drummer

- **Interrupt = A Doorbell While Reading a Book:** Suppose you are deeply absorbed in reading a chapter (**Main Program**) when the **doorbell rings** (**Interrupt Signal**). You do NOT throw the book away and forget where you were — you finish your current sentence (**finish current instruction**), slip a **bookmark** onto the exact line (**push Flags & `CS:IP` onto the Stack**), walk over to handle the delivery (**execute the Interrupt Service Routine / ISR**), and then pull out your bookmark to resume reading from the very next word (**`IRET` — return from interrupt**)!
- **Clock Frequency vs. Time Period:** Picture a CPU clock as a superhuman drummer hitting **$1.8\text{ billion}$ beats every second ($1.8\text{ GHz}$)**. The **time period ($T$)** is simply the tiny gap between two back-to-back drumbeats: $1 \div 1.8\text{ billion} \approx \mathbf{0.5556\text{ nanoseconds}}$ (in that single clock tick, even a beam of light travels only about 16.7 centimeters!).

## Part 1: Definition & Types of Interrupts (With Examples)

An **Interrupt** is a high-priority asynchronous or synchronous signal sent by an external hardware device or internal software event requesting the processor to **temporarily suspend** its current program, attend to an urgent event via a dedicated handler called an **Interrupt Service Routine (ISR)**, and seamlessly resume the suspended program afterward.

### Interrupt Handling Lifecycle (5 Steps)

```text
Main Program running ---> Interrupt Triggered (Hardware or Software)
                                      |
                                      v
                        Finish current instruction
                                      |
                                      v
                  Push Flags + Return Address (CS:IP) to Stack
                                      |
                                      v
            Look up ISR address in Interrupt Vector Table (IVT) & Run ISR
                                      |
                                      v
          Execute IRET (Pop CS:IP + Flags) ---> Resume Main Program seamlessly
```

### Classification of Interrupts With Concrete Examples

1. **Hardware Interrupts** *(triggered by external devices via CPU pins)*:
   - **Maskable Interrupts (`INTR`):** Can be temporarily ignored/disabled by software (`CLI` clears the Interrupt Flag `IF = 0`).
     - *Example:* Pressing a key on a **keyboard**, clicking a **mouse**, or a **disk controller** signaling that a sector read has finished.
   - **Non-Maskable Interrupts (`NMI`):** Highest hardware priority — **cannot be disabled** by software (`CLI` has no effect).
     - *Example:* Imminent **power failure**, unrecoverable **RAM parity error**, or critical hardware overheating alert.
2. **Software Interrupts** *(triggered internally by executing instructions)*:
   - **Programmed Interrupts (System Calls):** Explicitly invoked by an instruction to request OS services.
     - *Example:* `INT 21H` in Intel 8086 DOS (to read keyboard input, print text, or terminate a program) or `syscall` in Linux.
   - **Exceptions / Traps:** Unplanned internal fault events generated automatically during execution.
     - *Example:* **Division by zero** (`INT 0` in 8086), **invalid opcode**, or a virtual-memory **page fault**.

## Part 2: Clock Time Period Calculation for a $1.8\text{ GHz}$ Processor

### Formula
The clock **time period ($T$)** (duration of one clock cycle) is the reciprocal of the clock **frequency ($f$)**:

$$T = \frac{1}{f}$$

### Step-by-Step Calculation

1. **Convert frequency from GHz to Hz:**
   $$f = 1.8\text{ GHz} = 1.8 \times 10^9\text{ Hz} = 1.8 \times 10^9\text{ cycles/second}$$

2. **Compute the time period $T$:**
   $$T = \frac{1}{1.8 \times 10^9\text{ s}^{-1}} = \frac{10}{18} \times 10^{-9}\text{ s} = \frac{5}{9} \times 10^{-9}\text{ s}$$

3. **Evaluate the decimal value ($\frac{5}{9} = 0.55555\dots$):**
   - **In seconds (scientific notation):**
     $$T \approx \mathbf{5.556 \times 10^{-10}\text{ seconds}}$$
   - **In nanoseconds ($1\text{ ns} = 10^{-9}\text{ s}$):**
     $$T \approx \mathbf{0.5556\text{ ns}}$$
   - **In picoseconds ($1\text{ ps} = 10^{-12}\text{ s}$):**
     $$T \approx \mathbf{555.56\text{ ps}}$$

### Sanity Check
$$f \times T = (1.8 \times 10^9\text{ Hz}) \times \left(\frac{5}{9} \times 10^{-9}\text{ s}\right) = \frac{9.0}{9} \times 10^0 = \mathbf{1}$$

## Written Exam Angle (How to Score Full Marks)

- **Part 1 (Interrupts — 2 marks):** Give the crisp 2-line definition, list Hardware (Maskable keyboard vs. Non-Maskable power-fail) and Software (`INT 21H` + Divide-by-zero exception) with concrete examples, and briefly note the **save-state -> ISR -> resume** cycle.
- **Part 2 (Numerical — 2 marks):** State $T = 1/f$, explicitly convert $1.8\text{ GHz} = 1.8 \times 10^9\text{ Hz}$, and present the final answer in **both** scientific seconds ($5.556 \times 10^{-10}\text{ s}$) and **nanoseconds ($0.5556\text{ ns}$)**!

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Instant Unit Conversion Cheat Sheet):**
  - $1\text{ MHz} \iff 1\,\mu\text{s}$ ($10^{-6}\text{ s}$)
  - $1\text{ GHz} \iff 1\text{ ns}$ ($10^{-9}\text{ s}$)
  - So for **any** speed in GHz, simply compute $1 / (\text{GHz})$ directly in **nanoseconds**! Examples: `2 GHz -> 0.5 ns`, `2.5 GHz -> 0.4 ns`, `1.8 GHz -> 1/1.8 = 0.5556 ns`!
- **MCQ Trap #2 (Interrupt vs. Polling):** Interrupt-driven I/O frees the CPU to do useful work until a device signals readiness; **Polling** forces the CPU to waste cycles repeatedly asking *"Are you ready yet?"* in a busy loop.
- **MCQ Trap #3 (8086 Interrupt Vector Table Size):** Intel 8086 stores **256 interrupt vectors** in the first **$1\text{ KB}$ (`00000H–003FFH`)** of RAM — each vector occupies **4 bytes** (2 bytes for `IP` + 2 bytes for `CS`).
