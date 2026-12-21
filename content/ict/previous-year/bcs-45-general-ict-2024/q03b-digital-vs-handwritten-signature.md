---
id: bcs45-gen-ict-q03b
title: Digital Signature vs. Conventional Handwritten Signature
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Public-Key Cryptography & Digital Signatures
itemType: written
category: previous-year
examSlug: bcs-45-general-ict-2024
examInstitute: 45th BCS General (BPSC)
examPost: Written ICT
examYear: 2024
examAuthority: BPSC
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. A Digital Signature hashes a document (e.g., SHA-256) and signs that digest with the SENDER'S PRIVATE key; anyone verifies it using the SENDER'S PUBLIC key.\n2. Unlike a handwritten ink signature (identical across every page, easy to copy/trace, and checked visually), a digital signature is mathematically unique per document and breaks if even 1 bit changes.\n3. A Digital Signature guarantees Authentication, Data Integrity, and Non-Repudiation -- NOT Confidentiality (encrypting the document itself is a separate step)."
memoryHook: "Signing locks the document's summary digest with the SENDER'S PRIVATE die; verifying unlocks it with the SENDER'S PUBLIC lens -- alter even one digit from 50 Lakh to 80 Lakh and the two summaries clash instantly!"
version: 2
tags:
  - cybersecurity
  - digital-signature
  - cryptography
  - pki
  - integrity
  - bcs-45-general
  - bpsc
  - written
---

## Problem Statement

Explain the **differences between a Digital Signature and a Conventional (Handwritten) Signature**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Weakness of Ordinary Ink:** Imagine Hasan signing a ten-page house sale contract for 50 lakh taka with his usual blue-ink flourish on page ten. Every letter he ever signs carries that identical flourish. A forger can trace it — or simply swap out page four with a fresh sheet reading "80 lakh taka" while Hasan's ink mark on page ten sits undisturbed! Verifying ink relies on slow human eyesight, and signing across distant cities requires mailing paper.

**Scene 2 — The Twin-Key Tamper-Sensitive Seal:** Now picture a twin-key mechanical seal maker. Hasan locks one secret stamping die inside his private pocket vault while handing matching public inspection lenses freely to everyone in town. Before sealing, a summary machine compresses every word, digit, and comma across all ten pages into one short, one-of-a-kind summary code. Hasan presses his secret stamping die onto that code, creating a custom seal tailored solely to this exact contract.

**Scene 3 — Catching a Single Altered Digit:** When the buyer receives the contract, she runs all ten pages through the same summary machine and reads Hasan's seal through Hasan's public lens. Matching codes prove instantaneously that Hasan stamped it, nothing changed, and he cannot deny signing. Alter even one digit on page four — or glue Hasan's seal onto a fake receipt — and the codes clash instantly! One boundary remains: this seal proves authorship and intactness, yet anyone holding the pages can still read them unless they are separately locked inside a sealed box.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Blue-ink flourish drawn identically on page ten of every letter | **Conventional Handwritten Signature** — visual ink pattern tied to hand motion, not mathematically bound to document text. |
| Summary machine crushing all ten pages into one unique short code | **Cryptographic Hash Function (e.g., SHA-256)** — maps any file into a fixed-length **Message Digest** with the avalanche effect (1-bit change -> totally different hash). |
| Secret stamping die locked strictly inside Hasan's pocket vault | **Sender's Private Key** — confidential asymmetric key used exclusively by the signer to generate the digital signature. |
| Public inspection lenses handed freely to everyone in town | **Sender's Public Key (backed by a CA / PKI Digital Certificate)** — openly shared key allowing any receiver to mathematically verify the signature. |
| Custom seal produced by stamping the summary code with the secret die | **Digital Signature** — cryptographic bit string (RSA / ECDSA / EdDSA) uniquely binding both signer identity and exact file content. |
| Matching summary codes proving Hasan signed, nothing changed, and he cannot deny it | **Authentication, Data Integrity, and Non-Repudiation** — the three core cryptographic guarantees of a digital signature. |
| Locking the readable pages inside a separate sealed box for secrecy | **Confidentiality via Encryption** — a separate operation (not automatically provided by signing alone). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Flow & Concrete Tamper-Detection Walkthrough

A **Digital Signature** combines a **one-way cryptographic hash function** (e.g., `SHA-256`) with **asymmetric (public-key) cryptography** (e.g., `RSA`, `ECDSA`, or `Ed25519`), backed by a **Public Key Infrastructure (PKI)** Certificate Authority (CA) that binds the signer's identity to their public key.

```text
SIGNING (Performed by Sender Hasan):
  Original Contract M ("Price: 50 Lakh")
      ---> [SHA-256 Hash] ---> Digest H = "9f4a...c21e"
                                  |
                     Encrypt/Sign with Hasan's PRIVATE Key (K_priv)
                                  v
                       Digital Signature S = Sign(K_priv, H)
  Sender transmits:  (Contract M  +  Digital Signature S)

VERIFICATION (Performed by Any Receiver):
  1. Compute fresh hash of received contract M':
       H1 = SHA-256(M')
  2. Recover original signed hash using Hasan's PUBLIC Key (K_pub):
       H2 = Verify(K_pub, S)
  3. Compare:
       If H1 == H2  ==>  VALID! (Authentic + Untampered + Non-Repudiable)
       If H1 != H2  ==>  INVALID! (Document altered OR signature forged!)
```

**Worked Tamper Check:**
- **Case 1 — Untampered File:** `M' = "Price: 50 Lakh"` produces `H1 = "9f4a...c21e"`. Decrypting `S` with Hasan's public key yields `H2 = "9f4a...c21e"`. Since `H1 == H2`, verification **PASSES**.
- **Case 2 — Single-Character Tamper:** Attacker changes `50` to `80` on page 4 (`M' = "Price: 80 Lakh"`). Due to the cryptographic **avalanche effect**, `H1` flips completely to `"3b8d...709a"`, while `H2` from `S` remains `"9f4a...c21e"`. Since `H1 != H2`, verification **FAILS IMMEDIATELY**.
- **Case 3 — Signature Copy-Paste Attack:** Attacker copies Hasan's valid signature `S` onto a fake receipt `M_fake`. `SHA-256(M_fake)` will not equal `H2`, so verification **FAILS IMMEDIATELY**.

### Side-by-Side Comparison: Digital Signature vs. Conventional Signature

| Feature | Digital Signature | Conventional (Handwritten) Signature |
|---|---|---|
| **Medium & Form** | Mathematical bit string cryptographically attached to digital files (PDF, email, software code, e-contracts). | Physical ink strokes written on paper (or a static scanned image of ink). |
| **Underlying Mechanism** | Public-key cryptography (**RSA / ECDSA**) + cryptographic hash (**SHA-256**) + PKI certificates. | Biometric hand-movement strokes unique to the signer's handwriting. |
| **Uniqueness per Document** | **Unique for every document** — derived from each file's exact hash; cannot be cut-and-pasted onto another document. | **Identical across documents** — looks roughly the same on every page; a scanned image can be trivially pasted elsewhere. |
| **Tamper Detection (Integrity)** | **Bit-level strict** — modifying even **1 single bit** anywhere in a 100-page file invalidates the signature immediately. | **Weak** — earlier pages or figures can be altered without changing the physical ink signature on the final page. |
| **Verification Process** | **Instant, automated, and objective** mathematical verification using the signer's **Public Key**. | **Slow, manual, and subjective** visual comparison (or expensive forensic graphology). |
| **Core Security Guarantees** | Mathematically proves **Authentication**, **Data Integrity**, and **Non-Repudiation**. | Vulnerable to skilled forgery; offers no mathematical proof of document integrity. |
| **Geographic Reach & Speed** | Executed and verified globally in milliseconds over networks. | Requires physical presence, postal couriers, or notarized paper handling. |

### Why This Works & Why Not

- **Why signing the hash (instead of encrypting the entire 100-page file directly) works:** Asymmetric math like RSA is computationally expensive and limited in block size. Hashing a 50 MB PDF with SHA-256 takes milliseconds and produces a compact 256-bit fingerprint; signing that tiny digest is blazingly fast while still protecting every single bit of the entire 50 MB file!
- **Why naive alternatives fail:**
  - *Pasting a `.png` scan of your handwritten signature onto a PDF:* Fails completely as security — anyone can copy that image pixel-for-pixel onto a fraudulent invoice, and editing the PDF text never breaks the picture.
  - *Signing with the Receiver's Public Key (confusing Signing with Encryption):* Fails completely — anyone on earth owns the public key, so anyone could forge a signature! Only signing with the **Sender's Private Key** proves that the sender alone created it.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Blueprint:**
  1. Define both terms clearly and draw the compact `Hash -> Sign with Sender's Private Key -> Verify with Sender's Public Key (H1 == H2)` diagram.
  2. Present a clean **7-row comparison table** (*Medium, Mechanism, Uniqueness, Integrity, Verification, Guarantees, Speed/Distance*).
  3. Explicitly list the **3 cryptographic guarantees**: **Authentication, Data Integrity, and Non-Repudiation**.
- **Common Exam Traps:**
  - **Trap 1 — Reversing the Keys (DEADLIEST EXAM TRAP):** A Digital Signature signs with the **Sender's PRIVATE Key** and verifies with the **Sender's PUBLIC Key**. (Do NOT confuse this with Confidentiality Encryption, which encrypts with the *Receiver's Public Key* and decrypts with the *Receiver's Private Key*!)
  - **Trap 2 — Claiming Digital Signatures Provide Confidentiality:** **FALSE!** Signing alone leaves the document readable in plain text; it provides **Authentication, Integrity, and Non-Repudiation**, NOT secrecy.
  - **Trap 3 — Equating an Electronic Image with a Digital Signature:** Typing a cursive font or pasting a scanned `.png` signature into a PDF is merely an *electronic visual signature*, NOT a cryptographic **Digital Signature**.
