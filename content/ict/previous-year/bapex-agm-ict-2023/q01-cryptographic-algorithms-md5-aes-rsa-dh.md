---
id: bapex-2023-q1
title: Classifying Cryptographic Algorithms — MD5, AES, RSA, and Diffie-Hellman
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Cryptography Classification
itemType: written
category: previous-year
examSlug: bapex-agm-ict-2023
examInstitute: BAPEX
examPost: Assistant General Manager (ICT)
examYear: 2023
examDate: "2023-01-20"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. MD5 = Cryptographic Hash Function (one-way 128-bit fingerprint for integrity; now collision-broken, replaced by SHA-256).\n2. AES = Symmetric Key Block Cipher (same secret key encrypts and decrypts fast, using 128/192/256-bit keys).\n3. RSA = Asymmetric (Public-Key) Encryption & Digital Signature algorithm (public key + private key pair); Diffie-Hellman = Key Exchange Protocol (creates a shared secret over an open network)."
memoryHook: "Think of four security tools at a bank: MD5 is the wax tamper-seal, AES is the shared-key steel vault, RSA is the drop-box with a public slot and private key, and Diffie-Hellman is mixing secret paint colors in public!"
version: 1
tags:
  - cybersecurity
  - cryptography
  - md5
  - aes
  - rsa
  - diffie-hellman
  - bapex
  - buet
  - written
---

## Problem Statement

Identify the type of cryptographic algorithm for each of the following:
- **(i) MD5**
- **(ii) AES**
- **(iii) RSA**
- **(iv) Diffie-Hellman**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Four Different Security Tricks in a Royal Courier Office:** Imagine two friends, Nadia and Tariq, sending top-secret letters across a busy city where spies might peek at or alter their envelopes. They keep four completely different security tools on their desk—each built for a different job:

1. **The Wax Fingerprint Stamp (MD5):** Before mailing a 50-page contract, Nadia presses a special seal that shrinks the whole document into a tiny, fixed-size unique fingerprint. You can **never** recreate the 50 pages from the tiny stamp—it is strictly a one-way check so Tariq can tell if even one comma was changed!
2. **The Twin-Key Iron Briefcase (AES):** Both Nadia and Tariq hold identical copies of the **exact same physical key**. Nadia locks the letter inside and Tariq unlocks it using that same key. It is super fast for locking huge boxes of files, as long as both of them already share the key safely.
3. **The Padlock Mailbox (RSA):** Tariq hands out copies of his **open padlock** to everyone in the city, but keeps the **only unlocking key** in his pocket. Anyone (including Nadia) can snap Tariq's open padlock shut on a box, yet ONLY Tariq can unlock it!
4. **The Secret Paint-Mixing Trick (Diffie-Hellman):** What if Nadia and Tariq have never met and need to invent a brand-new shared secret right in front of a spy? They start with a public bowl of yellow paint. Each secretly mixes in their own private color, swaps the mixed jars across the room, and adds their own private color once more—both end up with the **exact same secret shade of brown**, while the spy watching the swap cannot figure out the recipe!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| One-way fixed-size wax fingerprint stamp | **MD5 (Message Digest 5)** — a **Cryptographic Hash Function** (128-bit digest; one-way, no decryption key). |
| Fast iron briefcase locked & unlocked with the exact same key | **AES (Advanced Encryption Standard)** — a **Symmetric-Key Encryption Algorithm** (block cipher: 128, 192, or 256-bit key). |
| Open public padlock + private pocket unlocking key | **RSA (Rivest-Shamir-Adleman)** — an **Asymmetric (Public-Key) Encryption & Digital Signature Algorithm**. |
| Secret paint-mixing trick to agree on a shared key in public | **Diffie-Hellman** — a **Key Exchange Protocol** (not an encryption cipher itself!). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Classification & Key Properties Summary

| Algorithm | Full Name | Algorithm Type | Key Structure | Primary Use Case |
|---|---|---|---|---|
| **(i) MD5** | Message Digest 5 | **Cryptographic Hash Function** | Keyless (one-way) | File checksums / legacy integrity checks (128-bit hash; cryptographically broken for collision resistance—use SHA-256 in modern systems). |
| **(ii) AES** | Advanced Encryption Standard | **Symmetric-Key Block Cipher** | Single shared secret key (`128 / 192 / 256` bits) | Fast bulk data encryption (HTTPS traffic, Wi-Fi WPA2/WPA3, disk encryption). |
| **(iii) RSA** | Rivest-Shamir-Adleman | **Asymmetric (Public-Key) Algorithm** | Key pair (Public key + Private key) | Encrypting small secrets/session keys, digital signatures, SSL/TLS certificates. |
| **(iv) Diffie-Hellman** | Diffie-Hellman Key Exchange | **Key Exchange Protocol** | Public parameters $(p, g)$ + private exponents $(a, b)$ | Securely negotiating a shared symmetric session key over an untrusted public network. |

### How All Four Work Together in Real Life (e.g., HTTPS / TLS)

```text
1. Key Exchange (Diffie-Hellman) ----> Both sides agree on a fresh shared secret key.
2. Authentication (RSA) -------------> Server proves its identity via a digital signature.
3. Bulk Encryption (AES) ------------> All web page data is encrypted rapidly with the shared key.
4. Integrity Hashing (SHA-256/MD5*) -> Verifies messages were not altered in transit.
   (*Modern TLS uses SHA-256/SHA-384 instead of legacy MD5.)
```

### Why This Works & Why Not

- **Why MD5 is NOT an encryption algorithm:** Encryption MUST be reversible (decryptable with a key). MD5 is strictly **one-way**—many inputs shrink down to a 128-bit digest, so you can never "decrypt" an MD5 hash back to the original file.
- **Why Diffie-Hellman is NOT an encryption algorithm:** Diffie-Hellman does not encrypt or decrypt user messages. Its sole job is **key agreement**—creating a shared secret $K = g^{ab} \bmod p$ that AES can then use to encrypt messages!
- **Why we do NOT use RSA to encrypt giant videos directly:** RSA relies on slow modular exponentiation of huge 2048-bit numbers, making it hundreds to thousands of times slower than AES. Systems therefore use RSA/Diffie-Hellman only for the tiny handshake and hand bulk data off to AES.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the exact algorithm type upfront for all four items clearly labeled `(i)` through `(iv)`:
   - **(i) MD5:** Cryptographic Hash Function
   - **(ii) AES:** Symmetric-Key Encryption Algorithm (Block Cipher)
   - **(iii) RSA:** Asymmetric (Public-Key) Encryption Algorithm
   - **(iv) Diffie-Hellman:** Key Exchange Algorithm / Protocol
2. Add 1–2 crisp lines per item explaining its key structure (none / single shared key / key pair / shared secret agreement) and main security purpose.

### High-Yield Exam Traps
1. **Calling MD5 "Encryption":** Examiners immediately dock marks if you call a hash function an encryption algorithm—hashing has no decryption!
2. **Calling Diffie-Hellman "Asymmetric Encryption":** Diffie-Hellman uses public/private numbers, so students often mislabel it as encryption. Always call it a **Key Exchange Protocol/Algorithm**!
3. **Swapping AES and RSA:** Remember **A**ES = **A**like keys (Symmetric, same key both sides) and **R**SA = **R**eceiver's public/private pair (Asymmetric).
