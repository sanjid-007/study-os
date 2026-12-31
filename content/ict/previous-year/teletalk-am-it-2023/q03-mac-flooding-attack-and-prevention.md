---
id: teletalk-2023-q3
title: MAC Flooding Attack on Network Switches and How to Prevent It
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Layer-2 Attacks & Switch Security
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. MAC Flooding is a Layer-2 attack where an attacker blasts thousands of frames with fake source MAC addresses into a switch to completely fill its finite CAM (MAC address) table.\n2. Once the CAM table overflows, the switch cannot learn legitimate locations and 'fails open' like a dumb hub—broadcasting every frame out of ALL ports so the attacker can sniff private LAN traffic.\n3. Primary defenses: Switch Port Security (limit max MACs per port, e.g., 1-2, with shutdown/restrict violation actions), static/sticky MAC bindings, and IEEE 802.1X port authentication."
memoryHook: "Stuff a hotel receptionist's tiny room directory with 10,000 fake guest cards until she loses track of real rooms and starts shouting every guest's private mail over the lobby PA system!"
version: 1
tags:
  - cybersecurity
  - networking
  - mac-flooding
  - cam-table
  - port-security
  - layer-2
  - teletalk
  - written
---

## Problem Statement

What is **MAC flooding**? How can **MAC flooding** be prevented?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Smart Office Mail Clerk:** Imagine a quiet office floor with `24` desks connected through one central mail clerk. Normally, the clerk keeps a neat **pocket notebook** recording which desk number belongs to which employee (`Desk 1 -> Rahim`, `Desk 2 -> Nadia`, `Desk 3 -> Tariq`). When Rahim sends a private envelope to Nadia, the clerk glances at the notebook and walks straight to Desk 2—nobody else sees the envelope!

**Scene 2 -- The Notebook Overflow Trick:** Now imagine a nosy intruder sitting at Desk 12 wants to read everyone else's private envelopes. He knows the clerk's pocket notebook only holds `1,000` lines. So in two seconds flat, the intruder drops `5,000` fake junk envelopes onto the clerk's desk, each carrying a made-up return name (`FakeUser0001`, `FakeUser0002`, ...).
- The clerk faithfully writes down all the fake names until her notebook is **100% full**, pushing out the real entries for Rahim and Nadia!
- Now when Rahim sends a private note to Nadia, the clerk looks up Nadia, finds nothing in the overflowing notebook, panics, and photocopies the envelope to **every single desk on the floor**—including Desk 12, where the intruder happily reads it!

**Scene 3 -- Stopping the Trick Cold:** How does the office manager fix this permanently? Put a strict rule on every desk: **"Each desk is allowed at most ONE registered name in the notebook! If Desk 12 sends a second unknown name, immediately lock Desk 12's mail slot and sound an alarm!"**

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Central mail clerk delivering privately desk-to-desk | **Layer-2 Ethernet Switch** (sends frames only out the destination port). |
| Clerk's fixed-size pocket notebook (`Desk -> Name`) | **CAM Table (Content Addressable Memory / MAC Address Table)** — fast hardware lookup table mapping `MAC Address -> Switch Port`. |
| Flooding 5,000 fake return names to overflow the notebook | **MAC Flooding Attack** (e.g., using tools like `macof` sending forged source MAC frames). |
| Clerk panicking and sending copies to EVERY desk | **Fail-Open Behavior (Hub Mode)** — unknown unicast frames are flooded out all ports in the VLAN, enabling passive **Packet Sniffing**. |
| Capping each desk to 1 registered name & locking violators | **Switch Port Security** (`switchport port-security maximum 1`, violation `shutdown`/`restrict`) + **802.1X** authentication. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### How a MAC Flooding Attack Works Step by Step

```text
Normal Switch Operation:                  During MAC Flooding Attack:
+--------------------------------+        +--------------------------------+
| CAM Table (Valid Entries)      |        | CAM Table (100% FULL of FAKE)  |
| Port 1 -> AA:AA (Rahim)        |        | Port 12 -> 01:9F (Fake #1)     |
| Port 2 -> BB:BB (Nadia)        |  ===>  | Port 12 -> 4C:22 (Fake #2)     |
| Port 12 -> CC:CC (Attacker)    |        | ... 8,192 fake entries ...     |
+--------------------------------+        +--------------------------------+
Rahim -> Nadia goes ONLY to Port 2.       Nadia evicted! Switch FLOODS traffic
                                          to ALL ports -> Attacker sniffs it!
```

1. A Layer-2 switch dynamically learns devices by reading the **source MAC address** of every incoming Ethernet frame and storing `(MAC, Port, VLAN)` in its fixed-size **CAM table** (typically holding a few thousand entries).
2. The attacker injects thousands of Ethernet frames per second with **randomly generated source MAC addresses** into one switch port.
3. The CAM table fills completely, preventing legitimate MAC addresses from being learned (or aging/evicting valid entries).
4. Whenever the switch receives a frame whose destination MAC is not in the CAM table, it treats it as an **unknown unicast** and **floods** it out of every active port in the same VLAN (acting like an old Layer-1 Hub).
5. The attacker puts their NIC into **promiscuous mode** (e.g., Wireshark) and captures sensitive unencrypted LAN traffic destined for other hosts.

### How to Prevent MAC Flooding

1. **Enable Switch Port Security (Primary Defense):**
   - Cap the maximum number of MAC addresses allowed on each access port (typically `1` for a single PC, or `2` for IP Phone + PC).
   - Configure a violation action: **`shutdown`** (disables the port immediately into err-disabled state), **`restrict`** (drops offending frames and sends an SNMP/syslog alert), or **`protect`** (silently drops frames).
2. **Use Static or Sticky MAC Binding:**
   - Bind authorized device MAC addresses permanently (manually or via `mac-address sticky`) to specific switch ports so spoofed MACs are rejected.
3. **Deploy IEEE 802.1X Port-Based Network Access Control (NAC):**
   - Require every device/user to authenticate with a RADIUS server before the switch port accepts general Ethernet traffic.
4. **Disable Unused Switch Ports & Isolate VLANs:**
   - Administratively shut down unused wall jacks and assign them to an unused "parking" VLAN so an attacker cannot simply plug in anywhere.
5. **Encrypt Sensitive Traffic (Defense in Depth):**
   - Use TLS/HTTPS, SSH, and IPsec so even if Layer-2 sniffing occurs, captured packets remain unreadable ciphertext.

### Why This Works & Why Not

- **Why a switch floods instead of dropping unknown frames:** By Ethernet design, when a switch hasn't yet learned where a valid new host sits, flooding ensures connectivity works immediately ("fail-open"). MAC flooding weaponizes that helpful default behavior.
- **Why Port Security stops MAC flooding instantly:** Because the attacker's switch port is limited to `maximum 1` MAC address, the very **2nd** fake source MAC triggers the violation action before the CAM table can ever fill up!
- **Why Port Security must NOT be set to `maximum 1` on Trunk Ports:** A trunk port connecting two switches carries MAC addresses of hundreds of downstream users—applying a strict `1-MAC` cap belongs on **edge/access ports**, never uplink trunks!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **MAC Flooding** clearly: a Layer-2 switch attack that overwhelms the switch's **CAM (MAC address) table** using thousands of spoofed source MAC frames.
2. Explain the **impact**: the switch fails open into **hub-like flooding mode**, broadcasting unicast frames to all ports and letting the attacker sniff LAN traffic (plus causing network congestion/DoS).
3. List **4–5 concrete prevention measures**, putting **Switch Port Security (max MAC limit + violation mode)** first, followed by **Sticky/Static MACs**, **802.1X authentication**, **shutting down unused ports**, and **VLAN segmentation / encryption**.

### High-Yield Exam Traps
1. **Confusing MAC Flooding with ARP Spoofing:** MAC flooding fills the **switch's CAM table** with random fake MACs to force broadcast flooding; ARP spoofing poisons a **victim host's ARP cache** to impersonate the gateway!
2. **Saying MAC Flooding Attacks Routers:** Routers operate at Layer 3 (IP routing tables) and do not forward Layer-2 broadcasts across subnets—MAC flooding targets **Layer-2 Ethernet switches** within a VLAN.
3. **Forgetting the Term "CAM Table":** Mentioning **CAM (Content Addressable Memory) table** explicitly shows strong technical mastery to BUET/government exam graders.
