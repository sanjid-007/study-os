---
id: ict-concept-dns-resolution-switching
title: DNS Resolution Hierarchy & Circuit vs. Packet Switching
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Networking
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "DNS is the Internet's tiered phonebook: your browser asks an ISP Recursive Resolver, which climbs Root ('.') -> TLD ('.bd') -> Authoritative Name Server ('mygov.bd') to fetch the IP over UDP port 53.\nCircuit Switching reserves an exclusive private phone line (Setup -> Talk -> Teardown; wastes silence), whereas Packet Switching chops messages into numbered postcards routed independently hop-by-hop (high utilization & fault tolerance)."
memoryHook: "DNS climbs Local Cache -> Recursive Resolver -> Root -> TLD -> Authoritative (UDP 53 queries, TCP 53 zone transfers); Circuit Switching reserves a private telephone wire while Packet Switching mails numbered postcards."
version: 1
tags:
  - concepts
  - networking
  - dns
  - circuit-switching
  - packet-switching
  - bus-topology
---

## The Real-Life Story

### Part A: How DNS Finds `mygov.bd`
Nobody memorizes `103.48.16.xx` -- we type **`mygov.bd`**. When your device doesn't have the IP in its pocket notebook (**Local Browser/OS Cache**), it hands the job to your ISP's receptionist (**Recursive Resolver**), who makes three quick referral calls (**Iterative Queries**):
1. **Root Server (`.`):** *"Who handles `.bd`?"* -> Points to Bangladesh's `.bd` registry.
2. **`.bd` TLD Server:** *"Who manages `mygov.bd`?"* -> Points to `mygov.bd`'s Authoritative Name Server.
3. **Authoritative Name Server:** *"Exact IP please!"* -> Returns the official `A` (IPv4) / `AAAA` (IPv6) record with a **TTL** expiry timer so everyone caches it.

### Part B: Circuit Switching vs. Packet Switching
Sending a 10-page story from Dhaka to Sylhet:
- **Circuit Switching (Landline PSTN Phone):** Reserve one dedicated wire end-to-end before talking (`Setup -> Transfer -> Teardown`). Zero jitter, guaranteed order, but **empty silence wastes the entire reserved line**.
- **Packet Switching (The Internet / IP):** Copy the 10 pages onto 10 numbered postcards (`1/10..10/10`). Post offices (**Routers**) use **Store-and-Forward** to send each card along whichever highway is open right now, then reassemble them at the destination. Zero idle waste, high fault tolerance!

## Classic Exam & MCQ Traps

1. **DNS Uses BOTH UDP and TCP (Port 53):** **UDP 53** handles fast everyday lookups; **TCP 53** handles **Zone Transfers (AXFR)** and oversized responses (>512 bytes / DNSSEC).
2. **Recursive vs. Iterative Query:** Your PC $\to$ ISP Resolver is **Recursive** (*"fetch the final IP for me"*); ISP Resolver $\to$ Root / TLD / Authoritative are **Iterative** (*"give me the answer or the next referral"*).
3. **Bus Topology vs. Star Topology Trap:** A true **Physical Bus** uses ONE shared backbone coax cable capped with **50-ohm Terminators at BOTH ends** (to absorb reflections). If workstations radiate out from a central **Hub**, that is physically a **Star** topology (even though a Hub acts *logically* as a bus)!
