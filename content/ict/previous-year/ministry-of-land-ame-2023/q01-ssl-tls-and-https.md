---
id: mol-ame-2023-q1
title: What Are SSL, TLS, and HTTPS?
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Web Transport Security (SSL, TLS, HTTPS)
category: previous-year
itemType: written
difficulty: easy
examSlug: ministry-of-land-ame-2023
examInstitute: Ministry of Land
examPost: Assistant Maintenance Engineer
examYear: 2023
examAuthority: Ministry of Land
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  SSL (Secure Sockets Layer) was the original 1990s web encryption protocol (now deprecated due to vulnerabilities); TLS (Transport Layer Security) is its modern, secure cryptographic successor (TLS 1.2 / 1.3) providing confidentiality, integrity, and server authentication.
  HTTPS (HyperText Transfer Protocol Secure) is simply HTTP running inside an encrypted TLS tunnel over TCP port 443.
memoryHook: "SSL = older retired armored truck; TLS = modern upgraded armored truck (1.2/1.3); HTTPS = web traffic (HTTP) riding safely inside that TLS armored truck!"
tags:
  - ssl
  - tls
  - https
  - cybersecurity
---

## Problem Statement

What are **SSL**, **TLS**, and **HTTPS**? Explain how they relate to one another.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine sending sensitive land-registry documents across a busy city:
- In the 1990s, engineers built the **first-generation armored security van (`SSL`)** to lock envelopes during transit. It worked well at first, **but** decades later thieves discovered weak hinges in that old design, so banks retired it.
- Engineers then built the **modern upgraded armored van (`TLS`)** with stronger steel locks, tamper-proof seals, and verified driver licenses.
- Finally, when everyday web pages (`HTTP`) ride inside that modern armored van instead of an open bicycle basket, we call the whole secure delivery service **`HTTPS`**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| First-generation 1990s armored van (now retired) | **SSL (Secure Sockets Layer)** — SSL 2.0 / 3.0 deprecated |
| Modern upgraded armored van with strong locks | **TLS (Transport Layer Security)** — TLS 1.2 / TLS 1.3 |
| Web pages riding inside the armored van | **HTTPS** (`HTTP over TLS`, TCP Port `443`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

1. **SSL (Secure Sockets Layer):**
   - Original cryptographic protocol developed by Netscape in the 1990s to encrypt client–server traffic.
   - All SSL versions (SSL 1.0, 2.0, 3.0) have known cryptographic flaws (e.g., POODLE) and are officially **deprecated**.
2. **TLS (Transport Layer Security):**
   - Standardized by the IETF as the **modern successor to SSL** (TLS 1.0/1.1 deprecated; **TLS 1.2 and TLS 1.3** are current standards).
   - Provides **Confidentiality** (symmetric encryption like AES-GCM), **Integrity** (AEAD/HMAC), and **Authentication** (X.509 digital certificates signed by a Certificate Authority).
   - Secures not only web traffic, but also email (SMTPS/IMAPS), VPNs, and APIs.
3. **HTTPS (HyperText Transfer Protocol Secure):**
   - Equals **`HTTP + TLS`** operating over **TCP Port 443** (vs. Port 80 for plaintext HTTP).
   - Protects login credentials, banking sessions, cookies, and web forms from sniffing and MITM tampering.

### Why This Works & Why Not
- **Why people still say "SSL Certificate":** It's a legacy branding habit — every modern "SSL certificate" you buy or generate (e.g., Let's Encrypt) actually runs over **TLS 1.2 / 1.3**!

## 4. Written Exam Blueprint & Common Traps

1. **Expand all 3 acronyms cleanly** and clearly state the evolution: **`SSL (legacy) -> TLS (modern standard)`** and **`HTTPS = HTTP over TLS (Port 443)`**.
2. **Common Trap:** Claiming TLS is only for websites — **HTTPS** is for websites, whereas **TLS** is the general transport encryption layer also used by email, FTPS, and VoIP!
