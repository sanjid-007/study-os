---
id: teletalk-2023-q6
title: RSA Public-Key Cryptography Algorithm — Working Principle and Numerical Walkthrough
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Asymmetric Cryptography & RSA
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. RSA is an asymmetric (public-key) algorithm using two mathematically linked keys: a Public Key (e, n) shared openly to encrypt, and a Private Key (d, n) kept secret by the owner to decrypt.\n2. Key generation: pick two primes p and q, compute n = p*q and phi(n) = (p-1)(q-1), choose e coprime to phi(n), and find d such that (e*d) mod phi(n) = 1.\n3. Encryption is C = M^e mod n and decryption is M = C^d mod n; security relies on the extreme difficulty of factoring huge n = p*q back into p and q."
memoryHook: "Anyone in the world can snap Bob's open Public Padlock (e, n) onto a message box, yet ONLY Bob's secret Private Key (d, n) can open it—because multiplying two huge primes is instant, while factoring their product back apart takes centuries!"
version: 1
tags:
  - cybersecurity
  - cryptography
  - rsa
  - asymmetric-encryption
  - public-key
  - teletalk
  - written
---

## Problem Statement

Describe the **RSA Algorithm** and explain **how it works** (key generation, encryption, decryption, and security basis).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Sending Secrets Without Ever Meeting First:** Imagine Alice in Dhaka wants to send a secret bank PIN to Bob in London over public mail, where nosy couriers read every open postcard. If they used a regular shared padlock, how could Bob send Alice the key without a courier copying it on the way?

**Scene 2 -- Bob's Clever Two-Key Padlock Trick:** Bob invents a special mailbox with **two different keys** that work as mathematical opposites:
- **The Locking Key (Public):** Bob makes thousands of copies of his **open padlock** and publishes them everywhere—even on billboards! Anyone (including Alice) can grab a copy and snap it shut on a box addressed to Bob. Once snapped shut, even Alice herself CANNOT unlock it again!
- **The Unlocking Key (Private):** Bob keeps the **only unlocking key** safely inside his own pocket. He NEVER sends it over the mail.

**Scene 3 -- Sending a Secret Safely:**
1. Alice puts her secret PIN inside a steel box and snaps **Bob's public padlock** shut on it.
2. Couriers intercept the locked box—they have Bob's open padlock design too, yet the padlock only *locks*, it never *unlocks*!
3. When the box reaches London, Bob pulls out his **private unlocking key**, opens the box effortlessly, and reads Alice's PIN.
4. *(Bonus trick — Digital Signatures:)* If Bob locks a short stamp with his **private** key and everyone can open it with his **public** key, everyone knows for sure it truly came from Bob!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two opposite keys (one only locks, one only unlocks) | **Asymmetric (Public-Key) Cryptography** — **RSA** (Rivest-Shamir-Adleman). |
| Open padlock published everywhere for anyone to lock messages | **Public Key `(e, n)`** — used by sender to encrypt: $C = M^e \bmod n$. |
| Secret unlocking key kept strictly in Bob's pocket | **Private Key `(d, n)`** — used by receiver to decrypt: $M = C^d \bmod n$. |
| Easy to multiply two huge secret ingredients, impossible to un-mix | **Trapdoor One-Way Function** — **Integer Factorization Problem** (easy to compute $n = p \times q$, infeasible to factor a 2048-bit $n$ back into $p$ and $q$). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### How RSA Architecture Works

```text
Sender (Alice)                                          Receiver (Bob)
Plaintext (M) ---> [ Encrypt with Bob's PUBLIC Key (e,n) ] ---> Ciphertext (C)
                                                                       |
                                                               (Insecure Internet)
                                                                       |
Plaintext (M) <--- [ Decrypt with Bob's PRIVATE Key (d,n) ] <--- Ciphertext (C)
```

### The Three Mathematical Steps of RSA

#### Step 1: Key Generation (Performed by Receiver Bob)
1. Choose two distinct large prime numbers $p$ and $q$.
2. Compute the modulus:
   $$n = p \times q$$
3. Compute Euler's totient function:
   $$\phi(n) = (p - 1)(q - 1)$$
4. Choose a public exponent $e$ such that $1 < e < \phi(n)$ and $\gcd(e, \phi(n)) = 1$ (coprime to $\phi(n)$).
5. Compute the private exponent $d$ (modular multiplicative inverse of $e$ modulo $\phi(n)$):
   $$(e \times d) \bmod \phi(n) = 1$$
6. Publish **Public Key** $= (e, n)$ and keep **Private Key** $= (d, n)$ strictly secret (destroy $p, q, \phi(n)$).

#### Step 2: Encryption (Performed by Sender Alice)
Given plaintext integer $M$ ($0 \le M < n$):
$$C = M^e \bmod n$$

#### Step 3: Decryption (Performed by Receiver Bob)
Given ciphertext $C$:
$$M = C^d \bmod n$$

*(Mathematical Guarantee: By Euler's Theorem, $(M^e)^d = M^{ed} = M^{1 + k\phi(n)} \equiv M \pmod{n}$!)*

### Tiny Verified Numerical Walkthrough

1. Pick primes $p = 3$ and $q = 11$.
2. Modulus $n = 3 \times 11 = 33$.
3. Totient $\phi(n) = (3 - 1)(11 - 1) = 2 \times 10 = 20$.
4. Choose $e = 3$ (check: $\gcd(3, 20) = 1$ ✓).
5. Find $d$ such that $3d \equiv 1 \pmod{20}$ $\implies$ **$d = 7$** (check: $3 \times 7 = 21 \equiv 1 \pmod{20}$ ✓).
   - **Public Key:** `(3, 33)` | **Private Key:** `(7, 33)`
6. **Encrypt** plaintext $M = 2$:
   $$C = 2^3 \bmod 33 = 8 \bmod 33 = \mathbf{8}$$
7. **Decrypt** ciphertext $C = 8$:
   - $8^2 = 64 \equiv 31 \equiv -2 \pmod{33}$
   - $8^4 \equiv (-2)^2 = 4 \pmod{33}$
   - $8^6 \equiv 4 \times (-2) = -8 \pmod{33}$
   - $8^7 \equiv -8 \times 8 = -64 \equiv -64 + 66 = \mathbf{2} \pmod{33}$ ✓
   - Original plaintext **$M = 2$** is perfectly recovered!

### Why This Works & Why Not

- **Why attackers cannot derive $d$ from public `(e, n)`:** To find $d = e^{-1} \bmod \phi(n)$, an attacker needs $\phi(n) = (p-1)(q-1)$, which requires factoring $n$ into $p$ and $q$. For modern 2048-bit RSA keys (617 decimal digits), factoring $n$ is computationally infeasible on classical computers.
- **Why RSA is paired with AES (Hybrid Encryption) in HTTPS/TLS:** RSA modular exponentiation on 2048-bit integers is too slow for streaming gigabytes of video—and can only encrypt messages smaller than $n$. Real systems use RSA to encrypt a tiny 256-bit **AES session key** (or sign a handshake) and use AES for bulk data!
- **Why Bob's reply to Alice uses ALICE's public key (not Bob's):** Encryption for confidentiality ALWAYS uses the **intended receiver's** public key so ONLY that receiver can decrypt it with their own private key.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define RSA as an **asymmetric (public-key) cryptosystem** using a linked Public/Private key pair.
2. Draw the clean Sender $\rightarrow$ Receiver encryption/decryption flow showing **Receiver's Public Key** for encryption and **Receiver's Private Key** for decryption.
3. Write the exact **5-step Key Generation formulas** ($n = pq$, $\phi(n) = (p-1)(q-1)$, $\gcd(e, \phi(n))=1$, $ed \equiv 1 \pmod{\phi(n)}$) plus $C = M^e \bmod n$ and $M = C^d \bmod n$.
4. Include a quick verified tiny numerical example ($p=3, q=11, e=3, d=7, M=2 \rightarrow C=8 \rightarrow M=2$) and state the hardness assumption (**factoring large composite numbers**).

### High-Yield Exam Traps
1. **Using the SENDER's Public Key to Encrypt a Confidential Message:** If Alice encrypted a message with *Alice's* public key, Bob could NEVER decrypt it (only Alice has Alice's private key!). Always encrypt with the **Receiver's Public Key**.
2. **Computing $d$ Modulo $n$ Instead of Modulo $\phi(n)$:** Remember $e \times d \equiv 1 \pmod{\phi(n)}$, NOT $\pmod{n}$!
3. **Forgetting $M < n$:** Plaintext $M$ must strictly be smaller than modulus $n$; otherwise modular reduction loses information.
