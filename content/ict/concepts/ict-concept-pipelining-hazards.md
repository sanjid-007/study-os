---
id: ict-concept-pipelining-hazards
title: Instruction Pipelining & The 3 Pipeline Hazards
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Computer Architecture
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Pipelining is a 4-step laundry line (Wash -> Dry -> Fold -> Iron): while Load 1 dries, Load 2 washes. One load still takes 4 hours, but a finished load comes out every hour (higher throughput, NOT lower single-task latency).\nCompleting n instructions on a k-stage pipeline takes (k + n - 1) cycles, and the 3 traffic jams are Structural, Data, and Control hazards."
memoryHook: "Pipelining = laundry line boosting throughput (not single-instruction latency): n tasks finish in (k + n - 1) cycles with max speedup k, slowed only by Structural, Data, or Control hazards."
version: 1
tags:
  - concepts
  - computer-architecture
  - pipelining
  - hazards
---

## The Real-Life Story

Imagine washing 3 loads of laundry across 4 steps (*Wash -> Dry -> Fold -> Iron*, 1 hour each):
- **Without pipelining:** Wait 4 hours for Load 1 to finish before starting Load 2 -> **12 hours**.
- **With pipelining:** The moment Load 1 moves to the Dryer, Load 2 enters the Washer. All 4 stations stay busy together. Any single load still takes 4 hours (**latency does NOT shrink**), yet **1 finished load pops out every hour** (**throughput skyrockets**)!

## The 3 Pipeline Hazards (Exam Favorite)

1. **Structural Hazard (Hardware Jam):** Two instructions need the exact same physical unit at the same clock cycle (e.g., two loads needing one shared dryer).
2. **Data Hazard (Waiting for a Result):** Instruction 2 needs an answer that Instruction 1 has not finished writing yet (`RAW / WAR / WAW`).
3. **Control Hazard (Wrong Turn at a Fork):** A branch/jump (`if/else`) changes which instruction comes next after the CPU already fetched the wrong one.
