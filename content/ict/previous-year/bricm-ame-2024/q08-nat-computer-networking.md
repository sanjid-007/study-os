---
id: bricm-2024-q8
title: What Is NAT in Computer Networking? (Types, Working & Benefits)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network Address Translation
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. NAT (Network Address Translation) is a router/firewall technique that rewrites private LAN IP addresses (e.g., 192.168.1.x) into one or more public Internet IP addresses (and vice versa) as packets cross between a local network and the Internet.\n2. Its three types are Static NAT (1-to-1 permanent mapping), Dynamic NAT (many-to-many from a public pool), and PAT / NAT Overload (many private devices share ONE public IP using unique port numbers).\n3. NAT conserved scarce 32-bit IPv4 addresses for decades and adds basic obscurity by hiding internal private IP layouts from the public Internet."
memoryHook: "An entire 500-employee office sharing ONE public telephone number: the reception switchboard stamps each caller's private desk extension onto an outgoing line number and routes replies right back to the right desk."
version: 1
tags:
  - nat
  - pat
  - ipv4
  - private-ip
  - networking
  - bricm
  - written
---

## Problem Statement

What is **NAT** in computer networking? Explain how it works, its main types, and why it is widely used in IPv4 networks.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: 50 Employees Sharing One Office Phone Number.**
Imagine a growing office in Dhaka with 50 employees. Paying the phone company for 50 separate public city phone numbers is way too expensive — in fact, the phone company is almost out of public numbers! So the office buys just **ONE** public number (`02-5550100`) and gives every employee a free internal desk extension (`Ext 101`, `Ext 102`, ..., `Ext 150`).

**Scene 2: The Reception Switchboard in Action.**
- **Outgoing Call:** Employee at `Ext 105` calls a supplier outside. The office switchboard rewrites the caller ID to the company's public number `02-5550100` (using outgoing line `#4001`) and scribbles a quick note in its logbook: *"Line `#4001` belongs to `Ext 105`."*
- **Incoming Reply:** When the supplier calls or replies back on `02-5550100` line `#4001`, the switchboard checks its logbook, sees `Ext 105`, and routes the call right back to `Ext 105`'s desk!
- **Simultaneous Calls:** At the exact same second, `Ext 112` dials a bank using outgoing line `#4002` on the *same* public number `02-5550100`. Because the switchboard tracks the unique line numbers (`#4001` vs. `#4002`), the two conversations never get mixed up!

**Scene 3: Bonus Privacy.**
Outsiders only ever see the office's single public front-desk number (`02-5550100`). They cannot directly dial `Ext 105` from outside unless the receptionist explicitly allows it!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Internal free desk extensions (`Ext 101`–`Ext 150`) | **Private IPv4 Addresses (RFC 1918):** Free local addresses (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) that are NOT routable on the public Internet |
| Office's single public city phone number (`02-5550100`) | **Public IPv4 Address:** Globally unique IP assigned by an ISP |
| Reception switchboard rewriting caller IDs & keeping a logbook | **NAT Router + NAT Translation Table:** Rewrites source/destination IP (and port) headers and tracks active connections |
| Unique outgoing line numbers (`#4001`, `#4002`) sharing 1 public number | **PAT (Port Address Translation / NAT Overload):** Differentiates many internal hosts sharing 1 public IP via unique TCP/UDP source ports |
| Outsiders unable to directly call an unmapped desk | **Implicit Inbound Filtering / Obscurity:** Unsolicited inbound packets have no NAT table entry and are dropped by default |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition

**NAT (Network Address Translation)** is a technique performed by a border router or firewall that translates **private (inside local) IP addresses** inside a LAN into **public (inside global) IP addresses** before forwarding packets onto the Internet, and reverses the translation for returning replies.

### Step-by-Step Concrete PAT (NAT Overload) Walkthrough

```text
  Private LAN (RFC 1918)                     NAT Router (Public IP: 203.0.113.5)            Internet Server
  PC-A: 192.168.1.10:50001 ----------------> [Rewrite Src -> 203.0.113.5:40001] ---------> 93.184.216.34:443
  PC-B: 192.168.1.11:50001 ----------------> [Rewrite Src -> 203.0.113.5:40002] ---------> 93.184.216.34:443
                                                      |
                                         +------------+-------------+
                                         |   NAT Translation Table  |
                                         +--------------------------+
                                         | Inside Local    | Global |
                                         | 192.168.1.10:50001| :40001 |
                                         | 192.168.1.11:50001| :40002 |
                                         +--------------------------+
  PC-A: 192.168.1.10:50001 <---------------- [Lookup :40001 -> PC-A] <-------------------- Reply to :40001
```

Notice how even though **both PC-A and PC-B** happened to pick local source port `50001`, the NAT router assigns them two distinct public source ports (`40001` and `40002`), guaranteeing returning packets go to the exact right computer!

### Three Main Types of NAT

| NAT Type | Mapping Ratio | How It Works | Typical Use Case |
|---|---|---|---|
| **1. Static NAT** | **1-to-1** (Fixed) | Permanently maps one private IP to one dedicated public IP. | Hosting an internal web/mail server reachable from the Internet. |
| **2. Dynamic NAT** | **Many-to-Many** (Pool) | Maps a private IP temporarily to the next free public IP from a pool of public IPs. | Enterprise networks owning a small block of public IPs. |
| **3. PAT (NAT Overload)** | **Many-to-1** (IP + Port) | Maps thousands of private IPs to **one single public IP** by tracking unique TCP/UDP port numbers. | Home Wi-Fi routers, offices, universities, and ISP Carrier-Grade NAT (CGNAT). |

### Why This Works & Why Not

- **Why NAT saved the IPv4 Internet:** IPv4 has only $2^{32} \approx 4.29\text{ billion}$ addresses total — far fewer than the ~20+ billion phones, laptops, and IoT devices alive today. By letting millions of homes and offices reuse `192.168.1.0/24` privately behind a single public IP via PAT, NAT prevented complete IPv4 collapse.
- **Why NAT is NOT a complete security firewall:** Although NAT hides internal IPs and drops unsolicited inbound traffic, it does **not** inspect packet payloads for malware, SQL injection, or malicious outbound downloads. You still need a real firewall and endpoint security.
- **Why NAT has drawbacks (and why IPv6 eliminates it):** NAT breaks end-to-end connectivity (making peer-to-peer gaming, VoIP, and hosting servers harder), adds CPU/memory overhead to routers, and complicates protocols that embed IP addresses inside payloads (like FTP or IPsec). **IPv6** provides $2^{128}$ addresses so every device can have a globally unique address without needing NAT!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Expand the acronym clearly:** **NAT = Network Address Translation**.
2. **Explain its core function:** Translates non-routable **private IP addresses** (`10.x.x.x`, `172.16–31.x.x`, `192.168.x.x`) into routable **public IP addresses** at the border router.
3. **Name and contrast all 3 types:** **Static NAT (1:1)**, **Dynamic NAT (pool)**, and **PAT / NAT Overload (Many:1 using ports)**.
4. **Sketch a tiny 2-row NAT translation table** and list 2 key benefits (IPv4 conservation + internal network hiding) and 1 limitation (breaks end-to-end transparency / peer-to-peer).

### High-Yield Exam Traps
1. **Forgetting PAT (Port Address Translation):** Almost all home and office routers actually run **PAT (NAT Overload)** — mentioning port numbers shows you know how 50 devices share *one* public IP simultaneously.
2. **Saying NAT Gives Devices Their Private IPs:** **Wrong!** **DHCP** assigns private IPs inside your LAN; **NAT** translates those private IPs to a public IP when traffic exits to the Internet.
3. **Claiming NAT Alone Replaces a Firewall:** NAT provides *address hiding*, not deep packet inspection or application-layer threat blocking.
