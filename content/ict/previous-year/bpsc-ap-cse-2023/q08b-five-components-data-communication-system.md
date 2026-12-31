---
id: bpsc-ap-cse-2023-q8b
title: Five Components of a Data Communication System With Block Diagram
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Fundamentals of Data Communication Systems
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 16
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Data Communication System exchanges binary data between two or more devices through a transmission medium, governed by five essential components.\n2. The five components are: (1) Message (the information being sent), (2) Sender (source device), (3) Receiver (destination device), (4) Transmission Medium (physical/wireless channel), and (5) Protocol (shared rules governing syntax, semantics, and timing).\n3. Without a shared Protocol, two connected devices can send raw signals across a wire yet fail completely to understand each other — just like two people speaking unrelated languages on a working phone call."
memoryHook: "Calling your grandmother on the phone needs all 5 pieces: You (Sender), Grandmother (Receiver), Your Birthday Wish (Message), the Phone Line/Cellular Tower (Transmission Medium), and Speaking the Same Language & Taking Turns (Protocol)!"
version: 1
tags:
  - data-communication
  - five-components
  - protocol
  - transmission-medium
  - networking
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

Name and define the **five components of a Data Communication System** with a **necessary diagram**. *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Two Friends Talking Over a Phone Line:** Imagine Rafi in Dhaka calling his friend Tarek in Rajshahi to tell him, *"Our train leaves at 8:30 AM from Platform 4."* Look closely at what makes that tiny phone call succeed — five exact pieces have to work together:
1. **The News Itself:** The words *"Our train leaves at 8:30 AM from Platform 4"* — the actual information worth sharing.
2. **The Speaker:** Rafi, who speaks the news into his phone.
3. **The Listener:** Tarek, whose phone receives the sound so he can hear it.
4. **The Path Between Them:** The cellular radio waves and underground fiber cables carrying Rafi's voice all the way from Dhaka to Rajshahi.
5. **The Agreed Rules & Shared Language:** Both friends speak Bangla, say *"Hello?"* to confirm the line is clear, pause so they don't talk over each other, and say *"Got it!"* when they understand.

**Scene 2 — What Happens If Even ONE Piece Is Missing:** Suppose the phone cable works perfectly, Rafi speaks loudly, and Tarek listens carefully — **except** Rafi speaks Japanese while Tarek only understands Bangla! The voice arrives loud and clear, yet zero real communication happens because the **5th piece (the shared set of rules)** is missing!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| The actual train-time news being shared | **1. Message** (text, numbers, images, audio, video — encoded as binary data). |
| Rafi speaking into his phone | **2. Sender** (transmitting device: computer, smartphone, server, sensor). |
| Tarek listening on his phone | **3. Receiver** (destination device: computer, printer, TV, server). |
| Cellular radio waves & underground fiber cables | **4. Transmission Medium** (wired: UTP, coaxial, fiber; wireless: Wi-Fi, radio, satellite). |
| Shared language, saying "Hello?", taking turns, confirming receipt | **5. Protocol** (agreed communication rules defining **Syntax**, **Semantics**, and **Timing** — e.g., TCP/IP, HTTP). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Block Diagram of a Data Communication System

```text
  +--------------------+                                    +--------------------+
  |      PROTOCOL      | <====== Agreed Rules (Step 1..N) =>|      PROTOCOL      |
  | Rule 1: Syntax     |                                    | Rule 1: Syntax     |
  | Rule 2: Semantics  |                                    | Rule 2: Semantics  |
  | Rule 3: Timing     |                                    | Rule 3: Timing     |
  +---------+----------+                                    +----------+---------+
            |                                                          |
            v                                                          v
  +--------------------+          [   Message   ]           +--------------------+
  |       SENDER       | =================================> |      RECEIVER      |
  | (Source Device)    |        Transmission Medium         | (Destination Dev.) |
  +--------------------+    (Copper, Fiber, or Wireless)    +--------------------+
```

### Detailed Definition of All Five Components

1. **Message:**
   - The **information (data) to be communicated** from sender to receiver.
   - Popular forms include **text, numbers, images, audio, and video**, all converted into binary bit streams (`0`s and `1`s) for digital transmission.

2. **Sender (Source / Transmitter):**
   - The **device that creates, encodes, and transmits the data message** onto the communication channel.
   - *Examples:* Computer, workstation, smartphone, web server, video camera, IoT sensor.

3. **Receiver (Destination / Sink):**
   - The **device that receives the incoming signal** from the medium and decodes it back into usable information.
   - *Examples:* Computer, mobile phone, network printer, smart TV, database server.

4. **Transmission Medium (Channel):**
   - The **physical path by which a message travels from sender to receiver**.
   - Divided into two categories:
     - **Guided (Wired) Media:** Twisted-pair cable (UTP/STP), coaxial cable, fiber-optic cable.
     - **Unguided (Wireless) Media:** Radio waves (Wi-Fi, Bluetooth, 4G/5G), microwaves, infrared, satellite links.

5. **Protocol:**
   - A **formal set of rules and conventions that govern data communication** between sender and receiver — representing an agreement between the communicating devices.
   - Every protocol defines three key elements:
     - **Syntax:** Format and structure of the data (header layout, bit order).
     - **Semantics:** Meaning of each section of bits and what action to take (e.g., an address vs. error flag).
     - **Timing:** *When* data should be sent and *how fast* (bit rate, synchronization, timeouts).
   - *Examples:* **TCP/IP**, **HTTP/HTTPS**, **Ethernet (IEEE 802.3)**, **SMTP**, **DNS**.

### Four Fundamental Characteristics of Effective Data Communication *(Bonus Context)*
A good data communication system achieves **Delivery** (reaches the right destination), **Accuracy** (arrives unaltered), **Timeliness** (arrives without harmful delay), and low **Jitter** (consistent packet arrival intervals for audio/video).

### Why This Works & Why Not

- **Why Protocol is the non-negotiable 5th component:** Two computers linked by a brand-new fiber-optic cable are merely *connected*, NOT *communicating*. Without a shared protocol (agreeing on voltage levels, framing, error checks, and byte order), the receiver receives meaningless noise.
- **Why separating Medium from Protocol works:** Because protocols sit logically above the transmission medium, the exact same HTTP/TCP message can travel seamlessly over Wi-Fi in your home, fiber optics under the ocean, and 5G to a friend's phone!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a 1-line definition of **Data Communication** (exchange of data between two devices via a transmission medium).
2. Draw the classic **5-Component Diagram** clearly showing **Sender**, **Receiver**, **Message**, **Transmission Medium**, and **Protocol** boxes perched cleanly above both Sender and Receiver!
3. Define all **5 components** clearly with 2–3 examples each, and explicitly mention the 3 key elements of a Protocol (**Syntax, Semantics, Timing**) for a crisp full-marks finish.

### High-Yield Exam Traps
- **Trap 1 — Leaving out "Protocol" (naming only 4 hardware/data items):** Students frequently write Sender, Receiver, Message, Medium and get stuck on #5 (guessing "Encoder" or "Router"). The canonical 5th component is ALWAYS **Protocol**!
- **Trap 2 — Drawing Protocol inside the wire instead of across Sender & Receiver:** Protocol rules live on **both the Sender and Receiver** (governing how both sides format and interpret the message), while the **Message** travels over the **Transmission Medium**.
