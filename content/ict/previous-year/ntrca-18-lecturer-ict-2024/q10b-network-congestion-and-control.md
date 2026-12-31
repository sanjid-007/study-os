---
id: ntrca18-lec-2024-q10b
title: Network Congestion -- Definition, Causes & Open-Loop vs. Closed-Loop Control Methods
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network Congestion Control
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 20
hasErrata: false
inMistakeVault: false
quickSummary: "1. Network Congestion occurs when too many packets are injected into a network simultaneously, exceeding router buffer/link capacity and causing long queueing delays, packet drops, retransmissions, and a sharp drop in useful throughput (Congestion Collapse).\n2. Open-Loop Congestion Control prevents congestion BEFORE it happens (no live feedback) using Traffic Shaping (Leaky Bucket & Token Bucket), Admission Control, Retransmission & Window Policies.\n3. Closed-Loop Congestion Control detects and relieves congestion AFTER it starts (using live feedback) via Choke Packets, Backpressure, Implicit/Explicit Signaling (ECN/RED), and TCP Congestion Control (Slow Start, Congestion Avoidance AIMD, Fast Retransmit & Fast Recovery)."
memoryHook: "Rush-hour highway traffic jam: Open-Loop puts metered entry ramps BEFORE cars enter the bridge (Leaky/Token Bucket), while Closed-Loop watches overhead traffic cameras and flashes slow-down signs the second queues build up (Choke Packets, ECN & TCP AIMD)!"
version: 1
tags:
  - congestion-control
  - leaky-bucket
  - token-bucket
  - tcp-aimd
  - networking
  - ntrca
  - written
---

## Problem Statement

What is **Network Congestion**? Discuss the methods used to **control congestion** in a computer network (covering both **Open-Loop** and **Closed-Loop** techniques).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Gridlock on the Padma Bridge Toll Plaza.**
Imagine a highway bridge that can smoothly carry **100 cars per minute**.
- When `50` cars/min arrive, all `50` breeze right across!
- When `90` cars/min arrive, all `90` cross smoothly!
- Now suddenly `250` cars/min flood the bridge entrance at once! Waiting lanes overflow, cars honk, bumpers block side exits, impatient drivers leave and re-enter the queue (`retransmissions`), and suddenly only **20 cars/min** actually make it across! More cars trying to enter made *fewer* cars arrive — that exact vicious traffic jam is **Network Congestion**!

**Scene 2: Two Families of Traffic Solutions.**
Highway engineers fight gridlock using two complementary strategies:
1. **Prevent Jam Before Cars Even Enter (`Open-Loop`):**
   - Put a **steady drip-meter gate** at the ramp that releases exactly `1` car every second no matter how huge a burst arrives (**Leaky Bucket**), OR hand out saved entry tickets so brief bursts of cars can pass smoothly (**Token Bucket**).
   - Refuse extra tourist buses during Eid rush hour (**Admission Control**).
2. **React Live Once a Jam Starts Forming (`Closed-Loop`):**
   - Station a police officer halfway across the bridge who radios back to the entrance ramp: *"Bridge is 80% full — cut incoming speed in half right now!"* (**Choke Packet / Explicit Congestion Notification**).
   - Or drivers themselves start cautiously (1 car -> 2 -> 4 -> 8), cruise linearly once busy, and **immediately slam their speed in half** the moment a car gets dropped (**TCP Slow Start + AIMD**)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Networking Term & What It Does |
|---|---|
| Too many cars flooding the bridge so useful crossings plummet | **Network Congestion & Congestion Collapse:** Offered load exceeds router buffer/bandwidth capacity, spiking latency and packet loss |
| Controlling entry BEFORE congestion happens (no feedback loop) | **Open-Loop Congestion Control (Prevention):** Traffic shaping (`Leaky Bucket`, `Token Bucket`), Admission Control, Retransmission Policy |
| Steady 1-car/sec drip gate turning bursts into constant flow | **Leaky Bucket Algorithm:** Buffers bursty traffic and outputs packets at a strict constant rate (drops overflow) |
| Saved ticket gate allowing controlled short bursts | **Token Bucket Algorithm:** Tokens accumulate at rate $r$ up to bucket size $B$; allows short bursts while capping long-term average rate |
| Watching live jams and signaling senders to slow down | **Closed-Loop Congestion Control (Alleviation):** Backpressure, **Choke Packets**, **ECN/RED**, and **TCP Congestion Control** |
| Starting fast (`1->2->4`), growing linearly (`+1`), cutting speed in half (`÷2`) on loss | **TCP Congestion Control (`Slow Start` + `AIMD`):** Exponential probe -> Additive Increase (`+1 MSS/RTT`) -> Multiplicative Decrease (`cwnd / 2`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition & Performance Curve

**Network Congestion** is a degraded network state that occurs when the total volume of packets transmitted into the network exceeds the capacity of routers' queues and transmission links. This causes **router buffer overflow**, **high queueing delay**, **packet drops**, and wasteful **retransmissions** that can spiral into **Congestion Collapse** (throughput plunges toward zero even as offered load climbs).

```text
  Throughput ^         ___________ Ideal Capacity
             |        /
             |       /    ..... Actual (With Congestion Control)
             |      /   .'
             |     /   /  \
             |    /   /    \___ Congestion Collapse (Uncontrolled!)
             +---+----+--------+---------------------> Offered Load
                   Moderate   Heavy Overload
```

---

### Two Main Categories of Congestion Control Techniques

#### Category 1: Open-Loop Congestion Control (Prevention -- Before Congestion Occurs)
Applies proactive design policies at source or network entry without waiting for live congestion feedback:
1. **Traffic Shaping (Leaky Bucket & Token Bucket):**
   - **Leaky Bucket:** Smooths bursty incoming packets into a strict **constant output rate** (like water dripping out of a tiny hole at the bottom of a bucket); excess packets overflowing the bucket are discarded.
   - **Token Bucket:** Adds tokens to a bucket at a steady rate; each outgoing packet consumes a token. Idle periods save up tokens, permitting **controlled short bursts** while strictly bounding the long-term average rate!
2. **Admission Control:** In virtual-circuit / QoS networks, routers reject new connection requests if existing links cannot guarantee enough bandwidth without congesting active flows.
3. **Retransmission & Window Policies:** Using well-tuned retransmission timers (avoiding premature duplicate packets) and **Selective Repeat** instead of Go-Back-N prevents flooding a busy network with redundant copies.

#### Category 2: Closed-Loop Congestion Control (Detection & Recovery -- After Congestion Starts)
Monitors live network load (queue lengths, packet drops, round-trip time) and dynamically throttles senders:
1. **Backpressure (Hop-by-Hop):** A congested router tells its immediate upstream neighbor router to stop sending; the stop signal ripples backward hop-by-hop to the source (works best in virtual-circuit networks).
2. **Choke Packet (ICMP Source Quench / Direct Feedback):** A congested router sends a dedicated warning packet directly back to the source host telling it to cut its sending rate.
3. **Explicit Congestion Notification (`ECN`) & `RED` (Random Early Detection):** Instead of waiting until a router buffer hits 100% and dropping huge batches of packets, **RED** starts probabilistically marking the **ECN bits** inside IP headers once average queue length crosses a threshold, warning senders gracefully *before* packet loss occurs!
4. **TCP Congestion Control (Implicit Feedback at Transport Layer):** TCP dynamically adjusts its **Congestion Window (`cwnd`)** across three phases:
   - **Slow Start:** Starts at `cwnd = 1 MSS` and **doubles** every RTT (`1 -> 2 -> 4 -> 8...`) until hitting `ssthresh`.
   - **Congestion Avoidance (Additive Increase):** Grows linearly by **`+1 MSS` per RTT** to probe gently for extra bandwidth.
   - **Congestion Reaction (Multiplicative Decrease -- `AIMD`):** On packet loss (3 Duplicate ACKs or Timeout), halves `ssthresh = cwnd / 2` and slashes `cwnd` (Fast Recovery or reset to `1 MSS`), rapidly draining congested router queues!

### Open-Loop vs. Closed-Loop Summary Table

| Feature | Open-Loop Control | Closed-Loop Control |
|---|---|---|
| **Goal** | **Prevent** congestion before it occurs | **Detect & relieve** congestion after it begins |
| **Uses Live Network Feedback?** | **No** | **Yes** (Implicit via drops/RTT, or Explicit via ECN/Choke) |
| **Key Algorithms** | Leaky Bucket, Token Bucket, Admission Control | Backpressure, Choke Packets, RED/ECN, TCP Slow Start & AIMD |

### Why This Works & Why Not

- **Why Congestion Control is NOT the same as Flow Control:**
  - **Flow Control** (e.g., TCP Receiver Window `rwnd`) protects a **single slow receiver** from being overwhelmed by a fast sender (end-to-end 1-to-1 problem).
  - **Congestion Control** (e.g., TCP Congestion Window `cwnd`) protects the **shared intermediate network routers and links** from being overwhelmed by *thousands* of competing senders simultaneously! (Actual TCP sending rate = $\min(\text{rwnd}, \text{cwnd})$!)
- **Why Token Bucket is more flexible than Leaky Bucket:** Leaky Bucket forces rigid constant output — even if the network is completely idle, a user cannot send a quick 2-second webpage burst faster than the fixed drip rate! **Token Bucket** lets saved tokens accelerate short bursts while still preventing sustained overload.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (1 + 4 = 5 Marks)
1. **Define Network Congestion cleanly (1 Mark):** Condition where packet load exceeds network/router buffer capacity, causing high delay, packet loss, and throughput collapse (sketch the small Throughput vs. Load curve!).
2. **Organize Congestion Control into BOTH categories (4 Marks):**
   - **Open-Loop (Prevention):** Leaky Bucket, Token Bucket, Admission Control, Retransmission Policy.
   - **Closed-Loop (Detection & Relief):** Backpressure, Choke Packets, Implicit/Explicit Signaling (`RED`/`ECN`), and **TCP Congestion Control (`Slow Start` + `AIMD`)**.

### High-Yield Exam Traps
1. **Confusing Flow Control With Congestion Control:** **Flow Control** = fast sender vs. slow **receiver** (`rwnd`). **Congestion Control** = many senders vs. overloaded **network/routers** (`cwnd`). Always keep them distinct!
2. **Thinking "More Retransmissions Fix Congestion":** Aggressive retransmissions actually make congestion **worse** — creating a positive feedback loop that causes **Congestion Collapse**! Senders MUST *slow down* (multiplicative decrease) when packets drop!
3. **Only Naming TCP Without Mentioning Open-Loop/Closed-Loop Taxonomy:** Structuring your answer clearly under **Open-Loop (Leaky/Token Bucket)** and **Closed-Loop (Choke Packets, Backpressure, ECN, TCP AIMD)** instantly earns full 5/5 marks!
