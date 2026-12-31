---
id: egcb-2023-q2
title: Software Development Life Cycle (SDLC) Steps
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: SDLC Phases
category: previous-year
itemType: written
difficulty: easy
examSlug: egcb-sde-ict-2023
examInstitute: EGCB
examPost: Sub-Divisional Engineer (ICT)
examYear: 2023
examDate: "2023-01-28"
examAuthority: BUET
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  SDLC (Software Development Life Cycle) is the structured step-by-step process used to plan, design, build, test, deploy, and maintain reliable software on time and within budget.
  The 7 standard phases in order: Planning -> Requirement Analysis -> Design -> Implementation (Coding) -> Testing -> Deployment -> Maintenance.
memoryHook: "P-R-D-I-T-D-M: Plan, Requirements, Design, Implement, Test, Deploy, Maintain — just like building a house before moving in!"
tags:
  - sdlc
  - software-engineering
  - waterfall
  - agile
---

## Problem Statement

Write down the steps of the Software Development Life Cycle (SDLC).

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim wants to build a 4-story apartment building. If workers just start stacking bricks on day one without talking to Rahim or drawing plans, the stairs might hit the ceiling and the budget will run out halfway!

Instead, smart builders follow **7 disciplined steps in order**:
1. **Budget & Feasibility Check:** Decide if the land, money, and timeline actually make sense.
2. **Wish-List Interview:** Sit down with Rahim to list every exact room, bathroom, and balcony he needs.
3. **Architect's Blueprint:** Draw detailed floor plans, plumbing layouts, and electrical wiring before buying cement.
4. **Actual Construction:** Masons and electricians build the physical walls and pipes strictly following the blueprint.
5. **Safety Inspection:** Inspectors check every faucet, switch, and wall crack to catch defects before anyone moves in.
6. **Handing Over the Keys:** Residents move in and start living in the building.
7. **Ongoing Repairs & Upgrades:** Over the years, plumbers fix leaks, repaint walls, and add solar panels as needs evolve.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Budget & feasibility check | **1. Planning & Feasibility Study** |
| Writing down every room & feature Rahim wants | **2. Requirement Analysis (SRS Document)** |
| Architect's floor plan & wiring blueprint | **3. System & Software Design (HLD / LLD)** |
| Masons building the house from the blueprint | **4. Implementation (Coding)** |
| Safety inspection catching leaks & cracks | **5. Testing & Quality Assurance (QA)** |
| Handing over keys to live residents | **6. Deployment (Release to Production)** |
| Ongoing repairs & upgrades over the years | **7. Maintenance & Support** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```text
[1. Planning] -> [2. Requirements] -> [3. Design] -> [4. Coding] -> [5. Testing] -> [6. Deployment] -> [7. Maintenance]
      ^                                                                                                      |
      +----------------------------------- Feedback / Next Version Cycle ------------------------------------+
```

### The 7 Phases of SDLC
1. **Planning & Feasibility:** Define scope, timeline, cost estimate, and technical/economic/operational feasibility.
2. **Requirement Analysis:** Gather functional and non-functional requirements from stakeholders and produce the **SRS** (*Software Requirements Specification*).
3. **System Design:** Design architecture, database schema (ERD), UI mockups, and APIs (High-Level & Low-Level Design).
4. **Implementation (Coding):** Developers write clean, modular source code following the design specifications.
5. **Testing:** Execute unit, integration, system, and user acceptance testing (UAT) to uncover and fix defects.
6. **Deployment:** Release the verified system to production servers, migrate data, and train end users.
7. **Maintenance:** Fix post-release bugs (corrective), adapt to new OS/laws (adaptive), and add new features (perfective).

### Why This Works & Why Not
- **Why catching bugs in Requirements/Design saves massive money:** Fixing a misunderstood requirement during coding or after launch can cost **10x–100x more** than fixing a line in the SRS document.
- **Why Maintenance is the longest & costliest phase:** Software often runs for 5–15 years after launch — typically consuming **60%–80%** of total lifecycle cost!

## 4. Written Exam Blueprint & Common Traps

1. **Draw the 7-box flow** and write 1–2 crisp sentences for each step.
2. **Mention key deliverables:** Feasibility Report, **SRS**, Architecture/ERD, Source Code, Test Report, Production Release.
3. **Common Trap:** Confusing **SDLC** (the overall 7-step lifecycle) with a single methodology like **Waterfall** or **Agile** — Waterfall, Agile, Spiral, and V-Model are *models* for executing the SDLC!
