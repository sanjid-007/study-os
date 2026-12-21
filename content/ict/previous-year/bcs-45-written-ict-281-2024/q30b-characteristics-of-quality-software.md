---
id: bcs45-ict281-q30b
title: Essential Characteristics of Quality Software
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Quality Attributes (ISO/IEC 25010)
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 20
hasErrata: false
inMistakeVault: false
quickSummary: "1. Quality software is structured around three classic engineering pillars: Operational (daily runtime value: Functionality/Correctness, Reliability, Usability, Efficiency, Security), Transitional (moving across environments: Portability, Interoperability, Reusability, Adaptability), and Maintenance (long-term evolution: Maintainability, Modularity, Flexibility, Testability, Scalability).\n2. These three pillars map directly to the ISO/IEC 25010 international software product quality standard.\n3. Strong architecture relies on High Cohesion + Low Coupling to sustain Maintainability, Testability, and Reusability while balancing natural trade-offs like Security vs. Efficiency."
memoryHook: "A great passenger bus proves itself in three chapters: smooth safe daily runs (Operational), crossing into new highway systems smoothly (Transitional), and quick isolated belt swaps at the workshop (Maintenance)."
version: 2
tags:
  - software-engineering
  - software-quality
  - iso-25010
  - maintainability
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What are the **essential characteristics of good (quality) software**? Discuss the key attributes under each category.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Daily Runs on the Highway:** Imagine a family transport company buying a new long-distance passenger bus. They quickly learn that a great bus is never judged merely by whether the engine turns on in the showroom -- it must prove itself across three chapters of its life. First comes daily driving: its brakes and speedometer must work accurately; its engine must run week after week without stalling halfway up a bridge; the dashboard controls must feel intuitive to any driver; it must burn fuel economically; and sturdy seatbelts and emergency exits must keep every passenger safe.

**Scene 2 -- Crossing Onto New Roads and Stations:** Next year, the company expands onto steeper regional routes with different fuel standards and ticket depots. Can the bus run smoothly on new highways without a costly rebuild? Can its luggage racks and boarding doors align cleanly with standard terminal platforms? And can its seats, mirrors, and headlights be reused directly on the company's future buses instead of ordering custom one-off pieces every time?

**Scene 3 -- Years of Workshop Servicing:** Finally, every hard-working bus wears down and faces heavier holiday crowds. When a strange rattle starts, a well-engineered bus lets mechanics locate the worn part fast, swap a single belt without dismantling the entire engine, add extra cargo bays cleanly, and carry growing passenger loads without buckling. A flashy bus that runs fine on day one yet forces mechanics to rip out the entire frame just to change one fan belt will soon bankrupt its owner.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Accurate brakes & speedometer doing the promised job | **Functionality / Correctness** -- fulfills stated functional requirements accurately without logic defects. |
| Running week after week without stalling mid-bridge | **Reliability** -- operates consistently without crashes or data loss under specified conditions. |
| Clear, intuitive dashboard controls for any driver | **Usability** -- easy to learn, operate, and navigate with minimal training or user error. |
| Economical fuel consumption while keeping highway speed | **Efficiency (Performance)** -- delivers fast response while using CPU, RAM, disk, and bandwidth frugally. |
| Seatbelts, locks, and emergency exits protecting travelers | **Security & Safety** -- safeguards confidentiality, integrity, and availability against misuse or attack. |
| Driving smoothly on new highways & fuel types | **Portability** -- moves across OSes, hardware, or cloud environments with minimal modification. |
| Boarding doors & racks fitting standard terminal platforms | **Interoperability** -- exchanges data cleanly with external systems using open APIs and standards. |
| Sharing seats, mirrors, and headlights across future buses | **Reusability** -- well-decoupled components can be reused in other projects without rewriting. |
| Fast fault diagnosis, isolated belt swaps & growing crowds | **Maintenance Pillar** -- **Testability**, **Modularity**, **Maintainability**, **Flexibility**, and **Scalability**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

Software engineering classifies essential software quality characteristics into **three foundational pillars**, closely aligned with the international **ISO/IEC 25010** software product quality standard (Functional Suitability, Performance Efficiency, Compatibility, Usability, Reliability, Security, Maintainability, Portability).

```text
                       +----------------------------+
                       |  QUALITY SOFTWARE ATTRIBUTES |
                       +-------------+--------------+
                                     |
          +--------------------------+--------------------------+
          |                          |                          |
          v                          v                          v
  [1. OPERATIONAL]           [2. TRANSITIONAL]         [3. MAINTENANCE]
  Live daily value           Cross-platform agility    Long-term evolution
  - Functionality            - Portability             - Maintainability
  - Reliability              - Interoperability        - Modularity
  - Usability                - Reusability             - Flexibility
  - Efficiency               - Adaptability            - Testability
  - Security & Safety                                  - Scalability
```

### Pillar 1: Operational Characteristics *(How well the software performs in daily live use)*
1. **Functionality (Correctness):** Accurately satisfies every specified functional requirement and business rule without logical errors.
2. **Reliability:** Performs consistently and predictably over time without unexpected crashes, hangs, or silent data corruption; recovers gracefully from faults.
3. **Usability:** Offers an intuitive, accessible, consistent user interface that reduces learning curve, cognitive load, and user input mistakes.
4. **Efficiency (Performance):** Achieves low latency and high throughput while making economical use of CPU cycles, memory, storage, and network bandwidth.
5. **Security & Safety:** Enforces authentication, authorization, encryption, and input validation to protect against unauthorized access, tampering, or service disruption.

### Pillar 2: Transitional Characteristics *(How smoothly the software moves and integrates across ecosystems)*
1. **Portability:** Can be migrated across operating systems (Linux/Windows/macOS), browsers, devices, or cloud providers with minimal code changes.
2. **Interoperability:** Communicates and exchanges structured data effortlessly with external applications via open protocols and standards (e.g., REST/JSON, OAuth 2.0, ISO-20022).
3. **Reusability:** Modules, libraries, and UI components are cleanly isolated and documented so teams can reuse them across future systems.
4. **Adaptability:** Adjusts gracefully to new regulatory rules, tax policies, currencies, or localization/language settings without core rewrites.

### Pillar 3: Maintenance Characteristics *(How cheaply and safely engineers evolve the software over years)*
1. **Maintainability:** Clean, readable, well-documented code enabling engineers to diagnose bugs and apply patches quickly without side effects.
2. **Modularity:** Decomposed into independent units exhibiting **High Cohesion** (each module does one focused job) and **Low Coupling** (minimal hidden dependencies between modules).
3. **Flexibility (Extensibility):** Allows adding new features or business workflows cleanly without tearing apart core architecture.
4. **Testability:** Structured with clear interfaces and dependency separation so automated unit, integration, and regression tests verify every change reliably.
5. **Scalability:** Handles growing concurrent users, transactions, and dataset sizes smoothly (vertically or horizontally) without architectural collapse.

### Quick Summary Matrix + Real-World Walkthrough (Mobile Banking App)

| Pillar | Core Question Answered | Key Attributes | Mobile Banking App Example |
|---|---|---|---|
| **Operational** | Does it serve users safely and fast today? | Functionality, Reliability, Usability, Efficiency, Security | Exact taka transfers, 99.99% uptime, clean Bangla/English UI, TLS + 2FA protection |
| **Transitional** | Can it move and connect across systems? | Portability, Interoperability, Reusability, Adaptability | Runs on Android/iOS, integrates with national payment switches via standard APIs |
| **Maintenance** | Can engineers fix and grow it cheaply? | Maintainability, Modularity, Flexibility, Testability, Scalability | Swapping OTP provider inside one isolated module; auto-scaling during Eid rush |

### Why This Works & Why Not

- **Why "It Runs Without Crashing" Is Not Quality Software:** A quick script that passes one demo often lacks **Security** (exposed to SQL injection), **Modularity** (spaghetti code impossible to patch), and **Scalability** (collapses under 1,000 users). Because **Maintenance** dominates 60–70% of lifetime software cost, ignoring Pillar 3 turns cheap code into expensive technical debt.
- **Why Quality Attributes Involve Trade-Offs:** Optimizing one attribute to the extreme can strain another -- for example, strong **Security** encryption and strict validation add slight **Efficiency** latency overhead, while heavy abstraction layers for **Portability** can add minor code complexity. Good engineering balances these priorities according to the system's domain (e.g., medical/banking apps prioritize Reliability and Security above all).
- **Why High Cohesion + Low Coupling Works:** When every module has one clear purpose and communicates only through clean contracts, changing or testing one feature never triggers domino failures across unrelated code.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. Explicitly group your answer under the **3 classic headings**: **Operational**, **Transitional**, and **Maintenance Characteristics**.
2. Discuss **4–5 crisp attributes** under each heading (1–2 sentences each) and mention alignment with **ISO/IEC 25010**.
3. Include the compact **3-pillar summary table** and briefly highlight **High Cohesion + Low Coupling** as the structural foundation of maintainability.

### High-Yield Exam Traps
- **Trap 1 -- Dumping an Unstructured Flat List:** Listing 12 random adjectives without organizing them into **Operational, Transitional, and Maintenance** categories loses structural marks on written exams.
- **Trap 2 -- Confusing Portability With Interoperability:** **Portability** means *moving* the software itself to a different OS/platform; **Interoperability** means *exchanging data* smoothly with other external systems.
- **Trap 3 -- Flipping Cohesion and Coupling:** Quality modular software ALWAYS aims for **HIGH Cohesion** and **LOW Coupling** -- never "high coupling"!
