---
id: ntrca18-lec-2024-q3b
title: Spiral SDLC Model -- Architecture Diagram, 4 Quadrants, Advantages & Disadvantages
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Spiral SDLC Model
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. Proposed by Barry Boehm (1986), the Spiral Model is a risk-driven SDLC model that combines the structured phases of Waterfall with the repeated prototyping of Iterative development.\n2. Each loop (spiral) passes through 4 quadrants: (1) Objective Setting & Constraints, (2) Risk Analysis & Prototyping, (3) Engineering (Design, Coding, Testing), and (4) Customer Evaluation & Next-Phase Planning -- where radius = cumulative cost and angle = progress within a loop.\n3. Ideal for large, complex, high-risk mission-critical systems (aerospace, banking, defense), but too expensive and risk-expertise-heavy for small, low-risk projects."
memoryHook: "Climbing an ever-widening spiral staircase up a mountain in heavy fog: before building the next larger section, always pause to check the cliff risk with a test model (Prototype) so a disaster never ruins the whole expedition!"
version: 1
tags:
  - spiral-model
  - sdlc
  - risk-analysis
  - prototyping
  - software-engineering
  - ntrca
  - written
---

## Problem Statement

Explain the **Spiral Model** of software development with a clearly labeled **diagram**, describing its four quadrants, **advantages**, and **disadvantages**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Building a High-Speed Space Rocket Without Blowing Up Billions.**
Imagine a team of engineers tasked with building a brand-new reusable space rocket — something nobody has ever built before, full of massive unknowns! If they spend 5 years building one giant final rocket in secret and launch it once (like Waterfall), one tiny untested fuel-valve flaw could explode the entire $500 million budget on Day 1!

**Scene 2: Growing Safely in Widening Risk-Checked Loops.**
Instead, the rocket director works in **four repeating loops**, starting small and expanding outward:
- **Loop 1 (Paper & Tiny Model):** Set goals -> spot the #1 biggest danger (will the heat shield melt?) -> build a cheap miniature test model -> review with scientists and decide whether to continue.
- **Loop 2 (Working Engine Test):** Set next goals -> test the next big danger (fuel pump vibration) -> build a working engine prototype -> review results.
- **Loop 3 (Uncrewed Test Flight):** Set flight goals -> mitigate navigation risks -> build & test real flight hardware -> evaluate telemetry.
- **Loop 4 (Full Operational Rocket):** Finalize production design, run full safety verification, and launch!

**Scene 3: Watching the Spiral Expand.**
Notice how **every loop visits the exact same 4 checkpoints** (Set Goals -> Check Risks & Prototype -> Build & Test -> Review & Plan Next Loop), while each outward turn covers more completed work and cumulative spending — tracing a giant widening **Spiral**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Software Engineering Term & What It Does |
|---|---|
| Widening loops starting from a cheap mini-model up to the final rocket | **Spiral SDLC Model (Barry Boehm, 1986):** Meta-model merging **Iterative Prototyping** + **Waterfall discipline**, driven by explicit **Risk Management** |
| Distance outward from the center of the spiral | **Radius = Cumulative Project Cost:** Grows as the project advances through successive loops |
| Spinning clockwise around the 4 checkpoints in one loop | **Angular Dimension = Progress Within Current Cycle:** Moves sequentially through all 4 quadrants |
| Checkpoint 1: Setting goals & limits for this loop | **Quadrant 1 -- Determine Objectives, Alternatives & Constraints** |
| Checkpoint 2: Spotting biggest dangers & building cheap test models | **Quadrant 2 -- Identify & Resolve Risks (Prototyping):** Heart of the Spiral Model |
| Checkpoint 3: Designing, coding, and testing this loop's deliverable | **Quadrant 3 -- Development & Verification (Engineering):** Design, Coding, Integration & Testing |
| Checkpoint 4: Reviewing with client & approving the next loop | **Quadrant 4 -- Review & Plan Next Iteration:** Stakeholder sign-off before committing more budget |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Labeled Diagram of the 4-Quadrant Spiral Model

```text
          QUADRANT 1 (Top-Left)           |           QUADRANT 2 (Top-Right)
     1. Determine Objectives,             |      2. Identify & Resolve Risks
        Alternatives & Constraints        |         (Risk Analysis & Prototyping)
                                          |
                     .--------------------|--------------------.
                  .-'      .--------------|--------------.      '-.
                .'       .'   .-----------|-----------.   '.       '.
               /        /    /     (START * )          \    \        \
              |        |    |          o---> [P1]       |    |        |   Cumulative
   -----------+--------+----+-------------+-------------+----+--------+--- Cost (Radius)
              |        |    |        [Loop 1]           |    |        |
               \        \    \          [Loop 2]       /    /        /
                '.       '.   '-----------|-----------'   .'       .'
                  '-.      '--------------|--------------'      .-'
                     '--------------------|--------------------'
                                          |
          QUADRANT 4 (Bottom-Left)        |         QUADRANT 3 (Bottom-Right)
     4. Review With Customer &            |      3. Develop & Verify Product
        Plan Next Phase / Iteration       |         (Design -> Code -> Test -> Release)
```

*(As the spiral winds outward: **Loop 1** = Concept & Feasibility Prototype, **Loop 2** = Requirements & Architecture Prototype, **Loop 3** = Detailed Design & Working Build, **Loop 4** = Final Coding, System Testing & Production Release.)*

### Detailed Walkthrough of the Four Quadrants

1. **Quadrant 1 -- Objective Setting (Planning):**
   - Identify specific goals for the current cycle, functional/non-functional requirements, alternative solutions (e.g., buy vs. build, SQL vs. NoSQL), and project constraints (cost, schedule, regulations).
2. **Quadrant 2 -- Risk Analysis & Mitigation (Prototyping):**
   - The defining signature of the Spiral Model! Identify every major technical, schedule, or financial risk in the alternatives. Build **prototypes**, simulations, or benchmarks to resolve uncertainties *before* writing expensive production code. If a risk is unsolvable, the project can be safely aborted early!
3. **Quadrant 3 -- Development & Testing (Engineering):**
   - Build and verify the next version of the product using appropriate engineering steps: architectural design, coding, integration, unit/system testing, and deployment of the working increment.
4. **Quadrant 4 -- Evaluation & Next-Phase Planning:**
   - The customer evaluates the output of the current spiral, gives concrete feedback, and approves budget/plans for the next spiral (or concludes the project if complete).

### Advantages vs. Disadvantages Table

| Advantages of the Spiral Model | Disadvantages of the Spiral Model |
|---|---|
| **1. Superior Risk Management:** High-risk flaws are spotted and resolved early via prototypes before huge money is sunk. | **1. Expensive to Operate:** Repeated prototyping, reviews, and risk assessments make it costly and uneconomical for small projects. |
| **2. Ideal for Large & Mission-Critical Systems:** Excels on complex aerospace, banking, defense, and enterprise systems with evolving requirements. | **2. Requires Specialized Risk Experts:** Success hinges heavily on experienced analysts who can accurately identify and quantify hidden risks. |
| **3. Strong Customer Involvement & Flexibility:** Stakeholders inspect working prototypes at the end of every loop and can add/adjust requirements safely. | **3. Complex Management & Unpredictable End Date:** Hard to pin down exact final cost/timeline upfront; poorly managed spirals can loop indefinitely. |
| **4. Early Working Software:** Early prototypes validate UI and core architecture long before final release. | **4. Heavy Documentation Overhead:** Intermediate risk logs, evaluation reports, and planning documents add overhead across loops. |

### Why This Works & Why Not

- **Why the Spiral Model beats Waterfall on high-risk projects:** Waterfall freezes all requirements on Day 1 and hides the working system until the very end — if an architectural assumption is wrong, you discover it after 100% of the budget is spent. Spiral exposes fatal risks in **Loop 1** when only 5% of the budget is spent!
- **Why you should NEVER use the Spiral Model for a small 3-week college website:** For a small, well-understood, low-risk app, spending half the budget on formal 4-quadrant risk analyses and multiple prototypes is massive overkill — simple **Agile/Scrum** or **Incremental** development finishes faster and cheaper!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (6 Marks)
1. **Crisp Introduction (1 Mark):** Define Spiral Model as a **risk-driven SDLC model** (introduced by **Barry Boehm**) combining **Waterfall** and **Iterative Prototyping**.
2. **Clean Labeled Diagram (2 Marks):** Draw the 2 perpendicular axes forming **4 clearly labeled quadrants** with a widening spiral starting from the center; explicitly note **Radius = Cumulative Cost** and **Angle = Progress**.
3. **Explain all 4 quadrants concisely (1.5 Marks)** in exact order (`Objectives -> Risk Analysis/Prototype -> Development/Testing -> Review/Next Planning`).
4. **List 3–4 Advantages and 3–4 Disadvantages (1.5 Marks)** in a clean comparison table or bullet lists!

### High-Yield Exam Traps
1. **Forgetting "Risk Analysis" as the #1 Defining Trait:** If you describe Spiral as "just loops of coding," you miss its defining hallmark! **Risk Management (Quadrant 2)** is what separates the Spiral Model from plain Iterative or Agile models.
2. **Recommending Spiral for Small/Low-Budget Projects:** Spiral is explicitly suited for **large, expensive, high-risk projects** — NEVER small/simple ones!
3. **Mislabeling the Axes:** Remember **Radial distance from center = Cumulative Cost**, **Angular movement = Progress through the 4 phases of each cycle**.
