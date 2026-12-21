---
id: pgcb-2024-q4
title: Demilitarized Zone (DMZ) vs. Security Sandbox in Security Testing
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Network Perimeter & Malware Isolation
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "A DMZ (Demilitarized Zone) is a perimeter buffer subnetwork placed between the untrusted public Internet and a company's trusted internal LAN to isolate public-facing servers (Web, Mail, DNS).\nA Sandbox is an isolated execution environment (VM/container/restricted OS) where untrusted code or suspected malware is safely run and observed without risking the host OS or production network."
memoryHook: "DMZ is a bank's glass reception lobby protecting the inner vault from public visitors; a Sandbox is a bomb-disposal blast box where you safely detonate a suspicious parcel!"
version: 1
tags:
  - dmz
  - sandbox
  - network-security
  - malware-analysis
  - cybersecurity
  - pgcb
  - buet
  - written
---

## Problem Statement

What are a **Demilitarized Zone (DMZ)** and a **Sandbox** in security testing and cybersecurity? Explain their purposes and differences.

## Real-Life Story Analogy

Picture security at a high-security bank headquarters:
- **DMZ (The Public Reception Lobby):** External customers MUST enter the bank to use ATMs or visit tellers (`Web / Mail / DNS servers`), so you cannot lock the outer front door completely. Instead, you build a reinforced **glass lobby** with a guard at the street entrance (**External Firewall**) and a second armored steel door leading to the private employee vaults (**Internal Firewall**). Even if a robber breaks into the reception lobby, they are still locked completely outside the internal bank vault (**LAN**)!
- **Sandbox (The Bomb-Disposal Test Chamber):** When a mysterious ticking parcel (**suspicious executable or untrusted plugin**) arrives, you NEVER open it on the CEO's desk! You place it inside a thick steel blast box with cameras (**Sandbox**) -- if it explodes (encrypts files or calls attacker C2 servers), you inspect every move safely and simply throw away the box with zero damage to the building!

## 1. Demilitarized Zone (DMZ)

A **Demilitarized Zone (DMZ)** (also called a **Perimeter Network**) is a physical or logical buffer subnetwork sitting between an untrusted external network (the Internet) and an organization's trusted private internal network (LAN).

```text
   [ Untrusted Internet ]
             |
             v
   +--------------------+
   | External Firewall  |  (Allows ONLY public ports: 80, 443, 25, 53)
   +---------+----------+
             |
             v
   +------------------------------------------+
   |       DMZ (Perimeter Subnetwork)         |
   |  [ Web Server ] [ Mail Relay ] [ DNS ]   |
   +---------+--------------------------------+
             |
             v
   +--------------------+
   | Internal Firewall  |  (Blocks DMZ -> LAN initiation!)
   +---------+----------+
             |
             v
   +------------------------------------------+
   |  Trusted Internal LAN (DB, HR, Finance)  |
   +------------------------------------------+
```

- **Primary Goal:** Expose public-facing services safely while enforcing **Defense-in-Depth**. If a hacker compromises the public web server inside the DMZ, strict internal firewall rules block lateral movement into the corporate database or employee workstations.

## 2. Security Sandbox

A **Sandbox** is a tightly controlled, isolated runtime execution environment (built with virtual machines, containers, or OS namespaces/hypervisors) used to run, detonate, and monitor untrusted software, email attachments, browser tabs, or test builds safely.

- **Primary Goal:** Let security analysts and automated defenses observe **behavioral activity** (file edits, registry tampering, unauthorized outbound sockets) of suspicious or untested code **without exposing the host OS, user data, or production network** to harm.
- **Everyday Examples:** Malware detonation labs (e.g., Cuckoo Sandbox), Chrome/Firefox per-tab browser sandboxing, Android/iOS app sandboxing, and payment-gateway testing sandboxes.

## Side-by-Side Comparison

| Dimension | DMZ (Demilitarized Zone) | Security Sandbox |
|---|---|---|
| **Architectural Level** | **Network-level** perimeter subnetwork | **Host / OS / Runtime-level** isolated execution environment |
| **Core Purpose** | Isolate **public-facing production servers** from the internal corporate LAN | Safely **run, test, and analyze untrusted/suspicious code** without harming host/production |
| **Typical Contents** | Public Web servers, Reverse Proxies, SMTP relays, Public DNS | Suspected malware samples, untrusted browser scripts, staging/QA test code |
| **Key Enforcement Mechanism** | Dual Firewalls / Router ACLs & VLAN segmentation | Virtualization (VMs), OS Containers, restricted syscalls & permissions |
| **Internet Access** | Controlled public inbound access allowed | Usually completely blocked or tightly simulated/monitored |

## Written Exam Angle

- Define **DMZ** (with the crisp 3-zone ASCII sketch `Internet -> Firewall -> DMZ -> Firewall -> Internal LAN`) and **Sandbox** clearly, then close with the short 4-row comparison table so examiners immediately see you distinguish network isolation from code-execution isolation!

## Exam-Ready MCQ Traps

1. **Database Placement Trap:** Should a company's core **Customer Database Server** ever live inside the DMZ? **NO!** Only public-facing frontends (Web/Proxy/Mail/DNS) live in the DMZ; sensitive databases belong strictly behind the internal firewall inside the **Trusted LAN**.
2. **Sandbox Escape Risk:** Advanced malware sometimes performs **sandbox evasion** (sleeping for 10 minutes or checking for VM artifacts before activating) -- a classic limitation of purely dynamic sandbox testing.
3. **Dual-Firewall Best Practice:** A true enterprise DMZ uses **two firewalls** (or a 3-legged firewall with separate WAN, DMZ, and LAN interfaces) so a single firewall misconfiguration cannot expose the internal LAN.
