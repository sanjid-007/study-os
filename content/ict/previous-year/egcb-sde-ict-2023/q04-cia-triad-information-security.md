---
id: egcb-2023-q4
title: CIA Triad in Information Security
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: CIA Triad (Confidentiality, Integrity, Availability)
category: previous-year
itemType: written
difficulty: easy
examSlug: egcb-sde-ict-2023
examInstitute: EGCB
examPost: Sub-Divisional Engineer (ICT)
examYear: 2023
examDate: "2023-01-28"
examAuthority: BUET
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  The CIA Triad is the foundational model of information security built on three pillars: Confidentiality (only authorized users can read data), Integrity (data stays accurate and untampered), and Availability (systems stay accessible whenever authorized users need them).
  Key tools: Encryption & MFA for Confidentiality; Hashes & Digital Signatures for Integrity; Redundancy, Backups & Anti-DDoS for Availability.
memoryHook: "Bank vault rules: Secret (Confidentiality), Untampered balance (Integrity), Open when you need cash (Availability)."
tags:
  - cia-triad
  - cybersecurity
  - confidentiality
  - integrity
  - availability
---

## Problem Statement

What is the CIA Triad in information security? Explain its three pillars briefly.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim deposits ৳50,000 in a bank. For Rahim to trust that bank completely, **three completely separate promises** must ALL hold true at the same time:

1. **Privacy Promise:** Strangers walking past the counter cannot peek at Rahim's secret bank balance or PIN. Only Rahim and authorized bank tellers can view it.
2. **No-Tampering Promise:** Nobody can secretly change Rahim's ৳50,000 into ৳500 (or ৳50,00,000) without getting caught immediately. Every taka recorded must stay genuine and exact.
3. **Always-Open Promise:** When Rahim has a medical emergency at 2 AM and needs his money, the ATM and mobile app actually work — the doors aren't jammed shut by vandals or a dead power backup!

If ANY one of those three promises fails, the bank's security has broken down.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Only authorized people can view the secret balance | **Confidentiality (C)** |
| Balance stays accurate and untampered | **Integrity (I)** |
| ATM and app stay up and reachable whenever needed | **Availability (A)** |
| All three promises together | **The CIA Triad** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```text
               [ CONFIDENTIALITY ]
                (Privacy / Secrecy)
                     /       \
                    /   CIA   \
                   /   TRIAD   \
                  /             \
       [ INTEGRITY ] --------- [ AVAILABILITY ]
     (Accuracy / Trust)         (Uptime / Access)
```

| Pillar | Definition | Main Threats | Primary Controls |
| --- | --- | --- | --- |
| **Confidentiality** | Prevents unauthorized disclosure of sensitive data | Eavesdropping, phishing, data leaks, sniffing | Encryption (AES, TLS), RBAC, MFA, VPN |
| **Integrity** | Guarantees data is accurate, complete, and unmodified in transit or at rest | MITM tampering, SQL injection, ransomware | Cryptographic hashes (SHA-256), HMAC, Digital Signatures, Checksums |
| **Availability** | Ensures authorized users get reliable, timely access to systems and data | DDoS attacks, hardware failure, power outages | Redundancy (RAID), Load Balancing, Backups, DR sites, Anti-DDoS |

### Why This Works & Why Not
- **Why all 3 must be balanced:** Locking a server inside a concrete bunker with no power cord achieves 100% Confidentiality and Integrity, **but 0% Availability** (useless!). Security engineering is always about balancing all three pillars together.

## 4. Written Exam Blueprint & Common Traps

1. **Expand CIA clearly:** **Confidentiality, Integrity, Availability** (never "Central Intelligence Agency"!).
2. **Give 1 threat + 1 defense tool** for each pillar in a compact table or 3 bullet points.
3. **Common Trap:** Mixing up **Integrity** (preventing unauthorized *modification*) with **Confidentiality** (preventing unauthorized *reading*).
