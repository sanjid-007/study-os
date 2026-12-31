---
id: bb-ame-2023-q8
title: Bank Payment Gateway Risk & Threat Detection Audit Scenarios
track: ict
trackLabel: ICT & Computer
subject: banking-ict
subjectLabel: Banking ICT & FinTech
topic: Payment Gateway Security & IT Audit
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. Auditing two third-party payment gateways requires checking both technical security and regulatory/operational resilience before trusting them with customer card data.\n2. Six key risk scenarios Mr. X will encounter: Weak Cybersecurity Controls (unencrypted APIs/malware/injection), Non-Compliance (PCI DSS / Bangladesh Bank ICT guidelines), Frequent Service Disruptions & SLA Gaps, Lack of Audit Transparency/Logging, Weak Backup & Disaster Recovery (BCP/DRP), and Fraud/Reconciliation Vulnerabilities.\n3. Outcome: produce a risk-scored audit report, remediation roadmap, and vendor-governance recommendations."
memoryHook: "Auditing two cash-armored courier companies means checking six things: Strong Locks (Security), Valid Licenses (PCI DSS), Reliable Trucks (Uptime), Clear Logbooks (Transparency), Spare Vans (Backup/DRP), and Honest Counters (Fraud Detection)!"
version: 1
tags:
  - payment-gateway
  - it-audit
  - pci-dss
  - risk-assessment
  - banking-ict
  - cybersecurity
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

A bank has an association with **two different service providers as their payment gateways**. The bank hires **Mr. X** to audit the payment gateways based on **risk and threat detection**. Which possible scenarios will Mr. X face?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Hiring an Inspector to Check Two Cash-Delivery Companies:** Imagine a bank uses two outside armored-truck companies to collect customer payments from shops across town and deliver the money back to the bank's vault. Before renewing their contracts, the bank hires an independent safety inspector—**Mr. X**—to inspect both companies from top to bottom for hidden dangers.

**Scene 2 -- Six Real-World Problems Mr. X Uncovers During Inspection:**
1. **Weak Locks on the Vans:** One company leaves side doors unlocked or uses old rusted padlocks—meaning thieves could easily steal cash or card numbers along the road.
2. **Expired Safety Licenses:** One company skipped its mandatory safety certification and legal privacy inspections—putting the bank at risk of heavy central-bank fines!
3. **Breakdowns During Rush Hour:** Looking at past logs, one company's trucks frequently break down during Eid shopping rush, leaving angry customers stuck at checkout counters and costing the bank lost fees and trust.
4. **Missing or Hidden Trip Logs:** When Mr. X asks to inspect security test reports or incident logs, a company acts secretive or keeps incomplete records—making it hard to verify whether past thefts even happened!
5. **No Spare Trucks or Emergency Plan:** Neither company has tested what happens if a fire or cyberattack shuts down their main dispatch center—a single outage could freeze payments for days and lose transaction records!
6. **Weak Theft-Spotting Alarms:** One company fails to spot suspicious behavior—like the same card suddenly buying ten phones in ten seconds from different cities—letting scammers drain accounts before anyone notices.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Outside armored-truck companies collecting payments | **Third-Party Payment Gateway Service Providers (PSPs)** handling card/MFS authorization & settlement. |
| Weak locks on vans | **Inadequate Security Controls** — weak TLS/encryption, unpatched APIs, SQLi/XSS, missing tokenization or WAF. |
| Expired safety licenses | **Regulatory Non-Compliance** — failing **PCI DSS**, Bangladesh Bank ICT Security Guidelines, or data protection laws. |
| Rush-hour truck breakdowns | **Service Disruptions & Poor Availability (SLA breaches, DDoS vulnerability, single points of failure)**. |
| Secretive or missing trip logs | **Lack of Transparency & Audit Trail Gaps** — missing SIEM logs, SOC 2/ISO 27001 reports, or vendor cooperation. |
| No spare trucks or fire drill | **Insufficient Backup, Business Continuity (BCP) & Disaster Recovery Plan (DRP)** (poor RTO/RPO). |
| Missing theft-spotting alarms | **Weak Real-Time Fraud & Threat Detection** — absent velocity checks, anomaly detection, 3-D Secure, or IDS/IPS. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Key Audit Scenarios Mr. X Will Face

| # | Audit Scenario | Specific Risks & Threats Discovered | Potential Impact on the Bank |
|---|---|---|---|
| **1** | **Inadequate Technical Security Controls** | Unencrypted or outdated TLS (`<1.2`), storing raw card PAN/CVV instead of **tokenization**, unpatched web/API servers, missing WAF/IDS, weak authentication/API key hygiene. | Card data breaches, credential theft, API abuse, direct financial loss. |
| **2** | **Regulatory & Standards Non-Compliance** | Lapsed **PCI DSS** certification, ignoring Bangladesh Bank ICT Security Guidelines, lack of **3-D Secure (2FA/OTP)** enforcement, or non-compliant cross-border data storage. | Regulatory penalties, legal liability, card-network fines, license sanctions. |
| **3** | **Service Disruptions & Availability Failures** | History of frequent downtime, lack of DDoS protection, single points of failure, or weak failover between the two gateways during peak traffic. | Failed transactions, lost merchant revenue, severe reputational damage. |
| **4** | **Lack of Transparency & Incomplete Audit Trails** | Vendor resists sharing penetration test (VAPT) results, architecture diagrams, or real-time **SIEM / transaction logs**; inconsistent log formats across the two providers. | Blind spots in threat detection, delayed incident response, inability to perform root-cause forensics. |
| **5** | **Insufficient Backup & Disaster Recovery (BCP/DRP)** | Untested backups, no geo-redundant DR site, missing clear **RTO/RPO** commitments, or no joint incident-response playbook with the bank's SOC. | Prolonged payment outages and permanent transaction/reconciliation loss during ransomware or disaster. |
| **6** | **Weak Fraud Detection & Integration Mismatches** | Poor real-time anomaly/velocity monitoring (card testing, credential stuffing, replay attacks) and differing security maturity between Provider A and Provider B (creating a "weakest link" attack surface). | Account takeover, chargeback spikes, silent settlement discrepancies. |

### Actionable Audit Deliverables Mr. X Should Provide

1. **Comparative Risk Matrix** scoring Provider A vs. Provider B across security, compliance, uptime, and DR readiness.
2. **Prioritized Remediation Plan** (Critical / High / Medium findings with strict deadlines and re-verification VAPT).
3. **Contractual & Technical Safeguards:** Mandatory PCI DSS attestation, right-to-audit clauses, real-time log streaming into the bank's SIEM, automated gateway failover routing, and strict SLA penalties.

### Why This Works & Why Not

- **Why auditing BOTH gateways comparatively is critical:** Having two payment gateways improves availability (failover), *but* it also **doubles the third-party attack surface**. Attackers always target the weaker gateway—so if Gateway A is PCI DSS compliant and Gateway B has an unpatched API, the bank's brand and customer trust still suffer the breach!
- **Why purely technical scanning (running an automated vulnerability scanner) is NOT enough for a bank audit:** A scanner cannot uncover expired PCI DSS compliance, missing DR drills, shady vendor logging practices, or weak SLA contracts—an effective risk audit must combine **technical VAPT + compliance + operational resilience + governance**.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Briefly frame Mr. X's role as an independent IT risk and threat auditor evaluating two third-party payment gateways.
2. Present **6 structured, clearly titled scenarios**:
   - Inadequate Security Measures (encryption, tokenization, VAPT, API/malware protection)
   - Non-Compliance With Regulations (**PCI DSS**, Bangladesh Bank ICT guidelines)
   - Service Disruptions & Availability Risks (downtime, DDoS, SLA)
   - Lack of Transparency & Audit Logging Gaps
   - Insufficient Backup & Disaster Recovery Plans (BCP/DRP)
   - Weak Fraud Detection & Third-Party Integration/Weakest-Link Risk
3. Conclude with 2–3 lines on how Mr. X turns these findings into risk mitigation recommendations for bank management.

### High-Yield Exam Traps
1. **Forgetting PCI DSS:** In *any* payment gateway banking exam question, naming **PCI DSS (Payment Card Industry Data Security Standard)** is practically a mandatory keyword!
2. **Writing Only About Hackers/Viruses:** Risk & threat audits cover **technical, regulatory, availability, logging transparency, AND disaster recovery** scenarios—don't stop after listing malware and phishing.
3. **Ignoring the "Two Different Providers" Detail:** Explicitly mention inconsistency/varying security standards between the two providers ("weakest-link" exposure and inconsistent logging/failover).
