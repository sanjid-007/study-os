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
quickSummary: "1. An Interrupt is a high-priority hardware or software signal that pauses the CPU's current program, saves execution state (Flags and CS:IP/PC) onto the stack, executes an Interrupt Service Routine (ISR), and resumes cleanly via IRET.\n2. Interrupt types: Hardware (Maskable INTR like keyboard/mouse; Non-Maskable NMI like power failure) and Software (programmed system calls like INT 21H; exceptions like divide-by-zero).\n3. For f = 1.8 GHz = 1.8 * 10^9 Hz, clock time period T = 1 / f = 1 / (1.8 * 10^9) = 5.556 * 10^-10 s = 0.5556 ns (555.56 ps)."
memoryHook: "An interrupt is Tariq's doorbell while reading a novel -- finish the sentence, slip a bookmark onto the line, handle the visitor, and resume at the exact next word -- while a 1.8 billion-beat-per-second drummer leaves 1 / 1.8 GHz = 0.5556 ns between beats."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why Checking the Front Door Every Ten Seconds Fails:** Imagine Tariq reading a thick novel at home while expecting a courier parcel sometime before evening. If he stood up every ten seconds, walked to the front door, peeked outside, and returned to his chair, he would waste the whole afternoon pacing and barely finish two pages. That is why his home has a doorbell: Tariq reads smoothly at full speed and pauses only the exact moment a chime asks for attention.

**Scene 2 -- Pausing Cleanly for Urgent Chimes:** Mid-paragraph, the doorbell rings. Tariq does not toss his book aside and lose his place. He finishes the current sentence, slips a bright bookmark onto the exact next line, and sets his glasses neatly on the armrest to preserve where he left off. Not every chime carries equal priority: a routine delivery bell can be muted temporarily with a "Do Not Disturb" button, whereas a shrill smoke alarm can never be silenced. Sometimes Tariq pauses himself deliberately -- calling the building caretaker over the intercom for help -- or freezes unexpectedly on a torn, unreadable page. After following the right checklist to handle the event, he returns, pulls out the bookmark, and continues from the very next word.

**Scene 3 -- Measuring the Gap Between Superhuman Drumbeats:** Now picture a tireless drummer tapping a steady beat on Tariq's desk. At 2 beats per second, each beat lasts half a second. If a superhuman drummer strikes 1.8 billion beats every second, the tiny gap between two back-to-back beats shrinks to 1 divided by 1.8 billion seconds -- just over half a billionth of a second!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Walking to the front door every 10 seconds to peek | **Polling (Busy-Waiting)** -- CPU wastes cycles repeatedly checking if a device is ready |
| Doorbell chime calling Tariq away from his book | **Interrupt Signal** -- urgent event requesting temporary CPU attention |
| Finishing the sentence already being read | **Completing the Current Instruction** before servicing the interrupt |
| Slipping a bookmark on the next line & setting glasses down | **Saving Context on the Stack** (pushing `Flags` register and return address `CS:IP` / `PC`) |
| Following the right checklist to handle the delivery | **Interrupt Service Routine (ISR)** located via the **Interrupt Vector Table (IVT)** |
| Returning to the chair and pulling out the bookmark | **`IRET` (Return from Interrupt)** -- pops saved `CS:IP` and `Flags` to resume seamlessly |
| Delivery bell muted by a "Do Not Disturb" button | **Maskable Hardware Interrupt (`INTR`)** -- disabled when `CLI` clears Interrupt Flag (`IF = 0`) |
| Shrill smoke alarm that can never be muted | **Non-Maskable Interrupt (`NMI`)** -- highest hardware priority, ignores `CLI` (e.g., power fail) |
| Picking up the intercom to ask the caretaker for a service | **Programmed Software Interrupt / System Call** (e.g., `INT 21H` in 8086 DOS, `syscall` in Linux) |
| Hitting a torn, unreadable page midway | **Exception / Trap** -- internal fault triggered during execution (e.g., divide-by-zero) |
| Drummer's beats per second (1.8 billion/sec) | **Processor Clock Frequency ($f$)** measured in Hertz ($1.8\text{ GHz} = 1.8 \times 10^9\text{ Hz}$) |
| Tiny gap between two consecutive drumbeats | **Clock Time Period ($T$)** -- duration of one clock cycle ($T = 1/f \approx 0.5556\text{ ns}$) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Definition, Lifecycle & Classification of Interrupts

An **Interrupt** is a high-priority hardware or software signal that requests the processor to **temporarily suspend** its currently executing program, save its execution context, execute a dedicated handler called an **Interrupt Service Routine (ISR)**, and then resume the interrupted program from the exact point where it paused.

```text
Main Program running ---> Interrupt Triggered (Hardware Pin or Software Instruction)
                                       |
                                       v
                         Finish current instruction
                                       |
                                       v
              Push Flags + Return Address (CS:IP / PC) onto Stack
                                       |
                                       v
        Look up ISR starting address in Interrupt Vector Table (IVT)
                                       |
                                       v
                    Execute Interrupt Service Routine (ISR)
                                       |
                                       v
         Execute IRET (Pop CS:IP + Flags) ---> Resume Main Program seamlessly
```

**Major Types of Interrupts With Concrete Examples:**

1. **Hardware Interrupts** *(asynchronous signals arriving from external devices via CPU pins)*:
   - **Maskable Interrupt (`INTR`):** Can be temporarily masked (ignored) by software via the `CLI` instruction (clearing the Interrupt Flag `IF = 0`) and re-enabled via `STI` (`IF = 1`).
     - *Examples:* Pressing a key on a **keyboard**, moving/clicking a **mouse**, or a **disk controller** signaling DMA transfer completion.
   - **Non-Maskable Interrupt (`NMI`):** Cannot be disabled by software; reserved for catastrophic emergencies.
     - *Examples:* Imminent **power failure**, uncorrectable **RAM parity error**, or critical thermal shutdown alert.
2. **Software Interrupts** *(synchronous events triggered inside the CPU while executing instructions)*:
   - **Programmed Interrupts (System Calls):** Explicitly invoked by program code to request Operating System services.
     - *Examples:* `INT 21H` in Intel 8086 DOS (console I/O, file operations, program exit) or `syscall` in Linux.
   - **Exceptions / Traps:** Automatic internal alerts triggered by abnormal instruction execution.
     - *Examples:* **Division by zero** (`INT 0` in 8086), **invalid opcode**, or a virtual-memory **page fault**.

### Comparison: Interrupt-Driven I/O vs. Polling

| Dimension | Interrupt-Driven I/O | Polling (Programmed I/O) |
|---|---|---|
| **Who Initiates Transfer?** | Peripheral device signals the CPU when ready | CPU repeatedly checks device status flag in a loop |
| **CPU Utilization** | **High** (CPU runs useful work until interrupted) | **Low** (CPU wastes cycles busy-waiting) |
| **Response Latency** | Very fast and event-driven | Depends on polling interval |
| **Hardware Complexity** | Needs interrupt controller (e.g., 8259A PIC) & IVT | Very simple hardware, no vector table required |

### Part B: Step-by-Step Clock Period Calculation for a $1.8\text{ GHz}$ Processor

**Governing Formula:**
The **clock time period ($T$)** -- the duration of one clock cycle -- is the exact reciprocal of the **clock frequency ($f$)**:

$$T = \frac{1}{f}$$

**Step 1 -- Convert frequency from Gigahertz ($\text{GHz}$) to Hertz ($\text{Hz}$):**
Since $1\text{ GHz} = 10^9\text{ Hz}$:

$$f = 1.8\text{ GHz} = 1.8 \times 10^9\text{ Hz} = 1.8 \times 10^9\text{ cycles/second}$$

**Step 2 -- Substitute into $T = \frac{1}{f}$:**

$$T = \frac{1}{1.8 \times 10^9\text{ s}^{-1}} = \frac{10}{18} \times 10^{-9}\text{ s} = \frac{5}{9} \times 10^{-9}\text{ s}$$

**Step 3 -- Express the result cleanly in standard units ($\frac{5}{9} = 0.55555\dots$):**
- **In seconds (scientific notation):**
  $$T \approx \mathbf{5.556 \times 10^{-10}\text{ s}}$$
- **In nanoseconds ($1\text{ ns} = 10^{-9}\text{ s}$):**
  $$T \approx \mathbf{0.5556\text{ ns}}$$
- **In picoseconds ($1\text{ ps} = 10^{-12}\text{ s}$):**
  $$T \approx \mathbf{555.56\text{ ps}}$$

**Verification Check:**
$$f \times T = (1.8 \times 10^9\text{ Hz}) \times \left(\frac{5}{9} \times 10^{-9}\text{ s}\right) = \frac{9.0}{9} \times 10^0 = \mathbf{1}$$

### Why This Works & Why Not

- **Why interrupts beat polling:** Slow peripherals (like a keyboard typing 5 keys/second) are millions of times slower than a $1.8\text{ GHz}$ CPU. Polling wastes billions of cycles waiting; interrupts let the CPU execute productive programs until an actual I/O event arrives.
- **Why context is saved on a Stack (LIFO) instead of a single fixed register:** A higher-priority interrupt can interrupt an ISR that is already running (**nested interrupts**). A Last-In-First-Out stack preserves every suspended return address and flag state cleanly without overwriting earlier bookmarks.
- **Why NMI cannot be masked:** If a buggy kernel cleared `IF = 0` inside an infinite loop right as mains power failed, masking the power-fail signal would prevent emergency state saving and corrupt persistent storage.
- **Why doubling frequency halves the time period:** Frequency counts cycles *per second* while period measures seconds *per cycle*, so they are strict reciprocals ($T \propto 1/f$). A faster clock shrinks the window available for combinational logic to settle inside each pipeline stage.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Interrupt Definition & Lifecycle (2 marks):** Write the formal 2-line definition, sketch the 5-step flow (`Finish current instruction -> Save Flags & PC/CS:IP -> IVT lookup -> Run ISR -> IRET resume`), and give concrete examples of **Hardware** (Maskable keyboard, Non-Maskable power failure) and **Software** (`INT 21H`, divide-by-zero exception).
2. **Clock Period Numerical (2 marks):** State $T = 1/f$, show the explicit conversion $1.8\text{ GHz} = 1.8 \times 10^9\text{ Hz}$, simplify $\frac{1}{1.8} = \frac{5}{9} \approx 0.5556$, and box the final answer in **seconds ($5.556 \times 10^{-10}\text{ s}$)**, **nanoseconds ($0.5556\text{ ns}$)**, and **picoseconds ($555.56\text{ ps}$)**.

### High-Yield Exam Traps
- **Trap 1 -- Instant GHz-to-ns Mental Shortcut:** Because $1\text{ GHz} = 10^9\text{ Hz}$ and $1\text{ ns} = 10^{-9}\text{ s}$, for *any* clock speed in $\text{GHz}$, computing $1 / (\text{speed in GHz})$ yields the period **directly in nanoseconds** (e.g., $2\text{ GHz} \to 0.5\text{ ns}$, $1.8\text{ GHz} \to 0.5556\text{ ns}$). Similarly, $1\text{ MHz} \iff 1\,\mu\text{s}$.
- **Trap 2 -- Confusing `RET` With `IRET`:** A normal procedure call returns with `RET` (pops only `IP`/`CS:IP`), whereas an ISR must return with **`IRET`**, which restores **both** the saved `CS:IP` **and** the saved `Flags` register.
- **Trap 3 -- Intel 8086 IVT Size:** The 8086 Interrupt Vector Table holds **256 interrupt vectors** in the first **$1\text{ KB}$ (`00000H`--`003FFH`)** of RAM, with **4 bytes per vector** (2 bytes for `IP` + 2 bytes for `CS`).
