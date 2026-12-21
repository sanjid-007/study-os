---
id: bcs45-cse-q25c
title: Differences Among Virus, Worm, and Trojan Horse
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Malware Taxonomy & Threat Analysis
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 30
hasErrata: false
inMistakeVault: true
quickSummary: "1. Virus = malicious code attached to a host file/program; self-replicates ONLY when a human executes/opens the infected host (e.g., Melissa, ILOVEYOU).\n2. Worm = standalone self-replicating malware requiring NO host file and NO human action; spreads rapidly across networks by exploiting vulnerabilities and consumes bandwidth/resources (e.g., Morris Worm, Code Red, WannaCry).\n3. Trojan Horse = malware disguised as legitimate/useful software; does NOT self-replicate; relies on social engineering to trick users into installing it, then steals data or opens a remote backdoor (e.g., Zeus, Emotet)."
memoryHook: "Virus needs a host + user click (like flu); Worm walks alone across networks at lightning speed (like a self-driving burglar); Trojan hides inside a fake gift and NEVER self-replicates."
version: 1
tags:
  - cybersecurity
  - malware
  - virus
  - worm
  - trojan-horse
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What are the **differences among Virus, Worm, and Trojan Horse**?

## Real-Life Story Analogy (Zero Prerequisites)

Think of three different types of intruders trying to attack a corporate office building:

1. **Virus = A Flu Germ on a Coffee Mug:** It **cannot move on its own**. It attaches itself to a host object (an `.exe` file or Word macro). Only when a human picks up and uses that infected mug (**opens/runs the host file**) does the germ activate, replicate onto other mugs, and corrupt files.
2. **Worm = A Self-Cloning Burglar Walking Through Unlocked Doors:** It needs **no host object and no human click**. Once one machine is breached, it scans the office network for unlocked doors (unpatched OS/network ports), copies itself autonomously from computer to computer at machine speed, and chokes the hallways (**exhausts network bandwidth and system resources**).
3. **Trojan Horse = A Free "Gift Box" Hiding a Spy Inside:** Named after the wooden horse of Troy. It disguises itself as a helpful tool (*"Free PDF Converter"* or *"Cracked Office Installer"*). It **does NOT self-replicate**; instead, it tricks you into inviting it inside, then quietly unlocks a secret **backdoor** to steal passwords, banking credentials, or give attackers remote control!

## Core Comparison Matrix: Virus vs. Worm vs. Trojan Horse

| Dimension | Computer Virus | Computer Worm | Trojan Horse |
|---|---|---|---|
| **Nature / Host Requirement** | **Requires a host** file, boot sector, or document to attach to. | **Standalone program** -- needs **NO host file**. | **Standalone program disguised** as legitimate/useful software. |
| **Self-Replication?** | **Yes** -- replicates by injecting copies into other host files/programs. | **Yes** -- autonomously copies itself across network hosts. | **No** -- does **NOT** self-replicate on its own. |
| **Human Action Required?** | **Yes** -- user must execute/open the infected file or media. | **No** -- spreads automatically via network vulnerabilities/open ports. | **Yes** -- relies on **social engineering** to trick the user into downloading/running it. |
| **Propagation Vector** | Infected USB drives, email attachments, pirated executables, macros. | Network links, unpatched OS/service exploits (e.g., SMB), LAN/WAN scanning. | Fake software installers, phishing emails, spoofed apps/browser extensions. |
| **Spreading Speed** | **Moderate** (limited by how often users share/run infected files). | **Very Fast / Exponential** (automated machine-speed network scanning). | **Slow** (each victim must be individually tricked). |
| **Primary Objective / Impact** | Corrupt, modify, or delete files/system data; disrupt execution. | Consume **network bandwidth, CPU, and memory**; drop secondary payloads (e.g., ransomware). | **Stealthy unauthorized access**: open backdoors (RAT), steal credentials/keystrokes, spy, or enroll host in a botnet. |
| **Typical Remote Control** | Primarily local payload execution (classic viruses act locally without operator commands). | Frequently carries automated C2/botnet control across infected networks. | Commonly designed as a **Remote Access Trojan (RAT)** controlled remotely by an attacker. |
| **Classic Examples** | *Brain*, *ILOVEYOU*, *Melissa*, *CIH (Chernobyl)* | *Morris Worm (1988)*, *Code Red*, *Slammer*, *Conficker*, *WannaCry (worm component)* | *Zeus*, *Back Orifice*, *SubSeven*, *Emotet* |

## Visual Propagation Pattern Summary

```text
VIRUS   : [Host File + Virus] --(User opens file)--> Infects other local/shared files
WORM    : [Standalone Worm]   --(Exploits network)--> Auto-clones PC1 -> PC2 -> PC3 ...
TROJAN  : [Fake "Free App"]   --(User installs it)--> Hidden Backdoor -> Attacker steals data
                                                       (NO self-replication!)
```

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** Start with a 1-line definition of **Malware**, then present a crisp **3-column, 7-to-8-row comparison table** covering *Host Requirement*, *Self-Replication*, *Human Action Needed*, *Spreading Mechanism & Speed*, *Primary Objective*, and *Examples*.
- **MCQ Trap 1 (Which Malware Does NOT Self-Replicate?):** **Trojan Horse**! Both Viruses and Worms self-replicate; Trojans do **not**.
- **MCQ Trap 2 (Which Spreads Without User Intervention or a Host File?):** **Worm**! If an MCQ describes malware that *"propagates autonomously across a network without attaching to any host program"*, the answer is always **Worm**.
- **MCQ Trap 3 (WannaCry Hybrid Confusion):** Many real-world attacks are hybrids -- e.g., **WannaCry** is ransomware whose *propagation engine* was a **network worm** exploiting Windows SMB (EternalBlue), spreading automatically across unpatched LANs with zero clicks.
