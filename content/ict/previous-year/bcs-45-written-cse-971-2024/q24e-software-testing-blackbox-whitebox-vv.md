---
id: bcs45-cse-q24e
title: Software Testing -- Black-Box vs. White-Box Testing & Verification vs. Validation
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Testing, Verification & Validation
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 28
hasErrata: false
inMistakeVault: true
quickSummary: "1. Software Testing evaluates a software system to detect defects and confirm it meets specified requirements and user expectations.\n2. Black-Box Testing tests ONLY inputs vs. outputs with ZERO visibility into source code (QA testers: Equivalence Partitioning, Boundary Value Analysis); White-Box Testing inspects internal code paths and logic (Developers: Statement, Branch, Path coverage).\n3. Verification = 'Are we building the product RIGHT?' (Static -- reviews/inspections, no code execution, checks SRS/design); Validation = 'Are we building the RIGHT product?' (Dynamic -- runs the software, checks real user needs)."
memoryHook: "Black-Box test-drives the car without opening the hood while White-Box inspects the engine wires; Verification checks the recipe ('building it RIGHT' -- static) while Validation tastes the cake ('building the RIGHT thing' -- dynamic)."
version: 1
tags:
  - software-engineering
  - software-testing
  - black-box-testing
  - white-box-testing
  - verification-validation
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What is **software testing**? Write the differences between the following terms:
1. **(i) Black-box testing and White-box testing**
2. **(ii) Verification and Validation**

## Part 1: What Is Software Testing?

### Real-Life Story Analogy (Zero Prerequisites)

Before launching a new passenger car onto Dhaka streets, engineers don't simply hope the brakes work: they test the car on tracks, check the engine wiring, crash-test the airbags, and let real drivers try it out. **Software Testing** is that exact quality gate for software -- intentionally probing a program with carefully chosen inputs and reviews to **uncover defects (bugs)** early and verify that the product actually behaves as promised.

### Formal Definition

**Software Testing** is the systematic process of evaluating and executing a software system or its components to **identify discrepancies between actual behavior and expected behavior** (defects/bugs), verify compliance with functional and non-functional requirements, and build confidence in software quality prior to release.

## Part 2 (i): Black-Box Testing vs. White-Box Testing

### Real-Life Story Analogy

Suppose you want to test an **ATM machine**:
- **Black-Box Testing (Sealed Box -- Customer's View):** You cannot see inside the ATM cabinet. You insert a card, enter a PIN (`1234`, wrong PIN, edge amounts like `0` or `50,000`), press Withdraw, and check whether the right cash and receipt come out. You test **behavior (Inputs -> Outputs)** purely against specifications.
- **White-Box Testing (Glass Box -- Engineer's View):** You unlock the ATM chassis, open the source code, and trace every `if/else` branch, `for` loop, exception handler, and database query line by line to make sure no hidden code path is broken or dead.

```text
BLACK-BOX TESTING (Behavioral / Functional)
                 +-------------------+
   Inputs  ----->|  [ Opaque Box ]   |----->  Actual Output
                 | (No code visible) |        vs. Expected Output
                 +-------------------+

WHITE-BOX TESTING (Structural / Glass-Box)
                 +-------------------------+
   Inputs  ----->| if (x > 0) { ... }      |----->  Output +
                 | else { ... }  // loops  |        Code Coverage %
                 +-------------------------+
```

### Detailed Comparison Table

| Dimension | Black-Box Testing | White-Box Testing |
|---|---|---|
| **Other Names** | Behavioral, Functional, Specification-based, Closed-box | Structural, Glass-box, Clear-box, Code-based |
| **Internal Code Knowledge** | **Not required** (internal code & structure hidden) | **Required** (full access to source code & algorithms) |
| **Performed Primarily By** | Independent **QA testers** and end users | **Software developers** (and SDETs) |
| **Primary Focus** | *What* the software does (external behavior vs. SRS) | *How* the software works internally (logic paths, loops, branches) |
| **Testing Levels** | Higher levels: **System Testing, Acceptance Testing (UAT)** | Lower levels: **Unit Testing, Integration Testing** |
| **Key Design Techniques** | **Equivalence Partitioning**, **Boundary Value Analysis (BVA)**, Decision Tables, State Transition Testing | **Statement Coverage**, **Branch/Decision Coverage**, **Path Coverage**, Basis Path (Cyclomatic Complexity), Loop Testing |
| **Programming Skill Needed** | Low / minimal | High (must read and analyze source code) |
| **Strength** | Unbiased user perspective; finds missing features & spec mismatches | Finds hidden logic bugs, dead code, security flaws, & optimizes code |
| **Limitation** | Cannot measure code coverage; may miss unreachable/internal bugs | Expensive to maintain when code changes; may miss unimplemented requirements |

*(Quick Note: **Gray-Box Testing** blends both -- partial internal knowledge such as database schema or API contracts is used to design smarter functional tests.)*

## Part 2 (ii): Verification vs. Validation

### Real-Life Story Analogy

Suppose a bakery receives a wedding cake order: *"3-tier chocolate cake, gluten-free, serves 100 guests."*
- **Verification = Checking the Recipe & Kitchen Steps (Static):** Before baking or tasting, the head chef reviews the written order, checks the ingredient list for gluten, and inspects each checklist step: **"Are we building the cake RIGHT according to the recipe?"**
- **Validation = Tasting the Finished Cake (Dynamic):** The finished cake is sliced and tasted by the bride and groom: **"Did we build the RIGHT cake that actually delights the customer?"**
- Notice you can pass Verification (you followed a typo-ridden recipe perfectly!) and still fail Validation (the customer wanted vanilla, not chocolate!).

### Detailed Comparison Table

| Dimension | Verification | Validation |
|---|---|---|
| **Classic Definition (Barry Boehm)** | ***"Are we building the product right?"*** | ***"Are we building the right product?"*** |
| **Core Objective** | Checks whether artifacts (SRS, design, code) conform to **specifications & standards**. | Checks whether the final software actually satisfies **real user/business needs**. |
| **Execution Type** | **Static Testing** (does **NOT** execute code) | **Dynamic Testing** (actively **executes** the software) |
| **When Performed** | **Before Validation** -- continuously across early SDLC phases (Requirements, Design, Coding) | **After Verification** -- once executable builds/modules exist |
| **Activities & Techniques** | Reviews, Walkthroughs, Formal Inspections, Desk-checking, Static Code Analysis | Unit, Integration, System, Performance, and User Acceptance Testing (UAT) |
| **Who Performs It** | QA team, architects, developers (peer reviews) | Testing team and end users / stakeholders |
| **Cost of Defect Fix** | **Low** (catches flaws early in documents/design before coding) | **Higher** (defects found later in working code cost more to rework) |
| **Focus** | Process-oriented & preventive (preventing bugs) | Product-oriented & corrective (finding bugs in execution) |

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) 2-line formal definition of Software Testing, (2) a crisp 7-row table for **Black-Box vs. White-Box** naming exact techniques (`BVA`, `Equivalence Partitioning` vs. `Statement/Branch/Path Coverage`), and (3) a crisp 7-row table for **Verification vs. Validation** opening with Boehm's two exact questions (`building the product right` vs. `building the right product`).
- **MCQ Trap 1 (Swapping Boehm's Quotes):** **V-e-r-i-f-i-c-a-t-i-o-n** comes first alphabetically (before *Validation*) and occurs first in SDLC (**Static** -- building the product *right*). **V-a-l-i-d-a-t-i-o-n** checks real **a**ctual user value (**Dynamic** -- building the *right* product).
- **MCQ Trap 2 (Boundary Value Analysis Classification):** **Boundary Value Analysis (BVA)** and **Equivalence Class Partitioning** are classic **Black-Box** techniques (NOT White-Box!). **Cyclomatic Complexity / Basis Path Testing** is **White-Box**.
- **MCQ Trap 3 (Static vs. Dynamic):** Code **Inspection / Walkthrough** is **Static Verification** (no code is run); **Unit Testing** running assertions on a function is **Dynamic** (and White-Box!).
