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
quickSummary: "1. Latency is the end-to-end time delay for a single request or packet (propagation + transmission + queuing + processing delay, measured in ms/s) -- lower is better.\n2. Throughput is the actual observed rate of delivered data or completed work per second (Mbps, RPS, TPS), always <= theoretical bandwidth and capped by the slowest bottleneck link -- higher is better.\n3. Availability is the percentage of time a system remains operational: MTBF / (MTBF + MTTR) * 100%, measured in 'nines' (e.g., 99.99% = ~52.6 min downtime/year) and boosted via redundancy and fast failover."
memoryHook: "On the river toll bridge: Latency is 1 car's crossing time, Throughput is how many cars actually clear the exit per minute, and Availability is what percentage of the year the bridge stays open for traffic."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- One Car's Journey vs. Total Bridge Flow:** Picture a newly opened river toll bridge connecting two major cities. On opening morning, a commuter named Rafiq asks one personal question: *"How many minutes will MY single car take from joining the entry ramp to rolling off the far end?"* That solo trip time is the sum of four separate delays: driving across the physical length of the bridge, rolling past the toll scanner, waiting behind other cars in line, and pausing while the attendant checks his ticket. Meanwhile, the city transport director watches a completely different dial: *"How many total cars actually cross the exit gate every minute?"* Widening the bridge from two lanes to eight parallel lanes quadruples the hourly flow of cars, even if Rafiq's single car still takes ten minutes to cross. And real-world flow always stays below the theoretical maximum painted on the bridge's engineering signboard because of slow trucks and toll pauses.

**Scene 2 -- Staying Open When People Need It:** Neither fast crossings nor wide lanes help travelers if storms or broken toll barriers shut the bridge every weekend. So commuters also judge what fraction of the year the bridge stays open and usable rather than closed for repairs. If the bridge stays open 999 hours between breakdowns and repair crews fix any fault in 1 hour, it stays usable 99.9% of the time -- kept reliably open by backup toll gates and rapid-response crews.

**Scene 3 -- Why Huge Volume Does Not Mean Fast Solo Trips:** A massive cargo ferry hauling 500 cars in one sailing delivers enormous hourly volume across the river, yet every individual driver still suffers a painfully slow trip from dock to dock.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| One car's end-to-end trip time from entry ramp to exit | **Latency** -- total time delay for a single packet or request (measured in `ms`, `us`, or `s`). |
| Bridge drive + toll pass + waiting line + ticket check | **Four Delay Components** -- Propagation + Transmission + Queuing + Processing Delay. |
| Actual number of cars clearing the exit per minute | **Throughput** -- real-world observed delivery/completion rate (`Mbps`, `RPS`, `TPS`). |
| Theoretical maximum lane capacity on the engineering signboard | **Bandwidth** -- theoretical peak capacity of a link (`Throughput <= Bandwidth`). |
| Percentage of the year the bridge stays open for traffic | **Availability** -- fraction of time a system is operational (`MTBF / (MTBF + MTTR) * 100%`). |
| Hours open between faults vs. repair crew turnaround time | **MTBF & MTTR** -- Mean Time Between Failures and Mean Time To Repair/Recover. |
| Spare backup toll gates and fast repair crews | **High-Availability Design** -- redundancy, load balancing, automatic failover, and replication. |
| Slow cargo ferry moving 500 cars at once | **High-Throughput, High-Latency System** -- proves high throughput does not imply low latency. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Latency (End-to-End Delay)

**Latency** is the elapsed time from the instant a request or the first bit of a packet leaves the sender until the response or complete packet arrives at the receiver (measured in **ms** or **seconds**).

In networking, total single-hop packet latency equals the sum of **four components**:

$$\text{Latency} = d_{\text{propagation}} + d_{\text{transmission}} + d_{\text{queuing}} + d_{\text{processing}}$$

- **Propagation Delay ($d/s$):** Time for an electromagnetic/optical signal to travel distance $d$ across the medium at propagation speed $s$.
- **Transmission Delay ($L/R$):** Time needed to push all $L$ bits of a packet onto a link of transmission rate $R$ bps.
- **Queuing Delay:** Time spent waiting inside router/switch buffers when traffic exceeds instantaneous link output.
- **Processing Delay:** Time spent inspecting packet headers, checking bit-error checksums, and looking up forwarding tables.

**Worked Latency Example:** Sending a `1,000-byte` ($L = 8,000\text{ bits}$) packet over a `200 km` ($2 \times 10^5\text{ m}$) fiber link ($s = 2 \times 10^8\text{ m/s}$, $R = 10\text{ Mbps} = 10^7\text{ bps}$) with `0.5 ms` queuing and `0.2 ms` processing delay:
- $d_{\text{prop}} = \frac{2 \times 10^5}{2 \times 10^8} = 0.001\text{ s} = 1.0\text{ ms}$
- $d_{\text{trans}} = \frac{8,000}{10^7} = 0.0008\text{ s} = 0.8\text{ ms}$
- $\text{Total Latency} = 1.0 + 0.8 + 0.5 + 0.2 = \mathbf{2.5\text{ ms}}$.

---

### 2. Throughput

**Throughput** is the **actual measured rate** at which a network or computing system successfully transfers useful data or completes requests per unit of time (measured in **bps / Mbps / Gbps**, **requests/sec (RPS)**, or **transactions/sec (TPS)**).

- **Throughput vs. Bandwidth:** **Bandwidth** is the *theoretical maximum capacity* of a channel (e.g., a `100 Mbps` link), whereas **Throughput** is the *actual achieved rate* (e.g., `84 Mbps` after TCP/IP headers, retransmissions, and congestion). Always: $\text{Throughput} \le \text{Bandwidth}$.
- **End-to-End Bottleneck Rule:** Along a multi-hop chain, throughput cannot exceed the slowest (bottleneck) link:

```text
[Sender] === 100 Mbps ===> [Router 1] === 20 Mbps ===> [Router 2] === 1 Gbps ===> [Receiver]
                                      ^^^^^^^^^^^^^^^
                                      Bottleneck Link => Max End-to-End Throughput <= 20 Mbps
```

---

### 3. Availability

**Availability** is the probability -- or percentage of time -- that a system is operational, reachable, and able to serve valid requests when called upon:

$$\text{Availability} = \frac{\text{Uptime}}{\text{Uptime} + \text{Downtime}} = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}} \times 100\%$$

where **MTBF** = *Mean Time Between Failures* and **MTTR** = *Mean Time To Repair/Recover*.

**Worked Availability Example:** If a payment server averages $\text{MTBF} = 999\text{ hours}$ and recovers in $\text{MTTR} = 1\text{ hour}$:

$$\text{Availability} = \frac{999}{999 + 1} \times 100\% = \mathbf{99.9\%} \quad (\text{"Three Nines"})$$

#### Industry "Nines" SLA Benchmark Table

| Availability Tier | Industry Label | Max Allowed Downtime / Year |
|---|---|---|
| **99%** | Two Nines | ~3.65 days |
| **99.9%** | Three Nines | ~8.76 hours |
| **99.99%** | Four Nines | ~52.6 minutes |
| **99.999%** | Five Nines | ~5.26 minutes |

- **How High Availability Is Engineered:** Redundant power/servers (eliminating Single Points of Failure), load balancers, active-active/active-passive automatic failover, database replication, multi-region deployments, and tested disaster recovery.

### Side-by-Side Comparison

| Metric | What It Measures | Typical Units | Optimization Goal |
|---|---|---|---|
| **Latency** | Time elapsed for **one** request/packet | `ms`, `us`, `s` | **Minimize** (lower is better) |
| **Throughput** | Volume of data/tasks completed **per second** | `Mbps`, `RPS`, `TPS` | **Maximize** (higher is better) |
| **Availability** | Percentage of time system is **operational** | `%` ("nines") | **Maximize** toward `100%` |

### Why This Works & Why Not

- **Why Latency and Throughput Are Independent:** Increasing parallelism (adding servers or widening network lanes) boosts **Throughput** dramatically without reducing the single-request **Latency** limited by physics ($d/s$). Conversely, shipping a van packed with 100 TB of SSDs overnight yields staggering **throughput** (~18 Gbps over 12 hours), yet terrible **latency** (12 hours before the first byte arrives).
- **Why Both MTBF and MTTR Matter for Availability:** Hardware always fails eventually. Relying purely on ultra-expensive hardware to raise MTBF is brittle if one crash takes 24 hours to fix manually. Modern cloud systems hit **99.99%+** primarily by driving **MTTR down to seconds** via automated health checks and instant failover.
- **Why Pushing Throughput Near 100% Hurts Latency:** As network or CPU utilization approaches 100%, **queuing delay** explodes nonlinearly, causing tail latency to spike even before throughput peaks.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. Define **Latency** with its exact 4-term formula ($d_{\text{prop}} + d_{\text{trans}} + d_{\text{queue}} + d_{\text{proc}}$) and explain each component in 1 line.
2. Define **Throughput**, explicitly contrast it with **Bandwidth** ($\text{Throughput} \le \text{Bandwidth}$), and note the bottleneck-link rule.
3. Define **Availability** with the exact **`MTBF / (MTBF + MTTR) * 100%`** formula, include 3–4 rows of the "Nines" SLA table, and list 3 high-availability techniques.
4. Close with a clean 3-row summary table comparing Units and Optimization Goals.

### High-Yield Exam Traps
- **Trap 1 -- Confusing Bandwidth With Throughput:** Bandwidth is theoretical capacity; Throughput is actual measured rate. Never write that they are identical.
- **Trap 2 -- Assuming High Throughput Guarantees Low Latency:** Real-time apps (video calls, gaming, stock trading) fail under high latency even on high-throughput links.
- **Trap 3 -- Mixing Up Reliability and Availability:** A system that fails frequently (low reliability) can still achieve high **availability** if automatic failover restores service in milliseconds (tiny MTTR).
