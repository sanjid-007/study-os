---
id: ict-concept-crc-checksum-parity
title: Parity Bit vs. Checksum vs. CRC (Error Detection Stories)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Networking
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Parity counts if apples in a basket are odd or even (misses 2 flipped bits; serial/RAM); Checksum texts a grocery receipt plus its negative total in software (misses +1/-1 canceling errors; IP/TCP/UDP).\nCRC divides data by a secret divisor using XOR hardware (Ethernet/Wi-Fi) so any burst of flipped bits leaves a non-zero remainder."
memoryHook: "Parity = odd/even XOR gates (L1/L2, weakest); Checksum = 1's complement sum in software (L3/L4 IP/TCP/UDP); CRC = modulo-2 XOR polynomial division in hardware (L2 Ethernet/Wi-Fi, catches burst errors)."
version: 1
tags:
  - concepts
  - networking
  - crc
  - checksum
  - parity
---

## The Three Everyday Stories

When electrical noise flips `0`s and `1`s in transit, senders attach a verification tag:

1. **Parity Bit (The Apple Basket):** Agree that a basket must always hold an **even** number of apples. If you have 3, toss in 1 dummy apple (`1`) to make 4. Drop 1 apple -> odd count caught instantly. Drop **2 apples** -> count stays even, error escapes! (Built with tiny **XOR gates**; used in UART/serial & basic RAM.)
2. **Checksum (The Grocery Receipt Total):** Text prices `10` and `20`, plus their negative total `-30` (**1's complement** in binary). Your friend sums `10 + 20 + (-30) = 0`. Zero = clean! Misses canceling edits (`+1` and `-1`). Fast in **software** (OS kernel for **IPv4, TCP, UDP**).
3. **CRC (The Secret Divisor 7):** Agree on a secret divisor (`7`, or binary generator polynomial $G(x)$ of degree $r$). Pad the message with **$r$ zeros**, divide using carry-free **XOR**, and attach the $r$-bit remainder so the transmitted codeword divides with **zero remainder**. Runs at gigabit speed in **hardware (LFSR + XOR)** inside Ethernet/Wi-Fi NICs to catch **burst errors**.
