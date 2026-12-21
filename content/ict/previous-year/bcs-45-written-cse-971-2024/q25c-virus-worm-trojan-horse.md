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
quickSummary: "1. Virus attaches to a host file, document, or boot sector and self-replicates ONLY when a user runs or opens that infected host (e.g., Melissa, ILOVEYOU).\n2. Worm is standalone self-replicating malware requiring NO host file and NO human action -- spreads autonomously across networks via vulnerabilities and chokes bandwidth/resources (e.g., Morris Worm, Code Red, WannaCry worm).\n3. Trojan Horse disguises itself as useful/legitimate software, does NOT self-replicate, relies on social engineering for installation, and secretly steals data or opens a remote backdoor (e.g., Zeus, Emotet)."
memoryHook: "In an office complex: a Virus is a flu germ waiting on a coffee mug until someone drinks from it, a Worm is a self-cloning burglar racing autonomously through unlocked doors, and a Trojan is a spy hidden inside a free gift box who never clones himself."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Hitchhiking Germ on a Coffee Mug:** Imagine a busy multi-floor office facing three very different intruders. The first is a contagious flu germ resting quietly on the rim of a shared coffee mug. On its own, that germ cannot walk down a corridor or open a door. It stays completely still until an employee picks up the mug and takes a sip. Only because a person touched and used that host mug does the germ wake up, spread copies onto nearby mugs and folders, and spoil the work on that desk.

**Scene 2 -- The Self-Cloning Burglar Who Needs Nobody's Help:** The second intruder moves at a terrifying speed. This burglar needs no mug to ride on and never waits for anyone to open or touch anything. The instant he slips into one room, he automatically checks every hallway for unlocked doors, clones himself into two, then four, then hundreds, sprinting autonomously from floor to floor. Even before stealing a single folder, the mob of clones jams every corridor and elevator until honest workers can barely move.

**Scene 3 -- The Smiling Spy Inside a Free Gift Box:** The third intruder relies on charm rather than speed. Like the ancient wooden horse left outside Troy, a glossy parcel arrives at reception labeled *"Free Luxury Espresso Machine!"* This intruder never makes copies of himself and never hunts for unlocked hallway doors. Instead, he tricks a trusting employee into carrying the box inside and plugging it in. Once welcomed indoors, a quiet spy slips out, unlocks a hidden side entrance for his boss outside, and silently photographs confidential vault codes.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Contagious germ resting on a shared coffee mug | **Computer Virus** -- malicious code attached to a **host file**, macro, or boot sector |
| Employee picking up and sipping from the mug | **Human Activation Required** -- virus runs only when the user opens/executes the host file |
| Germ multiplying onto nearby mugs and folders | **File-Level Self-Replication** -- injects copies into other local/shared host files |
| Self-cloning burglar racing through unlocked doors alone | **Computer Worm** -- standalone program needing **no host file** and **no user click** |
| Checking hallways for unlocked doors | **Automated Network Exploitation** -- scans LAN/WAN for unpatched services or open ports |
| Mob of clones clogging corridors and elevators | **Resource & Bandwidth Exhaustion** -- saturates network links, CPU, and memory |
| Glossy "Free Espresso Machine" gift box | **Trojan Horse** -- malware disguised as useful/legitimate software via **social engineering** |
| Spy never making copies of himself | **Non-Self-Replicating** -- Trojans do **NOT** replicate automatically across files or hosts |
| Hidden side entrance & photographing vault codes | **Backdoor / Remote Access Trojan (RAT)** -- stealthy espionage, credential theft, botnet control |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Core Definitions

All three belong to **Malware** (malicious software), yet they differ fundamentally in **host dependency**, **self-replication**, **need for human action**, and **primary objective**:

1. **Computer Virus:** Malicious code embedded inside a legitimate host (executable `.exe`/`.dll`, Office macro document, or boot sector). It stays dormant until a human runs or opens the infected host, whereupon it self-replicates into other host files and executes its payload (corrupting, modifying, or deleting data).
2. **Computer Worm:** A **standalone** self-replicating program requiring neither a host file nor user interaction. It propagates autonomously across networks by exploiting unpatched OS/service vulnerabilities, rapidly consuming network bandwidth, CPU cycles, and memory while often dropping secondary payloads.
3. **Trojan Horse:** A standalone malicious program **disguised as benign or useful software** (e.g., fake PDF converter, cracked utility, spoofed invoice). Unlike viruses and worms, a Trojan **does NOT self-replicate**. It relies on social engineering to trick users into installing it, then covertly creates backdoors, logs keystrokes, steals banking credentials, or enrolls the machine in a botnet.

### Comprehensive Comparison Matrix: Virus vs. Worm vs. Trojan Horse

| Dimension | Computer Virus | Computer Worm | Trojan Horse |
|---|---|---|---|
| **Host Requirement** | **Requires a host** file, document macro, or boot sector | **Standalone** -- needs **NO host file** | **Standalone**, disguised as a legitimate/useful app |
| **Self-Replication?** | **Yes** -- attaches copies to other host files/programs | **Yes** -- autonomously copies itself to other networked hosts | **No** -- does **NOT** self-replicate on its own |
| **Human Action Needed?** | **Yes** -- user must open/execute the infected host | **No** -- spreads automatically across networks | **Yes** -- user is tricked via **social engineering** into installing/running it |
| **Primary Spreading Vector** | Shared USB drives, email attachments, infected installers, macros | Network links, unpatched OS/service exploits (e.g., SMB), automated scanning | Phishing lures, pirated/cracked software, spoofed apps & browser add-ons |
| **Spreading Speed** | **Moderate** (limited by human file sharing & execution) | **Very Fast / Exponential** (automated machine-speed propagation) | **Slow** (each victim must be deceived individually) |
| **Primary Objective / Impact** | Corrupt, alter, or delete files/system data; disrupt local execution | Exhaust **network bandwidth, CPU & RAM**; rapidly seed large-scale outbreaks | **Stealthy unauthorized access**: backdoors (RAT), credential theft, spying, botnets |
| **Remote Attacker Control** | Typically executes a pre-programmed local payload | Often includes automated propagation + C2/botnet coordination | Commonly provides interactive remote control (**RAT**) |
| **Classic Examples** | *Brain*, *ILOVEYOU*, *Melissa*, *CIH (Chernobyl)* | *Morris Worm (1988)*, *Code Red*, *Slammer*, *Conficker*, *WannaCry (worm engine)* | *Zeus*, *Back Orifice*, *SubSeven*, *Emotet* |

### Visual Propagation Walkthrough

```text
VIRUS   : [Host File + Virus] --(User opens file)--> Injects into other local/shared files
WORM    : [Standalone Worm]   --(Scans & exploits)--> Auto-clones PC1 -> PC2 -> PC3 ...
TROJAN  : [Fake "Free App"]   --(User installs it)--> Opens secret backdoor -> Steals data
                                                      (Zero self-replication!)
```

### Why This Works & Why Not

- **Why a single defensive control fails against all three:**
  - Disabling untrusted macros and scanning file attachments stops classic **viruses**, but will not stop a **worm** arriving straight over an unpatched network port (such as SMB port 445).
  - Strict firewalls and timely OS patching block **worms**, yet a **Trojan** walks right past a perimeter firewall because an authorized user willingly downloads and launches the disguised installer.
  - Therefore, real security requires **defense in depth**: patching + network segmentation (against worms), antivirus + macro restrictions (against viruses), and user awareness + signed apps + least privilege (against Trojans).
- **Why Trojans deliberately avoid self-replication:** Rapid self-replication generates noisy network traffic and CPU spikes that trigger intrusion-detection alarms. A Trojan's business model is **stealthy persistence** -- staying unnoticed for months to harvest credentials or bank logins.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Opening Hook (1 mark):** Give a crisp 1-sentence definition of **Malware** and name the three classes.
2. **Structured Comparison Table (4–5 marks):** Draw a clean 3-column, 7-to-8-row comparison table explicitly contrasting *Host Requirement*, *Self-Replication*, *Human Action Needed*, *Spreading Mechanism & Speed*, *Primary Objective*, and *Real-World Examples*.
3. **Propagation Diagram & Defense Note (1 mark):** Add the compact 3-line propagation sketch (`Virus / Worm / Trojan`) and 2 lines explaining why layered defenses are needed.

### High-Yield Exam Traps
- **Trap 1 -- "Which Malware Does NOT Self-Replicate?":** Always **Trojan Horse**. Both Viruses and Worms self-replicate; Trojans never do.
- **Trap 2 -- "Spreads Autonomously Without Host File or User Action":** Always **Worm**. If a question mentions *attaching to a host file* and *waiting for execution*, the answer is **Virus**.
- **Trap 3 -- Real-World Hybrids (e.g., WannaCry):** Modern attacks frequently combine categories -- **WannaCry** delivered a *ransomware* payload using a **network worm** propagation module (exploiting Windows SMB EternalBlue) so it spread across unpatched LANs with zero clicks.
