---
id: npcbl-2023-q5
title: Blockchain Technology and Why It Is More Secure
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity & Cryptography
topic: Blockchain & Distributed Ledgers
itemType: written
category: previous-year
difficulty: medium
examSlug: npcbl-et-software-2023
examInstitute: NPCBL
examPost: Executive Trainee (Software)
examYear: 2023
examDate: "2023-05-26"
examAuthority: IBA
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Blockchain is a decentralized, append-only distributed ledger where transactions are grouped into blocks and linked chronologically using cryptographic hashes (each block stores the previous block's hash).\n2. It achieves strong tamper-resistance through 4 layers: Cryptographic Hash Chaining (avalanche effect), Decentralization (no single server to hack), Consensus Mechanisms (PoW/PoS), and Digital Signatures.\n3. Changing even one digit in an old block invalidates every subsequent block's hash across thousands of independent nodes simultaneously—though smart-contract bugs, key theft, and 51% attacks on small networks remain real risks."
memoryHook: "Blockchain = a public glass ledger copied to 10,000 village elders where every page prints the unique fingerprint of the page before it—change Page 3 and Pages 4 through 100 immediately shatter!"
tags:
  - blockchain
  - distributed-ledger
  - cryptographic-hash
  - consensus
  - cybersecurity
  - npcbl
  - iba
  - written
---

## Problem Statement

What is **Blockchain technology**? Why is it considered **more secure** than traditional centralized databases?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Risk of One Single Village Ledger:** Imagine a village where only ONE clerk keeps the official land-ownership book locked inside his desk. Every time Rahim sells land to Karim, the clerk writes a line in that single book. What is the danger? If a dishonest insider sneaks in at night and erases one line—or if a fire destroys the desk—the village has no independent proof of who truly owns the land!

**Scene 2 -- The 1,000-Copy Chained Glass Ledger:** Now the village upgrades to a clever new system:
1. **Everyone Holds an Identical Copy:** Instead of one clerk's book, `1,000` independent villagers each keep an exact synchronized copy of the land ledger.
2. **Pages Are Sealed in an Unbreakable Chain:** Whenever a new page of transfers fills up, the village computes a unique 64-character **fingerprint seal** summarizing everything on that page—AND prints the **previous page's seal** right at the top of the new page!
3. **Majority Vote Before Adding Any New Page:** No single villager can sneak in a fake sale. Every new page must be signed by the seller's personal unforgeable stamp and verified by the majority of the `1,000` witnesses before everyone adds it to their books!

**Scene 3 -- What Happens When a Cheater Tries to Cheat:** Suppose a crook tries to secretly alter a sale on Page 5 of his own copy. The instant he changes one digit, Page 5's fingerprint seal changes completely—which no longer matches the seal printed on top of Page 6, breaking Page 6, Page 7, Page 8, all the way to today! Even if he painstakingly re-sealed Pages 5 through 100 on his own notebook, the other `999` villagers compare their copies and instantly reject his forged book!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `1,000` villagers each keeping an identical ledger copy | **Decentralized / Distributed Peer-to-Peer (P2P) Network** — eliminates any single point of failure. |
| One completed page of land transfers | **Block** — holds transaction records (often in a **Merkle Tree**), timestamp, nonce, and hashes. |
| Unique fingerprint printed on top of the next page | **Cryptographic Hash Chaining (`Prev_Hash`)** (e.g., **SHA-256**) linking Block $N$ to Block $N - 1$. |
| Seller's personal unforgeable stamp on every sale | **Asymmetric Digital Signatures** (Public/Private keys) proving transaction authenticity. |
| Majority vote required before adding a new page | **Consensus Mechanism** (e.g., **Proof of Work (PoW)** or **Proof of Stake (PoS)**). |
| Changing Page 5 shattering Pages 6..100 immediately | **Immutability / Tamper-Evidence** via the cryptographic **Avalanche Effect**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition
A **Blockchain** is a **decentralized, distributed, append-only digital ledger** that records transactions across a peer-to-peer network of nodes. Transactions are bundled into chronological **blocks**, and each block contains the **cryptographic hash of the preceding block**, creating an unbroken, tamper-evident chain back to the **Genesis Block** (Block 0).

### Block Chain Architecture Diagram

```text
+-----------------------+       +-----------------------+       +-----------------------+
|   Block 0 (Genesis)   |       |        Block 1        |       |        Block 2        |
| Prev Hash: 0000...000 |       | Prev Hash: 9f86...a1c |       | Prev Hash: 4b22...e09 |
| Timestamp: t0         |  +--->| Timestamp: t1         |  +--->| Timestamp: t2         |
| Transactions (Merkle) |  |    | Transactions (Merkle) |  |    | Transactions (Merkle) |
| Nonce: 10492          |  |    | Nonce: 88321          |  |    | Nonce: 41905          |
| Hash: 9f86...a1c      |--+    | Hash: 4b22...e09      |--+    | Hash: 7d11...c44      |
+-----------------------+       +-----------------------+       +-----------------------+
```

### Five Reasons Why Blockchain Is More Secure

1. **Cryptographic Hash Chaining (Immutability):**
   - Every block computes `Hash = SHA256(Prev_Hash + Merkle_Root + Timestamp + Nonce)`.
   - Modifying even a single bit in Block 1 completely changes Block 1's hash (the **avalanche effect**), immediately invalidating `Prev_Hash` in Block 2, Block 3, and every block thereafter.
2. **Decentralization (No Single Point of Failure):**
   - Unlike a central SQL server where hacking one admin database compromises all records, a blockchain replicates the entire ledger across thousands of independent nodes. Compromising one or ten nodes cannot alter the network's consensus truth.
3. **Consensus Mechanisms (PoW / PoS):**
   - Before any new block is accepted, network participants must agree via strict consensus rules (**Proof of Work** computational puzzles or **Proof of Stake** economic staking). Rewriting history would require controlling **more than 50% of the network's total computing power or staked value**—economically prohibitive on major chains!
4. **Public-Key Cryptography & Digital Signatures:**
   - Every transaction is cryptographically signed with the sender's **private key** and verified by every node using the sender's **public key**, preventing unauthorized transfers and ensuring **non-repudiation**.
5. **Transparency & Auditability:**
   - On public blockchains, anyone can independently verify every historical transaction from the Genesis Block onward, making hidden insider fraud dramatically harder to conceal.

### Real-World Applications Beyond Cryptocurrency
- **Banking & Cross-Border Payments:** Faster settlement and trade finance (Letter of Credit verification).
- **Supply Chain Tracking:** Verifying genuine pharmaceuticals, food origin, and garment exports.
- **Land Registry & Digital Identity:** Tamper-proof property deeds and verifiable academic certificates.

### Why This Works & Why Not

- **Why Blockchain is NOT "100% Unhackable" (Critical Engineering Reality):**
  - **Private Key Theft:** The chain itself stays tamper-proof, yet if a user loses or leaks their private key via phishing, stolen funds can never be reversed!
  - **Smart Contract Bugs:** Flaws in application code deployed on-chain can still be exploited.
  - **51% Attack on Small Networks:** If a small blockchain has few miners/validators, an attacker renting >50% of hash power can double-spend!
- **Why traditional centralized databases still beat Blockchain for most apps:** Blockchains trade **speed, storage efficiency, and low energy** for trustless decentralization. A traditional RDBMS processes tens of thousands of transactions per second cheaply when a single trusted institution (like one bank's internal HR payroll) already controls the data!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp **2–3 line definition** (decentralized, distributed, append-only ledger of cryptographically hash-linked blocks).
2. Sketch the **3-block chain diagram** clearly showing `Prev Hash -> Hash` arrows linking Block 0 -> Block 1 -> Block 2.
3. Explain **4–5 concrete security pillars**: (1) Hash Chaining / Immutability, (2) Decentralization / No Single Point of Failure, (3) Consensus (PoW/PoS), (4) Digital Signatures, and (5) Transparency.
4. Add 2 lines on **real applications** (Finance, Supply Chain, Land Registry) and 1 line on **limitations** (scalability, key loss).

### High-Yield Exam Traps
1. **Equating Blockchain ONLY with Bitcoin:** Bitcoin is just *one application* built on top of blockchain technology—always mention broader uses like banking settlements, supply chains, and land records!
2. **Claiming Blockchain Data Is Always Encrypted:** On public blockchains (like Bitcoin or Ethereum), transaction data is **hashed and signed** for integrity, NOT encrypted—anyone can view public ledger amounts and wallet addresses!
3. **Forgetting the `Prev_Hash` Link in Your Diagram:** Without drawing `Hash of Block N` flowing into `Prev_Hash of Block N+1`, your diagram doesn't show *why* tampering breaks the chain!
