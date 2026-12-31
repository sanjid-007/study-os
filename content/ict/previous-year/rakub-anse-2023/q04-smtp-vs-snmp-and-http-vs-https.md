---
id: rakub-anse-2023-q4
title: Differences Between SMTP vs SNMP and HTTP vs HTTPS
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Application Layer Protocols
category: previous-year
itemType: written
difficulty: easy
examSlug: rakub-anse-2023
examInstitute: RAKUB
examPost: Assistant Network System Engineer
examYear: 2023
examDate: "2023-11-03"
examAuthority: BIBM
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. SMTP (Simple Mail Transfer Protocol, TCP port 25/587) sends and relays emails between servers; SNMP (Simple Network Management Protocol, UDP port 161/162) monitors and manages network devices like routers and switches.\n2. HTTP (port 80) sends web pages in readable plaintext; HTTPS (port 443) wraps HTTP inside TLS/SSL encryption and verifies the website's identity with a digital certificate.\n3. Watch the classic port & transport split: SMTP uses TCP (reliable mail), SNMP uses UDP (lightweight monitoring), HTTP uses TCP 80, and HTTPS uses TCP 443."
memoryHook: "SMTP is the Mailman delivering letters (TCP 25), SNMP is the Building Inspector checking gauges (UDP 161), HTTP is an open postcard (port 80), and HTTPS is a locked armored envelope (port 443)!"
tags:
  - smtp
  - snmp
  - http
  - https
  - networking
  - application-layer
  - rakub
  - bibm
  - written
---

## Problem Statement

Write the differences between:
- **(i) SMTP and SNMP**
- **(ii) HTTP and HTTPS**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Post Office Courier vs. The Power-Plant Inspector:** Even though their names look almost identical, imagine two completely different workers in a big office building.
- **Worker 1 (The Mail Courier):** Whenever Rahim writes a letter to a friend in another city, the courier picks it up, hands it to the local post office, and makes sure it reaches the destination city's post office safely with a signed delivery receipt so no page goes missing.
- **Worker 2 (The Equipment Inspector):** Meanwhile, a building engineer sits in a control room checking temperature gauges, fan speeds, and power meters on every elevator and generator in the building. Little sensors on each machine answer quick status checkups and ring an alarm bell if a machine overheats.

**Scene 2 -- An Open Postcard vs. A Wax-Sealed Armored Envelope:** Now imagine Rahim mails his bank password across town.
- If he writes it on an **open postcard**, every mail sorter along the road can read his password—or even erase and change the amount on a check!
- If he puts the letter inside a **locked steel pouch** whose lock only the real bank branch can open—and checks the bank's official government-stamped ID card first—nobody on the road can read it, alter it, or pretend to be the bank.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Mail courier delivering letters with signed receipt | **SMTP (Simple Mail Transfer Protocol)** — reliably sends/relays emails over **TCP**. |
| Equipment inspector checking sensors & alarms | **SNMP (Simple Network Management Protocol)** — monitors/manages routers, switches, and servers over **UDP**. |
| Open postcard readable by anyone along the road | **HTTP (Hypertext Transfer Protocol)** — unencrypted web communication over **TCP port 80**. |
| Locked steel pouch + bank's official ID card | **HTTPS (HTTP Secure)** — HTTP encrypted via **TLS/SSL** with verified **Digital Certificates** over **TCP port 443**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part (i): Differences Between SMTP and SNMP

| Feature | SMTP | SNMP |
|---|---|---|
| **Full Form** | Simple Mail Transfer Protocol | Simple Network Management Protocol |
| **Primary Purpose** | Sending and relaying **email** from client to mail server and between mail servers. | Monitoring, querying, and managing **network devices** (routers, switches, servers, printers). |
| **Transport Protocol** | **TCP** (connection-oriented, reliable delivery). | **UDP** (connectionless, lightweight, low overhead). |
| **Default Port(s)** | Port **25** (server relay), **587** (authenticated submission), **465** (SMTPS). | Port **161** (Manager queries/commands) and Port **162** (Agent Traps/alerts). |
| **Core Architecture** | Mail User Agent (MUA) $\to$ Mail Transfer Agent (MTA) $\to$ Destination MTA. | Three components: **SNMP Manager** (NMS), **SNMP Agent** (on device), and **MIB** (Management Information Base). |
| **Key Operations** | `HELO/EHLO`, `MAIL FROM`, `RCPT TO`, `DATA`, `QUIT`. | `GET`, `GET-NEXT`, `SET` (Manager $\to$ Agent), and `TRAP`/`INFORM` (Agent $\to$ Manager alert). |
| **Typical Use Case** | Sending transactional bank emails, newsletters, and user messages. | Tracking router CPU usage, interface bandwidth, link-down alerts, and uptime. |

### Part (ii): Differences Between HTTP and HTTPS

| Feature | HTTP | HTTPS |
|---|---|---|
| **Full Form** | Hypertext Transfer Protocol | Hypertext Transfer Protocol Secure |
| **Security / Encryption** | **None** — transmits headers, passwords, and pages in **plaintext**. | **Encrypted** using **TLS/SSL** (asymmetric handshake + fast symmetric session encryption). |
| **Default Port** | **TCP Port 80** | **TCP Port 443** |
| **URL Prefix** | `http://` | `https://` |
| **Authentication (Certificates)** | No digital certificate required; vulnerable to spoofing. | Requires an **SSL/TLS Digital Certificate** signed by a trusted Certificate Authority (CA). |
| **Data Integrity** | Traffic can be eavesdropped or altered (Man-in-the-Middle attack). | Tampering is detected immediately via cryptographic MAC/AEAD checks. |
| **Performance & SEO** | Slightly less handshake overhead, but flagged "Not Secure" by modern browsers. | Negligible overhead with modern TLS 1.3; required for online banking, logins, and higher SEO ranking. |

### Why This Works & Why Not

- **Why SMTP only *sends* email and does NOT *retrieve* it into your inbox:** SMTP is a **push** protocol designed to move mail forward to the recipient's mail server. To pull/read messages from the mail server onto your phone or laptop, clients use **IMAP** (ports 143/993) or **POP3** (ports 110/995).
- **Why SNMP uses UDP instead of TCP:** If a network is heavily congested or failing, TCP's heavy handshake and retransmissions would make monitoring traffic clog the network even worse. Lightweight UDP packets let the NMS poll hundreds of routers rapidly—and Agents fire instant UDP port 162 **Traps** when a link drops.
- **Why HTTPS uses BOTH asymmetric and symmetric encryption:** Pure asymmetric encryption (RSA/ECDHE) is mathematically slow for large web pages and videos. So during the **TLS handshake**, HTTPS uses asymmetric cryptography only to verify the server's certificate and safely agree on a shared secret session key, then switches to fast symmetric encryption (like **AES-GCM**) for all actual webpage data!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Split your answer cleanly into **(i) SMTP vs SNMP** and **(ii) HTTP vs HTTPS** using two neat side-by-side tables.
2. Always include **Full Form**, **Purpose**, **Transport Protocol (TCP/UDP)**, and **Default Port Numbers** (SMTP: TCP 25/587; SNMP: UDP 161/162; HTTP: TCP 80; HTTPS: TCP 443).
3. For SNMP, explicitly mention its 3 components (**SNMP Manager**, **SNMP Agent**, **MIB**). For HTTPS, explicitly mention **TLS/SSL** and **Digital Certificate (CA)**.

### High-Yield Exam Traps
1. **Confusing SMTP with SNMP just because one letter differs:** Remember the **M** vs **N**: S**M**TP = **M**ail; S**N**MP = **N**etwork Management!
2. **Writing that SMTP uses UDP or SNMP uses TCP:** Exact opposite! SMTP uses **TCP** (reliable mail delivery); SNMP primarily uses **UDP** (ports 161 & 162).
3. **Saying HTTPS replaces HTTP completely:** Incorrect—HTTPS is literally **HTTP layered on top of TLS/SSL** encryption.
