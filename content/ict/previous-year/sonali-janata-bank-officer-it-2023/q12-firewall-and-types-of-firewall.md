---
id: sj-officer-it-2023-q12
title: What Is a Firewall? Types of Firewalls (Stateless, Stateful, Proxy, Circuit-Level & NGFW)
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Network Firewalls & Traffic Filtering Architectures
category: previous-year
itemType: written
difficulty: easy
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 12
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Firewall is a network security device or software placed between a trusted internal network and an untrusted external network (Internet) to monitor and allow/block traffic based on security rules.\n2. Five major types: Packet-Filtering (Stateless) checks IP/port headers independently; Stateful Inspection tracks active sessions in a state table; Circuit-Level Gateway verifies session handshakes; Proxy (Application-Level) inspects full Layer 7 payloads; Next-Generation Firewall (NGFW) adds Deep Packet Inspection (DPI), IPS, and app awareness.\n3. Remember: Stateless firewalls are fastest but easily fooled by spoofed replies; Stateful and NGFWs understand full conversations and hidden threats."
memoryHook: "Stateless = guard checking ID badge only; Stateful = guard with an active visitor sign-in log; Proxy = security officer opening & reading every parcel before hand-delivering it; NGFW = high-tech X-ray + facial recognition gate!"
tags:
  - firewall
  - stateless-firewall
  - stateful-firewall
  - proxy-firewall
  - ngfw
  - cybersecurity
  - networking
  - sonali-janata-bank
  - written
---

## Problem Statement

What is a **Firewall**? Discuss different **types of Firewall**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a bank headquarters sitting on a busy public road. Thousands of honest customers, delivery vans, and sneaky burglars walk past the front gate every hour. The bank hires a **Security Checkpoint** standing right between the wild public street and the safe private offices inside. Every single visitor entering or leaving must pass this checkpoint's rulebook!

Over the years, banks upgraded that security checkpoint through **five increasingly smart generations**:

1. **The Fast Badge-Only Guard (Packet-Filtering / Stateless):**
   This guard looks at **each visitor's envelope address and door number one by one** (*"Coming from Approved Street? Going to Door 443? Enter!"*) and immediately forgets the visitor the second they walk past! It is super fast and cheap, **but** a clever crook can forge a fake return-delivery sticker and walk right in because the guard keeps zero memory of who actually ordered a delivery!

2. **The Sign-In Logbook Guard (Stateful Inspection):**
   This smarter guard keeps an **active visitor logbook** on his desk! When an office worker sends a request *out* to a supplier, the guard writes down: *"Worker A expects 1 reply from Supplier X."* When Supplier X's reply arrives 2 seconds later, the guard checks the logbook and lets it straight in! If a random crook shows up pretending to be a reply when nobody ordered anything, the logbook exposes the lie instantly!

3. **The Handshake Gatekeeper (Circuit-Level Gateway):**
   This guard specifically verifies that the initial polite greeting handshake between the caller and the office follows the exact official protocol before opening a temporary tunnel between them — without reading the papers inside the envelopes afterward.

4. **The Parcel-Opening Middleman (Proxy / Application-Level Gateway):**
   For maximum secrecy, this officer **never lets outsiders talk directly to internal staff!** The outsider hands their parcel to the officer; the officer opens the box completely, reads the actual document inside to check for hidden poison or forged commands, and — if clean — writes a fresh copy and hands it to the internal staff! Super secure and hides internal desks completely, though slightly slower.

5. **The All-in-One Smart X-Ray Security Hub (Next-Generation Firewall):**
   Modern banks combine the sign-in logbook, full X-ray parcel inspection, an automated burglar-alarm alarm system that blocks known criminal faces in real time, and rules that recognize *which exact app* someone is using (*"Allow Zoom video calls, block sketchy file-sharing apps!"*) all inside one powerful security hub!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Security checkpoint between public street & bank offices** | **Firewall** -- Hardware/software boundary monitoring and filtering incoming/outgoing network traffic via security policies. |
| **Fast guard checking only address & door number, zero memory** | **Packet-Filtering (Stateless) Firewall** -- Inspects Layer 3/4 headers (IP, port, protocol) per packet independently (e.g., Router ACLs). |
| **Guard keeping an active conversation logbook** | **Stateful Inspection Firewall** -- Tracks active TCP/UDP connections in a **State Table**; blocks unsolicited/spoofed traffic. |
| **Guard verifying the initial protocol handshake** | **Circuit-Level Gateway** -- Operates at Session/Transport boundary validating TCP handshakes before permitting traffic. |
| **Middleman opening & reading every parcel** | **Proxy Firewall (Application-Level Gateway)** -- Terminates connections and inspects Layer 7 payloads (HTTP, SMTP, FTP); hides internal IPs. |
| **Smart X-Ray + criminal database + app recognizer** | **NGFW (Next-Generation Firewall)** -- Combines stateful filtering with **Deep Packet Inspection (DPI)**, **IPS**, SSL inspection, and application control. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Firewall Placement in a Bank Network

```text
  [ Untrusted Internet ] <=====> [ FIREWALL (Security Rules) ] <=====> [ Trusted Internal LAN ]
                                   - Allow HTTPS (443) in/out            (Bank Servers & PCs)
                                   - Block Telnet (23), RDP (3389)
                                   - Log & Alert Suspicious Traffic
```

### What Is a Firewall?

A **Firewall** is a network security system (dedicated hardware appliance, virtual appliance, or host-based software) that monitors and controls **incoming and outgoing network traffic** based on predetermined security rules, establishing a protective barrier between a trusted internal network and untrusted external networks like the Internet.

### Major Types of Firewalls (Comparison Table)

| Firewall Type | OSI Layer(s) | How It Works | Strengths | Limitations | Examples |
|---|---|---|---|---|---|
| **1. Packet-Filtering (Stateless)** | L3–L4 (Network / Transport) | Checks each packet's IP addresses, ports, and protocol independently against static rules (ACLs) | Very fast, low cost, minimal CPU/RAM overhead | Zero connection context; vulnerable to IP spoofing & payload attacks | Cisco IOS Extended ACLs, basic router filters |
| **2. Stateful Inspection** | L3–L4 (with connection state) | Maintains a **State Table** tracking active TCP/UDP sessions; allows returning packets belonging to legitimate sessions | Much stronger than stateless; stops unsolicited/spoofed packets efficiently | Does not deeply inspect Layer 7 application payloads | Cisco ASA, Check Point, Linux `iptables/nftables` |
| **3. Circuit-Level Gateway** | L4–L5 (Transport / Session) | Verifies valid TCP 3-way handshakes/sessions and relays packets without checking packet contents | Lightweight, hides internal network structure | Cannot inspect data payload for malware once session opens | SOCKS proxy gateways |
| **4. Proxy (Application-Level Gateway)** | L7 (Application) | Acts as a full intermediary terminating external connections, inspecting HTTP/FTP/SMTP payloads, and creating a new internal connection | Deep Layer 7 filtering, strong anonymity/IP hiding, caching | Higher latency & resource overhead (must proxy every connection) | Squid Proxy, Enterprise Application Gateways |
| **5. Next-Generation Firewall (NGFW)** | L3–L7 (Full Stack) | Combines stateful inspection with **Deep Packet Inspection (DPI)**, **Intrusion Prevention System (IPS)**, app-ID control, TLS decryption, and live threat intelligence | Comprehensive defense against modern encrypted & app-layer attacks | Higher license/hardware cost & configuration complexity | Palo Alto Networks, Fortinet FortiGate, Cisco Firepower |

*(Bonus types worth mentioning briefly: **WAF — Web Application Firewall** specifically protects web apps against SQL Injection and XSS at Layer 7; **Host-Based Firewalls** like Windows Defender Firewall protect individual endpoints.)*

### Why This Works & Why Not

- **Why Stateful Firewalls replaced Stateless Packet Filters at network perimeters:** In a stateless firewall, to let internal employees browse HTTPS websites, you have to open *all* incoming high-numbered ephemeral ports (`1024–65535`) — leaving a huge hole for attackers! A **Stateful Firewall** dynamically allows an incoming reply *only* if an internal host actually initiated that exact TCP session!
- **Why even an NGFW is not 100% sufficient alone:** If an employee plugs in an infected USB drive inside the LAN or clicks a phishing link on a compromised personal laptop, traffic can bypass or tunnel past perimeter rules — requiring **defense-in-depth** (endpoint EDR, MFA, internal segmentation, and user training).

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Crisp Definition + Mini Diagram (2 marks):** Define Firewall clearly (filters incoming/outgoing traffic using security rules between trusted and untrusted networks) with a 1-line `Internet <-> Firewall <-> Internal LAN` sketch.
2. **Detailed Breakdown of 5 Types (6 marks):** Clearly explain **Stateless Packet-Filtering**, **Stateful Inspection** (explicitly mentioning the **State Table**!), **Circuit-Level Gateway**, **Proxy / Application-Level Firewall**, and **Next-Generation Firewall (NGFW)** (DPI + IPS + App awareness).
3. **Compact Comparison Table / Bonus Mention (2 marks):** Summarize OSI layer + speed vs security trade-off across types, and add a 1-line mention of **WAF** (for SQLi/XSS) and Hardware vs Software firewalls.

### Common Exam Traps
- **Trap 1:** Describing *only* Stateful and Stateless firewalls when the question asks for *"different types of Firewall."* Always cover all 5 canonical types (Packet-Filtering, Stateful, Circuit-Level, Proxy, NGFW) for full marks!
- **Trap 2:** Saying a Firewall automatically stops all viruses/phishing emails. Traditional L3/L4 firewalls only inspect IP/ports — inspecting malicious payloads requires **Application Proxy / NGFW (DPI + IPS)** or dedicated antivirus/email security.
- **Trap 3:** Confusing a **Firewall** (allows/blocks traffic via policy) with a **Router** (finds paths between networks), even though modern devices often bundle both features together.
