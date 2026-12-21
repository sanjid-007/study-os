---
id: cb-ame-2024-q1
title: Multiprocessor vs. Multicomputer, Shared Memory, Cache Coherence & 4-Stage Pipelining
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Parallel Architectures, Cache Coherence & Instruction Pipelining
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Multiprocessor = tightly coupled shared RAM (one kitchen/fridge); Multicomputer = loosely coupled private RAM + message passing (separate apartments).\n2. Cache Coherence fixes stale private caches via Snooping (shared bus broadcast, <=16 CPUs) or Directory-Based (checkout ledger, scales to 1000s) using Write-Invalidate / Write-Update.\n3. 4-Stage Pipeline (IF -> ID -> EX -> WB) overlaps instructions like a laundry line: n tasks finish in (k + n - 1) cycles with max speedup k."
memoryHook: "Multiprocessors share one fridge (tightly coupled) while multicomputers pass messages across separate apartments; Snooping eavesdrops on a bus while Directories keep a checkout ledger; and a 4-stage pipeline (IF -> ID -> EX -> WB) overlaps instructions like a laundry line to finish n tasks in k + n - 1 cycles."
version: 2
tags:
  - computer-architecture
  - multiprocessor
  - cache-coherence
  - pipelining
  - combined-bank
  - bibm
  - written
---

## Problem Statement

1. Differentiate between a **Multiprocessor System** and a **Multicomputer System**.
2. Explain **Shared Memory** and discuss the **two schemes** used to maintain **cache coherence**.
3. What is **pipelining**? Explain the **4 stages** of an instruction pipeline.

## 1. Multiprocessor vs. Multicomputer System

### Plain-English Analogy (Zero Prerequisites)

- **Multiprocessor = Multiple chefs in ONE kitchen sharing ONE fridge.** Every chef grabs ingredients directly from the same fridge -- super fast sharing and easy teamwork, but chefs start bumping into each other if too many crowd into the same kitchen.
- **Multicomputer = Multiple chefs in SEPARATE apartments, each with their OWN fridge.** To share ingredients, they have to send delivery messages across hallways -- harder to coordinate, but you can easily scale up to 1,000 apartments.

| Feature | Multiprocessor System | Multicomputer System |
|---|---|---|
| **Coupling** | **Tightly coupled** | **Loosely coupled** |
| **Memory** | **Single shared** physical address space | **Distributed** (each node has its own private memory) |
| **Communication** | Through **shared memory** (direct read/write of variables) | Through **message passing** over an interconnection network |
| **Operating System** | Typically a **single OS** manages all CPUs | Each computer runs its **own independent OS** |
| **Scalability** | Limited (shared bus/memory contention bottlenecks) | **High** (scales horizontally to thousands of nodes) |
| **Cost & Programming** | More expensive hardware; **easier** to program | Cheaper commodity hardware; **harder** to program |
| **Examples** | Multi-core servers, SMP, UMA/NUMA machines | Computer clusters, Beowulf clusters, Cloud data centers |

## 2. Shared Memory & Two Schemes for Cache Coherence

### Plain-English Analogy

Suppose two chefs (CPU 1 and CPU 2) share one master recipe board (**Shared Memory**), but each keeps a private sticky note (**Private Cache**) right beside their stove for quick reference. Both copy `Salt = 1 spoon` onto their sticky notes. Chef 1 updates his sticky note to `Salt = 2 spoons`. If Chef 2 is not told about the change, Chef 2 keeps cooking with the outdated value (`1 spoon`). That mismatch between private copies is the **Cache Coherence Problem**.

### What is Shared Memory?

A memory architecture where multiple processors access a **single global address space**. Processors communicate simply by reading and writing shared variables, while each CPU keeps a fast private local cache to avoid slow main-memory waits.

### Two Schemes to Maintain Cache Coherence

Exam rubrics classify the two schemes by **architecture (most common)** or by **write policy** -- mention both to guarantee full marks:

1. **Snooping Protocol (Bus-Based):**
   - Every cache controller constantly **eavesdrops ("snoops")** on a shared common bus.
   - When CPU 1 modifies a shared block, its cache broadcasts a signal on the bus so all other caches hear it and either **invalidate** or **update** their local copies (e.g., **MESI protocol**).
   - *Trade-off:* Fast and simple, but the shared bus saturates -- only scales well for small multiprocessors (typically $\le 16$ CPUs).

2. **Directory-Based Protocol (Scalable):**
   - A centralized (or distributed) **Directory** acts like a library checkout ledger, tracking exactly which processors hold a copy of each memory block and whether it is *Shared* or *Modified*.
   - When CPU 1 writes to a block, it checks the directory and sends targeted point-to-point messages **only to the specific CPUs holding a copy** -- no bus broadcast needed.
   - *Trade-off:* Slightly higher latency, but eliminates bus bottlenecks and scales cleanly to hundreds or thousands of CPUs.

*(Write Policies inside these protocols: Coherence is enforced using either **Write-Invalidate**, which marks other cached copies invalid so they re-fetch fresh data on the next read, or **Write-Update**, which immediately broadcasts the new value to all cached copies.)*

## 3. Pipelining & the 4 Stages of an Instruction Pipeline

### Plain-English Analogy

Think of a **4-step laundry line**: *Wash -> Dry -> Fold -> Iron* (1 hour each):

- **Without pipelining:** You wait 4 full hours for Load 1 to finish before starting Load 2 (3 loads = 12 hours).
- **With pipelining:** As soon as Load 1 moves to the Dryer, Load 2 enters the Washer. All 4 machines stay busy simultaneously. Any single load still takes 4 hours, but **1 finished load comes out every hour**.

### What is Pipelining?

An architectural technique where instruction execution is split into sequential hardware sub-stages so **multiple instructions overlap in execution** at the same time -- increasing **throughput** (instructions completed per second) without reducing single-instruction latency.

### The 4 Stages of an Instruction Pipeline

1. **IF -- Instruction Fetch:** Fetch the next instruction from memory using the Program Counter (`PC`) and increment `PC`.
2. **ID -- Instruction Decode (and Operand Fetch):** Decode the opcode to identify the operation and read required source operands from registers.
3. **EX -- Execute:** Perform the ALU arithmetic/logic calculation or compute the effective memory/branch address.
4. **WB -- Write Back:** Store the final computed result back into the destination register or memory.

*(Note: Some curricula label the 4 stages as **FI** [Fetch Instruction], **DA** [Decode & Effective Address], **FO** [Fetch Operands], **EX** [Execute] -- `IF / ID / EX / WB` is the universal standard, and both earn full marks. In a classic 5-stage RISC pipeline, Memory Access `MEM` sits between `EX` and `WB`.)*

### Space-Time Diagram (Draw This in Written Exams)

```text
Clock Cycle ->   C1   C2   C3   C4   C5   C6   C7
Inst 1         [ IF | ID | EX | WB ]
Inst 2              [ IF | ID | EX | WB ]
Inst 3                   [ IF | ID | EX | WB ]
Inst 4                        [ IF | ID | EX | WB ]
```

*(4 instructions finish in **7 clock cycles** instead of $4 \times 4 = 16$ cycles.)*

## Written Exam Structure (How to Score Full Marks)

1. **Part 1:** Draw the 6-7 row table and explicitly highlight **Tightly vs. Loosely coupled** and **Shared Memory vs. Message Passing**.
2. **Part 2:** Define shared memory and cache coherence in 1-2 lines, contrast **Snooping** (bus broadcast, small scale) vs. **Directory-based** (ledger, large scale), and mention **Write-Invalidate vs. Write-Update**.
3. **Part 3:** Define pipelining, list all 4 stages (`IF, ID, EX, WB`), draw the **4-instruction Space-Time diagram**, and state the $(k + n - 1)$ cycle formula.

## Exam-Ready Facts & Common MCQ Traps

- **Pipeline Execution Time Formula:** Time to complete $n$ instructions on a $k$-stage pipeline (with no hazards) is:

$$T_{\text{pipe}} = (k + n - 1)\text{ clock cycles}$$

- **Pipeline Speedup Formula:**

$$S = \frac{n \cdot k}{k + n - 1} \xrightarrow{n \to \infty} k$$

  As $n \to \infty$, the **ideal maximum speedup equals $k$** (the number of stages).
- **MCQ Trap #1 (Throughput vs. Latency):** Pipelining increases **throughput** (instructions per second), **NOT** single-instruction latency (pipeline latches actually slightly *increase* single-instruction latency).
- **MCQ Trap #2 (3 Pipeline Hazards):** Memorize all three names -- **Structural** (hardware conflict), **Data** (RAW/WAR/WAW dependency), and **Control** (branch/jump redirects).
- **MCQ Trap #3 (Snooping vs. Directory):** If an MCQ asks *"Which cache coherence scheme scales best for a large-scale multiprocessor?"*, always pick **Directory-Based** (Snooping bottlenecks on the shared bus).
