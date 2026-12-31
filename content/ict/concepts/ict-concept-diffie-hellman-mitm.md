---
id: ict-concept-diffie-hellman-mitm
title: Diffie-Hellman Key Exchange & Man-in-the-Middle (MITM) Attack
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Cybersecurity
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Alice and Bob mix a shared public base paint with their own secret colors in public, swap mixtures, and stir in their secret color once more to land on the exact same secret shade without ever sending the secret over the wire!
  Because basic Diffie-Hellman does NOT check IDs, an active eavesdropper (Mallory) can stand in the middle and secretly mix TWO separate keys — fixed by signing the exchange with Digital Certificates (TLS / Authenticated DH).
memoryHook: "Mix public paint + secret color, swap, mix secret again = identical shared key — but ALWAYS sign with a certificate or MITM steals both sides!"
version: 1
tags:
  - concepts
  - cybersecurity
  - diffie-hellman
  - mitm
  - cryptography
---

## The Real-Life Story

Imagine Alice and Bob standing across a noisy room full of spies, trying to agree on **one exact secret paint color** without whispering privately:
1. Both agree loudly on a **shared public bucket of yellow paint** ($p, g$).
2. Alice secretly pours in her private **red** ($a$) and sends the resulting **orange** ($g^a \bmod p$) across the room; Bob secretly pours in his private **blue** ($b$) and sends **green** ($g^b \bmod p$). Spies cannot "un-mix" orange back into red!
3. Alice adds her private red to Bob's green; Bob adds his private blue to Alice's orange — **both end up with the EXACT same secret muddy-brown key ($g^{ab} \bmod p$)**!

**The Classic Catch (MITM Attack):** Because nobody checked ID cards, Mallory sits in the middle, intercepts Alice's orange, sends Alice her own fake color, intercepts Bob's green, and builds **two separate keys** (`K1` with Alice, `K2` with Bob) — reading and forwarding every message secretly!

## Exam-Ready Contrast

| Term | Real-Life Picture | Exam Keyword |
|---|---|---|
| **Diffie-Hellman (DH)** | Mixing public paint + private colors in public | Key agreement protocol (Discrete Logarithm Problem) |
| **Shared Secret ($g^{ab} \bmod p$)** | Identical final brown paint held by Alice & Bob | Becomes the symmetric AES session key |
| **MITM Vulnerability** | Mallory intercepting & swapping paint buckets in the middle | Unauthenticated DH lacks identity proof |
| **The Fix** | Checking official government-stamped ID cards first | Digital Signatures / X.509 Certificates (ECDHE in TLS 1.3) |
