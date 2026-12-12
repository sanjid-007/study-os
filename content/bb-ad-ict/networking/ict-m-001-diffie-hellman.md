---
id: ict-m-001
title: Diffie-Hellman Symmetric Key Exchange Formula
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: networking
subjectLabel: Computer Networks
topic: Cryptography & Key Exchange
itemType: mcq
sourcePage: Compact IT p.103
options:
  - "(a) Needham-Schroeder"
  - "(b) Otway-Rees"
  - "(c) Diffie-Hellman"
  - "(d) Kerberos"
bookAnswer: "(c) Diffie-Hellman"
verifiedAnswer: "(c) Diffie-Hellman"
hasErrata: false
memoryHook: Diffie-Hellman mixes public paint (G, N) with secret colors (x, y) so both sides compute the exact same shared key K = G^(xy) mod N without ever transmitting x, y, or K.
version: 1
tags:
  - networking
  - cryptography
  - diffie-hellman
  - mcq
---

## Question Prompt

In the ____ protocol, the symmetric key is $K = G^{xy} \bmod N$, where $G$ and $N$ are public numbers.

## Paint-Mixing Intuition

1. Alice and Bob publicly agree on a common base color ($G$, generator) and a modulus ($N$, large prime).
2. Alice picks a secret color $x$ and sends $A = G^x \bmod N$ over the open channel.
3. Bob picks a secret color $y$ and sends $B = G^y \bmod N$ over the open channel.
4. Alice raises Bob's public value to her secret $x$, while Bob raises Alice's public value to his secret $y$:

$$
K = B^x \bmod N = (G^y)^x \bmod N = G^{xy} \bmod N = (G^x)^y \bmod N = A^y \bmod N
$$

An eavesdropper sees $G, N, A, B$ but cannot efficiently recover $x$ or $y$ because solving the **Discrete Logarithm Problem (DLP)** is computationally infeasible for large primes.

## Small-Number Verification

Let $G = 5$, $N = 23$, Alice's secret $x = 6$, and Bob's secret $y = 15$:

- Alice computes and sends $A = 5^6 \bmod 23 = 15625 \bmod 23 = 8$.
- Bob computes and sends $B = 5^{15} \bmod 23 = 19$.
- Alice computes the shared key:

$$
K_{\text{Alice}} = 19^6 \bmod 23 = 2
$$

- Bob computes the shared key:

$$
K_{\text{Bob}} = 8^{15} \bmod 23 = 2
$$

Both arrive at the identical symmetric key $K = 2$ without ever sending $2$, $6$, or $15$ across the wire.

## Exam Trap: Man-in-the-Middle (MITM) Vulnerability

Pure Diffie-Hellman provides **key agreement**, not **authentication**. Because public values $A$ and $B$ are unauthenticated, an active attacker (Mallory) can intercept them and establish two separate keys ($K_{\text{Alice-Mallory}}$ and $K_{\text{Mallory-Bob}}$). In production protocols like TLS, Diffie-Hellman is paired with digital certificates or signatures (e.g., `ECDHE-RSA`) to defeat MITM attacks.
