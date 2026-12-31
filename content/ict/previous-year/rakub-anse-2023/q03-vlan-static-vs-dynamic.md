---
id: rakub-anse-2023-q3
title: VLAN Concept & Differences Between Static and Dynamic VLAN
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: VLAN & Switching
category: previous-year
itemType: written
difficulty: medium
examSlug: rakub-anse-2023
examInstitute: RAKUB
examPost: Assistant Network System Engineer
examYear: 2023
examDate: "2023-11-03"
examAuthority: BIBM
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A VLAN (Virtual Local Area Network) logically splits one physical network switch into multiple isolated broadcast domains so departments stay separated without buying separate hardware.\n2. Static VLAN (port-based) manually assigns each physical switch port to a fixed VLAN—simple, fast, and secure, but needs reconfiguration if a user changes ports.\n3. Dynamic VLAN assigns VLAN membership automatically based on the device's MAC address or user credentials (via VMPS or 802.1X/RADIUS)—flexible for moving users, but harder to set up and manage."
memoryHook: "Static VLAN glues the department sticker onto the wall socket (switch port); Dynamic VLAN reads the employee's ID badge (MAC/802.1X) wherever they plug in!"
tags:
  - vlan
  - static-vlan
  - dynamic-vlan
  - switching
  - networking
  - rakub
  - bibm
  - written
---

## Problem Statement

What is **VLAN**? Write the difference between **static** and **dynamic VLAN**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Dividing One Big Hall Into Private Meeting Rooms:** Imagine a bank branch has one big open floor where Cashiers, Loan Officers, and IT Staff all sit near the same central switchboard. If everyone shares one open room, whenever a Cashier yells out an announcement, Loan Officers and IT Staff hear all the noise—and worse, anyone could accidentally peek at Cashiers' files. Buying three separate buildings (three physical switchboards) is expensive and wasteful. Instead, the manager installs invisible soundproof glass partitions so Cashiers only hear Cashiers, and Loan Officers only hear Loan Officers, even though they share the exact same floor!

**Scene 2 -- Two Ways to Decide Who Enters Which Glass Room:**
- **Rule A (Fixed Desk Assignment):** The manager sticks permanent labels on every desk socket: *"Desks 1–10 belong to Cashiers; Desks 11–20 belong to Loan Officers."* It is super easy to set up and predictable. However, if a Cashier moves from Desk 5 to Desk 14, an admin has to walk over and relabel Desk 14.
- **Rule B (Smart Badge Recognition):** Instead of labeling desks, every employee carries a unique ID card. Whenever an employee plugs into *any* desk anywhere in the building, a central security directory reads their ID card and automatically connects that desk to their department's glass room. Moving desks is effortless, though maintaining that central directory takes extra setup and care.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| One shared floor with invisible soundproof partitions | **VLAN (Virtual Local Area Network)** (logical Layer-2 segmentation inside physical switches). |
| Each isolated soundproof department room | **Broadcast Domain** (broadcast frames stay inside the VLAN, improving security and speed). |
| Permanent department sticker glued to a desk socket | **Static VLAN (Port-Based VLAN)** (each switch port is manually assigned to a fixed VLAN ID). |
| Central security directory reading an employee's ID badge | **Dynamic VLAN** (uses **VMPS** with MAC-to-VLAN database or **IEEE 802.1X / RADIUS** authentication). |
| Talking between two different glass rooms | **Inter-VLAN Routing** (requires a Layer-3 Router or Layer-3 Switch). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: What Is a VLAN?

A **VLAN (Virtual Local Area Network)** is a Layer-2 (Data Link Layer) network segmentation technique standardized under **IEEE 802.1Q**. It groups devices into logical networks **independent of their physical location**. Devices in the same VLAN behave as if they are plugged into their own dedicated switch, even if they sit on different floors of a building.

```text
                +-------------------------------------+
                |        Single Physical Switch       |
                |  Ports 1-4: VLAN 10 (Accounts)      |
                |  Ports 5-8: VLAN 20 (HR)            |
                +-----+-------------------------+-----+
                      |                         |
            +---------+---------+     +---------+---------+
            | PC1, PC2 (VLAN 10)|     | PC3, PC4 (VLAN 20)|
            +-------------------+     +-------------------+
            Broadcasts stay inside    Broadcasts stay inside
            VLAN 10 only              VLAN 20 only
```

**Why Organizations Use VLANs:**
1. **Smaller Broadcast Domains:** Stops unnecessary broadcast traffic from flooding unrelated departments.
2. **Stronger Security:** Keeps sensitive teams (e.g., finance, servers, guest Wi-Fi) logically isolated.
3. **Cost Savings & Flexibility:** Multiple virtual networks run over the same physical switch hardware and cabling (via **trunk links** carrying 802.1Q VLAN tags).

### Part B: Differences Between Static VLAN and Dynamic VLAN

| Comparison Criteria | Static VLAN (Port-Based) | Dynamic VLAN |
|---|---|---|
| **How Membership Is Assigned** | Manually assigned by the administrator to specific **physical switch ports**. | Automatically assigned by a central server based on **MAC address (VMPS)** or **user/device identity (802.1X/RADIUS)**. |
| **User Mobility** | Low — if a host moves to a different switch port, an admin must manually reconfigure the port's VLAN. | High — the host can plug into any switch port and automatically joins its assigned VLAN. |
| **Initial Setup & Administration** | Simple and fast to configure; minimal ongoing database overhead. | Complex initial setup; requires building and maintaining a central database (VMPS/RADIUS). |
| **Hardware/Software Requirement** | Supported natively on virtually all managed Layer-2 switches. | Requires a centralized policy server (VMPS server or RADIUS/NAC server) plus compatible switches. |
| **Security & Control** | Predictable and easy to audit; pairing with port security prevents unauthorized swaps. | Very strong with 802.1X authentication (though legacy MAC-only VMPS can be spoofed). |
| **Typical Usage** | Most common in offices, banks, and campuses (preferred for day-to-day simplicity). | Dynamic enterprise environments with hot-desking, roaming laptops, or strict NAC policies. |

### Why This Works & Why Not

- **Why most network engineers still prefer Static VLANs for fixed offices:** Maintaining a MAC-to-VLAN database (VMPS) every time a PC's network card is replaced creates heavy administrative overhead. Static port-based VLANs require no external server and never fail if a policy server goes offline.
- **Why two PCs in different VLANs on the SAME switch cannot ping each other directly:** A VLAN splits the switch into separate Layer-2 broadcast domains. Even though both PCs plug into the same metal box, traffic between VLAN 10 and VLAN 20 must travel up to a **Layer-3 Router or Layer-3 Switch** (Inter-VLAN Routing).
- **Why IEEE 802.1Q adds a 4-byte tag:** When traffic from multiple VLANs travels over a single link between two switches (a **Trunk Link**), the 4-byte 802.1Q header stamps a **12-bit VLAN ID** (allowing up to $4,094$ usable VLANs) so the receiving switch knows which VLAN each frame belongs to.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **VLAN** clearly: logical Layer-2 grouping of devices into separate broadcast domains regardless of physical location (mention **IEEE 802.1Q**).
2. State 2–3 quick benefits (broadcast reduction, security isolation, cost efficiency).
3. Present a crisp **5–6 row table** contrasting **Static VLAN** (port-based, manual, simple, low mobility) vs **Dynamic VLAN** (MAC/VMPS or 802.1X/RADIUS, automatic, high mobility, higher setup overhead).

### High-Yield Exam Traps
1. **Saying VLAN works at Layer 3 (Network Layer):** Careful! VLANs operate at **Layer 2 (Data Link Layer)**; only **Inter-VLAN Routing** involves Layer 3.
2. **Thinking Dynamic VLAN means "DHCP assigns the VLAN":** Wrong! DHCP assigns an **IP address** *after* the port is already placed into a VLAN; Dynamic VLAN membership is assigned via **VMPS** (MAC mapping) or **802.1X/RADIUS**.
3. **Forgetting Access vs Trunk ports:** An **Access port** carries traffic for a single VLAN (connects to end hosts); a **Trunk port** carries tagged traffic for multiple VLANs (connects switch-to-switch or switch-to-router).
