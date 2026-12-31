---
id: mongla-ap-2023-q6
title: What Is a Subnet Mask and Why Is It Used?
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Subnetting & Subnet Masks
category: previous-year
itemType: written
difficulty: easy
examSlug: mongla-port-ap-2023
examInstitute: Mongla Port Authority
examPost: Assistant Programmer
examYear: 2023
examAuthority: Mongla Port Authority
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A Subnet Mask is a 32-bit binary mask (contiguous 1s followed by contiguous 0s, e.g., 255.255.255.0 or /24) paired with an IPv4 address to separate its Network Portion (1 bits) from its Host Portion (0 bits).
  Performing a bitwise AND between an IP address and its Subnet Mask reveals the exact Network ID so hosts know whether a destination is on the local LAN or must be sent to the Default Gateway router.
memoryHook: "A Subnet Mask is a stencil cutout laid over an IP address: the 1s show the street name (Network), and the 0s show the house number (Host)!"
tags:
  - subnet-mask
  - subnetting
  - ipv4
  - cidr
  - networking
---

## Problem Statement

What is a Subnet Mask? Why is it used in computer networks?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine looking at a raw 8-digit phone number like `02814592` with **no spaces or dashes**. How can you tell where the **city area code** ends and the **personal phone number** begins? You can't — unless someone hands you a **divider card** saying *"The first 2 digits are the city, and the last 6 digits are the home phone!"*

An IPv4 address works the exact same way: it's just 32 bits in a row. A **Subnet Mask** is that divider stencil! Every bit marked **`1`** belongs to the **Neighborhood (Network)**, and every bit marked **`0`** belongs to the **Individual House (Host)**.

When Rahim's laptop wants to message another computer, it lays the stencil over BOTH addresses. Same neighborhood? Deliver straight across the local switch! Different neighborhood? Hand it to the city exit gate (Default Gateway)!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The divider stencil showing city vs. house digits | **Subnet Mask** (e.g., `255.255.255.0` = `/24`) |
| Contiguous `1` bits on the left | **Network + Subnet ID Portion** |
| Contiguous `0` bits on the right | **Host ID Portion** |
| Laying the stencil over the IP address | **Bitwise AND Operation** (`IP AND Mask = Network ID`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

A **Subnet Mask** is a **32-bit number** composed of consecutive `1` bits (masking the Network/Subnet prefix) followed by consecutive `0` bits (masking the Host bits).

### Worked Example (`192.168.10.45` with Mask `255.255.255.0` / `/24`)
```text
IP Address  : 192.168.10.45   = 11000000.10101000.00001010.00101101
Subnet Mask : 255.255.255.0   = 11111111.11111111.11111111.00000000
-------------------------------------------------------------------- (Bitwise AND)
Network ID  : 192.168.10.0    = 11000000.10101000.00001010.00000000
```
- **Network ID:** `192.168.10.0` (first 24 bits)
- **Host ID:** `.45` (last 8 bits; supports $2^8 - 2 = 254$ usable hosts)

### 5 Reasons Why Subnet Masks Are Used
1. **Local vs. Remote Routing Decision:** Lets every device instantly check whether a destination IP sits in the same subnet (direct ARP delivery) or a remote subnet (send to Default Gateway).
2. **Efficient IPv4 Conservation:** Borrowing host bits (VLSM/CIDR) creates right-sized blocks (e.g., `/26` = 62 hosts, `/30` = 2 hosts) instead of wasting thousands of unused IPv4 addresses.
3. **Smaller Broadcast Domains:** Breaking one giant LAN into smaller subnets stops broadcast storms and boosts network performance.
4. **Improved Security & Departmental Isolation:** Separates Finance, HR, Guest Wi-Fi, and Server VLANs so firewalls/ACLs enforce strict boundaries between subnets.
5. **Simplified Troubleshooting & Route Summarization:** Keeps router tables compact and makes diagnosing network faults faster.

### Why This Works & Why Not
- **Why valid subnet masks NEVER mix `0`s and `1`s (like `255.0.255.0`):** Routing relies on **longest prefix match** — all network bits MUST be contiguous `1`s from the left, and all host bits contiguous `0`s on the right!

## 4. Written Exam Blueprint & Common Traps

1. **Define Subnet Mask + Show the Bitwise AND formula** (`IP AND Subnet Mask = Network Address`).
2. **List 4–5 concrete reasons why it's used** (Local/Remote routing, IP conservation, Broadcast reduction, Security isolation, Manageability).
3. **Common Trap:** Forgetting to subtract **2** when counting usable hosts ($2^h - 2$, reserving Network ID and Broadcast Address)!
