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
quickSummary: "1. The 4 Functional Testing Levels proceed bottom-up: Unit (smallest function/module in isolation) -> Integration (interacting modules/APIs) -> System (complete unified application end-to-end) -> Acceptance (client/business sign-off).\n2. The 3 Non-Functional Testing Types validate quality attributes: Performance (speed, throughput, stability under load), Security (vulnerabilities, auth, injection), and Usability (ease of use with real users).\n3. Unit = White-Box Verification; System & Acceptance = Black-Box (with Acceptance serving as final Validation: 'Did we build the right product?')."
memoryHook: "Certify a new passenger plane bottom-up across 4 stages (Unit bolt -> Integration engine -> System whole plane -> Acceptance buyer sign-off), then pass 3 quality trials (Performance full climb, Security cockpit break-in, Usability pilot comfort)!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Four Build-Up Checks:** Imagine an aviation factory building a new passenger airliner. Nobody waits until passengers board to find a bad bolt—engineers check the plane across **four ascending stages**:
1. **Single-Part Bench Check:** Test every fuel valve, spark plug, and speed sensor alone on a workbench to prove each tiny part works by itself.
2. **Connected-Parts Check:** Wire the fuel pump, engine, and cockpit throttle together to verify connected assemblies pass fuel and signals cleanly across their joints.
3. **Whole-Plane Flight Check:** An independent flight-test crew puts the fully assembled plane through takeoff-to-landing trials against every engineering blueprint.
4. **Buyer Sign-Off Check:** The airline customer inspects the finished plane against their business contract before approving payment and launch.

**Scene 2 -- Three Vital Quality Trials:** Simply flying from A to B is still not enough—three specialist teams test *how well* the aircraft performs:
5. **Speed & Heavy-Load Trial:** Load every seat to max weight and push full climb to confirm speed, responsiveness, and stability under stress.
6. **Break-In & Tamper Trial:** Friendly lock-pickers and signal-jammers try forcing cockpit locks and hijacking radios so every weakness is sealed early.
7. **Real-People Comfort Trial:** Ordinary pilots and travelers try switches, displays, and cabin controls while observers flag anything confusing.

**Scene 3 -- Why Every Layer Matters:** Skipping early bench checks hides a tiny faulty valve inside a 100,000-part plane where hunting it costs ten times more; skipping the three quality trials ships a plane that works on paper yet stalls under full load, invites break-ins, or baffles its crew!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 1. Single-Part Bench Check | **Unit Testing** — Functional Level 1 (White-Box): verifies the smallest testable code unit (function/method/class) in isolation. |
| 2. Connected-Parts Check | **Integration Testing** — Functional Level 2 (Gray-Box): verifies interfaces, APIs, and data flow between combined modules. |
| 3. Whole-Plane Flight Check | **System Testing** — Functional Level 3 (Black-Box): validates the complete, unified software product end-to-end against SRS specifications. |
| 4. Buyer Sign-Off Check | **Acceptance Testing** — Functional Level 4 (Black-Box): verifies business needs and user readiness (UAT, Alpha/Beta) for release sign-off. |
| 5. Speed & Heavy-Load Trial | **Performance Testing** — Non-Functional: evaluates speed, latency, throughput, scalability, and stability under workload (Load, Stress, Spike). |
| 6. Break-In & Tamper Trial | **Security Testing** — Non-Functional: uncovers vulnerabilities (broken authentication, SQL injection, XSS, privilege escalation) to protect data. |
| 7. Real-People Comfort Trial | **Usability Testing** — Non-Functional: observes real users completing realistic tasks to evaluate intuitiveness, learnability, and accessibility. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Testing Architecture: Functional Levels vs. Non-Functional Quality Gates

```text
  Functional Testing Levels (Bottom-Up Progression):
    [1. Unit] ---> [2. Integration] ---> [3. System] ---> [4. Acceptance]
    (Smallest       (Module-to-Module     (Complete        (Client / Business
     Code Unit)      Interfaces)           End-to-End)      Release Sign-Off)

  Cross-Cutting Non-Functional Quality Gates ("How Well" the System Works):
    [5. Performance]       |       [6. Security]       |       [7. Usability]
    (Speed / Load / Stress)        (Auth / Exploits)           (UX / Real Users)
```

### Complete Matched Reference Table

| # | Testing Type | Category & Technique | Exact Definition & Concrete Scope | Primary Owner & Common Tools |
|---|---|---|---|---|
| **(i)** | **Unit Testing** | Functional Level 1 (**White-Box**) | Tests the **smallest functional unit** of source code (a single function, method, or class) in complete isolation using mocks/stubs. | Developers (`JUnit`, `pytest`, `Jest`) |
| **(ii)** | **Integration Testing** | Functional Level 2 (**Gray-Box**) | Tests **interactions and interfaces** between combined units/modules (API contracts, database queries, message queues; Big-Bang, Top-Down, Bottom-Up). | Developers / QA (`Postman`, `Testcontainers`) |
| **(iii)** | **System Testing** | Functional Level 3 (**Black-Box**) | Evaluates the **complete, integrated software system** end-to-end in a production-like environment against functional & technical requirements. | Independent QA Team (`Selenium`, `Playwright`) |
| **(iv)** | **Acceptance Testing** | Functional Level 4 (**Black-Box**) | Confirms the delivered system satisfies **business requirements and real-world workflows** prior to release sign-off (UAT, Alpha, Beta). | Client / Product Owner / End Users |
| **(v)** | **Performance Testing** | **Non-Functional** | Measures **response time, throughput, resource utilization, and stability** under expected and peak workloads (**Load**, **Stress**, **Spike**, **Endurance/Soak**). | Performance / QA Engineers (`JMeter`, `k6`, `Locust`) |
| **(vi)** | **Security Testing** | **Non-Functional** | Identifies and remediates **security flaws** such as SQL injection, XSS, CSRF, broken access control, and weak encryption (OWASP checks, penetration testing). | Security Engineers / Pentesters (`OWASP ZAP`, `Burp Suite`) |
| **(vii)** | **Usability Testing** | **Non-Functional** | Evaluates **ease of use, navigation clarity, error recovery, and accessibility** by observing representative real users performing actual tasks. | UX Researchers & Real Target Users |

### Verification vs. Validation & Functional vs. Non-Functional

| Axis | Left Side | Right Side |
|---|---|---|
| **Functional vs. Non-Functional** | **Functional (1–4):** Tests **WHAT** the system does (features, business logic, exact outputs). | **Non-Functional (5–7):** Tests **HOW WELL** the system performs (speed, safety, user experience). |
| **Verification vs. Validation** | **Verification (Unit, Integration, System):** *"Are we building the product right?"* (conformance to design/specs). | **Validation (Acceptance):** *"Did we build the right product?"* (fitness for real customer purpose). |

### Why This Works & Why Not

- **Why the 4 Functional Levels run bottom-up (Shift-Left Defect Cost):** Finding a divide-by-zero bug during **Unit Testing** takes seconds and pinpoints the exact line of code. Letting that same bug escape to **System** or **Acceptance Testing** masks it behind dozens of interacting services, making root-cause debugging 10x–100x slower and costlier!
- **Why Unit Testing alone CANNOT replace Integration or System Testing:** Two functions can each pass 100% of their isolated unit tests (with mocked inputs) yet crash immediately when wired together because Module A sends timestamps in UTC seconds while Module B expects local milliseconds!
- **Why Functional Testing alone CANNOT replace Non-Functional Testing:** An e-commerce checkout can return 100% correct prices during Functional tests yet crash completely when 10,000 shoppers click "Buy" on sale day (**Performance**), expose credit cards to SQL injection (**Security**), or hide the checkout button so shoppers abandon carts (**Usability**).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. For matching-table questions, list the exact matched pairs clearly first (`(i) -> ...`, `(ii) -> ...`) before expanding concise 1–2 line definitions.
2. Explicitly group the seven types into **4 Functional Levels (Bottom-Up: Unit -> Integration -> System -> Acceptance)** and **3 Non-Functional Types (Performance, Security, Usability)**—this structure immediately signals deep mastery.
3. Add the 2-line **White-Box vs. Black-Box** and **Verification vs. Validation** distinctions to seal full marks.

### High-Yield Exam Traps
1. **White-Box vs. Black-Box Assignment Trap:** **Unit Testing** is primarily **White-Box** (inspects internal branches and code logic); **System** and **Acceptance** testing are **Black-Box** (driven purely by inputs, outputs, and requirements).
2. **Performance Sub-Types Trap:** Do not confuse **Load Testing** (behavior under *expected* normal/peak traffic) with **Stress Testing** (pushing *beyond* limits to find the breaking point and recovery behavior) or **Spike Testing** (sudden sharp traffic bursts).
3. **Regression Testing Bonus Trap:** Re-executing previously passing Unit/Integration/System tests *after* a code change or bug fix to verify existing functionality did not break is called **Regression Testing** (often paired as an MCQ distractor alongside these seven types).
