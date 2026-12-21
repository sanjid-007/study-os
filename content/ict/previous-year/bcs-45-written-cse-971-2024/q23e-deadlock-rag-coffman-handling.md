---
id: bcs45-cse-q23e
title: Deadlock in OS -- Resource Allocation Graph, 4 Coffman Conditions & Prevention/Avoidance
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Process Synchronization & Deadlocks
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 24
hasErrata: false
inMistakeVault: true
quickSummary: "1. Deadlock = a set of processes permanently blocked because each holds a resource needed by another in a circular chain.\n2. Four Coffman Necessary Conditions (ALL 4 must hold simultaneously): Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.\n3. Resource Allocation Graph (RAG): cycle guarantees deadlock ONLY for single-instance resources (necessary but NOT sufficient for multi-instance). Handling: Prevention (break 1 Coffman rule), Avoidance (Banker's Algorithm / Safe State), Detection & Recovery, or Ignorance (Ostrich)."
memoryHook: "Deadlock needs ALL 4 Coffman locks (M-H-N-C: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait); break just ONE to prevent it, or hire a Banker to keep the system in a Safe State."
version: 1
tags:
  - operating-systems
  - deadlock
  - coffman-conditions
  - resource-allocation-graph
  - bankers-algorithm
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define **deadlock** in an operating system. Draw a proper **diagram** to show a deadlock situation and discuss it in brief (including necessary conditions and handling mechanisms).

## Real-Life Story Analogy (Zero Prerequisites)

Imagine two chefs, **Rahim (`P1`)** and **Karim (`P2`)**, in a tiny kitchen with only **one Chef's Knife (`R1`)** and **one Cutting Board (`R2`)**. Both need *both* tools to chop vegetables:

- Rahim grabs the **Knife (`R1`)** and waits for the **Cutting Board (`R2`)**.
- At the exact same moment, Karim grabs the **Cutting Board (`R2`)** and waits for the **Knife (`R1`)**.
- Neither will let go of the tool in his hand until he finishes chopping, and neither can forcefully snatch a tool from the other.
- Result: Both chefs stand frozen forever -- dinner is never cooked! That permanent mutual standstill is a **Deadlock**.

## Formal Definition

A **Deadlock** is a permanent blocking state in an operating system where a set of two or more processes cannot proceed because **every process in the set is waiting for an event (release of a resource) that can only be triggered by another process in the same waiting set**.

## Deadlock Diagram: Resource Allocation Graph (RAG)

A **Resource Allocation Graph** $G = (V, E)$ visually models deadlocks using two node types and two directed edge types:
- **Circles `(P1)`, `(P2)`** = Active **Processes**
- **Rectangles `[R1]`, `[R2]`** = **Resource Types** (dots `o` inside indicate available instances)
- **Assignment Edge (`R -> P`)** = Resource `R` is currently **held by** process `P`
- **Request Edge (`P -> R`)** = Process `P` is currently **waiting for** resource `R`

```text
          Assigned to (R1 -> P1)
        +------------------------+
        |                        v
   +---------+              +--------+
   | R1  (o) |              |  (P1)  |
   +---------+              +--------+
        ^                        |
        |                        | Requests (P1 -> R2)
        | Requests (P2 -> R1)    v
   +--------+              +---------+
   |  (P2)  |              | R2  (o) |
   +--------+              +---------+
        ^                        |
        +------------------------+
          Assigned to (R2 -> P2)

Cycle: P1 -> R2 -> P2 -> R1 -> P1  ==>  DEADLOCK!
```

### Walkthrough of the Diagram
1. Process `P1` holds `R1` (`R1 -> P1`) and requests `R2` (`P1 -> R2`).
2. Process `P2` holds `R2` (`R2 -> P2`) and requests `R1` (`P2 -> R1`).
3. Neither `R1` nor `R2` has a free second instance (`1 dot` each), forming a closed **circular cycle** `P1 -> R2 -> P2 -> R1 -> P1`. Both processes wait indefinitely.

### Critical RAG Cycle Rule (Exam Favorite!)
- **No cycle in RAG** $\implies$ **Definitely NO deadlock**.
- **Cycle with Single-Instance Resources** (1 dot per resource box) $\implies$ **Deadlock is GUARANTEED** (cycle is both *necessary and sufficient*).
- **Cycle with Multi-Instance Resources** ($\ge 2$ dots per box) $\implies$ **Deadlock is POSSIBLE, NOT guaranteed** (another process outside the cycle might release an instance and break the wait).

## The Four Necessary Coffman Conditions

A deadlock can occur **if and only if ALL FOUR** of Coffman's conditions hold **simultaneously**:

1. **Mutual Exclusion:** At least one resource must be held in a **non-shareable mode** (only one process can use a printer or write-lock at a time).
2. **Hold and Wait:** A process must be **holding at least one resource** while simultaneously **waiting to acquire additional resources** currently held by other processes.
3. **No Preemption:** Resources **cannot be forcibly taken away** from a process; they can only be released voluntarily by the process after completing its task.
4. **Circular Wait:** There exists a closed chain of waiting processes $\{P_0, P_1, \dots, P_{n-1}\}$ where $P_0$ waits for a resource held by $P_1$, $P_1$ waits for $P_2$, ..., and $P_{n-1}$ waits for $P_0$.

## Four Deadlock Handling Strategies

| Strategy | Core Idea | How It Works / Technique | Trade-Off |
|---|---|---|---|
| **1. Deadlock Prevention** | Guarantee at least **one** of the 4 Coffman conditions can **never** hold. | - *Break Hold & Wait:* Request all resources upfront.<br>- *Break No Preemption:* Release held resources if a new request fails.<br>- *Break Circular Wait:* Impose strict **global numbering order** on resources (must request $R_1$ before $R_2$). *(Most practical!)* | Low resource utilization & possible starvation. |
| **2. Deadlock Avoidance** | Dynamically inspect each allocation request and grant it **only if the system stays in a Safe State**. | **Banker's Algorithm** (multi-instance resources) and **RAG Algorithm with Claim Edges** (single-instance). Requires knowing each process's maximum resource demand in advance. | Higher runtime overhead ($O(m \cdot n^2)$) and rarely know exact max demands upfront. |
| **3. Detection & Recovery** | Allow deadlocks to occur, detect them periodically, then recover. | Build a **Wait-For Graph** (single-instance) or run the **Detection Matrix Algorithm** (multi-instance). Recover via **process termination** (abort all or one-by-one) or **resource preemption & rollback**. | Detection overhead and lost work on rollback. |
| **4. Ignorance (Ostrich Algorithm)** | Pretend deadlocks never happen ("stick head in the sand"). | Used by **Linux, Windows, and macOS** for general user processes because deadlocks are rare while prevention is expensive. Users/admins kill frozen apps manually. | Best everyday performance; requires manual intervention if deadlock strikes. |

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Concise 2-line definition of deadlock, (2) draw the labeled **RAG diagram** with arrows clearly marked *Assigned* (`R -> P`) vs. *Requested* (`P -> R`), (3) list all **4 Coffman conditions** with 1-line explanations, and (4) summarize **Prevention vs. Avoidance (Banker's Algorithm)** in a compact bullet list.
- **MCQ Trap 1 (Direction of RAG Arrows):** `P -> R` means **Request** (process wants resource); `R -> P` means **Assignment** (resource belongs to process). Reversing them loses marks!
- **MCQ Trap 2 (Unsafe State != Deadlock):** Every **Safe State** guarantees no deadlock, and every **Deadlock** is an **Unsafe State**, **BUT an Unsafe State does NOT automatically mean deadlock** -- it only means deadlock *may* occur depending on future requests.
- **MCQ Trap 3 (Breaking Mutual Exclusion):** You **cannot** generally break Mutual Exclusion for inherently non-shareable hardware (like a printer or mutex write-lock), which is why breaking **Circular Wait** via resource ordering is the most practical prevention method.
- **MCQ Trap 4 (Deadlock vs. Starvation):** In **Deadlock**, processes are blocked *forever* waiting on each other (zero progress); in **Starvation (Indefinite Blocking)**, a low-priority process is indefinitely delayed by higher-priority processes, though progress is theoretically possible (fixed by **Aging**).
