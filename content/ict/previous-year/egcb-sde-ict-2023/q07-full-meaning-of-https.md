---
id: egcb-2023-q7
title: Full Meaning and Role of HTTPS
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Web Security Protocols (HTTPS / TLS)
category: previous-year
itemType: written
difficulty: easy
examSlug: egcb-sde-ict-2023
examInstitute: EGCB
examPost: Sub-Divisional Engineer (ICT)
examYear: 2023
examDate: "2023-01-28"
examAuthority: BUET
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  HTTPS stands for HyperText Transfer Protocol Secure (default TCP port 443).
  It wraps standard HTTP inside TLS/SSL encryption so passwords, cookies, and web pages stay encrypted, authentic (verified via digital certificate), and untampered in transit.
memoryHook: "HTTP = sending a postcard anyone on Wi-Fi can read (port 80); HTTPS = sealing it inside a tamper-proof locked armored envelope (port 443)."
tags:
  - https
  - tls
  - ssl
  - web-security
  - networking
---

## Problem Statement

Write the full meaning of HTTPS and briefly explain its purpose.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim writes his bank password on an **open paper postcard** and hands it through a crowded café Wi-Fi counter. Every single person who touches that postcard on the way to the bank can read it effortlessly — or even erase his bank transfer amount and write their own!

Now imagine Rahim instead slips his message inside a **sealed, locked steel box** after checking the bank's official government-stamped ID card. Even if a hacker at the coffee shop intercepts the steel box, all they see is locked gibberish — they cannot read it, cannot alter it, and cannot pretend to be the real bank!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Open paper postcard readable by anyone | **HTTP** (Plaintext, Port `80`) |
| Sealed, locked steel box over the internet | **HTTPS** (**HTTP over TLS/SSL**, Port `443`) |
| Checking the bank's government-stamped ID card | **SSL/TLS Digital Certificate** verified by a **Certificate Authority (CA)** |
| Unreadable gibberish to coffee-shop spies | **Symmetric Session Encryption (e.g., AES-GCM)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

- **Full Meaning:** **HTTPS** = **HyperText Transfer Protocol Secure**.
- **Default Port:** **TCP Port 443** (versus Port 80 for plain HTTP).
- **Three Security Guarantees Provided by TLS (Transport Layer Security):**
  1. **Encryption (Confidentiality):** Encrypts URLs, form inputs, passwords, cookies, and page content so eavesdroppers on public Wi-Fi or ISPs cannot read them.
  2. **Authentication:** Uses a **X.509 Digital Certificate** signed by a trusted **Certificate Authority (CA)** to prove you are connected to the genuine website, not an imposter.
  3. **Data Integrity:** Uses message authentication codes (MAC/AEAD) to detect any alteration or injection in transit.

### Why This Works & Why Not
- **Why HTTPS does NOT hide the domain name completely (SNI/DNS):** While HTTPS encrypts the full URL path and payload, basic DNS lookups and unencrypted SNI still reveal *which domain* you connected to (unless DoH/ECH is enabled).
- **Why SSL is mentioned alongside TLS:** Legacy SSL (v2/v3) is deprecated and insecure; modern HTTPS uses **TLS 1.2 / TLS 1.3**, though people still casually say "SSL certificate."

## 4. Written Exam Blueprint & Common Traps

1. **Exact Expansion:** **HyperText Transfer Protocol Secure**.
2. **Bonus 1-liner:** Runs HTTP over **TLS/SSL** on **TCP port 443** to ensure confidentiality, integrity, and server authentication.
3. **Common Trap:** Spelling "Hypertext" as "Hyper Link" or forgetting the final word **"Secure"**!
