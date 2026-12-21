---
id: cb-ame-2024-q9
title: Bank Full Data Center-to-Cloud Migration Strategy & Implementation Plan
track: ict
trackLabel: ICT & Computer
subject: cloud-computing
subjectLabel: Cloud Computing
topic: Enterprise Cloud Migration Roadmap & Governance
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "1. Prepare (Phases 1-2): Inventory, Data Classification, 6 Rs & BB/PCI-DSS approval -> build Secure Landing Zone (VPC, IAM+MFA, BYOK/HSM, Multi-Zone DR).\n2. Move (Phases 3-4): Pilot low-risk non-critical app FIRST -> Wave Migration moving Core Banking LAST via live CDC + Blue-Green parallel run.\n3. Verify & Cutover (Phases 5-6): UAT, Ledger Reconciliation, VAPT & DR drill (RTO/RPO) -> DNS cutover, wipe old drives, FinOps & Exit Strategy."
memoryHook: "Move a bank's data center like a 24/7 jewelry shop in 3 pairs of steps: Plan & Lock the new building (Assess -> Landing Zone), Practice & Move safest-to-critical (Pilot -> Waves with CBS last), then Stress-Test & Flip the switch (VAPT/DR -> Cutover & FinOps)."
version: 2
tags:
  - cloud-computing
  - migration
  - data-center
  - banking-ict
  - finops
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Your bank wants to transform its full on-premises data center into a cloud infrastructure. Sketch a comprehensive migration strategy and implementation plan.

## Story Analogy: Moving a 24/7 Jewelry Shop (3 Easy Buckets)

Moving a bank's data center to the cloud is literally **moving a jewelry shop into a brand-new, high-security building without closing the shop for even one minute.**

Group all **6 phases** into **3 simple buckets** (2 phases per bucket) so you never forget the sequence:

```text
1. Assess & Comply -> 2. Landing Zone -> 3. Pilot -> 4. Wave Migration -> 5. VAPT & DR Drill -> 6. Cutover & FinOps
```

### Bucket 1: Prepare Before Touching a Single Box (Phases 1 & 2)

- **Phase 1 -- Count Everything & Get Permission (*Discovery & Governance*):**
  Before calling a moving truck, the owner lists everything in the old store: *"What is pure gold (customer money/PII)? What is old paper receipts? What is broken junk to throw away?"* Classify every workload using the **6 Rs** (*Rehost, Replatform, Refactor, Repurchase, Retire, Retain*), build the TCO budget, and secure approval from the **Board** and **Bangladesh Bank** (plus **PCI-DSS / ISO 27001** compliance).
- **Phase 2 -- Lock Up the New Building First (*Build the Secure Landing Zone*):**
  Never dump gold onto an empty construction site! First install steel gates, guards, CCTV, a private armored highway connecting the old shop to the new one, and a **backup vault in another city** for earthquakes: **VPC/VNet**, **IAM + MFA**, **BYOK/HSM encryption**, private interconnect/VPN, SIEM logging, and Multi-AZ / Multi-Region DR.

### Bucket 2: Move Without Losing a Single Taka (Phases 3 & 4)

- **Phase 3 -- Practice Run with Cheap Stuff (*Pilot Migration*):**
  Never test your moving plan with the diamond vault! Move just **one boring back-office room** first (like staff attendance or Dev/Test). If a truck breaks down or a door jams, zero customers notice -- and you fix your runbooks before the real move.
- **Phase 4 -- Move in Waves from Safest to Most Critical (*Wave Migration*):**
  Move the real bank in **3 careful rounds (waves)**:
  - *Wave 1 (Low risk):* Old archive records and internal reports.
  - *Wave 2 (Medium risk):* Customer mobile/web banking portals.
  - *Wave 3 (Highest risk):* The **Core Banking System (the gold vault)** -- moved **very last**, using **CDC (Change Data Capture)** live database replication and **Blue-Green / Parallel Run** so the old and new vaults stay 100% identical until the final switch.

### Bucket 3: Test, Switch On & Clean Up (Phases 5 & 6)

- **Phase 5 -- Hire Friendly Burglars & Run a Fake Fire Drill (*Validation, VAPT & DR Testing*):**
  Before letting customers inside: (1) count every single taka to verify the new ledger matches the old ledger (**Ledger Reconciliation & UAT**), (2) hire ethical hackers to test your locks (**VAPT**), and (3) pull the fake fire alarm to prove the backup city vault meets **RTO / RPO** targets (**DR Drill**).
- **Phase 6 -- Redirect Customers, Shred Old Drives & Watch the Bill (*Cutover, Decommission & FinOps*):**
  Flip DNS/traffic so customers enter the new cloud building. Permanently wipe and decommission old dusty on-prem servers so no residual customer data leaks. Finally, watch the pay-as-you-go monthly bill (**FinOps**), train staff on cloud ops/IaC, and maintain a cloud **Exit Strategy** to prevent vendor lock-in.

## Story-to-Exam Keyword Cheat Sheet

| Bucket | Plain-English Step | Exact Exam Phase & Must-Write Keywords |
|---|---|---|
| **1. Prepare** | **1.** List items & get permission | **Discovery & Governance:** Inventory, **Data Classification**, **6 Rs**, Bangladesh Bank / PCI-DSS / ISO 27001 |
| | **2.** Lock up the new building first | **Secure Landing Zone:** VPC, IAM + MFA, **BYOK/HSM encryption**, SIEM, Multi-Zone DR |
| **2. Move** | **3.** Practice run with cheap stuff | **Pilot Migration:** Move 1 low-risk non-critical app (Dev/HR) to validate runbooks |
| | **4.** Move safest -> Core Banking last | **Wave Migration:** Phased waves, **Blue-Green / Parallel Run**, **CDC** live database sync |
| **3. Verify & Switch** | **5.** Test locks, fake fire & count money | **Validation & Security Testing:** UAT, **VAPT**, Ledger Reconciliation, **DR Drill (`RTO/RPO`)** |
| | **6.** Flip switch, wipe old, watch bill | **Cutover & Optimization:** DNS cutover, Secure Data Wipe, **FinOps**, **Exit Strategy** |

## 4 Cloud Buzzwords Decoded in 1 Line Each

- **Landing Zone:** The pre-built, pre-secured empty cloud skeleton (network + firewalls + IAM + logging) configured *before* moving any app.
- **CDC (Change Data Capture):** A live mirror copying every new bank transaction from the old on-prem database to the cloud database in real time during migration.
- **Blue-Green / Parallel Run:** Running the old system (Blue) and new cloud system (Green) side-by-side so if anything fails, you switch back in seconds (**Zero Downtime + Instant Rollback**).
- **FinOps:** Cloud financial management -- eliminating wasted spend on idle or oversized pay-as-you-go cloud servers.

## Written Exam Angle & Common MCQ Traps

- **Written Exam Blueprint:** Start with the **6-box arrow diagram** at the top (`1. Assess & Comply -> 2. Landing Zone -> 3. Pilot -> 4. Wave Migration -> 5. VAPT & DR Drill -> 6. Cutover & FinOps`), then write **2 crisp lines under each number** (1 line explaining *what happens*, 1 line dropping keywords like `6 Rs`, `HSM`, `CDC`, `VAPT`, `RTO/RPO`, `Exit Strategy`).
- **Classic MCQ Trap ("Which workload moves FIRST?"):** **Never the Core Banking System (CBS)!** Always move **low-risk, non-customer-facing workloads** (Dev/Test or internal apps) first as a **Pilot** -- CBS always moves **last**.
- **Compliance Trap:** Cite **Bangladesh Bank ICT Security Guidelines**, **PCI-DSS** (payment cards), and **ISO 27001** -- never healthcare laws like HIPAA in a banking question.
