---
id: bpdb-2024-q11
title: Seven Core Software Testing Types (Unit, Integration, System, Acceptance, Performance, Security, Usability)
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Testing Levels & Types
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "The 4 sequential Functional Testing Levels go bottom-up: Unit (smallest function/module) -> Integration (modules combined together) -> System (entire unified application) -> Acceptance (business & user sign-off).\nThe 3 key Non-Functional Testing Types verify quality attributes: Performance (speed/stability under load), Security (vulnerabilities/attacks), and Usability (ease of use with real users)."
memoryHook: "Build a car bottom-up (U-I-S-A: Unit bolt -> Integration engine -> System whole car -> Acceptance customer test drive), then check P-S-U (Performance speed, Security locks, Usability dashboard)!"
version: 1
tags:
  - software-testing
  - unit-testing
  - integration-testing
  - system-testing
  - acceptance-testing
  - software-engineering
  - bpdb
  - buet
  - written
---

## Problem Statement

Match and explain the seven core software testing types:
1. **Unit Testing**
2. **Integration Testing**
3. **System Testing**
4. **Acceptance Testing**
5. **Performance Testing**
6. **Security Testing**
7. **Usability Testing**

## Real-Life Story Analogy

Think of building and launching a brand-new commercial airplane:
1. **Unit Testing:** Test each single bolt, sensor, and spark plug individually on the workbench.
2. **Integration Testing:** Connect the fuel pump to the engine and cockpit throttle -- verify they communicate cleanly together.
3. **System Testing:** Assemble the **entire airplane** and run full end-to-end flight simulations.
4. **Acceptance Testing:** The airline buyer inspects and approves the finished plane against their contract before paying!
5. **Performance Testing:** Push the engines to max climb speed and full passenger load to verify responsiveness and stability.
6. **Security Testing:** Try picking the cockpit lock and jamming avionics signals to plug every vulnerability before launch.
7. **Usability Testing:** Put real pilots and passengers inside to confirm switches, screens, and cabin controls are intuitive!

## Complete Matched Reference Table

| # | Testing Type | Category | Exact Definition & Scope | Typical Tester |
|---|---|---|---|---|
| **(i)** | **Unit Testing** | Functional Level 1 (White-Box) | Tests the **smallest functional unit** of code (a single function, method, or class) in isolation. | Developers (`JUnit`, `pytest`) |
| **(ii)** | **Integration Testing** | Functional Level 2 | Tests how **different units, modules, or components** interact when combined as a group (interfaces, APIs, DB calls). | Developers / QA |
| **(iii)** | **System Testing** | Functional Level 3 (Black-Box) | Evaluates the **complete, unified software application** end-to-end against functional and technical specifications. | Independent QA Team |
| **(iv)** | **Acceptance Testing** | Functional Level 4 (Black-Box) | Verifies whether the finished system satisfies **business requirements and user needs** for release sign-off (e.g., UAT, Alpha/Beta). | Client / End Users / Product Owner |
| **(v)** | **Performance Testing** | Non-Functional | Measures **speed, responsiveness, throughput, and stability** of a computer, network, or software under workload (Load, Stress, Spike). | Performance / QA Engineers (`JMeter`, `k6`) |
| **(vi)** | **Security Testing** | Non-Functional | Identifies and addresses **security vulnerabilities**, authentication flaws, SQL injection, XSS, and unauthorized data access. | Security Engineers / Pentesters |
| **(vii)** | **Usability Testing** | Non-Functional | Evaluates **ease of use, accessibility, and user experience** of a website/app by observing real users completing real tasks. | UX Researchers & Real Users |

## Testing Progression Pipeline

```text
  Functional Levels (Bottom-Up):
    [1. Unit] ---> [2. Integration] ---> [3. System] ---> [4. Acceptance]

  Cross-Cutting Non-Functional Quality Gates:
    [5. Performance]  |  [6. Security]  |  [7. Usability]
```

## Written Exam Angle

- In matching-table questions, write the exact matched pairs clearly `(i) -> (a), (ii) -> (b)...` AND include a concise 1-line summary table distinguishing **Functional Levels (1–4)** from **Non-Functional Types (5–7)**.

## Exam-Ready MCQ Traps

1. **White-Box vs. Black-Box Mapping:** **Unit Testing** is primarily **White-Box** (requires reading internal code paths); **System** and **Acceptance** testing are **Black-Box** (tested purely from inputs/outputs and requirements).
2. **Verification vs. Validation:** Unit/Integration/System testing focus heavily on **Verification** (*"Are we building the product right?"*), while **Acceptance Testing** is the ultimate **Validation** (*"Did we build the right product?"*).
3. **Regression Testing Bonus:** Re-running existing Unit/System tests after a bug fix or new feature to confirm nothing previously working broke is called **Regression Testing**.
