---
id: cb-so-it-2024-q18
title: Cyber-Security Threats & Mitigations for an On-Premise Microfinance Data Centre
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Data Centre Security, Threat Modeling & Defense-in-Depth
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 18
hasErrata: false
inMistakeVault: false
quickSummary: "1. Hosting a procured microfinance app in an office data centre exposes sensitive borrower PII and loan ledgers to Malware/Ransomware, SQL Injection & XSS, Phishing/Credential Theft, DDoS, Unpatched Third-Party Vulnerabilities, Insider Abuse, and Physical Breaches.\n2. Mitigate using Defense-in-Depth across 5 layers: Perimeter/Network (NGFW, DMZ, WAF, IDS/IPS, DDoS scrubbing, VLAN segmentation), Application (VAPT before go-live, parameterized queries, RBAC+MFA), Data (AES-256 at rest, TLS 1.3 in transit, immutable 3-2-1-1-0 backups), Operations (patch management, SIEM, staff phishing drills), and Physical (biometric access, CCTV, UPS/fire suppression).\n3. Critical vendor rule: never trust procured software blindly -- run independent VAPT, enforce Maker-Checker approvals, and change all default vendor credentials before launch."
memoryHook: "Procured microfinance app = bank vault in your own basement: guard all 5 rings (Perimeter DMZ/WAF, App VAPT/MFA, Data Encryption/Immutable Backups, Ops Patch/SIEM, Physical Biometrics/CCTV)."
version: 1
tags:
  - cybersecurity
  - data-center
  - microfinance
  - defense-in-depth
  - owasp
  - combined-bank
  - written
---

## Problem Statement

**Suppose you procure a microfinance application and host it in your office's data centre. What kind of cyber-security threats should you be aware of, and what steps would you take to mitigate those threats?**

## Story Analogy: Putting a Bought Cash Vault Inside Your Own Office

Buying a ready-made microfinance system and hosting it in your own office server room is like **buying an armored cash vault from a vendor and installing it inside your headquarters**:
- Just because the vendor built a strong steel box does **not** mean your money is safe!
- What if the vendor left a **master spare key** inside (default credentials / unpatched third-party libraries)?
- What if a fraudster tricks your cashier into handing over the combination (**Phishing / Weak Auth**), jams the front entrance so real borrowers cannot enter (**DDoS**), sneaks a fake voucher into the teller window (**SQL Injection**), locks all ledgers demanding ransom (**Ransomware**), or walks right into an unlocked server closet (**Physical Threat**)?
- The only real protection is **Defense-in-Depth**: layered guards at the gate, lobby, vault door, ledger book, and security cameras!

## Defense-in-Depth Architecture for an On-Premise Microfinance Data Centre

```
[ Internet / Field Loan Officers ]
                |
        [ DDoS Scrubbing & NGFW / IPS ]   <-- Perimeter Layer
                |
        [ DMZ: Reverse Proxy + WAF ]      <-- Web Protection Layer
                |  (Strict Firewall Rules)
        [ App VLAN: Microfinance Server ] <-- Hardened OS + MFA/RBAC
                |  (TLS + Parameterized SQL)
        [ DB VLAN: Borrower & Loan DB ]   <-- AES-256 + Audit Logs + Immutable Backup
```

## Part 1: Key Cyber-Security Threats & Targeted Technical Mitigations

| # | Cyber-Security Threat | How It Hits a Microfinance App | Direct Mitigation Controls |
|---|---|---|---|
| **1** | **Ransomware & Malware** | Encrypts loan repayment databases and halts branch disbursement while demanding ransom. | Deploy **EDR/anti-malware**, application allowlisting, network micro-segmentation, and **offline/immutable 3-2-1-1-0 backups** (so backups cannot be encrypted). |
| **2** | **SQL Injection (SQLi) & Cross-Site Scripting (XSS)** | Exploits flaws in the procured web/mobile portal to steal borrower NID/phone data, alter loan balances, or hijack teller sessions. | Require **pre-launch VAPT** from the vendor + independent auditor; enforce **parameterized queries**, strict input validation, output encoding, **CSP headers**, and deploy a **Web Application Firewall (WAF)**. |
| **3** | **Phishing & Credential Theft** | Deceptive emails/SMS trick loan officers or admins into revealing passwords to fake portals. | Enforce **Multi-Factor Authentication (MFA)** for all staff/admins, deploy email filtering (SPF/DKIM/DMARC), and run quarterly **phishing-simulation training**. |
| **4** | **Weak Auth, Privilege Escalation & Insider Fraud** | Shared teller passwords or excessive rights let a rogue employee approve fraudulent microloans or delete repayment records. | Enforce **Least Privilege + RBAC**, **Maker-Checker (Dual Control)** for disbursements/write-offs, unique user IDs, PAM for DBAs, and immutable audit trails. |
| **5** | **DoS / DDoS Attacks** | Floods the office ISP link or login endpoint with bogus traffic so field officers and branches lose access during collection hours. | Use **ISP-level DDoS scrubbing/protection**, rate limiting at the reverse proxy/WAF, redundant ISP links, and traffic filtering. |
| **6** | **Unpatched Software & Supply-Chain Risks** | Known CVEs in the procured app, third-party libraries, OS, or database engine get exploited by automated scanners. | Establish a **formal Patch Management lifecycle** (test in staging -> deploy promptly), enforce vendor security-patch SLAs, remove default vendor accounts/sample pages, and run periodic **vulnerability scans**. |
| **7** | **Eavesdropping / Man-in-the-Middle (MitM)** | Unencrypted Wi-Fi or WAN links expose borrower PII and session tokens in transit. | Mandate **TLS 1.3 (HTTPS)** for all web/mobile traffic, **VPN (IPsec/WireGuard)** for branch & admin access, and **AES-256 encryption at rest** for DB files and backups. |
| **8** | **Physical & Environmental Breaches** | Unauthorized walk-ins plug a rogue USB into a rack server, steal a hard drive, or power/cooling failures cause outages. | Biometric/RFID door access, visitor escort logs, 24/7 CCTV, locked server racks, disabled USB ports, UPS + generator, and fire suppression. |

## Part 2: End-to-End Governance & Operational Mitigation Roadmap

Beyond individual point tools, an IT officer must enforce six continuous pillars:

1. **Pre-Deployment Security Hardening (Before Go-Live):**
   - Conduct an independent **VAPT (Vulnerability Assessment & Penetration Test)** on the procured application and require the vendor to remediate all Critical/High findings before production sign-off.
   - Harden OS/database servers (CIS Benchmarks): close unused ports, disable unused services, and change every default vendor password.
2. **Network Segmentation (Zero Trust / DMZ):**
   - Place web servers in a **DMZ**, isolate the **database server on an internal VLAN** with zero direct internet access, and deploy **IDS/IPS + NGFW** between zones.
3. **Continuous Monitoring & Incident Response (SIEM):**
   - Centralize firewall, OS, app, and database logs into a **SIEM** (or log server) with real-time alerts for brute-force logins, after-hours bulk queries, or unusual disbursements.
   - Maintain a documented **Incident Response Plan (IRP)** (Detect -> Contain -> Eradicate -> Recover -> Post-Mortem).
4. **Data Protection & Tested Disaster Recovery:**
   - Encrypt sensitive PII (NID, mobile numbers, balances) at rest and in transit, and run scheduled **backup restore tests** to prove recovery readiness.
5. **Security Policies & Regulatory Compliance:**
   - Align with national financial/microfinance ICT security guidelines (access control, password policy, change management, annual external audits).
6. **Human Firewall (Employee Awareness):**
   - Train field officers, tellers, and admins regularly on social engineering, clean-desk rules, and reporting suspicious activity immediately.

## Written Exam Angle (Full-Marks Structure)

1. **Categorize Threats cleanly** (6–8 crisp threat headings: Malware/Ransomware, Phishing, DDoS, SQLi & XSS, Weak Auth/Insider Threat, Unpatched Vendor Flaws, Data Interception, Physical Threats).
2. **Pair every threat with a concrete technical mitigation** (table or paired bullets).
3. **Add a concise 5-Layer Mitigation Framework** (Network/DMZ/WAF, Application/VAPT, Data Encryption/Immutable Backups, Governance/Patching/Training, Physical Data Centre Security) -- this clearly reflects on-premise hosting responsibility!

## Exam Tips & Common MCQ Traps

- **On-Premise vs. Cloud Shared Responsibility:** Because you host the app in **your own office data centre**, **YOU** own 100% of physical security, network/DDoS, OS patching, database encryption, and backups -- the software vendor only supplies application code patches!
- **WAF vs. Network Firewall:** A traditional Network Firewall filters Layer 3/4 traffic (IPs & ports like TCP 443); a **WAF (Web Application Firewall)** inspects **Layer 7 HTTP/HTTPS payloads** to block SQL Injection and XSS!
- **Maker-Checker Control:** Crucial financial/microfinance security keyword -- ensures no single insider can both *initiate* and *approve* a loan disbursement or balance adjustment.
