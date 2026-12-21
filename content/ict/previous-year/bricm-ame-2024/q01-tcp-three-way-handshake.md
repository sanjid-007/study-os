---
id: bricm-2024-q1
title: TCP 3-Way Handshake Protocol (SYN, SYN-ACK, ACK) With Diagram & Sequence Numbers
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: TCP Connection Management
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "TCP establishes a reliable full-duplex connection via a 3-Way Handshake before sending application data: (1) Client sends SYN (Seq = x), (2) Server replies SYN-ACK (Seq = y, Ack = x + 1), (3) Client sends ACK (Seq = x + 1, Ack = y + 1).\nExample: Host X sends SYN=4321 -> Server replies SYN=5501, ACK=4322 -> Host X replies ACK=5502 (both enter ESTABLISHED state)."
memoryHook: "SYN ('Can you hear me? My counter starts at 4321'), SYN-ACK ('Got 4321, expect 4322! My counter starts at 5501'), ACK ('Got 5501, expect 5502 -- let's talk!')."
version: 1
tags:
  - tcp
  - three-way-handshake
  - syn-ack
  - networking
  - bricm
  - written
---

## Problem Statement

Explain the **TCP 3-Way Handshake** protocol for establishing a TCP connection, including a labeled sequence diagram and a concrete sequence-number walkthrough.

## Real-Life Story Analogy

Think of calling a colleague over a crackly two-way walkie-talkie before reading out critical financial numbers:
1. **Step 1 -- `SYN` (Client -> Server):** *"Hey, can you hear me? I'll number my messages starting at `#4321`. Over!"*
2. **Step 2 -- `SYN-ACK` (Server -> Client):** *"Loud and clear! I received `#4321` (so send `#4322` next). Can you hear ME? I'll number my messages starting at `#5501`. Over!"*
3. **Step 3 -- `ACK` (Client -> Server):** *"Loud and clear! I received `#5501` (so send `#5502` next). Connection open -- let's begin!"*

Notice why **3 messages** (not 2!) are required: both sides must prove they can **send AND receive**, and both sides must synchronize their **Initial Sequence Numbers (ISNs)** before a single byte of real data flies!

## 3-Way Handshake Sequence Diagram (With Concrete Sequence Numbers)

```text
      Client (Host X)                                         Server
      [State: CLOSED]                                     [State: LISTEN]
            |                                                    |
            |  1. SYN (Seq = 4321)                               |
      [SYN-SENT] ----------------------------------------------> |
            |                                              [SYN-RECEIVED]
            |  2. SYN-ACK (Seq = 5501, Ack = 4322)               |
            | <------------------------------------------------- |
            |                                                    |
            |  3. ACK (Seq = 4322, Ack = 5502)                   |
    [ESTABLISHED] ---------------------------------------------> |
            |                                              [ESTABLISHED]
            |  <========= Full-Duplex Data Transfer ==========>  |
```

## Step-by-Step Protocol Breakdown

### Step 1: `SYN` (Synchronize -- Client Initiates)
- Client (`Host X`) sends a TCP segment with the **`SYN = 1`** flag set and chooses a random **Initial Sequence Number (ISN)**, e.g., `Seq = 4321`.
- Client transitions from `CLOSED` to **`SYN-SENT`**.
- **Purpose:** Announces the request to open a session and informs the server of the client's starting sequence number.

### Step 2: `SYN-ACK` (Synchronize-Acknowledge -- Server Responds)
- Server (listening in `LISTEN` state) receives `SYN = 4321`, allocates connection buffers, and replies with **`SYN = 1, ACK = 1`**:
  - Sets **`Ack = 4322`** (`4321 + 1`), confirming receipt of the client's `SYN` and indicating the next sequence number it expects from the client.
  - Picks its own random ISN, e.g., **`Seq = 5501`**.
- Server transitions from `LISTEN` to **`SYN-RECEIVED`**.

### Step 3: `ACK` (Acknowledge -- Connection Established)
- Client receives the server's `SYN-ACK`, verifies `Ack == 4322`, and sends a final segment with **`ACK = 1`**:
  - Sets **`Seq = 4322`** and **`Ack = 5502`** (`5501 + 1`), confirming receipt of the server's `SYN`.
- Client enters **`ESTABLISHED`** upon sending `ACK`; Server enters **`ESTABLISHED`** upon receiving `ACK`.
- **Full-duplex data transfer** now begins! *(The client can even piggyback the first application payload inside Step 3's `ACK` segment.)*

## TCP Flag & State Summary Table

| Step | Direction | Active Flags | `Seq` | `Ack` | Sender State After |
|---|---|---|---|---|---|
| **1** | Client -> Server | `SYN` | `x` (`4321`) | `--` | `SYN-SENT` |
| **2** | Server -> Client | `SYN, ACK` | `y` (`5501`) | `x + 1` (`4322`) | `SYN-RECEIVED` |
| **3** | Client -> Server | `ACK` | `x + 1` (`4322`) | `y + 1` (`5502`) | `ESTABLISHED` |

## Written Exam Angle

- Always draw the **two vertical lifelines (`Client` and `Server`) with 3 diagonal arrows** labeled with BOTH the flags (`SYN`, `SYN-ACK`, `ACK`) AND exact incremented sequence/ack numbers (`x`, `y / x+1`, `x+1 / y+1` + concrete numbers like `4321 / 5501`).
- Showing the **TCP states** (`CLOSED -> SYN-SENT -> ESTABLISHED` and `LISTEN -> SYN-RECEIVED -> ESTABLISHED`) guarantees full marks!

## Exam-Ready MCQ Traps

1. **Why Does `SYN` Increment `Ack` by `+1` With Zero Data Bytes?** Even though a `SYN` segment carries `0` payload bytes, TCP defines the `SYN` (and `FIN`) control flags as **consuming `1` phantom sequence number** so they can be reliably acknowledged (`Ack = ISN + 1`). By contrast, a pure `ACK` segment consumes **`0`** sequence numbers!
2. **SYN Flood DoS Attack:** An attacker sends thousands of Step-1 `SYN` packets with spoofed source IPs and **never sends Step-3 `ACK`**, exhausting the server's half-open `SYN-RECEIVED` connection backlog queue! Defense: **SYN Cookies**.
3. **Connection Setup = 3-Way, Teardown = 4-Way:** Opening TCP takes **3 steps** (`SYN, SYN-ACK, ACK`), whereas graceful closing takes **4 steps** (`FIN -> ACK -> FIN -> ACK`) because TCP is full-duplex and each direction closes independently!
