---
id: rupali-ane-2023-q5
title: "LAN with Network Firewall Diagram, Importance, 5 Types & Traditional vs. NGFW"
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Network Firewalls & NGFW
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A network firewall sits between the untrusted Internet and the trusted internal LAN (often with a DMZ for public servers) to inspect and filter inbound/outbound traffic using security rules.\n2. The 5 major firewall types are Packet Filtering, Stateful Inspection, Proxy (Application-Level), Circuit-Level Gateway, and Next-Generation Firewall (NGFW).\n3. Traditional firewalls filter mainly at Layers 2-4 (IP/port/state), while NGFWs inspect up to Layer 7 with deep packet inspection (DPI), built-in IPS, user identity awareness, and SSL/TLS decryption."
memoryHook: "A traditional firewall checks only the envelope's From/To address and door number (Layers 3-4); an NGFW X-rays inside the sealed package, checks the sender's ID badge, and stops hidden threats at Layer 7!"
tags:
  - firewall
  - ngfw
  - lan-security
  - packet-filtering
  - stateful-firewall
  - cybersecurity
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Draw a **diagram of a LAN including a network Firewall**. Why is a **firewall important** for network security? List **5 major types of network firewalls**. Differentiate between a **Traditional Firewall** and a **Next Generation Firewall (NGFW)**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Bank Branch Security Checkpoint:** Picture a busy bank building connected to a crowded public street. Inside the secure vault area sit the bank's private desks, file cabinets, and accounting servers. Out in the front lobby sits a public reception counter where outside visitors can pick up brochures. Between the street and the inner bank stands a **reinforced security gate** staffed by trained guards. Every person and parcel entering or leaving must pass through that gate.

**Scene 2 -- Five Levels of Security Guards:** Over the years, the bank upgraded its front gate through five smarter models:
1. **Simple Envelope Guard:** Looks only at the "From" and "To" address printed on the outside of an envelope and compares it to a quick allow/block list. Fast, but ignores whether the letter belongs to an ongoing conversation.
2. **Conversation-Tracking Guard:** Keeps a clipboard of every conversation started from inside the bank. If an outside reply matches an active request on the clipboard, it gets waved through; unsolicited strangers get blocked.
3. **Reception Middleman Guard:** Never lets outsiders touch internal desks directly. Outsiders hand their request to the middleman, who reads the full message, opens a separate request to the inner desk, and hands back only the safe reply.
4. **Door-Handshake Guard:** Checks that the caller completed a valid entry handshake at the front door before linking the visitor's session to the inside room, without reading every page inside the folder.
5. **All-in-One Smart Security Center:** Combines conversation tracking with an X-ray scanner, an ID-badge verifier, a threat-alert database, and the power to open locked/sealed pouches to inspect what is truly hiding inside -- catching disguised intruders even if they walk through an allowed door!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Reinforced security gate between street and bank | **Network Firewall** placed at the perimeter between Internet and LAN. |
| Front public lobby separated from vault desks | **DMZ (Demilitarized Zone)** isolating public web/mail servers from internal LAN. |
| Simple envelope guard | **Packet Filtering Firewall** (stateless Layer 3/4 IP & port rules). |
| Conversation-tracking guard with clipboard | **Stateful Inspection Firewall** (tracks active TCP/UDP connection state table). |
| Reception middleman guard | **Proxy / Application-Level Firewall** (mediates full Layer 7 requests/responses). |
| Door-handshake guard | **Circuit-Level Gateway** (validates Layer 5 session handshakes). |
| All-in-One Smart Security Center with X-ray | **Next-Generation Firewall (NGFW)** (Layer 2–7 DPI, IPS, app/user awareness, SSL inspection). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Diagram of a LAN Including a Network Firewall

```text
                       [ Public Internet (Untrusted) ]
                                      |
                                 [ Router ]
                                      |
                     +--------------------------------+
                     |        NETWORK FIREWALL        |
                     |  (Enforces Inbound & Outbound  |
                     |        Security Policies)      |
                     +--------+--------------+--------+
                              |              |
                     (DMZ Zone)              (Trusted Internal LAN)
                              |              |
                      [ Web / Mail ]    [ Core LAN Switch ]
                      [  Servers   ]     /       |       \
                                     [PC 1]   [PC 2]  [Internal DB Server]
```

### Part 2: Why a Firewall Is Important for Network Security
1. **Blocks Unauthorized Access:** Acts as the first line of defense preventing outside attackers from reaching internal workstations, databases, and private bank systems.
2. **Monitors & Logs Traffic:** Records inbound and outbound connection attempts, helping security teams detect reconnaissance, policy violations, and breaches early.
3. **Stops Malware & Data Exfiltration:** Blocks known malicious IPs, dangerous ports, and unauthorized outbound transfers of sensitive internal data.
4. **Enforces Organizational Policy & Segmentation:** Restricts risky applications or websites and isolates public-facing servers (DMZ) from critical internal assets.
5. **Supports Regulatory Compliance:** Helps financial institutions meet security audit requirements (such as PCI-DSS and central bank IT security guidelines).

### Part 3: Five Major Types of Network Firewalls
1. **Packet Filtering Firewall (Stateless):** Operates at Network/Transport layers (Layers 3–4). Inspects each packet header independently (source/destination IP, port number, protocol) against static ACL rules. Very fast, low overhead, but cannot inspect payload or connection state.
2. **Stateful Inspection Firewall:** Operates at Layers 3–4 while maintaining a dynamic **state table** of active connections. Allows return traffic only if it belongs to a legitimate established session, making spoofing much harder.
3. **Proxy Firewall (Application-Level Gateway):** Operates at Layer 7 (Application Layer). Terminates the client's connection, inspects full application payloads (HTTP, FTP, DNS), and initiates a separate connection to the server, hiding internal IP addresses.
4. **Circuit-Level Gateway:** Operates at Layer 5 (Session Layer). Verifies TCP handshakes and session legitimacy (e.g., SOCKS proxy) without inspecting individual application payloads once the circuit is established.
5. **Next-Generation Firewall (NGFW):** Combines traditional stateful inspection with advanced Layers 2–7 security features: Deep Packet Inspection (DPI), integrated Intrusion Prevention System (IPS), application and user-identity awareness, threat-intelligence feeds, and SSL/TLS traffic inspection.

### Part 4: Traditional Firewall vs. Next-Generation Firewall (NGFW)

| Feature | Traditional Firewall | Next-Generation Firewall (NGFW) |
|---|---|---|
| **OSI Layer Operation** | Primarily Layers 2–4 (IP addresses, ports, protocols, TCP state) | Layers 2–7 (full packet headers plus deep application payload) |
| **Core Mechanism** | Stateless packet filtering or stateful connection inspection | Stateful inspection + Deep Packet Inspection (DPI) + integrated IPS |
| **Application Visibility** | Partial or port-based only (e.g., trusts port 443 blindly) | Full application-level awareness (distinguishes apps even over port 443) |
| **User Identity & Reputation** | Not supported (rules tied only to IP addresses) | Supports user/group identity policies (AD/LDAP) and threat reputation feeds |
| **SSL/TLS Encrypted Traffic** | Cannot decrypt or inspect encrypted SSL/TLS payloads | Can decrypt, inspect, and re-encrypt SSL/TLS traffic in both directions |
| **Built-in IPS / Malware Defense** | Not integrated (requires separate appliances) | Built-in Intrusion Prevention (IPS), sandboxing, and threat intelligence |
| **Security Architecture** | Legacy perimeter control | Modern advanced enterprise defense against evasive attacks |

### Why This Works & Why Not
- **Why port-only blocking fails today:** Modern attackers hide malware, command-and-control channels, and unauthorized file sharing inside standard HTTPS (port 443). A traditional firewall sees "Port 443 allowed" and lets it pass, whereas an NGFW inspects the application signature and encrypted stream to block the threat.
- **Why a firewall alone is never 100% security:** A firewall cannot stop an employee from plugging in an infected USB drive or falling for a phishing password theft inside the LAN -- that is why organizations use defense-in-depth (firewall + endpoint protection + MFA + segmentation).

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Clean labeled LAN + Firewall diagram** (Internet -> Router -> Firewall -> Switch -> Internal PCs/Servers, plus optional DMZ).
2. **4-5 bullet reasons** why firewalls are essential.
3. **5 numbered firewall types** with OSI layer + 1-line mechanism for each.
4. **6-row Traditional vs. NGFW table** emphasizing OSI layers, application awareness, IPS, user identity, and SSL/TLS inspection.

### Common Exam Traps
- **Skipping the diagram or importance section:** Multi-part MIST questions split marks across every sub-question -- never jump straight to the table without drawing the LAN diagram!
- **Putting Circuit-Level Gateway at Layer 7:** Circuit-level works at **Layer 5 (Session)**; Proxy/Application firewall works at **Layer 7 (Application)**.
