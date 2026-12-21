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
quickSummary: "1. An IT Disaster Recovery Plan (DRP) is the technical playbook for restoring IT infrastructure, servers, networks, and data after a disruption; Business Continuity Planning (BCP) is the broader organizational strategy keeping entire business operations running (people, branches, vendors, comms, AND IT).\n2. Every data centre DR/BCP strategy starts with Risk Assessment & Business Impact Analysis (BIA), which defines two vital metrics: RPO (max tolerable data loss backward in time) and RTO (max tolerable downtime forward until recovery).\n3. Complete approach: BIA -> Set RPO/RTO -> 3-2-1-1-0 Backup Strategy -> Choose DR Site (Hot / Warm / Cold) -> Document Runbooks & Stakeholder Comms -> Run Periodic Failover/Failback Drills."
memoryHook: "BCP = keeping the whole hospital open during a blackout; DRP = restarting the hospital's IT servers cleanly. RPO looks BACK (how much data you can lose); RTO looks FORWARD (how fast you must be back online)."
version: 1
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

## Story Analogy: Keeping a Hospital Running vs. Rebooting Its Power & IT

Imagine a major cyclone hits the city and knocks out power to a hospital:
- **BCP (Business Continuity Planning)** is the **entire hospital survival strategy** -- how doctors keep treating patients, how ambulances reroute, where staff communicate, how pharmacy supplies arrive, and how billing continues during the storm (**whole organization**).
- **IT DRP (Disaster Recovery Plan)** is the **specialized engineering playbook** inside BCP that specifically switches the hospital's servers, patient database, and network over to backup generators or a remote mirror data centre and brings IT systems safely back online (**IT infrastructure & data**)!

And when deciding how much to spend on backup sites, management answers just **two everyday questions**:
1. **RPO (Recovery Point Objective):** *"If the power dies right now, how many minutes of unsaved work can we afford to lose?"* (Looks **backward** to the last backup.)
2. **RTO (Recovery Time Objective):** *"How many minutes/hours can customers wait before systems MUST be running again?"* (Looks **forward** to restoration.)

## What Is an IT Disaster Recovery Plan (DRP)?

An **IT Disaster Recovery Plan (DRP)** is a structured, documented set of technical policies, tools, and step-by-step procedures designed to **protect, fail over, and rapidly restore** critical IT infrastructure (servers, databases, storage, networks, and applications) following a natural disaster, cyberattack (e.g., ransomware), hardware failure, or human error -- minimizing both **downtime** and **data loss**.

### DRP vs. BCP at a Glance

| Dimension | Business Continuity Plan (BCP) | IT Disaster Recovery Plan (DRP) |
|---|---|---|
| **Scope** | **Organization-wide** (people, branches, suppliers, legal, customer service, AND IT) | **IT-focused subset of BCP** (data centre, servers, networks, databases, apps) |
| **Primary Goal** | Keep essential business services operating *during* and *after* a crisis | Restore IT systems and data within defined **RTO** and **RPO** targets |
| **Focus** | Proactive operational continuity | Technical failover, data restoration, and failback |

## Understanding RPO vs. RTO on a Disaster Timeline

```
  Last Backup/Replication          DISASTER HITS!                Systems Restored
  ==========[*]======================[ X ]============================[*]========> Time
             |<-------- RPO --------->|<------------- RTO ------------>|
             |  Max tolerable DATA    |   Max tolerable DOWNTIME       |
             |  LOSS (looks back)     |   (looks forward)              |
```

- **Tight RPO (e.g., 0–5 minutes)** requires **synchronous/near-synchronous replication** or continuous transaction-log shipping.
- **Tight RTO (e.g., < 15 minutes)** requires a **Hot Site** or active-active cloud failover.

## Step-by-Step Approach to DR & BCP for an Office Data Centre

### Step 1: Risk Assessment & Business Impact Analysis (BIA)
- **Identify Threats:** Natural disasters (flood, fire, earthquake), power/cooling outages, ransomware/cyberattacks, hardware failure, ISP fiber cuts, and operator errors.
- **Classify Critical Systems (Tiering):** Rank applications by business criticality (e.g., **Tier 1 Mission-Critical:** Core Banking / ERP / Active Directory; **Tier 2 Important:** Email, HR portal; **Tier 3 Non-Critical:** Internal archives).
- **Assess Impact:** Quantify financial loss per hour of downtime, regulatory penalties, and reputational damage.

### Step 2: Define Concrete Recovery Objectives (RPO, RTO & MTD)
- Set explicit SLA targets per tier with executive sign-off:
  - *Example Tier-1 Core Database:* `RPO <= 5 minutes` (or `0` via sync replication), `RTO <= 1 hour`.
  - *Example Tier-2 Internal Apps:* `RPO <= 4 hours`, `RTO <= 8 hours`.
- Ensure `RTO` is always strictly shorter than **MTD (Maximum Tolerable Downtime)**.

### Step 3: Implement a Resilient 3-2-1-1-0 Backup & Replication Strategy
- **3** copies of critical data (1 production + 2 backups),
- **2** different storage media (e.g., local SAN/NAS + off-site object storage/tape),
- **1** geographically **off-site** copy (different flood/seismic/power zone),
- **1** **immutable / air-gapped** copy (protected from ransomware deletion or encryption),
- **0** errors confirmed through automated integrity checksums and restore verification.

### Step 4: Establish Appropriate Disaster Recovery Sites

| DR Site Type | Readiness Level | Cost | Typical RTO | Best For |
|---|---|---|---|---|
| **Hot Site** | Fully equipped mirror data centre with live hardware, power, network, and real-time replicated data | **Highest** | **Minutes** (near-zero) | Tier-1 mission-critical banking/payment systems |
| **Warm Site** | Pre-configured racks, power, cooling, and network ready; servers present but need recent backup restoration & sync | **Moderate** | **Hours** (e.g., 2–12 hrs) | Tier-2 enterprise business applications |
| **Cold Site** | Empty building shell with basic power/cooling/space only; hardware must be procured/shipped and installed from scratch | **Lowest** | **Days to Weeks** | Tier-3 non-urgent systems or tight budgets |

*(Modern offices increasingly pair local hardware with **DRaaS -- Disaster Recovery as a Service** in a geographically separate cloud region for cost-effective warm/hot failover.)*

### Step 5: Build Clear Runbooks, Roles & Communication Plans
- **Step-by-Step Recovery Runbooks:** Exact boot sequence (Power/Network -> AD & DNS -> Core Database -> Application Servers -> Verification Checks) stored **both digitally AND offline/printed** (since the intranet may be down!).
- **Defined DR Team Roles:** Incident Commander, DBA Lead, Network/Security Lead, Facilities Lead, and Executive/PR Liaison with up-to-date call trees.
- **Stakeholder Communication:** Pre-drafted alert channels (out-of-band SMS/WhatsApp/phone tree) for employees, management, regulators, and customers.
- **Failback Plan:** Explicitly document how to safely synchronize new transactions back to the repaired primary data centre once the crisis ends!

### Step 6: Continuous Testing, Training & Maintenance
- **Regular DR Drills:** Run semi-annual **tabletop walkthroughs**, **component restore tests**, and at least annual **full failover/failback simulations**.
- **Living Document:** Update the DRP/BCP immediately after every major hardware upgrade, new application launch, staff turnover, or drill lesson learned.

## Written Exam Angle (Full-Marks Structure)

1. **Define IT DRP** cleanly and include a crisp 2-line distinction between **DRP** (IT recovery subset) and **BCP** (whole-business continuity).
2. **Draw the RPO vs. RTO timeline diagram** -- examiners love visual clarity!
3. Walk through the **6-Step Data Centre Approach**: (1) Risk Assessment & BIA, (2) RPO/RTO Targets, (3) 3-2-1-1-0 Backup Strategy, (4) Hot/Warm/Cold DR Site Comparison Table, (5) Runbooks/Roles/Comms & Failback, (6) Drills & Continuous Maintenance.

## Exam Tips & Common MCQ Traps

- **RPO vs. RTO Mix-Up (Top Exam Trap!):** Remember **"P = Past (Point in time -> Data loss)"** and **"T = Time forward (Downtime until online)"**.
- **Hot vs. Warm vs. Cold Site Ordering:** Cost & Speed go together: **Hot** (fastest RTO, highest cost) > **Warm** (hours, medium cost) > **Cold** (days/weeks, lowest cost).
- **Failover vs. Failback:** **Failover** switches operations from primary DC -> DR site during disaster; **Failback** restores operations back from DR site -> repaired primary DC afterward.
