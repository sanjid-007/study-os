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
quickSummary: "1. TCP establishes a reliable full-duplex session in 3 steps before transferring data: (1) Client sends SYN (Seq = x), (2) Server replies SYN-ACK (Seq = y, Ack = x + 1), (3) Client replies ACK (Seq = x + 1, Ack = y + 1).\n2. Concrete trace: Host X sends SYN (Seq=4321) -> Server replies SYN-ACK (Seq=5501, Ack=4322) -> Host X sends ACK (Seq=4322, Ack=5502), moving both sides into ESTABLISHED state.\n3. Three steps (not two) are required so BOTH sides verify two-way reachability and synchronize their random Initial Sequence Numbers (ISNs), with each SYN consuming 1 phantom sequence number."
memoryHook: "Two engineers on stormy walkie-talkies: 'Hear me? Start at 4321' -> 'Got 4321, expect 4322; hear ME? Start at 5501' -> 'Got 5501, expect 5502 -- both radios confirmed, let's talk!'"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Why Blurting Out Numbers Over a Stormy River Fails.**
Imagine two bridge engineers standing on opposite banks of a loud, stormy river with two-way walkie-talkies. One engineer needs to read critical steel measurements across the water. If she immediately presses talk and starts reading numbers, her partner's radio might be off, measurements could vanish in static, or a delayed echo from yesterday's radio test could corrupt today's blueprint!

**Scene 2: The Strict Three-Message Check-In.**
Before reading a single measurement, both engineers follow a three-part check-in:
- **Message 1 (Caller Opens):** The west-bank engineer radios: *"Can you hear me? I am starting my numbered notebook at page 4321. Over!"* Then she waits.
- **Message 2 (Listener Confirms & Opens Back):** Hearing her, the east-bank engineer opens a fresh notepad and replies: *"Loud and clear! I got page 4321, so send page 4322 next. Can you hear ME? I am starting my reply notebook at page 5501. Over!"*
- **Message 3 (Caller Confirms Back):** Hearing him proves his speaker and her receiver work too! She answers: *"Got page 5501, so send page 5502 next. Both directions work -- let's begin!"*

**Scene 3: Why Two Messages Are Never Enough.**
Notice why stopping after Message 2 fails: the caller knows the listener heard her, *but the listener still has zero proof that the caller heard his reply or received his starting number 5501!* Only after Message 3 arrives do *both* engineers know both directions are open and both starting notebooks are locked in sync.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two-way walkie-talkie conversation requiring reliable delivery | **Full-Duplex Reliable TCP Connection:** Allows simultaneous ordered, error-checked byte streams in both directions |
| Starting each notebook at a fresh number (`4321` and `5501`) | **Random Initial Sequence Numbers (ISNs: `x = 4321`, `y = 5501`):** Prevents old delayed segments from colliding with a new session |
| Message 1: *"Can you hear me? Starting at 4321"* | **Step 1 -- `SYN` Segment (`SYN = 1, Seq = 4321`):** Client requests connection (`CLOSED -> SYN-SENT`) |
| Message 2: *"Got 4321 (expect 4322); starting mine at 5501"* | **Step 2 -- `SYN-ACK` Segment (`SYN = 1, ACK = 1, Seq = 5501, Ack = 4322`):** Server acknowledges client's `SYN` and synchronizes its own ISN (`LISTEN -> SYN-RECEIVED`) |
| Message 3: *"Got 5501 (expect 5502) -- let's begin!"* | **Step 3 -- `ACK` Segment (`ACK = 1, Seq = 4322, Ack = 5502`):** Client confirms server's `SYN`; both enter **`ESTABLISHED`** state |
| Counting the opening call itself as 1 page (`4321 -> 4322`, `5501 -> 5502`) | **Phantom Sequence Number Rule:** A `SYN` flag consumes `1` sequence number even with `0` payload bytes so it can be reliably acknowledged |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Labeled Sequence Diagram (Concrete Walkthrough: `ISN_c = 4321`, `ISN_s = 5501`)

```text
      Client (Host X)                                            Server
      [State: CLOSED]                                        [State: LISTEN]
             |                                                      |
             |  Step 1: SYN (Flags: SYN=1)                          |
             |          Seq = 4321                                  |
      [SYN-SENT] -------------------------------------------------> |
             |                                                [SYN-RECEIVED]
             |  Step 2: SYN-ACK (Flags: SYN=1, ACK=1)               |
             |          Seq = 5501, Ack = 4322                      |
             | <--------------------------------------------------- |
             |                                                      |
             |  Step 3: ACK (Flags: ACK=1)                          |
             |          Seq = 4322, Ack = 5502                      |
    [ESTABLISHED] ------------------------------------------------> |
             |                                                 [ESTABLISHED]
             |  <========== Full-Duplex Data Transfer ===========>  |
```

### Step-by-Step Protocol Mechanics

1. **Step 1 -- `SYN` (Synchronize, Client -> Server):**
   - The client (`Host X`, initially `CLOSED`) selects a random 32-bit **Initial Sequence Number (ISN)**, here `x = 4321`, sets the TCP control flag **`SYN = 1`**, and transmits the segment to the server's listening port.
   - Client state transitions: `CLOSED` $\to$ **`SYN-SENT`**.
   - Also advertises initial TCP options (such as Maximum Segment Size `MSS` and Receive Window `rwnd`).

2. **Step 2 -- `SYN-ACK` (Synchronize-Acknowledge, Server -> Client):**
   - The server (waiting in **`LISTEN`** state) receives `SYN (Seq = 4321)`, allocates connection buffers/TCB resources, and replies with BOTH **`SYN = 1`** and **`ACK = 1`** set:
     - **`Ack = x + 1 = 4322`**: confirms receipt of client's `SYN` and declares byte `4322` as the next sequence number expected from the client.
     - **`Seq = y = 5501`**: announces the server's own independent random ISN.
   - Server state transitions: `LISTEN` $\to$ **`SYN-RECEIVED`**.

3. **Step 3 -- `ACK` (Acknowledge, Client -> Server):**
   - The client receives `SYN-ACK`, verifies `Ack == 4322` (confirming the server received its `SYN`), and sends a segment with **`ACK = 1`**:
     - **`Seq = x + 1 = 4322`**
     - **`Ack = y + 1 = 5502`**: confirms receipt of the server's `SYN` and declares byte `5502` as the next expected byte from the server.
   - Client immediately enters **`ESTABLISHED`** upon sending Step 3; Server enters **`ESTABLISHED`** upon receiving Step 3.
   - **Full-duplex data transfer** begins immediately *(the client may even piggyback the first application data bytes directly inside Step 3's `ACK` segment)*.

### Complete Flag, Sequence & State Summary Table

| Step | Direction | Active TCP Flags | `Seq` Number | `Ack` Number | Payload Bytes | Sender State After Step |
|---|---|---|---|---|---|---|
| **1** | Client -> Server | `SYN` | `x` (`4321`) | `--` (invalid) | `0` | `SYN-SENT` |
| **2** | Server -> Client | `SYN, ACK` | `y` (`5501`) | `x + 1` (`4322`) | `0` | `SYN-RECEIVED` |
| **3** | Client -> Server | `ACK` | `x + 1` (`4322`) | `y + 1` (`5502`) | `0` *(or piggybacked data)* | `ESTABLISHED` |

### Why This Works & Why Not

- **Why 2-Way Handshake fails:** If TCP stopped after Step 2 (`SYN` and `SYN-ACK`), two critical bugs would occur:
  1. The server would never know whether its own `SYN` (and ISN `5501`) actually reached the client, breaking full-duplex reliability.
  2. **Delayed duplicate `SYN` bug:** If an old delayed `SYN` packet from an earlier network hiccup arrived late at the server, a 2-way server would immediately open a "half-open ghost connection" and waste memory forever waiting for data from a client that never requested a connection! In a 3-way handshake, the client rejects the unexpected `SYN-ACK` with a **`RST`** (Reset) segment instead of sending Step 3 `ACK`.
- **Why `SYN` increments `Ack` by `+1` even with `0` payload bytes:** TCP assigns the `SYN` (and `FIN`) flags **1 phantom sequence number** each so that the sender can distinguish whether the `SYN` itself was acknowledged (`Ack = ISN + 1`). By contrast, a pure `ACK` carrying zero data consumes **`0`** sequence numbers.
- **Why random ISNs are chosen instead of always starting at `0`:** Starting every connection at `Seq = 0` would let delayed packets from a previous closed session on the same IP/port corrupt the new session, and would allow off-path attackers to predict sequence numbers and hijack TCP connections (**TCP Sequence Prediction Attack**).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Draw the 2-lifeline vertical sequence diagram (`Client` and `Server`)** with 3 clear diagonal arrows labeled with BOTH flags (`SYN`, `SYN-ACK`, `ACK`) AND sequence/ack numbers (symbolic `x, y` AND concrete numbers `4321, 5501`).
2. **Label all TCP FSM states explicitly** along both lifelines (`CLOSED -> SYN-SENT -> ESTABLISHED` on Client; `LISTEN -> SYN-RECEIVED -> ESTABLISHED` on Server).
3. **Explain the 3 steps in concise bullet points** and add a crisp 2-line explanation of **why 3 steps (not 2) are necessary** (two-way ISN sync + preventing delayed duplicate connections).

### High-Yield Exam Traps
1. **Forgetting `+1` on `Ack` After `SYN`:** A `SYN` segment with `Seq = 4321` and `0` bytes of data MUST be acknowledged with **`Ack = 4322`** (`+1` for the `SYN` flag) -- NEVER `Ack = 4321`! Meanwhile, a data-free Step 3 `ACK` uses `Seq = 4322` and does NOT advance `Seq` further until actual payload bytes are sent.
2. **SYN Flood DoS Attack & Defense:** Attackers exploit Step 2 by flooding a server with spoofed Step 1 `SYN` packets and *never sending Step 3 `ACK`*, filling the server's half-open `SYN-RECEIVED` backlog queue. Standard defense: **SYN Cookies** (stateless cryptographic ISN encoding until Step 3 `ACK` arrives).
3. **3-Way Setup vs. 4-Way Teardown:** Establishing a TCP connection uses a **3-Way Handshake** (`SYN -> SYN-ACK -> ACK`), whereas gracefully closing a full-duplex TCP connection uses a **4-Way Handshake** (`FIN -> ACK -> FIN -> ACK`) because each side closes its transmit direction independently!
