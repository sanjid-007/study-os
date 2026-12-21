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
quickSummary: "1. Software Quality Assurance (SQA) is the proactive, process-oriented umbrella of standards, reviews, audits, and methodologies that prevents defects across the entire SDLC (unlike Quality Control / Testing, which is reactive and product-oriented).\n2. When procuring software as an SQA Team Leader, evaluate 8 core pillars (aligned with ISO/IEC 25010): Functional Suitability, Security & Compliance, Reliability/Availability, Performance & Scalability, Usability (UX), Compatibility/Interoperability, Maintainability & Documentation, and Vendor Viability/SLA/TCO.\n3. Never buy on a vendor's slide deck alone: require a hands-on Proof of Concept (PoC), independent VAPT report, peak load benchmarks, client reference checks, and an enforceable SLA."
memoryHook: "Clean kitchen hygiene system preventing bad soup = SQA (proactive process); tasting a finished bowl before serving = QC (reactive check). Buying a delivery van fleet = inspect all 8 pillars (cargo fit, locks, reliability, highway speed, driver comfort, garage fit, repair manuals, warranty contract)."
version: 2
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

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Tasting Spoiled Soup vs. Building a Clean Kitchen System**

Imagine two rival restaurants trying to avoid serving bad food to guests.

At **Restaurant A**, the owner hires a single taster to stand by the kitchen door and sip every bowl of soup right before the waiter carries it out. Whenever a bowl tastes burnt or sour, the taster throws it in the trash and tells the chef to cook a brand-new pot. Catching mistakes at the very end saves the customer from getting sick, *but* it is slow, stressful, and wastes huge amounts of ruined ingredients because it only reacts **after** the mistake already happened!

At **Restaurant B**, the head chef focuses on **preventing bad food from ever being cooked in the first place**. Before a single stove is turned on, she sets up a disciplined kitchen system: only certified fresh ingredients enter the pantry, oven thermometers are calibrated every morning, recipes follow strict written checklists, cooks wash hands on schedule, and a senior inspector audits the kitchen routine every week. Tasting the soup at the end still happens as a final check -- *but* the overarching hygiene-and-process system is what guarantees consistently delicious meals day after day!

**Scene 2: Buying a Ready-Made Fleet of Delivery Vans Without Getting Tricked by Glossy Paint**

Now imagine your company decides **not** to build its own delivery vans from scratch; instead, you are put in charge of **purchasing a ready-made fleet of refrigerated vans** from an outside supplier. A smooth-talking salesperson hands you a shiny glossy brochure showing sparkling white vans on a sunny highway and promises, *"These are the best vans in the country -- sign today!"*

Would a smart quality leader sign the check after reading a brochure? Never! Before approving the purchase, you systematically inspect **eight real-world dimensions**:
1. **Job Fit:** Does the cargo box actually hold your exact crate sizes and keep ice cream frozen at -18 degrees? You demand a **real one-week trial run** carrying your actual boxes -- not just a parking-lot tour!
2. **Locks, Safety & Legal Rules:** Do the doors have tamper-proof locks, dual-key cash safes, and tamper logs? Did an **independent safety inspector** crash-test them, and do they pass national transport regulations?
3. **Reliability:** Do these vans start reliably in pouring monsoon rain without breaking down every third week, and if one tire blows out, can it switch cleanly to a spare without ruining the frozen cargo?
4. **Speed & Growth Capacity:** When packed to 100% weight during Eid rush hour, does the engine climb steep flyovers smoothly -- and can you easily expand from 10 vans to 50 vans over the next five years without redesigning your entire warehouse?
5. **Driver Comfort & Ease of Use:** Are the dashboard pedals, mirrors, and gauges clear and effortless for your actual drivers, or so confusing that tired drivers constantly hit the wrong button? Let two real drivers test-drive it!
6. **Garage & Dock Fit:** Do the vans physically fit under your existing warehouse roof, plug into your existing charging sockets, and unload smoothly onto your loading ramps -- and if you ever switch suppliers later, are you trapped using proprietary one-of-a-kind parts?
7. **Easy Maintenance & Clear Manuals:** Can your mechanics change basic filters and adjust thermostat settings easily using well-written repair handbooks, or must you pay the supplier a steep fee for every tiny tweak?
8. **Supplier Reputation, Emergency Repair Contract & Hidden Costs:** Will this supplier still be in business five years from now? What do their existing customers say? Does the contract guarantee a mechanic arrives within 2 hours during a midnight breakdown -- and what is the **true 5-year bill** once you add annual servicing, spare parts, and fuel, not just the cheap sticker price?

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Tasting finished soup right before serving (reactive)** | **Software Quality Control (QC / Software Testing)** -- product-oriented activities (unit/system/regression testing) that detect defects *after* code is built. |
| **Whole kitchen hygiene, checklists & audits preventing bad soup (proactive)** | **Software Quality Assurance (SQA)** -- process-oriented framework of standards, reviews, audits, and procedures across the entire SDLC to *prevent* defects. |
| **Real one-week trial carrying actual crates** | **Proof of Concept (PoC) / Pilot Sandbox & Requirements Traceability Matrix (RTM)** -- hands-on verification of **Functional Suitability** before signing. |
| **Tamper-proof locks, dual keys & independent crash-test report** | **Security & Compliance** -- MFA, RBAC, Maker-Checker controls, AES-256/TLS encryption, audit logs, and independent **VAPT** (Vulnerability Assessment & Penetration Testing) reports. |
| **Starting reliably in storms & surviving breakdowns gracefully** | **Reliability, Availability & Fault Tolerance** -- uptime SLAs (`99.9%+`), **MTBF** (Mean Time Between Failures), **MTTR** (Mean Time To Recover), failover & backups. |
| **Climbing hills at full Eid rush load & growing 5x** | **Performance Efficiency & Scalability** -- response time, throughput (TPS), peak load/stress benchmarks, and horizontal/vertical scaling headroom. |
| **Clear dashboard tested by actual drivers** | **Usability (UX) & User Acceptance Testing (UAT)** -- intuitive workflows reducing operator errors and training cost. |
| **Fitting existing garage roof & avoiding proprietary lock-in** | **Compatibility, Interoperability & Portability** -- OS/DB/browser fit, standard REST/JSON/ISO-20022 APIs, Active Directory SSO, and clean data-export exit strategy. |
| **Clear repair manuals & easy thermostat tweaks** | **Maintainability, Configurability & Documentation** -- parameter-driven rules, clean admin/API docs, and disciplined patch cadence. |
| **5-year bill + 2-hour breakdown contract + supplier track record** | **Total Cost of Ownership (TCO), Service Level Agreement (SLA) & Vendor Viability** -- licensing + AMC + upgrades + guaranteed P1 response times + source-code escrow. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is Software Quality Assurance (SQA)?

**Software Quality Assurance (SQA)** is a planned, systematic, and continuous set of **processes, standards, audits, technical reviews, and governance activities** applied throughout the entire **Software Development Life Cycle (SDLC)** to build confidence that both the engineering *process* and the resulting *software product* consistently satisfy business requirements and international quality benchmarks (such as **ISO/IEC 25010**, **ISO 9001**, and **CMMI**).

| Dimension | Software Quality Assurance (SQA) | Software Quality Control (QC / Testing) |
|---|---|---|
| **Primary Orientation** | **Process-oriented** (improves how software is built or procured) | **Product-oriented** (inspects the built software artifact) |
| **Approach** | **Proactive** -- prevents defects from being injected | **Reactive** -- identifies and removes defects already present |
| **Scope & Timing** | Entire SDLC (requirements -> design -> procurement/build -> deployment -> maintenance) | Testing phases and release verification |
| **Core Activities** | Process audits, coding/design standards, peer reviews, RTM checklists, vendor qualification | Unit, integration, system, regression, performance, and acceptance testing |

---

### Part 2: Eight Quality Aspects an SQA Team Leader Evaluates When Purchasing Software

Anchored in the **ISO/IEC 25010** software product quality standard plus enterprise procurement governance, an SQA Team Leader systematically evaluates **8 critical pillars**:

1. **Functional Suitability (Business & Regulatory Fit):**
   - Map every mandatory workflow, calculation, and regulatory report in a **Requirements Traceability Matrix (RTM)** to verify zero hidden feature gaps.
   - Validate real scenarios via a live **Proof of Concept (PoC)** using realistic company test data rather than canned vendor slide demos.
2. **Security & Compliance:**
   - Verify strong authentication/authorization (**Active Directory/SSO integration, MFA, Role-Based Access Control / RBAC, Maker-Checker dual approval**).
   - Confirm **TLS 1.3** encryption in transit, **AES-256** encryption at rest, tamper-evident **audit trails**, and OWASP Top 10 hardening.
   - Mandate a recent third-party **VAPT report** and verify compliance with industry/regulatory mandates (e.g., Bangladesh Bank ICT Security Guidelines, ISO 27001, PCI-DSS).
3. **Reliability, Availability & Fault Tolerance:**
   - Examine historical uptime guarantees (**SLA**, e.g., `99.9%` or `99.99%`), **MTBF**, and **MTTR**.
   - Check automated failover, graceful crash handling, transaction rollback integrity (ACID), and verified backup/restore procedures.
4. **Performance Efficiency & Scalability:**
   - Inspect independent **load-testing and stress-testing benchmarks** (latency, concurrent user capacity, Transactions Per Second / TPS) under peak workload (e.g., month-end or festival spikes).
   - Verify vertical and horizontal **scalability** for 3-5 years of user and data growth without costly re-architecture.
5. **Usability & User Experience (UX):**
   - Assess interface clarity, navigation consistency, error-message helpfulness, accessibility, and training curve.
   - Run a short **hands-on usability trial** with actual end-users (tellers, analysts, operators) to catch workflow friction before buying.
6. **Compatibility, Interoperability & Portability:**
   - Confirm support for existing **OS, database engines, browsers, hardware, and network environment**.
   - Evaluate documented integration standards (**REST/GraphQL APIs, webhooks, LDAP/SAML, CSV/Excel/XML exports**) and check **data portability** to avoid crippling **vendor lock-in**.
7. **Maintainability, Configurability & Documentation:**
   - Check whether changing business rules, tax rates, or report templates is parameter-configurable by in-house admins or requires expensive paid vendor customization every time.
   - Inspect the completeness of **user manuals, admin runbooks, API specs, architecture diagrams, and release/patch policies**.
8. **Vendor Viability, Support SLA & Total Cost of Ownership (TCO):**
   - Scrutinize the **Service Level Agreement (SLA)**: guaranteed response & resolution timelines for P1/P2/P3 incidents, 24/7 support availability, security patch turnaround, and penalty clauses.
   - Verify vendor financial stability, local/enterprise **client references**, **source-code escrow** (for mission-critical systems), staff training commitments, and full 5-year **TCO** (initial license + implementation + hardware + Annual Maintenance Contract / AMC + upgrade fees).

### Procurement SQA Verification Gate Flow

```
  [ Business RFP & RTM Checklist ]
                 |
                 v
  [ ISO/IEC 25010 Technical Screening ] --> (Functionality, Security, Reliability, Fit)
                 |
                 v
  [ Hands-On PoC + Load & VAPT Audit ]  --> (Evidence-based testing on real scenarios!)
                 |
                 v
  [ SLA, Reference Checks & 5-Yr TCO ]  --> (Final SQA Sign-Off & Contract Award)
```

### Why This Works & Why Not Other Approaches

- **Why not skip SQA procurement evaluation and just pick the lowest bid with a great live sales demo?** Vendor sales demos run on tiny synthetic datasets on an optimized laptop -- hiding slow queries at 100,000 rows, missing audit trails, SQL injection flaws, and steep hidden Annual Maintenance Contract (AMC) fees. Fixing bad procured software *after* signing costs 10x more than catching gaps during an SQA-led PoC!
- **Why not rely ONLY on post-purchase UAT testing (Quality Control)?** By the time you run UAT, the contract is already signed and money is spent! Proactive SQA evaluation filters out poor architecture, weak vendor SLAs, and non-compliant security *before* procurement lock-in.

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Define SQA cleanly (2-3 marks):** Emphasize *planned, systematic, proactive, process-oriented* standards and audits across the entire SDLC + a crisp 2-line contrast with **QC / Testing**.
2. **List 7-8 well-titled Procurement Quality Criteria (6-7 marks):** Functional Suitability (PoC/RTM), Security & Compliance (VAPT/MFA/RBAC), Reliability/Fault Tolerance (MTBF/MTTR), Performance & Scalability, Usability (UX), Compatibility/Interoperability (APIs, no lock-in), Maintainability/Docs, and Vendor Support/SLA/TCO.
3. **Include the 4-stage SQA Procurement Gate flow** or explicitly reference **ISO/IEC 25010** for instant examiner confidence.

### High-Yield Exam Traps
- **Verification vs. Validation (Classic MCQ!):**
  - **Verification:** *"Are we building the product **right**?"* (static reviews, design walkthroughs, spec checks -- no execution required).
  - **Validation:** *"Are we building the **right** product?"* (dynamic testing against actual customer needs -- e.g., PoC, UAT).
- **SQA vs. Software Testing:** Testing is a **subset of Quality Control (QC)**, NOT the entirety of SQA! SQA encompasses governance, standards, process audits, and defect prevention across the whole lifecycle.
- **Standard Update Trap:** **ISO/IEC 25010** superseded the older **ISO/IEC 9126** as the international software product quality standard (8 characteristics: Functional Suitability, Performance Efficiency, Compatibility, Usability, Reliability, Security, Maintainability, Portability).
