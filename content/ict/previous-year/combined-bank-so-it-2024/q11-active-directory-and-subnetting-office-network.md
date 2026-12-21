---
id: cb-so-it-2024-q11
title: Active Directory & IP Subnetting Design for a 3-Department Office (150–210 Users)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Active Directory, Identity Management & IPv4 Subnetting
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 11
hasErrata: false
inMistakeVault: true
quickSummary: "1. YES, Active Directory (AD) is essential here: with 150-210 Windows users hot-desking across PCs, AD provides centralized authentication (Kerberos/LDAP), Single Sign-On, Roaming Profiles / Folder Redirection to the file server, Organizational Units (OUs) per department, and Group Policy (GPO) security.\n2. A Subnet divides one large IP network into smaller logical networks. Each department needs 50-70 hosts: /26 gives only 62 usable IPs (too small!), so /25 (2^7 - 2 = 126 usable hosts, mask 255.255.255.128) is the optimal subnet size per department.\n3. Key subnetting benefits for this office: confines broadcast traffic per department, isolates sensitive departmental data via ACLs/VLANs, simplifies troubleshooting, and saves IP space with room to grow."
memoryHook: "Active Directory = one master office keycard + cloud locker so any Windows PC feels like yours; Subnetting = soundproof walls between departments using /25 blocks (126 hosts each, since /26's 62 is too small for 70 staff)."
version: 1
tags:
  - networking
  - active-directory
  - subnetting
  - cidr
  - windows-server
  - combined-bank
  - written
---

## Problem Statement

**Assume that an office has three departments and each department has 50 to 70 employees who are using computers with Windows operating systems. The office space is designed in such a way that an employee can use any computer within a department. Once an employee logs in from a computer, he/she will get access to his/her files from the server. Suppose you are planning the network and server setup for this company.**

**(a) What is Active Directory? Do you need an Active Directory for such an office? If yes, briefly explain its use under this circumstance.**

**(b) What is a subnet? What benefits will you get using subnets for this office?**

---

## Part (a): Active Directory & Why This Office Needs It

### Story Analogy: One Master Office Keycard + Central Locker Room

Imagine a 200-employee office with **no central identity system**:
- If employees can sit at *any* of 70 PCs in their department, IT staff would have to manually create 70 local user accounts on every single PC ($70 \times 70 = 4,900$ local accounts per department!), and files saved on PC #12 would be trapped on PC #12 forever.

Now picture **Active Directory (AD)** as the **building's Master Security Desk + Central File Locker Room**:
- Every employee gets **one single username & password** (one badge) stored on a central **Domain Controller**.
- Rahim can walk up to *any* vacant Windows PC in his department, swipe his credentials, and within seconds his desktop, mapped network drives, printers, and personal server folders appear automatically -- while strictly blocking him from peeking into another department's private vault!

### What Is Active Directory (AD)?

**Active Directory (AD)** is Microsoft's centralized **directory service** for Windows domain networks (built on **LDAP** for directory lookups, **Kerberos** for authentication, and **DNS** for service location). It stores, organizes, and secures network objects -- **users, computers, groups, printers, and shared folders** -- inside a hierarchical tree of **Domains** and **Organizational Units (OUs)**.

### Do We Need Active Directory for This Office?

**YES -- Active Directory is strongly recommended (virtually essential)** for this exact environment because:
- The company has **150 to 210 Windows users** ($3 \times 50$ to $3 \times 70$), far exceeding the practical limit of peer-to-peer Workgroups (~10–15 PCs).
- Employees **roam/hot-desk across any computer** inside their department and require automatic, secure access to **centralized server files**.

### How Active Directory Solves This Specific Office Scenario

1. **Centralized Authentication & Single Sign-On (SSO):** Each employee has **one** domain account on the Active Directory Domain Controller (AD DC). Logging into any Windows PC in the department automatically authenticates them to the file server, intranet, and departmental printers via **Kerberos** without re-entering passwords.
2. **Seamless Hot-Desking (Roaming Profiles / Folder Redirection):** Combined with the central File Server, AD maps each user's **Home Drive** (e.g., `H:\`) and redirects `Documents`/`Desktop` to the server. No matter which desk an employee picks, their exact files follow them instantly!
3. **Departmental Organization via OUs & Security Groups:** Create three **Organizational Units (OUs)** -- e.g., `OU=HR`, `OU=Finance`, `OU=Operations` -- with corresponding Security Groups. Configure **Logon Workstations** / NTFS permissions so users only access files and shares authorized for their own department.
4. **Group Policy Objects (GPOs) for Security & Consistency:** Push uniform security rules across all 210 Windows PCs from one console: password complexity, automatic screen lock, USB blocking, Windows Update schedules, and automatic drive/printer mapping.
5. **Rapid Onboarding & Offboarding:** When an employee joins or leaves, IT creates or disables **one** AD account -- instantly granting or revoking access across all 210 PCs and the file server in seconds.

---

## Part (b): Subnetting & Concrete Network Design Benefits

### Story Analogy: Dividing One Noisy Open Hall Into Three Soundproof Wings

Imagine all 210 employees, printers, and servers crammed into **one giant flat room** (a single broadcast domain). Every time one PC shouts *"Hey, who owns IP 10.10.0.5?"* (an **ARP broadcast**), all 209 other computers have to stop and listen! Worse, an intern in Department 1 sits right next to Finance's traffic with no walls in between.

**Subnetting** builds **three dedicated departmental wings** connected by a central security corridor (a Router / Layer-3 Switch). Broadcast chatter stays inside its own wing, security guards (**ACLs / Firewall rules**) inspect cross-department traffic, and IT immediately knows which wing has a problem just by glancing at the IP address!

### What Is a Subnet?

A **subnet (subnetwork)** is a logical subdivision of a larger IP network into smaller, independent network segments. Each subnet has its own **Network ID**, **Subnet Mask**, **Broadcast Address**, and **Default Gateway**; traffic between different subnets must pass through a **Layer-3 Router (or L3 Switch)**.

### Practical IPv4 Subnet Plan for This 3-Department Office

Each department has **50 to 70 employees** (plus printers, Wi-Fi APs, and a router gateway -> design for $\ge 75$ hosts per subnet):
- Test `/26` ($6$ host bits): $2^6 - 2 = 62$ usable hosts -> **Too small** (cannot fit 70 employees!).
- Choose **`/25`** ($7$ host bits): $2^7 - 2 = 126$ usable hosts -> **Ideal** (fits all 70 employees + devices + growth headroom!).
- **Subnet Mask:** `255.255.255.128` (`/25`). Carve four `/25` blocks from `10.10.0.0/23`:

```
                      [ Core Router / L3 Switch ]
                     /       |          |        \
     +--------------+   +----+----+  +--+-----+   +------------------+
     | Dept 1 VLAN  |   | Dept 2  |  | Dept 3 |   | Server VLAN      |
     | 10.10.0.0/25 |   |.0.128/25|  |.1.0/25 |   | 10.10.1.128/25   |
     | (50-70 PCs)  |   |(50-70)  |  |(50-70) |   | (AD DC + FileSrv)|
     +--------------+   +---------+  +--------+   +------------------+
```

| Segment | Subnet CIDR | Subnet Mask | Usable Host Range | Broadcast IP | Capacity |
|---|---|---|---|---|---|
| **Department 1** | `10.10.0.0/25` | `255.255.255.128` | `10.10.0.1` – `10.10.0.126` | `10.10.0.127` | 126 hosts |
| **Department 2** | `10.10.0.128/25` | `255.255.255.128` | `10.10.0.129` – `10.10.0.254` | `10.10.0.255` | 126 hosts |
| **Department 3** | `10.10.1.0/25` | `255.255.255.128` | `10.10.1.1` – `10.10.1.126` | `10.10.1.127` | 126 hosts |
| **Servers (AD + Files)** | `10.10.1.128/25` | `255.255.255.128` | `10.10.1.129` – `10.10.1.254` | `10.10.1.255` | 126 hosts |

### Key Benefits of Subnetting for This Office

1. **Reduced Broadcast Traffic & Higher Performance:** Routers block Layer-2 broadcasts (ARP, DHCP discovery, NetBIOS). Broadcast noise from 70 PCs in Dept 1 stays strictly inside Dept 1 instead of flooding all 210 PCs and the file server.
2. **Departmental Security & Lateral-Movement Isolation:** Placing each department (and the AD/File servers) in its own subnet/VLAN allows enforcing **Router ACLs / Firewall policies** -- e.g., employees can reach the File Server on SMB (`TCP 445`) and AD DC, while blocking unnecessary PC-to-PC traffic between departments (limiting ransomware/worm spread!).
3. **Simplified Network Management & Faster Troubleshooting:** Because each IP range maps cleanly to a physical department, a network outage, DHCP failure, or broadcast storm in `10.10.0.128/25` is instantly isolated to Department 2 without disrupting Departments 1 and 3.
4. **Efficient IP Allocation & Clean Scalability:** Using `/25` subnets avoids wasting huge blocks while leaving comfortable headroom (`126 - 70 = 56` spare IPs per department) for future hires, IP phones, and printers.
5. **Consistent Access for Roaming Users:** DHCP scopes per subnet automatically hand every workstation the right default gateway, DNS (AD DC), and departmental routing policies regardless of which PC a user sits at.

## Written Exam Angle (Full-Marks Structure)

- **For (a):** Define AD (Microsoft directory service, LDAP/Kerberos/GPO) -> explicitly answer **"Yes"** -> tie **every** benefit directly to the prompt's clues (**150–210 Windows PCs**, **hot-desking within a department**, **server file access via Folder Redirection/Home Drives**, **OUs & GPOs**).
- **For (b):** Define Subnet -> show the quick **bonus CIDR calculation** (`70 hosts -> /25 = 126 usable IPs`, explaining why `/26 = 62` is too small!) -> list 5 clear benefits (Broadcast containment, Security/ACLs, Troubleshooting, IP Efficiency/Scalability, Logical alignment with departments).

## Exam Tips & Common MCQ Traps

- **Usable Hosts Formula Trap:** Always subtract **2** ($2^h - 2$) for the **Network ID** and **Broadcast Address**. For 70 hosts, $2^6 - 2 = 62 < 70$, so you MUST step up to $h = 7$ (`2^7 - 2 = 126`, i.e., `/25`, mask `255.255.255.128`).
- **AD Core Protocols MCQ:** Directory queries use **LDAP (port 389 / LDAPS 636)**; authentication uses **Kerberos (port 88)**; locator service relies critically on **DNS (port 53)**.
- **Always Place Redundant AD Domain Controllers:** Never run a single AD DC in production -- at least **two** Domain Controllers prevent a single server failure from locking out all 210 employees!
