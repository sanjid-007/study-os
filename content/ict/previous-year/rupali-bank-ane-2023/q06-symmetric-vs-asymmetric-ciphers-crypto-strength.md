---
id: rupali-ane-2023-q6
title: "Symmetric vs. Asymmetric Encryption, Cipher Types & Factors of Cryptographic Strength"
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Cryptography & Ciphers
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Symmetric encryption uses one shared secret key (very fast for bulk data: AES, DES, ChaCha20), while Asymmetric encryption uses a public/private key pair (solves key sharing and enables digital signatures: RSA, ECC).\n2. Classical and modern ciphers split into Symmetric (Substitution, Transposition, Block, Stream) and Asymmetric (RSA, ECC, Diffie-Hellman key exchange, DSA/ECDSA), complemented by one-way Hash functions (SHA-256).\n3. Cryptographic strength depends on key length, peer-reviewed algorithm design, strong randomness/entropy, safe key management, resistance to cryptanalysis/side-channel attacks, and NIST standardization."
memoryHook: "Symmetric = one identical house key copied for two friends (fast, risky to mail); Asymmetric = a public padlock anyone can snap shut plus one private key only you hold (safe to share, slower)."
tags:
  - cryptography
  - symmetric-encryption
  - asymmetric-encryption
  - ciphers
  - aes
  - rsa
  - cryptographic-strength
  - cybersecurity
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Distinguish between **Symmetric Encryption** and **Asymmetric Encryption**. Give some **examples of encryption algorithms**. What are the **different types of ciphers** in cryptography? What are the **factors to be considered for cryptographic strength**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Shared Padlock vs. The Open Mail-Drop Box:** Suppose Maya wants to send secret bank records to Arif across town.
- **Method A (One Shared Key):** Both Maya and Arif own an exact copy of the same brass key. Maya locks the steel box with her key, sends it by courier, and Arif unlocks it with his identical copy. Locking and unlocking is lightning fast -- even for giant trunks of files! The only tricky problem is: *how do they safely hand each other the first copy of that brass key without a spy copying it on the way?*
- **Method B (Open Padlocks + One Secret Master Key):** Arif buys a thousand special padlocks that anyone can snap shut without a key, and leaves them free at the post office. Only Arif keeps the single secret master key that can open them. Maya grabs one of Arif's open padlocks, snaps it onto her box, and sends it. Even if a thief intercepts the box, the thief cannot open it -- only Arif's private key works! The downside is that these special locks are heavier and slower for huge trunks. So in real life, Maya uses Arif's special padlock just to safely mail a tiny shared brass key, and then they use the fast brass key for the giant files!

**Scene 2 -- Ways to Scramble the Note & What Makes a Lock Unbreakable:** Before locking a note, scribes scramble letters in different styles: swapping each letter for another letter, shuffling the order of letters, scrambling fixed-size pages one page at a time, or scrambling one character at a time as it streams out. No matter which scrambling method you pick, a lock is only truly strong if: (1) the key has huge combinations, (2) expert locksmiths have tested the design for years without finding shortcuts, (3) every key is picked unpredictably rather than using birthdays, and (4) you store and retire old keys carefully.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| One identical brass key for both sides | **Symmetric (Secret-Key) Encryption** (same key encrypts and decrypts). |
| Public snap-shut padlocks + one private master key | **Asymmetric (Public-Key) Encryption** (public key encrypts; private key decrypts). |
| Using public padlock to send fast brass key | **Hybrid Cryptography** (used in TLS/HTTPS: asymmetric key exchange + symmetric bulk encryption). |
| Swapping letters / Shuffling letter order | **Substitution Cipher** (Caesar, Playfair) / **Transposition Cipher** (Rail Fence). |
| Scrambling fixed-size pages / one letter at a time | **Block Cipher** (AES, DES) / **Stream Cipher** (ChaCha20, RC4). |
| Unpredictable key choice instead of birthdays | **High Randomness & Entropy** (secure CSPRNG + unique IVs/nonces). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Symmetric vs. Asymmetric Encryption

| Feature | Symmetric Encryption | Asymmetric Encryption |
|---|---|---|
| **Keys Used** | Single shared secret key for both encryption and decryption | Mathematically linked key pair: **Public Key** + **Private Key** |
| **Speed & Performance** | Very fast; low CPU overhead | Much slower (100x–1000x); heavy modular/elliptic math |
| **Typical Key Length** | Shorter (`128`, `192`, `256` bits) | Longer (`2048–4096` bits for RSA; `256–384` bits for ECC) |
| **Key Distribution Problem** | Hard -- requires a secure out-of-band channel to share the secret key | Solved -- public key can be shared openly over insecure networks |
| **Scalability ($n$ users)** | Needs $\frac{n(n-1)}{2}$ secret keys for pairwise communication | Needs only $n$ key pairs (one pair per user) |
| **Primary Use Cases** | Bulk data encryption (disk encryption, VPN/TLS traffic, databases) | Key exchange, digital signatures, authentication, certificates |
| **Algorithm Examples** | **AES**, DES, 3DES, Blowfish, Twofish, **ChaCha20**, RC4 | **RSA**, **ECC** (ECDH/ECDSA), ElGamal, DSA, Diffie-Hellman (key exchange) |

### Part 2: Different Types of Ciphers in Cryptography
1. **Symmetric-Key Ciphers:**
   - **Substitution Ciphers:** Replace each plaintext symbol with another symbol (e.g., Caesar cipher, Playfair cipher).
   - **Transposition Ciphers:** Rearrange the positions of plaintext characters without altering the characters themselves (e.g., Rail Fence, Columnar Transposition).
   - **Block Ciphers:** Encrypt fixed-size blocks of bits at a time (e.g., **AES** uses 128-bit blocks; DES uses 64-bit blocks) using modes like GCM or CBC.
   - **Stream Ciphers:** Encrypt data one bit or byte at a time by XORing plaintext with a pseudorandom keystream -- ideal for real-time streams (e.g., **ChaCha20**, legacy RC4).
2. **Asymmetric (Public-Key) Algorithms:**
   - **RSA:** Based on the hardness of factoring large composite integers; used for encryption and digital signatures.
   - **Elliptic Curve Cryptography (ECC):** Achieves equivalent security to RSA with much smaller keys (e.g., 256-bit ECC $\approx$ 3072-bit RSA).
   - **Diffie-Hellman (DH / ECDHE):** Key-agreement protocol allowing two parties to derive a shared secret over an untrusted channel.
   - **Digital Signature Algorithms (DSA / ECDSA / EdDSA):** Guarantee authenticity, integrity, and non-repudiation.
3. **Related Cryptographic Primitive (Not a Cipher): Hash Functions**
   - One-way functions (e.g., **SHA-256**, SHA-3) producing fixed-length digests for integrity checking and password storage. They cannot be decrypted back to plaintext.

### Part 3: Factors Determining Cryptographic Strength
1. **Key Length (Keyspace Size):** A key of $k$ bits has $2^k$ possible keys; longer keys (e.g., AES-256 vs. broken DES-56) make brute-force search infeasible.
2. **Algorithm Design & Mathematical Foundation:** Must be publicly scrutinized and rely on mathematically hard problems (no security-by-obscurity).
3. **Resistance to Cryptanalysis & Side-Channel Attacks:** Must withstand brute-force, differential/linear cryptanalysis, timing attacks, and power-analysis attacks.
4. **Randomness & Entropy:** Keys, nonces, and Initialization Vectors (IVs) must come from cryptographically secure random generators (CSPRNG); predictable keys break even AES-256.
5. **Key Management Lifecycle:** Secure generation, storage (HSM/KMS), distribution, periodic rotation, and safe destruction of keys.
6. **Standardization & Certification:** Algorithms vetted by standards bodies (e.g., NIST FIPS standards for AES, SHA-2/3, Post-Quantum standards) provide proven assurance.
7. **Adaptability to Future Threats:** Crypto-agility to upgrade key sizes or migrate to post-quantum algorithms as computing power advances.

### Why This Works & Why Not
- **Why HTTPS uses BOTH Symmetric and Asymmetric encryption:** Pure asymmetric encryption is too slow to encrypt gigabytes of video or banking pages; pure symmetric encryption cannot safely agree on a key with a stranger over the public Internet. Combining them (ECDHE/RSA for handshake + AES-GCM/ChaCha20 for data) gives both secure key exchange and high speed.
- **Why DES and RC4 are no longer recommended:** DES's 56-bit key can be brute-forced in hours on modern hardware, and RC4 has statistical keystream biases. Use **AES-GCM** or **ChaCha20-Poly1305** instead.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Symmetric vs. Asymmetric Table** (6 clear rows including examples).
2. **Cipher Taxonomy** (Symmetric: Substitution, Transposition, Block, Stream; Asymmetric: RSA, ECC, DH, DSA; plus note distinguishing Hash functions).
3. **6-7 Bulleted Factors of Cryptographic Strength** (key length, design, attack resistance, randomness/IVs, key management, standardization).

### Common Exam Traps
- **Calling SHA-256 or MD5 an "encryption cipher":** Hashing is **one-way** (no decryption key) -- always state explicitly that hash functions are related primitives, not encryption ciphers.
- **Saying Diffie-Hellman encrypts data directly:** Diffie-Hellman is a **key-exchange** protocol used to establish a shared symmetric key.
