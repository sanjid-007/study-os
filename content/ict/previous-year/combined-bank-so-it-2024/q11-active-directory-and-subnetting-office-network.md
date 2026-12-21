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
quickSummary: "1. YES, Active Directory (AD) is essential here: with 150-210 Windows users rotating across any departmental PC, AD delivers centralized Kerberos/LDAP authentication, Single Sign-On, Roaming Profiles / Folder Redirection to the file server, per-department Organizational Units (OUs), and Group Policy (GPO) security.\n2. A Subnet divides one large IP network into smaller logical networks. Because each department has 50-70 staff, /26 (62 usable IPs) is TOO SMALL -- /25 (2^7 - 2 = 126 usable hosts, mask 255.255.255.128) is the optimal subnet size per department.\n3. Key subnetting benefits: contains broadcast noise per department, isolates sensitive departmental traffic via ACLs/VLANs, pinpoints faults fast, and leaves clean growth headroom."
memoryHook: "One master building badge desk plus central locker room = Active Directory (sit at any desk, your exact files follow you); three soundproof office wings with guarded doors = /25 Subnets (126 seats each, because /26 only holds 62 and overflows 70 staff)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Nightmare of 200 Separate Door Locks vs. One Master Keycard Desk**

Imagine opening a brand-new company headquarters with **three departments** -- Accounts, Human Resources, and Customer Operations -- and **50 to 70 employees in each department** (up to 210 people in total). To save floor space, the company uses flexible seating: any employee in Accounts can sit at *any* empty desk in Accounts on any morning, open their work papers, and start working immediately.

Now picture trying to run this office **without** a central security desk. Every single desk has its own standalone filing drawer and its own separate metal lock. Because any of the 70 Accounts staff might sit at Desk #12 tomorrow, your office manager has to cut **70 separate keys for Desk #1**, **70 keys for Desk #2**, all the way to Desk #70 -- that is **4,900 individual desk keys** just for one department! Worse, if Nadia saves an important invoice inside Desk #14 on Monday and sits at Desk #39 on Tuesday, her papers are stuck back in Desk #14. And if an employee resigns on Friday afternoon, the office manager has to sprint around to 70 desks changing locks one by one!

So instead, the company builds a **Central Security Registry & Automated Locker Room**:
- Every employee is registered **once** at the central security desk and receives **one personal smart badge and PIN**.
- Nobody keeps permanent work papers inside desk drawers anymore; all personal folders live safely inside the **central vault room** organized into three wings (Accounts, HR, Operations).
- When Nadia walks up to *any* vacant desk in Accounts and taps her badge, the desk instantly checks with the central security desk, confirms *"Yes, this is Nadia from Accounts!"*, and automatically rolls her exact personal folders, calculator tools, and department printer right to her desk.
- Meanwhile, the central office rulebook automatically enforces uniform safety rules at every desk -- locking the desk if Nadia steps away for 5 minutes, blocking outside USB sticks, and ensuring Accounts staff can never peek inside HR's salary vault. When someone resigns, the manager deactivates **one badge** at the central desk, and in two seconds that person is locked out of all 210 desks and the entire vault!

**Scene 2: One Echoing Open Warehouse vs. Three Soundproof Wings**

Now look at how people inside this 210-person headquarters talk to each other. Suppose all 210 desks and the central vault sit inside **one massive, wide-open concrete warehouse with zero walls**. Every time someone in Customer Operations yells *"Hey, who has the red stapler?!"*, **all 209 other people** across Accounts and HR have to stop working, look up, and check whether they are being called! The constant shouting slows everyone down. Even worse, if a messy spill or a careless visitor walks into Operations, there are no locked glass doors stopping them from strolling straight into Accounts or the central vault!

To fix both chaos and security, the architect divides the huge warehouse into **four separate soundproof wings** -- Wing 1 (Accounts), Wing 2 (HR), Wing 3 (Operations), and Wing 4 (Central Vault) -- all joined by a **central security corridor with a trained gatekeeper**.
- Now, when someone shouts inside Operations, the soundproof walls trap the noise inside Operations; Accounts and HR hear nothing and work at full speed.
- Whenever someone in Accounts actually needs a folder from the Central Vault, the gatekeeper in the corridor checks their pass and lets *only* approved requests cross between wings -- while blocking Accounts and Operations from randomly poking into each other's rooms.
- How big should each wing be built? Each department has up to 70 employees plus shared printers and scanners. Standard modular rooms come in fixed seat blocks: a **62-seat room** is clearly too cramped (8 employees would have nowhere to sit!), so the architect builds **126-seat rooms** for each wing -- fitting all 70 employees comfortably while leaving 56 spare seats for future hiring!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Central Security Registry & Badge Desk** | **Active Directory (AD) on a Domain Controller (DC)** -- Microsoft's centralized directory service storing all users, computers, groups, and security permissions in one database. |
| **One smart badge working at every desk & vault** | **Centralized Authentication & Single Sign-On (SSO) via Kerberos/LDAP** -- one domain username/password authenticates the employee to any PC, file server, and printer without re-typing credentials. |
| **Personal folders rolling automatically to any desk** | **Roaming User Profiles / Folder Redirection & Mapped Home Drives (`H:\`)** -- stores `Documents`/`Desktop` on the central File Server so an employee's files follow them to any workstation. |
| **Three separate wings inside the registry (Accounts, HR, Ops)** | **Organizational Units (OUs) & Security Groups** -- logical containers in AD used to organize departments and enforce NTFS share permissions. |
| **Central office rulebook (5-min lock, no rogue USBs)** | **Group Policy Objects (GPOs)** -- centrally pushed configuration and security policies applied automatically across all 210 Windows PCs. |
| **Massive open warehouse where everyone hears every shout** | **Single Flat Broadcast Domain** -- one unsegmented LAN where ARP/DHCP/NetBIOS broadcasts interrupt every single host on the network. |
| **Dividing the warehouse into 4 soundproof wings** | **IP Subnetting (paired with VLANs)** -- logically splitting a large IP address block into smaller, isolated subnetworks. |
| **Gatekeeper in the central corridor checking passes** | **Layer-3 Router (or L3 Switch) with Access Control Lists (ACLs)** -- blocks Layer-2 broadcasts between subnets and enforces inter-department firewall rules. |
| **62-seat room (too small) vs. 126-seat room (just right)** | **`/26` Subnet ($2^6 - 2 = 62$ hosts -- insufficient!) vs. `/25` Subnet ($2^7 - 2 = 126$ usable hosts, mask `255.255.255.128`)** -- exact CIDR sizing for 50-70 users + growth. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part (a): Active Directory & Why This Office Needs It

**Definition:** **Active Directory (AD)** is Microsoft's centralized **directory service** for Windows domain networks. Built on **LDAP** (directory queries), **Kerberos** (ticket-based authentication), and **DNS** (domain controller discovery), AD stores and manages all network objects -- users, workstations, servers, groups, printers, and shared resources -- inside a hierarchical structure of **Forests, Trees, Domains, and Organizational Units (OUs)**.

**Do we need Active Directory for this office? YES -- it is virtually mandatory.**
With **150 to 210 Windows PCs** ($3 \times 50$ to $3 \times 70$) and employees freely switching between workstations within their department, managing local accounts (a Windows Workgroup) collapses past ~10-15 machines.

**How Active Directory directly solves this exact scenario:**
1. **Centralized Authentication & Single Sign-On (SSO):** Each employee receives a single AD domain account. Logging into any departmental Windows PC obtains a **Kerberos Ticket-Granting Ticket (TGT)**, granting automatic seamless access to their server files and printers without repeated logins.
2. **Seamless Hot-Desking (Folder Redirection & Roaming Profiles):** Using GPOs, IT redirects every user's `Desktop`, `Documents`, and personal `H:\` Home Drive straight to the central File Server. Sitting at PC #5 today and PC #61 tomorrow presents the exact same files and workspace instantaneously.
3. **Departmental Isolation via OUs, Security Groups & Logon Restrictions:** Create three OUs (`OU=Dept1`, `OU=Dept2`, `OU=Dept3`) with matching Security Groups (`GRP_Dept1`, etc.). Apply NTFS folder permissions so users access only their own personal folder and departmental shares -- and optionally restrict `Logon Workstations` so Dept 1 staff can only log into Dept 1 PCs.
4. **Uniform Security via Group Policy Objects (GPOs):** From a single AD console, enforce strong password policies, idle screen-lock timers, Windows Defender/Update baselines, USB storage blocks, and automatic network drive/printer mapping across all 210 machines.
5. **Instant Onboarding & Offboarding:** Creating or disabling **one** account on the Domain Controller immediately grants or revokes access across every PC and file share in seconds. *(Best practice: deploy at least **two** redundant Domain Controllers so a single server failure never locks out the company!)*

---

### Part (b): Subnetting, CIDR Proof & Concrete Benefits

**Definition:** A **subnet (subnetwork)** is a logical subdivision of a larger IP network into smaller, independent IP segments. Each subnet has its own **Network Address**, **Subnet Mask**, **Broadcast Address**, and **Default Gateway**; packets traveling between different subnets must pass through a **Layer-3 Router (or Layer-3 Switch)**.

#### Exact CIDR Sizing Proof for 50-70 Employees per Department

Each department needs **50 to 70 PCs**, plus shared network printers, Wi-Fi access points, and a gateway router interface (design target: $\ge 75$ usable host IPs per subnet).

Using the IPv4 usable host formula $2^h - 2$ (subtracting 2 for the **Network ID** and **Broadcast Address**, where $h$ is the number of host bits and prefix length is $/(32 - h)$):
- Try $h = 6$ (`/26`, mask `255.255.255.192`):
  $$2^6 - 2 = 64 - 2 = 62 \text{ usable hosts} < 70 \quad (\text{TOO SMALL!})$$
- Step up to $h = 7$ (**`/25`**, mask **`255.255.255.128`**):
  $$2^7 - 2 = 128 - 2 = 126 \text{ usable hosts} \ge 70 \quad (\text{OPTIMAL!})$$

We need **4 subnets** (3 departments + 1 dedicated Server subnet for AD DCs & File Server). Starting from a clean private block `10.10.0.0/23` (which holds $4 \times 128 = 512$ addresses):

```
                      [ Core Router / L3 Switch ]
                     /       |          |        \
     +--------------+   +----+----+  +--+-----+   +------------------+
     | Dept 1 VLAN  |   | Dept 2  |  | Dept 3 |   | Server VLAN      |
     | 10.10.0.0/25 |   |.0.128/25|  |.1.0/25 |   | 10.10.1.128/25   |
     | (50-70 PCs)  |   |(50-70)  |  |(50-70) |   | (AD DCs+FileSrv) |
     +--------------+   +---------+  +--------+   +------------------+
```

| Segment | Subnet CIDR | Subnet Mask | Usable Host Range | Broadcast IP | Capacity |
|---|---|---|---|---|---|
| **Department 1** | `10.10.0.0/25` | `255.255.255.128` | `10.10.0.1` -- `10.10.0.126` | `10.10.0.127` | 126 hosts |
| **Department 2** | `10.10.0.128/25` | `255.255.255.128` | `10.10.0.129` -- `10.10.0.254` | `10.10.0.255` | 126 hosts |
| **Department 3** | `10.10.1.0/25` | `255.255.255.128` | `10.10.1.1` -- `10.10.1.126` | `10.10.1.127` | 126 hosts |
| **Servers (AD + Files)** | `10.10.1.128/25` | `255.255.255.128` | `10.10.1.129` -- `10.10.1.254` | `10.10.1.255` | 126 hosts |

#### Five Key Benefits of Subnetting for This Office

1. **Broadcast Traffic Containment & Higher Speed:** Routers do not forward Layer-2 broadcasts (ARP, DHCP Discover, NetBIOS). Broadcast noise from 70 PCs in Dept 1 stays strictly inside Dept 1 instead of wasting CPU interrupts and bandwidth across all 210 PCs and the servers.
2. **Departmental Security & Lateral-Movement Prevention:** Isolating each department and the File/AD Servers in separate subnets/VLANs allows enforcing strict **Router ACLs / Firewall policies** -- e.g., allowing workstations to reach the File Server (`TCP 445`) and AD DC (`Kerberos/LDAP/DNS`), while blocking unnecessary PC-to-PC communication across departments (containing ransomware or worms to one subnet!).
3. **Faster Fault Isolation & Troubleshooting:** Every IP address immediately tells IT which physical department a device belongs to. A rogue DHCP server, IP conflict, or broadcast storm in `10.10.0.128/25` is confined solely to Dept 2 without affecting Dept 1, Dept 3, or the servers.
4. **Efficient IP Allocation with Growth Headroom:** `/25` avoids wasting oversized `/24` blocks unnecessarily while still leaving $126 - 70 = 56$ spare IPs per department for future hires, IP phones, and printers.
5. **Automated Per-Department DHCP Configuration:** Dedicated DHCP scopes per subnet automatically assign the right gateway, DNS (AD DC), and departmental policies regardless of which desk an employee sits at.

### Why This Works & Why Not Other Approaches

- **Why Active Directory instead of Windows Workgroups (local PC accounts)?** Workgroups require maintaining local usernames/passwords separately on every PC (up to $70 \times 70 = 4,900$ credentials per department!), cannot centrally push security policies (GPOs), and force employees to manually re-authenticate to shared folders on every desk change.
- **Why four `/25` subnets instead of ONE flat `/24` network (254 hosts)?** Technically, 210 PCs + servers *could* squeeze inside a single `/24` (`254` usable IPs) -- **but that would be a terrible architectural choice!** It leaves almost zero room for printers/phones/growth, mixes Finance/HR/Operations and critical Servers in one unprotected broadcast domain (easy lateral movement for attackers/malware), and makes per-department firewalling impossible.
- **Why `/25` instead of `/26`?** A `/26` only yields `62` usable host IPs -- failing the prompt's explicit requirement of **up to 70 employees per department**.

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Part (a):** Define Active Directory cleanly (Microsoft directory service using LDAP/Kerberos/DNS) -> state **"Yes, AD is required"** explicitly -> tie 5 concrete uses directly to the prompt's facts (**150-210 Windows PCs**, **any computer within a department**, **central server file access via Folder Redirection/Roaming Profiles**, **departmental OUs/Security Groups**, **GPO security & fast offboarding**).
2. **Part (b):** Define Subnet cleanly -> show the quick **CIDR calculation proof** (`70 hosts -> /26 = 62 too small -> /25 = 126 usable hosts`, mask `255.255.255.128`) + 4-row subnet table -> list **5 clear benefits** (Broadcast reduction, Security/ACLs, Troubleshooting isolation, IP efficiency/scalability, Clean management).

### High-Yield Exam Traps
- **Forgetting the `- 2` in Usable Hosts ($2^h - 2$):** A `/26` has $2^6 = 64$ *total* addresses, NOT 64 usable hosts (only 62 are usable after removing Network ID and Broadcast) -- and even 64 is smaller than 70! Always choose `/25` (`126` usable hosts).
- **AD Core Protocols (Frequent MCQ):** Directory queries = **LDAP (TCP/UDP 389; LDAPS 636)**; authentication = **Kerberos (TCP/UDP 88)**; service discovery = **DNS (TCP/UDP 53)**.
- **Single Point of Failure Trap:** Never design an office with only ONE Active Directory Domain Controller -- always mention deploying at least **two redundant AD DCs** for high availability.
