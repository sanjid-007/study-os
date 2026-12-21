---
id: cb-so-it-2024-q23
title: Waterfall vs. Incremental Software Development Approach for Rapid Deployment
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: SDLC Models, Waterfall vs. Incremental Delivery & Risk Management
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 23
hasErrata: false
inMistakeVault: false
quickSummary: "1. Decision: Choose the INCREMENTAL APPROACH over Waterfall when asked to deploy a working application as fast as possible.\n2. Waterfall executes Requirements -> Design -> Coding -> Testing strictly sequentially for 100% of scope before launching a single working feature ('Big Bang' wait + late-discovery risk).\n3. Incremental prioritizes must-have core features into Increment 1 (MVP) for rapid early deployment, then rolls out subsequent modules in tested waves -- delivering faster business value, early user feedback, lower technical risk, and adaptability to changing needs."
memoryHook: "Locking a 3-story shopping mall for 12 months until the rooftop movie theater finishes = Waterfall (slow Big Bang); opening the essential Ground-Floor Supermarket in Month 2 to earn income and gather shopper feedback while finishing Floors 2 and 3 = Incremental!"
version: 2
tags:
  - software-engineering
  - sdlc
  - waterfall-vs-incremental
  - rapid-deployment
  - project-management
  - combined-bank
  - written
---

## Problem Statement

**You are asked to lead a team of software engineers to develop an application software system for your company and deploy it as fast as possible. You need to gather user requirements, design, develop, test, and then deploy the system. Between the Waterfall Approach and the Incremental Approach, which software development approach will you take for your software project? Explain your answer.**

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine your company urgently needs a new **3-story shopping complex** -- Ground Floor Supermarket, Second Floor Clothing Store, and Third Floor Food Court -- up and earning income **as fast as possible**! Two lead construction managers pitch completely opposite ways to run the project:

**Manager A (The "Wait Until 100% Finished" Approach):**
Manager A insists on locking every single blueprint detail for all three floors -- down to the color of the third-floor dining chairs -- before pouring a single drop of cement. Then his crew puts a padlocked fence around the entire site and works strictly one stage at a time across the *entire* 3-story building: 2 months planning everything, 2 months designing everything, 5 months building all three floors, and 3 months inspecting all three floors. **Nobody steps inside the building until Month 12!**
Watch what goes wrong with Manager A's plan:
- For **11 straight months**, the company earns zero sales while competitors steal customers.
- Nobody gets to walk through the store until Month 12 -- when shoppers immediately complain, *"The main checkout counters block the front door!"* Ripping out finished marble floors and electrical wiring at the very end costs a fortune!
- Halfway through Month 6, safety inspectors sit idle with nothing to inspect, then face an exhausting crunch right before launch; and if the company's budget suddenly tightens at Month 9, you own an empty, padlocked concrete shell that cannot open even one counter!

**Manager B (The "Floor-by-Floor Opening" Approach):**
Manager B thinks like a business leader! First, he spends a short, disciplined stretch pouring a **rock-solid shared foundation, main power lines, and staircase frame** so future floors will attach seamlessly. Then he slices the project by priority:
- **Opening Wave 1 (Month 2 -- Essential Ground Floor Supermarket):** Plan, build, inspect, and **unlock the Ground Floor doors immediately!** Real shoppers walk in, buy groceries, and generate revenue right away! Even better, real shoppers immediately tell you, *"We need two extra express lanes!"* -- a tiny, cheap adjustment you fix right away! And because the trickiest plumbing and main cash counters get tested under real crowds in Month 2, hidden flaws surface early while they are small and cheap to solve.
- **Opening Wave 2 (Month 4 -- Second Floor Clothing):** While the Ground Floor is thriving, your crew completes, inspects, and opens Floor 2 cleanly on top of the solid frame.
- **Opening Wave 3 (Month 6 -- Third Floor Food Court):** Finally, Floor 3 opens, incorporating everything learned from real customers over the first four months! And if market needs shift midway (say customers suddenly demand a Pharmacy instead of a Cinema on Floor 3), Manager B easily swaps Floor 3's plan without tearing down the working Ground Floor!

When your boss tells you **"Get a working system open as fast as possible!"**, Manager B's floor-by-floor strategy wins hands down!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Manager A locking the fence until all 3 floors finish sequentially** | **Waterfall Model (Linear Sequential SDLC)** -- completes 100% of Requirements -> Design -> Implementation -> Testing before the first "Big Bang" deployment. |
| **Manager B opening Ground Floor -> Floor 2 -> Floor 3 in tested waves** | **Incremental Model** -- partitions functionality into prioritized working increments (`Increment 1`, `Increment 2`, ...), each running its own mini Req -> Design -> Dev -> Test -> Deploy cycle. |
| **Essential Ground-Floor Supermarket opening first in Month 2** | **Increment 1 / Core Release (MVP -- Minimum Viable Product)** -- delivers the highest-priority business features into production rapidly. |
| **Shoppers suggesting extra express lanes in Month 2** | **Early User Feedback Loop & UAT Validation** -- catches misunderstood requirements early while changes are inexpensive. |
| **Swapping Floor 3 from Cinema to Pharmacy mid-project** | **Adaptability to Evolving Requirements** -- reprioritizing upcoming increments without disrupting already-deployed core modules. |
| **Testing plumbing & cash counters under real crowds in Month 2** | **Early Technical Risk Mitigation & Easier Defect Isolation** -- validates hardest architectural components first on smaller, easier-to-debug code chunks. |
| **Pouring a rock-solid shared foundation & staircase before Floor 1** | **Upfront Core Architecture & Modular Schema Design** -- ensures later increments plug in cleanly without costly refactoring or technical debt. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clear Architectural Verdict

**I will choose the Incremental Approach over the Waterfall Approach.**

Because the explicit project goal is to **develop and deploy a working software system as fast as possible**, the **Incremental Model** allows my team to carve out the highest-priority core features into **Increment 1 (Core MVP)** and put working, tested software in front of company users rapidly, followed by planned feature waves (`Increment 2`, `Increment 3`, ...) until the complete vision is realized.

### Visual Schedule Comparison

```
WATERFALL (Sequential "Big Bang" -- ZERO working software until the very end):
[ Requirements ] -> [ Design ] -> [ Coding ] -> [ Testing ] -> [ DEPLOY (Month 6) ]
                                                                     ^
                                                           First time users see app!

INCREMENTAL (Rapid Core Deployment + Progressive Feature Waves):
Inc 1 (Core MVP):  [Req->Des->Dev->Test] -> [ DEPLOY v1.0 (Month 2!) ]
Inc 2 (Reports):         [Req->Des->Dev->Test] -> [ DEPLOY v1.1 (Month 4) ]
Inc 3 (Analytics):             [Req->Des->Dev->Test] -> [ DEPLOY v2.0 (Month 6) ]
```

### Six Core Justifications Why Incremental Wins for Rapid Deployment

1. **Fastest Time-to-Market & Early Business Value:**
   - **Incremental** ships core operational workflows (e.g., Login + Core Transaction Processing) in **Increment 1** within weeks instead of holding back launch until minor secondary features (dashboards, export widgets) are finished.
   - **Waterfall** delivers 0% usable software until 100% of all phases conclude.
2. **Early & Continuous Stakeholder Feedback:**
   - Deploying Increment 1 early lets real employees validate workflows immediately. Any requirement misunderstanding is corrected cheaply in Increment 2.
   - In Waterfall, users rarely interact with working screens until late Acceptance Testing -- when fixing design mismatches requires expensive rework.
3. **High Flexibility to Changing Business Requirements:**
   - Once stakeholders use v1.0, real business priorities naturally sharpen. Incremental cleanly adjusts the scope/order of upcoming increments without jeopardizing the live system.
   - Waterfall freezes requirements upfront; backtracking across completed phases is rigid, slow, and expensive.
4. **Proactive Risk Reduction & Easier Debugging:**
   - High-risk components (security, database schema, third-party APIs) are integrated and battle-tested **first** in Increment 1. Smaller release deltas make unit/integration testing, bug localization, and safe rollbacks dramatically easier than Waterfall's risky "Big Bang" integration.
5. **Balanced Team Utilization & Pipeline Flow:**
   - Designers, developers, QA testers, and DevOps stay productively engaged across overlapping increments instead of Waterfall's stop-and-wait handoffs (where QA sits idle early and drowns in defects right before launch).
6. **Protection Against Schedule or Budget Compression:**
   - Even if deadlines move up or budgets shrink midway, the company **already owns a deployed, tested, revenue-generating core application** rather than 80% unintegrated, undeployable code.

### Head-to-Head Comparison Table

| Criterion | Incremental Approach (Chosen) | Waterfall Approach |
|---|---|---|
| **First Working Deployment** | **Very Fast** (after Increment 1 / Core MVP) | **Slow** (only after entire project finishes) |
| **Handling Requirement Changes** | **Flexible** between increments | **Rigid** -- costly to revise frozen specs |
| **User Feedback Timing** | **Early & Continuous** (every increment) | **Late** (final acceptance stage only) |
| **Technical Risk Discovery** | **Early** (hardest core built & tested first) | **Late** (integration risks hide until end) |
| **Testing & Bug Isolation** | **Easier** (small, focused feature increments) | **Harder** ("Big Bang" system integration) |
| **Best Fit** | Rapid deployment, evolving specs, enterprise/web apps | Fixed, legally/safety frozen specs with zero urgency for partial launch |

### Leadership Implementation Caveat

To prevent increments from becoming a tangled patchwork, my team will still spend a short upfront **Inception / Architecture Phase** defining the core modular architecture, authentication model, and extensible database schema so Increments 2 and 3 snap in cleanly with minimal technical debt.

### Why This Works & Why Not Other Approaches

- **Why NOT choose Waterfall here?** The prompt explicitly asks to **"deploy it as fast as possible."** Waterfall structurally forbids deploying *anything* until every single minor requirement across the entire company is designed, coded, and tested -- directly contradicting the #1 business constraint!
- **When WOULD Waterfall actually be preferable over Incremental?** Only when requirements are **100% unambiguous, permanently frozen by law or physics**, hardware-coupled, and partial deployment makes no sense (e.g., certified avionics/pacemaker firmware or a strictly fixed-spec government tender requiring complete upfront sign-off before delivery).

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Unambiguous Decision in Sentence 1 (1 mark):** *"I will choose the **Incremental Approach**."*
2. **Side-by-Side Timeline Diagram (2 marks):** Visually contrast Waterfall's single late deployment against Incremental's staggered `v1.0 -> v1.1 -> v2.0` releases.
3. **6 Structured Justifications + Comparison Table (6 marks):** Faster deployment/early ROI, Early user feedback, Flexibility to change, Early risk mitigation/easier debugging, Better team utilization, Lower scope/budget failure risk.
4. **Senior Engineering Caveat (1 mark):** Mention laying a clean **modular core architecture** upfront so future increments integrate smoothly.

### High-Yield Exam Traps
- **Incremental vs. Iterative Distinction (Classic MCQ!):**
  - **Incremental:** Delivers the system **piece by piece** (complete Module 1 -> add Module 2 -> add Module 3, like opening finished floors of a mall).
  - **Iterative:** Builds a **rough end-to-end version first** and refines/polishes the whole system across repeated cycles (like painting: rough sketch -> base colors -> fine details). Modern Agile combines **both**!
- **Forgetting Each Increment STILL Does Full Engineering:** Never imply Incremental skips design or testing! Explicitly note that **each increment** executes its own mini `Requirements -> Design -> Development -> Testing -> Deployment` cycle -- ensuring high quality at every release.
