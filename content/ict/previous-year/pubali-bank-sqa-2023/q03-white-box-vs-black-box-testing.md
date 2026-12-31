---
id: pubali-sqa-2023-q3
title: Difference Between White Box Testing and Black Box Testing
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Testing Techniques (White Box vs. Black Box)
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-sqa-2023
examInstitute: Pubali Bank PLC
examPost: Software Quality Assurance
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  White Box Testing inspects internal source code, loops, branches, and paths (requiring programming knowledge; usually done by developers at unit/integration levels).
  Black Box Testing treats the software as an opaque sealed box — testing only inputs vs. expected outputs from the user's perspective without looking at source code (system/acceptance levels).
memoryHook: "White Box = mechanic opening the car hood to inspect wires & pistons (code); Black Box = customer test-driving with steering wheel & pedals (inputs -> outputs)."
tags:
  - white-box-testing
  - black-box-testing
  - sqa
  - software-testing
---

## Problem Statement

Write the differences between White Box Testing and Black Box Testing.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine checking a brand-new coffee vending machine before installing it in a bank lobby:

- **Approach 1 (Opening the Metal Back Panel — Glass-Box View):** An electrical engineer unlocks the back panel, looks straight at the heating coils, water pipes, circuit boards, and wiring switches, and traces every single wire path to make sure there are no dead ends, short circuits, or hidden leaks inside.
- **Approach 2 (Standing in Front Like a Regular Customer — Sealed-Box View):** A regular customer never opens the machine and knows nothing about wiring! They simply drop in ৳20, press "Latte", and check whether a hot latte actually comes out of the cup slot. They also test weird inputs — like inserting a bent coin or pressing two buttons at once — to verify the machine handles users gracefully!

The engineer inspecting internal wiring is **White Box Testing**; the customer testing external buttons and outputs is **Black Box Testing**.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Opening the back panel to trace wires and valves | **White Box Testing** (Clear-Box / Structural / Glass-Box Testing) |
| Standing in front testing coins and buttons without seeing wires | **Black Box Testing** (Behavioral / Functional Testing) |
| Checking every switch & pipe branch inside | **Statement, Branch, and Path Coverage** |
| Testing normal coins, empty slots, and limit amounts | **Equivalence Partitioning & Boundary Value Analysis (BVA)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | White Box Testing | Black Box Testing |
| --- | --- | --- |
| **Internal Code Knowledge** | **Required** (tester reads and analyzes source code) | **Not required** (internal code is completely hidden) |
| **Also Known As** | Structural, Clear-Box, Glass-Box, Open-Box Testing | Behavioral, Functional, Specification-Based Testing |
| **Primary Performers** | Software Developers & White-Box QA Engineers | Independent QA Testers & End Users |
| **Testing Basis** | Internal logic, loops, conditions, data flow, paths | SRS requirements, UI, API contracts, user stories |
| **Key Techniques** | Statement coverage, Branch coverage, Path coverage (Cyclomatic Complexity), Loop testing | Equivalence Partitioning, Boundary Value Analysis (BVA), Decision Tables, State Transition |
| **Typical SDLC Level** | Unit Testing & Integration Testing | System Testing & User Acceptance Testing (UAT) |
| **Main Strength** | Finds hidden code bugs, dead code, security flaws, & untested branches | Catches missing requirements, UI/UX flaws, & real-world user mismatches |

*(Combining both — knowing architecture/DB schema while testing externally — is called **Gray Box Testing**.)*

### Why This Works & Why Not
- **Why White Box cannot find missing features:** If a developer completely forgot to code a "Forgot Password" button, White Box testing can get 100% coverage of all existing code and still miss the missing feature!
- **Why Black Box cannot guarantee every branch is safe:** Testing inputs externally might never trigger a hidden debug backdoor or deep error-handling branch inside the code.

## 4. Written Exam Blueprint & Common Traps

1. **Present a 6–7 row table** highlighting Code Visibility, Performers, Techniques, Levels, and Strengths.
2. **Name at least 2 concrete techniques for each:** White Box (`Statement/Branch/Path Coverage`); Black Box (`Equivalence Partitioning`, `Boundary Value Analysis`).
3. **Common Trap:** Saying Black Box testing only checks UI clicks — API testing, performance testing, and CLI testing without looking at code are also Black Box testing!
