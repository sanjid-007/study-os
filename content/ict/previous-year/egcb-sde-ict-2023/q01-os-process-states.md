---
id: egcb-2023-q1
title: Operating System Process States & State Transition Diagram
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Process States & Lifecycle
category: previous-year
itemType: written
difficulty: easy
examSlug: egcb-sde-ict-2023
examInstitute: EGCB
examPost: Sub-Divisional Engineer (ICT)
examYear: 2023
examDate: "2023-01-28"
examAuthority: BUET
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A process moves through 5 core OS states during its lifetime: New (created), Ready (waiting for CPU), Running (executing on CPU), Waiting/Blocked (paused for I/O or event), and Terminated (finished).
  A Waiting process NEVER jumps straight to Running — after I/O completes, it must return to the Ready queue first to wait for the CPU scheduler.
memoryHook: "Clinic patient flow: New (register) -> Ready (waiting room) -> Running (with doctor) -> Waiting (at X-ray lab, then back to waiting room!) -> Terminated (discharged)."
tags:
  - operating-systems
  - process-states
  - cpu-scheduling
  - pcb
---

## Problem Statement

Explain the process states of an operating system with a state transition diagram.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine visiting a busy hospital clinic with only **one doctor** inside the exam room.

1. **Registration Desk:** Rahim walks through the front door and fills out a patient form — he has just entered the clinic system.
2. **Waiting Room:** Once registered, Rahim sits in the waiting room chairs. He is completely prepared to see the doctor, just waiting for his name to be called.
3. **Inside the Doctor's Room:** The nurse calls Rahim's name. He sits across from the doctor, who actively examines him! *(If his 5-minute slot ends while another urgent patient arrives, the doctor pauses Rahim and sends him back to the waiting room to finish later.)*
4. **Waiting at the X-Ray Lab:** Suppose the doctor says, "Go get an X-ray first." Rahim leaves the doctor's room so the next patient can be seen, and waits quietly at the X-ray counter. When the X-ray finishes, Rahim **does NOT barge straight back into the doctor's room** — he returns to the **waiting room** first!
5. **Discharged:** Once the checkup is completely finished, Rahim leaves the clinic and his active ticket is closed.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Filling out the registration form at the front desk | **`New`** State (process being created, PCB initialized) |
| Sitting in the waiting room ready to see the doctor | **`Ready`** State (in RAM, waiting for CPU scheduler) |
| Sitting with the doctor being examined right now | **`Running`** State (instructions executing on a CPU core) |
| Waiting at the X-ray counter for results | **`Waiting / Blocked`** State (paused for disk/network I/O) |
| Discharged and ticket closed | **`Terminated / Exit`** State (resources freed) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```text
                                Interrupt (Time Slice Expired)
                         +-----------------------------------------+
                         v                                         |
  [ New ] --admit--> [ Ready ] ---scheduler dispatch---> [ Running ] --exit--> [ Terminated ]
                         ^                                   |
                         | I/O or Event Completion           | I/O or Event Wait
                         +----------- [ Waiting ] <----------+
```

### The 5 Standard Process States
1. **New:** The process is being created (program loaded from disk, Process Control Block allocated).
2. **Ready:** The process is loaded in RAM and has everything it needs except a CPU core; it waits in the **Ready Queue**.
3. **Running:** The CPU scheduler dispatches the process onto a core, and its instructions actively execute.
4. **Waiting (Blocked):** The process cannot continue until an external event finishes (e.g., disk read, keyboard input, mutex lock). It yields the CPU voluntarily.
5. **Terminated:** Execution has finished (normal exit or OS kill); the OS reclaims memory, open files, and eventually its PCB.

*(In systems with swapping, 7-state models add **Ready Suspended** and **Blocked Suspended** when processes are temporarily swapped out to disk.)*

### Why This Works & Why Not
- **Why `Waiting -> Running` is ILLEGAL:** Another process is almost certainly using the CPU right now when your disk read finishes. Jumping directly onto the CPU would corrupt the active process — so completed I/O always moves the process to `Ready` first.
- **Why `Ready -> Waiting` never happens:** A process sitting in the Ready queue isn't executing code, so it cannot issue a new I/O request until it is `Running`.

## 4. Written Exam Blueprint & Common Traps

1. **Draw the clean 5-state diagram** with all 6 labeled arrows (`admit`, `dispatch`, `interrupt`, `I/O wait`, `I/O complete`, `exit`).
2. **Define each of the 5 states** in 1–2 crisp lines.
3. **Classic Trap:** Drawing an arrow from `Waiting` straight to `Running`, or from `Ready` straight to `Terminated` / `Waiting`!
