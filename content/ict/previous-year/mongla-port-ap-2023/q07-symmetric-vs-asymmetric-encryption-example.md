---
id: mongla-ap-2023-q7
title: Symmetric vs. Asymmetric Key Cryptography with Worked Examples
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Symmetric & Asymmetric Cryptography
category: previous-year
itemType: written
difficulty: easy
examSlug: mongla-port-ap-2023
examInstitute: Mongla Port Authority
examPost: Assistant Programmer
examYear: 2023
examAuthority: Mongla Port Authority
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Symmetric Cryptography uses ONE shared secret key K for both encryption and decryption (e.g., Alice & Bob both share K -> Encrypt("HELLO", K) = Ciphertext -> Decrypt(Ciphertext, K) = "HELLO"; fast like AES).
  Asymmetric Cryptography uses a linked key pair (Public Key PK to encrypt, Private Key SK to decrypt — e.g., Bob encrypts with Alice's PK, ONLY Alice decrypts with her secret SK; like RSA/ECC).
memoryHook: "Symmetric = one shared padlock key K for both locking and unlocking; Asymmetric = lock with Alice's PUBLIC key, unlock ONLY with Alice's PRIVATE key!"
tags:
  - cryptography
  - symmetric-encryption
  - asymmetric-encryption
  - aes
  - rsa
---

## Problem Statement

What are Symmetric Key and Asymmetric Key Cryptography? Explain each with a clear example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Alice and Bob want to pass secret notes across a room full of nosy onlookers:

- **Method 1 (One Shared Secret Key):** Before entering the room, Alice and Bob privately agree on **one secret key `K`** (like "shift every letter forward by 3"). Alice locks `"HELLO"` using `K` into scrambled letters `"KHOOR"` and slides it across the table. Bob takes the **exact same secret key `K`** (shift backward by 3) and reads `"HELLO"` instantly! Fast and simple — **only catch:** they had to share `K` secretly beforehand.
- **Method 2 (Two Separate Linked Keys — Public Lock + Private Key):** Alice doesn't meet Bob secretly at all! She puts an **open padlock (`Public Key`)** on the public bulletin board for the entire world to use, while hiding the **only unlocking key (`Private Key`)** inside her pocket. Bob writes `"CONFIDENTIAL"`, snaps Alice's open padlock shut on the box, and sends it. Even Bob himself cannot unlock the box now — **ONLY Alice**, using her hidden private key, can open it and read `"CONFIDENTIAL"`!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Single secret key `K` used by both sender and receiver | **Symmetric Key Cryptography** (AES, DES, ChaCha20) |
| Alice's open padlock posted publicly for anyone to lock with | **Public Key (`PK`)** |
| Alice's secret unlocking key kept strictly private | **Private Key (`SK`)** |
| Locking with `PK` and unlocking with `SK` | **Asymmetric Key Cryptography** (RSA, ECC) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Symmetric Key Cryptography (Secret-Key)
Uses **one single shared secret key $K$** for both encryption and decryption:
- **Key Sharing:** Alice and Bob securely share one secret key $K$ (e.g., a 256-bit AES key).
- **Encryption (Sender — Alice):** `Ciphertext = Encrypt("HELLO", K)`
- **Decryption (Receiver — Bob):** `Plaintext = Decrypt(Ciphertext, K) -> "HELLO"`
- **Real Algorithms:** **AES** (128/256-bit), DES, 3DES, ChaCha20.
- **Strength / Weakness:** Extremely fast for bulk files/traffic, but **key distribution** is hard across untrusted networks.

### 2. Asymmetric Key Cryptography (Public-Key)
Uses a mathematically linked pair `(Public Key PK, Private Key SK)`:
- **Key Generation (Receiver — Alice):** Generates `(PK_Alice, SK_Alice)`. Publishes `PK_Alice` openly; keeps `SK_Alice` strictly secret.
- **Encryption (Sender — Bob):** Uses Alice's **Public Key** -> `Ciphertext = Encrypt("CONFIDENTIAL", PK_Alice)`
- **Decryption (Receiver — Alice):** Uses her own **Private Key** -> `Plaintext = Decrypt(Ciphertext, SK_Alice) -> "CONFIDENTIAL"`
- **Real Algorithms:** **RSA**, **ECC** (Elliptic Curve Cryptography), Diffie-Hellman.
- **Strength / Weakness:** Eliminates secret pre-sharing and enables digital signatures, but is 100x–1000x slower than symmetric encryption.

### Why This Works & Why Not
- **Why symmetric encryption MUST use the SAME key $K$ at both ends:** Never describe symmetric encryption with a Public Key (`PK`) and Private Key (`SK`) — a key pair belongs strictly to **Asymmetric** cryptography!
- **Real-world combination (TLS/HTTPS):** Uses **Asymmetric** crypto to negotiate a shared session key securely, then switches to **Symmetric (AES)** for fast bulk data encryption.

## 4. Written Exam Blueprint & Common Traps

1. **Symmetric section:** Define 1 shared key `K`, show `Encrypt(M, K)` & `Decrypt(C, K)`, name **AES / DES**.
2. **Asymmetric section:** Define `(PK, SK)` pair, show Bob encrypting with `PK_Alice` and Alice decrypting with `SK_Alice`, name **RSA / ECC**.
3. **Classic Trap:** Accidentally writing "Public Key / Private Key" inside the Symmetric example! Keep Symmetric strictly `1 shared key K`.
