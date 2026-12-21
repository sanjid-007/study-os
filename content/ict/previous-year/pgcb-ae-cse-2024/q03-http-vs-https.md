---
id: pgcb-2024-q3
title: Differences Between HTTP and HTTPS
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Web Security & Transport Encryption
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. HTTP (TCP Port 80, http://) transmits web pages, cookies, and passwords in unencrypted plaintext, leaving traffic exposed to sniffing and Man-in-the-Middle tampering.\n2. HTTPS (TCP Port 443, https://) layers HTTP over TLS/SSL verified by a CA-signed X.509 digital certificate, providing Confidentiality, Data Integrity, and Server Authentication.\n3. HTTPS uses Hybrid Cryptography: slow asymmetric keys run only once during the TLS handshake to agree on a session key, while fast symmetric encryption (AES-GCM/ChaCha20) protects all bulk web data."
memoryHook: "HTTP mails an open postcard any street courier can read or rewrite (Port 80); HTTPS checks the bank's notary-stamped passport first and locks every page inside a tamper-proof wax-sealed steel box (Port 443 + TLS)!"
version: 2
tags:
  - http
  - https
  - tls
  - ssl
  - cybersecurity
  - networking
  - pgcb
  - buet
  - written
---

## Problem Statement

State the key differences between **HTTP** and **HTTPS**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Mailing Secrets on an Open Postcard.**
Imagine sitting in a busy roadside tea stall and needing to send your bank account number and secret passcode across town. Suppose you scribble them on the back of an open paper postcard and hand it to street couriers. Every curious bystander -- and every dishonest courier along the road -- can read your passcode in plain sight, or even erase the recipient's name and pencil in their own!

**Scene 2: Inspecting the Bank's Notary-Stamped License First.**
The next day, you refuse to send open postcards. Before sharing any private note, you inspect the bank messenger's official identity document embossed by a nationally trusted notary bureau. Verifying the notary's unforgeable stamp and confirming the bank's exact legal name proves you are speaking to your real bank -- not an imposter in a fake uniform.

**Scene 3: The Clever Two-Key Steel Lockbox.**
Once identity is verified, both sides use a smart two-step locking trick. Using the bank's heavy public padlock once at the start, you safely agree on a fresh, one-time shared brass key that nobody else knows. Because the heavy padlock is slow, you put it away after setup; for every letter afterward, both sides use the fast brass key to lock pages inside a steel pouch sealed with tamper-evident wax. Now eavesdropping couriers see only an unreadable box, and altering even one digit cracks the wax seal immediately!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Open paper postcard readable by every courier | **HTTP (Plaintext over TCP Port 80):** Sends headers, URLs, cookies, and passwords in human-readable clear text |
| Curious bystander or sly courier editing the postcard | **Packet Sniffing & Man-in-the-Middle (MITM) Attack:** Attackers on public Wi-Fi or rogue routers reading or modifying traffic in transit |
| Bank's official identity document embossed by a notary | **X.509 Digital Certificate signed by a Certificate Authority (CA):** Cryptographically proves the server owns the requested domain name (**Authentication**) |
| Heavy public padlock used only once at the start | **Asymmetric Key Exchange (ECDHE / RSA during TLS Handshake):** Safely negotiates a shared secret over an untrusted network |
| Nimble shared brass key locking every page afterward | **Symmetric Session Encryption (AES-GCM / ChaCha20):** Fast bulk encryption protecting all HTTP data (**Confidentiality**) |
| Tamper-evident wax seal breaking if a digit changes | **Message Authentication Code (MAC / AEAD Tag):** Detects any bit modification or injection in transit (**Integrity**) |
| Using the heavy padlock once, then the fast brass key | **Hybrid Cryptography in HTTPS (HTTP over TLS, Port 443):** Combines asymmetric key-setup safety with symmetric bulk speed |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Core Definitions

- **HTTP (Hypertext Transfer Protocol):** An application-layer stateless protocol running directly over TCP (default **Port `80`**) that exchanges web requests and responses in **unencrypted plaintext**.
- **HTTPS (Hypertext Transfer Protocol Secure):** HTTP encapsulated inside a cryptographic **TLS (Transport Layer Security)** layer (historically SSL) over TCP (default **Port `443`**), guaranteeing three security pillars:
  1. **Confidentiality** (eavesdroppers only see ciphertext),
  2. **Integrity** (any alteration invalidates the cryptographic authentication tag), and
  3. **Authentication** (the client verifies the server's CA-signed X.509 certificate).

### Comprehensive Comparison Table

| Dimension | HTTP | HTTPS |
|---|---|---|
| **Full Name** | Hypertext Transfer Protocol | Hypertext Transfer Protocol Secure |
| **Default TCP Port** | **`80`** | **`443`** |
| **URL Prefix** | `http://` | `https://` |
| **Protocol Stack** | `HTTP -> TCP -> IP` | `HTTP -> TLS/SSL -> TCP -> IP` |
| **Encryption** | None (plaintext) | Strong encryption via **TLS 1.2 / TLS 1.3** |
| **Digital Certificate** | Not required | Requires a valid **CA-signed X.509 certificate** |
| **Security Properties** | None (vulnerable to sniffing, session hijacking, MITM) | **Confidentiality + Integrity + Server Authentication** |
| **Performance Overhead** | Slightly faster initial connect (TCP 3-way only) | Small initial **TLS handshake** (1-RTT in TLS 1.3), enables fast **HTTP/2 & HTTP/3** |
| **Browser & SEO Handling** | Marked **"Not Secure"**; blocked from modern web APIs | Trusted padlock; required for geolocation, camera, service workers & favored in SEO |

### How HTTPS Works: TLS Handshake + Hybrid Encryption Walkthrough

```text
  Client (Browser)                                        Web Server (Port 443)
         |                                                         |
         | --- 1. ClientHello (TLS version, cipher suites, nonce)->|
         |                                                         |
         | <-- 2. ServerHello + X.509 Certificate (Server PubKey)--|
         |        [Browser verifies CA trust chain & domain name]  |
         |                                                         |
         | --- 3. Asymmetric Key Exchange (ECDHE / RSA) ---------> |
         |        [Both sides derive identical Symmetric Key]      |
         |                                                         |
         | <== 4. Encrypted HTTP Traffic (AES-GCM / ChaCha20) ===> |
         |        [Confidentiality + Integrity Tag per record]     |
```

1. **Negotiation (`ClientHello` / `ServerHello`):** Browser and server agree on the highest mutually supported TLS version (e.g., TLS 1.3) and cipher suite.
2. **Authentication (Certificate Check):** Server presents its **X.509 digital certificate**. The browser checks that (a) a trusted root **Certificate Authority (CA)** signed it, (b) it is not expired or revoked, and (c) the certificate's domain name matches the URL bar.
3. **Key Exchange (Asymmetric Crypto):** Using **ECDHE** (Elliptic-Curve Diffie-Hellman Ephemeral -- providing Forward Secrecy), both sides securely derive the same temporary symmetric session key without ever transmitting it in plaintext.
4. **Encrypted Bulk Transfer (Symmetric Crypto):** All HTTP requests, cookies, headers, and HTML/JSON payloads are encrypted and integrity-checked with fast **AEAD symmetric ciphers** (such as AES-256-GCM or ChaCha20-Poly1305).

### Why This Works & Why Not

- **Why HTTPS uses Hybrid Cryptography instead of pure Asymmetric Encryption:** Asymmetric algorithms (RSA, ECC) are hundreds to thousands of times slower than symmetric ciphers (AES). Encrypting megabytes of images and videos with RSA would crush web servers. Using asymmetric crypto *only* during the handshake to exchange a session key, then switching to symmetric AES for bulk data, gives the best of both worlds: zero pre-shared secrets AND gigabit-speed encryption.
- **Why HTTP is unsafe even on "read-only" news pages:** Attackers on public Wi-Fi or compromised ISPs can inject malicious JavaScript, fake login popups, or cryptominers directly into unencrypted HTTP responses (**MITM content injection**). That is why modern web standards mandate HTTPS everywhere, not just on checkout pages.
- **Why HTTPS does not hide everything:** Standard HTTPS encrypts the **URL path, query strings, headers, cookies, and body**, but the destination IP address and (unless DNS-over-HTTPS and Encrypted Client Hello are active) the requested domain hostname remain visible to network observers.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Start with a crisp 2-line definition** contrasting HTTP (plaintext web protocol) and HTTPS (HTTP secured over TLS/SSL).
2. **Draw a clean 7-row comparison table** highlighting **Port (`80` vs. `443`)**, **URL scheme**, **Protocol stack**, **Encryption**, **CA-signed X.509 certificate**, **CIA security properties**, and **Use cases**.
3. **Sketch the 4-step TLS Handshake sequence** and mention **Hybrid Cryptography** (asymmetric handshake + symmetric AES bulk encryption) to earn top marks in technical written exams.

### High-Yield Exam Traps
1. **SSL vs. TLS Terminology Trap:** Legacy `SSL 2.0` and `SSL 3.0` are broken and deprecated; modern HTTPS strictly uses **TLS 1.2 or TLS 1.3**, even though certificates are still colloquially called "SSL certificates."
2. **Mixing Up Standard Port Numbers:** Memorize **HTTP = `80`**, **HTTPS = `443`** -- never confuse them with SSH (`22`), SMTP (`25`), DNS (`53`), or FTP (`20/21`).
3. **Claiming HTTPS Stops All Attacks:** HTTPS protects **data in transit**, NOT a hacked web server, phishing domain (an attacker can get a valid TLS certificate for `mybank-login-fake.com`!), or SQL injection inside the application itself.
