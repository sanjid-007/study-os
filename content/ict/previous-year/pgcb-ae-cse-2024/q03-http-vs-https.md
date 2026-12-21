---
id: pgcb-2024-q3
title: Differences Between HTTP and HTTPS
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Web Security & Transport Encryption
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "HTTP (Port 80) sends web requests and passwords in plain, readable text directly over TCP -- anyone on public Wi-Fi can sniff or alter traffic (MITM).\nHTTPS (Port 443) wraps HTTP inside TLS/SSL encryption verified by a CA-signed X.509 digital certificate, guaranteeing Confidentiality, Integrity, and Server Authentication."
memoryHook: "HTTP is mailing a postcard anyone at the post office can read (Port 80); HTTPS is sealing your letter inside a tamper-proof wax-stamped steel box verified by a passport office (Port 443 + TLS)!"
version: 1
tags:
  - http
  - https
  - tls
  - ssl
  - cybersecurity
  - networking
  - pgcb
  - buet
  - written
---

## Problem Statement

State the key differences between **HTTP** and **HTTPS**.

## Real-Life Story Analogy

Suppose you are sitting in a crowded cafe sending your bank password over free Wi-Fi:
- **HTTP (Postcard):** Writing your username and password on the back of an open postcard. Every coffee-shop patron or router along the path (**packet sniffer / Man-in-the-Middle**) can read it -- or even cross out your recipient account number and write their own!
- **HTTPS (Tamper-Proof Armored Envelope with Verified Seal):** Before sending anything, your browser checks the bank's government-issued digital passport (**X.509 SSL/TLS Certificate** signed by a trusted **Certificate Authority**). Once verified, both sides agree on a secret session key and lock every single byte inside unbreakable encryption (**TLS**) -- anyone sniffing the Wi-Fi sees meaningless scrambled ciphertext, and any tampering breaks the cryptographic integrity check immediately!

## Comprehensive Comparison Table

| Feature | HTTP (Hypertext Transfer Protocol) | HTTPS (Hypertext Transfer Protocol Secure) |
|---|---|---|
| **Security & Encryption** | **Unencrypted (Plaintext)** -- vulnerable to eavesdropping & MITM attacks | **Encrypted via TLS/SSL** -- guarantees Confidentiality, Integrity, and Authentication |
| **Default TCP Port** | **Port `80`** | **Port `443`** |
| **URL Scheme** | `http://` | `https://` |
| **Digital Certificate** | Not required | Requires a valid **X.509 TLS/SSL Certificate** signed by a trusted **CA** |
| **Protocol Stack** | `HTTP -> TCP -> IP` | `HTTP -> TLS/SSL -> TCP -> IP` |
| **Connection Overhead** | Faster initial handshake (TCP 3-way only) | Slight initial **TLS handshake** overhead (minimized in TLS 1.3 to 1-RTT & supports HTTP/2, HTTP/3) |
| **Browser & SEO Treatment** | Flagged as **"Not Secure"** by modern browsers; penalized in search ranking | Trusted padlock indicator; **required** for modern APIs (geolocation, service workers) & boosted in SEO |
| **Best Use Cases** | Public read-only legacy/local pages with zero sensitive data | **All modern web apps** -- especially login portals, banking, e-commerce, and APIs |

## How HTTPS Protects Traffic (Hybrid Cryptography)

```text
  Browser                                               Web Server (Port 443)
     | --- 1. ClientHello (supported TLS ciphers) ---------> |
     | <-- 2. ServerHello + X.509 Certificate (Public Key) - |
     |     [Browser verifies CA signature & domain name]     |
     | --- 3. Key Exchange (Asymmetric: ECDHE / RSA) ------> |
     | <== 4. Encrypted HTTP Data (Fast Symmetric AES) ====> |
```

*(Notice the clever engineering: **Asymmetric crypto** is used ONLY during the handshake to agree on a shared secret, and **fast Symmetric crypto like AES-GCM / ChaCha20** encrypts the actual bulk web data!)*

## Written Exam Angle

- Present a clean **7-row comparison table** highlighting **Port (`80` vs `443`)**, **Encryption (`None` vs `TLS/SSL`)**, **Certificate (`No` vs `CA-signed X.509`)**, **Security properties (`Confidentiality + Integrity + Authentication`)**, and **URL prefix**.
- Mentioning **Hybrid Encryption** (asymmetric handshake + symmetric bulk encryption) shows mastery in BUET exams.

## Exam-Ready MCQ Traps

1. **SSL vs. TLS Trap:** Old `SSL 2.0 / 3.0` protocols are deprecated due to vulnerabilities -- modern HTTPS exclusively runs **TLS (`TLS 1.2` and `TLS 1.3`)**, even though people still casually say "SSL certificate".
2. **Does HTTPS Encrypt the Domain Name (`DNS`)?** HTTPS encrypts the **URL path, query parameters, cookies, headers, and body**, but standard DNS lookups and the TLS `SNI` hostname are visible unless `DoH` (DNS over HTTPS) and `ECH` (Encrypted Client Hello) are enabled!
3. **Port Memorization:** HTTP = **`80`**, HTTPS = **`443`** (never swap with SMTP `25`, DNS `53`, SSH `22`, or FTP `20/21`).
