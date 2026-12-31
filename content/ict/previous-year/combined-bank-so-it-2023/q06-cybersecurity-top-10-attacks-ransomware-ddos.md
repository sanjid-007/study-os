---
id: cb-so-it-2023-q6
title: Cybersecurity, Top 10 Cyber Attacks, Ransomware & DDoS Attacks
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Cyber Threats, Ransomware & Denial-of-Service
category: previous-year
itemType: written
difficulty: easy
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Cybersecurity protects computers, networks, and data from unauthorized access, theft, or disruption (preserving Confidentiality, Integrity, and Availability).\n2. Top attacks include Malware, Phishing, MitM, DoS/DDoS, SQL Injection, Zero-Day, Password Attacks, XSS, Rootkits, and IoT/Insider attacks.\n3. Ransomware encrypts a victim's files and demands payment for the key; DDoS floods a target server with fake traffic from thousands of hijacked machines until real users cannot connect."
memoryHook: "Ransomware = burglar padlocks YOUR own vault and sells you the key; DDoS = hiring 10,000 fake shoppers to jam your shop's front door so real buyers can't enter."
tags:
  - cybersecurity
  - cyber-attacks
  - ransomware
  - ddos
  - cia-triad
  - combined-bank
  - written
---

## Problem Statement

1. What is **Cyber Security**?
2. Write down the **top 10 cyber attacks**.
3. Discuss **Ransomware** and **DDoS attack**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Kamal owns a busy neighborhood bank branch. Every day, he must protect the bank against three kinds of trouble: keeping customer balances **private**, making sure nobody secretly **alters** ledger numbers, and keeping the front doors **open** so real customers can withdraw cash. Everything Kamal does — steel doors, ID checks, cameras, backup ledgers, and trained guards — is his branch's overall protection plan.

Now picture two dramatic crimes that criminals love to pull on businesses like Kamal's:

**Crime 1: The Padlock Extortionist (Ransomware)**
One morning, a clerk opens an innocent-looking parcel that actually hides a sneaky intruder. Overnight, the intruder slips into Kamal's file room, locks **every single ledger cabinet** with an unbreakable steel padlock, and leaves a bright red note on the wall:
> *"All your customer records are locked! Pay 50 lakh taka in untraceable cash within 48 hours, or we throw away the key forever!"*

Kamal's staff did not lose the cabinets physically — they can still see them — but nobody can read or use a single file! The only calm way out? If Kamal kept **separate, untouched backup copies** locked safely in another building yesterday, he wipes the room clean, restores yesterday's backups, and refuses to pay the criminal!

**Crime 2: The Fake Crowd Jamming the Front Door (DDoS)**
Another gang does not even try to break into the vault. Instead, they secretly trick **10,000 unsuspecting bystanders across the country** into rushing Kamal's tiny bank lobby at the exact same second, all shouting fake questions at the tellers.
The tellers are completely overwhelmed! None of the vault money is stolen, yet **real customers cannot even squeeze through the front door** to deposit or withdraw cash. Because the fake crowd is coming from 10,000 different streets at once, blocking just one person does nothing — Kamal needs **crowd-control checkpoints outside the city** to filter out fake visitors before they ever reach his lobby!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Keeping files private, unaltered, and open** | **CIA Triad (Confidentiality, Integrity, Availability)** -- The 3 core goals of Cybersecurity. |
| **Doors, ID checks, cameras, guards, backups** | **Cybersecurity Controls** -- Technologies, processes, and practices protecting digital systems and data. |
| **Sneaky intruder padlocking cabinets for cash** | **Ransomware** -- Malicious software that encrypts files/systems and demands ransom (usually cryptocurrency) for the decryption key. |
| **Separate untouched backup in another building** | **Offline / Immutable Backups (3-2-1 Rule)** -- Primary defense allowing recovery from ransomware without paying. |
| **10,000 tricked bystanders jamming the lobby** | **DDoS (Distributed Denial-of-Service) via Botnet** -- Coordinated flood of traffic from many compromised devices ("zombies") exhausting target bandwidth or CPU. |
| **Outside crowd-control checkpoints** | **DDoS Mitigation (CDN, Anycast, Rate Limiting, Scrubbing Centers)** -- Filters malicious flood traffic upstream before it reaches the origin server. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is Cyber Security?

**Cybersecurity** (or Information Technology Security) is the practice of protecting computers, servers, networks, applications, and sensitive data from unauthorized access, theft, tampering, or service disruption. It rests on the **CIA Triad**:
- **Confidentiality:** Only authorized users can view data (encryption, access control).
- **Integrity:** Data remains accurate and unaltered (hashing, digital signatures).
- **Availability:** Systems stay online and usable for legitimate users (redundancy, DDoS protection).

### Part 2: Top 10 Common Cyber Attacks

1. **Malware (Malicious Software):** Umbrella term for viruses, worms, Trojans, spyware, and ransomware designed to damage, steal, or hijack systems.
2. **Phishing:** Fraudulent emails, SMS (smishing), or fake login websites tricking users into revealing passwords, OTPs, or card details.
3. **Man-in-the-Middle (MitM) Attack:** Attacker secretly intercepts and possibly alters communication between two parties (e.g., on unencrypted public Wi-Fi).
4. **Denial-of-Service (DoS / DDoS) Attack:** Overwhelming a server or network with massive fake traffic so legitimate users are blocked.
5. **SQL Injection (SQLi):** Inserting malicious SQL code into web input fields (like login boxes) to dump, modify, or delete backend database records.
6. **Zero-Day Exploit:** Attacking a newly discovered software flaw *before* the vendor has released a security patch.
7. **Password / Credential Attack:** Cracking accounts via brute-force guessing, dictionary attacks, credential stuffing, or keylogging.
8. **Cross-Site Scripting (XSS):** Injecting malicious JavaScript into trusted web pages so it executes inside victims' browsers to steal session cookies.
9. **Rootkits:** Stealthy software hidden deep inside the operating system kernel to give attackers persistent, invisible administrator access.
10. **IoT (Internet of Things) & Supply-Chain Attacks:** Compromising poorly secured smart devices (cameras, routers) or trusted third-party software updates to infiltrate networks.

### Part 3: Deep Dive — Ransomware Attack

- **How it works:** Typically enters via phishing email attachments, exposed Remote Desktop Protocol (RDP) ports, or unpatched vulnerabilities. Once executed, it silently encrypts local drives and connected network shares (often using hybrid AES + RSA encryption), displays a ransom note demanding cryptocurrency, and in **double extortion** also threatens to leak stolen sensitive data publicly.
- **Famous real-world example:** **WannaCry (2017)** exploited a Windows SMB flaw (EternalBlue) and infected over 200,000 computers across 150 countries, crippling hospitals and banks.
- **Key Defenses:** Offline/immutable **3-2-1 backups**, timely OS patching, Multi-Factor Authentication (MFA), network segmentation, email filtering, and Endpoint Detection & Response (EDR).

### Part 4: Deep Dive — Distributed Denial-of-Service (DDoS) Attack

```text
                    [Attacker / Botmaster]
                    /         |          \
                   v          v           v
              [Zombie 1]  [Zombie 2] ... [Zombie 10,000]   <-- Compromised Botnet
                    \         |          /
                     \========v=========/  (Massive Flood of Packets / HTTP Requests)
                              v
                   [Target Bank Server]  --> Exhausted Bandwidth/CPU -> Legitimate Users Blocked!
```

- **How it differs from basic DoS:** A **DoS** attack comes from a *single* machine (easy to block by IP). A **DDoS** attack uses a **Botnet** of thousands of hacked PCs and IoT devices worldwide, making simple IP blocking ineffective.
- **Three main DDoS layers:**
  - *Volumetric attacks* (e.g., UDP/DNS amplification) — saturate internet bandwidth.
  - *Protocol attacks* (e.g., SYN flood) — exhaust server/firewall connection tables.
  - *Application-layer attacks* (e.g., HTTP GET/POST flood) — exhaust web server CPU/database queries.
- **Key Defenses:** Upstream ISP/cloud **DDoS scrubbing & Anycast CDNs** (e.g., Cloudflare, Akamai), Web Application Firewalls (WAF), SYN cookies, rate limiting, and over-provisioned bandwidth.

### Why This Works & Why Not

- **Why Ransomware targets availability + confidentiality:** Paying ransom is strongly discouraged because decryption keys are not guaranteed and paying funds future attacks; immutable backups neutralize the attacker's leverage.
- **Why firewalls alone cannot stop volumetric DDoS:** Even if your office firewall drops every attack packet, if 100 Gbps of flood traffic hits your 1 Gbps internet pipe, the pipe itself is already choked upstream! That is why traffic must be scrubbed *before* reaching your link.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **Cybersecurity Definition + CIA Triad (2 marks):** Crisp 3-line definition mentioning Confidentiality, Integrity, and Availability.
2. **Top 10 Cyber Attacks (3 marks):** Numbered list of 10 distinct attacks with a short 1-line explanation for each.
3. **Ransomware Discussion (2.5 marks):** Definition, delivery vectors (phishing/RDP), encryption + extortion mechanism, and 2–3 defenses (offline backups, patching).
4. **DDoS Discussion + Mini Diagram (2.5 marks):** Contrast DoS vs DDoS, explain Botnet/Zombies, mention Volumetric/Protocol/App floods, and list 2–3 defenses (CDN scrubbing, WAF, rate limiting).

### Common Exam Traps
- **Trap 1:** Saying DDoS *steals* data. DDoS primarily attacks **Availability** (crashing/slowing service), though attackers sometimes use it as a smokescreen during another breach.
- **Trap 2:** Listing only 10 bare names with zero explanation — adding even half a line per attack dramatically raises marks in written exams.
- **Trap 3:** Confusing **Ransomware** with **Spyware** — Spyware silently watches/steals data in secret, whereas Ransomware deliberately announces itself with a ransom demand after locking files.
