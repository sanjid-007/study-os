---
id: bpsc-ap-cse-2023-q3a
title: Packet Fragmentation — Transparent vs. Non-Transparent Fragmentation With Diagrams
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IP Packet Fragmentation & Reassembly
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. Packet fragmentation splits an oversized IP packet exceeding a link's Maximum Transmission Unit (MTU) into smaller numbered fragments so it can cross smaller-MTU networks.\n2. In Transparent Fragmentation, entry gateway G1 fragments the packet and the SAME network's exit gateway G2 reassembles it before handing it onward — invisible to later networks, but forces all fragments through G2.\n3. In Non-Transparent Fragmentation (used by IPv4), fragments travel independently via any exit gateways and are reassembled only ONCE at the final destination host, enabling higher throughput and multi-path routing."
memoryHook: "Moving a giant sofa through a narrow alley: Transparent Fragmentation takes it apart at the alley entrance and reassembles it right at the alley exit (forcing every piece out the same gate), whereas Non-Transparent keeps the pieces flat-packed through every shortcut all the way to the customer's bedroom!"
version: 1
tags:
  - fragmentation
  - transparent-fragmentation
  - non-transparent-fragmentation
  - mtu
  - ipv4
  - networking
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

How do you define **packet fragmentation**? Explain briefly the **transparent** and **non-transparent fragmentation** with necessary diagram. *(6 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Oversized Sofa Meets a Narrow Village Bridge:** Imagine shipping a large 3-meter wooden sofa from a factory to a customer's home across two towns. On the main highway, your big truck fits easily. Suddenly you reach Town 1, whose narrow cobblestone lanes only allow small 1-meter delivery carts! You cannot squeeze the intact sofa through — so at Town 1's entrance gate, workers unscrew the sofa into three labeled pieces (`Piece 1`, `Piece 2`, `Piece 3`) that each fit neatly on a small cart.

**Scene 2 — Strategy A (Reassemble Right at Town 1's Exit Gate):** Under the first strategy, Town 1 wants the rest of the highway to never even know the sofa was unscrewed. So **every single cart** carrying `Piece 1`, `Piece 2`, and `Piece 3` MUST exit Town 1 through the **exact same exit gate**, where mechanics bolt the sofa back together before sending it onward! If Town 2 also has narrow lanes, Town 2's entrance has to unscrew it *all over again* and reassemble it *all over again* at Town 2's exit.

**Scene 3 — Strategy B (Stay Flat-Packed Until the Customer's Home):** Under the second strategy, once Town 1 unscrews the sofa into labeled pieces, those pieces stay flat-packed and can race out through *any* exit road of Town 1 and Town 2 independently — even taking different fast shortcuts — and are bolted back together **only once** when every piece arrives inside the customer's living room!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Width limit of the narrow village cart (1 meter) | **MTU (Maximum Transmission Unit)** — largest packet size (in bytes) a network link can carry. |
| Unscrewing the sofa into numbered pieces at the entrance | **Packet Fragmentation** at entry gateway $G_1$ (tagging Identification, MF flag, and Fragment Offset). |
| Bolting the sofa back together at Town 1's exit gate $G_2$ | **Transparent Fragmentation** — entry gateway $G_1$ fragments; exit gateway $G_2$ reassembles immediately. |
| Keeping pieces flat-packed until the customer's living room | **Non-Transparent Fragmentation** — fragments cross multiple gateways independently; only the **final destination host** reassembles. |
| Multiple exit roads carrying carts in parallel | **Multi-exit Routing & Higher Throughput** (key advantage of Non-Transparent Fragmentation, used by IPv4). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of Packet Fragmentation

**Packet Fragmentation** is the Network Layer process of breaking an oversized packet (larger than the outgoing link's **Maximum Transmission Unit, MTU**) into multiple smaller packets called **fragments**, each small enough to travel across that link. Every fragment carries its own IP header plus three key reassembly fields:
1. **Identification (16-bit):** Same ID on all fragments belonging to the original packet.
2. **Flags (DF = Don't Fragment, MF = More Fragments):** `MF = 1` on every fragment except the last (`MF = 0`).
3. **Fragment Offset (13-bit):** Position of this fragment's payload within the original packet (measured in 8-byte units).

### 1. Transparent Fragmentation

In **Transparent Fragmentation**, fragmentation performed inside one small-MTU network is made **completely invisible ("transparent")** to all subsequent networks and the final destination.
- When a large packet arrives at the **entry gateway ($G_1$)** of Network 1, $G_1$ splits it into fragments and addresses all of them to the **exit gateway ($G_2$)** of Network 1.
- $G_2$ collects every fragment, **reassembles the original full packet**, and forwards the reassembled packet to Network 2.
- If Network 2 also has a small MTU, its entry gateway $G_3$ fragments it again and $G_4$ reassembles it again.

```text
                    Network 1 (Small MTU)                    Network 2 (Small MTU)
               +-----------------------------+          +-----------------------------+
  Large        |                             | Reassm.  |                             | Reassm.
  Packet  ---> | [G1] ===(frags)===> [G2]    | -------> | [G3] ===(frags)===> [G4]    | ---> Destination
               | Entry               Exit    |  Full    | Entry               Exit    |      (Full Packet)
               | (Fragments)    (Reassembles)|  Packet  | (Fragments)    (Reassembles)|
               +-----------------------------+          +-----------------------------+
```

- **Advantages:** Downstream networks and end hosts do not need to handle reassembly for Network 1; simpler host logic.
- **Disadvantages:**
  - Every fragment **must pass through the exact same exit gateway** ($G_2$), preventing multi-exit load balancing.
  - Gateways need heavy buffer memory and CPU to reassemble packets mid-flight.
  - Repeated fragment $\to$ reassemble $\to$ re-fragment overhead across consecutive small-MTU networks (seen in ATM / X.25).

### 2. Non-Transparent Fragmentation (Used in IPv4)

In **Non-Transparent Fragmentation**, fragments created by an entry gateway ($G_1$) are **NOT reassembled by the exit gateway**. Instead, fragments travel independently as normal IP packets across *any* exit gateways ($G_2, G_3, G_4, \dots$) and are reassembled **only once at the final destination host**.

```text
                    Network 1 (Small MTU)                    Network 2
               +-----------------------------+          +-------------------+
  Large        |         +---(frag)---> [G2] | -------> | [G3] ---+         |
  Packet  ---> | [G1] ---+                   |  (Stay   |         +--(frags)|---> [ Destination Host ]
               | Entry   +---(frag)---> [G2']|  frags!) | [G4] ---+         |     (Reassembles ONCE!)
               +-----------------------------+          +-------------------+
```

- **Advantages:**
  - **Multiple exit gateways** can be used simultaneously, improving network throughput and resilience.
  - Intermediate routers stay fast and stateless (zero reassembly buffers needed inside core routers).
  - Reassembly work is done **only once** at the final destination.
- **Disadvantages:**
  - Every destination host must implement reassembly buffering and timeout logic.
  - **Higher header overhead:** Every fragment carries a full IP header (typically 20 bytes) all the way to the destination.
  - **Amplified packet loss:** If even a *single* fragment is dropped anywhere along the path, the entire original datagram must be discarded and retransmitted.

### Comparison Table

| Feature | Transparent Fragmentation | Non-Transparent Fragmentation |
|---|---|---|
| **Where Reassembly Happens** | At the **exit gateway** of the same network | Only at the **final destination host** |
| **Visibility to Later Networks** | Hidden (transparent) | Visible (fragments remain split end-to-end) |
| **Multiple Exit Gateways?** | **No** (all fragments must hit the same exit gateway) | **Yes** (fragments route independently) |
| **Router Complexity / Buffers** | High (gateways must buffer & reassemble) | Low (routers simply forward fragments) |
| **End-to-End Header Overhead** | Lower after leaving small-MTU network | Higher (every fragment carries full header end-to-end) |
| **Real-World Example** | ATM cells, legacy X.25 subnetworks | **IPv4 Internet** |

### Why This Works & Why Not

- **Why IPv4 chose Non-Transparent Fragmentation:** The Internet relies on dynamic multi-path routing where consecutive packets frequently take completely different routers; forcing all fragments through one specific exit gateway would break dynamic routing and overload backbone routers with massive reassembly buffers.
- **Why modern IPv6 goes even further:** Because fragmenting in routers still hurts performance and amplifies loss, **IPv6 forbids routers from fragmenting altogether** — only the *source host* discovers the smallest link along the route (**Path MTU Discovery**) and sizes packets cleanly from the start!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Packet Fragmentation** clearly (mentioning **MTU** and IP header fields: Identification, MF Flag, Fragment Offset).
2. Explain **Transparent Fragmentation** with its neat $G_1 \to G_2 \to G_3 \to G_4$ diagram + 2 pros/cons.
3. Explain **Non-Transparent Fragmentation** with its multi-exit diagram (fragments reaching destination host directly) + 2 pros/cons.
4. Close with a crisp 4-row comparison table contrasting where reassembly occurs, multi-exit support, and IPv4 usage.

### High-Yield Exam Traps
- **Trap 1 — Reversing the names:** Students often think *"Transparent"* means *"fragments pass straight through without reassembly."* **Wrong!** *Transparent* means the fragmentation is **hidden from subsequent networks** — which requires the **exit gateway to reassemble** them immediately! *Non-transparent* exposes fragments end-to-end to the destination host.
- **Trap 2 — Forgetting the MTU trigger:** Always explicitly tie fragmentation to a packet exceeding a network's **MTU (Maximum Transmission Unit)** (e.g., Ethernet MTU = $1500\text{ bytes}$).
