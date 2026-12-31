---
id: ict-concept-cyclomatic-complexity-stlc
title: Cyclomatic Complexity, Execution Paths & STLC Phases
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Software Engineering
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Cyclomatic Complexity V(G) measures the number of linearly independent paths through a program's control-flow graph: V(G) = E - N + 2 = P + 1 (where P is the count of decision/predicate nodes), giving the minimum basis tests for full branch coverage.
  STLC (Software Testing Life Cycle) runs 6 QA phases: Requirement Analysis -> Test Planning -> Test Case Development -> Test Environment Setup -> Test Execution -> Test Cycle Closure.
memoryHook: "V(G) = P + 1 = E - N + 2 (two sequential ifs give 3 basis paths and 4 total TT/TF/FT/FF paths!); STLC = R-P-D-E-E-C!"
version: 1
tags:
  - concepts
  - software-engineering
  - sqa
  - cyclomatic-complexity
  - stlc
---

## The Real-Life Story

Imagine inspecting a theme-park maze before opening day:
- **Cyclomatic Complexity (`V(G)`):** Every fork in the hallway (`if`, `while`, `for`) adds a new independent route through the maze! If a straight hallway has `0` forks, you only need `0 + 1 = 1` test walk. If it has `2` forks (`P = 2`), you need `2 + 1 = 3` linearly independent basis walks (`V(G) = P + 1`) — and be careful: two sequential independent forks actually have `2 × 2 = 4` total Yes/No combinations (`TT, TF, FT, FF`), even if only 2 different prizes sit at the exit!
- **STLC (6 Organized QA Steps):** Good testers don't randomly poke buttons on launch night. They follow **6 clean stages**: Read Requirements -> Plan Tests -> Develop Test Cases -> Set Up Test Environment -> Execute & Log Defects -> Close with Final Metrics!

## Exam-Ready Contrast

| Metric / Term | Formula / Definition | Classic Exam Trap |
|---|---|---|
| **Cyclomatic Complexity $V(G)$** | $E - N + 2 = P + 1 = \text{Regions}$ | Confusing total return values (`0` or `1`) with control-flow paths! |
| **Test Plan vs. Test Case** | Project-wide QA blueprint vs. 1 concrete input/expected check | Writing Test Case fields when asked for Test Plan |
| **Defect Report vs. Test Harness** | Structured bug ticket vs. automated test runner + stubs/drivers | Confusing Severity (tech impact) with Priority (business urgency) |
| **STLC 6 Phases** | Req Analysis -> Plan -> Case Dev -> Env -> Exec -> Closure | Mixing STLC (QA lifecycle) with SDLC (full dev lifecycle) |
