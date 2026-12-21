---
id: cb-so-it-2024-q15
title: Software Quality Assurance (SQA) & Key Criteria for Procuring Enterprise Software
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Quality Assurance, ISO/IEC 25010 & Vendor Procurement
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 15
hasErrata: false
inMistakeVault: false
quickSummary: "1. Software Quality Assurance (SQA) is the proactive, process-oriented umbrella of standards, reviews, audits, and methodologies that prevents defects across the entire SDLC (unlike Quality Control / Testing, which is reactive and product-oriented).\n2. When procuring software as an SQA Team Leader, evaluate 8 core pillars (aligned with ISO/IEC 25010): Functional Suitability, Security & Compliance, Reliability/Availability, Performance & Scalability, Usability (UX), Compatibility/Interoperability, Maintainability & Vendor SLA Support, and Total Cost of Ownership (TCO).\n3. Never buy on a vendor's slide deck alone: require a Proof of Concept (PoC), VAPT security report, load-test benchmarks, reference checks, and an enforceable SLA."
memoryHook: "SQA = clean kitchen recipe preventing bad food (proactive process); QC = tasting soup at the end (reactive product check). Buying software = check ISO 25010 (Functionality, Security, Reliability, Performance, Usability, Compatibility, Scalability) + Vendor SLA."
version: 1
tags:
  - software-engineering
  - sqa
  - iso-25010
  - software-procurement
  - quality-assurance
  - combined-bank
  - written
---

## Problem Statement

**What do you understand about Software Quality Assurance (SQA)? While purchasing a software system for your company, as an SQA team leader what aspects will you look into for quality software?**

## Story Analogy: Clean Kitchen Process vs. Tasting Spoiled Soup

Imagine running a famous restaurant:
- **Quality Control (QC / Testing)** is like **tasting a bowl of soup right before serving it** -- it catches spoiled soup *after* you already wasted ingredients cooking it (**reactive, product-focused**).
- **Software Quality Assurance (SQA)** is the **entire hygiene and cooking system** -- sourcing certified fresh ingredients, calibrating oven temperatures, enforcing handwashing checklists, and auditing kitchen workflows so spoiled soup **never gets cooked in the first place** (**proactive, process-focused**)!

And when you are **buying a ready-made fleet of delivery vans** (procuring off-the-shelf/vendor software) instead of building them yourself, you do not just admire the glossy paint job -- as SQA lead you test-drive it under full cargo load (**Performance**), inspect the locks and brakes (**Security & Reliability**), check whether it fits your garage doors (**Compatibility**), and read the warranty & spare-parts contract (**Support & SLA**)!

## What Is Software Quality Assurance (SQA)?

**Software Quality Assurance (SQA)** is a systematic, planned, and ongoing set of **processes, standards, audits, reviews, and methodologies** applied across the entire Software Development Life Cycle (SDLC) to ensure that both software *processes* and the resulting *software products* consistently meet predefined quality standards and business requirements (such as **ISO/IEC 25010**, **ISO 9001**, or **CMMI**).

| Aspect | Software Quality Assurance (SQA) | Software Quality Control (QC / Testing) |
|---|---|---|
| **Focus** | **Process-oriented** (preventing defects) | **Product-oriented** (detecting & fixing defects) |
| **Timing** | **Proactive** -- spans entire SDLC from requirements to deployment | **Reactive** -- executed on built deliverables/code |
| **Activities** | Coding standards, design reviews, process audits, checklists, vendor evaluation | Unit/integration/system testing, bug tracking, regression testing |

## Key Aspects an SQA Team Leader Evaluates When Purchasing Software

Aligned with the **ISO/IEC 25010** software quality model and enterprise procurement best practices, an SQA Team Leader should systematically inspect **8 core areas**:

### 1. Functional Suitability (Business Requirements Fit)
- Verify via a **Requirements Traceability Matrix (RTM)** that the software fulfills all mandatory workflows, business rules, and regulatory reports without costly workarounds.
- Validate real-world user stories through a hands-on **Proof of Concept (PoC)** or live sandbox demo using realistic company data -- never rely purely on vendor brochures.

### 2. Security & Regulatory Compliance
- Inspect **authentication & authorization** (SSO/Active Directory integration, MFA, Role-Based Access Control / RBAC, Maker-Checker approvals).
- Verify **encryption** (TLS 1.3 in transit, AES-256 at rest), immutable **audit logs**, and protection against OWASP Top 10 threats.
- Request recent third-party **VAPT (Vulnerability Assessment & Penetration Testing)** reports and verify compliance with industry standards (Bangladesh Bank ICT guidelines, PCI-DSS, ISO 27001, GDPR where applicable).

### 3. Reliability, Stability & Fault Tolerance
- Assess uptime track record (**SLA guarantee**, e.g., `99.9%` or `99.99%`), **MTBF** (Mean Time Between Failures), and **MTTR** (Mean Time To Recover).
- Verify graceful error handling, automated failover, backup/restore procedures, and crash recovery without corrupting transactions.

### 4. Performance Efficiency & Scalability
- Verify response times, throughput (transactions per second / TPS), and resource footprint under **peak expected workload** via load and stress test benchmarks.
- Confirm the architecture can **scale smoothly** (vertically or horizontally) as users, branches, and transaction volume grow over the next 3–5 years without major re-architecture.

### 5. Usability & User Experience (UX)
- Evaluate whether the interface is intuitive, consistent, accessible, and matches staff skill levels so employees make fewer operational mistakes and require minimal retraining.
- Conduct a quick **User Acceptance / Usability trial** with actual end-users before signing the contract.

### 6. Compatibility & Interoperability
- Confirm seamless compatibility with existing **operating systems, browsers, databases, and server hardware**.
- Verify clean **integration capabilities** (documented REST/GraphQL APIs, webhooks, SSO/LDAP, CSV/Excel/ISO-20022 data export) and ensure there is no severe **vendor lock-in** (check data migration/exit portability!).

### 7. Maintainability, Configurability & Documentation
- Check how easily business rules, templates, and reports can be configured without paying for custom vendor code every time.
- Evaluate the quality of **technical manuals, API documentation, admin guides, release notes**, and the vendor's patch/release cadence.

### 8. Vendor Viability, Support SLA & Total Cost of Ownership (TCO)
- Scrutinize the **Service Level Agreement (SLA)**: guaranteed response/resolution times for P1 critical outages, 24/7 helpdesk availability, bug-fix policy, and security patch turnaround.
- Verify vendor financial stability, client references in similar industries, source-code **escrow** option (for mission-critical custom systems), training plan, and hidden **TCO** (annual licensing, upgrade fees, AMC, hardware costs).

## Quick Procurement Evaluation Scorecard Flow

```
  [ RFP / Business Requirements ]
                |
                v
  [ Technical & ISO 25010 Screening ] --> (Functional, Security, Performance, Compatibility)
                |
                v
  [ Hands-on PoC + Load & VAPT Review ] -> (Verify claims with real test cases!)
                |
                v
  [ Vendor SLA, Reference & TCO Check ] -> (Final SQA Sign-Off for Purchase)
```

## Written Exam Angle (Full-Marks Structure)

1. **Define SQA** clearly (emphasize *systematic, proactive, process-oriented* assurance across the SDLC) + 2-line contrast with QC.
2. Present **7–8 clearly titled evaluation pillars** as an SQA Team Leader (Functional Fit, Security/VAPT, Reliability/Fault Tolerance, Performance/Scalability, Usability/UX, Compatibility/Integration, Maintainability/Docs, Vendor Support/SLA/TCO).
3. Drop high-credibility SQA keywords: **ISO/IEC 25010**, **Proof of Concept (PoC)**, **VAPT**, **SLA**, **RTM**, and **TCO**.

## Exam Tips & Common MCQ Traps

- **Verification vs. Validation (Classic MCQ!):**
  - **Verification:** *"Are we building the product **right**?"* (checking specs, code reviews, static walkthroughs -- no code execution needed).
  - **Validation:** *"Are we building the **right** product?"* (dynamic testing against actual user needs -- e.g., UAT).
- **SQA vs. Testing:** Testing is only *one part* of Quality Control; **SQA** covers the entire lifecycle process, standards, and audits to *prevent* defects before testing even starts.
- **ISO/IEC 25010** replaced the older **ISO 9126** as the international standard for software product quality models.
