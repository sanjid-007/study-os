---
id: bcc-ap-2023-q2
title: "Distributed Ledger in a Peer-to-Peer Network: Blockchain"
track: ict
trackLabel: ICT & Computer
subject: emerging-tech
subjectLabel: Emerging Technologies
topic: Blockchain & Distributed Ledgers
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A distributed ledger maintained across a peer-to-peer (P2P) network is called a Blockchain (a form of Distributed Ledger Technology, DLT).\n2. Transactions are grouped into cryptographically hashed blocks chained sequentially to the previous block's hash, making tampering immediately detectable.\n3. Consensus mechanisms (such as Proof of Work or Proof of Stake) let peers agree on valid updates without needing a single central authority."
memoryHook: "Blockchain = a village notebook where every villager owns an identical copy and every new page is stamped with the fingerprint of the page before it -- nobody can secretly erase history!"
tags:
  - blockchain
  - distributed-ledger
  - p2p-network
  - cryptography
  - emerging-tech
  - bcc
  - written
---

## Problem Statement

What is a **distributed ledger in a peer-to-peer network** called?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- One Village Ledger vs. Everyone Holding an Identical Copy:** Suppose 50 shopkeepers in a market keep track of who owes whom money. Normally, one central accountant holds the only ledger book -- if that accountant makes a mistake or cheats by changing a number, nobody notices. Now suppose instead that **all 50 shopkeepers hold their own identical copy** of the ledger book. Whenever a sale happens, everyone announces it aloud, verifies it together, and writes it onto the next numbered page. Even smarter: at the top of Page 10, everyone writes a unique secret seal calculated from every single word on Page 9. If one dishonest person later tries to alter a number on Page 4, the seal on Page 5 immediately breaks and all 49 honest shopkeepers reject the fake page!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Shared village ledger copied across all 50 shopkeepers | **Blockchain** (a decentralized **Distributed Ledger** on a P2P network). |
| Each numbered page of verified sales | **Block** (contains transactions, timestamp, and previous block's hash). |
| Unique seal calculated from the previous page | **Cryptographic Hash Link** (e.g., SHA-256 chaining blocks immutably). |
| All 50 shopkeepers agreeing a page is valid | **Consensus Mechanism** (Proof of Work, Proof of Stake, PBFT). |
| No single central accountant controlling the book | **Decentralization** (Peer-to-Peer architecture eliminating single point of failure). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
A distributed ledger in a peer-to-peer (P2P) network is called a **Blockchain** (more broadly, **Distributed Ledger Technology / DLT**).

### How a Blockchain Works
```text
[ Block #1 ]                  [ Block #2 ]                  [ Block #3 ]
| Data: Txns |  PrevHash=     | Data: Txns |  PrevHash=     | Data: Txns |
| Hash: A7F2 | -------------> | Hash: 9C1E | -------------> | Hash: 4B08 |
```
1. **Decentralized P2P Replication:** Every participating node keeps a synchronized copy of the append-only ledger.
2. **Cryptographic Chaining (Immutability):** Each block stores a batch of transactions, a timestamp, and the cryptographic hash of the preceding block. Altering any past transaction changes its block hash and invalidates every subsequent block in the chain.
3. **Consensus Protocol:** Peers validate new blocks using agreed rules (e.g., Proof of Work, Proof of Stake, Raft/PBFT in permissioned chains) without relying on a trusted central intermediary.
4. **Key Applications:** Cryptocurrencies (Bitcoin, Ethereum), cross-border payments, supply-chain tracking, land registry, digital identity, and tamper-evident audit logs.

### Why This Works & Why Not
- **Why Blockchain is harder to tamper with than a central database:** To rewrite history, an attacker must alter the block AND recompute all following hashes across the majority of peer nodes simultaneously.
- **Why Blockchain is NOT a replacement for every SQL database:** Consensus across hundreds of nodes makes blockchains slower and far more expensive to update than a standard relational database when one trusted organization already owns the data.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Blockchain** (Distributed Ledger Technology).
2. **3-line explanation:** Decentralized P2P ledger of cryptographically linked blocks validated by consensus, providing transparency, security, and immutability.
3. **2-3 real-world uses** beyond cryptocurrency (supply chain, finance/banking, healthcare/land records).

### Common Exam Traps
- **Equating Blockchain solely with Bitcoin:** Bitcoin is just *one application* built on top of Blockchain technology.
- **Saying Blockchain data is always encrypted/secret:** Public blockchains (like Bitcoin) are actually **transparent** -- anyone can view transactions, though identities are pseudonymous.
