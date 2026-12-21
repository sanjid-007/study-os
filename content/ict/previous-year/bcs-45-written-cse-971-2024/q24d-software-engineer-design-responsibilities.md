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
quickSummary: "1. Software design translates requirements (SRS) into an actionable blueprint covering Architecture, Data/Database Schema, Interface/UI-UX, and Modular Component Design.\n2. Core engineering responsibilities span the full design-to-delivery arc: Requirements Analysis, High-Level Architecture (high cohesion, low coupling, patterns), Database Design, UI/UX & API Design, Security/Scalability planning, Coding & Testing alignment, Documentation, and Cross-Functional Collaboration.\n3. Good software design minimizes future maintenance cost by keeping modules independent, testable, and easy to evolve."
memoryHook: "A software engineer designing software acts like a Chief Building Architect -- gather requirements (R), draw structural architecture (A), plan storage/DB (D), craft UI/APIs (I), bake in security & tests (S), and document/collaborate (D) before laying bricks."
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Imagine constructing a **10-story hospital building**. You would never tell masons on Day 1, *"Start stacking bricks and we'll figure out where the elevators and ICU go later!"*

Instead, the **Chief Architect (Software Engineer)** has clear design responsibilities before and during construction:
- Interview doctors and patients to list every room needed (**Requirements Analysis**).
- Decide the structural skeleton, pillars, and floor layout so one room's plumbing leak doesn't flood the whole hospital (**System Architecture -- High Cohesion, Low Coupling**).
- Design the basement vault and filing cabinets for medical records (**Database Design**).
- Plan wide corridors, ramps, and clear signage (**UI/UX & Interface Design**).
- Embed fire exits and access badges into the blueprint from Day 1 (**Security & Non-Functional Quality**).
- Hand clear blueprints to builders, inspect quality at every floor, and keep updated floorplans for future repairs (**Documentation, Testing, Maintenance & Collaboration**).

## Software Design Workflow Overview

```text
[Requirements / SRS]
         |
         v
+-------------------------------------------------------------+
|                 SOFTWARE DESIGN RESPONSIBILITIES              |
|  1. Requirements Analysis & Feasibility                     |
|  2. High-Level Architecture (Modules, Patterns, Coupling)   |
|  3. Database & Data Model Design (ER, Normalization)        |
|  4. Interface & UI/UX Design (APIs, Wireframes, Usability)  |
|  5. Component / Detailed Design & Clean Coding Standards    |
|  6. Quality Attributes (Security, Performance, Scalability) |
|  7. Testability, Documentation & Version Control            |
|  8. Deployment Readiness, Maintenance & Team Collaboration  |
+-------------------------------------------------------------+
         |
         v
[Implementation -> Verification/Testing -> Deployment -> Maintenance]
```

## Core Responsibilities of a Software Engineer in Software Design

### 1. Requirements Analysis & Specification
- Collaborate with stakeholders, product managers, and end users to clarify both **functional requirements** (what the system must do) and **non-functional requirements** (performance, reliability, availability, security, compliance).
- Translate ambiguous business goals into unambiguous **SRS (Software Requirements Specification)**, user stories, and use-case models, identifying constraints and edge cases early.

### 2. System & Architectural Design
- Define the overall blueprint of the software: divide the system into well-scoped **subsystems, modules, and services** following **High Cohesion** (each module does one focused job) and **Low Coupling** (minimal inter-module dependency).
- Choose appropriate **architectural styles** (Layered/MVC, Microservices, Event-Driven, Client-Server) and **design patterns** (Singleton, Factory, Observer, Strategy) that fit scale and budget.

### 3. Database & Data Architecture Design
- Model domain entities, relationships, keys, and constraints (**ER/EER diagrams** and **relational schemas**).
- Apply **normalization** (typically up to 3NF/BCNF) or intentional denormalization/indexing strategies to balance data integrity, query speed, backup, and storage efficiency.

### 4. Interface & UI/UX Design
- Design **external interfaces** (clean REST/GraphQL APIs, third-party integrations, hardware protocols) with explicit contracts, versioning, and error handling.
- Collaborate with UX designers on **user interfaces** (wireframes, prototypes, responsive layouts, accessibility) so workflows are intuitive and error-resistant.

### 5. Detailed Component Design & Clean Coding
- Specify internal algorithms, data structures, class hierarchies, and state transitions for each module (UML Class, Sequence, and Activity diagrams).
- Write clean, readable, maintainable code adhering to SOLID principles, coding conventions, and peer code reviews.

### 6. Non-Functional Engineering (Security, Performance & Reliability)
- Bake **Security-by-Design** into the architecture: authentication, role-based authorization (RBAC), input validation, encryption in transit/at rest, and least-privilege access.
- Plan for **scalability, fault tolerance, caching, and graceful error recovery** before code reaches production.

### 7. Testing Strategy & Quality Assurance
- Design components to be **testable** (dependency injection, clear module boundaries) and plan comprehensive **Unit, Integration, System, and Acceptance tests**.
- Participate in design reviews, static analysis, and defect root-cause analysis.

### 8. Documentation & Version Control
- Produce and maintain clear technical artifacts: **Software Design Document (SDD)**, Architecture Decision Records (ADRs), API docs, database schemas, and user manuals.
- Enforce disciplined **Version Control (Git)** workflows (branching, pull requests, semantic releases) for traceability and team coordination.

### 9. Deployment, Maintenance & Cross-Functional Collaboration
- Coordinate with DevOps/infrastructure engineers on CI/CD pipelines, environment configuration, monitoring, logging, and zero-downtime rollouts.
- Support ongoing **maintenance** (corrective bug fixes, adaptive OS/API updates, perfective optimizations, preventive refactoring) while communicating progress, trade-offs, and technical risks clearly to technical and non-technical stakeholders.

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** Group responsibilities into **8-10 clear, bolded bullet headings** following the natural SDLC order: *Requirements -> Architecture -> Database -> UI/UX & APIs -> Security/Quality -> Coding & Testing -> Documentation & Version Control -> Deployment/Maintenance & Collaboration*. Add a 1-line mention of **High Cohesion & Low Coupling** -- examiners love seeing those exact design metrics!
- **MCQ Trap 1 (Cohesion vs. Coupling):** Good software design ALWAYS aims for **HIGH Cohesion** (elements inside a module belong closely together) and **LOW Coupling** (modules depend on each other as little as possible) -- never swap them!
- **MCQ Trap 2 (SRS vs. SDD):** The output of Requirements Analysis is the **SRS (Software Requirements Specification)** ("*what* the system does"); the output of Software Design is the **SDD (Software Design Document)** ("*how* the system is built").
- **MCQ Trap 3 (Architectural vs. Detailed Design):** Architectural (High-Level) Design defines components and their interactions; Detailed (Low-Level) Design defines internal data structures and algorithms inside each component.
