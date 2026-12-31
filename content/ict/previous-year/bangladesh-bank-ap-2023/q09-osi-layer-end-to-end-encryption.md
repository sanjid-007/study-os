---
id: bb-ap-2023-q9
title: Choosing the Best OSI Layer for End-to-End Encryption (Development Time, Maintainability & Cost)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI Model & End-to-End Encryption
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. End-to-end encryption is best placed at the Application Layer (Layer 7) or Transport Layer (Layer 4, e.g., TLS) — while the textbook OSI Presentation Layer (Layer 6) formally owns data encryption/formatting.\n2. Transport Layer (Layer 4 / TLS) wins on development time, maintainability, and cost across multiple apps because you plug in battle-tested standard libraries once instead of reinventing crypto inside every app.\n3. Application Layer (Layer 7) wins when you need true message-level E2EE (so even intermediate servers/proxies cannot read payloads) or fine-grained per-field control inside one custom app."
memoryHook: "In the Sealed Courier Service, locking the entire Delivery Truck at the Transport Layer (TLS) is cheap and fast for every department, while sealing individual envelopes inside the office at the Application Layer keeps secrets safe even from the mailroom!"
version: 1
tags:
  - osi-model
  - end-to-end-encryption
  - transport-layer
  - application-layer
  - presentation-layer
  - networking
  - cybersecurity
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

To prevent interception and Man-in-the-Middle attacks, a company decided to add **end-to-end encryption (E2EE)** techniques. Which **layer of the OSI model** is most suitable to work in, considering parameters like **development time**, **software maintainability**, and **development cost**? Give reasons for your concepts.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Company Shipping Secret Blueprints:** Imagine a company with five different departments (HR, Finance, Design, Sales, Support) that send sensitive documents between offices over public roads. After discovering thieves peeking at shipments, the boss asks the engineering team: *Where should we put the locks so we save build time, keep repairs easy, and stay on budget?*

**Scene 2 -- Three Places to Put the Locks:**
1. **Road Gate Locks (Lower Network / Cable Level):** You hire guards to lock each individual stretch of highway between toll booths. Every time a truck reaches a highway junction, the lock comes off so the junction guard can read the route—not true end-to-end protection, and super expensive because you have to coordinate with every road operator!
2. **Armored Delivery Truck (Transport Level — like TLS):** You buy a standard, pre-certified armored van service for the whole company. None of the five departments has to invent their own locks—they just hand boxes to the armored van, and it delivers them locked door-to-door between offices. **Fastest to deploy, cheapest across many departments, and easiest to maintain** because upgrading one armored van protects every department at once!
3. **Personal Wax-Sealed Envelopes Inside Each Department (Application Level):** The Design department locks every single document inside a personal safe before even handing it to the company mailroom. Even the company's own central mailroom cannot read it! It gives **maximum secrecy and fine control**, and for a single standalone app with existing crypto libraries it is fast to tweak without touching network routers—*however*, if all five departments each build their own custom envelope lock separately, duplicating and maintaining custom cryptography raises long-term cost and risk.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Highway-by-highway toll booth locks | **Link-by-Link Encryption (Layer 2 / Layer 3)** — decrypts at intermediate hops (not true end-to-end). |
| Standard pre-certified armored delivery van | **Transport Layer (Layer 4) Security (TLS / SSL)** — standardized end-to-end channel encryption between communicating hosts/processes. |
| Wax-sealed envelopes created inside each department | **Application Layer (Layer 7) E2EE** (e.g., PGP, Signal Protocol, WhatsApp E2EE) — payload stays encrypted even across intermediate servers/proxies. |
| Formal "Envelope Wrapping & Formatting" desk in the 7-step blueprint | **Presentation Layer (Layer 6)** — the theoretical OSI layer designated for encryption, compression, and translation (merged into Application/TLS in modern TCP/IP). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Comparing the Top Candidate OSI Layers Across All 3 Parameters

In practice, end-to-end encryption is implemented at either the **Application Layer (Layer 7)** (which encompasses OSI's **Presentation Layer, Layer 6** in TCP/IP stacks) or the **Transport Layer (Layer 4)** (via TLS/SSL). Here is how they compare across the three required parameters:

| Evaluation Parameter | Application Layer (Layer 7 / Presentation Layer 6) | Transport Layer (Layer 4 — e.g., TLS/SSL) |
|---|---|---|
| **Development Time** | **Fast for a single custom app** when using standard crypto SDKs directly in app code (no network-team coordination needed), **but slower** if custom key-exchange protocols must be built and audited for multiple apps. | **Fastest for multi-app / standardized deployments** — drop-in TLS libraries and reverse proxies secure HTTP, SMTP, and database links immediately with minimal application code changes. |
| **Software Maintainability** | **High granular control** — developers can update encryption algorithms or encrypt specific sensitive fields inside application code without touching OS or network infrastructure. However, each app must be patched individually. | **High centralized maintainability** — upgrading a TLS version or cipher suite (e.g., TLS 1.2 -> TLS 1.3) automatically secures every application riding on that transport layer uniformly. |
| **Development Cost** | **Lower infrastructure cost** (no network hardware upgrades or ops-heavy configuration) for one app, **but higher long-term security engineering cost** if building bespoke E2EE key management across multiple apps. | **Lower overall cost at enterprise scale** because standardized, peer-reviewed protocols (TLS) eliminate custom crypto development and security-audit expenses; slightly higher initial ops setup (certificates/PKI). |
| **True End-to-End Secrecy** | **Strongest (User-to-User E2EE)** — data stays encrypted even through intermediate application servers, load balancers, or proxies. | **Host-to-Host / Client-to-Server E2EE** — protects the entire network path, though TLS terminates at the receiving server/load balancer. |

### Recommended Verdict for Written Exams

- **Primary Recommendation (Standard Enterprise Apps): Transport Layer (Layer 4 — TLS) or Application Layer (Layer 7)** depending on scope:
  - Choose **Application Layer (Layer 7)** if the company needs **true user-to-user E2EE** (zero trust in intermediate servers/proxies), rapid code-level customization, and zero network-infrastructure changes.
  - Choose **Transport Layer (Layer 4, TLS)** if the company wants **standardized, scalable, lower-maintenance encryption** across multiple applications using battle-tested libraries without rewriting each app's logic.
  - Also mention that in pure textbook OSI theory, encryption is formally assigned to the **Presentation Layer (Layer 6)**, which modern TCP/IP implementations fold into Layer 7 / TLS.

### Why This Works & Why Not

- **Why Lower Layers (Data Link Layer 2 or Network Layer 3) are NOT suitable here:**
  - **Data Link Layer (Layer 2)** provides only hop-by-hop encryption (e.g., Wi-Fi WPA3)—every router decrypts packets, breaking end-to-end secrecy.
  - **Network Layer (Layer 3 — IPsec)** requires OS-level/network-infrastructure configuration, firewall/NAT traversal work, and network-admin coordination, raising development cost and slowing down app-level maintenance—and still does not separate individual user sessions inside a shared host.
- **Why Presentation Layer (Layer 6) alone isn't a standalone coding target in modern stacks:** Modern internet software uses the TCP/IP model, where Layer 6 does not exist as a separate OS socket API; engineers write encryption either at Layer 4 (TLS sockets) or Layer 7 (application libraries).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Name the suitable OSI layers clearly up front: **Application Layer (Layer 7)** (plus OSI's conceptual **Presentation Layer, Layer 6**) and **Transport Layer (Layer 4 — TLS/SSL)**.
2. Evaluate all **three** requested parameters explicitly in separate subsections or a comparison table: **Development Time**, **Software Maintainability**, and **Development Cost**.
3. Briefly explain why lower layers (Layer 2 Data Link, Layer 3 Network) fail either the end-to-end requirement or the cost/maintainability criteria.
4. Close with a balanced conclusion tying the final choice to whether the company needs standardized multi-app transport protection (Layer 4) or strict message-level/app-controlled E2EE (Layer 7).

### High-Yield Exam Traps
1. **Ignoring the Three Prompt Parameters:** Simply writing "Presentation Layer handles encryption" earns minimal marks—the question explicitly grades you on reasoning over **development time**, **maintainability**, and **cost**!
2. **Recommending Data Link Layer (Layer 2):** Layer 2 is hop-by-hop, NOT end-to-end.
3. **Forgetting to Mention Presentation Layer (Layer 6) in an OSI Question:** Adding a 1-line note acknowledging that pure OSI places encryption in Layer 6 (implemented via Layer 7/TLS in practice) covers both theoretical and practical grading rubrics!
