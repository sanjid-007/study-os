---
id: cb-ame-2024-q5
title: Ten Innovative Applications of ICT in Online Banking Systems
track: ict
trackLabel: ICT & Computer
subject: banking-ict
subjectLabel: Banking ICT & FinTech
topic: Digital Banking Transformation
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. Customer Channels (4): Mobile Banking Apps, Digital Wallets & Contactless NFC/QR/Bangla QR (Token + SE/HCE, EMVCo/NPSB), PFM tools, AI Chatbots.\n2. Rails & Data (4): Open Banking APIs (OAuth 2.0/FAPI/mTLS valet key, AIS/PIS/CAF), Blockchain, Predictive Credit Analytics, Real-Time Rails (RTGS/NPSB/BEFTN).\n3. Trust (2): Biometric Auth and AI Real-Time Fraud Detection."
memoryHook: "Group all 10 banking ICT innovations into 3 pillars (Channels, Rails/Data, Trust): Digital Wallets pay via 4 cm NFC Pull (Token + SE/HCE) or internet QR Push (Bangla QR = one universal phone number over NPSB), and Open Banking replaces password screen-scraping with a revocable 'valet key' (OAuth 2.0 + FAPI + mTLS + SCA)."
version: 3
tags:
  - banking-ict
  - fintech
  - online-banking
  - digital-wallet
  - nfc
  - bangla-qr
  - open-banking
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Describe the transformative power of ICT with **ten** innovative applications for the online banking system.

## Plain-English Intuition (3-Pillar Memory Map)

To recall all 10 applications effortlessly under exam time pressure, organize modern online banking into **3 functional pillars**:

1. **Customer Channels (How people pay & interact):** Mobile Banking Apps, Digital Wallets (NFC/QR/Bangla QR), Personal Financial Management (PFM), AI Chatbots.
2. **Rails & Data (How money & data move behind the scenes):** Open Banking APIs, Blockchain & Distributed Ledgers, Predictive Analytics & Credit Scoring, Real-Time Interbank Settlement Rails (`RTGS / NPSB / BEFTN`).
3. **Trust & Security (How accounts stay safe):** Biometric Authentication, AI Cybersecurity & Real-Time Fraud Detection.

## Ten Innovative ICT Applications in Online Banking

| # | Innovation | Core Banking Impact |
|---|---|---|
| **1** | **Mobile Banking Apps** | 24/7 account management, instant fund transfers, utility bill payments, e-KYC onboarding, and remote check deposits via smartphones. |
| **2** | **Digital Wallets & Contactless NFC / QR / Bangla QR** | Tokenized virtual cards and e-money wallets enabling fast 4 cm tap-to-pay (`NFC`) and low-cost interoperable merchant payments (`Static/Dynamic QR`, `Bangla QR`). |
| **3** | **Personal Financial Management (PFM)** | Automated spending categorization, budgeting dashboards, and savings goal tracking directly inside banking apps. |
| **4** | **AI-Powered Virtual Assistants & Chatbots** | NLP-driven 24/7 support handling balance queries, instant card freezes, and dispute initiation. |
| **5** | **Biometric Authentication** | Fingerprint, facial, and voice verification replacing weak static PINs with device-bound identity assurance. |
| **6** | **Blockchain & Distributed Ledgers** | Tamper-evident cross-border settlement, trade-finance Letters of Credit (LCs), and smart-contract automation cutting settlement delays. |
| **7** | **Predictive Analytics & Credit Scoring** | Machine-learning models analyzing cash flows to personalize loan offers, forecast churn, and improve underwriting accuracy. |
| **8** | **Open Banking APIs** | Consent-driven REST APIs (`AIS / PIS / CAF`) letting licensed FinTechs read account data or initiate payments via revocable tokens without ever seeing customer passwords. |
| **9** | **AI Cybersecurity & Real-Time Fraud Detection** | Behavioral anomaly scoring, device fingerprinting, and automated blocking against phishing, account takeover, and malware. |
| **10** | **Real-Time Interbank Settlement Rails (RTGS / NPSB / BEFTN)** | High-speed electronic clearing switches enabling instant 24/7 interbank transfers and nationwide real-time gross settlement. |

## Deep Dive #1: Digital Wallets, NFC & Bangla QR (Rahim's Evening Story)

Imagine **Rahim** goes out for the evening with just his smartphone -- no cash, no plastic cards. Follow him through **2 stops** to lock in the entire architecture forever.

*(Note: Digital Wallets come in **2 flavors** -- **Card-Based / Pass-Through Wallets** like Apple Pay, Google Pay, or bank Tap-to-Pay that store a virtual copy of your card, and **Stored-Value Wallets** like bKash, Nagad, or Rocket that hold an e-money cash balance directly inside the app.)*

### Act 1: The Fake Mask Trick (Tokenization, SE & HCE)

Handing your real 16-digit card number (**PAN**) to strangers is risky -- anyone who copies it can rob you online later. So Rahim's Digital Wallet does two clever things:

- **Tokenization:** Replaces the real PAN with a **fake disguise number (Token)**.
- **Dynamic Cryptogram:** Generates a **self-destructing one-time password** for every single tap -- even if a hacker eavesdrops on the radio signal, it expires immediately (blocks replay attacks).

Where does the phone hide these fake masks?
- **The Mini Steel Safe (Hardware -- Secure Element / SE, e.g., Apple Pay):** Locked inside a tamper-proof physical chip welded onto the motherboard. Even with **zero internet**, the safe still opens and pays.
- **The Cloud Courier (Software -- Host Card Emulation / HCE, e.g., Google Pay / Android wallets):** No special hardware chip required. Software fetches a small stack of temporary tokens from the **cloud** whenever online and hands them out at checkout.

### Act 2: Stop 1 -- Fancy Coffee Shop & Real-Life Aarong Tap (Contactless NFC)

Rahim buys a coffee (or pays **Tk 100 at Aarong** using an NFC-enabled Android wallet like NexusPay). You **never** type the amount on your phone in NFC -- the **seller** sets the bill on the POS machine (**Pull Payment**):

1. **Cashier sets the bill:** Types `100` into the NFC POS terminal; screen shows *"Tap or Insert Card"*.
2. **You arm your phone:** Unlock your phone with **fingerprint / Face ID / PIN** (and open *Tap & Pay* if not set as default wallet). Because NFC payment is blocked while locked, nobody can secretly skim your phone in a crowded lift.
3. **Hover within 4 cm:** Hold the back of the phone within **4 cm** of the POS contactless icon. Phone and POS whisper over **13.56 MHz** (**ISO/IEC 14443**).
4. **Beep & Done (< 500 ms):** The POS pulls the one-time **Token + Dynamic Cryptogram** and gets bank approval in under half a second. Small bills need **no POS PIN**; large bills (e.g., **Tk 10,000**) prompt for your 4-digit card PIN on the POS keypad for extra security.

### Act 3: Stop 2 -- Mama's Roadside Tea Stall (QR Code & Bangla QR)

Next, Rahim buys a **Tk 20** tea from Mama's roadside stall. Mama cannot afford an NFC POS terminal, so he prints a **Tk 5 paper sticker** and tapes it to the tea jar:

- **Static QR:** Fixed paper sticker encoding Mama's merchant account. Rahim scans it with his camera, **types `20` himself**, enters his PIN, and pushes the payment over the **internet** (**Push Payment** -- phone *must* have internet).
- **Dynamic QR (Supermarket Screen):** Generates a fresh QR code with Rahim's exact **Tk 540** bill already locked in -- preventing typos or tampering.
- **Bangla QR (Why It Exists):** Previously, Mama needed 6 separate stickers (bKash, Nagad, City Bank, BRAC Bank -- **Closed-Loop** chaos). Bangladesh Bank introduced **Bangla QR** (global **EMVCo** standard routed over **NPSB**). Think of it like **one phone number**: just as a single Grameenphone SIM receives calls from Robi, Banglalink, and Teletalk, Mama only needs **ONE merchant account and ONE Bangla QR sticker** to receive money seamlessly from *any* bank or MFS app (**Open-Loop Interoperability**).

### Story-to-Exam Cheat Sheet (Wallets, NFC & QR)

| In Rahim's Story | Exact Exam Keyword to Write |
|---|---|
| Fake disguise card number | **Tokenization** (hides real 16-digit PAN) |
| Self-destructing 1-time code | **Dynamic Cryptogram** (blocks replay attacks) |
| Mini steel safe welded inside phone | **Secure Element (SE)** -- hardware chip, works offline (Apple Pay) |
| Software fetching tokens from cloud | **Host Card Emulation (HCE)** -- software-based (Google Pay / Android) |
| 4 cm radio whisper at cafe / Aarong | **NFC** -- **13.56 MHz**, **ISO/IEC 14443**, `< 500 ms`, **Pull payment** |
| Mama's fixed paper sticker (buyer types amount) | **Static QR** -- near-zero merchant cost, needs internet, **Push payment** |
| Supermarket screen QR (exact bill locked in) | **Dynamic QR** -- eliminates amount typos and tampering |
| Mama's 1 universal sticker for all banks & MFS | **Bangla QR** -- **EMVCo** standard over **NPSB** (**Interoperability**) |

## Deep Dive #2: Open Banking APIs (The Restricted Valet Key Story)

Suppose you have accounts at 3 banks and want a budgeting app (**Third-Party Provider / TPP**) to track your spending:

- **The Old Dangerous Way (Screen Scraping):** You hand the app your **actual bank username and password**. A bot logs in as you and scrapes the webpage. If the app gets hacked, thieves own your bank account.
- **The Open Banking API Way (The Valet Key):** The app redirects you to **your own bank's login screen**. You verify yourself with your bank and hand the app a **restricted, expiring visitor pass (Access Token)** saying: *"Read my balance only -- NO transfers -- expires in 90 days."* You can revoke it anytime, and the app **never sees your password**.

### 3 Core Open Banking API Types

1. **Account Information APIs (AIS / AISP):** Read-only access to balances and transaction history (budgeting apps, credit scoring).
2. **Payment Initiation APIs (PIS / PISP):** Triggers a direct **account-to-account (A2A)** transfer at checkout without needing a card.
3. **Confirmation of Funds APIs (CAF / PIISP):** Returns a simple **Yes/No** answer on whether enough funds exist -- without exposing the actual balance.

### 5-Step Flow & 4-Layer Bank Architecture

```text
Fintech App (TPP)
  --> 1. Redirect user to Bank Consent Screen
  --> 2. Strong Customer Authentication (SCA: 2 of 3 factors)
  --> 3. Bank issues scoped OAuth 2.0 / FAPI Access Token (never password)
  --> 4. API call: Bank API Gateway (mTLS, rate limits)
       --> Auth & Consent Layer --> Middleware --> Core Banking System
```

| Feature | Traditional Banking / Screen Scraping | Open Banking API Model |
|---|---|---|
| **Data Control** | Siloed exclusively inside the bank | Customer-controlled; shared with licensed TPPs via explicit consent |
| **Access Method** | Customer shares **raw login credentials** with bots | Bank issues scoped, revocable **OAuth 2.0 Access Tokens** |
| **Reliability & Security** | Fragile (breaks on UI changes); high fraud risk | Standardized REST/JSON APIs with full audit trails & **mTLS** |

## Written Exam Angle & Common MCQ Traps

- **Count Your 10 Points Clearly:** Number `1` to `10` cleanly and include Bangladesh-specific rails (`RTGS`, `BEFTN`, `NPSB`, `Bangla QR`, `e-KYC`) to stand out in BIBM/Bangladesh Bank scripts.
- **Pull vs. Push Payment Trap:** **NFC / Card Tap** = **Pull payment** (merchant's POS enters amount and pulls authorization); **Merchant-Presented QR (MPM)** = **Push payment** (customer initiates and pushes money from their app).
- **Bangla QR Magic Word:** If asked *"What problem does Bangla QR solve?"*, always highlight **Interoperability** -- one merchant account and one QR accepting payments across all banks, MFS, and PSPs via **NPSB**.
- **OAuth 2.0 vs. OIDC vs. FAPI 2.0:** **OAuth 2.0** = *Authorization* (permissions), **OIDC** = *Authentication* (user identity), **FAPI 2.0** = Financial-grade hardening (mandates **PKCE**, **PAR**, and **sender-constrained tokens** so stolen tokens cannot be replayed).
- **mTLS & SCA:** **mTLS (Mutual TLS)** means *both* the bank server and the TPP app prove identity with digital certificates; **SCA (Strong Customer Authentication)** requires at least **2 of 3 independent factors** (*Knowledge*: password/PIN, *Possession*: phone/OTP, *Inherence*: fingerprint/Face ID).
