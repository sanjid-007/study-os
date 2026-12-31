---
id: bpsc-ap-cse-2023-q8a
title: Electronic Payment System (EPS) — Definition, Architecture Diagram, and 5 Types
track: ict
trackLabel: ICT & Computer
subject: banking-ict
subjectLabel: Banking ICT & FinTech
topic: Electronic Payment Systems & Digital FinTech
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 15
hasErrata: false
inMistakeVault: false
quickSummary: "1. An Electronic Payment System (EPS) allows individuals, businesses, and governments to settle financial transactions digitally over networks without physical cash or paper checks.\n2. Its architecture connects Customer -> Merchant Website/POS -> Payment Gateway (encrypted routing) -> Payment Processor / Card Network -> Acquiring Bank & Issuing Bank for real-time authorization and settlement.\n3. Five major types of EPS are: (1) Credit Card Payment Systems, (2) Debit Card Payment Systems, (3) Online Payment Gateways, (4) Mobile Payment Systems (MFS/NFC), and (5) Digital Wallets (plus EFT/RTGS/BEFTN)."
memoryHook: "An Electronic Payment System is an instant encrypted cash-wire relay: you hand your digital ticket to the Merchant, the Payment Gateway carries it sealed through the Card Network to your Issuing Bank to check funds, and flashes 'Approved!' back in under two seconds!"
version: 1
tags:
  - electronic-payment-system
  - eps
  - payment-gateway
  - digital-wallet
  - banking-ict
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

Define **Electronic Payment System (EPS)** with a **necessary diagram**. Name **5 types of EPS**. *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Buying Shoes Across the Country Without Carrying Cash:** Imagine buying a pair of running shoes from an online shop 300 kilometers away. Mailing a thick envelope of paper banknotes through the post office would take days and could easily be stolen. Writing a paper check means waiting for banks to physically clear ink signatures.

**Scene 2 — The Two-Second Encrypted Relay Team:** Instead, you click **"Pay Now"** on your screen, and a tightly choreographed relay team settles the money safely in under two seconds:
1. **Your Browser / Card:** Hands your payment details inside a sealed armored pouch to the shop's checkout desk.
2. **The Armored Messenger (Gateway):** Locks and forwards that sealed pouch to the central clearing network without ever letting the shopkeeper peek at your secret banking password.
3. **Your Bank (The Vault):** Checks two simple things: *"Is this really our customer (via OTP/PIN)?"* and *"Do they have enough balance or credit limit?"*
4. **Instant Approval & Settlement:** Your bank stamps **"Approved!"**, locks the funds, and flashes the green light straight back to the shopkeeper's screen — while later transferring the actual money smoothly into the shopkeeper's bank account!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Digital cashless money settlement over networks | **Electronic Payment System (EPS)**. |
| Armored messenger sealing and forwarding checkout details | **Payment Gateway** (SSL/TLS encrypted bridge, e.g., SSLCommerz, Stripe, PayPal). |
| Central clearing highway connecting different banks | **Card Network / Payment Switch** (Visa, Mastercard, NPSB, Clearing House). |
| Customer's bank checking balance/OTP & deducting funds | **Issuing Bank** (customer's bank). |
| Shopkeeper's bank receiving the settled funds | **Acquiring Bank** (merchant's bank). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of Electronic Payment System (EPS)

An **Electronic Payment System (EPS)** is a computerized method of conducting financial transactions and transferring funds **electronically over communication networks (such as the Internet, banking switches, or mobile networks)** without using physical paper cash or paper checks. It powers e-commerce checkout, utility bill payments, salary disbursements, POS purchases, and interbank fund transfers securely and in real time.

### Architecture Diagram of an Electronic Payment System

```text
  +------------+    1. Checkout (TLS)     +-----------------+    2. Encrypted Request    +-------------------+
  |  Customer  | -----------------------> | Merchant Site / | -------------------------> |  Payment Gateway  |
  | (Browser / | <----------------------- |  POS Terminal   | <------------------------- | (TLS / PCI-DSS)   |
  |  Mobile)   |    6. Receipt / Confirm  +-----------------+    5. Approved / Declined  +---------+---------+
  +------------+                                                                                   |
                                                                                          3. Route | / Clear
                                                                                                   v
                                  +---------------------+     4. Auth & Settlement    +-----------------------+
                                  |   Acquiring Bank    | <-------------------------> |  Payment Processor /  |
                                  |  (Merchant's Bank)  |                             |  Card Network (Visa,  |
                                  +---------------------+                             |  Mastercard, NPSB)    |
                                                                                      +-----------+-----------+
                                                                                                  |
                                                                                     Verify Balance / OTP / PIN
                                                                                                  v
                                                                                      +-----------------------+
                                                                                      |     Issuing Bank      |
                                                                                      |   (Customer's Bank)   |
                                                                                      +-----------------------+
```

### Five Major Types of Electronic Payment Systems (EPS)

1. **Credit Card Payment Systems:**
   - Allows customers to purchase goods or services on **short-term credit** issued by a bank or financial institution up to an approved credit limit.
   - Transactions route through card networks (Visa, Mastercard, Amex), and the cardholder repays the accumulated bill at the end of each billing cycle.

2. **Debit Card Payment Systems:**
   - Linked directly to the customer's **checking or savings bank account**.
   - When a purchase is authorized (via PIN, EMV chip, or online OTP), funds are deducted directly from the linked account in real time — preventing overspending beyond available balance.

3. **Online Payment Gateways:**
   - Specialized intermediary services that encrypt, authenticate, authorize, and settle online payments between e-commerce merchants and banks/card networks.
   - *Examples:* **SSLCommerz**, **PayPal**, **Stripe**, **Square**.

4. **Mobile Payment Systems (MFS & NFC Tap-to-Pay):**
   - Enables users to send money, pay bills, and buy goods using smartphones via **Mobile Financial Services (MFS)** apps/USSD or contactless **NFC / QR codes**.
   - *Examples:* **bKash**, **Nagad**, **Rocket**, **Apple Pay**, **Google Pay**, **Samsung Pay**.

5. **Digital Wallets (E-Wallets):**
   - Secure software applications (or cloud accounts) that store tokenized payment credentials — linking multiple credit/debit cards, bank accounts, or prepaid balances for fast one-tap checkout without re-typing card numbers.
   - *Examples:* **Google Wallet**, **Apple Wallet**, **PayPal Wallet**, **Alipay**.

*(Note: Another widely used institutional EPS category is **Electronic Funds Transfer (EFT)** — such as Bangladesh's **BEFTN**, **RTGS**, and **NPSB** for direct bank-to-bank transfers.)*

### Why This Works & Why Not

- **Why EPS transforms commerce:** It enables instant 24/7 global transactions, lowers cash-handling/printing costs, creates auditable digital trails that reduce tax evasion and theft, and protects credentials via encryption (TLS), tokenization, EMV chips, and 3-D Secure OTP/2FA.
- **Why security controls are essential:** Because EPS runs over public networks, weak authentication or unencrypted channels expose users to phishing, card skimming, and man-in-the-middle attacks — which is why standards like **PCI-DSS** and **2FA/OTP** are mandatory.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a crisp 2-line **definition of EPS** (electronic financial settlement without physical cash or paper checks).
2. Draw a clean end-to-end **EPS Architecture Diagram** connecting **Customer $\to$ Merchant $\to$ Payment Gateway $\to$ Card Network / Processor $\to$ Acquiring Bank & Issuing Bank**.
3. Name and explain **exactly 5 distinct types of EPS** cleanly with real-world examples (Credit Card, Debit Card, Online Payment Gateways, Mobile Payment Systems, Digital Wallets).

### High-Yield Exam Traps
- **Trap 1 — Skipping the Diagram:** The prompt explicitly states *"with necessary diagram"* — always sketch the Customer–Merchant–Gateway–Network–Bank loop!
- **Trap 2 — Confusing Issuing Bank and Acquiring Bank:** The **Issuing Bank** issued the *customer's* card/account; the **Acquiring Bank** holds the *merchant's* account receiving the money.
