---
id: ict-concept-open-banking-oauth
title: Open Banking API, OAuth 2.0, FAPI 2.0 & mTLS
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Banking ICT
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Instead of giving a budgeting app your real bank password (dangerous Screen Scraping), Open Banking hands it a restricted, expiring Valet Key (OAuth 2.0 Access Token) issued directly by your bank.\nOAuth 2.0 grants permissions, OIDC proves identity, FAPI 2.0 locks tokens to one sender, and mTLS forces BOTH bank and app to show ID certificates."
memoryHook: "Open Banking = restricted valet key (OAuth 2.0 / FAPI token + mTLS + 2-of-3 SCA) instead of sharing raw passwords (screen scraping)."
version: 1
tags:
  - concepts
  - banking-ict
  - open-banking
  - oauth2
  - mtls
---

## The Real-Life Story

Suppose you want a budgeting app to track your spending across 3 banks:
- **Screen Scraping (Old Risky Way):** Handing the app your actual bank username and password so a bot logs in as you. If that app gets hacked, thieves empty your account.
- **Open Banking API (The Valet Key):** The app sends you to your bank's own login screen. After you verify yourself (**SCA** -- 2 of 3 factors: Password + OTP/Biometric), your bank hands the app a **restricted valet key (Access Token)** that says *"Read balance only -- NO transfers -- expires in 90 days."* The app never sees your password.

## Four Acronyms in One Glance

- **AIS / PIS / CAF:** **AIS** = read balance/history; **PIS** = initiate direct account-to-account payment; **CAF** = Yes/No check if enough funds exist.
- **OAuth 2.0 vs. OIDC:** **OAuth 2.0** = *Authorization* (what you're allowed to touch); **OIDC** = *Authentication* (proving who you are).
- **FAPI 2.0:** Bank-grade OAuth requiring `PKCE`, `PAR`, and **sender-constrained tokens** (a stolen token fails on any other server).
- **mTLS (Mutual TLS):** Unlike normal HTTPS (only the server shows ID), **both** the bank and the third-party app check each other's digital certificates.
