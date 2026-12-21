---
id: ict-concept-virus-worm-trojan
title: Malware Trio -- Virus vs. Worm vs. Trojan Horse
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Cybersecurity
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Think of three office intruders: a Virus is a flu germ clinging to a coffee mug (needs a host file + human click to spread); a Worm is a self-cloning burglar walking autonomously through unlocked network doors (no host, no click, fastest spread); and a Trojan Horse is a fake 'Free Gift' box hiding a spy inside (NEVER self-replicates -- tricks you into installing a backdoor).\nQuick filter: Self-replicates with host = Virus; Self-replicates standalone over network = Worm; Disguised with ZERO self-replication = Trojan."
memoryHook: "Virus = Host + User Click (Flu); Worm = Standalone + Auto-Network Spread (Self-Cloning Burglar); Trojan = Fake Gift + NO Self-Replication (Spy Backdoor)."
version: 1
tags:
  - concepts
  - cybersecurity
  - malware
  - virus
  - worm
  - trojan-horse
---

## The Real-Life Story

Picture three ways an attacker breaks into an office network:

1. **Virus (Flu Germ on a Mug):** Cannot travel by itself. It glues its code onto a legitimate **host program or document** (`.exe`, Word macro, boot sector). Nothing happens until a human opens or runs that infected file -- then it wakes up, copies itself onto other files, and corrupts or destroys data (*e.g., Melissa, ILOVEYOU*).
2. **Worm (Self-Cloning Burglar):** A **standalone** program needing **no host file and no user action**. It scans the LAN/Internet for unpatched holes (like an open SMB port), copies itself automatically to neighboring machines at machine speed, and chokes network bandwidth & CPU (*e.g., Morris Worm, Code Red, WannaCry's spread module*).
3. **Trojan Horse (Gift Box Hiding a Spy):** Pretends to be useful software (*"Free Game Crack"* or *"PDF Editor"*). It **does NOT self-replicate**. Instead, it uses social engineering so *you* willingly install it -- then quietly opens a remote backdoor (**RAT**), logs keystrokes, or steals banking logins (*e.g., Zeus, Emotet*).

## Classic Exam & MCQ Traps

1. **"Which malware does NOT self-replicate?"** $\to$ Always **Trojan Horse**! (Both Viruses and Worms self-replicate.)
2. **"Which malware spreads autonomously across a network with zero user action and no host file?"** $\to$ Always **Worm**!
3. **Hybrid Malware Reality:** Modern attacks often combine classes -- e.g., a **Trojan dropper** tricks a user into installing a **Ransomware** payload that spreads across the company LAN using a **Worm** module.
