---
id: bcc-ap-2023-q12
title: "In Which OSI Layer Does IPsec Work? (Network Layer — Layer 3)"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: IPsec & VPN Security
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 12
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. IPsec (Internet Protocol Security) operates at the Network Layer (Layer 3) of the OSI model (the Internet Layer of the TCP/IP model).\n2. It secures IP packets directly via authentication, integrity checking, and encryption using AH (Authentication Header) and ESP (Encapsulating Security Payload).\n3. Operating at Layer 3 lets IPsec protect ALL higher-layer traffic (TCP, UDP, HTTP, SMTP) transparently -- making it the backbone of site-to-site and remote VPNs."
memoryHook: "IP lives on Floor 3 (Network Layer), so IP-sec guards Floor 3 -- locking every envelope right at the IP level so every app above stays automatically protected!"
tags:
  - ipsec
  - osi-layer-3
  - network-layer
  - vpn
  - cybersecurity
  - networking
  - bcc
  - written
---

## Problem Statement

In **which layer** does **IPsec** work?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Armored Mail Trucks vs. Locking Each Individual Letter:** Imagine two banks exchanging hundreds of different documents every day -- checks, memos, invoices, and phone messages. Instead of asking every single employee to buy their own separate lockbox for every individual letter, the bank buys an **armored mail truck** at the highway layer. Every parcel loaded onto that truck -- no matter which department sent it -- gets sealed, tamper-proofed, and guarded automatically from branch door to branch door!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Highway-level armored mail truck protecting all departments | **IPsec at OSI Layer 3 (Network Layer)** (Internet Layer in TCP/IP). |
| Tamper-proof wax seal verifying the sender | **AH (Authentication Header)** (authentication + integrity, no encryption). |
| Locked armored safe hiding the contents + seal | **ESP (Encapsulating Security Payload)** (encryption + authentication + integrity). |
| Branch-to-branch sealed armored tunnel | **IPsec Tunnel Mode** (commonly used in site-to-site VPNs). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
**IPsec (Internet Protocol Security)** works at the **Network Layer (Layer 3)** of the OSI model (equivalent to the **Internet Layer** of the TCP/IP model).

### Key Technical Details
- **Two Core Security Protocols:**
  - **AH (Authentication Header, IP Protocol 51):** Provides source authentication and packet integrity (no payload confidentiality/encryption).
  - **ESP (Encapsulating Security Payload, IP Protocol 50):** Provides **encryption (confidentiality)**, authentication, and integrity.
- **Two Operating Modes:**
  - **Transport Mode:** Encrypts/authenticates only the IP payload (keeps original IP header) -- used for host-to-host security.
  - **Tunnel Mode:** Encapsulates and encrypts the **entire original IP packet** inside a new outer IP header -- used for **Site-to-Site and Remote-Access VPNs**.
- **Key Management:** Uses **IKE (Internet Key Exchange)** to negotiate Security Associations (SAs) and session keys.

### Why This Works & Why Not
- **Why IPsec at Layer 3 differs from TLS/HTTPS at Layer 4/7:** TLS protects a *single* application connection (like one browser tab) and requires application support. Because IPsec sits at **Layer 3**, it encrypts **all** IP traffic transparently without modifying individual applications!
- **Trade-off:** IPsec works between network gateways or OS kernels, so it needs VPN/OS configuration rather than working seamlessly in any standard browser like HTTPS.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Network Layer (Layer 3)** of the OSI model (Internet Layer in TCP/IP).
2. **2-line elaboration:** Secures IP packets directly using **AH** and **ESP** in **Transport** or **Tunnel** mode, widely used for **VPNs**.

### Common Exam Traps
- **Confusing IPsec (Layer 3) with TLS/SSL (Transport/Application boundary) or SSH (Layer 7):** Remember the prefix **"IP"** in **IPsec** points straight to **Layer 3 (Network Layer)**!
