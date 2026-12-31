---
id: bepza-2023-q4
title: Difference Between Active Attack and Passive Attack
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Network Security Attacks (Active vs. Passive)
category: previous-year
itemType: written
difficulty: easy
examSlug: bepza-2023
examInstitute: BEPZA
examPost: Programmer
examYear: 2023
examDate: "2023-11-03"
examAuthority: BEPZA
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A Passive Attack silently spies on or copies network traffic without altering data (e.g., eavesdropping, traffic analysis) — hard to detect, prevented mainly by encryption.
  An Active Attack directly modifies, injects, replays, or blocks data/services (e.g., MITM, DoS, SQL injection, masquerade) — easier to detect, threatens Integrity and Availability.
memoryHook: "Passive = invisible spy with binoculars (breaks Confidentiality, prevent with encryption); Active = vandal altering or blocking mail (breaks Integrity/Availability, detect & stop)."
tags:
  - cybersecurity
  - active-attack
  - passive-attack
  - cia-triad
---

## Problem Statement

Write the differences between Active Attack and Passive Attack in network security.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim mails a sealed check for ৳5,000 to Karim through a courier network, and two different criminals try to attack the delivery:

- **Criminal 1 (The Silent Spy):** Criminal 1 quietly peeks through a tiny hole in the mailroom wall and photographs the check while it passes by. He does **NOT** touch the envelope, does **NOT** change the amount, and does **NOT** delay delivery. Karim receives the exact ৳5,000 check on time — neither Rahim nor Karim has any clue someone just read their secret! The only way to beat this spy is to write the check in a secret code so photos are useless.
- **Criminal 2 (The Vandal):** Criminal 2 grabs the envelope, erases `5,000` and writes `50,000` to his own name — OR shreds the mailbag so nothing reaches Karim at all! Because the mail changed or went missing, Rahim and Karim can **spot that an attack happened** quickly, even though stopping every vandal completely is tough.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Silent spy photographing mail without touching it | **Passive Attack** (Eavesdropping / Packet Sniffing / Traffic Analysis) |
| Vandal editing the check or shredding the mailbag | **Active Attack** (Modification / Masquerade / Replay / DoS) |
| Secret code making stolen photos unreadable | **Encryption** (primary defense against Passive Attacks) |
| Spotting tampered amounts or missing bags | **Detection & Recovery** (IDS/IPS, Digital Signatures, Checksums) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | Passive Attack | Active Attack |
| --- | --- | --- |
| **Core Behavior** | Only **monitors / reads / copies** data; never modifies system resources or traffic | **Alters, injects, replays, fabricates, or disrupts** data and system operation |
| **CIA Triad Violated** | **Confidentiality** | **Integrity**, **Availability**, and **Authentication** |
| **Victim Awareness** | Victim is usually **unaware** (no visible disruption) | Victim often notices errors, downtime, or corrupted data |
| **Detection Difficulty** | **Very hard to detect** (leaves no trace on traffic) | **Easier to detect** (logs, MAC/hash mismatch, IDS alerts) |
| **Primary Defense Strategy** | **Prevention** (strong encryption like TLS/IPSec, VPNs) | **Detection + Recovery + Mitigation** (Firewalls, IPS, Digital Signatures, MFA) |
| **Classic Examples** | Packet sniffing (Wireshark), Eavesdropping, Traffic Analysis, Keylogging | Masquerade (spoofing), Replay attack, Message Modification, **MITM**, **DoS / DDoS**, **SQL Injection** |

### Why This Works & Why Not
- **Why Prevention beats Detection for Passive Attacks:** Because a wiretap on a fiber link or passive Wi-Fi sniffer emits zero packets of its own, you often cannot detect it — encrypting the payload ensures stolen packets reveal nothing.
- **Why Active Attacks are harder to prevent 100%:** An attacker can always flood a public IP (DDoS) or try sending forged packets; security focuses on detecting, authenticating (HMAC / digital signatures), rate-limiting, and recovering fast.

## 4. Written Exam Blueprint & Common Traps

1. **Present a 6-row table** contrasting Behavior, CIA Impact, Detectability, Primary Strategy, and Examples.
2. **Name exact examples for each:** Passive (`Release of message contents`, `Traffic analysis`); Active (`Masquerade`, `Replay`, `Modification of messages`, `Denial of Service`).
3. **Classic Trap:** Calling **Man-in-the-Middle (MITM)** passive — a true MITM intercepts and relays/modifies traffic actively (whereas pure silent sniffing is passive).
