---
id: cb-so-it-2024-q19
title: IT Disaster Recovery Plan (DRP) & Business Continuity Planning (BCP) for a Data Centre
track: ict
trackLabel: ICT & Computer
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: Disaster Recovery, Business Continuity, RPO/RTO & DR Sites
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 19
hasErrata: false
inMistakeVault: true
quickSummary: "1. An IT Disaster Recovery Plan (DRP) is the technical playbook for failing over and restoring IT systems, networks, and data after a disruption; Business Continuity Planning (BCP) is the broader organization-wide strategy keeping entire business services running (people, branches, suppliers, comms, AND IT).\n2. Every data centre DR/BCP roadmap starts with Risk Assessment & Business Impact Analysis (BIA), setting two key metrics: RPO (max tolerable data loss looking backward) and RTO (max tolerable downtime looking forward).\n3. Six-step plan: Risk/BIA -> Tiered RPO/RTO -> 3-2-1-1-0 Immutable Backups -> Right-sized DR Site (Hot / Warm / Cold / DRaaS) -> Offline Runbooks, Roles, Comms & Failback -> Periodic Failover Drills."
memoryHook: "Whole hospital survival plan during a cyclone = BCP; engineering team restoring power & patient records = IT DRP. RPO looks BACK (how many minutes of unsaved notes can be lost); RTO looks FORWARD (how fast systems must return online)."
version: 2
tags:
  - infrastructure
  - disaster-recovery
  - business-continuity
  - rpo-rto
  - hot-warm-cold-site
  - combined-bank
  - written
---

## Problem Statement

**What do you understand about the IT Disaster Recovery Plan? Describe your approach to disaster recovery and business continuity planning for the data centre of your office.**

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a powerful coastal cyclone strikes your city at midnight, flooding the basement power room of a major 24-hour hospital and knocking out all main electricity and telephones.

Immediately, **two closely linked survival plans** swing into action:
- **Plan A (The Whole-Hospital Survival Plan):** How do doctors keep treating emergency patients? Which nearby ambulances get rerouted? How do nurses coordinate by battery-powered walkie-talkies? Where do pharmacies ship emergency oxygen tanks, and how does the front desk keep admitting patients smoothly until the storm passes? This covers **every single department, person, building, and customer** so the hospital keeps serving the community!
- **Plan B (The Technical Power & Patient-Records Restoration Playbook):** Inside that larger hospital survival plan sits a specialized playbook run strictly by the **engineering and records team**. Its exact mission is to switch emergency power on, bring the patient record system and lab equipment back to life at a safe remote facility, protect patient charts from being lost, and later move everything cleanly back once the flooded basement is repaired!

Now suppose you were hired *six months before the cyclone* to design both plans for your office. How do you decide what to build without either going bankrupt or leaving the business exposed? You walk through **six logical, commonsense steps**:

1. **Rank What Hurts Most First:** List every realistic danger (flood, fire, power blackout, theft, sabotage) and separate life-or-death services from "can-wait" services. The emergency ICU ward cannot stop for even 10 minutes (**Priority 1**), routine appointment reminders can wait half a day (**Priority 2**), and old archived brochures from 2018 can wait a week (**Priority 3**)!
2. **Ask Two Crystal-Clear Time Questions for Every Priority:**
   - **Looking BACKWARD:** *"If the lights die right this second, how many minutes of freshly written patient notes can we safely afford to lose?"* (Maybe **0 to 5 minutes** for the ICU, vs. **4 hours** for routine paperwork.)
   - **Looking FORWARD:** *"Starting from the moment the disaster hits, how many minutes or hours can patients wait before the system MUST be working again?"* (Maybe **under 1 hour** for the ICU, vs. **8 hours** for routine paperwork.)
3. **Never Keep All Record Copies in One Flooded Basement:** Keep **3 copies** of every vital record across **2 different kinds of storage**, ship at least **1 copy to a safe city outside the flood zone**, lock **1 copy inside a sealed tamper-proof safe** that even a thief with a master key cannot erase, and inspect the copies regularly so you confirm **0 damaged pages**!
4. **Pick the Right Backup Building for Your Budget:**
   - **Fully-Staffed Ready Mirror Clinic (Fastest, Most Expensive):** Already has power, beds, equipment, and live up-to-the-second copies of every patient chart -- open the doors and resume work in **minutes**!
   - **Partially-Equipped Reserve Clinic (Balanced Cost & Speed):** Has electricity, air conditioning, and empty beds ready -- just bring in your latest saved charts and start operating within **a few hours**.
   - **Empty Rented Building Shell (Cheapest, Slowest):** Four walls and basic power only -- after a flood, you still have to buy, ship, and set up every bed and machine from scratch, taking **days or weeks**.
5. **Write Clear Paper Checklists, Assign Leaders & Plan the Trip Home:** Put exact step-by-step instructions in **printed binders** (because electronic screens may be dead!), assign clear captains (Emergency Commander, Records Captain, Communications Captain) with a printed phone tree, and write down how to safely **move all new charts back home** once the main building dries out!
6. **Practice Fire Drills Before a Real Storm Hits:** A survival binder sitting untouched on a dusty shelf for three years always fails during a real cyclone! Every few months, run practice drills -- test opening the sealed off-site copies, rehearse switching to the backup clinic, time how fast the team actually finishes, and update the binder whenever equipment or staff change.

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Whole-hospital survival plan (doctors, ambulances, suppliers, comms)** | **Business Continuity Plan (BCP)** -- organization-wide strategy keeping essential business operations alive during and after a crisis. |
| **Engineering playbook restoring power, equipment & patient charts** | **IT Disaster Recovery Plan (DRP)** -- the IT-focused subset of BCP restoring servers, networks, databases, and applications after a disruption. |
| **Listing dangers & ranking ICU (Tier 1) vs. old archives (Tier 3)** | **Risk Assessment & Business Impact Analysis (BIA)** -- identifies threats, ranks application criticality, and quantifies financial/regulatory downtime impact. |
| **"How many minutes of notes can we lose looking BACKWARD?"** | **RPO (Recovery Point Objective)** -- maximum tolerable data loss measured backward in time from the disaster to the last good backup/replica. |
| **"How fast must we be running again looking FORWARD?"** | **RTO (Recovery Time Objective)** -- maximum tolerable downtime measured forward from the disaster until systems are restored (must be `< MTD`). |
| **3 copies, 2 formats, 1 distant city, 1 tamper-proof safe, 0 errors** | **3-2-1-1-0 Backup & Replication Strategy** -- 3 copies, 2 media types, 1 off-site, 1 immutable/air-gapped (ransomware-proof), 0 restore-verification errors. |
| **Ready Mirror Clinic / Partially-Equipped Reserve / Empty Building Shell** | **Hot Site / Warm Site / Cold Site** (plus cloud **DRaaS**) -- tiered DR facilities balancing recovery speed (RTO) against budget. |
| **Printed binders, captains, phone tree & moving charts back home** | **Offline Recovery Runbooks, DR Team Roles, Out-of-Band Comms & Failback Plan** -- structured failover and safe failback back to primary DC. |
| **Practicing cyclone fire drills & timing the team** | **DR Drills (Tabletop, Restore Tests & Full Failover Simulations)** -- proves actual RTO/RPO compliance and keeps the DRP current. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is an IT Disaster Recovery Plan (DRP)?

An **IT Disaster Recovery Plan (DRP)** is a formal, documented set of technical policies, infrastructure designs, and step-by-step recovery procedures engineered to **protect, fail over, and rapidly restore** critical IT assets (data centre servers, databases, storage arrays, networks, and applications) following a natural disaster, cyberattack (e.g., ransomware), power/hardware failure, or severe human error -- minimizing both **service downtime** and **data loss**.

| Dimension | Business Continuity Plan (BCP) | IT Disaster Recovery Plan (DRP) |
|---|---|---|
| **Scope** | **Enterprise-wide** (staff, branches, vendors, legal, customer service, workspaces, AND IT) | **IT-focused subset of BCP** (data centre, servers, databases, networks, apps) |
| **Core Objective** | Maintain essential business delivery *during* and *after* a disruption | Restore IT infrastructure and data within target **RPO** and **RTO** limits |
| **Operational Focus** | Proactive business survival and alternative workflows | Technical failover, backup restoration, and post-crisis failback |

### Visual Timeline: RPO vs. RTO

```
  Last Backup / Sync               DISASTER HITS!                 Systems Restored
  ==========[*]======================[ X ]=============================[*]========> Time
             |<-------- RPO --------->|<------------- RTO ------------->|
             |  Max tolerable DATA    |   Max tolerable DOWNTIME        |
             |  LOSS (looks BACK)     |   (looks FORWARD; RTO < MTD)    |
```

- Achieving near-zero **RPO** (e.g., `0-5 min`) requires **synchronous or near-synchronous replication** / continuous WAL/redo log shipping.
- Achieving near-zero **RTO** (e.g., `< 15 min`) requires an active **Hot Site** or automated cloud **DRaaS** failover.

---

### Part 2: Six-Step Approach to DR & BCP for an Office Data Centre

#### Step 1: Risk Assessment & Business Impact Analysis (BIA)
- **Threat Identification:** Catalog natural risks (flood, fire, earthquake), utility failures (grid outage, cooling failure, ISP fiber cut), hardware faults, cyberattacks (ransomware/wiper malware), and human error.
- **Asset Tiering:** Group office systems by business impact:
  - **Tier 1 (Mission-Critical):** Core ERP / Banking / Payment Switch, Active Directory, Core Database.
  - **Tier 2 (Business-Important):** Email, HR/Payroll, Internal File Shares.
  - **Tier 3 (Non-Critical):** Archival portals, dev/test servers.
- **Impact Quantification:** Estimate revenue loss per hour, regulatory penalties, and customer trust damage to justify DR spending.

#### Step 2: Establish Formal RPO, RTO & MTD Targets
- Obtain executive sign-off on clear numeric recovery targets per tier:
  - *Tier 1 Example:* `RPO <= 5 minutes` (or `0` via synchronous mirroring), `RTO <= 1 hour`.
  - *Tier 2 Example:* `RPO <= 4 hours`, `RTO <= 8 hours`.
- Guarantee that every system's `RTO` stays strictly shorter than its **MTD (Maximum Tolerable Downtime)** -- the point beyond which outage causes irreversible business harm.

#### Step 3: Architect a Resilient 3-2-1-1-0 Backup & Replication Strategy
- **3** total copies of critical data (1 production + 2 backup copies),
- **2** distinct storage media/tiers (e.g., local SAN/NAS snapshots + off-site object storage or tape),
- **1** geographically **off-site** copy (outside the primary city's flood/power/seismic zone),
- **1** **immutable / air-gapped** copy (Write-Once-Read-Many so ransomware cannot encrypt or wipe backups),
- **0** errors verified via automated checksums and regular scheduled test restores.

#### Step 4: Provision Right-Sized Disaster Recovery Sites

| DR Site Type | Infrastructure Readiness | Cost | Typical RTO | Ideal Workload Tier |
|---|---|---|---|---|
| **Hot Site** | Fully built mirror DC with live servers, network, power, and real-time replicated data | **Highest** | **Minutes** (near-zero) | Tier-1 mission-critical financial/core systems |
| **Warm Site** | Ready space, power, cooling, network & standby hardware; requires restoring/syncing recent backups | **Moderate** | **Hours** (e.g., 2-12 hrs) | Tier-2 core enterprise office apps |
| **Cold Site** | Bare facility with power/cooling shell only; servers must be delivered, racked, installed, and restored | **Lowest** | **Days to Weeks** | Tier-3 non-urgent systems or constrained budgets |

*(Modern enterprise offices frequently blend on-premise infrastructure with **Cloud DRaaS -- Disaster Recovery as a Service** in a geographically distant region to achieve Warm/Hot RTO without paying full-time physical data-centre rent.)*

#### Step 5: Document Offline Runbooks, Roles, Communications & Failback
- **Dependency-Ordered Runbooks:** Document exact restoration order (`Network/Firewall -> Active Directory & DNS -> Core Database -> Application Tier -> Smoke Tests`) stored both digitally AND in **printed/offline copies** (since corporate wiki/intranet may be unreachable!).
- **DR Command Structure & Comms:** Assign an Incident Commander, DBA Lead, Network/Security Lead, Facilities Lead, and Stakeholder Liaison with out-of-band communication channels (SMS/WhatsApp/phone tree) for staff, management, regulators, and clients.
- **Explicit Failback Procedure:** Document how transactions captured at the DR site will be cleanly synchronized back to the repaired primary data centre without data split-brain or loss.

#### Step 6: Continuous Testing, Training & Maintenance
- Conduct quarterly **backup restoration tests**, semi-annual **tabletop walkthroughs**, and at least annual **live failover/failback drills** measuring real achieved RTO/RPO against SLA targets.
- Treat DRP/BCP as a **living document** -- update immediately after new app deployments, IP/network changes, hardware refreshes, or staff turnover.

### Why This Works & Why Not Other Approaches

- **Why NOT just take nightly USB/NAS backups inside the same server room?** A single server-room fire, flood, or ransomware attack instantly destroys *both* the live servers and the local backup disk -- giving you 100% permanent data loss! Off-site + immutable (`3-2-1-1-0`) storage eliminates single-site and ransomware wipeout.
- **Why NOT put EVERY office system in an expensive Hot Site?** Building a 1:1 live mirrored Hot Site for low-priority Tier-3 archives wastes millions in hardware and licensing without business justification. **BIA-driven Tiering** puts Hot-Site spend strictly on Tier-1 revenue/regulatory systems and uses economical Warm/Cold/Cloud tiers for lower-priority workloads.

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Define IT DRP** cleanly + include the concise **BCP vs. DRP** distinction (2-3 marks).
2. **Draw the RPO vs. RTO timeline diagram** -- clearly labeling backward data loss vs. forward downtime (2 marks).
3. **Present the 6-Step Data Centre DR/BCP Approach** (Risk & BIA -> RPO/RTO -> 3-2-1-1-0 Backups -> Hot/Warm/Cold Site table -> Runbooks/Roles/Comms/Failback -> Regular Drills & Maintenance) (5-6 marks).

### High-Yield Exam Traps
- **RPO vs. RTO Reversal (Most Common Exam Mistake!):** Memorize **"P = Past (Point in time -> Data loss)"** and **"T = Time forward (Downtime until restored)"**.
- **Hot vs. Warm vs. Cold Ordering:** **Hot** = fastest RTO (minutes), highest cost; **Warm** = moderate RTO (hours), medium cost; **Cold** = slowest RTO (days/weeks), lowest cost.
- **Failover vs. Failback:** **Failover** shifts traffic from failed primary DC -> DR site; **Failback** shifts operations back from DR site -> restored primary DC once stable.
- **Untested Backups Are Not Backups:** Always mention **periodic restore tests and failover drills** -- examiners specifically look for continuous testing and maintenance!
