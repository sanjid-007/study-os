---
id: ict-concept-acid-properties
title: ACID Database Transactions (Atomicity, Consistency, Isolation & Durability)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: DBMS & SQL
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "ACID works like a notary transferring a house deed: Atomicity means both payment and deed handoff happen together or neither happens; Consistency means no fake money or negative balances ever appear.\nIsolation puts each buyer in a private booth so two simultaneous ATM withdrawals cannot double-spend the same Tk 10,000, and Durability stamps the confirmed deal in permanent ink (WAL on disk) so a sudden blackout never erases it."
memoryHook: "ACID = All-or-nothing (Undo Log), Constraints obeyed (Rules), Isolated private booths (Locks/MVCC), Durable ink on disk (Write-Ahead Redo Log)."
version: 1
tags:
  - concepts
  - dbms
  - acid
  - transactions
  - wal
---

## The Real-Life Story

Suppose Rahim transfers **Tk 50,000** from his account to Karim's account at the bank counter. Four disasters could go wrong, and **ACID** stops every single one of them:

1. **Atomicity (All-or-Nothing):** If power dies right after deducting Tk 50,000 from Rahim's account but before adding it to Karim's, your Tk 50,000 would vanish into thin air! Atomicity uses an **Undo Log** to roll back Rahim's deduction automatically -- either **both** steps succeed or **neither** does.
2. **Consistency (Rules Never Broken):** Like double-entry bookkeeping where total money before ($100\text{k} + 40\text{k} = 140\text{k}$) MUST equal total money after ($50\text{k} + 90\text{k} = 140\text{k}$), and no account can break a `CHECK (balance >= 0)` constraint.
3. **Isolation (Private Teller Booths):** Imagine Rahim sends Tk 50,000 online at the exact millisecond his spouse tries to withdraw Tk 80,000 from the same Tk 100,000 balance at an ATM. Without Isolation, both read "100,000" and approve -- draining Tk 130,000! Isolation (**Locks / MVCC**) forces one transaction to finish cleanly before the next decides.
4. **Durability (Stamped in Permanent Ink):** The moment the app says *"Transfer Successful"* (`COMMIT`), the database has already flushed a **Write-Ahead Log (WAL / Redo Log)** to physical disk. Even if someone trips over the server power cord 1 second later, your transfer stays saved forever!

| Letter | Plain-English Promise | DBMS Mechanism Behind It |
|---|---|---|
| **A -- Atomicity** | All steps commit, or all roll back | Transaction Manager + **Undo Log** |
| **C -- Consistency** | Valid state to valid state (`CHECK`, `FK`, invariants) | Integrity Constraints + App Logic |
| **I -- Isolation** | Concurrent users do not corrupt each other | Concurrency Control (**2PL Locks / MVCC**) |
| **D -- Durability** | Committed data survives crashes/power loss | Recovery Manager + **Write-Ahead Log (WAL/Redo)** |

## Quick Real-Life Traps

- **WAL Must Flush BEFORE Confirming `COMMIT`:** Durability does not require flushing every giant data page immediately -- it guarantees the sequential **Write-Ahead Log** is safely on disk *before* returning `"OK"` to the user!
- **Only `SERIALIZABLE` Blocks All Three Anomalies (ANSI SQL):** `READ COMMITTED` stops Dirty Reads; `REPEATABLE READ` stops Dirty + Non-Repeatable Reads; **`SERIALIZABLE`** stops Dirty, Non-Repeatable, AND **Phantom Reads**.
- **ACID vs. BASE:** Core banking relational databases enforce **ACID**; large distributed NoSQL caches often trade strict consistency for **BASE** (*Basically Available, Soft state, Eventual consistency*).
