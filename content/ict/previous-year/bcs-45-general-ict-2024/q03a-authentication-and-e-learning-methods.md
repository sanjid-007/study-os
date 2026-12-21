---
id: bcs45-gen-ict-q03a
title: Authentication & E-Learning Authentication Methods
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Identity, Authentication & E-Learning Security
itemType: written
category: previous-year
examSlug: bcs-45-general-ict-2024
examInstitute: 45th BCS General (BPSC)
examPost: Written ICT
examYear: 2024
examAuthority: BPSC
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "Authentication is the security process of verifying that a user or system is genuinely who they claim to be (distinct from Authorization, which decides what permissions they have after login), built on three factors: Something You Know, Something You Have, and Something You Are.\nE-learning platforms secure both logins and remote exams via Knowledge-based (Password/SSO), Two-Factor/OTP (MFA), Biometric/Webcam Proctoring, Behavioral Biometrics (keystroke dynamics), and Digital Certificates/Federated OAuth."
memoryHook: "Authentication = showing your passport at the airport gate ('Who are you?'); Authorization = checking your boarding pass ('Which seat are you allowed in?')."
version: 1
tags:
  - cybersecurity
  - authentication
  - mfa
  - biometrics
  - e-learning
  - bcs-45-general
  - bpsc
  - written
---

## Problem Statement

What is meant by **Authentication**? Describe the major **e-learning authentication methods** used to verify learners and secure online assessments.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine walking up to a university exam hall:
- First, the invigilator checks your **Student ID card and matches your face** to confirm you really are the enrolled student — that is **Authentication** (*"Prove who you are"*).
- Next, the seating chart checks whether you are permitted to enter **Room 302** (and NOT the confidential faculty vault) — that is **Authorization** (*"What are you allowed to do?"*).

In an **online e-learning platform** (like Coursera, Moodle, or a university LMS), the invigilator isn't physically standing at the door — so the platform combines passwords, phone OTPs, webcam facial checks, and even typing-rhythm analysis to stop proxy exam-takers and account sharing!

## Part 1: What Is Authentication?

**Authentication** is the security mechanism of **verifying the claimed identity** of a user, device, or system before granting access to digital resources.

Every authentication technique relies on one or more of the **Three Classical Authentication Factors**:

| Factor Category | Plain Meaning | Concrete Examples |
|---|---|---|
| **1. Knowledge Factor** | Something you **know** | Password, PIN, security question |
| **2. Possession Factor** | Something you **have** | Smartphone OTP app, hardware token, smart card |
| **3. Inherence Factor** | Something you **are** | Fingerprint, facial scan, iris, voice, typing rhythm |

Combining **two or more distinct factors** creates **Multi-Factor Authentication (MFA / 2FA)**.

## Part 2: E-Learning Authentication Methods

Online Learning Management Systems (LMS) and remote proctoring platforms deploy layered authentication methods both at **login** and **continuously during online exams**:

1. **Username & Password (Knowledge-Based Authentication):**
   - The baseline method where learners enter registered credentials; hardened using strong password policies, salted cryptographic hashing (e.g., Argon2/bcrypt), and account lockout against brute-force attacks.
2. **Multi-Factor Authentication (MFA / OTP):**
   - Pairs the password with a time-sensitive **One-Time Password (OTP)** sent via SMS, email, or an Authenticator app (TOTP), preventing unauthorized logins even if a password leaks.
3. **Single Sign-On (SSO) & Federated Identity (OAuth 2.0 / SAML 2.0):**
   - Allows students to sign into Moodle, Google Classroom, or library portals seamlessly using their verified institutional account (university email or national identity provider) with centralized session revocation.
4. **Physiological Biometric & Live ID Proctoring:**
   - Uses webcam **facial recognition** matched against a government/student photo ID, plus fingerprint/Face ID on mobile LMS apps, to verify that the enrolled student — not an impersonator — is sitting the exam.
5. **Continuous Behavioral Biometrics (Keystroke & Mouse Dynamics):**
   - Transparently monitors a student's unique typing cadence, key hold times, and interaction patterns **throughout** an online exam to detect mid-exam handoffs to a proxy taker.
6. **Challenge–Response & Periodic Photo-ID Checks:**
   - Prompts learners with randomized personal/profile verification questions or periodic live selfie checks during high-stakes online assessments.
7. **Digital Certificates & Smart Cards (PKI):**
   - Used in high-assurance corporate or government training portals where client-side cryptographic X.509 certificates prove device and user identity.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Define Authentication clearly (contrast 1 line with Authorization), state the **3 Authentication Factors** (Know / Have / Are), and explain **5–6 e-learning authentication methods** highlighting continuous exam integrity (MFA, SSO, Biometrics, Keystroke Dynamics).
- **Classic MCQ Trap:** Asking for a **Password + a Security Question** is **NOT** Multi-Factor Authentication (2FA) — both belong to the **same factor** (*Something You Know*)! True 2FA requires two **different** factor categories (e.g., Password + Authenticator OTP).
