---
id: bricm-2024-q4
title: Software Development Life Cycle (SDLC) -- All 7 Steps Explained
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: SDLC Phases
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. SDLC (Software Development Life Cycle) is the structured step-by-step engineering workflow used to plan, design, build, test, deploy, and maintain high-quality software on time and within budget.\n2. The 7 standard phases in strict sequence are: (1) Planning & Feasibility, (2) Requirement Analysis (SRS), (3) System Design (HLD/LLD), (4) Implementation/Coding, (5) Testing & QA, (6) Deployment, and (7) Maintenance.\n3. Catching mistakes early (during Requirements or Design) is 10x to 100x cheaper than fixing them after Deployment."
memoryHook: "Building a house without wasting bricks: Plan budget -> Ask family needs -> Draw blueprints -> Lay bricks -> Inspect plumbing/wiring -> Hand over keys -> Repair & renovate for years."
version: 1
tags:
  - sdlc
  - software-engineering
  - srs
  - testing
  - maintenance
  - bricm
  - written
---

## Problem Statement

Write down the steps (phases) of the **Software Development Life Cycle (SDLC)** and briefly explain what happens in each step.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Why You Never Start Laying Bricks on Day One.**
Imagine your family decides to build a brand-new three-story home. If you hire masons on Day 1 and shout *"Just start stacking bricks!"*, chaos strikes immediately: the kitchen ends up with no water pipe, the budget runs dry halfway through the second floor, and the staircase blocks the front door.

**Scene 2: The 7 Sensible Stages of Building a Home.**
Smart builders follow seven orderly steps from dream to lived-in home:
1. **Budget & Land Check:** Can we afford this house on this plot of land within 12 months?
2. **Family Wish List:** Write down every room, window, bathroom, and power outlet everyone needs, and get everyone to sign the list.
3. **Architect's Blueprint:** Draw exact floor plans, pillar sizes, and plumbing/electrical diagrams before buying cement.
4. **Construction:** Masons, plumbers, and electricians follow the blueprint to build the actual house.
5. **Safety Inspection:** Turn on every tap, flip every breaker, and check for roof leaks before anyone moves in.
6. **Housewarming & Moving In:** Hand over the keys and move the furniture inside.
7. **Long-Term Upkeep:** Over the next ten years, repaint faded walls, fix worn hinges, and add an extra balcony when the family grows.

**Scene 3: The Same Discipline Builds Reliable Software.**
Software projects fail for the exact same reason poorly built houses fail: rushing into typing code before checking what users actually need and sketching a clean architecture.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 7 orderly stages from dream to upkeep | **SDLC (Software Development Life Cycle):** Structured engineering roadmap for building reliable software |
| Budget & land check | **Phase 1 -- Planning & Feasibility Study:** Checks technical, economic, legal, operational, and schedule feasibility |
| Signed family wish list | **Phase 2 -- Requirement Analysis:** Produces the **SRS (Software Requirements Specification)** document |
| Architect's floor plans & wiring diagrams | **Phase 3 -- System Design:** Produces **HLD** (architecture/database) and **LLD** (module/class details) |
| Masons and electricians building the house | **Phase 4 -- Implementation (Coding):** Developers write clean source code following the design |
| Checking every tap, lock, and breaker | **Phase 5 -- Testing & QA:** Runs Unit, Integration, System, and User Acceptance Testing (UAT) to catch bugs |
| Handing over keys and moving in | **Phase 6 -- Deployment (Release):** Installs the software into production for live users |
| Repainting, repairing leaks, adding rooms later | **Phase 7 -- Maintenance:** Fixes post-release bugs, applies security patches, and adds new features |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### End-to-End SDLC Flow Diagram

```text
+--------------------+    +----------------------+    +------------------+
| 1. Planning &      | -> | 2. Requirement       | -> | 3. System Design |
|    Feasibility     |    |    Analysis (SRS)    |    |    (HLD & LLD)   |
+--------------------+    +----------------------+    +------------------+
                                                               |
                                                               v
+--------------------+    +----------------------+    +------------------+
| 6. Deployment      | <- | 5. Testing & QA      | <- | 4. Coding /      |
|    (Go-Live)       |    |    (Unit/Int/Sys/UAT)|    |    Implementation|
+--------------------+    +----------------------+    +------------------+
          |
          v
+--------------------+
| 7. Maintenance &   | --(Feedback for next version)--> [Back to Phase 1]
|    Evolution       |
+--------------------+
```

### Detailed Step-by-Step Breakdown

| Step | SDLC Phase | Core Activities | Key Output Artifact |
|---|---|---|---|
| **1** | **Planning & Feasibility Study** | Define project scope, estimate cost/timeline, allocate team, and verify feasibility (**TELOS**: Technical, Economic, Legal, Operational, Schedule). | Project Plan & Feasibility Report |
| **2** | **Requirement Analysis** | Interview stakeholders/users to capture **functional** (what the system must do) and **non-functional** (speed, security, uptime) requirements. | **SRS** (Software Requirements Specification) |
| **3** | **System Design** | Convert SRS into technical blueprints: **High-Level Design (HLD)** for system architecture, UI wireframes, and ER/database schemas; **Low-Level Design (LLD)** for module logic and APIs. | **SDD** (Software Design Document) |
| **4** | **Implementation (Coding)** | Programmers write source code in chosen languages/frameworks following coding standards and version control (e.g., Git). Usually the longest single build phase. | Working Source Code & Builds |
| **5** | **Testing & Quality Assurance** | Verify the built software against the SRS using **Unit**, **Integration**, **System**, **Performance**, **Security**, and **User Acceptance Testing (UAT)**. Log and fix defects. | Test Reports & Verified Release Candidate |
| **6** | **Deployment (Release)** | Release the approved software to the production environment (via Big-Bang, Phased, Canary, or Blue-Green rollout) and train end users. | Live Production System & User Manuals |
| **7** | **Maintenance** | Keep the live system healthy over its lifespan via **Corrective** (bug fixes), **Adaptive** (OS/cloud updates), **Perfective** (new features/speedups), and **Preventive** (refactoring) work. | Patches, Updates & Next Versions |

### Concrete Mini-Walkthrough: University Result Portal

1. **Planning:** Verify budget (5 lakh BDT) and 4-month deadline before semester exams.
2. **Requirements:** Teachers upload marks; students view GPA securely; portal handles 10,000 simultaneous logins on result day.
3. **Design:** Design relational tables (`Students`, `Courses`, `Grades`), REST APIs, and cached read replicas.
4. **Coding:** Implement backend APIs, database queries, and responsive web pages.
5. **Testing:** Run unit tests on GPA math, security tests against SQL injection, and load tests for 10,000 concurrent users.
6. **Deployment:** Launch on university cloud servers with a staged pilot for one department first.
7. **Maintenance:** Patch a PDF transcript font glitch and later add mobile SMS result alerts.

### Why This Works & Why Not

- **Why skipping Requirements & Design to "code faster" backfires:** Industry studies consistently show that fixing a misunderstood requirement during **Design** costs a few minutes on paper, whereas fixing that exact same mistake after **Deployment** can cost **10x to 100x** more in rewritten code, database migrations, and lost user trust.
- **Why SDLC is NOT the same as a single process model:** SDLC defines *what* stages every software product goes through. **SDLC Models** (Waterfall, Iterative, Incremental, Spiral, Agile/Scrum, V-Model) define *how* and in what rhythm you move through those 7 stages!
- **Why Maintenance is often the costliest phase:** Software lives in production for years while hardware, laws, security threats, and business needs keep changing — maintenance routinely accounts for **60%–70%** of total lifetime software cost.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Define SDLC** clearly in 2 lines (structured process from concept to retirement).
2. **Draw the 7-phase cyclic diagram** (showing Maintenance feeding back into Planning for future iterations).
3. **List all 7 phases in strict logical order**, writing 2–3 crisp lines plus the **key deliverable** (`SRS`, `SDD`, `Source Code`, `Test Report`, etc.) for each phase.
4. **Mention common SDLC models** in 1 closing line (Waterfall, Agile, Spiral, V-Model, Iterative) for bonus polish.

### High-Yield Exam Traps
1. **Stopping at Deployment:** Many students forget **Phase 7 (Maintenance)**! Maintenance is mandatory and is actually the longest, costliest phase of real software.
2. **Confusing SDLC Steps with Agile Ceremonies:** Stand-ups and Sprints are Agile practices; the universal SDLC steps are Planning -> Analysis -> Design -> Coding -> Testing -> Deployment -> Maintenance.
3. **Mixing Up Requirement Analysis vs. System Design:** **Analysis** answers **"WHAT"** the system must do (from the user's view -> SRS); **Design** answers **"HOW"** engineers will build it (architecture, database tables, classes -> SDD).
