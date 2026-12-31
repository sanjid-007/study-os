---
id: cb-ame-2023-q7
title: Most Important Factors of a Data Center for a Banking Organization
track: ict
trackLabel: ICT & Computer
subject: it-management
subjectLabel: IT & Banking Systems
topic: Banking Data Center Design
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-ame-ahe-2023
examInstitute: Combined Bank
examPost: Assistant Maintenance / Hardware Engineer
examYear: 2023
examDate: "2023-11-23"
examAuthority: BIBM
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A banking data center runs 24/7 core transactions, ATMs, and mobile banking—so even minutes of downtime or data loss cost trust, money, and regulatory penalties.\n2. Top critical factors: Physical & Cyber Security, High Availability & Redundancy (dual power/UPS/generators, Tier III/IV), Disaster Recovery (strict RTO/RPO + off-site DR site), Low-Latency Performance, Scalability, Cooling/Environmental Control, Centralized Monitoring, Regulatory Compliance, and Redundant Network Connectivity.\n3. Always tie technical metrics like RTO (max tolerable downtime) and RPO (max tolerable data loss) directly to banking resilience."
memoryHook: "A banking data center is a 24/7 fortified hospital vault—guarded doors + cyber shields, backup generators, strict cooling, twin off-site backups (low RTO/RPO), and constant heartbeat monitors!"
tags:
  - data-center
  - banking-it
  - disaster-recovery
  - high-availability
  - rto-rpo
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Describe the most important factors of a **data center** for a **banking organization**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Running a National Central Vault That Never Sleeps:** Imagine you are designing the single most critical building for a nationwide bank. Inside this building sit all the master account ledgers for 5 million citizens, plus the nerve center controlling every ATM, debit card swipe, and salary transfer across the country—24 hours a day, including Eid holidays and cyclones.

**Scene 2 -- Nine Things You Cannot Afford to Get Wrong:** Before opening its doors, the chief engineer checks off every single life-or-death requirement:
1. **Guards & Vault Locks:** Biometric doors, CCTV cameras, and strict digital firewalls so neither burglars nor online thieves can ever touch customer records.
2. **Never-Failing Power & Spare Parts:** Two separate city electricity feeds, giant battery banks, backup diesel generators, and duplicate machines so if one component blows up, customers never notice a blink.
3. **A Twin Mirror Building Far Away:** In case a flood or earthquake hits Dhaka, a second synchronized mirror vault in another city takes over within minutes without losing a single deposit!
4. **Fast Service & Room to Grow:** Checking a card balance must take milliseconds, and there must be floor space to plug in more shelves as customer accounts double over five years.
5. **Cool, Fire-Safe Rooms & 24/7 Control Room:** Precision air-conditioning and clean-gas fire suppression keep hot machines safe while engineers watch live warning dashboards around the clock and follow strict central-bank audit laws.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT / Data Center Term & What It Does |
|---|---|
| Biometric doors, CCTV & digital shields | **Physical Security + Cybersecurity** (access control, encryption, firewalls, IDS/IPS, SOC). |
| Dual electricity feeds, battery banks & twin parts | **High Availability & Redundancy** (N+1 / 2N UPS, generators, Tier III/IV uptime $\ge 99.982\%$). |
| Twin mirror building in another city | **Disaster Recovery (DR) & Business Continuity** (strict **RTO** and **RPO** targets, active-active/active-passive DR). |
| Millisecond balance checks | **High Performance & Low Latency** (fast SAN/NVMe storage, high-speed core switching). |
| Extra shelves ready for 5-year growth | **Scalability & Capacity Planning** (modular racks, virtualization, elastic compute/storage). |
| Precision air-conditioning & gas fire suppression | **Environmental Control** (HVAC hot/cold aisle containment, FM-200/Novec fire suppression). |
| 24/7 live warning dashboards & central-bank rules | **Centralized Monitoring (DCIM/SIEM), Data Governance & Regulatory Compliance** (Bangladesh Bank ICT guidelines, PCI-DSS, ISO 27001). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### The 9 Most Important Factors of a Banking Data Center

1. **Physical & Cybersecurity (Defense-in-Depth):**
   - *Physical:* Multi-factor biometric access, mantraps, 24/7 guards, CCTV surveillance, visitor logs, and locked server racks.
   - *Cyber:* Next-gen firewalls, IDS/IPS, DDoS mitigation, end-to-end encryption (at rest and in transit), network segmentation (DMZ, core DB zone), and regular penetration audits.
2. **High Availability & Infrastructure Redundancy:**
   - Banking runs 24/7/365. Leading banks design to **Uptime Institute Tier III** ($99.982\%$ uptime, concurrently maintainable) or **Tier IV** ($99.995\%$ uptime, fault-tolerant) standards using redundant dual power feeds, UPS, standby generators, dual cooling units, and clustered servers/RAID storage.
3. **Disaster Recovery (DR) & Business Continuity:**
   - Maintains a geographically separated **DR site** (e.g., primary DC in Dhaka, DR site in a different seismic/flood zone) with clear **RTO** (*Recovery Time Objective* — maximum acceptable downtime) and **RPO** (*Recovery Point Objective* — maximum acceptable data loss, near-zero via synchronous database replication).
4. **Performance & Low Latency:**
   - Real-time ATM switches, card clearing, and RTGS/NPSB transfers demand ultra-low latency using high-IOPS all-flash SANs, optimized database clusters, and redundant high-bandwidth fiber links.
5. **Scalability & Future Readiness:**
   - Supports rapid growth in mobile banking users, QR transactions, and digital loans through modular rack architecture, server virtualization, and scalable storage without disruptive downtime.
6. **Power, Cooling & Environmental Safety:**
   - Precision HVAC with **hot-aisle / cold-aisle containment**, humidity/water-leak sensors, and clean-agent **gas fire suppression** (FM-200 / Novec 1230 — never water sprinklers over live servers!).
7. **Centralized Monitoring & Management:**
   - Continuous 24/7 NOC/SOC visibility using **DCIM** (temperature, power draw, UPS load), **SNMP/NMS** (network health), and **SIEM** (security threat correlation) to catch issues before customers are impacted.
8. **Redundant Network Interconnectivity:**
   - Multiple independent ISP/fiber fiber paths (diverse physical entry routes) connecting head office, branches, ATMs, payment gateways (VISA/Mastercard/NPSB), and the DR site.
9. **Data Governance & Regulatory Compliance:**
   - Enforces strict data classification, audit trails, retention policies, and compliance with **Bangladesh Bank ICT Security Guidelines**, **PCI-DSS** (cardholder data), and **ISO 27001**.

### Why This Works & Why Not

- **Why a banking data center must NEVER use standard water sprinklers for fire suppression:** Water destroys live electrical racks and causes massive short-circuit damage—even if the fire was tiny! Banking data centers use **clean-agent inert/chemical gas** (like FM-200 or Novec 1230) that extinguishes fire rapidly without harming electronics or leaving conductive residue.
- **Why RTO and RPO are NOT the same metric:**
  - **RTO (Time):** *"How quickly must the bank come back online after a crash?"* (e.g., within 15 minutes).
  - **RPO (Data):** *"How many minutes of transactions can we afford to lose?"* (e.g., 0 seconds with synchronous replication, or 5 minutes with async replication).
- **Why placing the DR site 2 km away in the same city fails real disaster planning:** A regional flood, power grid blackout, or earthquake hits both buildings simultaneously. True banking DR requires **geographic separation** across different risk zones.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a 2-line intro explaining why a bank's data center is mission-critical (24/7 financial transactions, zero tolerance for data loss).
2. Structure **7–8 clearly bolded factors** with 2–3 crisp lines each: **Security (Physical + Cyber)**, **High Availability & Redundancy (Tier III/IV, UPS/Generator)**, **Disaster Recovery (RTO/RPO + Off-site DR)**, **Performance & Low Latency**, **Scalability**, **Cooling & Fire Safety**, **Centralized Monitoring**, and **Interconnectivity & Regulatory Compliance (PCI-DSS / Central Bank)**.

### High-Yield Exam Traps
1. **Talking only about Cybersecurity and forgetting Physical/Power/Cooling infrastructure:** For an **Assistant Maintenance / Hardware Engineer** exam, physical layers (redundant power/UPS, HVAC cooling, clean-agent fire suppression, hardware redundancy) are just as important as firewalls!
2. **Mixing up RTO and RPO:** Remember **T = Time** to recover; **P = Point** in time of your last saved data backup (maximum tolerable data loss).
3. **Forgetting Compliance & Data Governance:** Banks are heavily regulated—mentioning **PCI-DSS**, **ISO 27001**, and central bank ICT guidelines immediately elevates your answer from generic IT to banking-grade IT.
