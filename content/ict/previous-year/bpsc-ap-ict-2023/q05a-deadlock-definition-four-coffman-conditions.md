---
id: bpsc-ap-ict-2023-q5a
title: Deadlock in Operating Systems and Its Four Necessary Conditions (Coffman Conditions)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Deadlocks & Coffman Conditions
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Deadlock is a permanent standstill in an OS where a set of blocked processes are each holding at least one resource while waiting indefinitely for another resource held by another process in the same set.\n2. Deadlock can occur ONLY if all four Coffman conditions hold simultaneously: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, and (4) Circular Wait.\n3. Breaking ANY ONE of these four conditions guarantees deadlock prevention (note: for single-instance resources, all four conditions are both necessary and sufficient; for multi-instance resources, they are necessary, while a cycle is not always sufficient)."
memoryHook: "Two hungry diners at a tiny table: Diner 1 holds the ONLY Knife and waits for the Fork; Diner 2 holds the ONLY Fork and waits for the Knife — neither shares (Mutual Exclusion), neither drops what they hold (Hold & Wait), nobody snatches tools away (No Preemption), and they form a closed waiting loop (Circular Wait)!"
version: 1
tags:
  - deadlock
  - coffman-conditions
  - circular-wait
  - operating-systems
  - concurrency
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

What is **deadlock** in an operating system (OS)? What are the **four necessary and sufficient conditions** behind deadlock?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Frozen Two-Diner Steak Dinner:** Imagine two polite but stubborn friends, Arif and Babul, sitting at a restaurant table that has **only ONE knife** and **only ONE fork**, and both need *both* utensils at the same time to cut and eat their steak:
- Arif grabs the **Knife** first, and then asks for the **Fork**.
- At the exact same moment, Babul grabs the **Fork** first, and asks for the **Knife**.

Now look at the four stubborn rules trapping them at the table forever:
1. **No Sharing:** Only one person can hold the knife (or fork) at a time.
2. **Clutching While Waiting:** Arif refuses to put down the knife while waiting for the fork, and Babul refuses to put down the fork while waiting for the knife.
3. **No Snatching Allowed:** Waiters are strictly forbidden from forcibly taking a utensil out of either diner's hand.
4. **Closed Waiting Circle:** Arif is waiting for Babul, and Babul is waiting for Arif!

Because all four rules hold at the exact same moment, **both diners starve forever** — neither can take a single bite unless somebody breaks at least *one* of the four rules!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Arif and Babul frozen forever waiting for each other's utensil | **Deadlock** — permanent circular blocking of processes in an OS. |
| Only one diner can use the knife/fork at a time | **Condition 1: Mutual Exclusion** (non-shareable resource). |
| Holding one utensil while refusing to release it while waiting | **Condition 2: Hold and Wait**. |
| Waiters forbidden from forcibly snatching utensils away | **Condition 3: No Preemption** (resources released only voluntarily). |
| Arif waits for Babul while Babul waits for Arif | **Condition 4: Circular Wait** ($P_1 \to P_2 \to \dots \to P_n \to P_1$). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of Deadlock

In an Operating System, a **deadlock** is a state in which **two or more processes are permanently blocked**, because every process in the set is **holding one or more resources** and **waiting for another resource** that is currently held by another blocked process in the very same set. Without external intervention, none of the deadlocked processes can ever proceed, finish, or release its resources.

### Resource Allocation Graph (Classic 2-Process Deadlock)

```text
           Assigned to (Held by)
     +----------------------------+
     |                            v
 [ R1: Printer ]             ( Process P1 )
     ^                            |
     | Requests                   | Requests
     |                            v
 ( Process P2 )              [ R2: Scanner ]
     ^                            |
     +----------------------------+
           Assigned to (Held by)

  Cycle: P1 -> R2 -> P2 -> R1 -> P1  ==>  DEADLOCK!
```

### The Four Conditions Behind Deadlock (Coffman Conditions)

A deadlock can arise **if and only if** all four of the following conditions hold **simultaneously**:

1. **Mutual Exclusion:**
   - At least one resource must be held in a **non-shareable mode** — only one process can use that resource at any given instant. If another process requests it, that requesting process must wait until the resource is released (e.g., a printer or a write-lock on a database row).

2. **Hold and Wait:**
   - A process must currently be **holding at least one resource** while simultaneously **waiting to acquire additional resources** that are currently held by other processes.

3. **No Preemption:**
   - Resources **cannot be forcibly taken away (preempted)** from a process holding them; a resource can only be released **voluntarily** by the process after it has completed its task.

4. **Circular Wait:**
   - There must exist a closed chain (cycle) of waiting processes $\{P_0, P_1, \dots, P_{n-1}\}$ such that $P_0$ is waiting for a resource held by $P_1$, $P_1$ is waiting for a resource held by $P_2$, $\dots$, and $P_{n-1}$ is waiting for a resource held by $P_0$.

### Precision Note: Necessary vs. Sufficient Conditions

- All four Coffman conditions are **always necessary** for deadlock (if even *one* fails, deadlock is impossible).
- For **single-instance resources** (1 printer, 1 scanner), all four conditions holding simultaneously (forming a cycle in the Resource Allocation Graph) are **both necessary AND sufficient** for deadlock!
- For **multi-instance resources** (e.g., 2 identical printers), a cycle in the Resource Allocation Graph is **necessary, but NOT always sufficient**, because another process outside the cycle might finish and release a spare instance that breaks the wait!

### How Breaking Any One Condition Prevents Deadlock

| Condition Broken | Prevention Technique |
|---|---|
| Break **Hold and Wait** | Require every process to request **all needed resources upfront** before starting (or release all held resources before requesting new ones). |
| Break **No Preemption** | If a process holding resources requests an unavailable resource, preempt/release its held resources and retry later. |
| Break **Circular Wait** | Impose a strict **global numbering order** on all resource types ($R_1 < R_2 < \dots < R_k$) and force processes to request resources strictly in increasing numeric order! *(Most practical in real OS/DB systems!)* |

### Why This Works & Why Not

- **Why strict lock ordering (breaking Circular Wait) is the #1 real-world prevention trick:** You cannot break Mutual Exclusion on a physical printer or database write lock, and requesting everything upfront wastes utilization — but forcing every thread to always lock `Mutex 1` before `Mutex 2` makes a waiting cycle mathematically impossible!
- **Why OS designers also distinguish Deadlock vs. Starvation:** In **deadlock**, processes can *never* progress (zero work happens); in **starvation (livelock/indefinite postponement)**, a low-priority process waits indefinitely because higher-priority processes keep cutting in line, even though the system itself is still making progress.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp 2-line **definition of Deadlock** (permanent blocking where each process holds a resource and waits for another held inside the same set).
2. Draw the clean 4-node **Resource Allocation Graph cycle** ($P_1 \to R_2 \to P_2 \to R_1 \to P_1$).
3. List and clearly explain all **four Coffman conditions**: **(1) Mutual Exclusion**, **(2) Hold and Wait**, **(3) No Preemption**, and **(4) Circular Wait** (explicitly emphasizing they must hold **simultaneously**).
4. Add a 2-line precision note on single-instance (necessary & sufficient) vs. multi-instance resources (necessary; cycle alone not sufficient) plus 1 sentence on prevention by breaking any one condition.

### High-Yield Exam Traps
- **Trap 1 — Saying "if ANY one of the 4 conditions holds, deadlock occurs":** Opposite! **ALL FOUR** must hold **simultaneously** for deadlock to occur; breaking **ANY ONE** prevents deadlock!
- **Trap 2 — Confusing "Circular Wait" with "Deadlock" on multi-instance resources:** Mentioning that a cycle is *necessary and sufficient for single-instance resources* (and necessary for multi-instance) shows top-tier OS precision.
