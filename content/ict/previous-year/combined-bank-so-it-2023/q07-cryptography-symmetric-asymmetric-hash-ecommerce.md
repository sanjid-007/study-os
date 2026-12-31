---
id: cb-so-it-2023-q7
title: Cryptography, Symmetric vs Asymmetric Encryption, Public-Key Hashing & E-Commerce Transaction Diagram
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Cryptography, Hash Signatures & E-Commerce Payment Flow
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Cryptography scrambles readable plaintext into unreadable ciphertext so only authorized parties can read or verify it.\n2. Symmetric encryption uses ONE shared secret key (fast, e.g., AES); Asymmetric uses a PUBLIC + PRIVATE key pair (slower, solves key sharing & signatures, e.g., RSA).\n3. Hashing shrinks any message into a fixed-length fingerprint that can be signed with a Private Key; E-commerce transactions flow Customer -> Online Store -> Payment Gateway -> Payment Processor -> Banks -> Merchant."
memoryHook: "Symmetric = one house key for both; Asymmetric = open padlock (public) + your pocket key (private); Hash = wax fingerprint sealed by your private stamp."
tags:
  - cryptography
  - symmetric-encryption
  - asymmetric-encryption
  - hash-function
  - digital-signature
  - e-commerce
  - cybersecurity
  - combined-bank
  - written
---

## Problem Statement

1. What is **Cryptography**?
2. Differentiate between **Symmetric** and **Asymmetric** encryption with examples.
3. Draw and design **public-key cryptography using a Hash function**.
4. Draw a **diagram for e-commerce online transactions**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Hasan wants to send a secret price quote to Farah, prove nobody changed a single digit on the way, and let customers safely pay his online shop.

**Part A: Secret Writing & Two Kinds of Locks (Cryptography, Symmetric vs. Asymmetric)**
- **The Shared House Key (Symmetric):** Hasan puts the paper inside a locked metal box using a single key. Farah has an **exact duplicate of that same key**. Locking and unlocking is super fast! The only headache: how does Hasan safely mail a copy of that secret key to Farah the very first time without a thief copying it on the road?
- **The Open Padlock Trick (Asymmetric):** Farah buys a special padlock that **anyone can snap shut**, but **only Farah's pocket key can open**. She sends open padlocks freely to the whole world! Hasan puts his secret note inside a box, snaps Farah's open padlock shut, and mails it. Even if a thief grabs the box, nobody except Farah can open it — no secret key ever had to travel on the road!

**Part B: The Tamper-Proof Wax Fingerprint (Public-Key Signing with a Hash)**
What if Hasan is sending a **500-page contract**? Locking all 500 pages with a slow special key takes forever! Instead, Hasan puts the 500 pages through a **magical blender machine** that always produces a tiny, unique **1-line thumbprint** of the entire book. If someone changes even one comma on page 312, the thumbprint changes completely!
Hasan then stamps **only that tiny 1-line thumbprint** using his own private personal seal and attaches it to the 500 pages. When Farah receives the contract:
1. She runs the 500 pages through the **same blender** to get a fresh thumbprint.
2. She checks Hasan's stamped seal using Hasan's public verification card to recover Hasan's original thumbprint.
3. If **both thumbprints match**, Farah knows 100% that Hasan really sent it AND not a single comma was altered!

**Part C: Buying a Shirt Online (E-Commerce Payment Relay)**
When a shopper buys a shirt from Hasan's online store, money does not teleport straight from the shopper's wallet to Hasan's pocket. It goes through a trusted 6-player relay:
1. **Customer** clicks "Pay" on the **Online Store**.
2. The store hands the encrypted card details to a **Payment Gateway** (the secure digital cash register).
3. The gateway passes the check to a **Payment Processor / Card Network** (like Visa/Mastercard).
4. The processor asks the **Customer's Bank** ("Does this buyer have enough money and is this card genuine?").
5. Once approved, a green "Approved!" checkmark races back to the store and customer — and the **Banks settle the funds** into the **Merchant's Bank Account**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Scrambling a secret note so thieves can't read it** | **Cryptography (Encryption / Decryption)** -- Converting Plaintext to Ciphertext using an algorithm and key. |
| **One shared house key for both people** | **Symmetric Encryption (e.g., AES, DES, 3DES)** -- Same secret key encrypts and decrypts; very fast for bulk data. |
| **Open padlock (public) + pocket key (private)** | **Asymmetric / Public-Key Cryptography (e.g., RSA, ECC)** -- Mathematically linked key pair; solves key distribution and signatures. |
| **Magical blender creating a tiny unique thumbprint** | **Cryptographic Hash Function (e.g., SHA-256)** -- One-way function turning arbitrary-length message $M$ into fixed-length Message Digest $h$. |
| **Stamping the thumbprint with Hasan's private seal** | **Digital Signature (Public-Key + Hash)** -- Encrypting $H(M)$ with Sender's Private Key for integrity, authenticity, and non-repudiation. |
| **Secure digital cash register on the web** | **Payment Gateway** -- Encrypts and forwards online payment requests securely (via TLS). |
| **Card network & bank approval relay** | **Payment Processor, Issuing Bank & Acquiring Bank** -- Authorizes card funds and settles payment into the Merchant's account. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is Cryptography?

**Cryptography** is the science of securing digital communication and stored data by transforming readable **Plaintext** into unreadable **Ciphertext** using mathematical algorithms and secret keys. It delivers four security guarantees: **Confidentiality**, **Data Integrity**, **Authentication**, and **Non-Repudiation**.

### Part 2: Symmetric vs. Asymmetric Encryption

| Feature | Symmetric Encryption | Asymmetric (Public-Key) Encryption |
|---|---|---|
| **Number of Keys** | **1 shared secret key** (same key encrypts & decrypts) | **2 mathematically linked keys** (Public Key + Private Key) |
| **Speed & Performance** | **Very fast**; low CPU/memory overhead | **Much slower** (100x–1,000x slower due to large prime/elliptic math) |
| **Key Distribution** | Difficult (must share the secret key over a secure channel first) | **Easy** (public key can be shared openly; private key never leaves owner) |
| **Key Length (Typical)** | Shorter (e.g., 128-bit or 256-bit for AES) | Longer (e.g., 2048-bit or 4096-bit for RSA; 256-bit for ECC) |
| **Best Use Case** | Encrypting large files, disk drives, and bulk network traffic | Key exchange, Digital Signatures, HTTPS handshakes |
| **Examples** | **AES**, DES, 3DES, Blowfish, ChaCha20 | **RSA**, ECC (Elliptic Curve), Diffie-Hellman, ElGamal |

### Part 3: Design of Public-Key Cryptography Using a Hash Function

A **cryptographic hash function** $H$ converts a message $M$ of *arbitrary length* into a *fixed-length* **message digest** $h = H(M)$ (e.g., SHA-256 always outputs 256 bits). It is **one-way** (cannot reverse $h$ back to $M$) and **collision-resistant**.

```text
=========================== SENDER SIDE ===========================
  Message M (arbitrary length)
       |
       +----------------------------+
       |                            v
       |                   +------------------+
       |                   | Hash Function H  |  (e.g., SHA-256)
       |                   +------------------+
       |                            |
       |                            v
       |                Hash Digest h (fixed length)
       |                            |
       |                            v
       |             +-----------------------------+
       |             | Encrypt / Sign with         |
       |             | Sender's PRIVATE Key (K_pr) |
       |             +-----------------------------+
       |                            |
       |                            v
       |                   Digital Signature S
       |                            |
       +-------[ Send (M, S) ]------+
                      |
                      v
========================== RECEIVER SIDE ==========================
        Message M                         Digital Signature S
            |                                      |
            v                                      v
  +------------------+              +-----------------------------+
  | Hash Function H  |              | Decrypt / Verify with       |
  +------------------+              | Sender's PUBLIC Key (K_pub) |
            |                       +-----------------------------+
            v                                      |
     Computed Hash h'                              v
            |                              Recovered Hash h
            +----------> [ Compare h' == h ? ] <---+
                                   |
                   YES -> Authentic & Unmodified!
                   NO  -> Tampered or Forged!
```

*(Note: If **confidentiality** is also required, the combined `(M, S)` package is encrypted with a fast symmetric session key, and that tiny session key is encrypted with the **Receiver's Public Key** — this is called **Hybrid Cryptography**, used in HTTPS/TLS and PGP.)*

### Part 4: Diagram for E-Commerce Online Transactions

```text
  +----------+   1. Browse & Submit Order    +--------------+
  | Customer | ----------------------------> | Online Store |
  | (Browser)| <---------------------------- |  (Merchant   |
  +----------+   7. Order Confirmation       |   Website)   |
                                             +--------------+
                                                |        ^
                          2. Encrypted Payment  |        | 6. Approval /
                             Request (TLS)      v        |    Decline Notice
                                             +------------------+
                                             | Payment Gateway  |
                                             +------------------+
                                                |        ^
                          3. Forward Auth       |        | 5. Auth Result
                             Request            v        |
                                             +------------------+
                                             | Payment Processor|
                                             | / Card Network   |
                                             +------------------+
                                                |        ^
                                                | 4. Verify Funds &
                                                |    Settle Payment
                                                v        |
  +----------+   8. Settlement Transfer      +------------------+
  | Merchant | <---------------------------- | Issuing Bank &   |
  | Account  |                               | Acquiring Bank   |
  +----------+                               +------------------+
```

**Step-by-step flow:**
1. Customer places an order and enters payment credentials on the Online Store (over HTTPS).
2. Online Store sends encrypted card/payment data to the **Payment Gateway**.
3. Payment Gateway routes the transaction to the **Payment Processor / Card Network** (Visa, Mastercard, bKash, SSLCommerz, etc.).
4. Processor queries the **Issuing Bank** (customer's bank) to check balance, fraud rules, and OTP/3D-Secure verification.
5. Authorization result returns through Processor -> Gateway -> Online Store -> Customer.
6. Upon approval, funds are cleared and settled from the Issuing Bank to the **Acquiring Bank / Merchant Account**.

### Why This Works & Why Not

- **Why hash BEFORE signing with a private key?** Asymmetric math (RSA) is far too slow to sign a 100 MB PDF directly — and RSA can only process blocks smaller than its key size. Hashing compresses 100 MB into a fixed 32-byte SHA-256 digest first, making signing fast and tamper-evident!
- **Why not let the Online Store store raw credit card numbers directly?** Using a PCI-DSS compliant **Payment Gateway** isolates sensitive card numbers from the merchant's own web server, drastically reducing breach risk.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **Cryptography Definition (1.5 marks):** Plaintext -> Ciphertext + 4 goals (CIA + Non-repudiation).
2. **Symmetric vs Asymmetric Table (3 marks):** 5 rows (Keys, Speed, Key Distribution, Use Case, Examples: AES vs RSA).
3. **Public-Key + Hash Diagram (3 marks):** Draw Sender side (Message -> Hash -> Sign with Private Key) and Receiver side (Re-hash + Verify with Public Key -> Compare `h' == h`).
4. **E-Commerce Transaction Diagram (2.5 marks):** Draw the 6 actors (Customer, Online Store, Payment Gateway, Payment Processor, Banks, Merchant) with numbered directional arrows.

### Common Exam Traps
- **Trap 1:** Mixing up which key is used for **Confidentiality** vs **Digital Signature**!
  - **Confidentiality:** Encrypt with **Receiver's Public Key**, decrypt with **Receiver's Private Key**.
  - **Digital Signature (with Hash):** Sign with **Sender's Private Key**, verify with **Sender's Public Key**.
- **Trap 2:** Saying a hash function can be "decrypted" back into the original message — hashes are strictly **one-way**!
- **Trap 3:** Confusing **Payment Gateway** (secure front-end encrypted bridge) with **Payment Processor** (backend router communicating with card networks and banks).
