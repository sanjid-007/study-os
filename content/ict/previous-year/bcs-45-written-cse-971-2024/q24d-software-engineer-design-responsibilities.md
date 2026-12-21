---
id: bcs45-cse-q24d
title: Responsibilities of a Software Engineer in Software Design
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Design & SDLC Responsibilities
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 27
hasErrata: false
inMistakeVault: false
quickSummary: "1. Software design translates requirements (SRS) into an actionable blueprint (SDD) covering System Architecture, Data/Database Schema, Interface/UI-UX, and Modular Component Design.\n2. Core engineering responsibilities span Requirements Analysis, High-Level Architecture (high cohesion, low coupling, patterns), Database Design, UI/UX & API Contracts, Detailed Component Design, Security/Scalability, Testability, Documentation/Version Control, and Deployment/Maintenance collaboration.\n3. Disciplined upfront design dramatically lowers long-term maintenance cost by keeping modules independent, secure, and easy to evolve."
memoryHook: "Like a Chief Hospital Architect before stacking bricks: gather room needs (Requirements), split independent wings (Architecture -- High Cohesion, Low Coupling), design the records vault (Database), plan corridors (UI/APIs), embed fire exits (Security/Quality), inspect floors (Testing), and maintain clean blueprints (Documentation & Collaboration)."
version: 2
tags:
  - software-engineering
  - software-design
  - sdlc
  - architecture
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write the **responsibilities of a software engineer** to design a software.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a city hires a **Chief Architect** to design a brand-new **10-story community hospital**. Pause and ask: what happens if the builders skip design completely and yell on Day 1, *"Just start stacking bricks right now -- we'll figure out where the elevators, water pipes, and emergency room belong later!"*? Within two months, hallways turn out too narrow for stretchers, a burst pipe in the cafeteria floods the operating theater below, there is nowhere to store patient files, and fixing one cracked wall forces tearing down three whole floors!

To prevent that catastrophe, a great **Chief Architect** shoulders a clear chain of responsibilities before and throughout construction:

**Scene 1 -- Listening Before Drawing:**
First, the architect sits down with doctors, nurses, hospital directors, and patients to write an exact, crystal-clear checklist of what the building must accomplish (how many ICU beds, how fast elevators must move, how many visitors arrive at rush hour, and what city safety laws apply) -- catching vague wishes and impossible budget conflicts on paper while changes cost pennies!

**Scene 2 -- Drawing the Master Floorplan & Records Vault:**
Next, the architect divides the huge hospital into clean, purposeful wings: every surgical room belongs neatly inside the Surgery Wing, every kitchen appliance belongs inside the Dietary Wing, and each wing has **independent water and electrical shutoff valves** so fixing a leak in the cafeteria never shuts down the emergency ward! Downstairs, the architect designs an organized, fireproof **central records vault** so every patient's chart is stored once in one exact drawer with zero messy duplicate folders.

**Scene 3 -- Crafting Corridors, Room Details & Built-In Safety:**
Then the architect plans smooth ramps, wide doorways, clear signs, and clean ambulance drop-off bays so visitors and ambulances flow effortlessly without confusion. Inside each wing, detailed room drawings specify exact beam thickness, pipe sizes, and light switches so builders never have to guess. Crucially, the architect bakes **fire exits, backup generators, wheelchair ramps, and locked medicine cabinets** right into the Day-1 drawings -- because trying to saw a fire escape into solid concrete *after* opening day is a nightmare!

**Scene 4 -- Inspecting, Documenting & Supporting Years of Upkeep:**
Finally, the architect designs every floor so safety inspectors can test plumbing and wiring easily before opening, keeps an **up-to-date master blueprint binder and change log** tracking every revision, and coordinates daily with builders, electricians, and hospital staff -- not only until ribbon-cutting day, but for years afterward whenever new wings are added or old pipes need repair!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Sitting with doctors/patients to write an exact room & speed checklist | **Requirements Analysis & SRS** -- clarifies Functional & Non-Functional Requirements before design |
| Grouping related rooms cleanly in one wing | **High Cohesion** -- every module performs one tightly focused responsibility |
| Independent shutoff valves so one wing's leak never floods another | **Low Coupling** -- minimal inter-module dependency so changes stay localized |
| Master floorplan dividing the hospital into cooperating wings | **High-Level / Architectural Design** -- chooses architecture styles (MVC, Microservices, Layered) & patterns |
| Fireproof central records vault storing each chart cleanly once | **Database & Data Model Design** -- ER diagrams, relational schemas, normalization (3NF/BCNF), indexing |
| Wide doorways, clear signage, and smooth ambulance drop-off bays | **UI/UX & External Interface (API) Design** -- wireframes, usability, REST/GraphQL API contracts |
| Room-by-room beam, pipe, and switch specifications | **Detailed (Low-Level) Component Design** -- class diagrams, algorithms, data structures, SOLID principles |
| Building fire exits, backup power, and locked cabinets in on Day 1 | **Non-Functional & Security-by-Design** -- auth/RBAC, encryption, scalability, fault tolerance |
| Designing rooms for easy floor-by-floor safety inspection | **Design for Testability & QA Planning** -- dependency injection, Unit/Integration/System test plans |
| Up-to-date master blueprint binder & revision log | **Software Design Document (SDD), ADRs & Version Control (Git)** |
| Working with builders and staff through opening day & renovations | **Cross-Functional Collaboration, CI/CD Deployment & Software Maintenance** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Software Design Lifecycle Blueprint

```text
[ Stakeholder Needs & Feasibility ]
                 |
                 v
   [ SRS: Software Requirements Specification ("WHAT") ]
                 |
                 v
+---------------------------------------------------------------+
|          CORE SOFTWARE DESIGN RESPONSIBILITIES ("HOW")          |
|  1. Requirements Analysis & Constraint Clarification          |
|  2. High-Level System Architecture (Cohesion/Coupling/Style)  |
|  3. Database & Data Architecture Design (ER, Normalization)   |
|  4. UI/UX & External Interface / API Contract Design          |
|  5. Detailed Component Design (UML, Algorithms, SOLID)        |
|  6. Non-Functional Quality & Security-by-Design               |
|  7. Design for Testability, Code Reviews & QA Alignment       |
|  8. Technical Documentation (SDD/ADRs) & Version Control      |
|  9. Deployment Readiness, Maintenance & Team Collaboration    |
+---------------------------------------------------------------+
                 |
                 v
   [ SDD: Software Design Document ] -> Coding -> Testing -> Maintenance
```

### Detailed Responsibilities of a Software Engineer in Software Design

#### 1. Requirements Analysis & Specification
- Engage stakeholders, domain experts, and end users to gather, analyze, and validate **Functional Requirements** (what features the system must execute) and **Non-Functional Requirements** (latency, throughput, availability, security, compliance).
- Resolve ambiguities, uncover edge cases, assess technical feasibility, and refine inputs into a crisp **SRS (Software Requirements Specification)** and Use-Case models.

#### 2. High-Level System & Architectural Design
- Partition the software into cohesive **subsystems, layers, and modules** governed by the golden design principle: **High Cohesion** (elements inside a module serve one unified task) and **Low Coupling** (modules interact only through slim, clean interfaces).
- Select the appropriate **architectural pattern** (Layered/N-Tier, MVC, Client-Server, Microservices, Event-Driven) and reusable **design patterns** (Factory, Strategy, Observer, Singleton, Repository) aligned with team size, scale, and budget.

#### 3. Database & Data Architecture Design
- Model core business entities, attributes, cardinalities, and integrity constraints using **ER/EER diagrams** and **Relational Schemas**.
- Apply **Normalization** (typically 3NF/BCNF) to prevent update/insertion/deletion anomalies, plan strategic **indexing, partitioning, caching, and backup/recovery** policies, and choose relational vs. NoSQL stores intentionally.

#### 4. Interface & UI/UX Design
- Define clear, versioned **external API contracts** (REST, GraphQL, gRPC, message schemas, error codes, rate limits) so frontend, backend, and third-party services integrate without friction.
- Partner with UI/UX designers on **wireframes, prototypes, responsive layouts, accessibility (WCAG), and intuitive error feedback** so end users can complete workflows smoothly.

#### 5. Detailed (Low-Level) Component Design & Engineering Standards
- Translate architectural modules into concrete **classes, data structures, algorithms, and state machines** (documented with UML Class, Sequence, and Activity diagrams).
- Enforce **SOLID design principles**, modular abstraction, clean error handling, and consistent coding conventions to keep implementation readable and bug-resistant.

#### 6. Non-Functional Engineering (Security, Performance & Reliability)
- Embed **Security-by-Design** from the start: strong authentication, Role-Based Access Control (RBAC), input sanitization, least privilege, and encryption both in transit (TLS) and at rest.
- Engineer for **scalability, fault tolerance, graceful degradation, and observability** (structured logging, metrics, health checks).

#### 7. Design for Testability & Quality Assurance
- Structure modules with **loose coupling and dependency injection** so components can be isolated and verified via automated **Unit, Integration, System, Performance, and Acceptance tests**.
- Conduct design peer reviews and threat modeling to catch architectural defects *before* a single line of production code is written.

#### 8. Technical Documentation & Version Control
- Author and maintain the **Software Design Document (SDD)**, Architecture Decision Records (ADRs), ER diagrams, API documentation, and operational runbooks.
- Establish disciplined **Version Control (Git)** workflows (branching strategy, code review gates, semantic versioning) so design and implementation stay traceable.

#### 9. Deployment Readiness, Maintenance & Cross-Functional Collaboration
- Collaborate with QA, DevOps, product managers, and security engineers on CI/CD pipelines, configuration management, rollback plans, and zero-downtime deployment.
- Design for the longest phase of the SDLC -- **Maintenance** (Corrective bug fixes, Adaptive OS/API upgrades, Perfective enhancements, Preventive refactoring) -- while clearly communicating trade-offs, timelines, and technical risks to stakeholders.

### Why This Works & Why Not Other Approaches

- **Why Structured Software Design Beats "Code-and-Fix" Hacking:**
  - Industry defect-cost studies consistently show that fixing a flaw during **Design** costs roughly **1x-5x**, whereas fixing that exact same structural flaw after **Production Release** costs **50x-100x** due to data migrations, broken APIs, and cascading regressions.
  - Because **60%-80% of total software lifecycle cost occurs during Maintenance**, investing upfront in **High Cohesion, Low Coupling, clean schemas, and clear SDD documentation** saves far more time than rushing straight into unstructured code!
- **Why NOT Over-Engineering ("Big Design Up Front" Paralysis):**
  - Conversely, spending 12 months writing a 500-page rigid design document before testing a single real user assumption also fails when market requirements evolve! Good software engineers practice **right-sized, iterative architectural design** -- locking down hard-to-change structural pillars (data model, security, boundaries) early while keeping internal details modular enough to evolve cleanly.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Open with a 2-line definition of **Software Design** (translating *what* in the SRS into *how* in the SDD).
  2. Sketch the compact **`SRS -> Software Design Responsibilities -> SDD -> Build/Test/Maintain`** flow box.
  3. Present **8 to 9 numbered, bolded responsibilities** in natural SDLC order: *Requirements Analysis -> Architectural Design (High Cohesion & Low Coupling) -> Database Design -> UI/UX & API Design -> Detailed Component Design -> Security & Scalability -> Testability -> Documentation & Version Control -> Deployment/Maintenance & Collaboration*.
- **Common Trap 1 (Swapping Cohesion and Coupling):** Good design ALWAYS maximizes **Cohesion** (HIGH cohesion inside a module) and minimizes **Coupling** (LOW coupling between modules) -- never accidentally write "low cohesion, high coupling"!
- **Common Trap 2 (Confusing SRS vs. SDD):** Requirements Analysis outputs the **SRS (Software Requirements Specification)** (*what* the software must do); Software Design outputs the **SDD (Software Design Document)** (*how* the software is structured and built).
- **Common Trap 3 (Listing Only "Write Code"):** Software design is **much broader than coding** -- omitting Architecture, Database Design, Security, Testability, and Documentation costs heavy marks on a BCS written question.
