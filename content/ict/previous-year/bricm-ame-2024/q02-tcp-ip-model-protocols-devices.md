---
id: bricm-2024-q2
title: TCP/IP 4-Layer Model -- Layers, Protocols, and Networking Devices
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: TCP/IP Architecture
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. The TCP/IP model organizes internet communication into 4 practical layers from top to bottom: Application, Transport, Internet, and Network Access (Link) Layer.\n2. Core protocols by layer: Application (HTTP, HTTPS, FTP, SMTP, DNS, DHCP), Transport (TCP, UDP), Internet (IPv4/IPv6, ICMP, ARP), and Link (Ethernet, Wi-Fi, PPP).\n3. Key devices by layer: Link uses NICs, hubs, bridges, and Layer-2 switches; Internet uses routers and Layer-3 switches; Transport/Application use firewalls, load balancers, gateways, and servers."
memoryHook: "Sending a parcel overseas: write the letter (Application), put it in a tracked box (Transport), stamp the city address for postal hubs (Internet), and hand it to local delivery trucks (Link)."
version: 1
tags:
  - tcp-ip
  - network-layers
  - protocols
  - networking-devices
  - bricm
  - written
---

## Problem Statement

Explain the **TCP/IP model**, including its layers, the core protocols operating at each layer, and the networking devices associated with each layer.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Shipping a Handmade Gift Across Countries.**
Imagine you run a small Dhaka craft shop and want to ship a fragile glass lamp to a customer in Tokyo. Instead of personally carrying the lamp onto a plane, you rely on four separate teams who each handle one clear job without interfering in the others' work.

**Scene 2: The Four Teams in Action.**
- **Team 1 -- The Shop Counter (What You Are Sending):** You write the customer's invoice, attach the care instructions, and place the lamp in a display box. This team only cares about the product and message, not airplanes or street trucks.
- **Team 2 -- The Fragile-Packing Desk (Safe vs. Fast Delivery):** This desk asks a simple question: *"Do you want numbered, signed-for boxes where we resend anything broken, or just quick unnumbered envelopes?"* It splits large orders into numbered cartons and writes the exact apartment unit number on each carton.
- **Team 3 -- The International Sorting Hubs (Finding the City Path):** Sorting hubs in Dhaka, Singapore, and Tokyo only read the country and city postcode on the outside label. They choose the best flight path across borders from one hub to the next.
- **Team 4 -- Local Vans, Ships & Loading Docks (Moving on the Ground):** Local pickup vans, cargo ships, and loading gates move the box from one building to the very next hub over physical roads, sea lanes, or air strips.

**Scene 3: Unpacking at the Customer's Door.**
When the lamp reaches Tokyo, the four teams work in reverse: the local van drops it off, the Tokyo hub checks the city address, the packing desk verifies all numbered cartons arrived intact in order, and the customer finally opens the display box. Because each team has one strict job, you can swap a delivery van for a cargo drone without rewriting the invoice!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Shop counter preparing the product and invoice | **Layer 4 -- Application Layer:** Provides user-facing network services (web browsing, email, file transfer, name lookup) |
| Fragile-packing desk offering signed numbered boxes or fast envelopes | **Layer 3 -- Transport Layer:** Provides process-to-process delivery via ports (`TCP` for reliable ordered delivery, `UDP` for fast lightweight delivery) |
| International sorting hubs reading city postcodes to pick routes | **Layer 2 -- Internet Layer:** Handles logical addressing (`IP`) and routes packets across interconnected networks |
| Local vans, loading docks, and physical roads between neighbor hubs | **Layer 1 -- Network Access (Link) Layer:** Handles hop-to-hop physical transmission, MAC addressing, and framing over cables or Wi-Fi |
| Shipping rulebook each team follows | **Network Protocols (`HTTP`, `TCP`, `IP`, `Ethernet`):** Exact message formats and rules at each layer |
| Sorting hubs, loading docks, and security checkpoints | **Networking Devices (Routers, Switches, NICs, Firewalls, Gateways):** Hardware/software working at specific layers |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Architecture of the 4-Layer TCP/IP Model

```text
+-----------------------------------------------------------------------+
| 4. Application Layer  | Data    | HTTP, HTTPS, FTP, SMTP, DNS, DHCP   |
|    (User Services)    |         | Devices: Gateways, Proxies, Servers |
+-----------------------------------------------------------------------+
| 3. Transport Layer    | Segment | TCP, UDP                            |
|    (End-to-End Ports) |         | Devices: Firewalls, Load Balancers  |
+-----------------------------------------------------------------------+
| 2. Internet Layer     | Packet  | IP (IPv4/IPv6), ICMP, ARP, IGMP     |
|    (Logical Routing)  |         | Devices: Routers, L3 Switches       |
+-----------------------------------------------------------------------+
| 1. Network Access     | Frame / | Ethernet (802.3), Wi-Fi (802.11),   |
|    (Link / Physical)  | Bits    | PPP | Devices: NIC, Hub, Bridge,    |
|                       |         | L2 Switch, Modem, Access Point      |
+-----------------------------------------------------------------------+
```

### Detailed Layer-by-Layer Breakdown

1. **Application Layer (Top Layer -- Maps to OSI Layers 5, 6, 7):**
   - **Role:** Interfaces directly with user software to format, encrypt, manage sessions, and exchange application messages.
   - **Protocols:** `HTTP` / `HTTPS` (web pages), `FTP` (file transfer), `SMTP` / `POP3` / `IMAP` (email), `DNS` (domain name to IP resolution), `DHCP` (automatic IP assignment), `SSH` / `Telnet` (remote login).
   - **Devices / Systems:** Application gateways, proxy servers, web/mail/DNS servers, and web application firewalls (WAF).

2. **Transport Layer (Maps to OSI Layer 4):**
   - **Role:** Delivers data from a specific running process on the sender to a specific process on the receiver using **port numbers** (e.g., port `443` for HTTPS). Handles segmentation, error control, and flow/congestion control.
   - **Protocols:**
     - **TCP (Transmission Control Protocol):** Connection-oriented, reliable, ordered delivery with acknowledgments and retransmissions.
     - **UDP (User Datagram Protocol):** Connectionless, low-overhead, best-effort delivery used for DNS queries, live video/voice, and gaming.
   - **Devices:** Stateful firewalls (inspecting TCP/UDP ports and sessions), Layer-4 load balancers, and NAT gateways.

3. **Internet Layer (Maps to OSI Layer 3):**
   - **Role:** Assigns global logical **IP addresses**, wraps segments into **packets (datagrams)**, and determines the optimal path across multiple networks from source host to destination host.
   - **Protocols:** `IPv4` and `IPv6` (addressing and routing), `ICMP` (diagnostics like `ping` and `traceroute`), `ARP` (resolves IPv4 address to local MAC address), `IGMP` (multicast group management).
   - **Devices:** **Routers** and **Layer-3 switches**.

4. **Network Access / Link Layer (Bottom Layer -- Maps to OSI Layers 1 & 2):**
   - **Role:** Converts IP packets into **frames** with hardware **MAC addresses**, handles local error detection (CRC), controls medium access (CSMA/CD or CSMA/CA), and transmits raw bits as electrical voltages, light pulses, or radio waves.
   - **Protocols:** `Ethernet` (IEEE 802.3), `Wi-Fi` (IEEE 802.11), `PPP` (Point-to-Point Protocol).
   - **Devices:** Network Interface Cards (**NICs**), **Layer-2 Switches**, **Bridges**, **Hubs**, **Repeaters**, **Wireless Access Points**, and **Modems**.

### Concrete Walkthrough: Opening `https://example.com`

1. **Application Layer:** Browser prepares an `HTTPS GET /` request (after `DNS` resolves the domain to an IP).
2. **Transport Layer:** `TCP` opens a 3-way handshake to port `443` and attaches TCP headers (source port, destination port, sequence number).
3. **Internet Layer:** `IP` adds source IP and destination IP to form an IP packet; routers forward it hop by hop across ISPs.
4. **Link Layer:** Your Wi-Fi/Ethernet NIC wraps the packet into a frame with the local router's MAC address and sends raw bits over the cable or radio wave. At the server, each layer strips its own header in reverse order (**decapsulation**).

### Why This Works & Why Not

- **Why TCP/IP has 4 layers instead of OSI's 7:** TCP/IP was built from working internet protocols first and documented later. In real software, session tracking and data formatting (like TLS encryption and JSON/HTML encoding) happen naturally inside applications, so merging OSI's Session, Presentation, and Application layers into one Application layer avoids unnecessary overhead.
- **Why layering beats a single giant protocol:** Changing from copper Ethernet to fiber optics or Wi-Fi only updates the **Link Layer** — `IP`, `TCP`, and web browsers keep working without changing a single line of code.
- **Why a Layer-2 switch cannot replace a router:** A Layer-2 switch only reads local **MAC addresses** inside one LAN. Crossing between different IP networks (e.g., your home LAN to Google's network) requires an Internet-layer **router** that inspects IP addresses and routing tables.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Start with a crisp 2-line definition** stating that TCP/IP (Transmission Control Protocol / Internet Protocol) is the practical **4-layer** protocol suite powering the modern Internet.
2. **Draw the 4-layer stack diagram** clearly showing Layer Name, Data Unit (Data, Segment, Packet, Frame/Bits), Protocols, and Devices.
3. **Write 3–4 bullet points per layer** naming at least 2–3 protocols and 2–3 hardware/network devices for every layer.
4. **Add a 1-line OSI comparison note** showing how TCP/IP's 4 layers map to OSI's 7 layers.

### High-Yield Exam Traps
1. **Confusing 4-Layer vs. 5-Layer Models:** Classical TCP/IP (RFC 1122) has **4 layers** (Application, Transport, Internet, Network Access/Link). Some networking textbooks split the bottom layer into Data Link + Physical (5 layers) — always state the standard **4-layer** model first in job exams unless asked for 5 layers.
2. **Putting Routers at Link Layer or Switches at Internet Layer:** Standard switches and bridges work at the **Link Layer (MAC)**; routers work at the **Internet Layer (IP)**.
3. **Calling `ARP` an Application Protocol:** `ARP` sits at the boundary of the **Internet and Link layers** (it maps an IP address to a MAC address), never at the Application layer.
