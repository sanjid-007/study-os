---
id: teletalk-2023-q2
title: The CIA Triad in Information Security (Confidentiality, Integrity, Availability)
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: CIA Triad & Security Fundamentals
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. The CIA Triad defines the three core pillars of information security: Confidentiality, Integrity, and Availability.\n2. Confidentiality keeps data secret from unauthorized eyes (encryption, access control); Integrity ensures data is accurate and untampered (hashing, digital signatures); Availability ensures authorized users can access systems whenever needed (redundancy, backups, DDoS protection).\n3. Real-world security balances all three pillars—locking a server so tightly that authorized users cannot log in breaks Availability!"
memoryHook: "Your mobile banking app needs all three CIA promises: nobody can peek at your balance (Confidentiality), nobody can change 500 to 5000 (Integrity), and the app doesn't crash on payday (Availability)!"
version: 1
tags:
  - cybersecurity
  - cia-triad
  - confidentiality
  - integrity
  - availability
  - teletalk
  - written
---

## Problem Statement

What is the **CIA Triad**? Explain its three components with examples and protection mechanisms.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Promises of a Trustworthy Bank Vault:** Imagine you deposit your university degree certificate and savings passbook in a local bank's safety-deposit room. For you to truly trust that bank, it MUST keep three completely different promises at the exact same time:

1. **Promise 1 — Keep It Private (No Peeking):** Strangers walking past the bank lobby must NOT be able to open your locker or read your bank balance. Only *you* (with your ID and key) can see inside.
2. **Promise 2 — Keep It Unchanged (No Tampering):** When you come back next month, your passbook balance of `50,000` Taka must still say `50,000`—not mysteriously altered to `5,000` by a dishonest clerk or smudged by water!
3. **Promise 3 — Keep It Open When You Need It (No Lockout):** If you rush to the bank on Tuesday morning to withdraw rent money, the bank doors must actually be open and working—not shut down because of a power outage or a mob blocking the entrance!

**Scene 2 -- Why Missing Even ONE Promise Breaks Trust:**
- If strangers can read your balance, privacy is ruined—even if the number is accurate and the bank is open.
- If someone secretly alters your balance, your money is gone—even if nobody else saw it.
- If the bank welds the vault door shut forever so nobody—not even you—can open it, your money is safe from thieves yet completely useless!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Three core promises of a trustworthy bank | **CIA Triad** — foundational model of Information Security. |
| Promise 1: Nobody unauthorized can peek at your balance | **Confidentiality** — protecting data from unauthorized disclosure/reading. |
| Promise 2: Nobody can secretly alter your numbers | **Integrity** — ensuring data stays accurate, complete, and untampered in storage and transit. |
| Promise 3: The bank stays open and responsive when you need it | **Availability** — guaranteeing authorized users have timely, reliable access to systems and data. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### The Three Pillars of the CIA Triad

```text
                Confidentiality
               (Prevent Peeking)
                   /        \
                  /   DATA   \
                 /  SECURITY  \
     Integrity ---------------- Availability
  (Prevent Tampering)         (Prevent Downtime)
```

| Pillar | Definition | Common Threats | Defense Controls |
|---|---|---|---|
| **Confidentiality** | Ensures sensitive information is accessible **only** to authorized individuals, systems, or processes. | Eavesdropping/sniffing, data breaches, phishing, shoulder surfing, SQL injection data leaks. | Encryption (AES, TLS/HTTPS), Multi-Factor Authentication (MFA), Role-Based Access Control (RBAC), least privilege. |
| **Integrity** | Guarantees data remains accurate, consistent, and **unmodified** by unauthorized actors during storage or transmission. | Man-in-the-Middle (MitM) tampering, unauthorized database edits, ransomware corruption, accidental bit flips. | Cryptographic hashing (SHA-256), digital signatures, HMACs, database constraints/audit logs, file integrity monitoring. |
| **Availability** | Ensures systems, networks, and data are **operational and accessible** to authorized users whenever required. | DDoS attacks, hardware/power failures, ransomware lockouts, fiber cuts, software crashes. | Redundant servers & load balancing, RAID, regular tested backups, failover/disaster recovery plans, DDoS mitigation, UPS. |

### Concrete Example: Online Banking Transfer

- **Confidentiality:** TLS/HTTPS encrypts your login password and transfer amount so public Wi-Fi sniffers see only scrambled ciphertext.
- **Integrity:** A cryptographic MAC/checksum guarantees an attacker cannot change `Transfer 500 BDT to Mom` into `Transfer 50,000 BDT to Hacker` mid-flight.
- **Availability:** Redundant cloud data centers and DDoS scrubbing keep the banking portal online 24/7 even during Eid peak traffic.

### Why This Works & Why Not

- **Why "CIA" has nothing to do with the US intelligence agency:** In cybersecurity, CIA is strictly the acronym **C**onfidentiality, **I**ntegrity, **A**vailability.
- **Why security is always a three-way trade-off:** Adding extreme security checks (e.g., 10-step approvals) boosts Confidentiality and Integrity but can hurt Availability and usability. Good engineers tune controls to match the data's sensitivity—for example, a public weather website prioritizes **Integrity** and **Availability** (the forecast is public, so Confidentiality is low), while hospital patient records require high **Confidentiality**, **Integrity**, AND **Availability**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define the **CIA Triad** cleanly as the three foundational objectives of information security.
2. Draw the small triangle diagram (`Confidentiality`, `Integrity`, `Availability`).
3. For each of the three pillars, write: (a) plain definition, (b) 1 concrete threat, and (c) 2 concrete technical controls (e.g., AES/MFA, SHA-256/Digital Signatures, Redundancy/Backups/DDoS protection).

### High-Yield Exam Traps
1. **Confusing Confidentiality with Integrity:** Confidentiality stops unauthorized **reading** (secrecy); Integrity stops unauthorized **changing** (accuracy). Encryption protects Confidentiality; hashing/signatures protect Integrity!
2. **Writing "Authentication" Instead of "Availability":** The "A" in CIA is ALWAYS **Availability**, never Authentication or Authorization!
3. **Forgetting Concrete Controls:** Naming only the definitions without listing real controls (encryption, checksums, backups/redundancy) misses half the exam value.
