---
id: cb-ame-2024-q7
title: Defense-in-Depth Security Strategy for Online Banking Without Biometrics
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: cybersecurity
subjectLabel: Information Security
topic: Transaction Authentication & Layered Banking Security
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 7
sourcePage: Compact IT p.306-307
hasErrata: false
inMistakeVault: false
memoryHook: "Without biometrics, harden OTP-based banking with 6 non-biometric layers: Phishing-resistant 2FA (TOTP/FIDO2), Dynamic Transaction Signing, Device Fingerprinting, TLS 1.3 + Pinning, AI Fraud Velocity Rules, and Secure SDLC."
version: 1
tags:
  - cybersecurity
  - banking-security
  - mfa
  - defense-in-depth
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Your bank secures online fund transfers by sending an OTP via mobile SMS or email. Without introducing biometric authentication, how can you make the online banking system significantly more secure? Explain your strategy.

## Why SMS/Email OTP Alone Is Insufficient

SMS and email OTPs remain vulnerable to **SIM-swapping**, **SS7 interception**, **email account takeover**, and **real-time phishing proxies**. Strengthening security without biometrics requires a **defense-in-depth** architecture:

## 7-Layer Non-Biometric Security Strategy

1. **Upgrade MFA Beyond SMS/Email OTP:**
   - Replace or supplement SMS OTP with **App-based TOTP** (RFC 6238 authenticator apps), **Hardware Security Keys (FIDO2 / WebAuthn)**, or **Push-Notification Approval** with **Dynamic Linking** (showing exact payee account and amount inside the approval prompt).
2. **Strong Password & Credential Hygiene:**
   - Enforce high-entropy passwords/passphrases, Argon2id/bcrypt salted hashing, leaked-credential screening, progressive account lockout, and short idle session timeouts.
3. **Device Fingerprinting & Risk-Based Step-Up Authentication:**
   - Bind sessions to trusted device profiles (OS, browser/app signature, IP geolocation). Flag unrecognized devices or impossible-travel logins for mandatory step-up verification and out-of-band alerts.
4. **End-to-End Transport & Payload Encryption:**
   - Enforce **TLS 1.3** with HSTS and **Certificate Pinning** on mobile apps to stop Man-in-the-Middle (MITM) interception, alongside AES-256 encryption at rest and HSM-backed key management.
5. **Real-Time Fraud Engine & Transaction Controls:**
   - Deploy ML anomaly detection scoring unusual amounts, new beneficiaries, and rapid velocity; enforce customer-configurable daily transfer limits and cooling-off periods for newly added payees.
6. **Secure Software Development Lifecycle (SSDLC):**
   - Mandate OWASP ASVS compliance, parameterized queries, CSRF/XSS defenses, automated SAST/DAST scanning, Web Application Firewall (WAF), and periodic third-party penetration testing.
7. **Continuous Customer Education & Instant Alerts:**
   - Send real-time debit/login alerts with one-tap account freeze links, and run ongoing anti-phishing awareness campaigns reminding users that the bank never asks for OTPs.
