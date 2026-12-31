---
id: mongla-ap-2023-q8
title: How Two-Factor Authentication (2FA) Works
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Authentication & Two-Factor Authentication (2FA)
category: previous-year
itemType: written
difficulty: easy
examSlug: mongla-port-ap-2023
examInstitute: Mongla Port Authority
examPost: Assistant Programmer
examYear: 2023
examAuthority: Mongla Port Authority
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Two-Factor Authentication (2FA) requires proving your identity with TWO DIFFERENT categories of credentials before logging in: Something You Know (password/PIN), Something You Have (phone/OTP/hardware key), or Something You Are (fingerprint/Face ID).
  Even if a hacker steals your password via phishing or a data breach, they still cannot log in without your second independent physical or biometric factor!
memoryHook: "2FA = bank safe needing BOTH your secret PIN (in your head) AND your physical ATM card or fingerprint (on your body)!"
tags:
  - 2fa
  - mfa
  - authentication
  - cybersecurity
---

## Problem Statement

Explain how Two-Factor Authentication (2FA) works with a real-world example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim locks his apartment door with just a single number-pad code (`4821`). If a clever thief secretly watches Rahim type `4821` over his shoulder, the thief can walk right inside anytime Rahim is away!

Now imagine Rahim upgrades his front door so it needs **two completely different kinds of proof**:
1. First, you type the secret code (`4821`) that lives **inside your head**.
2. Second, the door refuses to open until you also press your **actual thumbprint** (or tap your **physical hotel keycard** from your pocket)!

Now even if the thief spies on `4821`, he is stuck outside on the porch because he does NOT have Rahim's physical keycard or thumbprint! That double-barrier defense is **Two-Factor Authentication (2FA)**.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Secret code remembered inside your head | **Factor 1 — Knowledge** (*Something You Know*: Password, PIN) |
| Physical keycard carried in your pocket | **Factor 2 — Possession** (*Something You Have*: Phone TOTP, Smart Card, FIDO2 Key) |
| Your actual thumbprint or face | **Factor 3 — Inherence** (*Something You Are*: Fingerprint, Face ID, Iris) |
| Requiring two DIFFERENT categories to unlock | **Two-Factor Authentication (2FA)** (a subset of MFA) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```text
  [1. User enters Username + Password] ---> [ Server verifies Factor 1 ]
                                                      | (Pass)
                                                      v
  [3. User enters 6-digit TOTP / Biometric] <--- [ Server sends 2FA Challenge ]
                    |
                    v
         [ Server verifies Factor 2 ] ---> [ Access Granted! ]
```

### Step-by-Step Real-World Example (Online Banking Login)
1. **Factor 1 (Knowledge):** Rahim enters his email and password on the banking portal. The server checks the salted password hash.
2. **Challenge Issued:** Instead of granting immediate access, the server asks for a second factor.
3. **Factor 2 (Possession):** Rahim opens his offline **Authenticator App (TOTP — Google Authenticator / Microsoft Authenticator)** — or receives a push prompt / taps a YubiKey — and submits the 30-second one-time code.
4. **Access Granted:** Because BOTH independent factors match, the server creates an authenticated session.

### Why This Works & Why Not
- **Why Password + Security Question is NOT true 2FA:** Both a password AND *"What is your mother's maiden name?"* belong to the **same category (Knowledge)** — that is "Two-Step," NOT true Two-Factor! True 2FA requires **two DIFFERENT categories** (e.g., Knowledge + Possession).
- **Why Authenticator Apps / Hardware Keys beat SMS OTP:** SMS messages can be stolen via **SIM swapping** or telecom SS7 attacks; offline TOTP apps and FIDO2 passkeys resist phishing and SIM hijacking far better.

## 4. Written Exam Blueprint & Common Traps

1. **Name all 3 authentication factor categories** (Knowledge, Possession, Inherence) and explain that 2FA combines **any 2 distinct categories**.
2. **Walk through a concrete 4-step login flow** (e.g., ATM card + PIN, or Password + Authenticator TOTP).
3. **Common Trap:** Calling "Password + Mother's Maiden Name" 2FA — both are Knowledge factors!
