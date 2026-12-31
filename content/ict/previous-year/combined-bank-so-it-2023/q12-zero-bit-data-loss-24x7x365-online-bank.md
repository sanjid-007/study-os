---
id: cb-so-it-2023-q12
title: Achieving 0-Bit Data Loss in a 24x7x365 Online Bank Operation
track: ict
trackLabel: ICT & Computer
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: High Availability, Disaster Recovery (RPO=0) & Data Protection
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 12
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. '0-bit data loss' means achieving RPO = 0 (Recovery Point Objective = zero lost committed transactions) even during hardware failure, cyberattack, or natural disaster.\n2. Core pillar: Synchronous real-time replication across geographically separated Active-Active data centers + ACID transactions with Write-Ahead Logging (WAL) and RAID storage.\n3. Layer on immutable encrypted 3-2-1 backups (against ransomware), end-to-end encryption, MFA/RBAC, DLP, SIEM monitoring, and regular Disaster Recovery failover drills."
memoryHook: "Twin vaults writing every entry in sync (RPO=0) + locked daily photo copies off-site (immutable backups) + fire alarms (SIEM/DLP) + monthly fire drills (DR testing)."
tags:
  - zero-data-loss
  - rpo-zero
  - disaster-recovery
  - high-availability
  - replication
  - banking-security
  - combined-bank
  - written
---

## Problem Statement

To achieve a **"0-bit data loss"** for its **24 x 7 x 365** banking operation, what steps or technologies should an online bank employ to safeguard its data against any potential threats of data loss?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **TrustBank** promises its customers something extraordinary: *"Even if a server catches fire, a power line snaps, a flood hits Dhaka, or a hacker attacks at 3:00 AM on Eid night, **not a single taka of any confirmed deposit or transfer will ever disappear**, and our app will stay online!"*

How could any human organization actually keep a promise that strict? Not with one single lock — it takes **six overlapping safety nets**:

1. **Twin Writers Writing Together in Two Different Cities:**
   Whenever a clerk writes down "Rahim deposited 50,000 taka," she does NOT hand Rahim his receipt until a **twin clerk in a second safe building miles away** has written the exact same line and shouted *"Confirmed!"* That way, if Building A loses power one second later, Building B already holds every single confirmed line — zero lines lost!

2. **A Step-by-Step Ink Diary Before Touching the Main Ledger:**
   Before changing any account balance, the clerk writes the exact change in an **unbreakable diary** first. If the lights flicker halfway through transferring money from Rahim to Karim, the bank checks the diary when the lights return and either finishes cleanly or cancels cleanly — never losing money in mid-air!

3. **Unchangeable Sealed Snapshots Stored Far Away:**
   What if a dishonest insider or extortionist tries to erase or scramble BOTH live buildings at once? Every hour, the bank takes a sealed snapshot copy and locks it inside a **write-once vault** where nobody — not even the bank's own staff — is allowed to overwrite or delete it until its lock timer expires!

4. **Backup Doors, Generators & Traffic Directors:**
   If one teller machine breaks, an automatic door guide instantly routes waiting customers to healthy machines without dropping the line, while dual power generators and dual internet roads ensure a single cut wire never stops the building.

5. **Guards, ID Badges, X-Ray Scanners & 24/7 Watchtower:**
   Only verified staff with two-step badges can enter specific rooms; secret envelopes stay sealed during travel and storage; exit-door scanners block anyone from sneaking out customer lists; and a 24/7 watchtower watches every door log in real time.

6. **Regular Fire Drills:**
   A fire plan sitting in a dusty binder is useless during a real fire! Every few months, the bank deliberately switches off Building A in a controlled test to prove Building B really takes over with zero missing records.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **"Zero confirmed deposits ever lost"** | **RPO = 0 (Recovery Point Objective = Zero)** -- Zero-bit data loss after any committed transaction. |
| **"App stays online 24x7x365"** | **High Availability (HA) & Near-Zero RTO** -- Active-active clustering, failover, and redundant power/network links. |
| **Twin clerks confirming in two cities before receipt** | **Synchronous Real-Time Replication** -- Commit succeeds only after both Primary and Standby/Secondary sites write the data. |
| **Ink diary written before touching main ledger** | **ACID Transactions & Write-Ahead Logging (WAL)** -- Guarantees atomicity, durability, and Point-in-Time Recovery (PITR). |
| **Write-once sealed off-site snapshots** | **Immutable / Air-Gapped 3-2-1 Backups** -- Protects backups from ransomware encryption or insider deletion. |
| **Guards, 2-step badges, exit scanners & watchtower** | **Encryption (TLS/AES-256), MFA/RBAC, DLP & SIEM** -- Prevents unauthorized theft, tampering, and leakage while alerting in real time. |
| **Regular controlled Building A shut-off tests** | **Disaster Recovery (DR) Drills & Failover Testing** -- Verifies recovery procedures actually achieve RPO=0 under real conditions. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Architecture for RPO = 0 (Zero-Bit Data Loss) & 24x7x365 Availability

```text
                       [ Customers (Web / Mobile / ATM) ]
                                       |
                        [ Global Load Balancer + WAF / DDoS ]
                              /                  \
                             v                    v
        +----------------------------+    +----------------------------+
        | Primary Data Center (DC)   |    | Disaster Recovery (DR) DC  |
        | (Active Core Banking DB)   |<==>| (Hot Standby / Active DC)  |
        | - RAID 10 / Redundant SAN  |Sync| - Real-Time Sync Replica   |
        | - ACID + WAL Journaling    |Repl| - Automatic Failover       |
        +----------------------------+    +----------------------------+
                       |
                       v  (Encrypted Continuous Archiving)
        +---------------------------------------------+
        | Immutable / Air-Gapped Off-Site Backups     |
        | (WORM Storage + 3-2-1 Rule + PITR Archive)  |
        +---------------------------------------------+
```

### Six Essential Technology & Process Pillars

1. **Synchronous Data Replication & Storage Redundancy (Core of RPO = 0):**
   - **Synchronous Replication:** Every database `COMMIT` is written to both the Primary Data Center and a remote Disaster Recovery (DR) / Standby site before acknowledging success to the customer (using database clustering like Oracle Data Guard Maximum Protection, SQL Server Always On Synchronous Commit, or synchronous SAN replication).
   - **Storage Redundancy (RAID 10 / Erasure Coding):** Protects against sudden individual hard-disk/SSD failures without interrupting operations.
   - **ACID & Write-Ahead Logging (WAL):** Ensures atomic, durable commits and enables **Point-in-Time Recovery (PITR)** to the exact second before any logical corruption.

2. **Immutable, Encrypted Backup & Recovery (3-2-1-1-0 Strategy):**
   - Maintain at least **3** copies of data on **2** different media types, **1** copy off-site, **1** copy **immutable / air-gapped (WORM — Write Once, Read Many)** so ransomware or rogue admins cannot delete it, and **0** errors verified via automated restore tests.
   - Encrypt all backups at rest using **AES-256** with hardware-secured key management (HSM).

3. **High Availability (HA) & Business Continuity (24x7x365):**
   - **Active-Active / Hot-Standby Clustering** with automatic failover and load balancing across redundant servers, dual ISPs, and Tier-III/IV data centers (UPS + dual generators).
   - **Zero-downtime patching & rolling upgrades** so maintenance never takes the bank offline.

4. **Defense-in-Depth Data Security:**
   - **Encryption Everywhere:** **TLS 1.3** for data in transit and **AES-256** (Transparent Data Encryption) for data at rest.
   - **Access Control & Zero Trust:** **Multi-Factor Authentication (MFA)**, **Role-Based Access Control (RBAC)**, Principle of Least Privilege, and **Privileged Access Management (PAM)** for DBAs.
   - **Data Loss Prevention (DLP):** Detects and blocks unauthorized copying, emailing, or USB exfiltration of sensitive customer records.

5. **Real-Time Monitoring, Auditing & Threat Response:**
   - **SIEM (Security Information & Event Management) + 24/7 SOC:** Correlates database, firewall, and server logs in real time to catch intrusion or mass-deletion attempts instantly.
   - **Tamper-Evident Audit Trails:** Immutable logs recording every read, update, and schema change.
   - **Regular Vulnerability Assessments & Penetration Testing (VAPT)** plus rapid security patching.

6. **Governance, Compliance & Regular DR Drills:**
   - **Incident Response Plan (IRP) & Business Continuity Plan (BCP)** with defined **RPO = 0** and minimal **RTO** targets.
   - **Scheduled Failover Drills:** Periodically cut over live banking traffic to the DR site to verify zero data loss in practice.
   - **Employee Security Awareness** (anti-phishing training) and compliance with **Bangladesh Bank ICT Security Guidelines**, **ISO 27001**, and **PCI-DSS**.

### Why This Works & Why Not

- **Why Asynchronous Replication is NOT enough for 0-bit data loss:** In *asynchronous* replication, the Primary commits first and ships changes to DR a few milliseconds or seconds later. If Primary explodes during that gap, those in-flight transactions are permanently lost (`RPO > 0`)! Only **synchronous replication** guarantees `RPO = 0`.
- **Why Replication alone does NOT replace Immutable Backups:** If a bug or attacker runs `DROP TABLE accounts` or encrypts data with ransomware, real-time replication faithfully copies that *corruption* to the DR site instantly! Immutable, point-in-time backups are the only defense against logical corruption and ransomware.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **Opening Definition (1 mark):** Explicitly translate `"0-bit data loss"` into **RPO = 0 (Recovery Point Objective = 0)** and `"24x7x365"` into **High Availability (near-zero RTO)**.
2. **Mini Architecture Diagram (1.5 marks):** Primary DC <-> Synchronous Replication <-> DR Site + Immutable Off-Site Backups.
3. **6 Crisp Pillar Sections (6.5 marks):**
   - Synchronous Replication + RAID + ACID/WAL
   - Automated Encrypted Immutable 3-2-1 Backups + PITR
   - High Availability (Load Balancing, Auto-Failover, Tier-III/IV DC)
   - Security Controls (TLS/AES-256, MFA/RBAC/PAM, DLP)
   - Monitoring & Auditing (SIEM/SOC, Immutable Audit Logs, VAPT)
   - Governance & Regular DR Drills (BCP/IRP, Training, Compliance)
4. **1-Line Closing Insight (1 mark):** Note why replication guards against *hardware/site failure* while immutable backups guard against *ransomware and human error*.

### Common Exam Traps
- **Trap 1:** Confusing **RPO** and **RTO**.
  - **RPO (Recovery Point Objective)** = maximum tolerable **data loss** (here, `0 bits`).
  - **RTO (Recovery Time Objective)** = maximum tolerable **downtime** (how fast service comes back).
- **Trap 2:** Saying "daily backups alone achieve 0-bit data loss." Wrong! If a server dies at 4 PM and your last backup was at midnight, you just lost **16 hours of bank transactions**!
- **Trap 3:** Forgetting **synchronous** replication — asynchronous replication cannot guarantee zero-bit data loss during a sudden disaster.
