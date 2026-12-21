---
id: bcs45-cse-q25a
title: HTTP & DNS -- Step-by-Step Resolution Walkthrough for mygov.bd
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Application Layer Protocols (HTTP & DNS)
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 29
hasErrata: false
inMistakeVault: true
quickSummary: "1. HTTP (HyperText Transfer Protocol) is a stateless Application-layer request-response protocol over TCP (port 80; HTTPS over TLS port 443) transferring web resources via methods like GET, POST, PUT, DELETE.\n2. DNS (Domain Name System) is a hierarchical distributed naming directory translating human domain names (mygov.bd) into IP addresses (UDP port 53 for standard queries; TCP port 53 for zone transfers or >512-byte/DNSSEC responses).\n3. Resolution for mygov.bd: Browser/OS Cache -> ISP Recursive Resolver -> Root Server (.) -> .bd TLD Server -> Authoritative Name Server for mygov.bd -> IP cached (for TTL) -> Browser opens TCP/TLS and sends HTTP GET."
memoryHook: "Nadia checks her pocket diary, then her concierge makes three referral calls (Global Desk -> Bangladesh Desk -> Citizen Office Desk) to get the exact phone number and caches it with an expiry sticker before she dials and uses a polite order script."
version: 2
tags:
  - networking
  - http
  - dns
  - application-layer
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define **HTTP** and **DNS**. Suppose that **`mygov.bd`** is a domain name. Explain step-by-step **how DNS resolves `mygov.bd`**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why One Giant Phonebook Fails:** Imagine Nadia wanting to call the "Bangladesh Citizen Services Office" for a birth certificate form. People remember office names, not ten-digit numbers, yet the telephone desk dials only numbers. If one giant receptionist on Earth maintained every phone number for every office in one ledger, billions of callers would instantly jam that desk and updates would go stale.

**Scene 2 -- Finding the Number Through Layered Directories:** Instead, directories work in layers. First, Nadia checks her pocket diary. Not there! So she rings her neighborhood concierge: *"Please find the number for Bangladesh Citizen Services and bring it back."* Finding nothing in his own notebook, the concierge makes three swift referral calls:
- To the **Global Directory Desk** -> *"For Bangladesh, ask the Bangladesh National Directory Office."*
- To the **Bangladesh National Directory Office** -> *"Citizen Services runs its own official directory desk -- call them."*
- To the **Citizen Services Official Directory Desk** -> *"Our direct line is 103-48-16-20, valid for one hour."*

He notes that number in his notebook with a one-hour expiry sticker so the next neighbor gets an instant answer, then hands it to Nadia.

**Scene 3 -- Using a Polite Order Script:** Nadia dials the number and speaks with the clerk using a clear request-and-reply script (*"Send the Birth Certificate Form"* -> form delivered, or *"Form Not Found"*). Serving thousands of callers, the clerk forgets every caller once a request ends unless they show a stamped reference slip from earlier.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Nadia's pocket diary | **Local Browser & OS DNS Cache** (plus local `hosts` file) checked before any network traffic |
| Neighborhood concierge doing all the legwork | **Recursive DNS Resolver** (ISP DNS or public resolver like `8.8.8.8` / `1.1.1.1`) |
| "Please find the final number and bring it back" | **Recursive Query** (Client $\leftrightarrow$ Recursive Resolver) |
| Concierge's three step-by-step referral calls | **Iterative Queries** (Recursive Resolver $\leftrightarrow$ Root / TLD / Authoritative servers) |
| Global Directory Desk | **Root Name Server (`.`)** -- top of the DNS hierarchy, refers to TLD servers |
| Bangladesh National Directory Office | **`.bd` TLD (ccTLD) Name Server** -- refers to `mygov.bd`'s authoritative servers |
| Citizen Services Official Directory Desk | **Authoritative Name Server for `mygov.bd`** -- holds the official DNS zone records |
| Official direct phone number returned | **`A` Record** (32-bit IPv4 address) or **`AAAA` Record** (128-bit IPv6 address) |
| One-hour expiry sticker in the concierge's notebook | **TTL (Time To Live)** -- controls how long resolvers and clients cache the IP mapping |
| Standardized request-and-reply script with the clerk | **HTTP (HyperText Transfer Protocol)** -- `GET`/`POST` requests & `200 OK` / `404` responses |
| Clerk forgetting past callers unless a slip is shown | **Stateless Nature of HTTP** -- session continuity requires **Cookies, Sessions, or JWTs** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Formal Definitions of HTTP and DNS

#### 1. HTTP (HyperText Transfer Protocol)
- **Definition:** An **Application-layer**, **stateless**, client-server request-response protocol used to fetch and exchange hypermedia resources (HTML, CSS, JSON, images, API payloads) across the Web.
- **Transport & Ports:** Runs over **TCP port 80**; **HTTPS** encrypts HTTP inside **TLS/SSL on TCP port 443** (while HTTP/3 runs over QUIC/UDP).
- **Stateless Behavior:** Every request is processed independently without stored server-side memory of earlier requests; persistent user login state is built on top using **Cookies**, **Server Sessions**, or **Tokens (JWT)**.
- **Core Methods:** `GET` (retrieve), `POST` (submit/create), `PUT` (replace), `PATCH` (partial update), `DELETE` (remove).
- **Status Code Families:** `1xx` Informational, `2xx` Success (`200 OK`), `3xx` Redirection (`301`/`302`), `4xx` Client Error (`404 Not Found`), `5xx` Server Error (`500 Internal Server Error`).

#### 2. DNS (Domain Name System)
- **Definition:** A **hierarchical, distributed naming database** at the Application layer that maps human-friendly domain names (such as `mygov.bd`) to machine-routable IP addresses (forward lookup) and IP addresses back to domain names (reverse lookup via `PTR`).
- **Transport & Ports:** Uses **UDP port 53** for lightweight standard queries, and **TCP port 53** for **zone transfers (`AXFR`/`IXFR`)**, DNSSEC signatures, or responses exceeding 512 bytes.
- **Essential DNS Resource Records:**
  - `A`: Maps hostname $\to$ 32-bit **IPv4** address.
  - `AAAA`: Maps hostname $\to$ 128-bit **IPv6** address.
  - `NS`: Identifies the **Authoritative Name Server** for a zone.
  - `CNAME`: Maps an alias domain to its canonical domain name.
  - `MX`: Specifies the **Mail Exchange** server for email delivery.

### Part B: Step-by-Step DNS Resolution of `mygov.bd`

```text
+---------------+    (1) Local cache miss     +----------------------+
| User Browser  | --------------------------> |  Recursive Resolver  |
|   (Client)    |   Recursive Query: mygov.bd | (ISP / 8.8.8.8)      |
|               | <-------------------------- |                      |
+---------------+    (7) Final IP + TTL       +----------------------+
        |                                       |  ^     |  ^     |  ^
        |                                    (2)|  |(3)(4)| |(5)(6)| |(6b)
        | (8) TCP/TLS + HTTP GET /              v  |     v  |     v  |
        v                                    +------+ +------+ +-------------+
+---------------+                            | Root | | .bd  | |  mygov.bd   |
| mygov.bd Web  |                            | (.)  | | TLD  | |Authoritative|
|    Server     |                            |Server| |Server| | Name Server |
+---------------+                            +------+ +------+ +-------------+
                                             Replies: Replies:   Replies:
                                            "Ask .bd" "Ask NS    "A record: IP
                                              TLD"    mygov.bd"   + TTL value"
```

1. **User Input & Local Cache Check:** The user enters `https://mygov.bd`. The client checks its **Browser DNS cache**, then the **OS DNS cache**, and finally the local `hosts` file (`/etc/hosts` or `C:\Windows\System32\drivers\etc\hosts`). If an unexpired record is found, resolution completes immediately.
2. **Recursive Query to ISP / Public Resolver:** On a local cache miss, the OS stub resolver sends a **recursive DNS query** (UDP port 53) to the configured **Recursive DNS Resolver** (e.g., ISP DNS, `8.8.8.8`, or `1.1.1.1`). If cached there, it replies right away.
3. **Iterative Query to Root Name Server (`.`):** On a resolver cache miss, the resolver queries one of the **13 logical Root Name Server clusters** (`.`). The Root server responds with a **referral** giving the `NS` and glue IP addresses of the **`.bd` Top-Level Domain (TLD)** servers.
4. **Iterative Query to `.bd` TLD Server:** The resolver queries the **`.bd` ccTLD Name Server** (Bangladesh's country-code TLD). The `.bd` TLD server does not serve `mygov.bd`'s webpage IP directly; instead, it replies with the `NS` record(s) of `mygov.bd`'s **Authoritative Name Server**.
5. **Iterative Query to Authoritative Name Server for `mygov.bd`:** The resolver queries `mygov.bd`'s **Authoritative Name Server**, which holds the official DNS zone file. It returns the exact **`A` record** (IPv4 address) and/or **`AAAA` record** (IPv6 address) along with a **TTL** (e.g., `3600` seconds).
6. **Caching at the Recursive Resolver:** The recursive resolver caches `mygov.bd -> IP` for `TTL` seconds so subsequent queries from other clients are answered locally in milliseconds.
7. **Response Returned & Cached at Client:** The resolver sends the resolved IP back to the user's device, which stores it in the OS and browser DNS caches for up to `TTL` seconds.
8. **HTTP/HTTPS Webpage Transfer:** Equipped with the IP address, the browser completes a **TCP 3-way handshake** (and TLS handshake on port 443 for HTTPS), then sends an **HTTP `GET /` request** containing header `Host: mygov.bd` to fetch and render the portal.

### Quick Contrast: Recursive vs. Iterative Queries

| Aspect | Recursive Query | Iterative Query |
|---|---|---|
| **Where Used** | Client stub resolver $\to$ Recursive Resolver | Recursive Resolver $\to$ Root / TLD / Authoritative |
| **Server Responsibility** | Must return the **final IP** (or an error) by chasing referrals itself | Returns either the answer **or the best referral** to the next server |
| **Burden Placement** | Offloads lookup complexity away from lightweight end devices | Prevents Root & TLD servers from tracking billions of open client queries |

### Why This Works & Why Not

- **Why a distributed hierarchy beats one centralized host table:** A single global database would be a catastrophic single point of failure, bottleneck, and administrative nightmare. Hierarchical delegation (`Root -> .bd -> mygov.bd`) lets `mygov.bd` administrators update their own IPs instantly without asking global authorities for permission.
- **Why TTL caching is essential -- and why extreme TTL values fail:** Caching eliminates redundant trips to Root and `.bd` TLD servers, slashing lookup latency from ~100 ms to <1 ms. However, setting TTL too high (e.g., 7 days) delays server IP migrations because resolvers serve stale IPs, whereas setting TTL to `0` disables caching and floods authoritative servers.
- **Why HTTP stays stateless:** Keeping HTTP stateless lets busy portals scale horizontally across many load-balanced servers without pinning every user to one server's RAM; session state is added cleanly only where needed via cookies or signed tokens.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Define HTTP (2 marks):** Application layer, stateless client-server request-response protocol, TCP port 80 / HTTPS TLS port 443, core methods (`GET`, `POST`, `PUT`, `DELETE`) & status codes (`200`, `404`).
2. **Define DNS (2 marks):** Hierarchical distributed directory mapping domain names to IPs, UDP/TCP port 53, and key records (`A`, `AAAA`, `NS`, `MX`, `CNAME`).
3. **Trace `mygov.bd` Resolution (4 marks):** Draw the 5-box diagram (`Client -> Recursive Resolver -> Root (.) -> .bd TLD -> Authoritative NS`) and write all 8 numbered steps explicitly naming **`.bd` TLD**, **Authoritative Name Server**, **`A` record**, **TTL caching**, and the final **HTTP `GET`** connection.

### High-Yield Exam Traps
- **Trap 1 -- DNS Uses BOTH UDP and TCP (Port 53):** Standard queries use **UDP port 53** for speed, while **TCP port 53** handles zone transfers (`AXFR`), DNSSEC, and responses over 512 bytes. Never claim DNS uses *only* UDP.
- **Trap 2 -- Mixing Up Recursive vs. Iterative:** Client-to-ISP resolver is **recursive** (*"bring me the final IP"*); ISP resolver-to-Root/TLD/Authoritative is **iterative** (*"give me the answer or next referral"*).
- **Trap 3 -- "Only 13 Root Computers on Earth":** There are **13 logical Root Server identities** (`A` through `M`), physically deployed across **1,000+ servers worldwide via Anycast routing** for high availability and low latency.
