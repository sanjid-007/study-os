---
id: brdb-ap-2023-q6
title: HTTP vs. HTTPS — Verifying HTTPS and Troubleshooting SSL/TLS Failures
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Web Security (HTTPS Verification & Troubleshooting)
category: previous-year
itemType: written
difficulty: medium
examSlug: brdb-ap-2023
examInstitute: BRDB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-03-18"
examAuthority: BUET
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  HTTP sends web traffic in plaintext over TCP port 80; HTTPS wraps HTTP inside TLS/SSL encryption over TCP port 443 with CA-verified digital certificates for confidentiality, integrity, and server authentication.
  Verify HTTPS via the https:// URL prefix, browser security/certificate inspector (valid CA + domain + dates), DevTools Security tab (TLS 1.2/1.3, no mixed content); troubleshoot by checking certificate expiry/chain, TCP port 443 firewall rules, HTTP->HTTPS redirects, mixed content, and TLS cipher configs.
memoryHook: "Verify HTTPS = https:// + Valid CA Cert + TLS 1.2/1.3 + Zero Mixed Content; Fix broken HTTPS = check Cert Expiry, Intermediate Chain, Port 443, and Mixed HTTP links!"
tags:
  - https
  - http
  - tls
  - ssl-certificate
  - troubleshooting
  - cybersecurity
---

## Problem Statement

Write the differences between HTTP and HTTPS. How can you recognize that HTTPS is working properly, and if HTTPS is not working correctly, how can you troubleshoot and solve it?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim opens a brand-new online bank website for customers.
- Using **plain HTTP** is like handing customers open paper slips through a busy bus station — anyone can read or swap the numbers.
- Using **HTTPS** is like welcoming customers inside an **armored private booth** displaying an official government-verified license on the glass!

**How does a customer recognize the booth is genuinely secure?** They look for four quick signs: the address starts with the secure label (`https://`), clicking the site security badge shows a **valid, unexpired license** issued to that exact bank's name by a trusted national authority, there are **no red warning alarms**, and no insecure outside windows are propped open inside the booth!

**What if the security alarm goes off instead?** The bank's engineer runs a crisp diagnostic checklist: *Did our license expire? Did we forget to hang the middle verification certificate? Is the secure door (#443) locked by a firewall? Is one old logo image still loading over an open paper slip? Or is the server still using an outdated 1990s lock?*

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Open paper slips vs. armored glass booth | **HTTP (Port 80, Plaintext)** vs. **HTTPS (Port 443, TLS Encrypted)** |
| Official government-verified license on the glass | **X.509 SSL/TLS Digital Certificate** signed by a trusted **CA** |
| One insecure open window inside a locked booth | **Mixed Content** (loading `http://` scripts/images inside an `https://` page) |
| Locked secure door #443 | **Firewall blocking TCP Port 443** |
| Outdated 1990s lock rejected by modern browsers | **Deprecated SSLv3 / TLS 1.0–1.1** (upgrade to **TLS 1.2 / 1.3**) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: HTTP vs. HTTPS Comparison
| Feature | HTTP | HTTPS |
| --- | --- | --- |
| **Security / Encryption** | Plaintext (vulnerable to sniffing & MITM) | **Encrypted via TLS 1.2 / 1.3** |
| **Default TCP Port** | **Port 80** | **Port 443** |
| **Digital Certificate** | Not required | **Required** (issued by trusted CA) |
| **Authentication & Integrity** | None | Proves server identity + detects tampering |
| **SEO & Browser Trust** | Marked **"Not Secure"** by browsers | Preferred by search engines & modern APIs |

### Part 2: How to Recognize That HTTPS Is Working Correctly
1. **URL Scheme:** Address bar begins with **`https://`** (and `http://` automatically redirects via HTTP `301` to `https://`).
2. **Valid Certificate Inspection:** Clicking the browser's site-info icon shows a valid certificate issued by a trusted **Certificate Authority (CA)**, matching the exact domain name (SAN/CN), and within its valid date range.
3. **No Browser Security Warnings:** No `NET::ERR_CERT_*` or "Your connection is not private" alerts.
4. **No Mixed Content & Modern TLS:** Browser **DevTools -> Security / Network tab** confirms **TLS 1.2 or TLS 1.3** with zero insecure `http://` sub-resources (scripts/CSS/images).

### Part 3: How to Troubleshoot & Fix Broken HTTPS
1. **Check Certificate Validity & Domain Match:** Renew expired certificates (`Let's Encrypt` / commercial CA) and verify the domain/subdomain is listed in the certificate's **SAN (Subject Alternative Name)**; also check server system clock!
2. **Fix Incomplete Certificate Chain:** Install the **Intermediate CA certificate** bundle on Nginx/Apache/IIS (missing intermediates cause "Untrusted Certificate" errors on mobile/Linux clients!).
3. **Verify Server Config & Port 443:** Confirm Nginx/Apache listens on `443 ssl`, points to the matching certificate + private key, and firewall/cloud security groups allow inbound **TCP 443**.
4. **Configure HTTP -> HTTPS Redirects & HSTS:** Add a permanent `301` redirect from port 80 to 443 and enable `Strict-Transport-Security` (HSTS).
5. **Eliminate Mixed Content:** Update hardcoded `http://` asset URLs to `https://` or relative paths.
6. **Enable Modern TLS Protocols & Ciphers:** Disable insecure SSLv3 / TLS 1.0 / 1.1; enable **TLS 1.2 & TLS 1.3** with strong AEAD ciphers.
7. **Inspect Server Error Logs & Diagnostic Tools:** Check `/var/log/nginx/error.log` or run `openssl s_client -connect domain:443`.

### Why This Works & Why Not
- **Why a missing Intermediate Certificate breaks some browsers but not others:** Desktop browsers sometimes cache intermediates from other visits, while mobile devices and `curl` fail immediately — always deploy the **full certificate chain (`fullchain.pem`)**!

## 4. Written Exam Blueprint & Common Traps

1. **Structure into 3 clear sections:** (1) 5-row HTTP vs. HTTPS table, (2) 4 verification signs, (3) 6 concrete troubleshooting steps.
2. **Common Trap:** Relying on "the address bar turns green" — modern Chrome/Edge/Firefox removed green address bars years ago; always check `https://`, certificate validity in Site Info, and DevTools TLS status!
