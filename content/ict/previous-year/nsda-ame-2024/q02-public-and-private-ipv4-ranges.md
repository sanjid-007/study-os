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
quickSummary: "RFC 1918 Private IPv4 blocks: Class A = 10.0.0.0 - 10.255.255.255 (/8), Class B = 172.16.0.0 - 172.31.255.255 (/12), Class C = 192.168.0.0 - 192.168.255.255 (/16).\nPublic IPv4 ranges cover the remaining routable addresses within Class A (1-126, excluding 10.x and loopback 127.x), Class B (128-191, excluding 172.16-31.x and APIPA 169.254.x), and Class C (192-223, excluding 192.168.x)."
memoryHook: "Private IPs are 10.x (Class A), 172.16-31.x (Class B), and 192.168.x (Class C) -- and NEVER put 127.x in Public Class A because 127 is reserved for Loopback!"
version: 1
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

## Real-Life Story Analogy

Think of an office building's phone system:
- **Public IPv4 Address** = The company's **official external phone number** registered globally by the telecom authority. No two companies on Earth can share the same external number at the same time.
- **Private IPv4 Address (RFC 1918)** = **Internal desk extensions** like `Ext. 101` or `Ext. 102`. Every office in Dhaka, London, and Tokyo can reuse `Ext. 101` indoors for free! Internal calls stay inside the building, and when an employee dials outside, the front-desk switchboard (**NAT**) translates their extension to the building's public number.

## Complete Public & Private IPv4 Table (RFC 1918 / IANA)

| Class | Full Classful First-Octet Range | **Private IPv4 Range (RFC 1918)** | **Public (Globally Routable) IPv4 Ranges** | Default Mask |
|---|---|---|---|---|
| **Class A** | `1` – `126` *(excl. `0` & `127`)* | `10.0.0.0` – `10.255.255.255` (`10.0.0.0/8`) | `1.0.0.0` – `9.255.255.255` and `11.0.0.0` – `126.255.255.255` | `255.0.0.0` (`/8`) |
| **Class B** | `128` – `191` | `172.16.0.0` – `172.31.255.255` (`172.16.0.0/12`) | `128.0.0.0` – `172.15.255.255` and `172.32.0.0` – `191.255.255.255` *(excl. APIPA `169.254.0.0/16`)* | `255.255.0.0` (`/16`) |
| **Class C** | `192` – `223` | `192.168.0.0` – `192.168.255.255` (`192.168.0.0/16`) | `192.0.0.0` – `192.167.255.255` and `192.169.0.0` – `223.255.255.255` | `255.255.255.0` (`/24`) |

### Visual Split of Each Class

```text
Class A:  [0: Reserved] | [1..9: Public] [10: PRIVATE] [11..126: Public] | [127: Loopback]
Class B:  [128..172.15: Public*] [172.16..172.31: PRIVATE] [172.32..191: Public]
          (*169.254.0.0/16 is Link-Local / APIPA)
Class C:  [192.0..192.167: Public] [192.168: PRIVATE] [192.169..223: Public]
Class D:  [224..239: Multicast]
Class E:  [240..255: Reserved / Experimental]
```

## Key Properties of Public vs. Private IPs

- **Public IPs** are globally unique, assigned by IANA / Regional Internet Registries (like APNIC in Asia-Pacific) via ISPs, and directly routable across the public Internet.
- **Private IPs** are free for anyone to reuse inside LANs (home Wi-Fi, offices, VPCs); Internet backbone routers drop packets carrying private source/destination IPs. Reaching the Internet requires **NAT (Network Address Translation)**.

## Written Exam Angle

- Always present a clean 3-row table showing **Class**, **Public IP Range** (explicitly splitting around the private block and ending Class A at `126.255.255.255`), and **Private IP Range** with CIDR notation (`/8`, `/12`, `/16`).
- Add a crisp 1-line note explaining why `0.0.0.0/8` (this network) and `127.0.0.0/8` (loopback) are excluded from public Class A.

## Exam-Ready MCQ Traps

1. **`127.0.0.1` Trap:** `127.x.x.x` is **NOT** a public Class A address -- it is reserved for local loopback! Class A usable public range ends at **`126.255.255.255`**.
2. **`172.32.0.1` vs. `172.16.0.1` Trap:** Class B private stops at **`172.31.255.255`** (a `/12`, i.e., 16 contiguous `/16` networks). Therefore `172.15.1.1` and `172.32.1.1` are **PUBLIC** IPs!
3. **`169.254.x.x` Trap:** `169.254.0.0/16` is **APIPA** (Automatic Private IP Addressing / link-local), self-assigned by an OS when DHCP fails -- also not globally routable.
