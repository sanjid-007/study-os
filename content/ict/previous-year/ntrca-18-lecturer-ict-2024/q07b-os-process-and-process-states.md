---
id: ntrca18-lec-2024-q7b
title: What Is a Process? Five OS Process States, Transitions & State Diagram
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Process Management & Process Lifecycle
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Process is an active program in execution -- distinct from a passive program file sitting on disk -- comprising executable code (text), data, heap, stack, and a Process Control Block (PCB).\n2. Every process passes through 5 standard OS states: New (being created), Ready (in RAM waiting for CPU), Running (actively executing on a CPU core), Waiting/Blocked (paused for I/O or an event), and Terminated (finished, resources reclaimed).\n3. Crucial transition rule: A Waiting/Blocked process NEVER jumps directly to Running when I/O finishes -- it MUST return to the Ready queue first to wait its turn for the CPU!"
memoryHook: "Visiting a busy one-doctor clinic: Register at front desk (New) -> Sit in waiting lounge (Ready) -> Inside doctor's room (Running) -> Step out to lab for a blood test (Waiting/Blocked) -> Return to waiting lounge with lab report (Ready!) -> Go home (Terminated)!"
version: 1
tags:
  - process
  - process-states
  - pcb
  - context-switch
  - operating-systems
  - ntrca
  - written
---

## Problem Statement

What is a **Process** in an Operating System? Describe the **five standard Process States** and their transitions with a clearly labeled **Process State Transition Diagram**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: A Recipe Book on a Shelf vs. Actually Cooking Dinner.**
Look at a printed cookbook sitting quietly on your kitchen shelf — it doesn't chop onions, heat oil, or make any mess. That passive book on disk is a **Program**. The moment you open the cookbook, turn on the stove, pull out bowls, and remember *"I am currently on Step 4 of 10"*, that live, active cooking activity is a **Process**! (You can even cook two separate pots of the exact same recipe at once — 1 program, 2 processes!)

**Scene 2: A Patient's Five Stages at a Busy Single-Doctor Clinic.**
Now follow one patient (a Process) visiting a clinic that has only **one doctor** (a single CPU core):
1. **Registration (`New`):** You arrive at reception; the nurse creates your medical chart (`PCB`) and admits you into the clinic.
2. **Waiting Lounge (`Ready`):** You sit in the waiting room completely prepared to see the doctor — you only need the doctor to call your name!
3. **Consultation Room (`Running`):** You are right inside the doctor's office being examined! *(Only 1 patient can be inside per doctor at any moment!)*
4. **X-Ray / Blood-Test Lab (`Waiting / Blocked`):** Halfway through, the doctor says *"Go get a blood test first — I'll see the next patient while you wait."* You leave the doctor's room and pause in the lab until the slow lab report is done.
   - *Important rule:* When your lab report is ready, you do **NOT** barge straight back into the doctor's room while someone else is inside — you walk back to the **Waiting Lounge (`Ready`)**!
   - Also, if your 10-minute slot expires while you're still talking, the receptionist gently sends you back to the **Waiting Lounge** so other patients get fair turns!
5. **Check-Out (`Terminated`):** Treatment is finished; the clinic closes your chart and frees your lounge seat!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact OS Term & What It Does |
|---|---|
| Closed cookbook sitting passively on the shelf | **Program:** Passive executable file stored on secondary storage (SSD/HDD) |
| Live active cooking session tracking current step & pots | **Process:** Active program in execution (Code + Data + Stack + Heap + CPU registers) |
| Patient's medical folder tracking ID, status & notes | **PCB (Process Control Block):** OS kernel data structure storing PID, Process State, Program Counter, Registers, and Memory limits |
| Registration -> Lounge -> Doctor -> Lab -> Check-out | **5 Process States:** `New` -> `Ready` -> `Running` -> `Waiting (Blocked)` -> `Terminated` |
| Receptionist calling the next patient into the doctor's room | **Short-Term Scheduler (CPU Dispatcher):** Selects a `Ready` process and assigns it the CPU (`Ready -> Running`) |
| 10-minute slot expiring, sending patient back to lounge | **Time-Quantum Preemption / Interrupt (`Running -> Ready`):** Keeps multitasking fair |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of a Process

A **Process** is an **active program in execution** — the fundamental unit of work managed by an Operating System. While a **program** is a passive binary file on disk, a **process** lives in RAM and owns:
1. **Text section** (machine instructions),
2. **Data section** (global/static variables),
3. **Heap** (dynamically allocated memory),
4. **Stack** (function calls, local variables, return addresses), and
5. **PCB (Process Control Block)** maintained by the OS kernel.

### Labeled 5-State Process Lifecycle Diagram

```text
                                 Interrupt / Time-Slice Expired
                             +------------------------------------+
                             |                                    |
                             v                                    |
  +-------+   Admitted   +-------+   Scheduler Dispatch   +---------+   Exit   +------------+
  |  NEW  | -----------> | READY | ---------------------> | RUNNING | -------> | TERMINATED |
  +-------+  (Long-Term) +-------+     (Short-Term)       +----+----+          +------------+
                             ^                                 |
                             |                                 | I/O or Event Wait
                             |  I/O or Event Completion        | (e.g., disk read)
                             |                                 v
                             |                          +-------------+
                             +------------------------- |   WAITING   |
                                                        |  (BLOCKED)  |
                                                        +-------------+
```

### Detailed Role of Each of the 5 Process States

| # | Process State | Exact Meaning & What Happens | Outgoing Transitions |
|---|---|---|---|
| **1** | **`New`** | Process is being created: OS allocates a unique PID, initializes its **PCB**, and prepares to load it into RAM. | `New -> Ready` (admitted by Long-Term Scheduler) |
| **2** | **`Ready`** | Process is loaded in main memory (RAM) with all resources it needs **except the CPU**, waiting inside the **Ready Queue**. | `Ready -> Running` (dispatched by Short-Term CPU Scheduler) |
| **3** | **`Running`** | Process's instructions are actively executing on a CPU core (at most 1 running process per core at any instant). | `Running -> Ready` (time quantum expired / preemption); `Running -> Waiting` (requests I/O, sleep, or lock); `Running -> Terminated` (normal exit or fatal error) |
| **4** | **`Waiting` (`Blocked`)** | Process cannot continue even if the CPU were free because it is waiting for a slow external event (disk read, keyboard input, network packet, or mutex lock). | `Waiting -> Ready` (event/I/O completes; placed back in Ready Queue) |
| **5** | **`Terminated`** | Process has finished execution (or was killed). OS closes open files, frees RAM/locks, and eventually removes its PCB after parent reads exit status. | None (end of lifecycle) |

### Why This Works & Why Not

- **Why a `Waiting (Blocked)` process NEVER transitions directly to `Running`:** When your disk read completes, another process is almost certainly *already running* on the CPU! Jumping straight into `Running` would violate scheduler priorities and fairness. Therefore, an I/O completion interrupt ALWAYS moves a process from **`Waiting -> Ready`**, where the CPU Scheduler decides when to dispatch it!
- **Why there is NO transition from `Ready` directly to `Waiting`:** A process in the `Ready` queue is NOT executing on the CPU, so it cannot execute an I/O system call to block itself! Only a **`Running`** process can issue an I/O request and move into **`Waiting`**.
- **7-State Extension (Bonus Context):** When RAM fills up completely, modern OSes can swap inactive processes out to disk into **Suspended Ready** or **Suspended Blocked** states (`Mid-Term Scheduler`) — extending the classic 5-state model to 7 states.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (5 Marks)
1. **Define Process vs. Program (1 Mark):** Active program in execution (with PCB, Stack, Heap, Code, Data) vs. passive file on disk.
2. **Draw the crisp 5-State Transition Diagram (2 Marks)** labeling ALL 5 states (`New`, `Ready`, `Running`, `Waiting/Blocked`, `Terminated`) AND ALL 6 transition arrows (`Admitted`, `Dispatch`, `Interrupt/Preempt`, `I/O Wait`, `I/O Complete`, `Exit`).
3. **Explain every state's exact task (2 Marks)** in 2 concise sentences each.

### High-Yield Exam Traps
1. **Drawing an Arrow Directly From `Waiting` to `Running`:** **Classic exam mistake!** The arrow ALWAYS goes **`Waiting -> Ready`**, NEVER `Waiting -> Running`!
2. **Forgetting the `Running -> Ready` Arrow:** Without the backward `Interrupt / Time-Quantum Expired` arrow from `Running` back to `Ready`, preemptive multitasking (Round-Robin) cannot happen!
3. **Confusing `Ready` With `Waiting`:** A **`Ready`** process only needs the **CPU**; a **`Waiting (Blocked)`** process is waiting for an **I/O or external event** and cannot use the CPU even if idle!
