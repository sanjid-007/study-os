---
id: cb-ame-2024-q2
title: CSMA/CD vs. CSMA/CA, Optical vs. Satellite & Parity vs. CRC vs. Checksum
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: MAC Protocols, Transmission Media & Error Detection
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "1. CSMA/CD (Wired 802.3) detects clashes reactively (Jam + Backoff); CSMA/CA (Wi-Fi 802.11) avoids clashes proactively (IFS, RTS/CTS, ACK).\n2. Optical Fiber = guided light, Tbps speed, ultra-low delay (~5 us/km), EMI-proof; Satellite = unguided RF, global/mobile reach, high GEO delay (~240-270 ms one-way), rain fade.\n3. Parity counts odd/even 1s (weakest); Checksum sums 1's complement in software (L3/L4 IP/TCP/UDP); CRC does XOR polynomial division in hardware (L2 Ethernet/Wi-Fi, catches burst errors)."
memoryHook: "CD detects clashes on wires (dinner table) while CA avoids them in the air (classroom); Fiber is an underground bullet train while Satellites are a helicopter broadcast; Parity counts odd/even apples (serial/RAM), Checksum checks the receipt total in software (IP/TCP/UDP), and CRC divides by a secret divisor in hardware (Ethernet/Wi-Fi) to catch burst errors."
version: 3
tags:
  - networking
  - csma
  - optical-fiber
  - error-detection
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Differentiate the following networking concepts in crisp tabular form:
- **(A)** CSMA/CD vs. CSMA/CA
- **(B)** Optical Fiber Communication vs. Satellite Communication
- **(C)** Parity Bit Check vs. CRC vs. Checksum

## (A) CSMA/CD vs. CSMA/CA

### Story Analogy

- **CSMA/CD** is a **dinner table** where two people start talking at once, immediately hear the clash, stop mid-sentence, and wait a random second before trying again.
- **CSMA/CA** is a **classroom** where you raise your hand (`RTS`), wait for the teacher to nod (`CTS`), and wait for a `"got it"` (`ACK`) so nobody ever talks over anyone in the first place.

| Feature | CSMA/CD (Collision Detection) | CSMA/CA (Collision Avoidance) |
|---|---|---|
| **Full Form** | Carrier Sense Multiple Access with **Collision Detection** | Carrier Sense Multiple Access with **Collision Avoidance** |
| **Standard & Medium** | **IEEE 802.3** (Wired Ethernet LAN) | **IEEE 802.11** (Wireless Wi-Fi LAN) |
| **Core Strategy** | **Reactive:** Detects a collision *during* transmission and recovers | **Proactive:** Prevents collisions *before* transmission begins |
| **Key Mechanisms** | Listens while sending; sends a **Jam Signal** on clash + **Binary Exponential Backoff** | **IFS** (Interframe Space), Contention Window, mandatory **ACK**, and optional **RTS/CTS** handshake |
| **Why It's Needed** | Wired NICs can listen while transmitting (voltage spike = collision) | Wireless radios cannot hear while transmitting + **Hidden/Exposed Node** problems |
| **Overhead & Delay** | Lower control overhead (no per-frame ACK needed) | Higher overhead (IFS wait times, RTS/CTS, and mandatory ACKs) |

## (B) Optical Fiber Communication vs. Satellite Communication

### Story Analogy

- **Optical Fiber** is a **private underground bullet train** -- blazing fast, weather-proof, and hard to hijack, but expensive to lay tracks everywhere.
- **Satellite** is a **helicopter broadcast** -- reaches remote oceans, mountains, and moving ships instantly, but takes longer to travel up and down and gets slowed down by storms.

| Feature | Optical Fiber Communication | Satellite Communication |
|---|---|---|
| **Medium Type** | **Guided** (glass/plastic core carrying light via Total Internal Reflection) | **Unguided** (free space carrying RF / microwave signals) |
| **Bandwidth / Speed** | **Extremely high** (Tbps capacity) | **Moderate** (limited by shared RF spectrum) |
| **Latency (Delay)** | **Very low** ($\approx 5\ \mu\text{s/km}$) | **High** (GEO one-way $\approx 240\text{--}270\text{ ms}$, RTT $\approx 500\text{ ms}$; LEO $\approx 20\text{--}40\text{ ms}$) |
| **Coverage & Mobility** | Fixed point-to-point; hard to install over oceans/mountains | **Wide-area / Global** broadcast; ideal for remote, maritime, and mobile links |
| **Weather & EMI Immunity** | **Immune** to electromagnetic interference (EMI) and weather | Affected by **rain fade**, atmospheric attenuation, and solar/RF interference |
| **Security** | **High** (tapping causes measurable light loss) | **Lower** (broadcast signal can be intercepted; requires strong encryption) |
| **Cost Profile** | Distance-dependent (high trenching/cable cost per km) | Distance-independent on ground (high upfront launch cost) |

## (C) Parity Bit Check vs. CRC vs. Checksum

### Story Analogy

All three solve the same problem: when `0`s and `1`s travel through a cable or Wi-Fi, electrical noise can flip bits. The sender attaches a **verification tag**, and the receiver runs the same check.

- **Parity** just checks if the number of items in your bag is odd or even (misses if 2 items vanish).
- **Checksum** adds up the prices on a receipt (misses if one item goes up by 10 and another drops by 10).
- **CRC** runs the entire data through a strict mathematical blender -- even a tiny burst of flipped bits changes the remainder completely.

| Feature | Parity Bit Check | CRC (Cyclic Redundancy Check) | Checksum |
|---|---|---|---|
| **Core Mechanism** | Appends **1 bit** so total `1`s are even (even parity) or odd (odd parity) | **Modulo-2 binary division (XOR)** by a generator polynomial $G(x)$; appends remainder | Splits data into $k$-bit words, sums using **1's complement addition**, appends **1's complement** of sum |
| **Error Detection Power** | **Weakest:** Detects all **odd**-bit errors; **misses all even**-bit errors (2, 4, 6...) | **Strongest:** Detects all 1-bit, 2-bit, odd-bit, and **burst errors** up to degree $r$ of $G(x)$ | **Moderate:** Catches most errors, but misses canceling errors ($+1$ in one word, $-1$ in another) |
| **Primary OSI Layer** | Physical / Data Link (UART, serial links, basic RAM) | **Data Link Layer** (Ethernet 802.3, Wi-Fi 802.11, HDLC) | **Network & Transport Layers** (IPv4 header, TCP, UDP) |
| **Implementation** | Trivial (simple XOR gate); 1-bit overhead | Best in **hardware** (LFSR shift registers + XOR gates) | Best in **software** (fast integer addition) |
| **Error Correction** | No (1D parity detects only; 2D parity can correct 1-bit errors) | Detection only (standard CRC) | Detection only |

## How Parity, Checksum & CRC Actually Work (Stories + Worked Examples)

### 1. Parity Bit Check (The "Odd or Even Apples" Story)

You count apples in a basket and agree on one rule with your friend: *"The basket must ALWAYS have an **even** number of apples."* If you have 3 apples, you drop in 1 dummy apple to make it 4. If 1 apple falls out on the way (leaving 3), your friend catches the odd count immediately.

- **Data to send:** `1011000` (three `1`s -> odd).
- **Even parity sender appends `1`:** Sends **`10110001`** (four `1`s -> even).
- **Receiver checks:** Even `1`s = OK; odd `1`s = Error.
- **Weakness:** If noise flips **2 bits** at once, the count stays even and the error slips through.
- **Built in & used in:** Tiny chain of **XOR gates** in hardware; used in **serial ports (UART)** and basic **RAM**.

### 2. Checksum (The "Grocery Receipt Total" Story)

You text a friend a grocery list of prices: `10` and `20`. You add them (`30`) and attach the **negative total (`-30`)** at the bottom. Your friend adds every number including your tag: `10 + 20 + (-30) = 0`. Zero means nothing changed!

In binary, taking the "negative" uses **1's complement** (flipping every `0` to `1` and `1` to `0`):

1. **Split data into 4-bit chunks:** `1010` and `0011`.
2. **Add them:** `1010 + 0011 = 1101` *(if a carry spills out the left, wrap it around and add to the right -- **wrap-around carry**)*.
3. **Flip all bits (1's complement):** `1101` -> **`0010`** (the **Checksum**).
4. **Send:** `1010`, `0011`, and **`0010`**.
5. **Receiver adds all three:** `1010 + 0011 + 0010 = 1111`. Flip -> **`0000`** (all zeros = clean!).
- **Built in & used in:** Fast CPU integer addition in **software** (OS kernel) for **IPv4 headers, TCP, and UDP**.

### 3. CRC -- Cyclic Redundancy Check (The "Secret Divisor 7" Story)

Suppose you want to send **`100`** and agree beforehand on a secret divisor **`7`**. Dividing `100` by `7` leaves remainder `2`, so you tweak the message to be **perfectly divisible by `7`**. When your friend divides what arrives by `7`, remainder **`0`** means intact; any flipped digits leave a messy non-zero remainder.

In binary, CRC uses **XOR** (`same = 0`, `different = 1`) instead of subtraction (zero carries or borrows):

- **Data:** `1101`
- **Generator Divisor:** `1011` ($x^3 + x + 1$, degree **$r = 3$**)

1. **Pad with $r = 3$ zeros:** `1101` -> `1101000`.
2. **Divide `1101000` by `1011` using XOR:**

```text
1101000
1011     (XOR)
----
01100    (bring down next 0)
 1011    (XOR)
 ----
 01110   (bring down next 0)
  1011   (XOR)
  ----
  01010  (bring down last 0)
   1011  (XOR)
   ----
   0001  --> 3-bit Remainder (CRC) = 001
```

3. **Attach the CRC:** Replace the 3 padded zeros with `001` -> transmit **`1101001`**.
4. **Receiver divides `1101001` by `1011` using XOR:** Final step gives `1011 XOR 1011 = 0000` (**zero remainder = clean frame!**).
- **Built in & used in:** Pure **hardware** (**LFSR shift registers + XOR gates**) inside NICs for **Ethernet (802.3), Wi-Fi (802.11)**, Bluetooth, **ZIP/PNG**, and **HDDs/SSDs** -- specifically designed to catch **burst errors**.

## Written Exam Angle (How to Score Full Marks)

- Keep each comparison table to **5-6 crisp rows** (bold keywords on the left, short phrases on the right -- never walls of text).
- Always pair **IEEE 802.3 (Wired)** vs. **IEEE 802.11 (Wireless)** for CSMA, and explicitly name **OSI layers** (Data Link for CRC vs. Network/Transport for Checksum) plus **burst error detection** for CRC.
- If a 5-mark **CRC numerical** appears, follow the 3-step recipe: (1) convert polynomial $G(x)$ to binary, (2) append **$r$ zeros** (highest power of $x$) and XOR-divide (only XOR when the leading bit is `1`), (3) replace the $r$ zeros with the $r$-bit remainder to form the final codeword.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (CSMA/CD in Modern Ethernet):** Modern **full-duplex switched Ethernet** does **not** use CSMA/CD (dedicated send/receive paths mean zero collisions); CSMA/CD applies to legacy **half-duplex** shared media (hubs/coax).
- **MCQ Trap #2 (Hidden Terminal Problem):** Solved in wireless **CSMA/CA** via the **RTS/CTS** handshake.
- **MCQ Trap #3 (CRC Padding Length):** If the divisor has **$k$ bits** (e.g., `1011` has 4 bits), append **$k - 1$ zeros** (3 zeros = highest power $r$ of $G(x)$), producing an **$r$-bit** remainder.
- **MCQ Trap #4 (Hardware vs. Software):** **CRC** runs in **hardware** at Layer 2 (Ethernet/Wi-Fi); **Checksum** runs in **software** at Layers 3/4 (IPv4/TCP/UDP); and in Checksum addition, never discard a left overflow carry -- wrap it around and add it to the LSB.
- **MCQ Trap #5 (Collision vs. Bit Errors):** CSMA/CD and CSMA/CA handle **shared-medium collisions** at the MAC sublayer, NOT bit-error correction.
