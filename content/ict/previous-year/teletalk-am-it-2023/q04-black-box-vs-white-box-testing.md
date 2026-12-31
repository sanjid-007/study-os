---
id: teletalk-2023-q4
title: Difference Between Black Box Testing and White Box Testing
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Testing
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Black Box Testing tests WHAT a program does from the outside (inputs -> outputs against user requirements) with ZERO knowledge of internal source code.\n2. White Box Testing tests HOW a program works on the inside (examining source code, loops, if/else branches, and execution paths) requiring programming knowledge.\n3. Key techniques: Black Box uses Equivalence Partitioning and Boundary Value Analysis (done by QA testers); White Box uses Statement, Branch, and Path Coverage (done by developers)."
memoryHook: "Buying a car: test-driving the pedals, lights, and brakes without opening the hood is Black Box; popping the hood to inspect every spark plug, wire, and piston is White Box!"
version: 1
tags:
  - software-engineering
  - software-testing
  - black-box-testing
  - white-box-testing
  - qa
  - teletalk
  - written
---

## Problem Statement

What is the difference between **Black Box Testing** and **White Box Testing**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Ways to Check a Newly Built Car:** Imagine a car factory just finished building a brand-new sedan, and two different inspectors examine it before selling it to a customer:

- **Inspector 1 (The Test Driver — Hood Closed):** She never opens the engine hood and doesn't need to be a mechanic. She sits in the driver's seat, pushes the gas pedal, hits the brakes, flips the turn signal, and checks whether the car accelerates smoothly, stops safely, and matches the owner's manual! To her, the engine under the hood is a sealed **black box**—she only cares about what she puts in (pedal presses) and what comes out (car behavior).
- **Inspector 2 (The Mechanic — Hood Wide Open):** He pops open the hood, shines a bright flashlight inside, traces every fuel pipe, tests every wire connection, checks every valve, and makes sure there are no loose bolts or hidden oil leaks! To him, the car is a transparent **glass (white) box**—he inspects the exact inner machinery directly.

**Scene 2 -- Why You Need BOTH Inspectors:** The mechanic might verify every single wire works fine yet forget that the steering wheel was accidentally installed upside down for the driver. Meanwhile, the test driver might feel a smooth drive today yet completely miss a hairline crack inside a hidden pipe that will burst next month! Testing both from the outside AND the inside catches both kinds of bugs.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Test driver checking pedals & manual with the hood shut | **Black Box Testing** (Behavioral / Functional Testing) — validates outputs against specifications without seeing code. |
| Mechanic popping the hood to inspect every wire and pipe | **White Box Testing** (Structural / Glass-Box Testing) — inspects internal source code, logic branches, and control paths. |
| Testing extreme driving speeds (0 km/h, max speed) | **Boundary Value Analysis & Equivalence Partitioning** (classic Black Box techniques). |
| Ensuring every single pipe and wire inside is checked | **Statement, Branch, and Path Coverage** (classic White Box techniques). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Side-by-Side Comparison Table

| Dimension | Black Box Testing | White Box Testing |
|---|---|---|
| **Core Focus** | **What** the software does (external behavior & user requirements). | **How** the software works internally (code structure, logic paths, loops). |
| **Source Code Visibility** | Not required (internal code is hidden like an opaque box). | Required (full access to source code and internal architecture). |
| **Also Known As** | Functional / Behavioral / Specification-based testing. | Structural / Glass-box / Clear-box / Code-based testing. |
| **Who Performs It** | Independent QA testers, business analysts, end users. | Software developers / programmers who understand the codebase. |
| **Testing Levels** | Primarily **System Testing** and **Acceptance Testing** (also Integration). | Primarily **Unit Testing** and **Integration Testing**. |
| **Key Techniques** | Equivalence Partitioning, Boundary Value Analysis (BVA), Decision Tables, State Transition Testing. | Statement Coverage, Branch/Decision Coverage, Condition Coverage, Basis Path Testing, Loop Testing. |
| **Programming Skill Needed** | Low / Optional (focuses on domain requirements). | High (must read and trace code and control-flow graphs). |
| **Strength** | Unbiased user perspective; catches missing features and requirement mismatches. | Finds hidden dead code, off-by-one loop bugs, security flaws, and untested edge paths. |
| **Limitation** | Cannot verify whether all internal code paths ran; may miss hidden backdoors or dead branches. | Cannot easily detect *missing* requirements (code that was never written at all!). |

### Concrete Example: Testing a Discount Function

Suppose a shop rule says: *"Give a 10% discount if purchase amount is $\ge 1000$ Taka."*
- **Black Box Tester** tests inputs around the specification boundary: `999` (no discount), `1000` (10% discount), `1001` (10% discount), and `-50` (invalid input error)—without ever opening the code.
- **White Box Tester** opens the code `if (amount >= 1000)` and verifies both the `True` branch and `False` branch execute (100% branch coverage), checks for integer overflow, and makes sure no hidden debug bypass like `if (user == "test") discount = 99;` exists!

### Why This Works & Why Not

- **Why White Box alone is NOT enough:** If a developer completely forgot to code a required feature (e.g., forgot to add "VAT calculation"), White Box testing can reach 100% code coverage and still pass—because you cannot cover code that doesn't exist! Black Box testing catches missing requirements immediately.
- **Why Black Box alone is NOT enough:** Exhaustively testing every possible input combination from the outside is impossible (an `int` has over 4 billion values!). White Box testing inspects the actual `if/else` conditions to target hidden failure paths efficiently.
- **Note on Gray Box Testing:** Combines both—testers know partial internal details (like database schemas or API docs) while designing functional tests.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp 1-sentence definition of each (**Black Box** = external input/output functional testing; **White Box** = internal code/logic structural testing).
2. Present a clean **6-to-8-row comparison table** covering: Focus, Code Knowledge, Performed By, Testing Levels, Techniques, Strengths, and Limitations.
3. Include 2 named techniques for each (Black Box: *Equivalence Partitioning, Boundary Value Analysis*; White Box: *Statement Coverage, Branch/Path Coverage*).

### High-Yield Exam Traps
1. **Saying Black Box Testing Is "Only Manual" and White Box Is "Only Automated":** False! Both can be automated (e.g., Selenium/Playwright automate Black Box UI tests; JUnit/pytest automate White Box unit tests).
2. **Forgetting Specific Technique Names:** Writing only vague prose without naming *Boundary Value Analysis* / *Equivalence Partitioning* (Black) and *Branch / Path Coverage* (White) leaves easy marks on the table.
3. **Treating Them as Rivals Instead of Complements:** Always conclude with 1 line noting that quality software needs **both** (White Box at unit level, Black Box at system/acceptance level).
