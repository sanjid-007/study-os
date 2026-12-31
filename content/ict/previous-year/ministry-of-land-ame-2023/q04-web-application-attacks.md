---
id: mol-ame-2023-q4
title: Different Types of Web Application Attacks (OWASP Top Threats)
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Web Application Security & OWASP Attacks
category: previous-year
itemType: written
difficulty: easy
examSlug: ministry-of-land-ame-2023
examInstitute: Ministry of Land
examPost: Assistant Maintenance Engineer
examYear: 2023
examAuthority: Ministry of Land
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Major web application attacks include: SQL Injection (SQLi), Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), Remote Code Execution (RCE), Path/Directory Traversal, DoS/DDoS, Man-in-the-Middle (MITM), Phishing, Broken Authentication/Session Hijacking, and Sensitive Data Exposure.
  Core defenses: Prepared statements (SQLi), output encoding & CSP (XSS), anti-CSRF tokens/SameSite cookies (CSRF), TLS + MFA + least privilege.
memoryHook: "Web Big 3: SQLi tricks the DATABASE, XSS tricks the VICTIM'S BROWSER, CSRF tricks a LOGGED-IN USER into sending forged requests!"
tags:
  - web-security
  - owasp
  - xss
  - csrf
  - sql-injection
  - cybersecurity
---

## Problem Statement

Write down and briefly explain the different types of **Web Application Attacks**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine running a busy public service counter online. Clever attackers don't smash the glass — they try **10 sneaky tricks** against your forms, clerks, and visitors:
- Slipping secret orders inside a form box so the back-office filing robot dumps every file (**SQLi**).
- Planting a sneaky sticky note on your public noticeboard so anyone who reads it gets their wallet picked (**XSS**).
- Tricking a logged-in visitor into clicking a fake prize button that silently submits a money transfer using their still-open badge (**CSRF**).
- Asking for file `../../../secret_passwords` to sneak out of the public folder (**Path Traversal**), flooding the doorway with fake crowds (**DoS/DDoS**), impersonating the bank with a lookalike letter (**Phishing**), or hijacking someone's stolen entry wristband (**Session Hijacking**)!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Slipping hidden orders into a form to hijack the database | **SQL Injection (SQLi)** |
| Planting malicious script on a web page to run in visitors' browsers | **Cross-Site Scripting (XSS)** |
| Tricking a logged-in browser into sending an unwanted forged request | **Cross-Site Request Forgery (CSRF)** |
| Using `../` to escape the web folder and read server files | **Path (Directory) Traversal** |
| Running arbitrary OS commands on the web server | **Remote Code Execution (RCE)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 10 Essential Web Application Attacks (With Primary Fixes)
1. **SQL Injection (SQLi):** Injecting malicious SQL into inputs to dump/alter databases. *(Fix: Parameterized queries / Prepared statements)*
2. **Cross-Site Scripting (XSS):** Injecting malicious JavaScript into web pages to steal cookies/tokens or hijack victim sessions (Stored, Reflected, DOM-based). *(Fix: Context-aware output encoding, `HttpOnly` cookies, CSP)*
3. **Cross-Site Request Forgery (CSRF):** Tricking a victim's authenticated browser into submitting unauthorized state-changing requests (e.g., password change or fund transfer). *(Fix: Anti-CSRF tokens + `SameSite=Lax/Strict` cookies)*
4. **Remote Code Execution (RCE):** Exploiting deserialization, command injection, or unsafe file uploads to execute attacker code directly on the server. *(Fix: Patch dependencies, avoid `eval`/shell exec, sandbox uploads)*
5. **Path / Directory Traversal:** Supplying `../../etc/passwd` in file paths to read restricted server files. *(Fix: Strict filename allowlists & canonical path validation)*
6. **Denial of Service (DoS / DDoS):** Exhausting web server CPU, bandwidth, or DB connections so legitimate users are locked out. *(Fix: Rate limiting, CDN/Anti-DDoS scrubbing, WAF)*
7. **Man-in-the-Middle (MITM):** Intercepting or altering unencrypted traffic between browser and server. *(Fix: Enforce HTTPS / TLS 1.3 + HSTS)*
8. **Broken Authentication & Session Hijacking:** Exploiting weak passwords, brute-force logins, or predictable session IDs to take over accounts. *(Fix: MFA, Argon2/bcrypt password hashing, secure random session cookies)*
9. **Sensitive Data Exposure (Cryptographic Failures):** Storing/transmitting passwords, NIDs, or card data in plaintext or weak hashes (MD5/SHA-1). *(Fix: TLS in transit, AES-256 at rest, strong password hashing)*
10. **Phishing & Clickjacking:** Tricking users with spoofed login sites or invisible `<iframe>` overlays. *(Fix: MFA/WebAuthn passkeys, `X-Frame-Options: DENY` / CSP `frame-ancestors`)*

### Why This Works & Why Not
- **XSS vs. CSRF (The #1 Exam Confusion):** **XSS** exploits the *user's trust in a website* (runs attacker JS inside the victim's browser); **CSRF** exploits the *website's trust in the user's browser* (abuses auto-sent cookies without needing JS on the target site)!

## 4. Written Exam Blueprint & Common Traps

1. **List 8–10 crisp attack types** with a 1-line explanation (and optionally 1-word fix) for each — SQLi, XSS, CSRF, RCE, Path Traversal, DDoS, MITM, Broken Auth, Sensitive Data Exposure, Phishing.
2. **Classic Trap:** Mixing up XSS (attacker code executes in victim browser) and CSRF (forged cross-origin action abusing logged-in cookies).
