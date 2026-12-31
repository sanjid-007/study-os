---
id: titas-2024-q3
title: DHCP Starvation & Rogue DHCP Server Man-in-the-Middle (MITM) Attack & Defenses
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Network Attacks (DHCP Starvation & Rogue DHCP MITM)
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. Attacking a DHCP server to launch a Man-in-the-Middle (MITM) attack happens in two classic stages: (1) DHCP Starvation (DoS) floods the legitimate DHCP server with spoofed DHCPDISCOVER packets using thousands of random fake MAC addresses until its entire IP address pool is exhausted.\n2. (2) Rogue DHCP Server Deployment: Once the real DHCP server can no longer lease IPs (or loses the race), the attacker activates a fake DHCP server on the LAN that responds to victims' DHCPDISCOVER requests with a valid IP PLUS the attacker's own IP as the Default Gateway and DNS Server!\n3. Consequently, all victim outbound traffic and DNS queries flow silently through the attacker's machine (full MITM!). Primary defense: Enable Switch DHCP Snooping (Trust/Untrust ports) and Port Security (MAC limit)."
memoryHook: "Robbing a hotel check-in: first send 500 fake actors wearing different masks to book EVERY room at the real reception desk until it hangs a 'NO VACANCY' sign (DHCP Starvation), then set up a fake desk right beside the door handing new guests rooms where every hallway passes straight through your listening room (Rogue DHCP MITM)!"
version: 1
tags:
  - dhcp-starvation
  - rogue-dhcp
  - mitm
  - dhcp-snooping
  - cybersecurity
  - titas-gas
  - buet
  - written
---

## Problem Statement

Explain how an attacker exploits a **DHCP Server** to perform a **Man-in-the-Middle (MITM)** attack on a local network (including the two attack phases and network-level defenses).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Trusting Hotel Front Desk.**
Imagine an office LAN is like a busy hotel where every arriving guest shouts *"Hello! Which room is mine, and where is the exit door?"* (`DHCPDISCOVER`), and the official Front Desk Clerk replies with a free room key and the exact path to the main exit (`Default Gateway`) and phone directory (`DNS`). Notice one huge security flaw: the clerk **never checks IDs**, and guests blindly trust **whoever replies fastest**!

**Scene 2: Phase 1 -- Exhausting Every Room Key (`DHCP Starvation`).**
A cunning thief walks into the lobby wearing a disguise mask and asks for a room -> gets Room 101. Half a millisecond later, he swaps to Mask #2 -> gets Room 102! Within seconds, using 254 different fake masks, the thief grabs **every single room key in the hotel**! Now the real Front Desk Clerk hangs up a helpless **"SOLD OUT -- NO ROOMS LEFT"** sign!

**Scene 3: Phase 2 -- Setting Up a Fake Front Desk (`Rogue DHCP MITM`).**
Now the thief unfolds his own cardboard desk right inside the lobby. When a real employee walks in and shouts *"Need a room and the exit!"*, the real desk stays silent (it's out of keys!), so the thief smiles and hands over a room key — *except on the exit map, he writes **HIS OWN ROOM** as the Main Exit and Phone Directory!*
Now every single letter, password, and bank request the victim sends to the outside world walks **straight through the thief's room first**, gets quietly read/copied, and then gets forwarded to the real exit so the victim never notices a thing!

**Scene 4: Stopping the Thief Permanently (`DHCP Snooping`).**
How does a smart hotel stop this cold? The security guard at the hallway switch is given **one strict rule**: *"Room key offers (`DHCPOFFER`) are ONLY allowed to come out of **Port #1** (the official Front Desk)! Block any key offer coming from guest rooms, and limit each hallway port to at most 2 guests!"*

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Cybersecurity Term & What It Does |
|---|---|
| Flooding the real desk with 254 fake disguise masks until keys run dry | **Stage 1 -- DHCP Starvation Attack (DoS):** Floods spoofed `DHCPDISCOVER` packets with random source MAC addresses to exhaust the DHCP server's IP pool |
| Unfolding a fake desk that assigns the thief's own room as the Exit & Directory | **Stage 2 -- Rogue DHCP Server Spoofing:** Replies with poisoned `DHCPOFFER`/`DHCPACK` setting **Default Gateway = Attacker IP** and **DNS Server = Attacker IP** |
| Victim's outbound mail passing silently through thief's room before exiting | **Man-in-the-Middle (MITM) Interception:** Attacker enables IP forwarding, sniffs/modifies traffic, and routes packets onward to the real gateway |
| Security guard allowing key offers ONLY from official Port #1 | **DHCP Snooping (Layer-2 Switch Defense):** Marks the real DHCP server port as **Trusted** and drops all `DHCPOFFER`/`DHCPACK` frames from **Untrusted** user ports |
| Limiting how many distinct masks can walk through one wall jack | **Switch Port Security (`max-mac`) & DHCP Rate Limiting:** Blocks thousands of spoofed MAC addresses on a single switch port |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Two-Stage DHCP MITM Attack Workflow Diagram

```text
  STAGE 1: DHCP STARVATION (Exhaust Legitimate Pool)
  [Attacker] ===(254x DHCPDISCOVER w/ random spoofed MACs)===> [Real DHCP Server]
                                                                [IP Pool: 0 FREE!]

  STAGE 2: ROGUE DHCP SPOOFING -> FULL MITM
  [Victim PC] ---(1. Broadcast DHCPDISCOVER)-----------------> [Real DHCP: SILENT (empty)]
              <--(2. Poisoned DHCPOFFER: GW = Attacker_IP)---- [Attacker Rogue DHCP]
  [Victim PC] ===(3. ALL Internet Traffic)===================> [Attacker (Sniffs/Modifies)]
                                                                        |
                                                        (Forwards via IP Forwarding)
                                                                        v
                                                               [Real Router / Internet]
```

### Detailed Step-by-Step Mechanism

1. **Stage 1 -- DHCP Starvation Attack (Denial of Service):**
   - Because standard DHCP lacks authentication, the attacker uses a Layer-2 network testing framework (commonly demonstrated in security labs with tools like **`yersinia`** using `DHCP` discover-flooding mode) to transmit hundreds/thousands of **`DHCPDISCOVER`** requests per second, each bearing a newly randomized spoofed **MAC address**.
   - The legitimate DHCP server obediently leases out every IP address in its subnet scope (e.g., all 254 IPs of a `/24` LAN) to these nonexistent fake hosts.
   - Once the legitimate pool hits `0%` free, legitimate newly connecting clients cannot obtain IPs from the real server (a DoS by itself!).

2. **Stage 2 -- Rogue DHCP Server (MITM Poisoning):**
   - The attacker enables a **Rogue DHCP Server** on their own machine (configured with IP forwarding enabled so the victim's Internet still appears to work!).
   - When a victim joins the LAN and broadcasts `DHCPDISCOVER`, the starved legitimate server cannot respond — so the attacker's rogue server replies with **`DHCPOFFER` / `DHCPACK`**, leasing the victim a working IP address **but setting:**
     - **Default Gateway (Option 3)** = **Attacker's IP Address**
     - **DNS Server (Option 6)** = **Attacker's IP Address**
   - Every packet the victim sends outside the LAN now routes through the attacker first (**Man-in-the-Middle**), allowing traffic sniffing, DNS pharming (redirecting `bank.com` to a phishing clone), SSL stripping, and session hijacking!

### Layer-2 Network Defenses (How Engineers Prevent This Attack)

| Defense Mechanism | Where Configured | Exactly How It Blocks the Attack |
|---|---|---|
| **1. DHCP Snooping (Primary Defense)** | Managed Layer-2 Switch | Designates ONLY the legitimate DHCP server's switch port as **Trusted**; all user ports are **Untrusted**. Switch immediately **drops** any `DHCPOFFER` or `DHCPACK` originating from an Untrusted port (stopping Rogue DHCP 100%!) and builds a **DHCP Snooping Binding Table**. |
| **2. Port Security (MAC Address Limit)** | Switch Access Ports | Caps the maximum number of unique MAC addresses allowed on a single wall jack (e.g., `max = 2`), immediately stopping random-MAC **DHCP Starvation** floods! |
| **3. DHCP Snooping Rate Limiting & MAC Verification** | Switch Access Ports | Caps `DHCPDISCOVER` packets per second per port (e.g., `< 15 pps`) and verifies that the Ethernet source MAC matches the DHCP payload's `CHADDR` field! |
| **4. End-to-End Encryption (`HTTPS/TLS`, `DNSSEC/DoH`)** | Application / Endpoints | Even if MITM occurs on an untrusted Wi-Fi LAN, strict TLS/HSTS prevents attackers from reading encrypted banking payloads or credentials. |

### Why This Works & Why Not

- **Why Stage 1 (Starvation) usually precedes Stage 2 (Rogue Server):** If the real DHCP server still has free IPs, *both* the real server and the rogue server race to reply to the victim's `DHCPDISCOVER`. Starving the real server first guarantees **100% of new victims** receive the attacker's poisoned gateway instead of winning a coin-flip race!
- **Why simply putting a firewall at the Internet edge does NOT stop DHCP MITM:** DHCP operates strictly via **Layer-2 local LAN broadcasts** (`255.255.255.255`) inside the office switch — traffic never even reaches the perimeter Internet firewall! Therefore, prevention MUST be enforced right inside the **Layer-2 Access Switch** via **DHCP Snooping** and **Port Security**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Structure cleanly into TWO attack stages:**
   - **Stage 1 -- DHCP Starvation:** Spoofed MAC `DHCPDISCOVER` flood exhausts the legitimate server's IP pool (mentioning lab/audit awareness of Layer-2 frameworks like `yersinia`).
   - **Stage 2 -- Rogue DHCP MITM:** Attacker's fake DHCP server replies to victims with **Attacker IP as Default Gateway & DNS Server**, routing all traffic through the attacker (with IP forwarding enabled).
2. **Draw the crisp 2-stage flow diagram** (`Victim -> Attacker -> Real Gateway`).
3. **Close with the 2 gold-standard switch defenses:** **DHCP Snooping (Trusted vs. Untrusted ports)** and **Switch Port Security (MAC address limit)** — BUET security graders award top marks for defenses!

### High-Yield Exam Traps
1. **Describing ONLY DHCP Starvation Without Explaining How MITM Happens:** Starvation alone is just a **Denial of Service (DoS)**! To achieve **MITM**, you MUST explain Stage 2: deploying a **Rogue DHCP Server** that hands victims the **attacker's IP as their Default Gateway / DNS Server**!
2. **Forgetting IP Forwarding:** If the attacker forgets to forward the victim's traffic onward to the real router, the victim loses Internet completely (**DoS**), noticing the attack immediately instead of falling into a stealthy **MITM**!
3. **Confusing DHCP Snooping With ARP Inspection:** **DHCP Snooping** blocks Rogue DHCP servers (and builds the IP-to-MAC binding table); **Dynamic ARP Inspection (DAI)** uses that table to block ARP Spoofing!
