---
id: pgcb-2024-q4
title: Demilitarized Zone (DMZ) vs. Security Sandbox in Security Testing
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Network Perimeter & Malware Isolation
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. A DMZ (Demilitarized Zone) is a network-level perimeter buffer subnetwork placed between the untrusted Internet and the trusted internal LAN to safely isolate public-facing servers (Web, Mail, DNS).\n2. A Sandbox is an isolated host/runtime execution environment (VM, container, or restricted OS) used to safely run, test, and observe untrusted code or suspected malware without harming production systems.\n3. Key distinction: DMZ protects network architecture via dual firewalls (Defense-in-Depth), while a Sandbox isolates code execution so malicious or buggy software detonates harmlessly."
memoryHook: "A DMZ is a bank's glass reception lobby shielding the inner vault from public visitors; a Sandbox is a steel bomb-disposal box where you safely open a ticking parcel!"
version: 2
tags:
  - dmz
  - sandbox
  - network-security
  - malware-analysis
  - cybersecurity
  - pgcb
  - buet
  - written
---

## Problem Statement

What are a **Demilitarized Zone (DMZ)** and a **Sandbox** in security testing and cybersecurity? Explain their purposes and differences.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: A Bank That Cannot Brick Up Its Front Door.**
Picture a national bank headquarters. Outside lies the unpredictable public street; deep inside sits the armored inner vault holding customer gold, payroll ledgers, and staff records. The bank cannot brick up its front wall completely, because everyday visitors *must* enter to use cash machines, ask receptionists questions, and drop off letters.

**Scene 2: The Glass Buffer Lobby.**
Instead, the bank builds a reinforced glass reception lobby sandwiched between *two* guard checkpoints. The street-side guard lets visitors into the glass lobby only through narrow service windows. Behind the lobby stands a second heavy steel vault door whose guards forbid anyone in the lobby from strolling uninvited into the inner vault. Even if a clever thief slips past the street guard and takes over a reception desk, the private vault remains safely sealed behind the second wall.

**Scene 3: The Bomb-Disposal Test Chamber.**
Now suppose a suspicious ticking parcel arrives at the mailroom. Would anyone open it inside the glass lobby -- or worse, inside the inner vault? Never! Specialists drop it into a thick, disposable steel blast chamber fitted with cameras and dummy furniture. There, they safely let the parcel trigger on its own, watch every move it tries to make, and then discard the entire chamber without scratching the bank.

**Scene 4: Two Different Jobs.**
The glass lobby is a permanent *floor-plan buffer* protecting private vaults from public counters; the blast box is a *disposable containment cage* for safely opening untrusted packages!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Unpredictable public street | **Untrusted Public Internet (WAN):** Source of both legitimate external users and external attackers |
| Inner armored vault with payroll and customer records | **Trusted Internal Corporate LAN:** Hosts sensitive internal databases, ERP systems, and employee workstations |
| Glass reception lobby with public service counters | **DMZ (Demilitarized Zone / Perimeter Network):** Isolated buffer subnetwork hosting public-facing servers (Web, Mail Relay, DNS) |
| Street-side guard + second steel vault-door guard | **Dual-Firewall Architecture (External & Internal Firewalls):** Enforces **Defense-in-Depth** so a compromised DMZ host cannot initiate connections into the LAN |
| Suspicious ticking parcel | **Untrusted Executable / Suspected Malware / Untested Code:** Code whose runtime behavior is unknown or potentially harmful |
| Thick disposable steel blast chamber with cameras | **Security Sandbox (VM / Container / Restricted Runtime):** Isolated execution environment that monitors file, registry, and network actions safely |
| Throwing away the damaged blast box afterward | **Ephemeral Snapshot Rollback:** Restoring a clean VM/container state instantly after dynamic testing or malware detonation |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Demilitarized Zone (DMZ)

A **Demilitarized Zone (DMZ)** -- also called a **Perimeter Network** -- is a physical or logical buffer subnetwork sitting between an untrusted external network (the Internet) and an organization's trusted internal network (LAN).

```text
             [ Untrusted Public Internet (WAN) ]
                              |
                              v
             +--------------------------------+
             |       External Firewall        |
             | (Allows ONLY 80, 443, 25, 53)  |
             +----------------+---------------+
                              |
                              v
      +----------------------------------------------+
      |          DMZ (Perimeter Subnetwork)          |
      |  [ Web Server ] [ Mail Relay ] [ Public DNS] |
      +-----------------------+----------------------+
                              |
                              v
             +--------------------------------+
             |       Internal Firewall        |
             | (Blocks DMZ -> LAN initiation) |
             +----------------+---------------+
                              |
                              v
      +----------------------------------------------+
      |  Trusted Internal LAN (DB, HR, Finance, AD)  |
      +----------------------------------------------+
```

- **How Traffic Flows Safely:**
  - `Internet -> DMZ`: Strictly permitted on required public service ports only (e.g., HTTPS `443`, SMTP `25`, DNS `53`).
  - `Internal LAN -> DMZ`: Allowed for administration, patching, and pulling queued data.
  - `DMZ -> Internal LAN`: **Denied by default** (or strictly limited to narrow, authenticated application API calls through the internal firewall), preventing lateral movement if a public server is hacked.
  - `Internet -> Internal LAN`: **Strictly blocked.**
- **Role in Security Testing:** Penetration testers verify DMZ segmentation rules to ensure a compromised web server cannot pivot into internal databases or domain controllers.

### Part B: Security Sandbox

A **Security Sandbox** is a tightly restricted, isolated execution environment -- implemented via hardware-assisted Virtual Machines (VMs), OS containers/namespaces, browser process isolation, or syscall filters (`seccomp`) -- where untrusted code is executed and analyzed without access to host files, credentials, or production networks.

```text
      +----------------------------------------------------+
      |              Host OS / Analyst Machine             |
      |   +--------------------------------------------+   |
      |   |         Isolated Security Sandbox          |   |
      |   |  [ Untrusted App / Malware Sample ]        |   |
      |   |        |              |            |       |   |
      |   |   Fake FS       Fake Registry   Mock Net   |   |
      |   +--------------------------------------------+   |
      |              | (Read-Only Telemetry Logs)          |
      |              v                                     |
      |   [ Behavior Report: IOCs, C2 IPs, File Drops ]    |
      +----------------------------------------------------+
```

- **Primary Purposes:**
  1. **Dynamic Malware Analysis:** Safely detonate suspicious email attachments or binaries to log dropped files, persistence keys, and attempted command-and-control (C2) callbacks.
  2. **Runtime Application Containment:** Modern web browsers (per-tab sandboxes) and mobile OSes (Android/iOS app sandboxes) isolate each untrusted webpage or app so a single exploit cannot take over the whole device.
  3. **Safe QA / Security Testing:** Developers test untrusted plugins, payment integrations, or exploit proof-of-concepts without touching production databases.

### Side-by-Side Comparison: DMZ vs. Security Sandbox

| Dimension | Demilitarized Zone (DMZ) | Security Sandbox |
|---|---|---|
| **Architectural Layer** | **Network-level** perimeter subnetwork | **Host / OS / Runtime-level** execution container |
| **Core Purpose** | Safely expose **public-facing production services** while shielding the internal LAN | Safely **run, test, and observe untrusted/suspicious code** without harming host or production |
| **Typical Assets Inside** | Public Web servers, Reverse Proxies, SMTP relays, Public DNS, VPN gateways | Suspected malware samples, browser tabs, third-party plugins, QA test builds |
| **Isolation Mechanism** | Dual Firewalls (or 3-legged firewall), VLANs, Router ACLs | Hypervisors (VMs), OS Containers, restricted privileges & syscall filtering |
| **Network Connectivity** | Controlled inbound public traffic allowed | Usually completely air-gapped or routed to simulated dummy network services |
| **Lifecycle** | Permanent production network zone | Temporary / disposable (reset to clean snapshot after each test) |

### Why This Works & Why Not

- **Why putting a public Web Server directly inside the Internal LAN fails:** One unpatched vulnerability (such as Remote Code Execution) on the web server immediately puts the attacker *inside* the trusted LAN with direct reachability to internal databases and employee PCs. A DMZ breaks that single-hop compromise path.
- **Why you must NEVER place a Database Server inside the DMZ:** A DMZ is assumed to be the "high-risk buffer zone" exposed to Internet attacks. Placing the crown-jewel customer database inside the DMZ defeats its entire purpose; only public frontends belong there.
- **Why a Sandbox alone is not infallible:** Sophisticated malware sometimes attempts **sandbox evasion** (sleeping for 10+ minutes, checking for VM drivers, or waiting for real mouse clicks before activating) or rare **sandbox escape** exploits. Therefore, analysts combine dynamic sandbox runs with static code analysis and network monitoring.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Define DMZ cleanly** and draw the 5-block vertical or horizontal diagram (`Internet -> External Firewall -> DMZ -> Internal Firewall -> Trusted LAN`) listing sample DMZ servers (`Web, Mail, DNS`).
2. **Define Security Sandbox cleanly** and list 2-3 real examples (malware detonation labs, browser tab sandboxes, QA staging sandboxes).
3. **Close with a 5-row Comparison Table** contrasting **Layer**, **Purpose**, **Contents**, **Isolation Mechanism**, and **Network Access**.

### High-Yield Exam Traps
1. **Database-in-DMZ Blunder:** Never list `Database Server` inside the DMZ box on your exam diagram! Put **Web / Mail / DNS / Reverse Proxy** in the DMZ and **Database / HR / Finance** strictly inside the **Trusted Internal LAN**.
2. **Confusing DMZ With a Testing Lab:** A DMZ runs **live production public servers**; a **Sandbox** is the isolated **code-execution/testing** cage.
3. **Single-Firewall Weakness:** Mentioning a **Dual-Firewall** (or 3-legged firewall with separate WAN/DMZ/LAN interfaces) design demonstrates real architectural mastery over a weak single-perimeter setup.
