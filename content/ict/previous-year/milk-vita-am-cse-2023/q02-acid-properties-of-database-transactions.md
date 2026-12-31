---
id: milkvita-2023-q2
title: ACID Properties of Database Transactions (Atomicity, Consistency, Isolation, Durability)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Transactions & ACID Properties
itemType: written
category: previous-year
examSlug: milk-vita-am-cse-2023
examInstitute: Milk Vita
examPost: Assistant Manager (CSE/MIS)
examYear: 2023
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. ACID stands for Atomicity, Consistency, Isolation, and Durability—the four guarantees a DBMS enforces to keep transactions reliable even during crashes and concurrent users.\n2. Atomicity = All-or-Nothing (rollback on failure); Consistency = valid database rules preserved before and after (e.g., total money conserved); Isolation = concurrent transactions do not interfere with each other.\n3. Durability = once a transaction COMMITS, its changes survive power outages or crashes permanently (enforced via Write-Ahead Logging / non-volatile storage)."
memoryHook: "Sending 5,000 Taka from Rahim to Nadia: BOTH debit and credit happen or NEITHER does (Atomicity), total money stays equal (Consistency), another transfer mid-way can't see half-moved cash (Isolation), and a power cut right after 'Success' never erases it (Durability)!"
version: 1
tags:
  - dbms
  - transactions
  - acid
  - atomicity
  - consistency
  - isolation
  - durability
  - milk-vita
  - written
---

## Problem Statement

What are the **ACID properties** of a database transaction to ensure data reliability and integrity? Explain each property clearly with an example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Transferring 5,000 Taka at a Bank:** Imagine Rahim has `20,000` Taka and Nadia has `10,000` Taka (combined total: **`30,000` Taka**). Rahim initiates a bank transfer of `5,000` Taka to Nadia, which requires two steps:
- Step 1: Subtract `5,000` from Rahim (`20,000 -> 15,000`).
- Step 2: Add `5,000` to Nadia (`10,000 -> 15,000`).

Now imagine four real disasters that could strike mid-transfer—and the four strict bank promises that prevent every single one:

1. **The "All or Nothing" Promise:** Suppose the power cuts out right after Step 1 subtracted `5,000` from Rahim, BEFORE Step 2 added it to Nadia! Rahim's money would vanish into thin air! The bank promises: either **BOTH** steps complete together, or **NEITHER** happens (Step 1 is completely undone!).
2. **The "Keep the Books Balanced" Promise:** Before the transfer, Rahim + Nadia had `30,000` Taka. After the transfer (`15,000 + 15,000`), the combined total MUST still equal `30,000` Taka, and nobody's account can drop below zero! Every business rule stays valid before and after.
3. **The "No Peeking Mid-Transfer" Promise:** While Rahim's transfer is halfway done (money subtracted from Rahim, not yet added to Nadia), suppose an auditor checks the total balance of both accounts at that exact split-second! Without protection, the auditor would falsely see only `25,000` Taka! The bank ensures simultaneous actions run inside separate private booths so half-finished work is invisible to others.
4. **The "Permanent Receipt" Promise:** The second Rahim's phone flashes **"Transfer Successful!"**, a thunderbolt shuts down the entire bank data center! When the servers reboot an hour later, that confirmed transfer MUST still be permanently saved—never mysteriously erased!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Single logical transfer bundle (Debit + Credit) | **Database Transaction** — a single logical unit of work (`BEGIN ... COMMIT / ROLLBACK`). |
| Both steps happen OR neither happens (undo on crash) | **Atomicity (A)** — enforced by the **Transaction / Recovery Manager** (undo logs / `ROLLBACK`). |
| Total stays `30,000` Taka and no negative balances allowed | **Consistency (C)** — preserves all schema constraints, triggers, keys, and invariants. |
| Half-finished transfer stays hidden from concurrent readers | **Isolation (I)** — enforced by the **Concurrency Control Manager** (locking, MVCC, serializability). |
| Confirmed transfer survives sudden power loss permanently | **Durability (D)** — enforced by the **Recovery Manager** via **Write-Ahead Logging (WAL)** flushed to non-volatile disk. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Breakdown of the Four ACID Properties

| Property | Formal Meaning | Concrete Bank Transfer Example (`A: 20k -> B: 10k`, move `5k`) | DBMS Mechanism |
|---|---|---|---|
| **A — Atomicity** | A transaction is an indivisible ("atomic") unit: **all** its operations succeed (`COMMIT`), or **none** take effect (`ROLLBACK`). | If a crash hits after `A = A - 5000` and before `B = B + 5000`, DBMS rolls back `A` to `20,000` so `5,000` never vanishes. | Undo logging / Transaction rollback |
| **C — Consistency** | Every committed transaction moves the database from one **valid state** to another **valid state**, obeying all integrity constraints (PK, FK, `CHECK`, domain rules). | Before: `A + B = 30,000`; After: `15,000 + 15,000 = 30,000`. If `A` only had `2,000` and `CHECK(balance >= 0)` exists, transaction aborts! | Schema constraints, triggers, application logic + A & I |
| **I — Isolation** | Concurrent transactions execute without exposing intermediate uncommitted states, producing the same effect as if executed **one after another (serially)**. | A concurrent balance-sum query sees either `(20k, 10k)` or `(15k, 15k)`—never the inconsistent `(15k, 10k)`! | Two-Phase Locking (2PL), MVCC, Isolation Levels (`Read Committed` $\rightarrow$ `Serializable`) |
| **D — Durability** | Once a transaction successfully **commits**, its updates are **permanently stored** and will never be lost even if the system immediately crashes or restarts. | Even if power fails 1 millisecond after `COMMIT` before RAM pages flush to disk, the redo log replays the commit upon restart! | Write-Ahead Logging (WAL), Redo logs, non-volatile SSD/disk flush |

### Transaction Lifecycle Flow

```text
  [ Active ] ---> [ Partially Committed ] ---> [ Committed ]  (Durable!)
      |                      |
      v                      v
  [ Failed ] ----------> [ Aborted ]  (Rolled Back -> Atomic!)
```

### Why This Works & Why Not

- **Why Atomicity alone is NOT enough without Isolation:** Suppose Transfer 1 is atomic, and Transfer 2 reads Rahim's balance right between Transfer 1's debit and rollback (a **Dirty Read**). Transfer 2 now makes decisions using fake money! **Isolation** stops concurrent transactions from stepping on each other's half-baked data.
- **Why Durability does NOT wait to rewrite giant database files on every commit:** Writing a giant scattered table to disk on every commit would be painfully slow. Instead, DBMSes append a tiny sequential record to the **Write-Ahead Log (WAL)** on disk before returning `COMMIT OK`—blazingly fast AND 100% crash-safe!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Expand **ACID**: **A**tomicity, **C**onsistency, **I**solation, **D**urability.
2. Give a crisp definition AND tie all four properties to ONE concrete running example (the **Bank Fund Transfer** of 5,000 Taka from Account A to Account B).
3. Mention the **DBMS component/mechanism** behind each (`ROLLBACK`/Undo Log for A, Constraints for C, Locks/Concurrency Control for I, Redo Log/WAL for D) to earn instant full marks!

### High-Yield Exam Traps
1. **Confusing Atomicity with Isolation:** Atomicity is about **crash/failure** ("all steps or zero steps of ONE transaction"); Isolation is about **concurrency** ("multiple simultaneous transactions not interfering with each other").
2. **Confusing ACID Consistency with CAP Theorem Consistency:** In ACID, *Consistency* means obeying **database integrity rules** (like non-negative balances and foreign keys); in distributed CAP, *Consistency* means all replicas see the same latest write!
3. **Saying Durability Means "Data Can Never Be Deleted":** Durability means committed writes survive **system crashes/restarts**—authorized users can still update or delete records later in a new transaction!
