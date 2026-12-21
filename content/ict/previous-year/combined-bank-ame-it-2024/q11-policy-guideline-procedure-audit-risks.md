---
id: cb-ame-2024-q11
title: Policy vs. Guideline vs. Procedure, Control as a System & 4 Audit Risks
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: IT Governance, Internal Controls & Audit Risk Management
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. Policy = mandatory law ('WHAT' must be done); Guideline = flexible advice ('RECOMMENDED' best practice); Procedure = exact step-by-step recipe ('HOW' to do it).\n2. Auditors view controls as an interconnected system (not isolated locks) so overlapping gaps, weak links, and redundancies become visible.\n3. Four audit risks: Audit Risk (Inherent x Control x Detection), Fraud Risk (intentional theft/misstatement), Compliance Risk (breaking laws/regulations), and Reputation Risk (loss of public trust)."
memoryHook: "Policy = highway speed law (mandatory), Guideline = driving tip (optional), Procedure = step-by-step checklist (exact how-to); auditors inspect controls as one connected alarm system across Audit, Fraud, Compliance, and Reputation risks."
version: 1
tags:
  - cybersecurity
  - governance
  - audit-risk
  - policy-procedure
  - combined-bank
  - bibm
  - written
---

## Problem Statement

1. Differentiate between **Policy, Guideline, and Procedure**.
2. Explain **why an auditor must focus on control as a system**.
3. Explain **four types of risks** an auditor faces.

## Story Analogy: Running a Safe Airline

Imagine running an airline where one sloppy habit can cost lives:
- **Policy (The Mandatory Law):** *"Every aircraft MUST pass a safety check before takeoff."* High-level, compulsory, approved by top management.
- **Guideline (The Helpful Tip):** *"Pilots are advised to rest at least 8 hours and avoid heavy meals before night flights."* Recommended best practice -- helpful, flexible, not strictly punishable by itself.
- **Procedure (The Cockpit Checklist):** *"Step 1: Check fuel gauge. Step 2: Test flaps. Step 3: Verify radio frequency. Step 4: Sign flight log."* Detailed, repeatable step-by-step instructions implementing the policy.

## 1. Policy vs. Guideline vs. Procedure

| Dimension | Policy | Guideline | Procedure |
|---|---|---|---|
| **Core Nature** | High-level **mandatory rule** defining management intent | **Recommended advice** or flexible best practice | **Step-by-step recipe** detailing exact actions |
| **Question Answered** | **WHAT** must be achieved and **WHY** | **WHAT IS ADVISED** when choosing an approach | **HOW, WHEN, and WHO** executes the task |
| **Enforcement** | Strictly **mandatory** (violations draw disciplinary action) | **Optional / advisory** (allows judgment) | **Mandatory** for staff performing that task |
| **Update Frequency** | Rarely changed (board / executive approval) | Updated periodically as best practices evolve | Updated frequently as tools or workflows change |
| **IT Banking Example** | *"All customer banking data must be encrypted in transit and at rest."* | *"Prefer password managers and passphrases of 14+ characters."* | *"Run key rotation script every 90 days in HSM console, log ticket ID, verify TLS 1.3 handshake."* |

## 2. Why an Auditor Must Focus on Control as a System

### Story Analogy (Checking a House's Security)

If a security inspector only tests your front deadbolt and walks away happy, they completely miss that the back kitchen window is wide open and the CCTV power cord is unplugged! Controls work **together as one system**, not as isolated islands:

1. **Interconnectedness:** Preventive controls (firewalls, access rules), detective controls (SIEM logs, reconciliations), and corrective controls (backups, incident response) depend on one another.
2. **Compensating Controls & Effectiveness:** A slight weakness in one area may be safely covered by a strong compensating control elsewhere -- or two minor weaknesses may combine into a catastrophic breach.
3. **Eliminating Gaps & Redundancy:** System-wide evaluation exposes blind spots between departments (e.g., HR fires an employee, but IT never revokes their database login) and removes wasteful duplicate effort.
4. **Comprehensive Assurance:** Gives the Board and regulators realistic confidence that the bank's overall control framework achieves its objectives.

## 3. Four Types of Risks an Auditor Faces

| Risk Type | Story Picture | Crisp Exam Definition & Focus |
|---|---|---|
| **1. Audit Risk** | A doctor declaring a sick patient healthy after missing a tumor on the X-ray | The risk that an auditor issues an **inappropriate (clean) opinion** when financial statements or IT systems actually contain material misstatements/flaws. Formula: $\text{Audit Risk} = \text{Inherent Risk} \times \text{Control Risk} \times \text{Detection Risk}$. |
| **2. Fraud Risk** | An insider cashier quietly pocketing cash and altering ledger entries to hide it | The risk of **intentional** material misstatement or asset theft caused by dishonest acts (embezzlement, fake accounts, collusion, privilege abuse). |
| **3. Compliance Risk** | Driving a delivery truck without a license or ignoring traffic laws and getting impounded | The risk of **legal/regulatory sanctions, heavy fines, or license loss** from violating laws, Bangladesh Bank guidelines, PCI-DSS, or internal policies. |
| **4. Reputation Risk** | Viral news of a data breach causing loyal depositors to rush and close their accounts | The risk of **negative public perception and loss of customer/investor trust** triggered by operational failures, breaches, ethical scandals, or poor governance. |

## Written Exam Angle & Common MCQ Traps

- **Classic MCQ Trap (Mandatory vs. Optional):** **Policy** and **Procedure** (and **Standards**) are **mandatory**; **Guidelines** are **advisory/optional**.
- **Audit Risk Formula:** Memorize $\text{AR} = \text{IR} \times \text{CR} \times \text{DR}$ -- the auditor can directly control **only Detection Risk (DR)** (by expanding sample sizes and deeper testing), while Inherent Risk and Control Risk belong to the audited organization.
