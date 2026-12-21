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
quickSummary: "1. HTTP (HyperText Transfer Protocol) is a stateless Application-layer request-response protocol over TCP (port 80; HTTPS over TLS port 443) for fetching/sending web resources using GET, POST, PUT, DELETE.\n2. DNS (Domain Name System) is the Internet's hierarchical distributed directory translating human domain names (mygov.bd) into IP addresses (UDP port 53 for queries; TCP port 53 for zone transfers / responses >512 bytes).\n3. Resolution for mygov.bd: Browser/OS Cache -> Recursive Resolver (ISP) -> Root Server (.) -> .bd TLD Server -> Authoritative Name Server for mygov.bd -> IP returned, cached (for TTL), and HTTP/HTTPS connection established."
memoryHook: "DNS is the global phonebook hierarchy (Local Cache -> Recursive Resolver -> Root '.' -> '.bd' TLD -> 'mygov.bd' Authoritative) that hands your browser the IP so HTTP (the restaurant waiter) can fetch the webpage."
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Imagine calling a government office named **`mygov.bd`** to order a birth certificate form:

- Humans remember names (`mygov.bd`), NOT 12-digit phone numbers (`103.48.16.xx`). **DNS** is the **global multi-level directory service** that converts the name `mygov.bd` into its exact phone number (IP address):
  1. First, check your own pocket notebook (**Local Browser/OS Cache**).
  2. Not there? Ask your personal receptionist (**ISP Recursive Resolver**), who does all the running around for you:
     - Calls the **World Directory HQ (Root Server `.`)**: *"Where is `.bd`?"* -> *"Ask the Bangladesh `.bd` office!"*
     - Calls the **Bangladesh `.bd` Office (TLD Server)**: *"Who manages `mygov.bd`?"* -> *"Ask `mygov.bd`'s own IT desk!"*
     - Calls **`mygov.bd`'s IT Desk (Authoritative Name Server)**: *"What is the exact IP of `mygov.bd`?"* -> *"Here is the IP, valid for 1 hour (TTL)!"*
- Once you have the IP address, **HTTP** is the **standardized conversation script** (like a polite waiter's order slip: `GET /services`) your browser uses to request and receive the actual HTML page!

## Part 1: Definitions of HTTP and DNS

### 1. HTTP (HyperText Transfer Protocol)
- **Definition:** An **Application-layer**, **stateless**, client-server request-response protocol used to transfer hypermedia documents (HTML, JSON, CSS, images, APIs) across the World Wide Web.
- **Transport & Ports:** Runs over **TCP** on **port 80** (and **HTTPS** adds TLS/SSL encryption on **port 443**; HTTP/3 runs over QUIC/UDP).
- **Stateless Nature:** Each HTTP request is independent; the server retains no session memory between requests unless aided by **Cookies**, **Sessions**, or **JWT Tokens**.
- **Core Methods:** `GET` (retrieve resource), `POST` (submit/create data), `PUT` (replace resource), `PATCH` (partial update), `DELETE` (remove resource).
- **Status Code Classes:** `1xx` Informational, `2xx` Success (`200 OK`), `3xx` Redirection (`301/302`), `4xx` Client Error (`404 Not Found`), `5xx` Server Error (`500 Internal Server Error`).

### 2. DNS (Domain Name System)
- **Definition:** A **hierarchical, distributed naming database** at the Application layer that maps human-readable domain names (e.g., `mygov.bd`) to machine-routable IP addresses (IPv4 `A` records / IPv6 `AAAA` records), and vice versa (reverse DNS `PTR` records).
- **Transport & Ports:** Uses **UDP port 53** for fast standard queries, and **TCP port 53** for **zone transfers (AXFR)**, DNSSEC, or responses larger than 512 bytes.
- **Common DNS Record Types:**
  - `A`: Maps domain name $\to$ 32-bit **IPv4** address.
  - `AAAA`: Maps domain name $\to$ 128-bit **IPv6** address.
  - `CNAME`: Alias mapping one domain name to another canonical domain name.
  - `MX`: Mail Exchange server handling email for that domain.
  - `NS`: Authoritative Name Server for the domain zone.

## Part 2: Step-by-Step DNS Resolution for `mygov.bd`

### Visual DNS Lookup Flow (Recursive Client Query + Iterative Server Queries)

```text
+---------------+    (1) Local cache miss     +----------------------+
| User Browser  | --------------------------> |  Recursive Resolver  |
|   (Client)    |   Recursive Query: mygov.bd | (ISP / 8.8.8.8)      |
|               | <-------------------------- |                      |
+---------------+    (8) Final IP + Cache     +----------------------+
        |                                       |  ^     |  ^     |  ^
        |                                    (2)|  |(3)(4)| |(5)(6)| |(7)
        | (9) TCP/TLS + HTTP GET                v  |     v  |     v  |
        v                                    +------+ +------+ +------------+
+---------------+                            | Root | | .bd  | | mygov.bd   |
| mygov.bd Web  |                            | (.)  | | TLD  | |Authoritative|
|    Server     |                            |Server| |Server| | Name Server|
+---------------+                            +------+ +------+ +------------+
                                             Replies: Replies:  Replies:
                                            "Ask .bd" "Ask NS   "IP = x.x.x.x
                                              TLD"    mygov.bd"  (A record)"
```

### Detailed 8-Step Walkthrough

1. **Query Initiation & Local Cache Check:**
   - You type `https://mygov.bd` in your browser.
   - Your device first checks its **Browser DNS Cache**, then the **OS DNS Cache** and local `hosts` file (`/etc/hosts` or `C:\Windows\System32\drivers\etc\hosts`). If a valid (unexpired) entry exists, resolution ends immediately!
2. **Recursive Query to ISP / Configured Resolver:**
   - On a cache miss, your OS sends a **recursive query** to your configured **Recursive DNS Resolver** (typically your ISP's DNS or a public resolver like `8.8.8.8` / `1.1.1.1`). If the resolver has `mygov.bd` cached, it answers immediately.
3. **Query to Root Name Server (`.`):**
   - On a cache miss at the resolver, the resolver sends an **iterative query** to one of the 13 logical **Root Name Server clusters** (`.`).
   - The Root server does not know `mygov.bd`'s IP, so it replies with a **referral** pointing to the **`.bd` Top-Level Domain (TLD)** name servers.
4. **Query to `.bd` TLD Name Server:**
   - The resolver queries the **`.bd` TLD Name Server** (Bangladesh's country-code TLD, ccTLD, operated by BTCL).
   - The `.bd` TLD server replies with the `NS` (Name Server) address(es) of the **Authoritative Name Server** responsible specifically for the `mygov.bd` domain.
5. **Query to Authoritative Name Server for `mygov.bd`:**
   - The resolver queries `mygov.bd`'s **Authoritative Name Server** directly.
   - Because this server holds the official DNS zone file for `mygov.bd`, it responds with the exact **`A` record** (IPv4 address) and/or **`AAAA` record** (IPv6 address) along with a **TTL (Time To Live)** value.
6. **Caching at the Recursive Resolver:**
   - The recursive resolver stores the `mygov.bd -> IP` mapping in its cache for `TTL` seconds so future queries from other users resolve instantly without hitting Root/TLD servers again.
7. **Response Back to Client Device:**
   - The recursive resolver returns the resolved IP address to your computer, which also caches it locally for up to `TTL` seconds.
8. **HTTP/HTTPS Connection Established:**
   - Your browser opens a **TCP 3-way handshake** (and TLS handshake for HTTPS) to that IP address and sends an **HTTP `GET /` request** with header `Host: mygov.bd` to fetch and render the portal!

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Crisp 3-line definition of **HTTP** (stateless, TCP 80/443, methods), (2) crisp 3-line definition of **DNS** (hierarchical distributed directory, UDP/TCP 53, `A`/`NS` records), (3) draw the **4-box DNS hierarchy diagram** (`Client -> Recursive Resolver -> Root -> .bd TLD -> Authoritative`), and (4) number all 8 resolution steps explicitly using **`mygov.bd`** and **`.bd` TLD**.
- **MCQ Trap 1 (DNS Transport Protocol -- UDP vs. TCP):** Standard DNS lookups use **UDP port 53** (fast, low overhead); **TCP port 53** is used for **zone transfers** and oversized responses (>512 bytes / DNSSEC). If an MCQ asks "DNS uses:", *"Both UDP and TCP (port 53)"* beats *"Only UDP"*!
- **MCQ Trap 2 (Recursive vs. Iterative Query):** Client $\leftrightarrow$ Local Resolver is normally a **Recursive Query** (*"bring me the final answer"*); Local Resolver $\leftrightarrow$ Root / TLD / Authoritative servers are **Iterative Queries** (*"give me either the answer or the next referral"*).
- **MCQ Trap 3 (How Many Root Server Clusters?):** There are **13 logical Root Name Server identities** (`A` through `M`), scaled globally to **1,000+ physical servers via Anycast routing** (NOT just 13 physical computers!).
