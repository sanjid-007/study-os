---
id: sj-officer-it-2023-q6
title: TCP vs UDP, Cat5 vs Cat6 Ethernet Cables & FAT32 vs exFAT vs NTFS File Systems
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Transport Protocols, Ethernet Cabling & Storage File Systems
category: previous-year
itemType: written
difficulty: medium
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. TCP is connection-oriented and reliable (3-way handshake, ACKs, retransmission, ordering -- e.g., HTTP, Banking); UDP is connectionless and ultra-fast with low overhead (best-effort -- e.g., VoIP, DNS, live streaming).\n2. Cat5 supports up to 100 Mbps at 100 MHz (looser twists); Cat6 supports 1 Gbps up to 100 m and 10 Gbps up to 55 m at 250 MHz with tighter twists and an internal spline that slashes crosstalk.\n3. FAT32 has a strict 4 GB max file size (universal compatibility); exFAT removes the 4 GB cap for flash drives/SD cards across OSes; NTFS adds journaling, permissions, encryption, and compression for Windows system drives."
memoryHook: "TCP = signed courier vs UDP = fast postcard; Cat6 = tighter highway with divider wall; FAT32 (4 GB cap) -> exFAT (big USBs) -> NTFS (locked Windows vault)."
tags:
  - tcp-vs-udp
  - cat5-vs-cat6
  - fat32
  - exfat
  - ntfs
  - networking
  - operating-systems
  - sonali-janata-bank
  - written
---

## Problem Statement

1. Differentiate between **TCP** and **UDP**.
2. Distinguish between **Cat5** and **Cat6** cables.
3. Differentiate among **exFAT**, **FAT32**, and **NTFS**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine running a busy media studio that handles three everyday chores — mailing parcels, wiring rooms, and saving giant video files onto drives:

**Part A: Registered Courier vs. Postcards in the Wind (TCP vs. UDP)**
- **Registered Courier (TCP):** When sending a 20-page bank contract, you call the receiver first (*"Are you ready?"*), number every page `1..20`, ask for a signed receipt for each page, resend any page lost in the rain, and slow down if the receiver's inbox gets full. It takes a tiny bit more time, yet **every single word arrives complete and in exact order**!
- **Fast Postcards (UDP):** When shouting live cricket commentary over a loudspeaker, you do NOT pause the match to ask everyone *"Did you hear word #14?"* By the time you re-shouted an old word, the next ball is already bowled! Sending fast with zero receipt paperwork keeps the live voice smooth and instant!

**Part B: Old Two-Lane Road vs. Modern Divided Expressway (Cat5 vs. Cat6)**
- **Old Two-Lane Road (Cat5):** Works fine for modest traffic (up to 100 cars per minute), but cars sit close enough that headlights from one lane easily dazzle drivers in the next lane.
- **Modern Divided Expressway (Cat6):** Built with tighter engineering AND a **solid central plastic divider** separating the lanes so adjacent traffic cannot interfere with each other — carrying **10x to 100x more traffic** smoothly!

**Part C: Three Ways to Organize a Filing Cabinet (FAT32 vs. exFAT vs. NTFS)**
- **Old Universal Folder System (FAT32):** Literally every office in the world (Windows, Mac, Linux, TVs, game consoles) knows how to open it! The catch? **No single binder is allowed to weigh more than 4 GB** — try putting a 6 GB HD movie inside and it refuses!
- **Modern Travel Suitcase System (exFAT):** Built specifically for portable flash drives and camera cards. It throws away the tiny 4 GB binder limit so huge 50 GB videos fit effortlessly, while still opening smoothly on both Windows and Mac — though it keeps things lightweight with no heavy security locks.
- **High-Security Office Vault System (NTFS):** Built for permanent Windows computer hard drives. It handles massive files, keeps an **automatic crash-recovery diary** so power cuts don't ruin files, supports per-user **security locks**, built-in **encryption**, and **file compression** — though Apple Macs can only read it natively without extra software.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Registered courier with call, numbering & receipts** | **TCP (Transmission Control Protocol)** -- Connection-oriented, reliable L4 protocol with 3-way handshake, ACKs, ordering, flow & congestion control. |
| **Fast live commentary with zero receipt delay** | **UDP (User Datagram Protocol)** -- Connectionless, best-effort, low-latency L4 protocol with tiny 8-byte header. |
| **Old road vs wider expressway with plastic divider** | **Cat5 (100 Mbps, 100 MHz) vs Cat6 (1 Gbps@100m / 10 Gbps@55m, 250 MHz + Spline)** -- Twisted-pair Ethernet standards differing in bandwidth, twist rate, and crosstalk suppression. |
| **Universal folder capped at 4 GB per file** | **FAT32 (File Allocation Table 32)** -- Legacy cross-platform file system with a hard 4 GB single-file limit. |
| **Lightweight big-file travel drive system** | **exFAT (Extended FAT)** -- Modern flash-friendly file system supporting huge files across Windows, macOS, and Linux. |
| **High-security vault with crash diary & locks** | **NTFS (New Technology File System)** -- Windows journaling file system with ACL permissions, EFS encryption, compression, and quotas. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: TCP vs. UDP

| Feature | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
|---|---|---|
| **Connection Model** | **Connection-oriented** (3-way handshake: `SYN -> SYN-ACK -> ACK`) | **Connectionless** (sends datagrams immediately without handshake) |
| **Reliability** | **Reliable** -- guarantees delivery via ACKs and retransmission | **Unreliable / Best-effort** -- no ACKs or automatic retransmission |
| **Ordering** | Guarantees exact byte-stream order using sequence numbers | No ordering guarantee; datagrams may arrive out of order |
| **Flow & Congestion Control** | Yes (sliding window + slow start / congestion avoidance) | None |
| **Header Size** | **20–60 bytes** (heavier overhead) | **8 bytes** (ultra-lightweight) |
| **Speed & Latency** | Slower (higher latency due to handshakes & retransmissions) | **Faster** (minimal latency) |
| **Data Unit** | Byte stream / **Segment** | Independent **Datagram** |
| **Common Protocols / Uses** | HTTP/HTTPS, FTP, SMTP, SSH, Online Banking | DNS, DHCP, VoIP, Live Video Streaming, Online Gaming, SNMP |

### Part 2: Cat5 vs. Cat6 Ethernet Cables

| Feature | Cat5 (Category 5) | Cat6 (Category 6) |
|---|---|---|
| **Maximum Data Rate** | Up to **100 Mbps** (100BASE-TX) *(Cat5e reaches 1 Gbps)* | **1 Gbps** up to 100 m; **10 Gbps** (10GBASE-T) up to **55 meters** |
| **Operating Frequency (Bandwidth)** | **100 MHz** | **250 MHz** (2.5x higher frequency capacity) |
| **Maximum Standard Length** | 100 meters | 100 meters (at 1 Gbps); 55 meters (at 10 Gbps) |
| **Crosstalk Protection** | Looser pair twists; higher crosstalk (NEXT/FEXT) | **Tighter twists + internal plastic spline (separator)** drastically reduces crosstalk |
| **Physical Build & Cost** | Thinner, older standard, cheaper (largely obsolete) | Slightly thicker/stiffer due to spline, moderately higher cost |
| **Ideal Usage** | Legacy home/small office Fast Ethernet | Modern enterprise LANs, data centers, Gigabit/10G uplinks |

### Part 3: FAT32 vs. exFAT vs. NTFS File Systems

| Feature | FAT32 | exFAT | NTFS |
|---|---|---|---|
| **Introduced With** | Windows 95 OSR2 (1996) | Windows CE 6.0 / XP Update / Vista SP1 (2006) | Windows NT 3.1 (1993; standard from Windows XP onward) |
| **Max Single File Size** | **4 GB** (4 GB minus 1 byte) | **16 EB** (practically unlimited) | Very large (**16 TB to 8 PB** depending on OS/cluster size) |
| **Max Partition / Volume Size** | **2 TB** (standard 512-byte sectors; Windows GUI caps format at 32 GB) | **128 PB** | Up to **8 PB** (modern Windows) |
| **Journaling (Crash Recovery)** | No | No | **Yes** (protects metadata from sudden power loss) |
| **Security & Advanced Features** | None | None | **ACL file permissions, EFS encryption, compression, disk quotas, VSS shadow copies** |
| **OS Compatibility** | **Universal** (Windows, macOS, Linux, smart TVs, consoles) | **Wide** (Windows, macOS, modern Linux natively) | Full read/write on Windows & Linux; **read-only natively on macOS** |
| **Best Use Case** | Small legacy USB drives, EFI boot partitions, wide-device sharing | **USB flash drives, SDXC cards, external drives shared across Windows & Mac** | **Internal Windows OS system drives & enterprise Windows file servers** |

### Why This Works & Why Not

- **Why NOT use NTFS on an SD card for a MacBook & camera?** Cameras and macOS cannot natively write to NTFS, and NTFS's journaling writes add extra flash-wear cycles — making **exFAT** the ideal flash-storage standard!
- **Why NOT use UDP for bank fund transfers?** Losing a single packet without retransmission or reordering could corrupt a financial request; TCP guarantees reliable, ordered delivery.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Part 1 — TCP vs UDP Table (3.5 marks):** 6 clean rows (Connection, Reliability, Ordering, Header Size 20B vs 8B, Speed, Examples).
2. **Part 2 — Cat5 vs Cat6 Table (3 marks):** Highlight **100 Mbps vs 1/10 Gbps**, **100 MHz vs 250 MHz**, **55 m limit for 10 Gbps on Cat6**, and **tighter twists + internal plastic spline** reducing crosstalk.
3. **Part 3 — FAT32 vs exFAT vs NTFS Table (3.5 marks):** Highlight **4 GB file cap** (FAT32), **flash/cross-platform unlimited file size** (exFAT), and **Journaling + ACL permissions + EFS encryption** (NTFS).

### Common Exam Traps
- **Trap 1 (Cat6 10 Gbps Distance):** Saying Cat6 supports 10 Gbps at 100 meters! Standard **Cat6** supports 10 Gbps only up to **55 meters** (you need **Cat6A** at 500 MHz for 10 Gbps at full 100 meters!).
- **Trap 2 (FAT32 4 GB File Limit vs Partition Limit):** Never confuse the **4 GB max single-file size** with the partition limit (**2 TB** with standard 512-byte sectors; Windows built-in format dialog limits creation to 32 GB).
- **Trap 3 (Header Sizes of TCP & UDP):** Classic quick-check fact: minimum TCP header = **20 bytes**, UDP header = **8 bytes**.
