---
id: ict-concept-tcp-three-way-handshake
title: TCP 3-Way Handshake (SYN, SYN-ACK, ACK)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Networking
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Before sending reliable bytes, TCP opens a full-duplex link like a 3-step walkie-talkie check: (1) Client sends SYN (Seq = x), (2) Server replies SYN-ACK (Seq = y, Ack = x + 1), (3) Client replies ACK (Seq = x + 1, Ack = y + 1).\nEach SYN flag consumes 1 phantom sequence number (+1) so both sides confirm two-way reachability and synchronize their starting byte counters before entering ESTABLISHED."
memoryHook: "SYN (Seq=x) -> SYN-ACK (Seq=y, Ack=x+1) -> ACK (Seq=x+1, Ack=y+1): 3 steps to open a TCP pipe, 4 steps (FIN/ACK/FIN/ACK) to close it!"
version: 1
tags:
  - concepts
  - tcp
  - three-way-handshake
  - syn-flood
  - networking
---

## The Real-Life Story

Imagine two pilots syncing their walkie-talkies before reading off flight coordinates:
1. **Pilot A -> B (`SYN`, `Seq = 4321`):** *"Can you hear me? My packet counter starts at `4321`!"* (State: `SYN-SENT`)
2. **Pilot B -> A (`SYN-ACK`, `Seq = 5501, Ack = 4322`):** *"Heard `4321`, send `4322` next! Can you hear ME? My counter starts at `5501`!"* (State: `SYN-RECEIVED`)
3. **Pilot A -> B (`ACK`, `Seq = 4322, Ack = 5502`):** *"Heard `5501`, send `5502` next! Both channels verified -- let's fly!"* (Both sides: `ESTABLISHED`!)

```text
  Client (CLOSED -> SYN-SENT)                        Server (LISTEN -> SYN-RECEIVED)
       | ---- 1. SYN (Seq = x) -----------------------> |
       | <--- 2. SYN-ACK (Seq = y, Ack = x + 1) ------- |
       | ---- 3. ACK (Seq = x + 1, Ack = y + 1) ------> |
       |            [ Both: ESTABLISHED ]               |
```

## Classic MCQ Traps

1. **Phantom Sequence Number (`+1`) Trap:** Even with `0` bytes of application payload, the `SYN` (and `FIN`) control flag consumes **`1` sequence number** so `Ack` increments by `+1`. Pure `ACK` segments consume **`0`** sequence numbers!
2. **SYN Flood DoS Attack:** Attackers blast fake Step-1 `SYN` requests and withhold Step-3 `ACK`, filling up the server's `SYN-RECEIVED` half-open backlog table -- mitigated using **SYN Cookies**.
3. **3-Way Open vs. 4-Way Close:** Opening TCP takes **3 segments** (`SYN`, `SYN-ACK`, `ACK`), while graceful full-duplex teardown takes **4 segments** (`FIN -> ACK -> FIN -> ACK`) because each half of the connection closes independently!
