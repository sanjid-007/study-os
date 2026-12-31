---
id: breb-2023-q3
title: Private IPv4 Address Ranges (Class A, B, C) and Maximum Hosts per Class
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Networking
topic: IPv4 Private Addressing & Classes
itemType: written
category: previous-year
examSlug: breb-ap-2023
examInstitute: BREB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-18"
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. RFC 1918 reserves three Private IPv4 ranges for internal LANs (non-routable on the public Internet; translated via NAT): Class A = 10.0.0.0 - 10.255.255.255 (/8), Class B = 172.16.0.0 - 172.31.255.255 (/12), Class C = 192.168.0.0 - 192.168.255.255 (/16).\n2. Maximum usable hosts PER classful network (2^h - 2): Class A = 2^24 - 2 = 16,777,214; Class B = 2^16 - 2 = 65,534 (across 16 Class B networks); Class C = 2^8 - 2 = 254 (across 256 Class C networks).\n3. Remember the exact numbers: 10.x (1 network), 172.16-31.x (16 networks), 192.168.x (256 networks)!"
memoryHook: "Home routers love 192.168 (254 hosts per room), mid-size offices love 172.16-to-31 (65,534 hosts per building), and giant campuses love 10.0.0.0 (16.7 million hosts in one mega-city)!"
version: 1
tags:
  - networking
  - ipv4
  - private-ip
  - rfc1918
  - classful-addressing
  - breb
  - written
---

## Problem Statement

What are the **private IPv4 address ranges** for **Class A**, **Class B**, and **Class C**, along with the **maximum number of usable hosts** for each class?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Phone Extensions Inside Offices vs. Public Phone Numbers:** Imagine every office building in Bangladesh needed a separate public phone number for every single desk phone—we would run out of phone numbers overnight! Instead, telecom regulators set aside special **internal extension numbers** (like `Ext. 101, 102, 103`) that **every** home, school, and company is free to reuse privately inside its own building.
- My house can use `Ext. 101` for my laptop AND your house can ALSO use `Ext. 101` for your phone—zero conflict, because those private numbers never go directly onto the public street! Whenever anyone calls outside, the building's front-desk receptionist translates their internal extension into the building's single public phone number.

**Scene 2 -- Three Sizes of Private Extension Blocks:** To fit every size of organization, Internet engineers reserved three standard private address pools:
1. **Giant Mega-Campus Pool (Class A):** Starts with `10.` — one gigantic pool with **16,777,214** usable device slots!
2. **Medium Enterprise Pool (Class B):** Runs from `172.16.` through `172.31.` (`16` separate medium networks) — each standard network holds **65,534** usable devices!
3. **Home & Small Office Pool (Class C):** Starts with `192.168.` (`256` separate small networks) — each standard network holds **254** usable devices! (That is why almost every home Wi-Fi router gives your phone `192.168.0.x` or `192.168.1.x`!)

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Internal building extensions reused safely by millions of offices | **Private IPv4 Addresses (RFC 1918)** — free internal addresses not directly routable on the public Internet. |
| Front-desk receptionist swapping internal extensions to 1 public number | **NAT (Network Address Translation)** — lets thousands of private LAN devices share public IPv4 address(es). |
| Giant, Medium, and Small extension pools | **Class A (`10.0.0.0/8`)**, **Class B (`172.16.0.0/12`)**, and **Class C (`192.168.0.0/16`)** private blocks. |
| Removing 2 reserved slots from every network (`2^h - 2`) | **Usable Host Formula** — excludes the **Network ID** (all host bits `0`) and **Broadcast Address** (all host bits `1`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Private IPv4 Ranges & Host Counts (RFC 1918)

| Class | Private IPv4 Address Range | RFC 1918 CIDR Block | Default Classful Mask | Host Bits per Network ($h$) | Max Usable Hosts **per Classful Network** ($2^h - 2$) | Number of Classful Networks in Range |
|---|---|---|---|---|---|---|
| **Class A** | `10.0.0.0` – `10.255.255.255` | `10.0.0.0/8` | `255.0.0.0` (`/8`) | $24$ | $2^{24} - 2 = \mathbf{16,777,214}$ | $1$ (`10.0.0.0/8`) |
| **Class B** | `172.16.0.0` – `172.31.255.255` | `172.16.0.0/12` | `255.255.0.0` (`/16`) | $16$ | $2^{16} - 2 = \mathbf{65,534}$ | $16$ (`172.16/16` .. `172.31/16`) |
| **Class C** | `192.168.0.0` – `192.168.255.255` | `192.168.0.0/16` | `255.255.255.0` (`/24`) | $8$ | $2^8 - 2 = \mathbf{254}$ | $256$ (`192.168.0/24` .. `192.168.255/24`) |

### Clarifying "Per Network" vs. "Entire RFC 1918 Block"

- **Class A:** Has $1$ network (`10.0.0.0/8`) $\implies 2^{24} - 2 = 16,777,214$ usable hosts (total $16,777,216$ IP addresses).
- **Class B:**
  - **Per Class B (`/16`) network:** $2^{16} - 2 = \mathbf{65,534}$ usable hosts.
  - **Entire `/12` private block combined:** $16$ networks $\times 65,536 = 1,048,576$ total IPs ($2^{20} - 2 = 1,048,574$ if treated as one supernet).
- **Class C:**
  - **Per Class C (`/24`) network:** $2^8 - 2 = \mathbf{254}$ usable hosts.
  - **Entire `/16` private block combined:** $256$ networks $\times 256 = 65,536$ total IPs ($2^{16} - 2 = 65,534$ if treated as one supernet).

### Why This Works & Why Not

- **Why Private IPs solved IPv4 exhaustion (together with NAT):** IPv4 has only $2^{32} \approx 4.29$ billion total addresses—far fewer than the 20+ billion phones, laptops, and IoT devices alive today! Allowing every home and business to reuse `192.168.x.x` and `10.x.x.x` behind NAT stretched IPv4's lifespan by decades.
- **Why ISP backbone routers drop packets carrying Private IPs:** Since millions of different homes all use `192.168.1.10`, an Internet router would have no idea *which* home to send a reply back to! Therefore private IPs only work inside local/private networks (or over encrypted VPN tunnels).
- **Why `172.32.0.1` is PUBLIC, NOT Private:** Class B private stops strictly at **`172.31.255.255`** (binary `10101100.0001xxxx`, i.e., `16` to `31`)! Anything outside `172.16`–`172.31` (like `172.15.x.x` or `172.32.x.x`) is a **public** IP address!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present a clean 3-row table for **Class A**, **Class B**, and **Class C** showing:
   - Exact start-to-end range (`10.0.0.0–10.255.255.255`, `172.16.0.0–172.31.255.255`, `192.168.0.0–192.168.255.255`),
   - CIDR block (`/8`, `/12`, `/16`),
   - Host-count formula & exact answer per network ($2^{24}-2 = 16,777,214$; $2^{16}-2 = 65,534$; $2^8-2 = 254$).
2. Add 1 line mentioning **RFC 1918** and **NAT** for public Internet access.

### High-Yield Exam Traps
1. **Misremembering Class B's Upper Bound (`172.31`, NOT `172.32` or `172.64`):** `16` networks starting at `16` end at $16 + 16 - 1 = \mathbf{31}$ (`172.16.0.0` to `172.31.255.255`)!
2. **Confusing `192.168.0.0/16` with `192.168.1.0/24`:** The full Class C private range covers ALL `256` networks from `192.168.0.0` to `192.168.255.255`, NOT just `192.168.1.x`!
3. **Forgetting to Subtract 2 (`2^h - 2`):** Writing `256`, `65,536`, or `16,777,216` gives total addresses, NOT maximum usable **hosts** (`254`, `65,534`, `16,777,214`).
