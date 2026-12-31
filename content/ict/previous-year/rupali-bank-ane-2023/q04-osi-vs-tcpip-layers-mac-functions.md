---
id: rupali-ane-2023-q4
title: "OSI vs. TCP/IP Model, 4-Layer TCP/IP Architecture & MAC Sublayer Functions"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: Network Reference Models & Data Link MAC
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. OSI is a 7-layer theoretical reference model (ISO), whereas TCP/IP is a 4-layer practical Internet protocol suite (DoD/IETF) that merges OSI Layers 5-7 into Application and Layers 1-2 into Network Access.\n2. The 4 TCP/IP layers are Application (HTTP, DNS, SMTP, FTP, DHCP), Transport (TCP, UDP), Internet (IP, ICMP, ARP, OSPF, BGP), and Network Access (Ethernet, Wi-Fi, PPP).\n3. The MAC sublayer (lower half of Data Link Layer) handles hardware MAC addressing, framing, channel access control (CSMA/CD, CSMA/CA), and CRC error detection."
memoryHook: "OSI is the 7-floor architect's blueprint; TCP/IP is the 4-floor real Internet building; MAC is the building's loading-dock gatekeeper who stamps hardware IDs and keeps trucks from colliding."
tags:
  - osi-model
  - tcp-ip-model
  - mac-layer
  - networking-protocols
  - networking
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Differentiate between **OSI Model** and **TCP/IP Model**. Draw the diagram of **4 layers of TCP/IP Model** including the main function of each layer and related protocols. List some basic functions performed at the **MAC layer**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Floor Plans for an International Courier Company:** Imagine two different manuals for running a nationwide parcel service:
- **The 7-Step Ideal Textbook Manual:** A global standards committee designs a very detailed 7-department blueprint before anyone builds a single van: Customer Counter, Translation/Wrapping Desk, Appointment Scheduler, Delivery Guarantee Desk, Highway Routing Office, Local Street Truck, and Asphalt Roads. Every single job is split cleanly into its own room so students can study it easily.
- **The 4-Department Working Company:** Meanwhile, engineers actually building the real courier network already have working trucks and highways. They combine the first three customer rooms into one **Front Office**, keep **Delivery Tracking** and **Highway Routing** as two middle departments, and merge local street trucks and roads into one **Street & Road Operations** floor. It is simpler, battle-tested, and actually runs the world's deliveries every day.

**Scene 2 -- The Loading Dock Gatekeeper:** Down on the street floor, ten delivery vans share one narrow exit lane onto the main street. A sharp gatekeeper manages that shared lane:
1. Gives every van its permanent factory license plate so everyone knows who owns it.
2. Checks that the lane is clear before waving a van out so two vans never smash together.
3. Puts a clear "Start" and "End" sticker around each crate loaded onto a van.
4. Attaches a seal check so the next dock immediately spots if a crate got damaged in transit.
5. Lets emergency priority vans go out ahead of routine deliveries when traffic gets busy.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 7-department textbook manual | **OSI Model** (7-layer conceptual reference model developed by ISO). |
| 4-department working courier company | **TCP/IP Model** (4-layer practical Internet protocol suite). |
| Front Office (Customer + Wrapping + Scheduler) | **Application Layer** (combines OSI Application, Presentation, Session). |
| Delivery Tracking & Guarantee Desk | **Transport Layer** (end-to-end delivery via TCP / UDP). |
| Highway Routing Office | **Internet Layer** (logical IP addressing and packet routing). |
| Street & Road Operations | **Network Access / Link Layer** (combines OSI Data Link and Physical). |
| Loading dock gatekeeper | **MAC (Media Access Control) Sublayer** (lower sublayer of Data Link Layer). |
| Permanent factory license plate | **48-bit MAC Address** burned into each Network Interface Card (NIC). |
| Seal check for damaged crates | **FCS / CRC** (Frame Check Sequence / Cyclic Redundancy Check). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: OSI Model vs. TCP/IP Model

| Basis of Comparison | OSI Model | TCP/IP Model |
|---|---|---|
| **Full Name & Origin** | Open Systems Interconnection (ISO, 1984) | Transmission Control Protocol / Internet Protocol (DoD / ARPANET) |
| **Number of Layers** | **7 layers** (Application, Presentation, Session, Transport, Network, Data Link, Physical) | **4 layers** (Application, Transport, Internet, Network Access) |
| **Design Approach** | **Vertical / Model-first:** Model was designed first, then protocols were fitted to it | **Horizontal / Protocol-first:** Protocols were built first; model described them afterward |
| **Nature / Usage** | Conceptual reference and teaching/troubleshooting guide | Practical architecture powering the real Internet |
| **Session & Presentation** | Separate dedicated layers (Layers 5 and 6) | Merged into the **Application Layer** |
| **Data Link & Physical** | Separate dedicated layers (Layers 2 and 1) | Merged into the **Network Access (Link) Layer** |
| **Transport & Network Services** | Network layer supports both connectionless and connection-oriented; Transport is connection-oriented | Internet layer is strictly connectionless (IP); Transport supports both TCP (connection-oriented) and UDP (connectionless) |
| **Protocol Dependency** | Protocol-independent (generic framework) | Protocol-dependent (built specifically around TCP/IP protocols) |

### Part 2: 4-Layer TCP/IP Model Diagram, Main Functions & Protocols

```text
+-------------------------------------------------------------------------+
| LAYER 4: APPLICATION LAYER                                              |
| Main Function: Provides network services directly to user applications, |
|                data formatting, encryption, and session handling.       |
| Protocols: HTTP/HTTPS, DNS, DHCP, SMTP, POP3, IMAP, FTP, TFTP, SSH     |
+-------------------------------------------------------------------------+
                                   |
                                   v
+-------------------------------------------------------------------------+
| LAYER 3: TRANSPORT LAYER                                                |
| Main Function: End-to-end process delivery via port numbers,            |
|                segmentation, reliability, flow & congestion control.    |
| Protocols: TCP (reliable, connection-oriented), UDP (fast, connectionless)|
+-------------------------------------------------------------------------+
                                   |
                                   v
+-------------------------------------------------------------------------+
| LAYER 2: INTERNET LAYER                                                 |
| Main Function: Logical IP addressing, packet forwarding, routing across |
|                networks, and error/control messaging.                   |
| Protocols: IPv4/IPv6, ICMP, ARP, NAT, Routing: RIP, OSPF, EIGRP, BGP   |
+-------------------------------------------------------------------------+
                                   |
                                   v
+-------------------------------------------------------------------------+
| LAYER 1: NETWORK ACCESS LAYER (Link Layer)                              |
| Main Function: Physical transmission of bits over cable/wireless media, |
|                framing, MAC hardware addressing, and local error check. |
| Protocols/Standards: Ethernet (IEEE 802.3), Wi-Fi (802.11), PPP, ARP    |
+-------------------------------------------------------------------------+
```

### Part 3: Basic Functions Performed at the MAC Sublayer
The Data Link Layer (OSI Layer 2) has two sublayers: **LLC (Logical Link Control)** on top and **MAC (Media Access Control)** at the bottom. Key MAC sublayer functions:
1. **Physical (MAC) Addressing:** Assigns and uses unique 48-bit hardware addresses (MAC addresses) on every NIC to identify source and destination devices on the same local segment.
2. **Media Access Control / Arbitration:** Coordinates who can transmit on a shared medium to prevent or resolve collisions using contention-based methods (**CSMA/CD** in wired Ethernet, **CSMA/CA** in Wi-Fi) or controlled methods (token passing/polling).
3. **Frame Delimiting & Recognition:** Encapsulates network packets into Layer 2 frames by adding headers (preamble, Start Frame Delimiter, source/destination MAC, EtherType) and trailers so receivers recognize frame boundaries in the raw bitstream.
4. **Error Detection:** Computes and appends a **Frame Check Sequence (FCS)** using **CRC (Cyclic Redundancy Check)** to detect corrupted frames and drop damaged ones.
5. **Flow Control (Link-Level):** Supports pause frames (e.g., IEEE 802.3x) so a fast sender does not overwhelm a slower local receiver buffer.
6. **Priority Handling (QoS):** Supports frame priority tagging (e.g., IEEE 802.1p / 802.1Q VLAN priority) so delay-sensitive traffic like VoIP gets faster medium access.

### Why This Works & Why Not
- **Why engineers still teach OSI even though the Internet runs TCP/IP:** OSI's strict separation of Layer 1 (cables/signals) and Layer 2 (switches/MAC frames) makes troubleshooting far clearer ("Is it a Layer 1 dead cable or a Layer 2 VLAN mismatch?") than TCP/IP's bundled Network Access layer.
- **Why MAC addresses cannot replace IP addresses:** MAC addresses are flat hardware IDs valid only inside one local network hop; IP addresses are hierarchical and routable across the entire global Internet.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **OSI vs. TCP/IP Table** (6 crisp rows: layers, origin, approach, merging, protocol dependency, usage).
2. **Boxed 4-Layer TCP/IP Diagram** clearly naming each layer, its 1-line main function, and 3-5 protocols per layer.
3. **6 Bulleted MAC Sublayer Functions** (MAC addressing, channel access/CSMA, framing, CRC/FCS error detection, link flow control, priority handling).

### Common Exam Traps
- **Drawing 5 layers when the prompt asks for 4 layers:** Always check the question -- this prompt explicitly says **4 layers of TCP/IP Model** (Application, Transport, Internet, Network Access).
- **Putting IP routing at the MAC layer:** MAC handles *hop-to-hop local delivery* inside a LAN; *end-to-end routing* across networks belongs to the Internet/Network Layer (IP).
- **Confusing LLC with MAC:** LLC interfaces upward with Network Layer protocols; MAC interfaces downward with the Physical Layer and hardware medium.
