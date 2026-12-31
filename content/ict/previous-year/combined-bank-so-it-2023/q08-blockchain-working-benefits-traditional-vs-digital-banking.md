---
id: cb-so-it-2023-q8
title: Blockchain Architecture, Working Process, Top 5 Benefits & Traditional vs Digital Banking
track: ict
trackLabel: ICT & Computer
subject: banking-ict
subjectLabel: Banking ICT & FinTech
topic: Blockchain Technology & Digital Banking
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Blockchain is a decentralized, shared digital ledger where groups of verified transactions (blocks) are cryptographically chained together using each previous block's hash so past records cannot be secretly altered.\n2. Top 5 benefits: Decentralization, Tamper-proof Security (Immutability), Transparency/Auditability, Efficiency & Lower Costs, and High Availability.\n3. Traditional banking relies on physical branches, paper processes, and fixed banking hours; Digital banking delivers 24/7 online/mobile self-service with lower operating costs and instant settlement."
memoryHook: "Blockchain = 100 neighbors each holding the exact same ink-chained notebook where ripping out page 4 breaks the seal on page 5."
tags:
  - blockchain
  - distributed-ledger
  - digital-banking
  - traditional-banking
  - fintech
  - combined-bank
  - written
---

## Problem Statement

1. What is **Blockchain**? How does it work?
2. Mention **5 top benefits** of blockchain.
3. Write down the differences between **Traditional Banking** and **Digital Banking**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine 50 shopkeepers in a neighborhood market lend money to each other every week. Previously, only **one single cashier** kept the master notebook. If that cashier made a mistake, went on vacation, or secretly erased a debt, nobody could prove what really happened!

**Part A: The Shared Unbreakable Notebook (Blockchain)**
The 50 shopkeepers invent a brilliant new system:
1. **Everyone owns an identical copy** of the ledger book!
2. Whenever Rahim pays Karim 5,000 taka, Rahim announces it loudly so **all 50 shopkeepers hear it**.
3. The group checks Rahim's balance to make sure he actually has 5,000 taka and did not already spend it elsewhere.
4. Every 10 minutes, all verified payments are written onto a fresh **numbered page**. At the top of Page 12, they stamp a unique **secret wax code calculated from everything on Page 11**.
5. Everyone adds Page 12 to their own notebook!

Now suppose a cheat sneaks into his own notebook and changes a number on Page 4. Instantly, the wax code of Page 4 no longer matches the stamp printed at the top of Page 5 — AND the other 49 shopkeepers compare their notebooks and immediately reject his fake copy! Nobody needs a single middleman cashier anymore, because the crowd and the chained seals keep everyone honest.

**Part B: Walking to the Old Branch vs. Banking From Your Sofa (Traditional vs. Digital Banking)**
Now compare two ways of using a real bank:
- **Old-Style Counter Banking:** You wake up early, travel through city traffic between 10 AM and 4 PM on a weekday, fill out a paper deposit slip, wait in a long queue for a teller to stamp your passbook, and go home exhausted. If it is Friday night or a holiday, you are simply stuck!
- **Modern App & Web Banking:** At 11:30 PM on a Friday from your bedroom sofa, you tap your phone, pay your electricity bill, transfer funds to your parents in another district, and download a bank statement in 15 seconds — with zero paper slips and zero queues!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Identical ledger book held by all 50 shopkeepers** | **Distributed Ledger (Peer-to-Peer Network)** -- Synchronized database replicated across many independent nodes with no single owner. |
| **Fresh numbered page of verified payments** | **Block** -- Batch of validated transactions plus a timestamp and metadata. |
| **Wax code of Page 11 stamped atop Page 12** | **Previous Block Hash (Cryptographic Chain)** -- Links each block to its predecessor via SHA-256 hashing, ensuring immutability. |
| **Group checking balances & agreeing on the page** | **Consensus Mechanism (e.g., Proof of Work / Proof of Stake)** -- Rules by which nodes agree on valid blocks without a central authority. |
| **Impossible to alter Page 4 silently** | **Immutability & Tamper-Resistance** -- Altering any historical transaction invalidates all subsequent hashes and fails network consensus. |
| **Visiting physical counter during fixed hours** | **Traditional Banking** -- Brick-and-mortar branch-centered banking with manual/paper workflows. |
| **24/7 phone & web instant transfers** | **Digital Banking** -- End-to-end online/mobile banking (apps, internet banking, e-KYC, RTGS/BEFTN/NPSB). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is Blockchain & How Does It Work?

A **Blockchain** is a **decentralized, distributed, append-only digital ledger** that records transactions chronologically across a peer-to-peer (P2P) network. Each **block** contains a batch of transactions, a timestamp, a nonce, its own cryptographic hash, and the **hash of the previous block** — forming a tamper-evident chain.

```text
  +---------------------------+     +---------------------------+     +---------------------------+
  | Block #1 (Genesis)        |     | Block #2                  |     | Block #3                  |
  | Prev Hash: 000000...      |     | Prev Hash: 8a3f9c...      |     | Prev Hash: 4d7e1b...      |
  | Data: [Tx1, Tx2]          | --> | Data: [Tx3, Tx4]          | --> | Data: [Tx5, Tx6]          |
  | Hash: 8a3f9c...           |     | Hash: 4d7e1b...           |     | Hash: 9c2a6f...           |
  +---------------------------+     +---------------------------+     +---------------------------+
```

**Step-by-step working process:**
1. **Transaction Initiation:** A user signs a new transaction with their **Private Key** (digital signature) and broadcasts it to the P2P network.
2. **Validation:** Network nodes independently verify the digital signature and confirm the sender has sufficient balance (preventing double-spending).
3. **Block Assembly & Consensus:** Valid transactions are grouped into a candidate block. Nodes run a **consensus algorithm** (such as Proof of Work, Proof of Stake, or Practical Byzantine Fault Tolerance in enterprise banks) to agree on the next valid block.
4. **Cryptographic Linking:** The new block stores the previous block's hash (`Prev Hash`) and is appended to the chain.
5. **Distributed Replication:** Every node updates its local copy of the ledger. Once confirmed, the record is permanent and practically impossible to reverse.

### Part 2: Top 5 Benefits of Blockchain

1. **Enhanced Security & Immutability:** Cryptographic hashing, public-key signatures, and distributed consensus make altering or forging past records virtually impossible.
2. **Transparency & Traceability:** Every authorized participant sees the exact same shared audit trail from origin to destination (ideal for supply-chain tracking and trade finance).
3. **Decentralization (No Single Point of Failure):** Because no single central server owns the ledger, the network remains highly available even if individual nodes fail or are attacked.
4. **Efficiency & Faster Settlement:** Eliminates slow multi-intermediary reconciliation, turning multi-day cross-border transfers and Letters of Credit (LCs) into near-real-time automated workflows (including **Smart Contracts**).
5. **Reduced Operational Costs:** Removing manual middlemen, duplicate paperwork, and third-party clearing overhead cuts transaction and auditing costs significantly.

### Part 3: Traditional Banking vs. Digital Banking

| Criterion | Traditional Banking | Digital Banking |
|---|---|---|
| **Service Delivery** | Physical brick-and-mortar branches and counters | Web portals, mobile apps, APIs, ATMs, and digital wallets |
| **Operating Hours** | Limited banking hours (e.g., 10 AM – 4 PM, weekdays only) | **24 x 7 x 365** availability from anywhere |
| **Transaction Speed** | Slower (queues, paper checks, manual clearing) | Instant or near-real-time (NPSB, RTGS, instant QR/mobile transfers) |
| **Operational Cost & Fees** | High overhead (branch rent, utilities, heavy staffing, paper) | Lower overhead; often lower customer fees and higher efficiency |
| **Geographic Reach** | Restricted to areas with physical branches | Nationwide and global reach (drives rural financial inclusion) |
| **Onboarding & Paperwork** | Physical forms, paper signatures, manual document checks | Paperless **e-KYC**, biometric/NID verification, instant e-statements |
| **Customer Interaction** | Face-to-face personal relationship with branch officers | Self-service dashboards, AI chatbots, 24/7 digital support |
| **Primary Risk Profile** | Physical robbery, paper forgery, human clerical error | Cyber threats (phishing, account takeover, DDoS, system downtime) |

### Why This Works & Why Not

- **Why Blockchain is powerful for inter-bank trust:** In trade finance or remittance involving multiple untrusting banks across countries, a permissioned blockchain provides a single shared source of truth without any one bank controlling the ledger.
- **Why NOT use Blockchain for every normal bank database?** Public blockchains have lower transaction throughput, higher energy/latency overhead, and strict immutability (hard to correct accidental entries or comply with "right to be forgotten" privacy rules). For internal single-bank ledgers, a fast relational SQL database is far more efficient!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **Blockchain Definition & 5-Step Working + Chained-Blocks ASCII Diagram (4 marks):** Clearly show `Prev Hash -> Hash` linkage and mention Consensus + P2P replication.
2. **Top 5 Benefits (3 marks):** Five bold titled bullets (Security/Immutability, Transparency/Traceability, Decentralization/Availability, Efficiency/Speed, Reduced Cost).
3. **Traditional vs Digital Banking Table (3 marks):** 6–7 clean rows covering Channel, Hours, Speed, Cost, Reach, Paperwork/e-KYC, and Risks.

### Common Exam Traps
- **Trap 1:** Equating **Blockchain** strictly with **Bitcoin / Cryptocurrency**. Bitcoin is just *one* application; Blockchain is the underlying distributed ledger technology also used in banking settlement, healthcare records, land registries, and supply chains.
- **Trap 2:** Confusing **Online Banking** (just putting an existing branch bank's statements online) with full **Digital Banking** (end-to-end digitized backend, e-KYC, automated loans, APIs, and 24/7 digital workflows).
- **Trap 3:** Claiming Blockchain is "100% unhackable" — while the chained ledger itself is tamper-resistant, stolen private keys or buggy Smart Contracts can still be exploited!
