---
id: ict-concept-tokenization
title: Tokenization & Dynamic Cryptogram (SE vs. HCE)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Banking ICT
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Instead of showing your real 16-digit bank card number to a shop, your phone hands over a fake disguise number (Token) plus a self-destructing 1-time code (Dynamic Cryptogram).\nApple Pay locks those masks in a physical mini steel safe on the motherboard (SE -- works offline), while Google Pay fetches stacks of masks via software from the cloud (HCE)."
memoryHook: "Token = fake card mask; Dynamic Cryptogram = 1-second self-destructing OTP; SE = offline hardware steel safe (Apple Pay); HCE = cloud-fed software courier (Google Pay)."
version: 1
tags:
  - concepts
  - banking-ict
  - tokenization
  - nfc
  - hce
---

## The Real-Life Story

Imagine walking into a crowded market with a master house key. Giving a stranger a copy of your real key (**16-digit PAN**) lets them rob you later. Instead, your digital wallet hands the cashier a **fake disguise number (Token)** plus a **1-time passcode that self-destructs after one tap (Dynamic Cryptogram)**. Even if a thief records the tap signal, it is useless one second later.

Where does your phone store these fake masks?
- **Secure Element (SE) = Mini Steel Safe:** A physical tamper-proof chip welded inside the phone (used by Apple Pay). Even with zero internet, the safe opens and pays.
- **Host Card Emulation (HCE) = Cloud Courier:** Pure software on Android (Google Pay, NexusPay) that downloads a small stack of temporary tokens from the cloud while online, then spends them one by one at checkout.

## Exam-Ready Contrast

| Term | Real-Life Picture | Exam Keyword |
|---|---|---|
| **Tokenization** | Fake disguise card number | Replaces real 16-digit PAN |
| **Dynamic Cryptogram** | Self-destructing 1-tap code | Prevents replay attacks |
| **Secure Element (SE)** | Welded hardware mini safe | Offline-capable chip (Apple Pay) |
| **HCE** | Cloud-fetched software stack | Software card emulation (Android / Google Pay) |
