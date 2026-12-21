---
id: bcs45-ict281-q28c
title: Short Notes on Cloud Computing, Freelancing & SDLC
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Cloud Computing, Digital Economy & SDLC
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 16
hasErrata: false
inMistakeVault: false
quickSummary: "1. Cloud Computing delivers elastic servers, storage, and apps over the internet on a pay-as-you-go basis across IaaS, PaaS, and SaaS models (Public, Private, Hybrid).\n2. Freelancing is independent, project-based remote work for local or global clients outside single-employer payrolls, offering schedule freedom and foreign earnings alongside income variability.\n3. SDLC (System Development Life Cycle) is the structured 7-phase engineering roadmap (Planning -> Requirements -> Design -> Implementation -> Testing -> Deployment -> Maintenance) for building reliable systems on budget and schedule."
memoryHook: "Farhana's growing bakery rents grid electricity instead of building a power plant (Cloud), hires an independent global designer per project (Freelancing), and follows a 7-step blueprint before pouring concrete (SDLC)."
version: 2
tags:
  - software-engineering
  - cloud-computing
  - freelancing
  - sdlc
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write short notes on:
1. **(i) Cloud Computing**
2. **(ii) Freelancing**
3. **(iii) System Development Life Cycle (SDLC)**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Renting Utility Power Instead of Building a Plant:** When Farhana's bakery business surges before Eid, she does not spend her life savings building a private electrical power plant in her backyard that would sit nearly empty during quiet months. Instead, she plugs into the national utility grid, runs extra ovens whenever orders spike, and pays strictly for the exact power she burns. Depending on how much control she wants, she can rent a bare kitchen shell to install her own gear, a pre-equipped kitchen counter ready for baking, or finished trays delivered straight to her store.

**Scene 2 -- Hiring an Independent Global Specialist:** Farhana also needs seasonal gift-box artwork and promotional videos, yet cannot afford a full-time salaried artist all year. So she hires an independent designer in Sylhet who works remotely on a per-project fee for clients across five countries. That designer enjoys total freedom over working hours and earns international income from home, but must personally find clients, negotiate contracts, manage finances, and save for slower months because no fixed monthly paycheck is guaranteed.

**Scene 3 -- Building by Blueprint, Not Guesswork:** Finally, when Farhana builds a five-story flagship bakery, she never lets builders pour concrete on day one. She follows a disciplined chain of stages: verifying land and budget, writing down exact kitchen requirements, drawing structural blueprints, constructing the building, inspecting every pipe and oven for safety, opening to customers, and maintaining repairs and upgrades for years afterward. Skipping blueprints or inspections would invite costly structural failures later.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Plugging into the utility grid and paying only for power used | **Cloud Computing** -- on-demand, elastic, pay-as-you-go delivery of compute, storage, and apps over the internet. |
| Renting bare kitchen shell / equipped counter / finished trays | **IaaS / PaaS / SaaS** -- the three core cloud service models trading control against provider management. |
| Independent remote artist working per project for global clients | **Freelancing** -- self-employed, contract-based remote professional work in the digital economy. |
| Freedom over hours vs. no fixed paycheck and client-hunting | **Freelancing Pros & Cons** -- flexibility and global foreign earnings balanced against income variability and self-management. |
| Disciplined 7-step building journey from budget check to upkeep | **System Development Life Cycle (SDLC)** -- structured phased process for delivering high-quality information systems. |
| Years of ongoing pipe repairs and oven upgrades after opening | **Maintenance Phase** -- post-deployment corrective, adaptive, and perfective updates (~60–70% of total lifecycle cost). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (i) Cloud Computing

**Cloud Computing** is the on-demand delivery of shared, configurable IT resources -- virtual servers, storage, databases, networking, and software -- over the internet with **rapid elasticity** and **metered pay-as-you-go pricing**, converting heavy upfront hardware capital expense (CapEx) into flexible operational expense (OpEx).

#### Three Core Service Models

| Service Model | What the Provider Manages | What the User Manages | Real-World Examples |
|---|---|---|---|
| **IaaS** *(Infrastructure as a Service)* | Physical servers, virtualization, storage, networking | OS, runtime, middleware, application & data | AWS EC2, Google Compute Engine, Azure VMs |
| **PaaS** *(Platform as a Service)* | Hardware + OS + runtime + scaling & patching | Application source code & data | Google App Engine, Vercel, Heroku |
| **SaaS** *(Software as a Service)* | Everything end-to-end inside a ready-to-use app | User configuration & daily usage | Gmail, Microsoft 365, Salesforce |

- **Deployment Models:**
  - **Public Cloud:** Shared multi-tenant infrastructure hosted by third-party providers.
  - **Private Cloud:** Dedicated infrastructure reserved exclusively for one organization (higher compliance control).
  - **Hybrid Cloud:** Connects private on-premises systems with public cloud resources for burst capacity and backup.
- **Core Benefits:** Elastic auto-scaling, global high availability, reduced upfront cost, and rapid disaster recovery.

---

### (ii) Freelancing

**Freelancing** is a self-employed, contract-based work model in which skilled professionals deliver specialized services -- such as software development, UI/UX design, data analytics, cybersecurity, technical writing, or digital marketing -- on a **per-project, hourly, or retainer basis** to multiple local or international clients, often via digital marketplaces (Upwork, Fiverr, Toptal) or direct contracts.

| Advantages | Challenges |
|---|---|
| **Location & Time Autonomy:** Work remotely from anywhere and set flexible schedules. | **Income Instability:** No guaranteed fixed monthly salary, paid leave, or employer pension. |
| **Global Market & Foreign Remittance:** Earn foreign currency from international clients (a major ICT export driver for Bangladesh). | **Self-Management Overhead:** Must independently handle marketing, bidding, contracts, invoicing, and taxes. |
| **Skill & Client Diversity:** Freedom to pick high-value projects and continuously broaden one's technical portfolio. | **Intense Global Competition:** Requires strong communication, niche expertise, and sustained reputation building. |

---

### (iii) System Development Life Cycle (SDLC)

The **System (or Software) Development Life Cycle (SDLC)** is a systematic, multi-phase engineering methodology for planning, creating, verifying, deploying, and maintaining reliable information systems on time and within budget.

```text
[1. Planning &      ] -> [2. Requirements ] -> [3. System Design] -> [4. Implementation]
[   Feasibility     ]    [   Analysis     ]    [  (ERD / UI /   ]    [    (Coding)     ]
                         [     (SRS)      ]    [  Architecture) ]            |
                                                                             v
[7. Maintenance     ] <- [6. Deployment & ] <----------------------- [5. Testing & QA  ]
[ (Corrective /     ]    [   User Training]                          [ (Unit / Int /   ]
[  Adaptive / Perf) ]                                                [  System / UAT)  ]
```

1. **Planning & Feasibility Study:** Define project scope, schedule, budget, and technical/economic/operational feasibility.
2. **Requirements Analysis:** Gather functional and non-functional user needs into a formal **SRS (Software Requirements Specification)**.
3. **System Design:** Convert SRS into high-level architecture, database schemas (ERDs), API contracts, security models, and UI wireframes.
4. **Implementation (Coding):** Engineers write modular, version-controlled source code adhering to the design specification.
5. **Testing & Quality Assurance:** Run Unit, Integration, System, Performance, and User Acceptance Testing (UAT) to uncover defects before launch.
6. **Deployment:** Release to production (direct/big-bang, phased, pilot, or parallel cutover) along with user documentation and training.
7. **Maintenance:** Sustain the live system via **corrective** (bug fixes), **adaptive** (OS/regulatory changes), and **perfective** (new features/tuning) updates.

- **Common SDLC Process Models:** **Waterfall** (linear sequential phases), **Agile / Scrum** (short iterative sprints), **V-Model** (paired verification/testing), **Iterative**, and **Spiral** (explicit risk-driven cycles).

### Why This Works & Why Not

- **Why Cloud Works (and When It Doesn't):** Elastic scaling handles sudden traffic spikes (e.g., exam results day or Eid sales) without buying permanent idle servers. However, unmonitored cloud usage can cause runaway bills, vendor lock-in, or data-sovereignty headaches when strict local hosting is legally mandated.
- **Why Freelancing Works (and Its Limits):** Freelancing unlocks global talent demand regardless of local job scarcity, yet fails for individuals who lack self-discipline, client communication, or financial buffers during dry spells.
- **Why SDLC Works (and Why Rigid Models Fail):** Catching a missing requirement during Phase 2 costs a fraction of fixing a broken architecture after Phase 6 deployment. Still, rigid sequential **Waterfall** fails when user requirements evolve mid-project -- which is why modern software teams favor iterative **Agile** sprints.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. Give each of the three short notes its own bold heading (`(i)`, `(ii)`, `(iii)`) with balanced length so no single sub-part gets starved of marks.
2. Under **Cloud Computing**, explicitly include **IaaS, PaaS, SaaS** (with 1 example each) plus **Public/Private/Hybrid** deployment models.
3. Under **Freelancing**, cover both **Advantages** (flexibility, global foreign earnings) and **Challenges** (irregular income, self-management) for a balanced analytical tone.
4. Under **SDLC**, draw the **7-phase horizontal flow diagram**, briefly list deliverables (Feasibility, SRS, Design, Code, Testing, Deployment, Maintenance), and name 2–3 models (Waterfall, Agile, Spiral).

### High-Yield Exam Traps
- **Trap 1 -- Misidentifying the Costliest SDLC Phase:** Initial coding is NOT the most expensive phase -- **Maintenance** accounts for roughly **60–70%** of a system's total lifecycle cost!
- **Trap 2 -- Confusing PaaS and SaaS:** **PaaS** gives *developers* a platform to build and deploy their own apps (e.g., Heroku, App Engine); **SaaS** gives *end users* a finished ready-to-use app (e.g., Gmail, Microsoft 365).
- **Trap 3 -- Writing One-Sided Notes on Freelancing:** Exam rubrics reward mentioning both economic opportunity *and* operational risks (variable income, no employer benefits).
