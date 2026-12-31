---
id: barc-prog-2023-q3
title: Core IT Short Questions — Waterfall, New System Setup, OSI, Testing & C/C++ Functions
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: SDLC, System Setup, OSI, Testing & C/C++ Syntax
category: previous-year
itemType: written
difficulty: easy
examSlug: barc-programmer-2023
examInstitute: BARC
examPost: Programmer
examYear: 2023
examDate: "2023-08-04"
examAuthority: BARC
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  (a) Waterfall steps: Requirement Analysis -> System Design -> Implementation -> Testing -> Deployment -> Maintenance.
  (b) New system setup considerations: Vision/scope, requirements, architecture/design, tech stack & hardware, security/scalability, testing, deployment & user training, maintenance.
  (c) OSI 7 layers (L7->L1): Application, Presentation, Session, Transport, Network, Data Link, Physical.
  (d) Black-box tests external inputs/outputs without code; White-box tests internal code logic & paths.
  (e) C/C++ function syntax: return_type function_name(parameter_list) { /* body */ return value; }.
memoryHook: "Five foundational pillars in one rapid-fire question: Waterfall (linear SDLC), System Setup checklist, OSI 7 layers, Black vs. White Box, and return_type name(params) { }!"
tags:
  - waterfall-model
  - osi-model
  - software-testing
  - c-functions
  - software-engineering
---

## Problem Statement

Answer the following five short IT questions:
- **(a)** Write down the steps of the **Waterfall model**.
- **(b)** Which contents/factors should be considered when **setting up a new system**?
- **(c)** Write all **7 layers of the OSI model** in order.
- **(d)** What is the main difference between **Black Box** and **White Box** testing?
- **(e)** Write the **syntax of a function** in C/C++ with a small example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is launching a brand-new research portal for an agricultural institute. Before going live, his director quizzes him on **5 everyday engineering basics**:
1. **Waterfall Steps:** Building straight top-to-bottom like water tumbling over ledges — finish Requirements completely before Design, Design before Coding, Coding before Testing, Testing before Launch, then Maintain!
2. **Setting Up a New System:** Just like opening a new clinic — define the goal, gather needs, pick the building layout & equipment, verify safety/security, train staff, launch, and plan ongoing support!
3. **7-Floor Communication Tower (OSI):** Seven clean floors moving data from the user's screen (Floor 7) down to cables (Floor 1).
4. **Two Kinds of Inspectors:** One customer checks buttons from outside without opening the case (Black Box); one mechanic opens the hood to inspect internal wiring (White Box).
5. **Reusable Recipe Card (Function Syntax):** Every reusable code helper starts by naming what dish it returns, giving it a clear name, listing the ingredients inside parentheses, and writing the steps inside curly braces!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Sequential top-to-bottom build ledges | **Waterfall SDLC Model** |
| Clinic launch checklist (goal, layout, gear, safety, training) | **New System Setup & Implementation Plan** |
| 7-floor communication tower | **OSI 7-Layer Reference Model** |
| Customer outside vs. mechanic under the hood | **Black-Box Testing** vs. **White-Box Testing** |
| Reusable recipe card (`output name(inputs) { steps }`) | **C/C++ Function Definition Syntax** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (a) Steps of the Waterfall Model (Sequential Linear SDLC)
1. **Requirement Gathering & Analysis** (produces SRS)
2. **System Design** (architecture, DB schema, UI)
3. **Implementation (Coding)**
4. **Integration & Testing**
5. **Deployment**
6. **Maintenance**

### (b) Key Considerations When Setting Up a New System
- **Objectives, Scope & Budget:** Business goals, feasibility, and cost/ROI.
- **Requirements Analysis:** Functional & non-functional needs (performance, uptime).
- **System Architecture & Technology Selection:** Hardware/cloud sizing, OS, DBMS, frameworks.
- **Security, Privacy & Backup Plan:** Access control (RBAC/MFA), encryption, disaster recovery.
- **Development, Testing & Data Migration:** QA validation and clean migration of legacy records.
- **Deployment, User Training & Maintenance:** Rollout plan, documentation, SLA monitoring, and ongoing support.

### (c) All 7 Layers of the OSI Model (Top to Bottom, L7 -> L1)
7. **Application Layer**
6. **Presentation Layer**
5. **Session Layer**
4. **Transport Layer**
3. **Network Layer**
2. **Data Link Layer**
1. **Physical Layer**

### (d) Main Difference Between Black Box and White Box Testing
- **Black Box Testing:** Tests external functionality (inputs -> expected outputs) **without** seeing internal source code (performed by QA testers against requirements).
- **White Box Testing:** Tests internal code structure, branches, loops, and logic paths **with full knowledge** of source code (performed mostly by developers).

### (e) Function Syntax in C / C++
```c
return_type function_name(parameter_type1 param1, parameter_type2 param2) {
    // Function body (statements)
    return value; // Omit if return_type is void
}

// Example:
int add(int a, int b) {
    return a + b;
}
```

### Why This Works & Why Not
- **Why concise bulleted sub-answers win maximum marks:** In a 5-part rapid-fire question `(a)`–`(e)`, graders look for exact keywords and clean labeling (`(a)`..`(e)`) — keep each sub-answer crystal-clear and zero-fluff!

## 4. Written Exam Blueprint & Common Traps

1. **Label `(a)`, `(b)`, `(c)`, `(d)`, `(e)` clearly** matching the exact prompt letters.
2. **Common Trap:** Forgetting to number OSI layers (`7 -> 1` or `1 -> 7`) or writing a semicolon right after the function header `int add(int a, int b); { ... }` (a semicolon belongs only on a *prototype*, NOT a function definition!).
