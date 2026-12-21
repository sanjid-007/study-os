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
quickSummary: "1. Policy = mandatory top-level rule (WHAT must happen); Guideline = flexible advisory tip (WHAT is recommended); Procedure = exact step-by-step recipe (HOW to do it).\n2. Auditors evaluate controls as one connected system (not isolated locks) to catch handoff gaps between departments, weak links, compensating controls, and wasteful duplication.\n3. Four audit risks: Audit Risk (Inherent x Control x Detection), Fraud Risk (intentional theft/manipulation), Compliance Risk (breaking laws/regulations), and Reputation Risk (loss of public trust)."
memoryHook: "Airline safety story: Policy = unbreakable no-check-no-takeoff law, Guideline = helpful sleep-well poster, Procedure = numbered cockpit checklist; Inspector Nadia checks every lock as one connected chain while guarding against missed cracks (Audit), forged fuel slips (Fraud), broken aviation laws (Compliance), and empty seats (Reputation)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Captain Tariq** helping run a busy passenger airline called **Bengal Skyways**, where even one careless mistake can put hundreds of lives in danger.

**Scene 1: Three Very Different Kinds of Rules at the Airline**
Walk around the airline's offices and hangars and you will notice three different documents hanging on the walls:
- **The Unbreakable Board Law:** Framed in the main lobby is a short, stern order signed by the airline's directors: *"No aircraft may ever leave the runway without passing a full pre-flight safety check."* Every pilot and engineer MUST obey this rule. Breaking it means immediate suspension. It tells everyone **what** must be achieved and **why**, without explaining every screwdriver turn.
- **The Friendly Advice Poster:** Inside the pilot lounge hangs a helpful yellow poster from the Chief Pilot: *"We advise pilots to get eight hours of sleep and skip heavy oily meals before overnight flights."* It is smart, practical wisdom based on experience, but it leaves room for personal judgment -- nobody loses their license if they eat a samosa before boarding.
- **The Numbered Cockpit Checklist:** Taped right beside Captain Tariq's seat is a laminated step-by-step card: *"Step 1: Check both fuel-cap seals. Step 2: Move wing flaps fully down and back up. Step 3: Call the control tower on Channel 4. Step 4: Write your signature and time in the flight book."* Every crew member follows these exact steps in order every single time so nothing is forgotten.

Notice how all three fit together: without the top-level law, nobody has to care; without the step-by-step card, ten pilots would inspect the plane ten sloppy different ways; and without the helpful advice poster, smart extra habits would never spread.

**Scene 2: Why Inspector Nadia Refuses to Check Just One Lock**
Once a year, independent safety inspector **Nadia** arrives to examine whether Bengal Skyways is truly safe. Suppose Nadia walked up to the passenger boarding gate, rattled its heavy steel padlock, smiled, and signed "100% Safe!" -- and walked away. That would be disastrous! Why? Because right behind the hangar, the cargo door might be propped open with a brick, the security camera above it might be unplugged, and worse: when the hiring office fired an angry mechanic on Monday morning, nobody sent a memo to the hangar guard, so that fired mechanic walked right onto the runway on Tuesday!

Instead, Nadia inspects the airline's locks, memos, cameras, and double-checks as **one single connected machine**. Checking everything together lets her spot **broken handoffs** between offices, notice where a strong second check safely backs up a slightly older first lock, and trim away silly duplicate signatures that waste everyone's time without adding safety.

**Scene 3: Four Scary Dangers Inspector Nadia Must Guard Against**
Even a sharp inspector like Nadia faces four major dangers during her work:
1. **Signing "Safe" on a Broken Plane:** A tiny hairline crack hides deep inside an engine turbine, the airline's own mechanics failed to spot it, and Nadia only peeks at two engines instead of checking all four -- so she accidentally stamps *"Passed!"* on a dangerous aircraft.
2. **Deliberate Sabotage and Clever Theft:** Unlike an honest mistake, a dishonest fuel clerk quietly siphons jet fuel to sell outside and teams up with a friend in billing to print fake receipts that look spotless on paper.
3. **Breaking National Aviation Laws:** If the airline skips government-mandated emergency oxygen checks or flies without valid pilot permits, regulators can slap crushing fines on the company or shut down the entire airline overnight.
4. **Destroying Public Trust:** Even if nobody gets physically hurt, if news leaks on television and social media that Bengal Skyways cuts safety corners, terrified passengers cancel their bookings in droves and refuse to fly with them for years.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Unbreakable Board Law** (*"No takeoff without safety check"*) | **Policy** -- High-level, mandatory management directive defining *what* must be protected and *why*. |
| **Friendly Advice Poster** (*"Sleep 8 hours, avoid heavy meals"*) | **Guideline** -- Recommended best practice; advisory and flexible rather than strictly punishable. |
| **Numbered Cockpit Checklist** (*"Step 1... Step 2... Step 4"*) | **Procedure** -- Detailed, mandatory step-by-step instructions defining *how, who, and when* to execute a policy. |
| **Checking gate lock + back door + camera + HR-to-guard memo together** | **Control as a System** -- Evaluating Preventive, Detective, and Corrective controls as an integrated framework rather than isolated checklists. |
| **Strong second lock backing up a weaker first lock** | **Compensating Control** -- An alternative safeguard that reduces risk when a primary control has a limitation. |
| **Fired mechanic walking in because hiring office didn't tell the guard** | **Cross-Department Control Gap** -- Classic real-world IT audit failure (HR terminates employee, IT fails to revoke access). |
| **Inspector stamping "Safe" on a plane with a hidden crack** | **Audit Risk ($\text{AR} = \text{IR} \times \text{CR} \times \text{DR}$)** -- Risk that an auditor gives an inappropriate clean opinion when material flaws exist. |
| **Fuel clerk siphoning fuel and forging receipts with a friend** | **Fraud Risk** -- Risk of intentional theft, collusion, or falsified records concealed to defeat routine checks. |
| **Government fines or shutdown for breaking aviation laws** | **Compliance Risk** -- Risk of legal/regulatory penalties for violating laws, central bank directives, or standards. |
| **Passengers boycotting the airline after bad news spreads** | **Reputation Risk** -- Risk of losing public, customer, and investor trust due to breaches, failures, or scandals. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Formal Differentiation: Policy vs. Guideline vs. Procedure

In IT governance (aligned with frameworks such as ISO/IEC 27001, COBIT, and NIST), governance documents sit in a clear hierarchy from broad executive intent down to daily operational execution:

```text
   [ POLICY ]      --> Mandatory executive law ("WHAT & WHY")
       |
   [ STANDARD ]    --> Mandatory technical baseline ("Minimum specs", e.g., AES-256)
       |
   [ PROCEDURE ]   --> Mandatory step-by-step recipe ("HOW, WHO, WHEN")
       |
   [ GUIDELINE ]   --> Optional/advisory best practice ("RECOMMENDED")
```

| Dimension | Policy | Guideline | Procedure |
|---|---|---|---|
| **Core Nature** | High-level **mandatory rule** stating management's intent and boundaries | **Recommended advice** or suggested best practice | **Detailed operational recipe** listing sequential tasks |
| **Question Answered** | **WHAT** must be achieved and **WHY** | **WHAT IS ADVISED** when choosing an approach | **HOW, WHEN, and WHO** executes the work |
| **Enforcement** | **Strictly mandatory** (non-compliance brings disciplinary action) | **Optional / advisory** (allows professional judgment) | **Mandatory** for personnel performing that specific process |
| **Approval & Update Cycle** | Approved by Board / Senior Management; changes **rarely** | Issued by security/domain leads; updated **periodically** | Owned by operations/IT teams; updated **frequently** as tools evolve |
| **Scope & Detail** | Broad, technology-neutral, concise | Moderate detail, offers tips and examples | Narrow, highly specific, tool- and screen-level instructions |
| **Banking IT Example** | *"All customer financial data must be encrypted in transit and at rest."* | *"Staff are encouraged to use enterprise password managers and 14+ character passphrases."* | *"1. Log into HSM console. 2. Run key-rotation job every 90 days. 3. Verify TLS 1.3 handshake. 4. Close change ticket."* |

---

### B. Why an Auditor Must Focus on Control as a System

Internal controls do not operate in a vacuum. Auditors classify controls into three cooperating layers:
- **Preventive Controls** stop incidents *before* they happen (firewalls, Role-Based Access Control, Maker-Checker dual authorization).
- **Detective Controls** catch incidents *after or while* they occur (SIEM alerts, daily ledger reconciliation, database audit logs).
- **Corrective Controls** repair damage and restore normal service (offline backups, incident response runbooks, patching).

Focusing on **control as an interconnected system** is mandatory for four critical reasons:
1. **Interdependency & Chain Strength:** A preventive control (e.g., database password rules) is ineffective if a detective control (monitoring failed logins) is broken or if a corrective control (account lockout/incident response) never triggers. System strength equals its weakest connected link.
2. **Detecting Cross-Boundary Blind Spots:** Auditing individual silos misses handoff failures. A classic bank audit finding occurs when HR marks an employee "Terminated" on Monday, Payroll stops salary, yet IT Active Directory and Core Banking accounts stay active for weeks because the HR-to-IT interface is unmonitored.
3. **Evaluating Compensating Controls:** Sometimes a legacy mainframe cannot enforce modern Multi-Factor Authentication natively. Looking at the *whole system* lets the auditor verify whether strong compensating controls -- such as a jump-host bastion with MFA, strict IP allow-listing, and real-time session recording -- bring residual risk down to an acceptable level.
4. **Eliminating Redundancy & Providing Holistic Assurance:** Reviewing the system as a whole uncovers wasteful overlapping manual checks while giving the Audit Committee and central bank regulators realistic assurance that business objectives, data integrity, and continuity are actually protected end-to-end.

---

### C. Four Types of Risks an Auditor Faces (With Quantitative Audit Risk Walkthrough)

#### 1. Audit Risk ($\text{AR}$)
The risk that an auditor issues an **inappropriate (unqualified/clean) audit opinion** when the financial statements or IT systems actually contain material misstatements or control failures. It is modeled as the product of three independent risk factors:

$$\text{Audit Risk (AR)} = \text{Inherent Risk (IR)} \times \text{Control Risk (CR)} \times \text{Detection Risk (DR)}$$

- **Inherent Risk ($\text{IR}$):** The natural susceptibility of a system or account to error/attack *before* any controls exist (e.g., an internet-facing mobile banking gateway has high $\text{IR}$).
- **Control Risk ($\text{CR}$):** The risk that the organization's *internal controls* fail to prevent or detect a material flaw in time.
- **Detection Risk ($\text{DR}$):** The risk that the *auditor's own testing procedures* fail to uncover an existing flaw.

**Concrete Numeric Walkthrough (How an Auditor Uses This Formula):**
Suppose a bank auditor wants overall Audit Risk to stay at most $4\%$ ($\text{AR} = 0.04$). After inspecting the core banking server, they estimate:
- High inherent complexity: $\text{IR} = 0.80$ ($80\%$)
- Weak internal password/change controls: $\text{CR} = 0.50$ ($50\%$)

Solve for the maximum Detection Risk the auditor can tolerate:

$$\text{DR} = \frac{\text{AR}}{\text{IR} \times \text{CR}} = \frac{0.04}{0.80 \times 0.50} = \frac{0.04}{0.40} = 0.10 \;(10\%)$$

Because allowable $\text{DR}$ is very low ($10\%$), the auditor **cannot** rely on quick spot-checks -- they must expand sample sizes, run full automated log analytics, and perform deep substantive testing!

#### 2. Fraud Risk
The risk of **intentional** deception, asset misappropriation, or financial/data manipulation by insiders or external attackers (e.g., a dishonest officer creating ghost loan accounts, overriding Maker-Checker controls, or colluding with a vendor to approve fake invoices). Fraud is harder to detect than honest mistakes because perpetrators actively conceal evidence and falsify logs.

#### 3. Compliance Risk
The risk of **legal sanctions, heavy monetary fines, regulatory penalties, or license revocation** resulting from failure to obey external laws, industry standards, or internal policies (e.g., violating **Bangladesh Bank ICT Security Guidelines**, **PCI-DSS** for card data, Anti-Money Laundering / KYC statutes, or national data protection acts).

#### 4. Reputation Risk
The risk of **severe damage to public trust, brand image, and stakeholder confidence** caused by operational failures, customer data breaches, unethical leadership, or adverse audit findings. In banking, reputation risk can trigger sudden deposit withdrawals (bank runs), loss of correspondent banking partners, and falling share prices long after the technical bug is fixed.

---

### D. Why This Works & Why Not Other Approaches

- **Why keep Policy, Guideline, and Procedure separate (instead of merging everything into one giant manual)?**
  If you write exact software screen clicks inside a Board Policy, every time the bank upgrades its firewall or database version, the Board of Directors would have to meet just to re-approve the policy! Keeping Policy high-level and stable while letting Procedures update rapidly makes governance both legally firm and operationally agile.
- **Why system-based auditing beats isolated checklist auditing:**
  Checklist auditing checks boxes in silos (*"Firewall installed? Yes. Password policy exists? Yes."*) and misses how real attackers chain small weaknesses across departments. System-based auditing traces end-to-end data flow and control interactions.
- **Why an auditor cannot directly reduce Inherent Risk or Control Risk during an audit:**
  $\text{IR}$ and $\text{CR}$ belong to the **audited organization**, not the auditor. During the audit engagement, the **only** variable the auditor can directly dial down is **Detection Risk ($\text{DR}$)** by investing more audit hours, larger test samples, and stronger forensic tools.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Part 1 (Policy vs. Guideline vs. Procedure):** Draw a neat 4-column comparison table covering *Nature, Question Answered (WHAT / ADVISED / HOW), Mandatory vs. Optional, Update Frequency,* and *1 Concrete Banking IT Example* for each.
2. **Part 2 (Control as a System):** Define Preventive, Detective, and Corrective controls in 1 line each, then list 4 bullet points: *Interconnectedness, Cross-Department Gap Detection, Compensating Controls, and Holistic Assurance*.
3. **Part 3 (Four Audit Risks):** Define **Audit Risk** (explicitly write $\text{AR} = \text{IR} \times \text{CR} \times \text{DR}$ and define all 3 components), **Fraud Risk**, **Compliance Risk**, and **Reputation Risk** with a 1-line banking example for each.

### Common Exam Traps to Avoid
- **Mandatory vs. Optional Trap:** Both **Policies** and **Procedures** (and **Standards**) are **mandatory**; ONLY **Guidelines** are **advisory/optional**. Students frequently mistakenly call Procedures optional!
- **Control Variable Trap in $\text{AR} = \text{IR} \times \text{CR} \times \text{DR}$:** Remember there is an **inverse relationship** between $(\text{IR} \times \text{CR})$ and allowable $\text{DR}$ -- when internal controls are weak (high $\text{CR}$), the auditor must keep $\text{DR}$ *low* by testing *more*.
- **Error vs. Fraud Trap:** Honest clerical mistakes fall under general misstatement/operational error; **Fraud Risk** specifically requires **intent** to deceive or steal.
