---
id: bcc-ap-2023-q27
title: "Binary Division Error-Detection Technique in Networks: CRC (Cyclic Redundancy Check)"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: Error Detection (CRC)
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 27
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. The technique that uses binary (modulo-2 polynomial) division to detect transmission errors in networks is CRC (Cyclic Redundancy Check).\n2. The sender divides the dataword by a shared generator polynomial using XOR (modulo-2 division) and appends the remainder (CRC bits) to the frame.\n3. The receiver divides the received frame by the exact same generator: a zero remainder means no detected error; a non-zero remainder signals corruption so the frame is discarded."
memoryHook: "CRC is a secret math division seal: sender attaches the exact XOR remainder so the whole frame divides evenly -- if noise flips even a burst of bits, the receiver's division leaves a non-zero remainder!"
tags:
  - crc
  - cyclic-redundancy-check
  - error-detection
  - data-link-layer
  - networking
  - bcc
  - written
---

## Problem Statement

Which **technique** is used for **binary division error checking** in a computer network?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Divisible-by-7 Warehouse Code:** Suppose a warehouse ships crates labeled with secret numbers, and both the sender and receiver agree on a magic divisor (say, `7`). Before shipping number `50`, the sender tweaks the extra trailing check-digit so the entire code divides **cleanly by `7` with zero remainder**. When the truck arrives after a bumpy ride, the receiver divides the received number by `7`. If the remainder is **`0`**, the label arrived intact; if the remainder is **anything other than `0`**, the receiver knows bumps smudged the digits and rejects the shipment! Networks do this exact trick in pure binary using fast XOR division.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Checking data integrity by dividing by a shared magic divisor | **CRC (Cyclic Redundancy Check)** using **modulo-2 (XOR) binary division**. |
| Shared magic divisor agreed by sender & receiver | **Generator Polynomial $G(x)$** (e.g., CRC-32 in Ethernet IEEE 802.3). |
| Appended check-digits making the frame divisible | **CRC Remainder / Frame Check Sequence (FCS)** attached to the frame trailer. |
| Non-zero remainder at receiver | **Transmission Error Detected** -> frame dropped/retransmitted. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
**CRC (Cyclic Redundancy Check)** is the error-detection technique based on **binary (modulo-2) division** used in computer networks (especially at the Data Link Layer, e.g., Ethernet, Wi-Fi, HDLC).

### Quick 4-Step CRC Working (Mini Example)
- **Dataword:** `1011`, **Generator ($G$):** `101` (degree $r = 2$, so append `2` zeros -> `101100`).
- **Sender Modulo-2 (XOR) Division:**
  1. `101100` $\oplus$ `101` -> `000100`
  2. Shift down to `100` $\oplus$ `101` -> remainder **`01`**.
  3. **Transmitted Codeword:** `1011` + `01` = **`101101`**.
- **Receiver Check:** Divides `101101` by `101` using XOR -> remainder = **`00` (Accept!)**. If any bit flips during transit, remainder $\neq 0$ (**Reject!**).

### Why This Works & Why Not
- **Why CRC beats simple Parity Bits in real networks:** A single parity bit misses any *even* number of bit flips (e.g., 2 flipped bits cancel out!). CRC detects **100% of single-bit errors, double-bit errors, odd numbers of errors, and all burst errors** up to the generator's degree $r$ -- while running at wire speed in simple hardware shift registers + XOR gates!
- **Note:** CRC is an **error-detection** technique, NOT an error-correction technique (unlike Hamming Code); upon error detection, the receiver drops the frame and relies on retransmission.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **CRC (Cyclic Redundancy Check)**.
2. **2-3 lines:** Operates at the **Data Link Layer** using **modulo-2 (XOR) binary division** with a shared generator polynomial; zero remainder at the receiver confirms integrity, non-zero remainder indicates an error.

### Common Exam Traps
- **Confusing CRC with Checksum:** **Checksum** (used in IP/TCP/UDP) uses *1's-complement addition*; **CRC** (used in Ethernet/Wi-Fi) uses *modulo-2 binary division*!
