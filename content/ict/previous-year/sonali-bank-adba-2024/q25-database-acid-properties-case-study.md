---
id: sb-adba-2024-q25
title: Database Case Study on ACID Properties (Banking Fund Transfer Transaction)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Transactions, ACID Properties & Concurrency Control
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 25
hasErrata: false
inMistakeVault: true
quickSummary: "1. ACID guarantees reliable banking transactions: Atomicity (all-or-nothing via Undo/Rollback), Consistency (business rules & total balance preserved), Isolation (concurrent users don't corrupt each other via Locks/MVCC), Durability (committed data survives crashes via Write-Ahead Logging).\n2. In a Tk 50,000 transfer from Account A to Account B, if power fails after debiting A but before crediting B, Atomicity rolls back the debit so money never vanishes into thin air.\n3. Key DBMS mechanisms: Transaction Manager + Undo Log -> Atomicity; Constraints/Triggers -> Consistency; Concurrency Control (2PL/MVCC) -> Isolation; Redo Log/WAL flushed to disk -> Durability."
memoryHook: "ACID Bank Transfer: Atomicity = All-or-nothing (no vanished Tk 50k), Consistency = Total money conserved, Isolation = No ATM race-condition double-spend, Durability = Committed receipt survives power outage."
version: 1
tags:
  - dbms
  - acid
  - transactions
  - banking
  - concurrency
  - wal
  - case-study
  - sonali-bank
  - written
---

## Problem Statement

**Case Study (ACID Properties in a Banking Database):**
**Rahim (Account A, Balance = Tk 100,000) initiates an online transfer of Tk 50,000 to Karim (Account B, Balance = Tk 40,000). At the exact same moment:**
- **Scenario 1:** The database server loses power right after debiting Tk 50,000 from Account A, before crediting Account B.
- **Scenario 2:** Rahim's spouse simultaneously attempts to withdraw Tk 80,000 from Account A at an ATM.
- **Scenario 3:** The bank confirms *"Transfer Successful"* on Rahim's screen, and 2 seconds later the server crashes.

**Explain how the four ACID properties of a relational database resolve each failure scenario and maintain total financial integrity. Support your answer with SQL transaction syntax.**

## Story Analogy: The Notary's Sealed Envelope

Think of transferring a land deed at a registry office:
- **Atomicity (All-or-Nothing):** Either the buyer pays the full price AND receives the signed deed, OR **neither happens** -- nobody walks out with both the cash and the deed.
- **Consistency (Rules Never Broken):** Before and after the deal, the property still has exactly one legal owner and zero fake land was invented out of thin air.
- **Isolation (Private Booth):** Two different buyers cannot negotiate for the same plot in the same second and both walk out thinking they bought it -- the registrar serves one buyer cleanly before letting the next inspect the updated deed.
- **Durability (Stamped in the Permanent Vault Book):** Once the registrar stamps **"CONFIRMED"** and gives you the receipt, even if the office lights go out 2 seconds later, your ownership stays permanently recorded in ink.

## Worked Banking Transaction Trace

Initial state before transaction $T_1$ (`Transfer Tk 50,000 from A -> B`):
- $\text{Balance}(A) = 100,000$, $\text{Balance}(B) = 40,000$
- **Invariant (Total Money):** $A + B = 140,000$ (and rule: $\text{Balance} \ge 0$).

```sql
BEGIN TRANSACTION;

-- Step 1: Debit Account A (with balance guard)
UPDATE accounts
SET balance = balance - 50000
WHERE account_id = 'A' AND balance >= 50000;

-- Step 2: Credit Account B
UPDATE accounts
SET balance = balance + 50000
WHERE account_id = 'B';

-- Step 3: Record immutable audit entry
INSERT INTO transfer_ledger (from_acc, to_acc, amount, status)
VALUES ('A', 'B', 50000, 'COMPLETED');

COMMIT; -- If ANY step fails, execute ROLLBACK;
```

## How Each ACID Property Solves the Case Study

### 1. Atomicity ("All or Nothing") -- Solves Scenario 1 (Mid-Transfer Crash)
- **What goes wrong without Atomicity:** Power fails right after Step 1 (`A = 50,000`) and before Step 2 (`B` stays `40,000`). **Tk 50,000 vanishes into thin air!**
- **How the DBMS solves it:** Every modification is recorded in an **Undo Log** before committing. When the server restarts and sees that $T_1$ never wrote a `COMMIT` record, the Recovery Manager **rolls back** Step 1, restoring $A = 100,000$ and $B = 40,000$.
- **Result:** Either both debit and credit succeed (`A = 50,000, B = 90,000`), or neither takes effect (`A = 100,000, B = 40,000`).

### 2. Consistency (Valid State -> Valid State) -- Preserves Accounting Rules
- **What goes wrong without Consistency:** Account A goes negative (`-30,000` violating a `CHECK (balance >= 0)` constraint), or total bank money shifts from `140,000` to `90,000`.
- **How the DBMS solves it:** Enforces **integrity constraints** (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK (balance >= 0)`), triggers, and transaction logic. If any constraint fails mid-transaction, the entire transaction aborts and rolls back to the previous valid state.
- **Result:** Invariant preserved: $A + B = 50,000 + 90,000 = 140,000$ before and after $T_1$.

### 3. Isolation (Concurrent Safety) -- Solves Scenario 2 (Simultaneous ATM Withdrawal)
- **What goes wrong without Isolation:** Both $T_1$ (transfer `50,000`) and $T_2$ (ATM withdrawal `80,000`) read `A = 100,000` at the same millisecond. Both think Rahim has enough money! Total deducted = `130,000` from a `100,000` account (**Lost Update / Double-Spend**!).
- **How the DBMS solves it:** The **Concurrency Control Manager** uses **row-level locks (`SELECT ... FOR UPDATE` / Strict Two-Phase Locking)** or **MVCC / Serializable isolation**. $T_1$ acquires an exclusive lock on Account A first, reducing it to `50,000` and committing. Only then does $T_2$ read the updated `50,000`, see that `50,000 < 80,000`, and cleanly reject the ATM withdrawal!
- **Result:** Concurrent execution produces the exact same outcome as running transactions one-by-one (**Serializability**).

### 4. Durability (Committed Means Permanent) -- Solves Scenario 3 (Post-Commit Crash)
- **What goes wrong without Durability:** The database updated Account A and B only in volatile RAM buffer pool, told Rahim *"Transfer Successful"*, and then crashed 2 seconds later before writing data pages to disk -- wiping out the confirmed transfer!
- **How the DBMS solves it:** Uses **Write-Ahead Logging (WAL / Redo Log)**. Before sending *"COMMIT OK"* back to the application, the DBMS synchronously flushes the commit log record to non-volatile disk (`fsync`). After the crash, the Recovery Manager **redoes** all committed log records so `A = 50,000` and `B = 90,000` are guaranteed intact.

## Summary Matrix: ACID Properties & DBMS Engines Behind Them

| Property | One-Line Meaning | Case Study Protection | Underlying DBMS Component |
|---|---|---|---|
| **A -- Atomicity** | All steps commit, or all roll back | Prevents Tk 50,000 vanishing during mid-transfer crash | **Transaction Manager & Undo Log** |
| **C -- Consistency** | Preserves constraints & accounting invariants | Keeps $A + B = 140,000$ and $\text{Balance} \ge 0$ | **Integrity Constraints (`CHECK`, `FK`) + App Logic** |
| **I -- Isolation** | Concurrent transactions do not interfere | Stops simultaneous online + ATM double-spending | **Concurrency Control (2PL Locks / MVCC)** |
| **D -- Durability** | Committed data survives power/OS crashes | Guarantees confirmed transfer stays saved after crash | **Recovery Manager & Write-Ahead Log (Redo/WAL)** |

## Written Exam Angle (Full-Marks Structure)

1. **Set up the concrete banking scenario** with exact starting balances (`A = 100,000`, `B = 40,000`, transfer `50,000`).
2. **Write the clean SQL `BEGIN TRANSACTION ... UPDATE ... UPDATE ... COMMIT / ROLLBACK` block.**
3. **Walk through A, C, I, D one by one**, explicitly naming **what breaks without it** and **which DBMS mechanism enforces it** (Undo Log, Constraints, 2PL/MVCC, WAL/Redo Log).
4. **End with the summary table** mapping Property -> Guarantee -> DBMS Mechanism.

## Exam Tips & Common MCQ Traps

- **Classic MCQ Trap -- "Which SQL isolation level prevents Phantom Reads?"** Only **`SERIALIZABLE`** completely prevents Dirty Reads, Non-Repeatable Reads, AND Phantom Reads (in standard ANSI SQL; PostgreSQL's `REPEATABLE READ` via snapshot isolation also prevents phantoms, while standard theory tests the ANSI matrix).
- **WAL Rule ("Log Before Data"):** The Write-Ahead Log entry MUST reach durable storage **before** the database acknowledges `COMMIT` -- that is what makes **Durability** true even when dirty RAM data pages have not yet been flushed to disk.
- **ACID vs. BASE:** Banking/OLTP RDBMS systems prioritize **ACID** (strong consistency); some distributed NoSQL stores trade strict ACID for **BASE** (*Basically Available, Soft state, Eventual consistency*) to scale horizontally.
