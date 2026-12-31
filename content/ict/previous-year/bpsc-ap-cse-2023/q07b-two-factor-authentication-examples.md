---
id: bpsc-ap-cse-2023-q7b
title: Two-Factor Authentication (2FA) Definition, Factor Categories, and Examples
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Authentication & Access Control (2FA / MFA)
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. Two-Factor Authentication (2FA) is a security method requiring a user to prove their identity using TWO DIFFERENT authentication factor categories before granting access.\n2. The three classic authentication factors are Knowledge (something you know — password/PIN), Possession (something you have — phone OTP/ATM card/hardware key), and Inherence (something you are — fingerprint/Face ID).\n3. Real examples: ATM Card (Possession) + PIN (Knowledge), or Banking Password (Knowledge) + Authenticator App TOTP (Possession). Note: Password + Security Question is NOT 2FA because both are Knowledge!"
memoryHook: "Opening a bank vault takes TWO different kinds of proof — a secret code in your head (Knowledge) AND a physical key in your pocket (Possession); if a thief peeks at your password online, they still cannot reach into your pocket from another country!"
version: 1
tags:
  - two-factor-authentication
  - 2fa
  - mfa
  - cybersecurity
  - authentication
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

How do you define **2-factor authentication**? Give an **example**. *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Fragile Single Lock:** Imagine locking your family savings inside a locker protected only by a 4-digit combination code. If a pickpocket watches over your shoulder once or guesses your birthday, they have everything they need to empty the locker in seconds — one leaked secret means total defeat!

**Scene 2 — The Two-Lock Bank Vault:** Now imagine a real bank safe-deposit box that demands **two completely different kinds of proof** at the same time:
1. First, you must type your **secret memorised PIN** (*something only you know*).
2. Second, you must insert your **physical metal bank key** (*something only you physically hold in your hand*) — OR press your **thumb onto a fingerprint scanner** (*something you physically are*).

Now think what happens if a remote thief steals your secret PIN: without your physical metal key or your living thumb, the stolen PIN is completely useless! Conversely, if you drop your physical key in a taxi, the finder still cannot open the box without knowing your secret PIN. Requiring **two independent kinds of proof** multiplies security enormously.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Secret memorised PIN inside your head | **Factor 1 — Knowledge** (*"Something you know"*: password, PIN, pattern). |
| Physical metal key / personal phone in your pocket | **Factor 2 — Possession** (*"Something you have"*: ATM card, OTP smartphone, YubiKey/FIDO2 token). |
| Living thumbprint or face | **Factor 3 — Inherence / Biometrics** (*"Something you are"*: fingerprint, Face ID, iris/voice scan). |
| Requiring proof from **two distinct categories** | **Two-Factor Authentication (2FA)** — a specific two-factor case of **MFA (Multi-Factor Authentication)**. |
| Asking for *two* passwords in a row | **Single-Factor (Two-Step), NOT true 2FA** — both proofs belong to the same Knowledge factor! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of Two-Factor Authentication (2FA)

**Two-Factor Authentication (2FA)** is an identity verification mechanism (a subset of Multi-Factor Authentication, MFA) in which a user must supply **two distinct forms of evidence drawn from two different authentication factor categories** before gaining access to an account, system, or financial transaction.

### The Three Standard Authentication Factor Categories

| Factor Category | Plain Meaning | Common Examples |
|---|---|---|
| **1. Knowledge Factor** | *Something you know* | Password, passphrase, 4-digit PIN, lock pattern |
| **2. Possession Factor** | *Something you have* | Smartphone receiving **TOTP** (Google Authenticator) or SMS OTP, **ATM/EMV chip card**, hardware security key (YubiKey / FIDO2) |
| **3. Inherence Factor** | *Something you are* | Fingerprint scan, Facial recognition (Face ID), iris/retina scan |

### Concrete Real-World Examples of 2FA

1. **ATM Cash Withdrawal (Classic Everyday Example):**
   - Factor 1 (Possession): Insert physical **ATM Debit Card**.
   - Factor 2 (Knowledge): Enter your secret **4-digit PIN**.
2. **Online Banking / Gmail / GitHub Login:**
   - Factor 1 (Knowledge): Enter your **Username & Password**.
   - Factor 2 (Possession): Enter a 6-digit time-based one-time code (**TOTP**) generated by an Authenticator App (or approve a push prompt / tap a hardware security key).
3. **Corporate Laptop / Mobile Banking Unlock:**
   - Factor 1 (Knowledge): Enter your **PIN/Password**.
   - Factor 2 (Inherence): Verify your **Fingerprint** or **Face ID**.

### Step-by-Step 2FA Login Walkthrough

```text
  [ User ]
     |--- 1. Enters Username + Password (Knowledge Factor) ---> [ Auth Server ]
     |                                                                | (Password valid!)
     |<-- 2. Challenges for 2nd Factor (e.g., 6-digit TOTP) ----------|
     |                                                                |
     |--- 3. Submits 6-digit code from Phone App (Possession) ------->|
     |                                                                | (TOTP verified!)
     |<-- 4. Access Granted (Authenticated Session Token) ------------|
```

### Why This Works & Why Not

- **Why 2FA stops over 99% of automated credential-stuffing and phishing attacks:** Even if a hacker buys your leaked password from a data breach, they cannot log in because they lack your physical phone, hardware security key, or biometric trait.
- **Why Authenticator Apps (TOTP) and Hardware Keys (FIDO2) beat SMS OTP:** While SMS OTP is far better than password-only login, attackers can sometimes hijack SMS via **SIM-swapping** or telecom interception. Hardware FIDO2/Passkey tokens and TOTP authenticator apps resist remote hijacking far better.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **2FA** clearly: verifying user identity using **two different authentication factors** (not merely two steps!).
2. List all **three authentication factor categories** cleanly (**Knowledge**, **Possession**, **Inherence**) with 2 examples each.
3. Give **2 crisp concrete examples** explicitly labeling *which two factors* are paired (e.g., **ATM Card [Possession] + PIN [Knowledge]**, and **Password [Knowledge] + Authenticator App OTP [Possession]**).
4. Add a quick 3-line login flow diagram and 1 sentence on why 2FA improves security over password-only login.

### High-Yield Exam Traps
- **Trap 1 — Calling "Password + Security Question" 2FA:** **WRONG!** Both a password and your mother's maiden name are *"something you know"* (**Knowledge + Knowledge** = single-factor two-step, NOT 2FA!). True 2FA MUST combine two **different** categories!
- **Trap 2 — Forgetting to give a concrete example:** The prompt explicitly asks *"Give example"* — always name both paired factors clearly (e.g., Password + OTP App, or ATM Card + PIN).
