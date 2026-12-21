---
id: ict-concept-csma-cd-ca
title: CSMA/CD vs. CSMA/CA & The Hidden Terminal Problem
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Networking
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "CSMA/CD (Wired 802.3) is a dinner table: if two people speak at once, both hear the clash, stop immediately (Jam Signal), and wait a random moment before retrying.\nCSMA/CA (Wi-Fi 802.11) is a classroom: because wireless radios cannot hear while shouting (and face Hidden Nodes), you raise your hand (RTS), wait for a nod (CTS), and wait for 'got it' (ACK)."
memoryHook: "CSMA/CD = wired 802.3 dinner table (reactive Detection + Jam + Backoff); CSMA/CA = wireless 802.11 classroom (proactive Avoidance + RTS/CTS + ACK)."
version: 1
tags:
  - concepts
  - networking
  - csma
  - hidden-terminal
---

## The Real-Life Story

- **CSMA/CD (IEEE 802.3 Wired Ethernet) = Dinner Table:** Everyone shares one table (cable). If two people start talking at once, both hear the clash instantly, stop mid-sentence (**Jam Signal**), and wait a random pause (**Binary Exponential Backoff**) before retrying.
- **CSMA/CA (IEEE 802.11 Wi-Fi) = Strict Classroom:** Wireless radios shout so loudly that their own transmitter drowns out their receiver -- they cannot hear a clash mid-sentence! Worse, two students on opposite sides of the room cannot hear each other (**Hidden Terminal Problem**), only the teacher (router) in the middle. So you wait politely (**IFS**), optionally raise your hand (**`RTS`**), wait for the teacher's nod (**`CTS`**), and require a confirmation nod (**`ACK`**).

## Exam Trap

- Modern **full-duplex switched Ethernet** does **not** need CSMA/CD because send and receive travel on separate collision-free lanes; CSMA/CD belongs to legacy **half-duplex** shared media.
