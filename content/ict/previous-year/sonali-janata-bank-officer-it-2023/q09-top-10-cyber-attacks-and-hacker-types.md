---
id: sj-officer-it-2023-q9
title: Top 10 Common Cyber Attacks & White Hat vs Grey Hat vs Black Hat Hackers
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Cyber Threat Landscape & Hacker Classifications
category: previous-year
itemType: written
difficulty: easy
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Top 10 cyber attacks: Malware (including Ransomware), Phishing, Man-in-the-Middle (MitM), DoS/DDoS, SQL Injection, Zero-Day Exploits, Password Attacks, Cross-Site Scripting (XSS), Rootkits, and IoT/Social Engineering attacks.\n2. White Hat hackers are authorized ethical security professionals who test and fix flaws legally; Black Hat hackers are criminals who break in illegally for theft, sabotage, or ransom.\n3. Grey Hat hackers sit in between -- probing systems WITHOUT prior permission (technically illegal!), yet usually without malicious intent, often notifying the owner afterward."
memoryHook: "White Hat = hired locksmith testing your door with written permission; Black Hat = burglar stealing your cash; Grey Hat = uninvited stranger picking your lock just to leave a note saying 'fix your lock!'"
tags:
  - cyber-attacks
  - white-hat
  - black-hat
  - grey-hat
  - ethical-hacking
  - cybersecurity
  - sonali-janata-bank
  - written
---

## Problem Statement

1. Write down the **10 most common cyber attacks**.
2. Differentiate among **Black Hat hacker**, **Grey Hat hacker**, and **White Hat hacker**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine three skilled locksmiths living in the same town who all know the exact same lock-picking skills. What separates them is **NOT** their technical skill — it is their **permission and intention**!

1. **The Hired Security Inspector (White Hat):**
   A bank manager signs a written contract hiring Locksmith #1 to try breaking into the bank's doors at night. She finds two weak back-door latches, writes a detailed confidential report for the manager, and helps install stronger steel bolts! Completely **legal**, fully **authorized**, and protecting the bank.

2. **The Midnight Burglar (Black Hat):**
   Locksmith #2 sneaks into the bank without permission, picks the weak back door, empties the vault, copies customer records to sell on the black market, and plants a hidden spare key so he can come back anytime! Completely **illegal** and **malicious**, done purely for personal gain or destruction.

3. **The Uninvited Lock-Testing Stranger (Grey Hat):**
   Locksmith #3 was **NEVER invited** by the bank manager. Out of curiosity — or hoping for a thank-you reward — he sneaks up at midnight, picks the bank's back door anyway, takes ZERO money, and leaves a polite note on the manager's desk: *"Hey, your back door is weak — fix it (and maybe pay me a small tip)!"* Even though he didn't steal cash, breaking into a bank without permission **still breaks the law** — placing him in a risky moral and legal grey zone!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Hired inspector with written contract** | **White Hat Hacker (Ethical Hacker / Penetration Tester)** -- Legally authorized professional finding & patching vulnerabilities before criminals do. |
| **Midnight burglar stealing & planting spare keys** | **Black Hat Hacker (Cracker / Cybercriminal)** -- Malicious attacker exploiting systems illegally for money, espionage, or sabotage. |
| **Uninvited stranger picking lock to leave a warning note** | **Grey Hat Hacker** -- Probes systems *without authorization* (violating law) without malicious theft intent, often seeking recognition or a fee. |
| **Written permission contract before testing** | **Rules of Engagement / Scope Authorization** -- The legal line separating ethical penetration testing from cybercrime. |
| **Different tricks criminals use against the bank** | **Top 10 Cyber Attacks** -- Malware, Phishing, MitM, DoS/DDoS, SQLi, Zero-Day, Password Attacks, XSS, Rootkits, IoT Attacks. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: The 10 Most Common Cyber Attacks

1. **Malware (Malicious Software):** Harmful programs — including viruses, worms, Trojans, spyware, and **ransomware** — built to disrupt, lock, or steal system data.
2. **Phishing (and Social Engineering):** Fake emails, texts (smishing), phone calls (vishing), or spoofed login sites deceiving users into giving up passwords, PINs, or OTPs.
3. **Man-in-the-Middle (MitM) Attack:** Secretly intercepting, eavesdropping on, or modifying network traffic between a user and a server (e.g., rogue public Wi-Fi hotspots).
4. **Denial-of-Service (DoS / DDoS) Attack:** Flooding a server or network with massive fake traffic (often from a botnet) so legitimate users cannot access the service.
5. **SQL Injection (SQLi):** Inserting malicious SQL fragments into web forms or URLs to read, modify, or wipe backend database tables.
6. **Zero-Day Exploit:** Exploiting a newly uncovered software vulnerability *before* the developer knows about it or releases a security patch.
7. **Password / Credential Attacks:** Gaining unauthorized logins through brute-force guessing, dictionary attacks, credential stuffing (reusing leaked passwords), or keyloggers.
8. **Cross-Site Scripting (XSS):** Injecting malicious JavaScript into vulnerable web pages so it runs inside other visitors' browsers to hijack active sessions.
9. **Rootkits:** Deeply hidden malicious tools embedded in the OS kernel or firmware to maintain invisible, persistent administrator control.
10. **IoT (Internet of Things) Attacks:** Exploiting default-password cameras, routers, and smart devices to steal data or enlist them into DDoS botnets.

### Part 2: White Hat vs. Grey Hat vs. Black Hat Hackers

| Criterion | White Hat Hacker | Grey Hat Hacker | Black Hat Hacker |
|---|---|---|---|
| **Primary Intent / Motive** | Defensive: strengthen security and protect users/organizations | Mixed: curiosity, thrill, recognition, or unsolicited bug-fix fee (not usually theft) | Malicious: financial theft, extortion (ransomware), espionage, or sabotage |
| **Authorization / Permission** | **Explicit written permission** before testing | **No prior permission** | **No permission** |
| **Legality** | **100% Legal** | **Legally grey / often illegal** (unauthorized access violates cyber laws) | **Strictly Illegal** (cybercrime) |
| **Vulnerability Disclosure** | Confidentially reports flaws to the owner and assists patching | May notify owner after breaking in, or disclose publicly if ignored | Exploits flaws secretly or sells them on dark-web markets |
| **Typical Role / Employer** | Cybersecurity analysts, Penetration Testers (CEH/OSCP), Bug Bounty hunters (in-scope), Bank InfoSec teams | Independent freelance/hobbyist researchers acting outside authorized bug-bounty scopes | Cybercrime syndicates, state-sponsored threat actors, solo fraudsters |
| **Impact on Organization** | Positive — reduces breach risk proactively | Unpredictable — may alert owner, yet unauthorized probing can crash live systems | Severe harm — data breaches, financial loss, regulatory penalties, downtime |

### Why This Works & Why Not

- **Why banks hire White Hat hackers (VAPT) every year:** It is vastly cheaper to pay an authorized ethical hacker to find an SQL Injection flaw on a test server than to suffer a real Black Hat breach costing crores of taka and customer trust!
- **Why Grey Hat hacking is STILL unacceptable in banking/IT law:** Even with "good intentions," poking a live Core Banking server without permission or a safety plan can trigger crashes, corrupt live transactions, expose customer privacy, and violate national cybersecurity statutes. Responsible researchers always use **authorized Bug Bounty programs**!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Top 10 Cyber Attacks (5 marks):** Clean numbered list from 1 to 10, giving the exact name plus a sharp 1-sentence plain-English explanation for each attack.
2. **White Hat vs Grey Hat vs Black Hat Table (5 marks):** 3-column, 6-row table comparing Intent, Permission, Legality, Disclosure Behavior, Typical Role, and Impact.

### Common Exam Traps
- **Trap 1 (Circular Definitions):** Never write *"White-hat hacking is done by white-hat hackers."* Define them by **authorization, legality, and intent**!
- **Trap 2 (Calling Grey Hat Hacking "Legal"):** Unauthorized intrusion into someone else's computer system is **illegal** in almost every jurisdiction — even if you steal nothing!
- **Trap 3 (Mixing up SQLi and XSS):** Remember: **SQL Injection** attacks the **backend database**; **XSS (Cross-Site Scripting)** injects JavaScript to run inside the **victim's browser**.
