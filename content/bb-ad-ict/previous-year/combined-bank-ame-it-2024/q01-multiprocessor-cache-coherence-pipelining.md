---
id: cb-ame-2024-q1
title: Multiprocessor vs. Multicomputer, Shared Memory, Cache Coherence & 4-Stage Pipelining
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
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
inMistakeVault: false
memoryHook: "Multiprocessor = tightly coupled shared memory (needs Invalidation or Update cache coherence); Multicomputer = loosely coupled message-passing; 4-stage pipeline = IF -> ID -> EX -> WB."
version: 1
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

| Dimension | Multiprocessor System | Multicomputer System |
|---|---|---|
| **Coupling** | **Tightly coupled** (shared physical memory & single OS) | **Loosely coupled** (private local memory per node, connected via network) |
| **Communication** | Fast shared-memory reads/writes over an internal bus/interconnect | Explicit message passing over network links |
| **Computing model** | Parallel computing | Distributed computing |
| **Programming ease** | Easier to program (unified address space) | Harder to program (explicit messaging & fault handling) |
| **Hardware cost & scalability** | Higher bus contention; harder to scale to thousands of nodes | Scales horizontally to very large clusters |

## 2. Shared Memory

In a **shared memory** architecture, multiple processors or cooperating processes access a common global physical address space. Communication occurs directly through load/store operations without kernel-level message copying, making it the fastest Inter-Process Communication (IPC) model when paired with proper synchronization primitives (locks, barriers, atomic operations).

## 3. Two Schemes to Maintain Cache Coherence

Because each processor keeps a private local cache, modifying a variable in one cache can leave stale copies in other caches. Two primary snooping/directory coherence protocols prevent stale reads:

1. **Write-Invalidation Protocol (e.g., MESI):** When a processor writes to a shared cache block, it broadcasts an **invalidate** signal marking all other cached copies invalid. Any other processor needing that address later fetches the updated line on a cache miss. Minimizes interconnect bandwidth on repeated writes by the same core.
2. **Write-Update (Write-Broadcast) Protocol:** When a processor writes to a shared block, it immediately broadcasts the **new data value** to update all other caches holding that block. Eliminates future read misses on other cores at the cost of higher bus/interconnect traffic.

## 4. Pipelining & The 4 Stages of an Instruction Pipeline

**Instruction pipelining** overlaps the execution of consecutive instructions by splitting each instruction into sequential hardware stages so a new instruction enters the pipeline every clock cycle (ideal throughput approaches `1` instruction/cycle).

```
Cycle:   1      2      3      4      5      6
I1:    [ IF ] [ ID ] [ EX ] [ WB ]
I2:           [ IF ] [ ID ] [ EX ] [ WB ]
I3:                  [ IF ] [ ID ] [ EX ] [ WB ]
```

1. **IF (Instruction Fetch):** Reads the next instruction from instruction memory using the Program Counter (`PC`) and increments `PC`.
2. **ID (Instruction Decode):** Decodes the opcode and reads required source operands from the register file.
3. **EX (Execute):** Performs ALU arithmetic/logic operations or computes effective memory/branch addresses.
4. **WB (Write Back):** Writes the final computed result (or loaded value) back into the destination register. *(In a classic 5-stage RISC pipeline, Memory Access `MEM` sits between `EX` and `WB`.)*
