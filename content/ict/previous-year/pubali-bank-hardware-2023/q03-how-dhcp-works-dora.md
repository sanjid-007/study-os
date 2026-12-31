---
id: pubali-hw-2023-q3
title: How DHCP Works — The 4-Step DORA Process
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: DHCP & Dynamic IP Configuration
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-hardware-2023
examInstitute: Pubali Bank PLC
examPost: Hardware Engineer
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  DHCP (Dynamic Host Configuration Protocol) automatically assigns an IP address, subnet mask, default gateway, and DNS server to every joining device for a temporary lease period (UDP ports 67 server / 68 client).
  It works through the 4-step DORA handshake: Discover (client broadcast) -> Offer (server proposes IP) -> Request (client accepts) -> Acknowledge (server confirms lease).
memoryHook: "DORA = Hotel check-in: 'Any room?' (Discover) -> 'Room 204!' (Offer) -> 'I'll take 204!' (Request) -> 'Here's your key until noon!' (Acknowledge)."
tags:
  - dhcp
  - dora
  - networking
  - udp
---

## Problem Statement

Explain how DHCP (Dynamic Host Configuration Protocol) works.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim walks into a huge hotel with 200 rooms — he doesn't know which rooms are empty, and if guests just picked random room numbers on their own, two families would collide in the exact same room!

Instead, the hotel runs a simple **4-step front-desk routine** every time a guest arrives:
1. **Guest Calls Out ("Discover"):** Rahim steps into the lobby and asks loudly, *"Hello! Is there a front desk with an open room?"*
2. **Desk Replies ("Offer"):** The receptionist checks the vacancy book and replies, *"Yes! Room 204 is free for the next 24 hours — along with the Wi-Fi map and exit directions."*
3. **Guest Confirms ("Request"):** Rahim says loudly so all receptionists hear, *"Great, I'd like to take Room 204, please!"*
4. **Desk Seals the Deal ("Acknowledge"):** The receptionist marks Room 204 as **occupied** in the ledger and hands Rahim the keycard: *"Confirmed — Room 204 is officially yours until tomorrow at noon!"*

When Rahim checks out (or his time expires without renewing), Room 204 goes straight back into the free pool for the next visitor!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Guest walking into the lobby without a room | **DHCP Client** (starting with IP `0.0.0.0`) |
| Hotel receptionist holding the room vacancy book | **DHCP Server** (managing the IP address pool) |
| Calling out loudly to everyone in the lobby | **Broadcast (`255.255.255.255`)** |
| The 4 steps: Ask -> Propose -> Accept -> Confirm | **DORA** (`Discover`, `Offer`, `Request`, `Acknowledge`) |
| Room key valid for 24 hours | **IP Lease Time** (renewed at 50% `T1` and 87.5% `T2`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

**DHCP** is a Layer-7 client-server protocol running over **UDP** (**Port 67** on server, **Port 68** on client) that dynamically configures network parameters (**IP address**, **Subnet Mask**, **Default Gateway**, and **DNS Servers**).

```text
  DHCP Client (UDP 68)                              DHCP Server (UDP 67)
         |                                                   |
         |--- 1. DHCP DISCOVER (Broadcast 255.255.255.255) ->|
         |<-- 2. DHCP OFFER (Proposed IP + Mask + Lease) ----|
         |--- 3. DHCP REQUEST (Broadcast: accepts offer) --->|
         |<-- 4. DHCP ACK (Final Lease + Gateway + DNS) -----|
```

### The 4 Steps of DORA
1. **D — Discover:** The client (having no IP yet, source `0.0.0.0`) broadcasts a `DHCPDISCOVER` frame to find available DHCP servers on the LAN.
2. **O — Offer:** Available DHCP servers respond with a `DHCPOFFER` proposing an available IP from their scope, plus subnet mask, gateway, DNS, and lease duration.
3. **R — Request:** The client **broadcasts** a `DHCPREQUEST` naming the chosen server and requested IP (broadcasting lets any *other* DHCP servers know to release their unaccepted offers!).
4. **A — Acknowledge (ACK):** The chosen server locks the IP in its lease table and sends `DHCPACK` finalizing all parameters.

### Why This Works & Why Not
- **Why `DHCPREQUEST` is broadcast instead of unicast:** Multiple DHCP servers may have replied with `DHCPOFFER`. Broadcasting `DHCPREQUEST` simultaneously tells the winning server "commit this IP" AND tells every losing server "return your offered IP to the free pool."
- **Why DHCP uses UDP instead of TCP:** A client without an IP address yet cannot complete a stateful TCP 3-way handshake; connectionless UDP supports Layer-2/Layer-3 broadcasts cleanly.

## 4. Written Exam Blueprint & Common Traps

1. **Draw the 4-arrow DORA ladder diagram** (`Discover -> Offer -> Request -> ACK`) and state **UDP ports 67 (server) / 68 (client)**.
2. **List the 4 parameters DHCP delivers:** IP Address, Subnet Mask, Default Gateway, DNS Server.
3. **Common Trap:** Mixing up the port numbers — **Server = 67, Client = 68** (remember: Server comes first alphabetically/numerically -> 67, Client -> 68!).
