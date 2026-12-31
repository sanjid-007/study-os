---
id: sj-officer-it-2023-q4
title: Agile vs Waterfall SDLC -- Which Model to Prefer and Why (With Examples)
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Development Life Cycle (Agile vs Waterfall)
category: previous-year
itemType: written
difficulty: easy
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Waterfall is a linear, sequential SDLC (Requirements -> Design -> Build -> Test -> Deploy) ideal when requirements are 100% fixed, regulated, and unlikely to change.\n2. Agile is an iterative, incremental SDLC delivering working software in short sprints (1-4 weeks) with continuous testing and customer feedback.\n3. Neither is universally 'best' -- prefer Agile for modern evolving apps (like a mobile banking app) and prefer Waterfall for fixed-scope, strictly regulated projects (like medical hardware or fixed-spec compliance upgrades)."
memoryHook: "Waterfall = carving a stone bridge from one locked blueprint; Agile = serving tasty small test dishes every week and adjusting spices from customer feedback!"
tags:
  - sdlc
  - agile
  - waterfall
  - software-engineering
  - scrum
  - sonali-janata-bank
  - written
---

## Problem Statement

Which **SDLC** do you prefer between the **Agile** and **Waterfall** models? Explain with examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine two very different builders starting two very different projects:

**Project 1: Building a Concrete Railway Bridge (Waterfall)**
Before pouring a single bucket of cement, the civil engineers spend months measuring the river, finalizing every bolt on paper, and getting strict government safety sign-off. Then they build strictly in one downward order:
`Plan -> Draw Final Blueprint -> Pour Foundation -> Build Pillars -> Inspect -> Open Bridge`.
You CANNOT suddenly say halfway through construction, *"Hey, let's move the bridge 200 meters south and make it a wooden boat instead!"* Because every rule is known upfront and safety regulations require signed proof before each next phase starts, this strict step-by-step plan works wonderfully.

**Project 2: Launching a Brand-New Neighborhood Restaurant App (Agile)**
Now imagine a bank wants to launch a new mobile app for students. At the start, nobody knows for sure which buttons students will love, whether they prefer QR payments or biometric login, or what new competitor feature will launch next month!
If the team locks themselves in a basement for 18 months following a rigid paper plan and reveals the finished app only on Day 540, they might discover customers hate the layout or central bank rules changed six months ago!
Instead, the team works in **short 2-week cycles**:
- **Week 1–2:** Build and test a simple working login + balance check, and let real users try it!
- **Week 3–4:** Use customer feedback to polish the screen and add instant fund transfer!
- **Week 5–6:** Add QR bill pay and test continuously!

Every two weeks, the bank sees real working progress, catches mistakes immediately, and pivots effortlessly whenever user needs change!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Locked blueprint -> build -> inspect at the very end** | **Waterfall Model (Linear Sequential SDLC)** -- Phase-by-phase progression where each stage must finish and get signed off before the next begins. |
| **Short 2-week build-test-feedback cycles** | **Agile Model (Iterative & Incremental SDLC, e.g., Scrum)** -- Delivers usable software increments in time-boxed **Sprints** with continuous testing. |
| **Concrete railway bridge with fixed safety rules** | **Fixed-Scope / Regulated Project** -- Clear, stable upfront requirements where Waterfall excels. |
| **Student mobile app with evolving features** | **Dynamic / Customer-Facing Software Project** -- Changing market & user needs where Agile excels. |
| **Checking each tiny feature every 2 weeks** | **Continuous Testing & Stakeholder Feedback** -- Catches defects early when fixing them is cheap. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Comparison of Flow

```text
  WATERFALL MODEL (Sequential, One-Way)
  [Requirements] -> [Design] -> [Implementation] -> [Testing] -> [Deployment] -> [Maintenance]

  AGILE MODEL (Iterative Sprints)
  +--> [Plan] -> [Design] -> [Build] -> [Test] -> [Review & Deploy Increment] --+
  |                              (Sprint 1, 2, 3...)                            |
  +-------------------------- Stakeholder Feedback -----------------------------+
```

### Side-by-Side Comparison: Waterfall vs. Agile

| Criterion | Waterfall Model | Agile Model |
|---|---|---|
| **Process Style** | Linear, sequential phases | Iterative and incremental (short 1–4 week **Sprints**) |
| **Requirement Flexibility** | Requirements locked upfront; very costly/difficult to change later | Welcomes changing requirements even late in development |
| **Testing Phase** | Happens **only after** the full Build/Implementation phase finishes | Happens **continuously** inside every sprint alongside coding |
| **Customer Involvement** | High at the beginning and end; minimal in the middle | **Continuous** collaboration at every sprint review |
| **Delivery of Working Software** | Only at the very end of the entire project | Early and frequent working increments |
| **Documentation** | Heavy formal upfront documentation & phase sign-offs | Lightweight, working software prioritized over heavy paperwork |
| **Risk Detection** | High risk — major design flaws may surface late during final testing | Low risk — errors and misunderstandings are caught within weeks |
| **Cost & Schedule Predictability** | Easier to estimate upfront *if* scope never changes | Flexible scope; budgets managed sprint by sprint |

### Which One Should You Prefer? (Balanced Officer-Level Answer)

There is **no single "always better" SDLC** — the right choice depends on **requirement stability, regulatory rigidity, and project risk**:

1. **Prefer Agile (Recommended for Most Modern Software & Banking Digital Channels):**
   - **Why:** In today's fast-changing tech environment, requirements evolve constantly due to customer expectations, competitor features, and updated regulations. Agile minimizes risk through early working releases, continuous QA testing, and fast course correction.
   - **Concrete Example:** Building a **Mobile Banking App** (adding e-KYC, Bangla QR payment, credit-card controls, and bill-pay features iteratively across 2-week Scrum sprints based on live customer feedback).

2. **Prefer Waterfall (Best for Fixed-Scope, High-Regulation Projects):**
   - **Why:** When specifications are 100% known, contractually frozen, and legally audited phase-by-phase, Waterfall provides crystal-clear milestones, strict compliance trails, and predictable upfront planning.
   - **Concrete Example:** Developing **pacemaker/medical device firmware**, **aviation flight-control software**, or a **fixed-specification regulatory reporting module** mandated verbatim by a central bank circular.

### Why This Works & Why Not

- **Why Agile fails if misused:** If stakeholders are unavailable for sprint reviews, or the team lacks disciplined automated testing and clear product ownership, "Agile" degenerates into chaotic unplanned hacking!
- **Why Waterfall fails on innovative web/mobile apps:** Locking every screen and rule on Day 1 assumes humans can predict the future perfectly — resulting in expensive rework when real users finally touch the app a year later.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Direct Balanced Thesis (1.5 marks):** State that you generally prefer **Agile** for most modern evolving software (like digital banking apps), while recognizing **Waterfall** is superior for fixed-scope, strictly regulated projects.
2. **ASCII Flow Diagram + 6-Row Comparison Table (4.5 marks):** Contrast Sequential vs Iterative, Testing timing, Flexibility, Customer involvement, Delivery speed, and Risk.
3. **Two Concrete Real-World Examples (3 marks):** One clear Agile example (e.g., Mobile Banking / E-Commerce platform) and one clear Waterfall example (e.g., Medical device / Fixed-spec compliance system).
4. **Crisp Concluding Rule of Thumb (1 mark):** *"Stable, fixed, regulated scope -> Waterfall; evolving, customer-driven, fast-moving scope -> Agile."*

### Common Exam Traps
- **Trap 1:** Saying *"Agile has no planning or documentation."* **FALSE!** Agile plans continuously every sprint and keeps focused, living documentation — it simply avoids wasteful 300-page frozen upfront specs that become obsolete immediately.
- **Trap 2:** Claiming Waterfall is "completely dead and useless". Examiners love candidates who show engineering maturity by identifying where Waterfall still genuinely shines (safety-critical & fixed-contract compliance systems).
- **Trap 3:** Forgetting to give a **concrete example** when the prompt explicitly asks *"explain with example."*
