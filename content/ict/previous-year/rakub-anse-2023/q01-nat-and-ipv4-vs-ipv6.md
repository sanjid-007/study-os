---
id: rakub-anse-2023-q1
title: Network Address Translation (NAT) & Differences Between IPv4 and IPv6
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IP Addressing & NAT
category: previous-year
itemType: written
difficulty: easy
examSlug: rakub-anse-2023
examInstitute: RAKUB
examPost: Assistant Network System Engineer
examYear: 2023
examDate: "2023-11-03"
examAuthority: BIBM
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. NAT (Network Address Translation) lets many private devices inside a home or office share one public internet address by rewriting addresses at the router.\n2. IPv4 uses 32-bit dotted-decimal addresses (~4.3 billion total), needs NAT and DHCP, and has optional security; IPv6 uses 128-bit colon-hexadecimal addresses (~3.4 x 10^38 total), supports auto-configuration (SLAAC), and was built with IPsec in mind.\n3. IPv6 drops broadcast packets in favor of multicast/anycast and removes header checksums for faster routing."
memoryHook: "NAT is the office receptionist sharing one main phone number across 50 desk extensions; IPv4 is a 32-bit phonebook running out of numbers, while IPv6 is a 128-bit universe of addresses!"
tags:
  - nat
  - ipv4
  - ipv6
  - networking
  - rakub
  - bibm
  - written
---

## Problem Statement

Explain **NAT (Network Address Translation)**. Write down the differences between **IPv4** and **IPv6**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- One Main Phone Number for Fifty Office Desks:** Imagine Rahim runs a busy 50-person company. Buying 50 separate outside telephone lines from the phone company is expensive, and the city is running short of phone numbers anyway. Instead, the company buys just **one** outside phone number (`555-0199`) and puts a sharp receptionist named Nila at the front desk. Inside the office, every desk simply gets a short internal extension (`Ext 101`, `Ext 102`, ..., `Ext 150`).

When Rahim at `Ext 105` calls a supplier outside, Nila places the call using the company's single public number (`555-0199`) and jots down a quick note in her logbook: *"Call on line #4012 belongs to Ext 105."* When the supplier calls back on line `#4012`, Nila checks her logbook and forwards the call straight to Rahim's desk. Outsiders never even see the private desk numbers inside the building!

**Scene 2 -- Outgrowing the Old City Phonebook:** For decades, the whole world used short **4-part phone numbers** that could only create about 4.3 billion unique numbers. Once billions of phones, laptops, smart TVs, and factory sensors came online, those short numbers ran out—which is why receptionists like Nila became essential everywhere. To fix the shortage permanently, planners designed a brand-new **8-group mega phonebook** with so many possible numbers that every grain of sand on Earth could have millions of unique numbers, plus built-in self-numbering and cleaner, faster mail envelopes.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Front-desk receptionist Nila | **NAT Router** (translates private internal IP addresses into a public IP address and back). |
| Internal desk extensions (`Ext 101..150`) | **Private IPv4 Addresses** (RFC 1918 ranges like `192.168.x.x`, `10.x.x.x`, `172.16.x.x`–`172.31.x.x`). |
| Company's single outside phone number | **Public IP Address** (globally routable address assigned by the ISP). |
| Nila's logbook tracking line numbers | **NAT / PAT Translation Table** (maps `Private IP : Source Port` to `Public IP : Translated Port`). |
| Old 4-part phonebook (~4.3 billion numbers) | **IPv4** (32-bit address space, dotted decimal, e.g., `192.168.1.10`). |
| New 8-group mega phonebook | **IPv6** (128-bit address space, colon-separated hexadecimal, e.g., `2001:0db8::1`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: What Is NAT (Network Address Translation)?

**NAT** is a networking method performed by a router or firewall at the boundary between a private local network (LAN) and the public Internet. It modifies the IP address (and usually TCP/UDP port numbers) in packet headers as traffic passes through.

```text
Private LAN (192.168.1.0/24)         NAT Router (Public: 203.0.113.5)        Internet Server
+-----------------------+            +------------------------------+        +--------------+
| PC-A: 192.168.1.10    |---(1)----->| Translates src to            |---(2)->| 93.184.216.34|
| Src Port: 51000       |            | 203.0.113.5:40001            |        | Port: 443    |
|                       |<--(4)------| Looks up port 40001 -> PC-A  |<--(3)--|              |
+-----------------------+            +------------------------------+        +--------------+
```

**Three Main Types of NAT:**
1. **Static NAT:** Fixed 1-to-1 mapping between one private IP and one public IP (often used for internal web/mail servers that must be reachable from outside).
2. **Dynamic NAT:** Maps private IPs dynamically to a pool of available public IPs on a first-come, first-served basis.
3. **PAT (Port Address Translation / NAT Overload):** Maps *many* private IPs to a *single* public IP by assigning each connection a unique source port number. This is what almost every home Wi-Fi router and office gateway uses.

**Key Benefits of NAT:** Conserves scarce IPv4 public addresses, adds a basic layer of privacy by hiding internal network topology, and lets organizations switch ISPs without renumbering internal devices.

### Part B: Differences Between IPv4 and IPv6

| Feature | IPv4 | IPv6 |
|---|---|---|
| **Address Length** | $32\text{ bits}$ ($4\text{ bytes}$) | $128\text{ bits}$ ($16\text{ bytes}$) |
| **Address Space** | $2^{32} \approx 4.29 \times 10^9$ (~4.3 billion) | $2^{128} \approx 3.4 \times 10^{38}$ (virtually inexhaustible) |
| **Notation / Format** | Dotted decimal (4 octets), e.g., `192.168.10.1` | Colon-separated hexadecimal (8 groups of 16 bits), e.g., `2001:0db8:85a3::8a2e:0370:7334` |
| **Header Size** | Variable: $20\text{ to }60\text{ bytes}$ (includes options) | Fixed base header: $40\text{ bytes}$ (extra features via extension headers) |
| **Header Checksum** | Present (recomputed at every router hop) | Removed (relies on Link Layer & Transport Layer checksums for faster routing) |
| **Fragmentation** | Performed by both sender and intermediate routers | Performed **only by the sender** (using Path MTU Discovery) |
| **Addressing Modes** | Unicast, Broadcast, Multicast | Unicast, Multicast, Anycast (**no Broadcast**) |
| **Configuration** | Manual or DHCP | Manual, DHCPv6, or **SLAAC** (Stateless Address Autoconfiguration) |
| **Security (IPsec)** | Optional add-on | Designed with IPsec support from the start |
| **Need for NAT** | Essential due to address exhaustion | Generally unnecessary (every device can have a globally unique address) |

### Why This Works & Why Not

- **Why PAT works for dozens of devices simultaneously:** Even though every device shares the same public IP `203.0.113.5`, TCP/UDP gives 65,535 possible port numbers, so each outbound connection gets a unique `(Public IP, Port)` pair that uniquely identifies the internal sender when the reply comes back.
- **Why NAT is NOT a complete security firewall:** NAT blocks unsolicited inbound connections only as a side effect of having no matching table entry—it does not inspect payloads for malware or stop malicious outbound traffic.
- **Why IPv6 removed the header checksum and router fragmentation:** Recomputing checksums and slicing packets at every hop slowed down high-speed backbone routers. Shifting fragmentation to the sender and error-checking to Layer 2/4 makes IPv6 packet forwarding much simpler and faster.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **NAT** cleanly and sketch the 3-box `Private LAN -> NAT Router -> Public Internet` flow.
2. Briefly list the 3 NAT types (**Static**, **Dynamic**, **PAT/Overload**).
3. Draw a clean **7–8 row comparison table** for **IPv4 vs IPv6** covering bit size ($32$ vs $128$), total addresses ($2^{32}$ vs $2^{128}$), format (dotted decimal vs colon hex), header size ($20\text{–}60\text{ B}$ vs fixed $40\text{ B}$), broadcast vs anycast, fragmentation, checksum, and auto-configuration (SLAAC).

### High-Yield Exam Traps
1. **Saying IPv6 supports Broadcast:** Wrong! IPv6 **eliminated broadcast** completely and uses **multicast** (e.g., all-nodes multicast `ff02::1`) instead.
2. **Writing "IPv4 header is always 20 bytes":** Only when there are no options; IPv4 headers range from **20 to 60 bytes**, whereas the IPv6 base header is **fixed at 40 bytes**.
3. **Confusing NAT with a VPN:** NAT translates IP addresses at the gateway; it does **not** encrypt your traffic like a VPN does.
