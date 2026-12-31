---
id: cb-ame-2023-q6
title: Encryption, Decryption, Cybersecurity & Top 10 Cyber Attacks
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Cryptography & Cyber Threats
category: previous-year
itemType: written
difficulty: easy
examSlug: combined-bank-ame-ahe-2023
examInstitute: Combined Bank
examPost: Assistant Maintenance / Hardware Engineer
examYear: 2023
examDate: "2023-11-23"
examAuthority: BIBM
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Encryption scrambles readable plaintext into unreadable ciphertext using an algorithm and a secret key; Decryption reverses ciphertext back into readable plaintext using the matching key.\n2. Cybersecurity is the practice of protecting networks, systems, programs, and data from unauthorized access, theft, disruption, or damage—built on the CIA Triad (Confidentiality, Integrity, Availability).\n3. Top 10 cyber attacks: Phishing, Malware/Ransomware, DDoS, SQL Injection, Man-in-the-Middle (MitM), Cross-Site Scripting (XSS), Zero-Day Exploits, Password/Brute-Force Attacks, DNS Spoofing/Tunneling, and Insider Threats."
memoryHook: "Encryption locks your message inside a puzzle box (plaintext -> ciphertext); Decryption unlocks it with the right key; Cybersecurity guards the whole castle against the top 10 ways thieves try to break in!"
tags:
  - encryption
  - decryption
  - cybersecurity
  - cyber-attacks
  - combined-bank
  - bibm
  - written
---

## Problem Statement

What is meant by **Encryption** and **Decryption**? What is **Cybersecurity**? Write down the **top 10 cyber attacks**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Locking and Unlocking a Secret Diary:** Imagine Nadia wants to send her bank vault combination to her branch manager across a busy city by messenger. She knows a curious courier might peek inside the envelope. So before sealing it, she uses a secret rule and key to scramble `"SEND 5000"` into total gibberish `"X9Q#2!LP"`. Even if the courier opens the envelope, he sees meaningless scribbles! When the branch manager receives `"X9Q#2!LP"`, he applies the matching unlocking key and rule to turn the gibberish straight back into `"SEND 5000"`.

**Scene 2 -- Guarding the Entire Bank Fortress:** Scrambling messages is only one lock on one envelope. Protecting the whole bank—its vault doors, alarm cameras, employee badges, customer counters, and phone lines—from every kind of thief, con artist, arsonist, and sneaky insider requires a complete security program. Thieves don't just pick locks: some wear fake uniforms to trick clerks into handing over passwords, some block the front gate with fake crowds so real customers can't get inside, and some hide secret padlocks on the bank's files and demand ransom money to unlock them!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT / Security Term & What It Does |
|---|---|
| Readable message `"SEND 5000"` | **Plaintext** — original human- or machine-readable data. |
| Scrambling message into `"X9Q#2!LP"` using a key | **Encryption** — converts plaintext $\to$ **Ciphertext** for confidentiality. |
| Turning `"X9Q#2!LP"` back into `"SEND 5000"` | **Decryption** — reverses ciphertext $\to$ plaintext using the authorized key. |
| Complete fortress protection program | **Cybersecurity** — technologies, policies, and practices safeguarding CIA (Confidentiality, Integrity, Availability). |
| Fake uniform tricking clerks for passwords | **Phishing / Social Engineering** — exploiting human trust to steal credentials. |
| Fake crowd blocking the front door | **DDoS (Distributed Denial-of-Service)** — overwhelming servers so legitimate users are locked out. |
| Padlocking files and demanding money | **Ransomware** — malicious software that encrypts victim data for extortion. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Encryption and Decryption

```text
  Plaintext ("Pay $500") --[ Encryption Algorithm + Key ]--> Ciphertext ("9aF#2kP...")
  Ciphertext ("9aF#2kP...") --[ Decryption Algorithm + Key ]--> Plaintext ("Pay $500")
```

- **Encryption:** The mathematical process of transforming readable data (**plaintext**) into an unreadable format (**ciphertext**) using a cryptographic algorithm (cipher) and a **key**, ensuring that unauthorized viewers cannot read the information in transit or at rest.
  - *Symmetric Encryption:* Same secret key encrypts and decrypts (e.g., **AES**, ChaCha20) — very fast for bulk data.
  - *Asymmetric Encryption:* Uses a **Public Key** (to encrypt) and a mathematically linked **Private Key** (to decrypt) (e.g., **RSA**, ECC) — ideal for key exchange and digital signatures.
- **Decryption:** The inverse cryptographic process that uses the authorized key and decryption algorithm to recover the original **plaintext** from **ciphertext**.

### Part B: What Is Cybersecurity?

**Cybersecurity** is the discipline of defending computers, servers, mobile devices, networks, software applications, and electronic data from malicious attacks, unauthorized access, theft, or disruption. It rests on the **CIA Triad**:
- **Confidentiality:** Only authorized users can view data (encryption, access control).
- **Integrity:** Data cannot be altered unnoticed (hashing, digital signatures).
- **Availability:** Systems remain accessible when legitimate users need them (redundancy, DDoS mitigation, backups).

### Part C: Top 10 Cyber Attacks

| # | Cyber Attack | Plain-English Explanation & Example |
|---|---|---|
| **1** | **Phishing (and Spear Phishing)** | Fraudulent emails, SMS (smishing), or fake banking websites tricking victims into revealing passwords, OTPs, or card PINs. |
| **2** | **Malware & Ransomware** | Malicious software (viruses, worms, Trojans, spyware); **Ransomware** encrypts an organization's files and demands payment for the decryption key. |
| **3** | **Denial-of-Service (DoS / DDoS)** | Flooding a server or network with massive fake traffic from a botnet so genuine customers cannot access the service. |
| **4** | **Man-in-the-Middle (MitM)** | An attacker secretly intercepts and potentially alters communication between two parties (e.g., on rogue public Wi-Fi). |
| **5** | **SQL Injection (SQLi)** | Injecting malicious SQL commands into an unsanitized web input box (like a login form) to dump, modify, or erase database tables. |
| **6** | **Cross-Site Scripting (XSS)** | Injecting malicious JavaScript into a trusted website so it executes inside other visitors' browsers to hijack session cookies. |
| **7** | **Zero-Day Exploit** | Attacking a brand-new software vulnerability *before* the vendor knows about it or releases a security patch. |
| **8** | **Password / Brute-Force & Credential Stuffing** | Automated guessing of weak passwords or replaying leaked username/password pairs across banking and email accounts. |
| **9** | **DNS Spoofing / Cache Poisoning** | Corrupting DNS records to silently redirect users from a real domain (like a bank's site) to a look-alike attacker server. |
| **10** | **Insider Threat & Social Engineering** | Misuse of authorized access by a disgruntled/negligent employee, or manipulating staff to bypass physical/digital controls. |

### Why This Works & Why Not

- **Why Encryption alone is NOT the same as Hashing:** Encryption is **two-way** (you *must* be able to decrypt ciphertext back to plaintext with the key). **Hashing** (e.g., SHA-256, Argon2) is **one-way**—used to store passwords safely so even database admins cannot reverse them!
- **Why Defense-in-Depth matters against these 10 attacks:** No single tool stops all 10 threats. Firewalls/WAFs help against SQLi/XSS, MFA stops most stolen-password logins, HTTPS stops MitM eavesdropping, offline backups defeat Ransomware, and staff training defeats Phishing.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Encryption** and **Decryption** cleanly + draw the 2-line `Plaintext -> Ciphertext -> Plaintext` diagram.
2. Define **Cybersecurity** concisely and mention the **CIA Triad** (Confidentiality, Integrity, Availability).
3. Number **1 to 10** clearly for the **Top 10 Cyber Attacks**, giving a crisp 1-line explanation for each so the examiner sees you understand every attack rather than just memorizing names.

### High-Yield Exam Traps
1. **Calling Base64 or Hashing "Encryption":** Base64 is **encoding** (no secret key—anyone can decode it instantly); SHA-256 is **hashing** (one-way—cannot be decrypted). Neither is encryption!
2. **Writing only 5 or 6 attacks when the prompt asks for 10:** Count your numbered items explicitly (`1` through `10`) before turning the page.
3. **Confusing SQL Injection (attacks the server's database) with XSS (attacks the victim's browser):** Keep the target crisp—SQLi hits the **backend DB**, XSS runs script inside the **user's browser**.
