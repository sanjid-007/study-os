---
id: cb-so-it-2024-q12
title: Network Devices Explained (Repeater, Hub, Bridge, Switch & Router)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI Layer Devices, Collision Domains & Broadcast Domains
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 12
hasErrata: false
inMistakeVault: true
quickSummary: "1. Layer 1 (Physical): Repeater regenerates weak signals on 2 ports; Hub is a multi-port repeater blindly flooding every signal to all ports (1 shared collision domain + 1 broadcast domain, half-duplex).\n2. Layer 2 (Data Link): Bridge (2-4 ports, software) and Switch (many ports, fast ASIC hardware) learn MAC addresses to send frames only to the target port (1 collision domain per port, still 1 broadcast domain unless VLANs are configured).\n3. Layer 3 (Network): Router inspects destination IP addresses to connect DIFFERENT networks/subnets, breaks BOTH collision and broadcast domains, and picks the optimal path via a routing table."
memoryHook: "Corridor relay shouter = Repeater; 4-way hallway megaphone = Hub; two-wing clipboard guard = Bridge; express private-chute mailroom = Switch; inter-city post-office navigator = Router."
version: 2
tags:
  - networking
  - network-devices
  - osi-model
  - switch-vs-router
  - collision-domain
  - combined-bank
  - written
---

## Problem Statement

**Briefly describe the following network devices: Repeater, Hub, Bridge, Switch, and Router.**

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine five increasingly clever postal helpers trying to carry messages inside a growing university campus -- and eventually out to other cities!

**Helper 1: The Corridor Relay Shouter (Fixing Fading Voices)**
A student stands at one end of a dark, 200-meter hallway and shouts a message toward a friend at the far end. Halfway down, the voice grows faint and garbled. So the university stations a helper right at the 100-meter mark. This helper does **not** care who is speaking or what the message is about -- she simply listens to the faint syllables, clears out the static, and **shouts the exact same words fresh and loud** down the remaining 100 meters so the friend hears them clearly.

**Helper 2: The Four-Way Hallway Megaphone (Connecting Several Rooms Cheaply)**
Next, four dorm rooms open onto a central hallway intersection. A cheap helper stands in the middle holding a giant megaphone. Whenever Student A pokes his head out and whispers a secret meant only for Student B, the megaphone helper **blares that message down ALL three other hallways at once**! Everyone overhears everyone else's private talk. Even worse, because the hallway is narrow, if Student A and Student C start speaking at the exact same second, their voices smash together into unreadable noise, and both must stop, wait a random moment, and try again!

**Helper 3: The Two-Wing Clipboard Guard (Stopping Unnecessary Cross-Traffic)**
As the dorm gets noisy, the warden hangs a heavy wooden door separating the **East Wing** from the **West Wing** and places a smart guard at the door with a **clipboard**. Every time someone talks, the guard quietly writes down which wing that person lives in. Now, if Rahim in the East Wing sends a note to Karim -- who is *also* in the East Wing -- the guard checks his clipboard, sees both names are on the same side, and **keeps the door shut** so the West Wing stays completely peaceful! He only opens the door when a note is addressed to someone in the opposite wing (or to a newcomer not yet on his clipboard).

**Helper 4: The High-Speed Private-Chute Mailroom (One Dedicated Lane Per Desk)**
A single two-wing door still gets crowded when 24 busy students share one wing. So the university replaces the megaphone and the wooden door with a **lightning-fast central mailroom** connected by **24 private pneumatic tubes -- one dedicated tube to every single student's desk**! The mailroom keeps an instant lookup board matching every student's permanent room nameplate to their tube number. When Student 1 sends a sealed note to Student 14, the mailroom reads the nameplate and shoots the note **exclusively down Tube #14** -- nobody else hears it! Meanwhile, Student 3 and Student 9 can send notes back and forth at the exact same instant without ever colliding, and each student can send and receive simultaneously down twin tubes. *(There is only one exception: if a student stamps "ANNOUNCEMENT FOR EVERYONE IN THIS BUILDING!" on an envelope, the mailroom still sends a copy down all 24 tubes.)*

**Helper 5: The Inter-City Post Office with Highway Maps (Connecting Separate Campuses)**
Finally, a student in the Dhaka campus wants to send a parcel to a completely separate campus in Chattogram. The dorm mailroom only knows individual room nameplates inside its own building -- it has no clue how to drive to another city! So the envelope goes to the **Main City Post Office**. Unlike the dorm mailroom, the post office ignores local room nameplates, reads the **City & Street Zip Code** on the outer box, checks its giant wall of **highway road maps**, picks the fastest unblocked highway to the next city's post office, and re-labels the local courier tag for the next truck hop. Best of all, it **slams the door shut on noisy building-wide announcements** -- a "free pizza in Building A!" shout in Dhaka never leaks out onto the national highway to bother Chattogram!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Corridor Relay Shouter refreshing fading words** | **Repeater (OSI Layer 1 -- Physical)** -- regenerates and re-times weakened electrical/optical bit streams across 2 ports to extend cable length. |
| **Four-Way Hallway Megaphone blasting to all rooms** | **Hub (OSI Layer 1 -- Physical)** -- a multi-port repeater that floods every incoming bit out all other ports; half-duplex with 1 shared collision domain. |
| **Two voices smashing together in one narrow hallway** | **Collision Domain** -- a shared network segment where simultaneous transmissions collide and corrupt each other (handled via CSMA/CD in legacy Ethernet). |
| **Two-Wing Guard with a clipboard of names** | **Bridge (OSI Layer 2 -- Data Link)** -- connects 2-4 LAN segments, inspects **MAC addresses**, and filters local traffic so each segment becomes a separate collision domain. |
| **Student's permanent room nameplate** | **MAC Address (Physical / Layer-2 Address)** -- factory-burned 48-bit hardware address used by Bridges and Switches inside a local network. |
| **Lightning-fast 24-tube Mailroom with lookup board** | **Switch (OSI Layer 2 -- Data Link)** -- hardware-accelerated (ASIC) multi-port bridge with a **MAC Address Table (CAM table)**; full-duplex, 1 dedicated collision domain per port. |
| **"Announcement for everyone in this building!"** | **Layer-2 Broadcast (`FF:FF:FF:FF:FF:FF`) & Broadcast Domain** -- frames flooded to all ports in a LAN/VLAN (Switches forward broadcasts; Routers stop them!). |
| **City Post Office reading City Zip Codes & Highway Maps** | **Router (OSI Layer 3 -- Network)** -- reads **IP addresses**, consults its **Routing Table**, connects distinct IP networks/subnets, and breaks **both** collision and broadcast domains. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Network Topology & OSI Layer Progression

```
  [PC A] ---- [Repeater] ---- [PC B]        <-- Layer 1: Clean bit regeneration only

  [PC C] \
  [PC D] --- [ Hub ] --- (Floods ALL ports; Half-Duplex; 1 Collision Domain!)
  [PC E] /

  LAN Seg 1 --- [ Bridge ] --- LAN Seg 2    <-- Layer 2: Software MAC filtering (2-4 ports)

  [PC 1] \                                      [LAN 1: 192.168.1.0/24]
  [PC 2] === [ Switch ] ============================= [ Router ] === (WAN / Internet)
  [PC 3] /    (L2: ASIC MAC Table,              (L3: IP Routing Table,
               1 Collision Domain/port)          Breaks BOTH Collision & Broadcast Domains!)
```

### Detailed Description of All Five Devices

#### 1. Repeater (OSI Layer 1 -- Physical Layer)
- **Function:** Regenerates (re-shapes, re-times, and re-transmits) attenuated digital signals so frames can travel past a cable's maximum physical reach (e.g., beyond `100 m` for Ethernet UTP).
- **How It Works:** Operates purely on raw bits/voltages with zero protocol awareness -- it never inspects MAC or IP headers and performs no filtering.
- **Key Distinction:** Unlike an analog **amplifier** (which boosts noise along with the signal), a digital **repeater** reconstructs a clean copy of the original bit pattern. Both connected segments share the **same collision domain** and **same broadcast domain**.

#### 2. Hub (OSI Layer 1 -- Physical Layer)
- **Function:** Acts as a **multi-port repeater** providing a central wiring star point in legacy Ethernet LANs.
- **How It Works:** Any electrical signal arriving on one port is blindly copied and broadcast out **all other active ports** simultaneously.
- **Limitations:** Runs strictly in **half-duplex**, forces all attached PCs to share total bandwidth (e.g., 10/100 Mbps divided among everyone), creates **one giant collision domain** (heavy CSMA/CD collisions), and provides zero local privacy because any NIC in promiscuous mode can sniff all traffic. Virtually obsolete today, superseded by switches.

#### 3. Bridge (OSI Layer 2 -- Data Link Layer)
- **Function:** Connects two (or a few, typically 2-4) LAN segments into one logical LAN while intelligently **filtering** frames based on hardware addresses.
- **How It Works:** Inspects each incoming frame's **source MAC address** to dynamically learn which port/segment each device resides on. When checking the **destination MAC address**:
  - Same segment as source -> **filters (drops)** the frame so it doesn't clutter the other side.
  - Different segment -> **forwards** the frame across.
  - Unknown unicast or broadcast (`FF:FF:FF:FF:FF:FF`) -> **floods** out the other port(s).
- **Domain Impact:** Splits the network into **separate collision domains** (1 per port/segment), but all segments still remain inside **one shared broadcast domain**. Usually software-based, making it slower than modern switches.

#### 4. Switch (OSI Layer 2 -- Data Link Layer)
- **Function:** The modern backbone of local area networks -- essentially a **high-speed, hardware-accelerated (ASIC) multi-port bridge** (commonly 8, 24, or 48 ports).
- **How It Works:** Maintains an ultra-fast **MAC Address Table (CAM table)** in silicon mapping every connected device's MAC address to its exact switch port. Incoming unicast frames are forwarded **exclusively out the single target port**.
- **Advantages & Domain Impact:** Operates in **full-duplex** (simultaneous send & receive), dedicates full wire-speed bandwidth to every port, and gives **every single port its own collision domain** (eliminating Ethernet collisions). *(Note: A standard Layer-2 switch still floods broadcasts to all ports within the same VLAN -> 1 broadcast domain by default; managed switches create multiple broadcast domains using **VLANs**, and Layer-3 switches add hardware routing.)*

#### 5. Router (OSI Layer 3 -- Network Layer)
- **Function:** Connects **two or more distinct logical IP networks or subnets** (e.g., office LAN to ISP WAN, or Dept 1 subnet to Dept 2 subnet) and determines the optimal path across an internetwork.
- **How It Works (Packet-Hop Walkthrough):**
  1. Receives a Layer-2 frame and strips off the incoming L2 header/trailer.
  2. Reads the **destination IP address** in the Layer-3 header and performs a **Longest Prefix Match** in its **Routing Table** (populated statically or via dynamic protocols like OSPF, EIGRP, or BGP).
  3. Decrements the IP **TTL (Time-to-Live)** field (dropping the packet if TTL reaches 0 to prevent infinite loops).
  4. Re-encapsulates the IP packet inside a **new Layer-2 frame** addressed to the next hop's MAC address and transmits it out the exit interface.
- **Domain Impact:** Breaks **BOTH collision domains AND broadcast domains** (routers never forward standard Layer-2 broadcasts across interfaces by default). Also provides firewalling/ACLs, NAT, DHCP relay, and connects dissimilar physical media (e.g., Ethernet LAN to Fiber WAN).

### Master Comparison Table

| Device | OSI Layer | Address Inspected | Forwarding Logic | Collision Domains | Broadcast Domains | Duplex / Speed |
|---|---|---|---|---|---|---|
| **Repeater** | Layer 1 (Physical) | None | Regenerates raw bits to other port | 1 shared | 1 shared | Shared |
| **Hub** | Layer 1 (Physical) | None | Floods raw signal to **all** other ports | 1 shared | 1 shared | Half-duplex (shared BW) |
| **Bridge** | Layer 2 (Data Link) | **MAC** | Software-filters between 2-4 segments | **1 per port** | 1 shared | Mostly half/mixed |
| **Switch** | Layer 2 (Data Link) | **MAC** | Hardware ASIC forwards to **exact target port** | **1 per port** | 1 (or 1 per VLAN) | **Full-duplex** (dedicated BW) |
| **Router** | Layer 3 (Network) | **IP** | Routes across **different networks** via Routing Table | **1 per interface** | **1 per interface** (blocks L2 broadcasts) | Full-duplex, inter-network |

### Why This Works & Why Not Other Approaches

- **Why did Switches completely replace Hubs and Bridges?** A Hub wastes bandwidth by repeating every bit everywhere and suffers severe collisions under load; a Bridge only has 2-4 slow software-processed ports. A Switch gives every single host a dedicated full-duplex ASIC path at almost the same price -- zero collisions, higher security, and wire-speed throughput.
- **Why can't a giant Layer-2 Switch replace a Router across the Internet?** MAC addresses are flat (non-hierarchical) hardware serial numbers -- a switch would need to memorize billions of global MAC addresses and every ARP broadcast on Earth would flood every computer simultaneously! Routers solve global scale using **hierarchical IP prefixes** (summarized routes) and hard **broadcast boundaries**.

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. Write a clean **3-4 line subsection for each of the 5 devices** in ascending OSI order (Repeater -> Hub -> Bridge -> Switch -> Router), always stating: **(a) OSI Layer**, **(b) Address used (None / MAC / IP)**, **(c) Core forwarding behavior**, and **(d) Collision/Broadcast domain effect**.
2. Close with the **5-row Master Comparison Table** -- examiners grade OSI layers and domain columns almost instantaneously!

### High-Yield Exam Traps
- **Counting Collision & Broadcast Domains (Top MCQ!):**
  - **8-port Hub:** `1` Collision Domain, `1` Broadcast Domain.
  - **24-port Switch (no VLANs):** `24` Collision Domains, `1` Broadcast Domain.
  - **Router with 4 active ports:** `4` Collision Domains, `4` Broadcast Domains.
- **What Changes at Every Router Hop?** Source/Destination **MAC addresses change at every single hop** (local link delivery), whereas Source/Destination **IP addresses stay constant end-to-end** (unless NAT translates them).
- **Repeater vs. Amplifier:** An analog **amplifier** boosts both signal AND noise; a digital **repeater** regenerates a fresh, clean digital bit pattern.
- **Unknown Unicast on a Switch:** If a switch does NOT yet have the destination MAC address in its CAM table, it behaves momentarily like a hub for that frame -- **flooding it out all ports except the incoming port** until the target replies and gets learned!
