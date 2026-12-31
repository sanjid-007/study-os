---
id: bcs43-ict-2023-q5
title: Responsibilities and Services of an Internet Service Provider (ISP)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Internet Infrastructure & ISP Services
itemType: written
category: previous-year
difficulty: easy
examSlug: bcs-43-written-ict-2023
examInstitute: "43rd BCS (BPSC)"
examPost: "Written Exam (ICT)"
examYear: 2023
examAuthority: "BPSC"
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. An Internet Service Provider (ISP) is a licensed organization that connects individuals, homes, and businesses to the global Internet for a fee.\n2. Its core responsibilities include providing reliable physical/wireless connectivity, allocating IP addresses and DNS resolution, routing traffic to upstream backbones, ensuring security/uptime, and offering customer support.\n3. Many ISPs also deliver value-added services such as domain name registration, web hosting, corporate email, cloud storage, and dedicated leased lines."
memoryHook: "An ISP is your town's Highway On-Ramp & Utility Company: it lays the road to your driveway (connectivity), stamps your car's license plate (IP address), maintains road-sign maps (DNS), guards toll gates (security), and offers roadside repair (support)."
version: 1
tags:
  - isp
  - networking
  - internet
  - dns
  - web-hosting
  - bcs-43
  - bpsc
  - written
---

## Problem Statement

Describe the **responsibilities of an Internet Service Provider (ISP)**. *(Original prompt: ইন্টারনেট সার্ভিস প্রোভাইডার (ISP) এর দায়িত্ব বর্ণনা করুন।)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Why You Cannot Wire Your House Straight to a Power Dam:** Suppose you want electricity and clean running water at home. You do not dig a 200-kilometer trench yourself to connect your house straight to the national hydroelectric dam or the river reservoir — that would cost millions and be impossible to maintain. Instead, a licensed local utility company builds and maintains the regional poles, pipes, transformers, and meters, and plugs your home neatly into the national grid for a monthly bill.

**Scene 2 — Everything the Utility Company Actually Handles:** Once you sign up, that company does far more than just dangle a wire outside your window:
- **Building & Maintaining the Last Mile:** Runs dependable fiber or cables right to your door and repairs storm damage quickly.
- **Issuing Official Street Numbers & Directions:** Gives your house a unique registered address so deliveries reach your exact doorstep, and keeps a phonebook translating familiar names into exact addresses.
- **Connecting to National Highways:** Pays larger regional and international highway operators so your letters and packages can travel seamlessly to any country on Earth.
- **Guarding Against Floods & Intruders:** Monitors the lines around the clock to block bad traffic bursts, keep speeds steady, and stay within national safety laws.
- **Extra Convenience Services:** For businesses, it can also rent out secure locker rooms, storefront space, and official company mailboxes.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Local Utility Company linking homes to the national grid | **Internet Service Provider (ISP)** — licensed company providing Internet access. |
| Running cables/pipes to your house & fixing outages | **Last-Mile Connectivity & Maintenance** (FTTH fiber, DSL, cable, 4G/5G wireless). |
| Assigning your house a unique registered address | **IP Address Allocation** (dynamic via DHCP or static public IPv4/IPv6). |
| Phonebook translating familiar names into street numbers | **DNS (Domain Name System) Resolution** (converting `example.com` to an IP address). |
| Linking local streets to national and global highways | **Upstream Transit, Peering & Routing** (Tier-3 -> Tier-2 -> Tier-1 / IXP / IIG). |
| Storefront rental and official company mailboxes | **Value-Added Services** — **Web Hosting**, **Domain Registration**, **Email**, **Cloud Storage**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of an ISP

An **Internet Service Provider (ISP)** is an organization that provides individuals, households, educational institutions, and businesses with **access to the global Internet and related network services** in exchange for a subscription fee.

### Core Responsibilities of an ISP

1. **Providing Internet Connectivity (Access Infrastructure):**
   - Delivers physical or wireless Internet links to subscribers via **Fiber-to-the-Home (FTTH)**, **DSL/Broadband**, **Cable**, **Mobile Cellular (4G/5G)**, **Satellite**, or **Dedicated Leased Lines** for enterprises.
   - Maintains last-mile cables, routers, switches, and Points of Presence (PoPs) to uphold promised speed and uptime (**SLA — Service Level Agreement**).

2. **IP Address Allocation and Routing:**
   - Assigns each subscriber a valid **IP address** (typically dynamic IP via **DHCP** for home users, or **Static Public IPs** for servers and banks).
   - Routes customer packets efficiently through local **Internet Exchange Points (IXPs)** and international gateways (Tier-2/Tier-1 backbones) to reach any destination worldwide.

3. **DNS Resolution Services:**
   - Operates high-speed **recursive DNS servers** that translate human-readable domain names (like `bpsc.gov.bd`) into machine-routable IP addresses so websites load rapidly.

4. **Network Security, Filtering, and Regulatory Compliance:**
   - Protects its network and customers against **DDoS attacks**, spam, routing hijacks, and malicious traffic floods.
   - Complies with national telecom regulations (such as BTRC licensing, lawful traffic logging, and cyber-safety rules).

5. **Value-Added Internet Services:**
   - **Domain Name Registration:** Helps individuals and organizations register unique domain names (e.g., `.com`, `.org`, `.bd`).
   - **Web Hosting & Website Publishing:** Provides server space, uptime, and bandwidth so websites stay reachable 24/7 on the World Wide Web.
   - **Email & Cloud Storage Services:** Offers custom domain email accounts, cloud backup, and Virtual Private Network (VPN) / dedicated data links for corporate branches.

6. **Technical Support, Monitoring, and Billing:**
   - Runs a 24/7 **Network Operations Center (NOC)** and customer helpdesk to troubleshoot outages, replace faulty equipment, manage bandwidth plans, and handle billing transparently.

### The Three-Tier ISP Hierarchy (Quick Overview)

```text
  [ Tier-1 ISPs ]  (Global submarine fiber backbones; peer freely with each other)
         |
  [ Tier-2 ISPs ]  (National / regional networks; buy transit from Tier-1, peer at IXPs)
         |
  [ Tier-3 ISPs ]  (Local retail ISPs connecting homes, offices, and mobile users)
```

### Why This Works & Why Not

- **Why the ISP hierarchy works:** Aggregating thousands of home and office connections into local ISPs, regional networks, and global backbones keeps per-user costs affordable while letting any two devices on Earth exchange packets in milliseconds.
- **Why users cannot bypass ISPs directly:** Connecting straight to global backbone routers requires expensive BGP autonomous system numbers (ASNs), leased optical circuits, and peering agreements — all of which ISPs bundle into one simple monthly connection.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a clear 2-sentence **definition** of ISP (full form: *Internet Service Provider*).
2. Present **6 structured responsibilities** with clear sub-headings: Connectivity/Infrastructure, IP & Routing, DNS, Security & Compliance, Value-Added Services (**Web Hosting**, **Domain Registration**, **Email**, **Storage**), and Customer Support/SLA.
3. Briefly sketch the **3-tier ISP hierarchy** (Tier-1, Tier-2, Tier-3) to demonstrate strong networking mastery.

### High-Yield Exam Traps
- **Trap 1 — Describing an ISP as "only selling Wi-Fi":** Wi-Fi is just a local wireless technology inside your router; the ISP's true responsibility is **external routing, IP allocation, DNS, security, and backbone connectivity**.
- **Trap 2 — Mixing up Domain Registration and Web Hosting:** **Domain registration** reserves the unique website *name* (like a street address), while **web hosting** rents the server *space* where the website's files actually live — both are classic ISP value-added services.
