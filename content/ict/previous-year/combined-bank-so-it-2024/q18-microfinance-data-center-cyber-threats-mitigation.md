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
quickSummary: "1. Hosting a procured microfinance app in an office data centre exposes sensitive borrower PII and loan ledgers to Ransomware/Malware, SQL Injection & XSS, Phishing/Credential Theft, Insider Fraud, DDoS, Unpatched Vendor Vulnerabilities, MitM Interception, and Physical Breaches.\n2. Mitigate with 5-layer Defense-in-Depth: Perimeter/Network (DDoS scrubbing, NGFW, DMZ, WAF, IDS/IPS, VLAN isolation), Application (independent pre-launch VAPT, parameterized SQL, RBAC+MFA, Maker-Checker), Data (AES-256 at rest, TLS 1.3 in transit, immutable 3-2-1-1-0 backups), Operations (Patch Management, SIEM, IRP, staff phishing drills), and Physical (biometrics, CCTV, locked racks, UPS/fire suppression).\n3. Core on-premise rule: YOU own infrastructure security 100% -- never trust procured vendor software blindly; strip default accounts and mandate pre-launch VAPT."
memoryHook: "Procured microfinance app in your own basement = a vendor-built cash vault inside your headquarters: never rely on one lock -- wrap it in 5 security rings (Street Gate/WAF, Teller VAPT/Dual-Key, Sealed Ledgers/Offsite Safe, Guards/Cameras/Drills, Locked Basement Door)."
version: 2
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

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine running a growing community lending cooperative that manages savings and small business loans for 50,000 rural borrowers. To modernize operations, you **buy a pre-built steel cash vault and teller counter system** from an outside manufacturer and **install it right inside your own headquarters basement**.

Now pause and think like a chief security officer. Just because the manufacturer promised *"Our steel vault is top quality!"*, is your members' money automatically safe? **Not even close!** Because the vault sits inside *your* building, **every single danger -- from the street outside to the basement floor -- is now your responsibility!**

Look at the **eight real-world ways thieves and disasters could strike your cooperative**:
1. **The Padlock Extortionist:** A burglar sneaks in overnight, snaps heavy unbreakable padlocks onto every loan ledger cabinet inside your vault, and leaves a ransom note demanding 50 lakh taka for the key -- freezing all branch collections!
2. **The Trick Withdrawal Slip:** A crook notices a careless flaw in the manufacturer's teller window: by scribbling sneaky secret instructions onto a normal deposit slip, he tricks the filing clerk into handing over the entire drawer of borrower names, phone numbers, and loan balances -- or altering his own debt to zero!
3. **The Fake Boss Phone Call:** A scammer phones a busy field loan officer pretending to be Head Office and tricks him into handing over his vault badge and secret PIN.
4. **The Dishonest Insider:** Because three tellers share one login key and one clerk is allowed to both *write* a loan voucher and *approve* it alone, a rogue employee quietly issues fake loans to his cousin and shreds the repayment receipt!
5. **The Lobby Mob Jam:** Hired troublemakers crowd the front street and fill every lobby seat with fake visitors so genuine field officers cannot even walk through the door to deposit daily collections.
6. **Forgotten Factory Master Keys & Broken Hinges:** The vault manufacturer accidentally left a spare factory key taped under the counter, and months later thieves discover a known latch flaw on that exact vault model -- while your office forgot to call the locksmith to upgrade the latch!
7. **Thin-Wall Eavesdroppers:** Field officers call in borrower records over an open uncoded megaphone from nearby tea stalls, letting anyone parked outside listen in and copy every detail.
8. **The Unlocked Basement Door:** A repair contractor strolls straight into your unguarded basement room, pockets a spare ledger binder, or trips over the main power cord knocking out the entire office!

**How does a smart chief security officer stop ALL eight threats at once?** Never by trusting a single lock! Instead, you build **five concentric rings of protection**:
- **Ring 1 (Street Gate & Waiting Lobby):** Station guards at the street to turn away fake mobs, inspect every single withdrawal slip closely before it ever reaches the inner office, and put thick walls between the public lobby, the teller room, and the deep back ledger room so visitors never directly touch the master vault.
- **Ring 2 (Inspecting the Vault Before Opening Day):** Before storing a single taka inside the bought vault, hire an **independent master locksmith** to try breaking into it, remove every factory spare key, require **both a badge AND a one-time pocket code** for every teller, and enforce a **two-person rule** (one officer prepares a loan, a second manager must co-sign it!).
- **Ring 3 (Sealed Ledgers & Off-Site Unalterable Copies):** Keep all borrower files locked inside coded folders (both on the shelf and whenever carried between branches), and store a sealed, unerasable daily duplicate copy in a locked safe across town so even a padlock extortionist can never force you to pay ransom!
- **Ring 4 (24/7 Watchtower, Maintenance & Staff Drills):** Keep every hinge upgraded the week a new latch fix arrives, feed every door alarm and teller log into one central security watchtower with instant alerts, keep a rehearsed emergency response checklist, and run regular fake-scam drills so staff never fall for trick phone calls.
- **Ring 5 (Physical Basement Fortress):** Lock the basement behind fingerprint doors, visitor sign-in escorts, 24/7 cameras, caged cabinets, backup generators, and automatic fire extinguishers!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Padlock extortionist locking every ledger demanding cash** | **Ransomware & Malware** -- malicious software encrypting production databases/servers and halting microfinance operations. |
| **Trick withdrawal slip fooling the clerk into handing over or editing ledgers** | **SQL Injection (SQLi) & Cross-Site Scripting (XSS)** -- web application input flaws letting attackers read/alter databases or hijack staff sessions. |
| **Scammer tricking a loan officer into revealing badge & PIN** | **Phishing & Credential Theft** -- social engineering stealing valid login credentials to impersonate staff. |
| **Shared keys & one teller both creating and approving fake loans** | **Weak Access Control, Privilege Escalation & Insider Fraud** -- solved via **RBAC, Least Privilege, PAM, and Maker-Checker (Dual Control)**. |
| **Fake mob jamming the lobby so real officers can't enter** | **DoS / DDoS (Distributed Denial of Service) Attack** -- flooding ISP bandwidth or login APIs to knock the app offline. |
| **Factory spare keys & unfixed known vault latch flaws** | **Default Vendor Credentials & Unpatched Software Vulnerabilities (CVEs)** -- supply-chain and third-party library flaws in procured software. |
| **Listening over an uncoded megaphone between branches** | **Eavesdropping / Man-in-the-Middle (MitM) Attack** -- intercepting unencrypted PII/credentials over Wi-Fi or WAN links. |
| **Independent master locksmith testing the vault before opening day** | **Pre-Launch Independent VAPT (Vulnerability Assessment & Penetration Testing)** -- discovering and remediating vendor code flaws before go-live. |
| **Public lobby separated from teller room and deep vault + slip inspector** | **DMZ, VLAN Network Segmentation, NGFW, IDS/IPS & WAF** -- Layer 3/4 + Layer 7 HTTP inspection isolating the database from direct internet reach. |
| **Badge + one-time pocket code & unerasable off-site copy** | **Multi-Factor Authentication (MFA), AES-256 / TLS 1.3 Encryption & Immutable 3-2-1-1-0 Backups** -- stops credential abuse, data theft, and ransomware. |
| **Central watchtower logs + fingerprint basement door** | **SIEM Monitoring, Incident Response Plan (IRP) & Physical Data Centre Security** -- biometrics, CCTV, locked racks, UPS/generator, fire suppression. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Defense-in-Depth Architecture for an On-Premise Microfinance Data Centre

```
[ Internet / Field Loan Officers / Branches ]
                    |
        [ ISP DDoS Scrubbing + NGFW / IPS ]       <-- Layer 1: Perimeter Defense
                    |
        [ DMZ: Reverse Proxy + WAF (TLS 1.3) ]    <-- Layer 2: Web / HTTP Inspection
                    |  (Strict Firewall Allowlist)
        [ App VLAN: Hardened Microfinance App ]   <-- Layer 3: App VAPT, MFA, RBAC
                    |  (Parameterized SQL + TLS)
        [ DB VLAN: Borrower & Loan Database ]     <-- Layer 4: AES-256 + Audit Logs
                    |                                          + Immutable 3-2-1-1-0 Backup
        [ SIEM Watchtower + Biometric Server Room ] <-- Layer 5: Ops & Physical Security
```

### Part 1: Cyber-Security Threats & Paired Technical Mitigations

| # | Threat Category | Specific Microfinance Impact | Concrete Technical Mitigations |
|---|---|---|---|
| **1** | **Ransomware & Malware** | Encrypts loan repayment databases and branch disbursement portals, paralyzing daily collections and extorting funds. | Deploy **EDR/anti-malware**, application allowlisting, internal VLAN micro-segmentation, and **offline/immutable 3-2-1-1-0 backups** (impossible for ransomware to encrypt or delete). |
| **2** | **SQL Injection (SQLi) & Cross-Site Scripting (XSS)** | Exploits coding flaws in the procured web/mobile app to dump borrower NID/phone PII, modify loan balances, or steal teller session cookies. | Mandate **independent pre-launch VAPT** with vendor remediation SLA; enforce **parameterized queries (prepared statements)**, strict input validation, output encoding, **CSP headers**, and deploy a **Web Application Firewall (WAF)**. |
| **3** | **Phishing & Credential Compromise** | Deceptive emails/SMS trick field loan officers or IT admins into entering credentials on lookalike sites. | Enforce **Multi-Factor Authentication (MFA)** across all staff & admin logins, configure **SPF/DKIM/DMARC** email authentication, and run quarterly **phishing-awareness simulations**. |
| **4** | **Insider Threats, Shared Accounts & Privilege Abuse** | Shared teller passwords or excessive DBA privileges allow fraudulent loan creation, unauthorized balance adjustments, or silent data exfiltration. | Enforce unique user IDs, **Least Privilege + RBAC**, **Maker-Checker (Dual Control)** on disbursements/write-offs, Privileged Access Management (**PAM**), and write-once **immutable audit logs**. |
| **5** | **DoS / DDoS Attacks** | Saturates the office ISP link or application server threads so branches and field tablets lose service during peak collection hours. | Enable **ISP-level DDoS scrubbing**, WAF/reverse-proxy **rate limiting**, redundant dual-ISP failover links, and SYN-flood protection on the NGFW. |
| **6** | **Unpatched Software, Default Accounts & Supply-Chain CVEs** | Automated scanners exploit unpatched OS/DB/app vulnerabilities or leftover vendor default/support credentials. | Enforce a **formal Patch Management cycle** (test in staging -> roll out promptly), strip all default vendor accounts/sample pages, harden servers using **CIS Benchmarks**, and run recurring vulnerability scans. |
| **7** | **Eavesdropping & Man-in-the-Middle (MitM)** | Unencrypted branch links or public mobile networks expose borrower PII, repayment tokens, and admin sessions in transit. | Mandate **TLS 1.3 (HTTPS)** for all client-server links, encrypted **IPsec/WireGuard VPN** for branch/admin tunnels, and **AES-256 encryption at rest** for databases and backup media. |
| **8** | **Physical & Environmental Breaches** | Unauthorized visitors plug rogue USB drives into servers, steal backup disks, or power/cooling/fire events destroy hardware. | Implement **biometric/RFID access control**, visitor escort logs, 24/7 CCTV, locked server racks, disabled physical USB ports, redundant **UPS + generator**, precision AC, and clean-agent fire suppression. |

### Part 2: End-to-End Governance & Lifecycle Steps

1. **Pre-Go-Live Security Gate:** Never deploy procured vendor software directly to production. Require an independent **VAPT sign-off**, review database permissions, disable unused ports/services, and rotate all default keys.
2. **Zero-Trust Network Segmentation:** Place web portals inside a **DMZ** and keep the **Database Server strictly inside an internal DB VLAN** with zero direct internet exposure.
3. **Continuous SIEM Monitoring & Incident Response (IRP):** Forward firewall, WAF, OS, app, and DB logs to a central **SIEM** alerting on brute-force logins, unusual after-hours bulk exports, or anomalous loan approvals. Maintain a tested **Incident Response Plan** (`Identify -> Contain -> Eradicate -> Recover -> Lessons Learned`).
4. **Regulatory Alignment & Tested Recovery:** Comply with national financial/microfinance ICT security directives, conduct annual third-party security audits, and test backup restorations regularly.

### Why This Works & Why Not Other Approaches

- **Why NOT rely on just a Network Firewall + Antivirus?** A standard Layer-3/4 Network Firewall happily allows HTTPS (`TCP 443`) traffic straight to the web app -- meaning **SQL Injection, XSS, stolen MFA-less passwords, and insider fraud walk straight through a network firewall untouched!** Only layered **Defense-in-Depth** (WAF + VAPT + MFA + Maker-Checker + Immutable Backups + Physical locks) ensures that if one layer fails, the next layer still catches the attack.
- **Why NOT assume the software vendor handles security because you "bought" the app?** Because you host it **on-premise in your office data centre**, you own 100% of physical access, network perimeter, OS/DB patching, encryption keys, backups, and user access governance -- the vendor only supplies application code patches!

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Part 1 -- Threats (4-5 marks):** Clearly list **7-8 concrete threats tailored to microfinance PII & loan ledgers** (Ransomware/Malware, SQLi & XSS, Phishing/Credential Theft, Insider Fraud/Weak Auth, DDoS, Unpatched Vendor/OS CVEs, MitM/Interception, Physical/Environmental threats).
2. **Part 2 -- Mitigations (5-6 marks):** Present the **5-Layer Defense-in-Depth diagram** + concrete paired mitigations covering Perimeter (NGFW/DMZ/WAF/DDoS), Application (Pre-launch VAPT, Parameterized SQL, MFA/RBAC/Maker-Checker), Data (TLS 1.3, AES-256, Immutable 3-2-1-1-0 backups), Operations (Patching, SIEM, IRP, Training), and Physical Data Centre security.

### High-Yield Exam Traps
- **WAF vs. Traditional Network Firewall:** A Network Firewall filters Layer 3/4 (IPs & ports like `TCP 443`); a **WAF (Web Application Firewall)** inspects **Layer 7 HTTP/HTTPS payloads** to block SQL Injection and XSS!
- **On-Premise Ownership Trap:** Never write *"the cloud provider secures the server room"* -- the prompt explicitly specifies **hosting in your office's data centre**, so physical, power, cooling, and perimeter controls MUST be included!
- **Maker-Checker (Dual Control):** High-value financial/banking security term proving real-world domain awareness against insider loan fraud.
- **Why Immutable / Offline Backups?** Connected online backups get encrypted by modern ransomware alongside production servers -- always specify **offline or immutable (`3-2-1-1-0`)** backups!
