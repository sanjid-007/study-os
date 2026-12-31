---
id: bb-ap-2023-q3
title: Relating CIA Triad (Confidentiality, Integrity, Availability) to Interception, Falsification, Masquerade & DoS
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Security Fundamentals & CIA Triad
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Confidentiality defends against Interception (secretly reading data) and Masquerade (impersonating an authorized user to view private data).\n2. Integrity defends against Falsification (tampering with or fabricating data) and Masquerade (impersonating a trusted sender to inject fake records).\n3. Availability defends against Denial of Service (blocking or flooding a system so legitimate users cannot reach it)."
memoryHook: "In the Village Bank Vault, a Peeping Spy breaks Privacy (Confidentiality), a Forged Cheque or Fake Impostor breaks Truthfulness (Integrity), and a Crowd Blocking the Front Door breaks Access (Availability)!"
version: 1
tags:
  - cia-triad
  - confidentiality
  - integrity
  - availability
  - security-threats
  - cybersecurity
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Preserving **confidentiality**, **integrity**, and **availability** of data is a restatement of the concern over **falsification**, **interception**, **masquerade**, and **denial of service**. Explain how the first three concepts relate to the last four.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Promises of a Good Bank:** Imagine Rahim puts his family's gold jewelry and savings ledger inside a trusted neighborhood bank. Rahim expects three basic promises from the bank:
1. **Keep it Private:** Nobody outside the authorized family should peek at his account balance.
2. **Keep it Untouched and Genuine:** Nobody should secretly change his balance from `100,000` Taka to `1,000` Taka or slip in a fake withdrawal slip.
3. **Keep the Doors Open:** Whenever Rahim shows up during business hours, he should actually be able to walk in and withdraw his money.

**Scene 2 -- Four Ways Crooks Break Those Promises:** Now picture four specific crimes that directly attack those three promises:
- **Crime 1 (The Peeping Spy):** A crook hides behind a curtain and photographs Rahim's bank statement while the clerk carries it across the room. The paper wasn't altered, and the bank is still open—only **privacy** was broken.
- **Crime 2 (The Forged Ledger):** A crook sneaks in and erases a zero from Rahim's balance, or writes a fake transaction into the ledger. Now the record is no longer trustworthy—**accuracy and genuineness** were broken.
- **Crime 3 (The Impostor in Disguise):** A con artist puts on Rahim's glasses and copies his signature to walk up to the counter pretending to be Rahim. Because the clerk thinks it is Rahim, the con artist can *both* read his private balance (breaking **privacy**) *and* submit fake transfer orders (breaking **genuineness**)!
- **Crime 4 (The Crowd Blocking the Door):** A gang pays 500 people to stand in the bank doorway asking pointless questions all day so real customers like Rahim can never reach the teller. Nothing was stolen or forged, yet **access** was completely broken.

Notice that protecting those three promises is simply the positive way of stating that you are defending against those four crimes!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Promise 1: Keep it private | **Confidentiality** — ensuring only authorized parties can read or access sensitive data. |
| Promise 2: Keep it untouched and genuine | **Integrity** — ensuring data is accurate, complete, authentic, and unmodified by unauthorized actors. |
| Promise 3: Keep the bank doors open | **Availability** — ensuring authorized users have reliable, timely access to systems and data whenever needed. |
| Crime 1: Peeping spy photographing the statement | **Interception** — passive eavesdropping or unauthorized reading of data in transit or at rest. |
| Crime 2: Forged ledger / erased zero | **Falsification** — unauthorized modification, tampering, or fabrication of data. |
| Crime 3: Con artist disguised as Rahim | **Masquerade** — impersonating a legitimate user or system to gain unauthorized read/write privileges. |
| Crime 4: Fake crowd blocking the doorway | **Denial of Service (DoS)** — exhausting bandwidth, CPU, or connections to prevent legitimate access. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Mapping Between the CIA Triad and the Four Threat Categories

```text
   SECURITY GOALS (CIA TRIAD)               THREATS PREVENTED
  +-------------------------+           +-----------------------+
  |     Confidentiality     |---------->| Interception          |
  |                         |---+   +-->|                       |
  +-------------------------+   |   |   +-----------------------+
                                +------>| Masquerade            |
  +-------------------------+   |       | (Impersonation)       |
  |        Integrity        |---+       +-----------------------+
  |                         |---------->| Falsification         |
  +-------------------------+           | (Modification/Fake)   |
                                        +-----------------------+
  +-------------------------+           +-----------------------+
  |      Availability       |---------->| Denial of Service     |
  +-------------------------+           | (Interruption / DoS)  |
                                        +-----------------------+
```

### Detailed Relationship Breakdown

| CIA Pillar | Directly Counters | How They Relate | Typical Technical Controls |
|---|---|---|---|
| **Confidentiality** | **Interception** and **Masquerade** | Interception passively reads sensitive data (e.g., packet sniffing), directly violating secrecy. Masquerade lets an attacker impersonate an authorized user to gain unauthorized read access. | Encryption (AES, TLS), strong access control (RBAC), Multi-Factor Authentication (MFA). |
| **Integrity** | **Falsification** and **Masquerade** | Falsification directly alters existing data (modification) or inserts counterfeit data (fabrication). Masquerade allows an impersonator to submit unauthorized transactions or bogus messages as if they came from a trusted source. | Cryptographic hashes (SHA-256), Message Authentication Codes (HMAC), Digital Signatures, database audit logs. |
| **Availability** | **Denial of Service (DoS)** | DoS attacks flood servers, exhaust memory/bandwidth, or crash services (interruption) so legitimate users cannot access the system when needed. | DDoS mitigation, rate limiting, load balancing, redundant servers, regular backups & failover. |

### Why This Works & Why Not

- **Why the CIA Triad and the four threats are two sides of the same coin:** The CIA Triad defines *positive security properties* a system must maintain, while Interception, Falsification, Masquerade, and Denial of Service describe the *negative attack classes* that break those properties. Every security mechanism exists to uphold at least one CIA pillar by blocking one or more of these four threats.
- **Why Masquerade spans BOTH Confidentiality and Integrity (and not just one):** Once an attacker successfully pretends to be an admin or account holder, they can both *steal private files* (violating Confidentiality) and *change or fabricate records* (violating Integrity). In extreme cases, an impostor admin can even shut down servers (violating Availability too!).
- **Why Encryption alone cannot guarantee all three pillars:** Encryption protects **Confidentiality** against interception, yet an attacker can still drop packets (breaking Availability) or flip bits in unauthenticated ciphertext (breaking Integrity). Complete protection requires combining encryption, integrity/authentication checks (HMAC/signatures), and redundancy.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a 1-sentence thesis: the **CIA Triad** (Confidentiality, Integrity, Availability) represents the positive goals corresponding directly to preventing four threat classes (Interception, Falsification, Masquerade, Denial of Service).
2. Dedicate one clear paragraph/bullet to each CIA pillar, explicitly naming which of the four threats it maps to and giving one concrete example (e.g., sniffing, tampering, spoofing, SYN flood) plus one defense control.
3. Include a neat summary mapping table or diagram (`CIA Pillar -> Threat(s) -> Control`) so the examiner sees all four threats accounted for at a glance.

### High-Yield Exam Traps
1. **Leaving Out Masquerade or Mapping It Poorly:** Some students map Interception->Confidentiality, Falsification->Integrity, DoS->Availability, and forget where **Masquerade** goes! Always link Masquerade explicitly to **both Integrity and Confidentiality** (impersonation lets an attacker forge data and read private data).
2. **Confusing Integrity With Confidentiality:** Hiding a message (Confidentiality) is NOT the same as proving it wasn't altered (Integrity).
3. **Confusing Passive vs. Active Threats:** Interception is **passive** (just listening, hard to detect), whereas Falsification, Masquerade, and DoS are **active** (altering streams, pretending to be someone else, or blocking service).
