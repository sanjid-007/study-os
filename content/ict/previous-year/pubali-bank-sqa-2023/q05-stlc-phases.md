---
id: pubali-sqa-2023-q5
title: Software Testing Life Cycle (STLC) Phases
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Testing Life Cycle (STLC)
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-sqa-2023
examInstitute: Pubali Bank PLC
examPost: Software Quality Assurance
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  STLC (Software Testing Life Cycle) is the structured 6-phase sequence of QA activities executed to verify and validate software quality with clear entry/exit criteria at every stage.
  The 6 phases in order: 1. Requirement Analysis -> 2. Test Planning -> 3. Test Case Development -> 4. Test Environment Setup -> 5. Test Execution -> 6. Test Cycle Closure.
memoryHook: "R-P-D-E-E-C: Read requirements -> Plan strategy -> Develop cases -> Environment setup -> Execute & log bugs -> Close with final report."
tags:
  - stlc
  - sqa
  - software-testing
  - sdlc
---

## Problem Statement

Describe the different phases of the Software Testing Life Cycle (STLC) with a flow diagram.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a food-safety team is hired to inspect a giant new bakery before opening day. They don't just randomly bite one muffin and shout "Looks good!" — they run **6 organized stages**:

1. **Study the Menu & Rules:** First, they read every recipe and health standard to know *what* must be checked (temperature, nut allergies, freshness).
2. **Make the Inspection Plan:** The team leader calculates how many inspectors, days, and thermometers are needed.
3. **Write Exact Checklists:** Inspectors write detailed step-by-step tasting and temperature checklists plus prepare sample ingredients.
4. **Set Up the Testing Kitchen:** Engineers set up a realistic mock kitchen with working ovens and sensors matching the real bakery.
5. **Run All Checks & Log Problems:** Inspectors run every checklist, record any burnt loaves or faulty ovens, and re-check after bakers fix them!
6. **Sign Off & Close:** Finally, they write a summary scorecard (how many checks passed, what bugs were fixed, lessons learned for next time) and officially clear the bakery to open!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Studying recipes & health rules to find testable items | **1. Requirement Analysis** (produces RTM — Requirements Traceability Matrix) |
| Calculating inspectors, schedule, tools, and budget | **2. Test Planning** (produces Test Plan & Effort Estimate) |
| Writing step-by-step checklists & sample ingredients | **3. Test Case Development** (produces Test Cases & Test Data) |
| Setting up the mock kitchen matching production | **4. Test Environment Setup** (Smoke Test confirms readiness) |
| Running checks, logging issues, and re-checking fixes | **5. Test Execution** (Defect Reports, Retesting, Regression Testing) |
| Writing the final scorecard & lessons learned | **6. Test Cycle Closure** (Test Closure Report & Metrics) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```text
[1. Requirement Analysis] -> [2. Test Planning] -> [3. Test Case Development]
                                                               |
[6. Test Cycle Closure]  <- [5. Test Execution] <- [4. Test Environment Setup]
```

### The 6 Phases of STLC (With Deliverables)
1. **Requirement Analysis:** QA reviews SRS/user stories to identify testable requirements, clarify ambiguities, and assess automation feasibility. *(Deliverable: RTM, Automation Feasibility Report)*
2. **Test Planning:** QA Manager defines scope, strategy, tools, roles, effort estimation, schedule, and risk plan. *(Deliverable: Master Test Plan)*
3. **Test Case Development:** QA engineers write detailed test cases, automation scripts, and prepare test datasets, followed by peer review. *(Deliverable: Reviewed Test Cases & Test Data)*
4. **Test Environment Setup:** Provision staging servers, OS/browsers, databases, and network configs, then run a **Smoke Test** to verify the environment is healthy. *(Note: Can run in parallel with Phase 3!)*
5. **Test Execution:** Execute manual and automated test cases, log failed checks as Defect Reports, retest fixed bugs, and run regression suites. *(Deliverable: Executed Test Results & Bug Logs)*
6. **Test Cycle Closure:** Evaluate exit criteria (pass rate, zero critical open defects), calculate QA metrics, document lessons learned, and issue sign-off. *(Deliverable: Test Closure Report)*

### Why This Works & Why Not
- **Why STLC runs alongside SDLC (not only at the very end):** Starting QA during Requirement Analysis catches contradictory requirements *before* a single line of code is written ("Shift-Left Testing").

## 4. Written Exam Blueprint & Common Traps

1. **Draw the 6-phase flow diagram** in exact order.
2. **List each phase + its key deliverable** (RTM, Test Plan, Test Cases, Smoke-Tested Environment, Bug Reports, Test Closure Report).
3. **Common Trap:** Confusing **STLC** (testing lifecycle — 6 QA phases) with **SDLC** (entire software development lifecycle — Planning through Maintenance).
