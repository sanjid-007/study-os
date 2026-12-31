---
id: bb-ame-2023-q9
title: CMMI Level 3 Verification & Validation — Definitions and Software Testing Fulfillment
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: CMMI & Software Quality Assurance (V&V)
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. Verification (CMMI Level 3) checks 'Are we building the product RIGHT?' — ensuring work products match documented specifications via reviews, inspections, static analysis, unit/integration/system testing.\n2. Validation (CMMI Level 3) checks 'Are we building the RIGHT product?' — ensuring the finished system actually satisfies real user needs in its intended environment via UAT, usability, and operational/beta testing.\n3. Fulfill both in testing across the full lifecycle: requirement reviews + peer code reviews + unit/integration/system testing (Verification), followed by UAT, usability, performance & operational testing with real users (Validation)."
memoryHook: "In the Tailor Shop, Verification checks your measuring tape against the paper blueprint ('Did we stitch the coat right?'), while Validation puts the coat on the actual customer in front of the mirror ('Does it actually fit and make the customer happy?')!"
version: 1
tags:
  - cmmi
  - verification
  - validation
  - software-testing
  - sqa
  - software-engineering
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

**Verification** and **Validation** are two process areas at **CMMI Level 3**. For both of these areas:
- **(a)** Provide a clear **definition**.
- **(b)** Give a description of **how you can fulfill these areas in your software testing activities**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Commissioning a Custom Suit at a Master Tailor:** Imagine Rahim hires a master tailor to stitch a wedding jacket. Before cutting any cloth, they write down a detailed paper blueprint: *"Chest 40 inches, sleeve 25 inches, navy-blue wool, 3 gold buttons."*

**Scene 2 -- Checking Against the Paper Blueprint (Verification):** As the tailor cuts fabric, stitches seams, and sews buttons, his senior supervisor inspects every stage using a measuring tape against the **paper blueprint**:
- Is the sleeve *really* 25 inches?
- Are there *really* 3 gold buttons?
- Are all seams neat with zero loose threads?
Notice this check happens *all along the way* without even needing Rahim in the room! It answers one question: **"Did we build the jacket RIGHT according to the blueprint?"**

**Scene 3 -- The Final Mirror Fitting With Rahim (Validation):** Even if every stitch matches the paper blueprint down to the millimeter, what if Rahim puts the jacket on, raises his arms to greet guests, and realizes the shoulders feel stiff or the color clashes in daylight? That final try-on—with the real customer wearing the real jacket in real conditions—answers a completely different question: **"Did we build the RIGHT jacket that actually meets Rahim's real-world needs?"**

A mature, disciplined tailoring house (CMMI Level 3 — *Defined*) standardizes **both** checks into repeatable company-wide habits so neither sloppy stitching nor unhappy customers ever slip through!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Standardized, organization-wide tailoring procedures | **CMMI Level 3 (Defined)** — processes are documented, standardized, and proactively followed across the organization. |
| Supervisor measuring stitches against the paper blueprint | **Verification (VER)** — *"Are we building the product right?"* Evaluates work products against specified requirements & design standards. |
| Rahim wearing the finished jacket in real lighting | **Validation (VAL)** — *"Are we building the right product?"* Evaluates the product in its intended operational environment to confirm real user needs are met. |
| Checking blueprint & cloth before stitching finishes | **Peer Reviews, Walkthroughs, Inspections, Static Analysis & Unit/Integration/System Testing**. |
| Final live fitting with the real customer | **User Acceptance Testing (UAT), Usability Testing, Beta/Pilot Testing & Operational Performance Testing**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part (a): Definitions at CMMI Level 3 (Defined)

In **CMMI-DEV (Capability Maturity Model Integration for Development)**, **Level 3 (Defined)** establishes organization-wide standardized processes, including two distinct engineering process areas:

1. **Verification (VER):**
   - **Definition:** The process of confirming that selected work products (requirements, architecture, design, source code, builds) **meet their specified requirements, design specifications, and technical standards**.
   - **Core Question:** *"Are we building the product **right**?"*
   - **Focus:** Conformance to documented specs; includes both **static** techniques (reviews, walkthroughs, inspections) and **dynamic** technical tests (unit, integration, system tests against specs).

2. **Validation (VAL):**
   - **Definition:** The process of demonstrating that a product or product component **fulfills its intended use when placed in its intended operational environment** and satisfies actual stakeholder/user needs.
   - **Core Question:** *"Are we building the **right** product?"*
   - **Focus:** Fitness for purpose in the real world; primarily **dynamic** testing involving real users/business scenarios (UAT, beta testing, usability, real-world load/operational testing).

### Side-by-Side Comparison

| Dimension | Verification (VER) | Validation (VAL) |
|---|---|---|
| **Guiding Question** | Are we building the product **right**? | Are we building the **right** product? |
| **Reference Benchmark** | SRS, Design Docs, Coding Standards | Real User Needs, Business Goals & Intended Environment |
| **Timing** | Continuous across every SDLC phase (early & throughout) | Primarily during prototypes and after system integration |
| **Primary Techniques** | Peer reviews, inspections, static analysis, unit/integration/system testing | User Acceptance Testing (UAT), beta/pilot testing, usability & operational testing |
| **Performed By** | Developers, QA engineers, peer reviewers | End users, product owners, clients, QA in staging/prod-like environment |

### Part (b): How to Fulfill Verification & Validation in Software Testing Activities

#### Fulfilling **Verification** in Testing
1. **Requirements & Design Reviews (Static Verification):** Conduct structured peer reviews, walkthroughs, and formal inspections of SRS documents, architecture diagrams, and database schemas to catch ambiguities, contradictions, and missing specs early.
2. **Code Reviews & Static Analysis:** Run peer pull-request reviews and automated linters/static analyzers to verify code adheres to coding, security, and maintainability standards.
3. **Requirements Traceability Matrix (RTM) & Test Planning:** Map every functional/non-functional requirement in the SRS to explicit test cases so zero specifications go untested.
4. **Structured Dynamic Technical Testing:**
   - **Unit Testing:** Verify individual functions/modules satisfy module specs.
   - **Integration Testing:** Verify interfaces and data exchange between combined modules match interface contracts.
   - **System & Regression Testing:** Verify the integrated system meets every documented SRS requirement and track defect fixes through formal defect resolution and re-testing.

#### Fulfilling **Validation** in Testing
1. **Prepare a Realistic Validation Environment:** Set up a staging/UAT environment mirroring real production hardware, network latency, data volumes, and user roles.
2. **User Acceptance Testing (UAT) / Alpha & Beta Testing:** Have actual end users and business stakeholders execute real-world business workflows (e.g., end-to-end banking transfers, checkout flows) to confirm the software solves their actual problem.
3. **Usability & Accessibility Testing:** Observe real users navigating the interface to verify ease of use, clarity, and accessibility.
4. **Operational Performance, Security & Resilience Testing:** Validate load handling, failover, backup recovery, and security controls under realistic production-like traffic before final sign-off.
5. **Analyze Validation Results & Feedback:** Document user feedback, resolve fitness-for-use gaps, and obtain formal stakeholder acceptance sign-off.

### Why This Works & Why Not

- **Why BOTH Verification and Validation are mandatory (having only one fails!):**
  - **Verification without Validation:** You can build bug-free software that obeys a flawed SRS 100%—and still deliver a product customers hate and refuse to use!
  - **Validation without Verification:** Waiting until final UAT to discover flaws without early reviews/unit tests leaves tangled architectural defects that cost 10x–100x more to fix late in the lifecycle.
- **Why Verification is NOT strictly "only static" (common misconception):** While static peer reviews are a signature CMMI Verification practice, executing unit, integration, and spec-based system tests also verifies conformance to technical specifications!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Briefly define **CMMI Level 3 (Defined)** in 1 line, then clearly label **Part (a)** and **Part (b)** matching the prompt.
2. In **Part (a)**, state both formal definitions AND the iconic one-liners: Verification = *"Are we building the product right?"*, Validation = *"Are we building the right product?"* plus a crisp 4-row comparison table.
3. In **Part (b)**, organize concrete testing activities cleanly under two sub-lists:
   - **Verification Activities:** Requirements/design/code peer reviews, RTM, unit testing, integration testing, spec-based system testing, defect tracking & regression re-testing.
   - **Validation Activities:** Production-like staging setup, UAT, alpha/beta testing, usability testing, real-world performance/operational testing, stakeholder sign-off.

### High-Yield Exam Traps
1. **Swapping the Two Slogans:** Always lock in the trick: **V**erification = matches **S**pecs (*building it right*); **V**alidation = satisfies **U**sers/Value (*building the right thing*).
2. **Writing Only Definitions and Skipping Part (b):** The prompt asks *how you fulfill them in software testing activities*—give concrete, actionable QA lifecycle steps (RTM, peer review, unit/integration/system, UAT, usability, defect closure).
3. **Forgetting Peer Reviews in CMMI Level 3 Verification:** CMMI explicitly highlights **Peer Reviews** (inspections/walkthroughs of requirements, design, and code) as a core Verification practice alongside testing!
