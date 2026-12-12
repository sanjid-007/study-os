---
id: cb-ame-2024-q6
title: Data Center Cooling Backup Generator Selection Criteria
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: Backup Power, Cooling Continuity & TCO Evaluation
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 6
sourcePage: Compact IT p.305-306
hasErrata: false
inMistakeVault: false
memoryHook: "For mission-critical data center cooling backup, choose an automatic Diesel Standby Generator (paired with ATS + UPS/rectifier for DC loads) for instant start, high torque, and on-site fuel autonomy."
version: 1
tags:
  - infrastructure
  - data-center
  - power-backup
  - combined-bank
  - bibm
  - written
---

## Problem Statement

To maintain a data center cooling system where backup power (including DC load support) is required, which type of generator do you prefer based on **fuel type, generator type, cost, energy efficiency, and budget**?

## Structured Evaluation Across All 5 Factors

| Evaluation Factor | Primary Options | Engineering Trade-Off & Preference |
|---|---|---|
| **1. Fuel Type** | **Diesel** vs. Natural Gas vs. Propane | **Diesel preferred** for Tier III/IV data centers: highest energy density, fast load-step acceptance for HVAC compressor startup surges, and self-contained on-site fuel storage (independent of municipal gas pipeline failures). Natural gas is cleaner where a redundant utility line exists. |
| **2. Generator Type** | **Standby (with ATS)** vs. Portable | **Automatic Standby Generator with Automatic Transfer Switch (ATS)** is mandatory -- starts within 10–15 seconds of utility outage while UPS bridges the gap. For DC loads, pair an AC standby generator with a high-efficiency **rectifier + 48V/380V DC bus** (or dedicated DC genset). |
| **3. Cost (CAPEX + OPEX)** | Initial purchase vs. fuel & maintenance | Standby diesel carries higher upfront CAPEX (enclosure, ATS, fuel tank) than portable units, but lower downtime risk and predictable fuel/maintenance OPEX over a 15–20 year service life. |
| **4. Energy Efficiency** | Variable-speed / smart load-bank units | Select EPA/Tier-compliant modern diesel units sized at **70%–80% rated load** (peak thermal efficiency) with automatic load management to prevent wet-stacking and fuel waste. |
| **5. Budget Alignment** | Procurement + installation + ongoing fuel | Match kVA sizing strictly to cooling + critical IT load (`N+1` redundancy if budget permits), balancing upfront acquisition against SLA outage penalties. |

## Recommended Decision Statement (Exam Conclusion)

For a mission-critical bank data center cooling system, an **Automatic Standby Diesel Generator (with ATS and UPS/rectifier DC coupling)** is preferred because it delivers fast automatic transfer, handles high inductive HVAC compressor inrush currents, guarantees on-site fuel autonomy during utility blackouts, and offers the strongest reliability-to-cost ratio within enterprise uptime budgets.
