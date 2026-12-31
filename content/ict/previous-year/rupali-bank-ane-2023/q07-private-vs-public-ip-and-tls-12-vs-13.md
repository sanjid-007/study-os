---
id: rupali-ane-2023-q7
title: "Public vs. Private IP Address and TLS 1.2 vs. TLS 1.3 Differences"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: IP Addressing & Transport Layer Security
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Private IPs (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) are free, reusable inside local networks, and need NAT to reach the Internet; Public IPs are globally unique, ISP-assigned, and directly routable online.\n2. TLS 1.3 cuts a fresh handshake from 2 round trips (2-RTT in TLS 1.2) down to 1 round trip (1-RTT), and supports optional 0-RTT resumption for repeat visits.\n3. TLS 1.3 also removes outdated weak ciphers (RC4, SHA-1, CBC, static RSA) and enforces Forward Secrecy by default."
memoryHook: "Private IP = office room extension 101 (free inside, repeated in every building); Public IP = your city street address (globally unique); TLS 1.3 = a 1-step express security check instead of TLS 1.2's 2-step back-and-forth!"
tags:
  - public-ip
  - private-ip
  - rfc-1918
  - nat
  - tls-1-2
  - tls-1-3
  - networking
  - cybersecurity
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Write down the basic differences between the following:
**(i) Public vs. Private IP address**
**(ii) TLS 1.2 vs. TLS 1.3**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Office Desk Extension vs. Street Postal Address:** Imagine two different offices on opposite sides of Dhaka. Both buildings have a "Room 101" and a "Room 102" inside. Neither building pays the city government for those room numbers, and they never clash because they are only used *inside* each building. However, if Room 101 wants to receive a parcel from London, it cannot write "Room 101" on the envelope -- the city post office would have no idea which building it means! Instead, the parcel travels to the building's **one globally unique street address**, and the front-desk receptionist translates it to Room 101 inside.

**Scene 2 -- Upgrading a Bank Vault Check-In From Two Trips to One Trip:** Now imagine verifying your identity before opening a locked courier channel with a bank:
- **The Older Check-In Desk:** First, you walk up and say "Hello, here are 30 lock styles I know -- some old and rusty, some modern." The guard replies, "Let's use style #7, here is my ID badge." Then you walk back up a second time to hand over the secret lock code, and the guard confirms before you can finally send your first parcel. That takes **two full back-and-forth trips** -- and an eavesdropper nearby can even see the guard's badge clearly!
- **The Modern Express Check-In Desk:** The bank throws out all rusty old locks and keeps only five rock-solid modern locks. On your very first visit, you immediately bring your best lock piece along with your "Hello." The guard replies once with a matching piece, an encrypted ID badge, and starts passing parcels right away -- **one single back-and-forth trip**! Even better, if you visited earlier today, you can hand over a safe parcel right away on the first knock!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Free internal Room 101 repeated in every building | **Private IP Address** (RFC 1918 local-only IPv4 address). |
| Globally unique city street address | **Public IP Address** (globally routable address assigned by ISP/RIR). |
| Front-desk receptionist mapping street address to Room 101 | **NAT (Network Address Translation)** translating Private IPs to Public IP. |
| Older check-in desk taking 2 back-and-forth trips | **TLS 1.2** (`2-RTT` full handshake, legacy ciphers still allowed). |
| Express check-in desk taking 1 trip (+ instant repeat visit) | **TLS 1.3** (`1-RTT` full handshake + optional `0-RTT` session resumption). |
| Throwing out rusty locks so past secrets stay safe | **Mandatory Forward Secrecy (ECDHE/DHE)** and AEAD-only cipher suites in TLS 1.3. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part (i): Public IP Address vs. Private IP Address

| Feature | Private IP Address | Public IP Address |
|---|---|---|
| **Scope** | Local to a private network (LAN / intranet) | Global across the public Internet |
| **Uniqueness** | Unique only within its own local network; reused freely in millions of LANs | Globally unique across the entire Internet |
| **Internet Routability** | Not directly routable on the public Internet; requires **NAT** to access the Internet | Directly routable on the public Internet |
| **Assigned / Managed By** | Local network administrator or router (DHCP) | Internet Service Provider (ISP) / Regional Internet Registries (IANA/APNIC) |
| **Cost** | Completely free | Paid (leased through ISP) |
| **Standard IPv4 Ranges (RFC 1918)** | Class A: `10.0.0.0` – `10.255.255.255` (`/8`), Class B: `172.16.0.0` – `172.31.255.255` (`/12`), Class C: `192.168.0.0` – `192.168.255.255` (`/16`) | All other valid unicast IPv4 addresses outside reserved/private ranges |
| **Security Exposure** | Hidden behind router/NAT (not directly reachable from outside) | Directly visible on the Internet (requires firewall protection) |
| **Example** | `192.168.11.50`, `10.0.0.5`, `172.16.1.10` | `8.8.8.8`, `17.5.7.8`, `103.48.16.10` |

### Part (ii): TLS 1.2 vs. TLS 1.3

| Feature | TLS 1.2 (RFC 5246, 2008) | TLS 1.3 (RFC 8446, 2018) |
|---|---|---|
| **Full Handshake Speed** | **2-RTT** (two round trips before application data flows) | **1-RTT** (one round trip before application data flows -- faster connection setup) |
| **Session Resumption** | 1-RTT resumption | Supports **0-RTT** early data resumption for repeat connections |
| **Handshake Complexity** | More messages exchanged back and forth | Simpler, streamlined handshake with fewer messages |
| **Cipher Suites** | Supports many legacy suites including weaker ones (RC4, 3DES, CBC mode, SHA-1, static RSA) | Supports only **5 strong AEAD cipher suites** (e.g., AES-GCM, ChaCha20-Poly1305); weak algorithms completely removed |
| **Forward Secrecy (PFS)** | Optional (static RSA key exchange lacks forward secrecy) | **Mandatory** (uses ephemeral Diffie-Hellman / ECDHE only) |
| **Certificate Privacy** | Server certificate sent in plaintext during handshake | Server certificate is **encrypted** during the handshake |
| **Overall Security & Latency** | Secure only if carefully configured; slower handshake | Stronger security by default and noticeably lower latency |

### Why This Works & Why Not
- **Why Private IPs saved IPv4 from running out immediately:** There are only ~4.3 billion IPv4 addresses for tens of billions of phones, laptops, and IoT sensors. Letting every home and office reuse `192.168.x.x` or `10.x.x.x` behind one shared public IP (via NAT/PAT) stretched IPv4's life by decades while IPv6 rolls out.
- **Why saying "TLS 1.3 always has 0-RTT" is a trap:** A **brand-new** TLS 1.3 handshake takes **1-RTT** (half of TLS 1.2's 2-RTT). **0-RTT** applies only to *resumed* sessions where client and server already share a pre-shared key (PSK), and 0-RTT data is replay-sensitive so non-idempotent requests (like bank transfers) avoid it.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Part (i) Table (6-7 rows):** Scope, uniqueness, routability/NAT, who assigns it, cost, exact RFC 1918 ranges, and examples.
2. **Part (ii) Table (6-7 rows):** Handshake RTT (`2-RTT` vs. `1-RTT` / `0-RTT` resumption), message count, cipher suite security (removal of RC4/SHA-1/static RSA), mandatory Forward Secrecy, encrypted certificates, and overall latency.

### Common Exam Traps
- **Getting Class B private IP range wrong:** It is `172.16.0.0` to `172.31.255.255` (`/12`), NOT `172.16.0.0` to `172.16.255.255` and NOT `172.0.0.0` to `172.31.255.255`!
- **Saying TLS 1.3 full handshake is 0-RTT:** Always specify **1-RTT for a fresh handshake** and **optional 0-RTT for session resumption** so you never lose marks with strict technical graders.
