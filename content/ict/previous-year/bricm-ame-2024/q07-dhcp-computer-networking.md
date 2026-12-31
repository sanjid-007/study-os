---
id: bricm-2024-q7
title: What Is DHCP in Computer Networking? (DORA Process & Benefits)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Dynamic Host Configuration Protocol
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. DHCP (Dynamic Host Configuration Protocol) is an Application-layer network management protocol (UDP ports 67/68) that automatically assigns IP addresses, subnet masks, default gateways, and DNS server addresses to devices joining a network.\n2. It operates using the 4-step DORA handshake: Discover (Client broadcasts) -> Offer (Server proposes IP) -> Request (Client accepts) -> Acknowledge (Server confirms lease).\n3. By leasing IP addresses temporarily and reclaiming them when devices disconnect, DHCP eliminates manual configuration mistakes and prevents duplicate IP address conflicts."
memoryHook: "Checking into a hotel instead of carving your own room number: 'Any free room?' (Discover) -> 'Try Room 105' (Offer) -> 'I'll take 105!' (Request) -> 'Here is your 24-hour keycard!' (Acknowledge)."
version: 1
tags:
  - dhcp
  - dora
  - ip-addressing
  - networking
  - bricm
  - written
---

## Problem Statement

What is **DHCP** in computer networking? Explain how it works and list its main advantages.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Chaos of Picking Your Own Hotel Room.**
Imagine a busy 200-room hotel where there is NO front desk clerk. Whenever a traveler walks in, they have to guess a room number, knock on doors, and hope nobody else is already sleeping inside. Half the guests accidentally walk into occupied rooms, nobody knows where the breakfast hall or front exit is, and rooms stay locked forever even after guests leave town!

**Scene 2: The Front Desk Clerk's 4-Step Check-In.**
Now place one organized clerk at the front desk holding a master clipboard of free room keys:
1. **Guest Calls Out:** A newly arrived guest walks into the lobby and asks loudly, *"Hello! Is there a front desk clerk with a free room?"*
2. **Clerk Proposes a Room:** The clerk checks the clipboard and answers, *"Welcome! Room 105 is clean and available for 24 hours. The main exit is down Hall A and the directory is at Desk 1."*
3. **Guest Confirms:** The guest replies, *"Great, I accept Room 105!"*
4. **Clerk Hands Over the Key:** The clerk marks Room 105 as occupied until tomorrow, hands over the keycard, and writes down the checkout time.

**Scene 3: Automatic Recycling.**
When the guest checks out (or forgets to renew their stay after 24 hours), the clerk puts Room 105 right back on the available list for the next traveler. Nobody ever collides in the same room, and guests connect effortlessly the moment they walk through the door!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Hotel front desk clerk with master room clipboard | **DHCP Server:** Central server/router managing a pool of available IP addresses (`UDP Port 67`) |
| Newly arrived guest without a room number | **DHCP Client:** Any phone, laptop, or PC joining the network without an IP (`UDP Port 68`) |
| Step 1: *"Any free room?"* | **`DHCPDISCOVER` (Broadcast):** Client broadcasts to `255.255.255.255` looking for a DHCP server |
| Step 2: *"Try Room 105 + Exit + Directory"* | **`DHCPOFFER`:** Server offers a free IP address, subnet mask, default gateway, DNS server, and lease time |
| Step 3: *"I'll take Room 105!"* | **`DHCPREQUEST` (Broadcast):** Client formally accepts one offered IP (and notifies any other DHCP servers to withdraw their offers) |
| Step 4: *"Here is your 24-hour keycard!"* | **`DHCPACK`:** Server confirms the assignment and starts the **Lease Timer** |
| 24-hour stay limit before room returns to pool | **IP Address Lease Time:** Temporary rental duration; renewed at 50% lease time (`T1`) or reclaimed after expiry |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition

**DHCP (Dynamic Host Configuration Protocol)** is a client-server network management protocol (defined in RFC 2131, operating over **UDP port 67** on the server and **UDP port 68** on the client) that automatically configures network devices with four essential parameters:
1. **IP Address** (e.g., `192.168.1.105`)
2. **Subnet Mask** (e.g., `255.255.255.0`)
3. **Default Gateway** (router IP, e.g., `192.168.1.1`)
4. **DNS Server Address(es)** (e.g., `8.8.8.8`, `1.1.1.1`)

### The 4-Step DORA Handshake Diagram

```text
   DHCP Client (0.0.0.0:68)                              DHCP Server (192.168.1.1:67)
              |                                                       |
              |  1. DHCPDISCOVER (Broadcast -> 255.255.255.255)       |
              |     "Need an IP! My MAC is AA:BB:CC:11:22:33"         |
              | ----------------------------------------------------> |
              |                                                       |
              |  2. DHCPOFFER (Proposed IP: 192.168.1.105/24)         |
              |     "Try 192.168.1.105, GW 192.168.1.1, Lease 24h"    |
              | <---------------------------------------------------- |
              |                                                       |
              |  3. DHCPREQUEST (Broadcast -> 255.255.255.255)        |
              |     "I formally accept 192.168.1.105 from Server 1"   |
              | ----------------------------------------------------> |
              |                                                       |
              |  4. DHCPACK (Lease Confirmed!)                        |
              |     "Confirmed! 192.168.1.105 is yours for 24h"       |
              | <---------------------------------------------------- |
              |                                                       |
    [Client configures NIC & goes online!]
```

### Three IP Allocation Modes in DHCP

1. **Dynamic Allocation (Most Common):** Server leases an IP from a pool for a fixed time (e.g., 1 hour on café Wi-Fi, 24 hours in an office). Returned to pool after expiry.
2. **Automatic Allocation:** Server permanently assigns a free IP from the pool to a client the first time it connects and remembers the binding.
3. **Manual / Static Reservation:** Administrator binds a specific fixed IP to a specific device's **MAC address** (ideal for printers, CCTV cameras, and servers so their IP never changes!).

### Key Advantages of DHCP

- **Zero Manual Typing:** Hundreds of phones and laptops connect instantly without IT staff typing IPs one by one.
- **No Duplicate IP Conflicts:** Central tracking prevents two computers from getting the same IP address.
- **Efficient IP Reuse:** A café with 500 daily customers only needs ~100 IPs in its pool by using short 1-hour leases.
- **Easy Network Changes:** Changing a DNS server or gateway only requires editing one DHCP server instead of reconfiguring 500 PCs.

### Why This Works & Why Not

- **Why DHCP uses UDP instead of TCP:** A newly booted client has **no IP address yet (`0.0.0.0`)** and cannot complete a unicast TCP 3-way handshake! UDP supports **broadcast** packets (`255.255.255.255`), allowing a nameless device to shout across the LAN to discover a server.
- **Why Step 3 (`DHCPREQUEST`) is STILL broadcast even after receiving an offer:** A large network may have *two* redundant DHCP servers that both reply with `DHCPOFFER`. By broadcasting `DHCPREQUEST` naming the winning server, the client simultaneously tells the losing server to release its offered IP back into its pool!
- **When you should NOT rely on dynamic DHCP:** Core infrastructure like **DNS servers, routers, database servers, and firewalls** need predictable, unchanging addresses — they should use **static IPs** (or DHCP MAC reservations).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Expand the acronym immediately:** **DHCP = Dynamic Host Configuration Protocol**.
2. **List the 4 parameters DHCP configures:** IP address, Subnet Mask, Default Gateway, and DNS Server.
3. **Draw and explain the 4-step DORA process** (`Discover -> Offer -> Request -> Acknowledge`) clearly.
4. **Mention UDP ports (`67` server / `68` client)**, **IP Lease**, and 3 crisp benefits (no manual effort, prevents IP conflicts, efficient reuse).

### High-Yield Exam Traps
1. **Swapping UDP Port 67 and Port 68:** Remember **67 = Server** (listens for incoming requests) and **68 = Client** (receives offers/acks).
2. **Thinking DHCP Gives Permanent IPs Only:** DHCP issues **time-limited leases** (renewed automatically at 50% of lease duration).
3. **Confusing DHCP with DNS:** **DHCP** gives your device an **IP address** when you join a network; **DNS** translates human domain names (like `google.com`) into remote server IP addresses.
