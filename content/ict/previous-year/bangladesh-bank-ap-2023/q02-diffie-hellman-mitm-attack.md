---
id: bb-ap-2023-q2
title: Man-in-the-Middle (MITM) Attack on Diffie-Hellman Using Two Key Pairs
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Cryptography & Key Exchange Attacks
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "1. Pure Diffie-Hellman agrees on a shared secret over an open line, but it never proves WHO sent the public value.\n2. An attacker (Mallory) generates TWO key pairs (m1, M1) for Alice and (m2, M2) for Bob, intercepts Alice's A and Bob's B, and swaps them with M1 and M2.\n3. Mallory now shares key K1 with Alice and key K2 with Bob, reading and re-encrypting every message silently; digital signatures or TLS certificates defeat it."
memoryHook: "In the Paint-Mixing Mailman Scam, the sneaky courier carries TWO secret paint jars—one to mix with Alice and a different one to mix with Bob—so both friends think they share one secret color while the courier holds both keys!"
version: 1
tags:
  - diffie-hellman
  - mitm-attack
  - cryptography
  - cybersecurity
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Describe a **Man-in-the-Middle (MITM) attack** on the **Diffie-Hellman key exchange protocol** in which the adversary generates **two public key pairs** for the attack.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Friends Mixing Secret Paint:** Alice and Bob live in different towns and want to create a secret paint shade together by mailing paint cans back and forth, even though nosey postal workers can look inside every package. They both start with a well-known yellow base paint. Alice mixes in her private splash of red and mails the orange mixture to Bob. Bob mixes in his private splash of blue and mails the green mixture to Alice. Normally, Alice adds her red to Bob's green, Bob adds his blue to Alice's orange, and both end up with the exact same secret brown color—without anyone watching the mail ever being able to un-mix the cans.

**Scene 2 -- The Sneaky Mailman With Two Secret Jars:** Now suppose a crooked mailman sits in the middle of the road. Instead of just peeking at the mail, he **stops** the packages and brings **two** of his own secret paint jars: Jar 1 (purple) for dealing with Alice, and Jar 2 (teal) for dealing with Bob.
- When Alice mails her orange mixture meant for Bob, the mailman grabs it and keeps it. He mixes his Jar 1 (purple) with the public yellow and mails *that* to Bob—pretending to be Alice? Wait—even cleaner: he mails his Jar 2 mixture to Bob pretending to be Alice, and when Bob mails his green mixture meant for Alice, the mailman keeps it and mails his Jar 1 mixture to Alice pretending to be Bob!
- Alice adds her private red to the mailman's Jar 1 mixture -> creating **Secret Color 1** (shared ONLY between Alice and the mailman!).
- Bob adds his private blue to the mailman's Jar 2 mixture -> creating **Secret Color 2** (shared ONLY between the mailman and Bob!).

**Scene 3 -- Reading Every Letter Silently:** Neither Alice nor Bob notices anything wrong because both got a valid paint mixture back and neither checked the sender's ID card! Later, when Alice locks a letter using Secret Color 1 and mails it, the mailman unlocks it with Secret Color 1, reads (or even alters!) it, re-locks it using Secret Color 2, and delivers it to Bob. Bob unlocks it with Secret Color 2 and smiles, completely unaware that every word passed through the mailman's eyes.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Public yellow base paint | **Public Parameters** — large prime $p$ and primitive root (generator) $g$. |
| Alice's red & Bob's blue private splashes | **Private Keys** $a$ (Alice) and $b$ (Bob). |
| Mailed orange and green mixtures | **Public Values** $A = g^a \bmod p$ and $B = g^b \bmod p$. |
| Sneaky mailman sitting on the road | **Active Man-in-the-Middle (MITM) Adversary** (Darth / Mallory). |
| Mailman's two secret jars & two fake mixtures | **Two Adversary Key Pairs** — $(m_1, M_1 = g^{m_1} \bmod p)$ for Alice and $(m_2, M_2 = g^{m_2} \bmod p)$ for Bob. |
| Secret Color 1 & Secret Color 2 | **Two Separate Shared Session Keys** — $K_1 = g^{a m_1} \bmod p$ (Alice-Attacker) and $K_2 = g^{b m_2} \bmod p$ (Attacker-Bob). |
| Checking the sender's stamped ID card | **Authentication** via **Digital Signatures** or **Public Key Certificates (PKI / X.509)** in TLS/SSL. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Protocol Execution Under MITM (Two Key Pairs)

Publicly known domain parameters: large prime $p$ and generator $g$.

1. **Legitimate Key Generation:**
   - Alice chooses private integer $a$ and computes $A = g^a \bmod p$.
   - Bob chooses private integer $b$ and computes $B = g^b \bmod p$.
2. **Adversary Generates Two Key Pairs:**
   - Pair 1 (to talk to Alice): private key $m_1$, public key $M_1 = g^{m_1} \bmod p$.
   - Pair 2 (to talk to Bob): private key $m_2$, public key $M_2 = g^{m_2} \bmod p$.
3. **Interception and Replacement:**
   - Alice sends $A$ toward Bob -> Attacker intercepts $A$ and forwards $M_2$ to Bob instead.
   - Bob sends $B$ toward Alice -> Attacker intercepts $B$ and forwards $M_1$ to Alice instead.
4. **Two Independent Shared Keys Established:**
   - **Alice computes:** $K_1 = M_1^a \bmod p = (g^{m_1})^a \bmod p = g^{a m_1} \bmod p$.
   - **Attacker computes (for Alice):** $K_1 = A^{m_1} \bmod p = (g^a)^{m_1} \bmod p = g^{a m_1} \bmod p$.
   - **Bob computes:** $K_2 = M_2^b \bmod p = (g^{m_2})^b \bmod p = g^{b m_2} \bmod p$.
   - **Attacker computes (for Bob):** $K_2 = B^{m_2} \bmod p = (g^b)^{m_2} \bmod p = g^{b m_2} \bmod p$.
5. **Active Eavesdropping & Tampering:**
   - When Alice sends $C_1 = E_{K_1}(\text{Msg})$, the attacker decrypts $\text{Msg} = D_{K_1}(C_1)$, reads or modifies it into $\text{Msg}'$, re-encrypts $C_2 = E_{K_2}(\text{Msg}')$, and sends $C_2$ to Bob.

### Attack Flow Diagram

```text
   Alice (a)                    Attacker (m1, m2)                     Bob (b)
       |                                |                                |
       |--- sends A = g^a mod p ------->| (stores A)                     |
       |                                |--- sends M2 = g^m2 mod p ----->|
       |                                |                                |
       |                                |<-- sends B = g^b mod p --------|
       |<-- sends M1 = g^m1 mod p ------| (stores B)                     |
       |                                |                                |
  K1 = M1^a mod p              K1 = A^m1 mod p                  K2 = M2^b mod p
                               K2 = B^m2 mod p
       |                                |                                |
       |=== E_K1(Msg) =================>| Decrypt(K1) -> Re-encrypt(K2)=>| Decrypt(K2)
```

### Concrete Numerical Verification

Let $p = 23$, $g = 5$. Alice picks $a = 6$, Bob picks $b = 15$. Attacker generates two pairs: $m_1 = 4$ and $m_2 = 9$.

- Alice sends $A = 5^6 \bmod 23 = 8$. Attacker sends $M_2 = 5^9 \bmod 23 = 11$ to Bob.
- Bob sends $B = 5^{15} \bmod 23 = 19$. Attacker sends $M_1 = 5^4 \bmod 23 = 4$ to Alice.
- **Alice-Attacker key $K_1$:** Alice computes $4^6 \bmod 23 = 4096 \bmod 23 = 2$. Attacker computes $8^4 \bmod 23 = 4096 \bmod 23 = 2$. Match ($K_1 = 2$)!
- **Attacker-Bob key $K_2$:** Bob computes $11^{15} \bmod 23 = 5^{135} \bmod 23 = 5^{135 \bmod 22} \bmod 23 = 5^3 \bmod 23 = 10$. Attacker computes $19^9 \bmod 23 = 5^{135} \bmod 23 = 10$. Match ($K_2 = 10$)!

### Defense Against MITM on Diffie-Hellman

- **Digital Signatures & X.509 Certificates (Authenticated DH / TLS):** Alice and Bob sign their DH public values ($A, B$) using long-term certified signing keys verified through a trusted Certificate Authority (CA). Since the attacker lacks Alice's and Bob's private signing keys, they cannot forge valid signatures on $M_1$ or $M_2$.
- **Station-to-Station (STS) Protocol:** Combines Diffie-Hellman with signed public values and encrypted signatures.
- **Pre-Shared Keys / Out-of-Band Fingerprints:** Comparing a Short Authentication String (SAS) or key fingerprint (as in Signal/WhatsApp security codes) exposes different keys immediately.

### Why This Works & Why Not

- **Why the attack succeeds on textbook Diffie-Hellman:** Diffie-Hellman is secure against **passive eavesdroppers** (who only listen and face the hard Discrete Logarithm Problem), but it provides **zero entity authentication**—neither side can verify who generated the public number they received.
- **Why generating two key pairs helps the attacker:** Using distinct pairs $(m_1, M_1)$ and $(m_2, M_2)$ completely decouples the two sessions, ensuring $K_1 \neq K_2$ even if Alice and Bob somehow accidentally picked the same secret, and prevents easy correlation if either endpoint inspects session parameters. (Even a single attacker key pair works mathematically, but two pairs is cleaner and standard in exam questions.)
- **Why simply using larger primes ($p$) does NOT stop MITM:** Increasing key length from 1024-bit to 4096-bit only blocks passive brute-force/discrete-log attacks; an active attacker never breaks the math—they simply participate legitimately on both sides!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State clearly *why* classic Diffie-Hellman is vulnerable: it ensures key agreement against passive listeners, not **authentication**.
2. Define the attacker's two key pairs explicitly: $(m_1, M_1 = g^{m_1} \bmod p)$ and $(m_2, M_2 = g^{m_2} \bmod p)$.
3. Draw the 3-column message exchange diagram (`Alice <-> Attacker <-> Bob`) showing interception, replacement, and exact key formulas $K_1 = g^{a m_1} \bmod p$ and $K_2 = g^{b m_2} \bmod p$.
4. Explain the post-handshake attack (decrypt with $K_1$, read/modify, re-encrypt with $K_2$) and conclude with defenses (Digital Signatures, PKI/Certificates, TLS).

### High-Yield Exam Traps
1. **Confusing Passive vs. Active Attack:** A passive eavesdropper can NEVER break Diffie-Hellman; MITM strictly requires an **active** attacker who can intercept and modify packets in transit.
2. **Claiming Larger Primes Prevent MITM:** Wrong! Only **authentication** (certificates / digital signatures) prevents MITM.
3. **Mixing Up Who Gets Which Key:** Remember Alice computes $K_1$ using $M_1$ (sent by attacker to Alice), and Bob computes $K_2$ using $M_2$ (sent by attacker to Bob)—never claim Alice and Bob end up with the same key during the attack.
