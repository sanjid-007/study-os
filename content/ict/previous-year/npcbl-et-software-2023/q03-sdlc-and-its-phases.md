---
id: npcbl-2023-q3
title: Software Development Life Cycle (SDLC) and Its Phases
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Process Models & SDLC
itemType: written
category: previous-year
difficulty: easy
examSlug: npcbl-et-software-2023
examInstitute: NPCBL
examPost: Executive Trainee (Software)
examYear: 2023
examDate: "2023-05-26"
examAuthority: IBA
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. SDLC (Software Development Life Cycle) is a structured, step-by-step framework for planning, building, testing, deploying, and maintaining reliable software on time and within budget.\n2. Its 7 standard phases in order are: (1) Planning & Feasibility, (2) Requirement Analysis (SRS), (3) System Design (HLD/LLD), (4) Implementation (Coding), (5) Testing & QA, (6) Deployment, and (7) Maintenance.\n3. Catching mistakes in early phases (Requirements/Design) is exponentially cheaper than fixing them after Deployment; popular SDLC models include Waterfall, Iterative, Spiral, V-Model, and Agile."
memoryHook: "Remember the 7 SDLC phases with 'P-R-D-I-T-D-M' — Plan, Requirements, Design, Implement, Test, Deploy, Maintain (just like building and running a real house!)"
tags:
  - sdlc
  - software-engineering
  - srs
  - software-lifecycle
  - npcbl
  - iba
  - written
---

## Problem Statement

What is the **Software Development Life Cycle (SDLC)**? Briefly explain each of its phases.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why You Never Start Laying Bricks on Day One:** Imagine a family decides to build a 4-story apartment building in Dhaka. If workers showed up on Day 1 and immediately started piling bricks without checking the budget, soil, or floor plan, the building would end up with missing staircases, crooked plumbing, and triple the cost!

**Scene 2 -- The Seven Disciplined Stages of Construction:** Instead, a professional construction team follows seven orderly stages:
1. **Planning & Feasibility:** Check the budget, land permissions, and timeline—is this building even practical?
2. **Requirement Gathering:** Sit down with the family and write a signed checklist of every room, bathroom, balcony, and lift they need.
3. **Architectural Design:** Draw detailed blueprints—both the overall building layout and exact wiring/plumbing schematics.
4. **Construction (Building):** Masons, electricians, and plumbers actually build the structure following the blueprint.
5. **Inspection & Safety Testing:** Test every tap, electrical breaker, and load-bearing beam before anyone moves in.
6. **Handover (Move-In):** Hand over the keys and let the family move in smoothly.
7. **Upkeep & Renovation:** Over the next 10 years, fix leaks, repaint walls, and add solar panels as the family's needs grow.

Software engineering works the exact same way—only instead of bricks and mortar, we build code!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Checking budget, land, and timeline first | **Phase 1: Planning & Feasibility Study** (Technical, Economic, Operational, Schedule). |
| Signed checklist of every room the family wants | **Phase 2: Requirement Analysis** -> produces the **SRS (Software Requirements Specification)**. |
| Overall floor plan + detailed wiring schematics | **Phase 3: System Design** -> produces **HLD** (High-Level Architecture) & **LLD** (Detailed/DB/Class Design). |
| Masons & electricians constructing from blueprints | **Phase 4: Implementation (Coding)** — writing source code & unit checks. |
| Inspecting taps, wiring, and safety before move-in | **Phase 5: Testing & QA** — Unit, Integration, System, and User Acceptance Testing (**UAT**). |
| Handing over the keys for move-in | **Phase 6: Deployment / Release** — shipping to production servers & training users. |
| Fixing leaks & adding solar panels over 10 years | **Phase 7: Maintenance & Evolution** — Corrective, Adaptive, Perfective, and Preventive updates. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition
The **Software Development Life Cycle (SDLC)** is a systematic, disciplined process used by software teams to design, develop, test, deploy, and maintain high-quality software that meets customer expectations within schedule and budget constraints.

### SDLC Phase Flow Diagram

```text
[1. Planning & Feasibility]
            |
            v
[2. Requirement Analysis (SRS)]
            |
            v
[3. System Design (HLD & LLD)]
            |
            v
[4. Implementation / Coding]
            |
            v
[5. Testing & Quality Assurance]
            |
            v
[6. Deployment / Release]
            |
            v
[7. Maintenance & Evolution]  ---> (Feedback loop for next version!)
```

### Breakdown of the 7 Standard Phases

| Phase | Core Activities | Key Deliverable / Artifact |
|---|---|---|
| **1. Planning & Feasibility** | Define project scope, estimate cost/timeline, assess risks and feasibility (Technical, Economic, Legal, Operational, Schedule — **TELOS**). | Feasibility Report & Project Plan |
| **2. Requirement Analysis** | Gather functional and non-functional requirements from stakeholders, resolve ambiguities, and freeze specifications. | **SRS** (Software Requirements Specification) |
| **3. System Design** | Translate SRS into system architecture (**HLD**: modules, tech stack, DB schema, APIs) and component specs (**LLD**: algorithms, class diagrams, UI wireframes). | **SDS / SDD** (Design Document) |
| **4. Implementation (Coding)** | Developers write clean, modular source code following coding standards, version control (Git), and code reviews. | Source Code & Build Artifacts |
| **5. Testing & QA** | Verify and validate software against SRS via Unit, Integration, System, Performance, Security, and User Acceptance Testing (**UAT**). | Test Plan, Bug Reports & QA Sign-off |
| **6. Deployment (Release)** | Install and configure software in production (phased, blue-green, canary, or big-bang rollout), migrate data, and train end users. | Live Production System & User Manuals |
| **7. Maintenance** | Monitor live system, fix production bugs (**Corrective**), adapt to new OS/laws (**Adaptive**), add features/speed (**Perfective**), and refactor (**Preventive**). | Patches, Updates & New Releases |

### Why This Works & Why Not

- **Why skipping early SDLC phases is disastrously expensive:** Software engineering studies consistently show that fixing a misunderstood requirement during **Phase 2 (Analysis)** costs `1x`, during **Coding** costs `10x`, and after **Deployment** in production costs `50x–100x`!
- **Why SDLC is NOT the same thing as Waterfall:** SDLC defines the **universal lifecycle phases** every software product goes through. **Process models** (Waterfall, Iterative, Spiral, V-Model, **Agile/Scrum**) decide *how* you walk through those phases—sequentially once (Waterfall, best for stable fixed requirements) or in rapid 2-week repeating sprints (Agile, best when user requirements evolve rapidly).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp 2-line definition of **SDLC**.
2. Draw the vertical or circular **7-phase block diagram** (`Planning -> Requirements -> Design -> Coding -> Testing -> Deployment -> Maintenance`).
3. Write 2–3 focused lines per phase naming the key artifact (**SRS** in Analysis, **HLD/LLD** in Design, **UAT** in Testing, **4 maintenance types** in Maintenance).
4. Close with 1 sentence naming common SDLC models (**Waterfall, V-Model, Spiral, Agile**).

### High-Yield Exam Traps
1. **Treating Coding as the Longest/Most Expensive Phase:** In real-world software systems, **Maintenance** (not Coding!) typically consumes **60%–70%** of the total lifetime cost!
2. **Omitting the Maintenance Phase:** Many students stop at Deployment—always include **Maintenance** as the final ongoing phase.
3. **Confusing SDLC with Agile/Waterfall:** SDLC is the overarching lifecycle framework; Waterfall and Agile are specific *models* for executing the SDLC.
