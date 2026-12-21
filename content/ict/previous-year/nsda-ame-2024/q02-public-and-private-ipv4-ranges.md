---
id: nsda-2024-q2
title: Public and Private IPv4 Address Ranges (Class A, Class B, Class C)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Classful & Private Addressing
itemType: written
category: previous-year
examSlug: nsda-ame-2024
examInstitute: NSDA
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-05-11"
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "1. Private IPv4 ranges (RFC 1918): Class A = 10.0.0.0 - 10.255.255.255 (/8), Class B = 172.16.0.0 - 172.31.255.255 (/12), Class C = 192.168.0.0 - 192.168.255.255 (/16).\n2. Public IPv4 ranges cover the remaining routable addresses: Class A (1-9 & 11-126), Class B (128-172.15 & 172.32-191, excluding APIPA 169.254.x.x), Class C (192.0-192.167 & 192.169-223).\n3. Never place 0.x.x.x (reserved) or 127.x.x.x (loopback) inside Public Class A."
memoryHook: "Public addresses are unique global street phone numbers, while Private blocks (10.x, 172.16-31.x, 192.168.x) are reusable indoor desk extensions -- and 127.x is your phone's own echo-test line!"
version: 2
tags:
  - ipv4
  - private-ip
  - public-ip
  - rfc-1918
  - networking
  - nsda
  - written
---

## Problem Statement

Write down the **Public** and **Private** IPv4 address ranges for **Class A**, **Class B**, and **Class C**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Running Out of Global Phone Numbers.**
Imagine a world telecom authority that issues official external phone numbers to every business on Earth. To keep directories neat, it divides phone numbers into three size tiers: giant national organizations, mid-sized regional companies, and small neighborhood shops. Because every external number must be unique across the whole planet, the authority quickly realizes a crisis is coming — if every single desk inside every office, school, and home gets its own worldwide number, the global directory will run completely dry!

**Scene 2: The Brilliant Indoor Extension Rule.**
To solve the shortage, the authority carves out **one special reserved indoor block inside each of the three size tiers**. Any mega-campus, mid-sized office, or family home is free to hand out those indoor desk extension numbers inside its own walls for free, without asking permission! An office in Dhaka, a clinic in London, and a bakery in Tokyo can all use `Extension 101` indoors at the exact same time with zero conflict.

**Scene 3: Crossing the Front-Desk Switchboard.**
Indoor extensions never work on public telephone lines — if someone dials an indoor extension from the public street telephone lines, city switchboards drop the call immediately because millions of buildings share that same number. Whenever an employee inside the building wants to call an outside customer, the call passes through the building's front-desk switchboard, which temporarily swaps the indoor desk number for the building's single globally unique street number.

**Scene 4: Two Special Reserved Lines Nobody Can Buy.**
Finally, the telecom authority sets aside a few special utility lines that are neither public street numbers nor ordinary indoor extensions: one special self-check line that simply echoes your own voice back into your own handset to test if your phone works, and an emergency temporary sticker number that a new desk phone picks for itself if the office receptionist is unavailable.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Three size tiers (giant, mid-sized, small) | **IPv4 Address Classes (Class A, Class B, Class C)** — traditional unicast classes with default masks `/8`, `/16`, and `/24` |
| Globally unique external phone numbers | **Public IPv4 Addresses** — globally unique, assigned by IANA / RIRs (e.g., APNIC) via ISPs, and directly routable across the Internet |
| Free reusable indoor extension blocks (one per tier) | **Private IPv4 Addresses (RFC 1918)** — `10.0.0.0/8` (Class A), `172.16.0.0/12` (Class B), and `192.168.0.0/16` (Class C) |
| City switches dropping indoor extension calls | **Non-Routable on Public Internet** — ISP backbone routers drop packets carrying RFC 1918 source/destination addresses |
| Front-desk switchboard translating indoor <-> external numbers | **NAT (Network Address Translation)** — router maps many private LAN IPs onto one or more public IPv4 addresses |
| Self-check voice echo line | **Loopback Range (`127.0.0.0/8`, e.g., `127.0.0.1`)** — excluded from Public Class A; tests the local device's own TCP/IP stack |
| Emergency self-picked sticker when receptionist is away | **APIPA / Link-Local (`169.254.0.0/16`)** — auto-assigned inside Class B space when a DHCP server is unreachable; not globally routable |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Public & Private IPv4 Ranges Table (Class A, B, C)

| Class | Leading Bits | Full First-Octet Range | **Private IPv4 Range (RFC 1918)** | **Public (Globally Routable) IPv4 Ranges** | Default Mask |
|---|---|---|---|---|---|
| **Class A** | `0...` | `1` – `126` *(excl. `0` & `127`)* | `10.0.0.0` – `10.255.255.255` (`10.0.0.0/8`) | `1.0.0.0` – `9.255.255.255` and `11.0.0.0` – `126.255.255.255` | `255.0.0.0` (`/8`) |
| **Class B** | `10...` | `128` – `191` | `172.16.0.0` – `172.31.255.255` (`172.16.0.0/12`) | `128.0.0.0` – `172.15.255.255` and `172.32.0.0` – `191.255.255.255` *(excl. `169.254.0.0/16`)* | `255.255.0.0` (`/16`) |
| **Class C** | `110...` | `192` – `223` | `192.168.0.0` – `192.168.255.255` (`192.168.0.0/16`) | `192.0.0.0` – `192.167.255.255` and `192.169.0.0` – `223.255.255.255` | `255.255.255.0` (`/24`) |

### Visual Address-Space Map

```text
Class A (0xxxxxxx):
  [0.x: Reserved] [1..9: Public] [10.x: PRIVATE (/8)] [11..126: Public] [127.x: Loopback]

Class B (10xxxxxx):
  [128.0..172.15: Public*] [172.16..172.31: PRIVATE (/12)] [172.32..191.255: Public]
  (*Excludes 169.254.0.0/16 Link-Local / APIPA)

Class C (110xxxxx):
  [192.0..192.167: Public] [192.168.x: PRIVATE (/16)] [192.169..223.255: Public]

Non-Unicast Classes (Not assigned as host Public/Private IPs):
  Class D (1110xxxx): 224.0.0.0 - 239.255.255.255  -> Multicast
  Class E (1111xxxx): 240.0.0.0 - 255.255.255.255  -> Experimental / Reserved
```

### Capacity Check (Why Each Private Block Has Its Exact Prefix)

- **Class A Private (`10.0.0.0/8`):** $1$ Class A network $\rightarrow 2^{24} = 16{,}777{,}216$ total addresses (ideal for large enterprises and cloud VPCs).
- **Class B Private (`172.16.0.0/12`):** $16$ contiguous Class B networks (`172.16` through `172.31`) $\rightarrow 2^{20} = 1{,}048{,}576$ total addresses.
  - Binary proof of `/12`: `172` = `10101100` (8 bits), and `16` (`00010000`) through `31` (`00011111`) share the exact top 4 bits `0001` ($8 + 4 = 12$ fixed bits!).
- **Class C Private (`192.168.0.0/16`):** $256$ contiguous Class C networks (`192.168.0` through `192.168.255`) $\rightarrow 2^{16} = 65{,}536$ total addresses (ubiquitous in home Wi-Fi routers).

### Why This Works & Why Not

- **Why Private Addressing + NAT Saved IPv4:** IPv4 only offers $2^{32} \approx 4.29 \text{ billion}$ total addresses — far fewer than the tens of billions of phones, laptops, and IoT devices alive today. Reusing RFC 1918 private addresses behind NAT delayed IPv4 exhaustion by decades while also adding a layer of internal topology hiding.
- **Why Not Allow `127.0.0.0/8` or `0.0.0.0/8` in Public Class A:** `0.0.0.0/8` represents "this host on this network" (e.g., DHCP startup / default route), and `127.0.0.0/8` is hardwired inside every OS kernel as the **loopback interface** — traffic to any `127.x.x.x` address never leaves the machine's NIC.
- **Why Not Route Private IPs Directly Over the Internet:** Because millions of independent LANs simultaneously use `192.168.1.10`. An Internet backbone router would have no unambiguous destination to forward a reply packet to!

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Draw a clean 3-row table** with columns: `Class`, `Public IPv4 Ranges`, `Private IPv4 Range (RFC 1918)`, and `CIDR / Default Mask`.
2. **Split every Public range around its Private block** cleanly (e.g., Class A: `1.0.0.0–9.255.255.255` and `11.0.0.0–126.255.255.255`).
3. **Add a concise 2-line footnote** explicitly stating that `0.0.0.0/8` (reserved), `127.0.0.0/8` (loopback), and `169.254.0.0/16` (APIPA) are excluded from globally routable public IPs, and that private IPs reach the Internet via **NAT**.

### High-Yield Exam Traps
1. **`127.x.x.x` in Class A Trap:** Writing Class A public range as ending at `127.255.255.255` is wrong — `127.0.0.0/8` is **Loopback**! Public Class A stops strictly at **`126.255.255.255`**.
2. **`172.32.x.x` vs. `172.31.x.x` Boundary Trap:** Class B Private runs from `172.16.0.0` to **`172.31.255.255`** (`/12`), NOT `172.32` and NOT `172.16` alone. Both `172.15.5.1` and `172.32.5.1` are **Public** IPv4 addresses!
3. **`169.254.x.x` APIPA Trap:** If an MCQ asks whether `169.254.10.5` is a Public Class B IP, the answer is **No** — it is **Link-Local / APIPA**, auto-configured when DHCP fails.
