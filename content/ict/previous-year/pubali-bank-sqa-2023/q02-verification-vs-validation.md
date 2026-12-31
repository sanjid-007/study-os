---
id: pubali-sqa-2023-q2
title: Difference Between Verification and Validation in Software Testing
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Verification vs. Validation (V&V)
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-sqa-2023
examInstitute: Pubali Bank PLC
examPost: Software Quality Assurance
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Verification is STATIC checking without executing code (reviews, walkthroughs, inspections) asking: "Are we building the product RIGHT according to specifications?"
  Validation is DYNAMIC testing by actually running the software (unit, integration, system, UAT) asking: "Are we building the RIGHT product that satisfies the real user?"
memoryHook: "Verification = checking the blueprint BEFORE running (static, 'build it right'); Validation = test-driving the finished car (dynamic, 'built the right car')."
tags:
  - verification
  - validation
  - sqa
  - software-testing
---

## Problem Statement

Write the differences between Verification and Validation in software quality assurance.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim orders a tailor to stitch a formal wedding suit. Two completely different checks happen before the wedding day:

1. **Checking the Paper Pattern & Stitching (Without Wearing It):** Before anyone tries the suit on, the senior master tailor lays the cloth flat on the table, checks the written measurements (`chest 40 inches`, `sleeve 24 inches`), inspects every seam, and confirms there are no loose threads. Nobody puts the suit on yet — this is purely checking whether the tailor followed the written order sheet cleanly.
2. **Actually Wearing the Suit (The Live Trial):** Next, Rahim steps into the changing room, puts on the finished suit, walks around, sits down, and checks the mirror: *"Does this actually feel comfortable and look like the suit I wanted for my wedding?"* Even if every seam matched the paper sheet, what if the measurements were written down wrong and the sleeves feel too tight? Only the live wearing test reveals that!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Checking paper measurements & seams on the table without wearing it | **Verification** (Static Testing — Reviews, Inspections, Walkthroughs) |
| Following the written order sheet cleanly | *"Are we building the product **right**?"* |
| Rahim wearing & moving around in the finished suit | **Validation** (Dynamic Testing — Executing the actual software) |
| Confirming it truly fits Rahim's real wedding need | *"Are we building the **right** product?"* |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | Verification | Validation |
| --- | --- | --- |
| **Core Question (Boehm)** | *"Are we building the product **right**?"* | *"Are we building the **right** product?"* |
| **Execution Type** | **Static** (does **NOT** execute code) | **Dynamic** (**ALWAYS** executes the running software) |
| **What Is Checked** | SRS documents, architecture diagrams, ERDs, source code | Actual working software product / executable build |
| **Methods / Techniques** | Peer reviews, walkthroughs, inspections, static analyzers | Unit, Integration, System, Performance, and User Acceptance Testing (UAT) |
| **Timing in SDLC** | **Early** (comes *before* validation, throughout design & coding) | **Later** (comes *after* verification, once code is built) |
| **Cost to Fix Bugs** | **Lower** (defects caught on paper before coding spreads them) | **Higher** (defects found after software is already built) |
| **Primary Goal** | Conformance to written design/specifications | Satisfaction of real customer needs and business expectations |

### Why This Works & Why Not
- **Why Verification alone is NOT enough:** If the requirements document mistakenly asked for a Celsius display when the client needed Fahrenheit, Verification passes 100% (code matched the flawed spec!) — only Validation catches that the user got the wrong thing.
- **Why Validation alone is NOT enough:** Waiting until the finished product exists to find architectural flaws makes fixes 10x–50x more expensive.

## 4. Written Exam Blueprint & Common Traps

1. **Always quote the classic Boehm pair:** Verification = *"building the product right"* (static); Validation = *"building the right product"* (dynamic).
2. **Present a 6-row table** covering Execution (Static vs. Dynamic), Target, Methods, Timing, and Cost.
3. **Common Trap:** Swapping the two quotes — remember **V-E-R**ification = **E**arly / **R**eviews (paper); **V-A-L**idation = **A**ctual **L**ive software!
