---
id: bb-ame-2023-q4
title: Voice Packetization Delay Calculation (L = 1500 Bytes, 5-Byte Header, 128 kbps)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Packet Switching & Network Delays
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "1. Packetization delay is the time needed for a voice encoder to generate enough payload bits to completely fill one packet before sending it.\n2. For total packet length L = 1500 bytes and header H = 5 bytes, payload = 1500 - 5 = 1495 bytes = 11,960 bits.\n3. At voice rate R = 128 kbps (128,000 bps), Packetization Delay = 11,960 / 128,000 = 0.0934375 s (~93.44 ms)."
memoryHook: "Filling a 1500-gram shipping box whose cardboard weighs 5 grams means pouring 1495 grams of voice data (11,960 bits) from a 128,000-bits/sec faucet—taking 11,960 / 128,000 = 93.44 milliseconds!"
version: 1
tags:
  - packetization-delay
  - packet-switching
  - voip
  - networking
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

One of the drawbacks of a small packet size is that a large fraction of link bandwidth is consumed by overhead bytes. To this end, suppose that a packet has total length $L$ bytes consisting of payload $P$ bytes and $5$ bytes of header. Consider sending a digitally encoded voice source directly, encoded at a constant rate of $128\text{ kbps}$. Assume each packet is entirely filled before the source sends the packet into the network. The time required to fill a packet is called the **packetization delay**.

Determine the **packetization delay** for packet length $L = 1500\text{ bytes}$ (roughly corresponding to a maximum-sized Ethernet packet).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Filling Shipping Cartons From a Steady Tap:** Imagine a juice factory whose bottling machine fills cartons from a tap flowing at a steady speed of `128,000` drops per second (`128 kbps`). Every shipping box has a total weight limit of `1,500` grams, but the empty cardboard box and shipping label already take up `5` grams—leaving room for **`1,495` grams** of actual juice!

**Scene 2 -- Why Big Cartons Cause Waiting Delays:** Because the factory refuses to ship a half-empty box, the box has to sit under the tap until all `1,495` bytes (`1,495 x 8 = 11,960` bits) of juice pour in.
- If the factory used a **tiny** box, boxes would ship almost immediately (tiny waiting time!), *but* you'd waste lots of cardboard labels per liter of juice (high overhead!).
- Using a **giant `1,500`-byte** box cuts cardboard waste almost to zero (`5/1500 = 0.33%`), *but* now the first drops of voice have to sit waiting `11,960 / 128,000 = 0.0934` seconds (about `93.4` milliseconds!) just to fill the box before it even leaves the microphone! On a live phone call, waiting almost a tenth of a second *before transmission even starts* makes conversations feel laggy!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Total box weight (`1500` bytes) | **Total Packet Length ($L = 1500\text{ bytes}$)** (standard Ethernet MTU). |
| Cardboard + shipping label (`5` bytes) | **Packet Header / Overhead ($H = 5\text{ bytes}$)**. |
| Actual juice inside the box (`1495` bytes) | **Payload ($P = L - H = 1495\text{ bytes} = 11,960\text{ bits}$)** — ONLY payload bits come from the voice source! |
| Steady tap speed (`128,000` drops/sec) | **Voice Encoding Rate ($R = 128\text{ kbps} = 128,000\text{ bps}$)**. |
| Time spent waiting for the box to fill completely | **Packetization Delay ($d_{\text{pack}} = \frac{P \times 8}{R}$)**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formula

Since the header ($H$) is attached locally by the sender once the payload is ready, **only the payload bits** must be collected from the voice encoder:

$$\text{Payload } P = L - H$$

$$d_{\text{pack}} = \frac{\text{Payload in bits}}{\text{Source encoding rate}} = \frac{8(L - H)}{R}$$

### Step-by-Step Calculation

Given:
- Total packet length $L = 1500\text{ bytes}$
- Header size $H = 5\text{ bytes}$
- Voice encoding rate $R = 128\text{ kbps} = 128 \times 1000 = 128,000\text{ bps}$

1. **Calculate payload size in bytes:**
   $$P = L - H = 1500 - 5 = 1495\text{ bytes}$$

2. **Convert payload from bytes to bits:**
   $$P_{\text{bits}} = 1495 \times 8 = 11,960\text{ bits}$$

3. **Compute packetization delay:**
   $$d_{\text{pack}} = \frac{11,960\text{ bits}}{128,000\text{ bps}} = \mathbf{0.0934375\text{ seconds}} \approx \mathbf{93.44\text{ ms}}$$

*(Note on payload-only wording variant: In some formulations where $L = 1500\text{ bytes}$ is explicitly defined as the payload $P$ alone, the result would be $\frac{1500 \times 8}{128,000} = \frac{12,000}{128,000} = 0.09375\text{ s} = 93.75\text{ ms}$. Here $L$ is the total packet length including the 5-byte header, giving **$93.44\text{ ms}$** or **$0.0934\text{ s}$**.)*

### Verification

- $0.0934375 \times 128,000 = 11,960\text{ bits}$.
- $11,960 / 8 = 1495\text{ bytes}$ payload $+ 5\text{ bytes}$ header $= 1500\text{ bytes}$ total. Exact!

### Why This Works & Why Not

- **Why you subtract the 5-byte header before dividing:** The 5-byte header is NOT generated by the microphone/voice codec—it is stamped onto the packet instantaneously in memory once the payload buffer fills up. Only the $1495$ payload bytes take time to accumulate from the $128\text{ kbps}$ voice stream!
- **Why VoIP systems deliberately use SMALL packets (e.g., 20 ms of voice) instead of 1500-byte Ethernet frames:** ITU-T recommends keeping one-way mouth-to-ear voice delay under `150 ms`. Spending `93.4 ms` on packetization alone leaves almost no budget for propagation, queuing, and jitter-buffer delays—plus losing one giant 1500-byte packet wipes out nearly a tenth of a second of speech!
- **Why we divide by `128,000` (not `131,072`):** In networking and telecommunications, `1 kbps = 1,000 bps` (SI decimal standard).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. List givens cleanly: $L = 1500\text{ bytes}$, $H = 5\text{ bytes}$, $R = 128\text{ kbps} = 128,000\text{ bps}$.
2. Subtract header first: $P = 1500 - 5 = 1495\text{ bytes}$, then convert to bits: $1495 \times 8 = 11,960\text{ bits}$.
3. Divide carefully: $11,960 / 128,000 = \mathbf{0.0934375\text{ s}}$ (or **$93.44\text{ ms}$**).
4. Add a 1-sentence engineering takeaway: large packets lower header overhead (`0.33%`) but create high packetization delay (`~93 ms`), which hurts interactive voice calls.

### High-Yield Exam Traps
1. **Forgetting to Multiply Bytes by `8`:** Dividing `1495` bytes directly by `128,000` bits/sec makes your answer 8 times too small! Always match units (`bits / bps`).
2. **Rounding Error (`0.0934375`):** `0.0934375` rounds to **`0.0934 s`** (4 decimal places) or **`93.44 ms`**—NOT `0.0935 s`!
3. **Confusing Packetization Delay With Transmission Delay:** Transmission delay divides total packet size ($L$) by *link bandwidth*; packetization delay divides payload size ($P$) by *source encoding rate* ($128\text{ kbps}$).
