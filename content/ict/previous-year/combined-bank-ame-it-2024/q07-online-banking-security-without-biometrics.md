---
id: cb-ame-2024-q7
title: Defense-in-Depth Security Strategy for Online Banking Without Biometrics
track: ict
trackLabel: ICT & Computer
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
hasErrata: false
inMistakeVault: true
quickSummary: "1. Never rely on SMS/email OTP alone (SIM-swap/SS7 risk) -- deploy 7-layer Defense-in-Depth without biometrics.\n2. Verify Who: TOTP/FIDO2/Push with Dynamic Linking + Argon2id/lockout passwords + Device Fingerprinting & step-up auth.\n3. Protect & Alert: TLS 1.3/Pinning + AES-256/HSM, AI fraud velocity limits & new-payee cooling-off, SSDLC/OWASP/WAF/pen-test, and instant 1-tap freeze alerts."
memoryHook: "Defense-in-Depth is an onion of 7 backup locks (never trust SMS OTP alone): verify the user (TOTP/FIDO2 Code, Hardened Password, Device/City), protect the transfer (Encryption, AI Fraud Limits, Bug-Free App), and warn the human (Instant 1-Tap Freeze Alerts)."
version: 2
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

## Story Analogy: Why SMS OTP Alone Fails & What "Defense-in-Depth" Means

SMS and email OTPs alone are risky because thieves can steal them via **SIM-swapping**, **SS7 interception**, **email takeover**, or **real-time phishing**.

Imagine keeping gold inside a house:
- **Bad Security (Single Lock):** You put one big padlock on the front door (SMS OTP). If a thief picks that *one* lock, they take all the gold.
- **Defense-in-Depth (The Onion / 7 Walls):** Instead of trusting one lock, you place **7 completely different obstacles** one behind another -- a gate, guard dog, deadbolt, CCTV, motion alarm, steel safe, and phone alert. Even if a thief gets past Wall #1, Wall #2 or #3 stops them cold.

That is all **Defense-in-Depth (Layered Security)** means: **never rely on a single layer of security.**

## The 7 Non-Biometric Walls in Plain English (3 Easy Buckets)

Instead of memorizing a random list, follow the **3 simple questions** a bank asks when someone tries to move Rahim's money:

### Bucket A: "Are you really Rahim?" (Walls 1-3)

1. **Wall 1 -- Stop Relying on SMS for Codes:**
   Instead of texting a code over a phone network (which thieves can intercept), generate codes inside an **offline TOTP Authenticator app** or **FIDO2 hardware key** -- or send a **Push Approval with Dynamic Linking** that explicitly displays *"Approve **Tk 50,000** to **Karim**?"* so Rahim spots scams immediately.
2. **Wall 2 -- Make Passwords Hard to Steal or Guess:**
   Enforce strong passphrases, store them with **salted slow hashing (`Argon2id` / `bcrypt`)** so even stolen databases are unreadable, screen leaked passwords, lock the account after repeated wrong tries, and enforce short **idle session timeouts**.
3. **Wall 3 -- Check the Phone & City:**
   Remember Rahim's usual phone and city (**Device Fingerprinting**). If someone suddenly logs in from an unknown laptop in another country 5 minutes later (impossible travel), block it for **risk-based step-up verification** and alert Rahim immediately.

### Bucket B: "Is the Connection & Bank Safe?" (Walls 4-6)

4. **Wall 4 -- Lock the Data Everywhere:**
   Scramble data in transit with **TLS 1.3 + Certificate Pinning** (stopping cafe Wi-Fi / Man-in-the-Middle spying) **AND** scramble data at rest in the bank's database with **AES-256** (backed by Hardware Security Modules / HSMs).
5. **Wall 5 -- Watch for Weird Transfers:**
   Even if a thief breaks inside, **AI/ML Fraud Detection** flags abnormal behavior: *"Rahim never sends Tk 5,00,000 at 3 AM to a stranger!"* Pair this with customer-set **daily transfer limits** and a **cooling-off waiting period** (e.g., 24 hours) before sending large amounts to a brand-new payee.
6. **Wall 6 -- Keep the Bank's Own App Bug-Free:**
   Follow a **Secure SDLC (SSDLC)** with **OWASP** standards (parameterized queries, CSRF/XSS defenses), place a **WAF (Web Application Firewall)** in front of the app, and run regular automated security scans plus third-party **penetration testing**.

### Bucket C: "Warn the Human!" (Wall 7)

7. **Wall 7 -- Instant Alerts & Scam Awareness:**
   Send Rahim a **real-time alert** the millisecond money moves -- with a **1-tap "Freeze Account"** button -- and continuously educate customers that a real bank **never** calls asking for your OTP or password.

## Exam Cheat Sheet (Plain-English Wall -> Must-Write Keywords)

| Bucket | Plain-English Wall | Must-Write Exam Keywords |
|---|---|---|
| **Who are you?** | **1. Better Login Code** | TOTP Authenticator, FIDO2 / WebAuthn Key, Push with Dynamic Linking |
| | **2. Stronger Passwords** | Salted hashing (`Argon2id` / `bcrypt`), account lockout, idle timeout |
| | **3. Check Phone & City** | Device Fingerprinting, Risk-based Step-Up Authentication |
| **Is it safe?** | **4. Lock Data Everywhere** | `TLS 1.3` + Certificate Pinning (in transit), `AES-256` + HSM (at rest) |
| | **5. Watch Weird Transfers** | AI/ML Fraud Detection, velocity/daily limits, new-payee cooling-off |
| | **6. Bug-Free Bank App** | Secure SDLC (`SSDLC`), OWASP, WAF, Penetration Testing |
| **Warn human** | **7. Instant Alerts** | Real-time debit/login alerts, 1-tap freeze, anti-phishing education |

## Written Exam Angle & Common MCQ Traps

- **MCQ Trap (Layered Security Name):** If an MCQ asks *"Which security principle uses multiple overlapping security controls so a single failure does not breach the system?"*, the exact answer is **Defense-in-Depth** (also called **Layered Security**).
- **Written Exam Shortcut:** Never try to recite acronyms blindly. Remember the **3 buckets** (*Check Who -> Protect System & Transfer -> Alert Human*) and write **1 plain sentence + 1-2 bold exam keywords** for each of the 7 walls.
- **Constraint Check:** Always verify you did **not** accidentally recommend Fingerprint or Face ID -- the prompt explicitly asks for improvements **without biometrics**.
