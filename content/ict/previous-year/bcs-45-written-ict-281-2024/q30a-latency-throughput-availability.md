---
id: bcs45-ict281-q30a
title: System Performance Metrics -- Latency, Throughput, and Availability
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network & System Performance Metrics
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 19
hasErrata: false
inMistakeVault: false
quickSummary: "Latency is the end-to-end time delay for a single request/packet (propagation + transmission + queuing + processing delay, measured in ms); Throughput is the actual rate of completed work/data per second (Mbps or requests/sec, always <= bandwidth).\nAvailability is the percentage of time a system stays operational and accessible: MTBF / (MTBF + MTTR) * 100%, achieved via redundancy, failover, and disaster recovery (e.g., 'four nines' = 99.99% = ~52.6 min downtime/year)."
memoryHook: "Highway analogy: Latency = how long 1 car takes to reach the destination, Throughput = how many cars cross the toll gate per minute, Availability = percentage of the year the highway isn't closed!"
version: 1
tags:
  - networking
  - system-design
  - latency
  - throughput
  - availability
  - sla
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What do you understand by **Latency**, **Throughput**, and **Availability** of a system?

## Real-Life Story Analogy (Zero Prerequisites)

Picture the **Padma Bridge highway** moving cars from Mawa to Dhaka:

1. **Latency (Trip Time for ONE Car):** How many minutes a single car takes from entering the toll plaza to exiting on the far side — determined by bridge length (**propagation**), toll-booth scan time (**transmission**), waiting in line (**queuing**), and ticket checking (**processing**).
2. **Throughput (Cars Crossing Per Minute):** How many total cars **actually** pass the exit line every minute. Adding 8 parallel highway lanes raises **throughput** massively, even if a single car's trip time (**latency**) stays 10 minutes!
3. **Availability (Open-for-Traffic Uptime):** What percentage of the year the bridge is open and usable instead of shut down for storms or repairs. A bridge open 364 days and closed 1 day has `364 / 365 = 99.73%` availability.

## 1. Latency (Delay)

**Latency** is the total time elapsed from the moment a request or the first bit of a message is sent until the complete response/message arrives at the destination (measured in **ms** or **seconds**).

In computer networks, total packet latency is the sum of **four delay components**:

$$\text{Latency} = d_{\text{propagation}} + d_{\text{transmission}} + d_{\text{queuing}} + d_{\text{processing}}$$

- **Propagation Delay ($d/s$):** Physical travel time of the signal across the medium (distance $\div$ propagation speed).
- **Transmission Delay ($L/R$):** Time required to push all $L$ bits of the packet onto the link of bandwidth $R$.
- **Queuing Delay:** Time spent waiting inside router/switch buffers during congestion.
- **Processing Delay:** Time spent by routers/servers inspecting headers, checking checksums, and computing routing lookups.

## 2. Throughput

**Throughput** is the **actual observed rate** at which a system successfully delivers data or completes operations per unit of time (measured in **bps / Mbps / Gbps** for networks, or **requests/sec / TPS** for servers and databases).

- **Bandwidth vs. Throughput:** **Bandwidth** is the *theoretical maximum capacity* of a pipe (e.g., a `100 Mbps` fiber link), whereas **Throughput** is the *real-world achieved rate* (e.g., `82 Mbps` after protocol headers, packet loss, and congestion). Throughput is always **less than or equal to** bandwidth.
- **Bottleneck Rule:** Across a multi-hop path, end-to-end throughput is capped by the **slowest link** (bottleneck link).

## 3. Availability

**Availability** is the probability (or percentage of time) that a system is operational, reachable, and able to serve authorized users when needed.

$$\text{Availability} = \frac{\text{Uptime}}{\text{Uptime} + \text{Downtime}} = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}} \times 100\%$$

where **MTBF** = Mean Time Between Failures and **MTTR** = Mean Time To Repair/Recover.

### Industry "Nines" SLA Benchmark Table

| Availability Tier | Label | Max Allowed Downtime / Year |
|---|---|---|
| **99%** | Two Nines | ~3.65 days |
| **99.9%** | Three Nines | ~8.76 hours |
| **99.99%** | Four Nines | ~52.6 minutes |
| **99.999%** | Five Nines | ~5.26 minutes |

- **How High Availability Is Achieved:** Redundant servers/power supplies, load balancers, automatic failover, database replication, multi-region deployment, and tested disaster-recovery plans.

## Side-by-Side Comparison

| Metric | What It Measures | Typical Units | Optimization Goal |
|---|---|---|---|
| **Latency** | Time taken by **one** task/message | `ms`, `µs`, `s` | **Minimize** (lower is better) |
| **Throughput** | Volume completed **per second** | `Mbps`, `RPS`, `TPS` | **Maximize** (higher is better) |
| **Availability** | Fraction of time system is **up** | `%` ("nines") | **Maximize** toward `100%` |

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Write the exact 4-term **Latency equation**, clearly distinguish **Throughput vs. Bandwidth**, write the **`MTBF / (MTBF + MTTR)`** Availability formula, and add 2 rows from the Nines SLA table.
- **Classic MCQ Trap:** A high-throughput system does **NOT** automatically have low latency! Example: shipping a truck packed with 100 TB of SSDs overnight gives **enormous throughput** (~10 Gbps), yet terrible **latency** (12 hours for the first byte to arrive!).
