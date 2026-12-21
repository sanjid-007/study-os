---
id: ict-concept-active-directory-subnetting
title: Active Directory & IPv4 Subnetting (Enterprise Office Network Blueprint)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Networking
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Active Directory (AD) is a company's master office keycard + cloud locker: one login lets any employee sit at ANY Windows PC and instantly see their server files while Group Policy (GPO) locks down security centrally.\nIPv4 Subnetting builds soundproof walls between departments so broadcast noise stays inside one department -- always size each subnet with (2^h - 2) >= needed hosts (e.g., 70 staff need /25 = 126 hosts, because /26 only gives 62!)."
memoryHook: "Active Directory = one keycard + roaming locker across all Windows PCs (LDAP + Kerberos + GPO); Subnetting = soundproof office wings sized by (2^h - 2) usable IPs."
version: 1
tags:
  - concepts
  - networking
  - active-directory
  - subnetting
  - cidr
---

## The Real-Life Story

Imagine setting up IT for a 200-person office split across **3 departments (50–70 staff each)** where anyone can sit at any desk in their department:

- **Active Directory (The Building's Master Keycard + Locker Room):** Without AD, IT would manually type passwords into 200 standalone PCs, and files saved on Desk #14 would stay trapped there. With an **AD Domain Controller**, every user has **one account** (authenticated by **Kerberos**, organized in **LDAP** trees of departmental **Organizational Units / OUs**). Sit at *any* PC, log in once (**Single Sign-On**), and your personal server folders appear instantly while **Group Policy Objects (GPOs)** block unauthorized USB drives across all 200 machines in one click!
- **Subnetting (Building Soundproof Walls Between Departments):** Putting 200 PCs in one flat IP network is like cramming all 3 departments into one echoing warehouse -- every ARP broadcast hits all 200 PCs and one infected PC can scan Finance directly. **Subnetting** splits one parent IP range into separate departmental rooms linked by a **Router / Layer-3 Switch** with security ACLs!

### Instant Host-Sizing Cheat Sheet ($2^h - 2$ Usable Hosts)

| CIDR | Subnet Mask | Host Bits ($h$) | Total IPs ($2^h$) | **Usable Hosts ($2^h - 2$)** | Fits Department Size |
|---|---|---|---|---|---|
| `/27` | `255.255.255.224` | `5` | `32` | **`30`** | Small team (up to 30) |
| `/26` | `255.255.255.192` | `6` | `64` | **`62`** | Medium team (up to 62 -- **too small for 70!**) |
| `/25` | `255.255.255.128` | `7` | `128` | **`126`** | **50–70 staff + printers + growth!** |
| `/24` | `255.255.255.0` | `8` | `256` | **`254`** | Large floor / whole branch |

## Quick Real-Life Traps

- **Forgetting the `- 2` Rule:** Two IP addresses in every standard IPv4 subnet are ALWAYS reserved -- the first address (**Network ID**) and the last address (**Broadcast Address**). That is why a `/26` has `64` total IPs but only **`62` usable host IPs**!
- **Active Directory Depends Critically on DNS:** If DNS breaks in a Windows domain, users cannot locate the Domain Controller (`SRV` records) and Kerberos logins fail!
- **Broadcasts Stop at Routers:** Switches forward Layer-2 broadcasts across every port in a VLAN; **Routers** stop broadcasts at the subnet boundary!
