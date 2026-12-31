---
id: ntrca18-lec-2024-q8b
title: Database Transaction & ACID Properties (Atomicity, Consistency, Isolation, Durability)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Transaction Management & ACID Properties
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 16
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Database Transaction is a single logical unit of work consisting of one or more database read/write operations (e.g., transferring 5,000 BDT from Account A to Account B) that must succeed or fail as one indivisible bundle.\n2. ACID guarantees reliable transactions: Atomicity (All-or-Nothing via Commit/Rollback), Consistency (preserves all DB rules & balance invariants), Isolation (concurrent transactions never corrupt each other's intermediate data), and Durability (committed writes survive crashes/power failures via logs on disk).\n3. Each ACID pillar is enforced by specific DBMS subsystems: Recovery Manager (Atomicity & Durability), Integrity Constraints/App Logic (Consistency), and Concurrency Control Manager / Locking (Isolation)."
memoryHook: "Moving 5,000 BDT from Pocket A to Pocket B: either BOTH pockets update or NEITHER does (Atomicity), total money stays identical (Consistency), nobody peeks mid-transfer and miscounts (Isolation), and once stamped on the receipt it stays permanent even if the lights cut out (Durability)!"
version: 1
tags:
  - transaction
  - acid-properties
  - atomicity
  - isolation
  - durability
  - dbms
  - ntrca
  - written
---

## Problem Statement

What is a **Database Transaction**? Describe the four **ACID properties** (**Atomicity**, **Consistency**, **Isolation**, and **Durability**) of Transaction Management with a concrete banking example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Transferring 5,000 Taka Between Two Bank Accounts.**
Imagine you walk into a bank to transfer **5,000 Taka** from Account **A** (balance `20,000`) to Account **B** (balance `10,000`). Inside the bank's ledger, that single request actually requires **two separate steps**:
- Step 1: Subtract `5,000` from Account A (`20,000 -> 15,000`).
- Step 2: Add `5,000` to Account B (`10,000 -> 15,000`).

Now imagine four nightmare disasters that could strike right in the middle of those two steps — and the **4 strict ironclad promises** the bank makes so your money is NEVER lost!

**Scene 2: The Bank's Four Ironclad Promises (`A-C-I-D`).**
1. **The "All-or-Nothing" Promise (`Atomicity`):** Suppose the power fails right after Step 1 subtracted `5,000` from Account A, *before* Step 2 added it to Account B! The bank promises: *"Either BOTH steps finish completely, OR we erase Step 1 completely so Account A goes right back to `20,000` — money NEVER vanishes into thin air!"*
2. **The "Books Always Balance" Promise (`Consistency`):** Before the transfer, `A + B = 20,000 + 10,000 = 30,000`. After the transfer, `A + B = 15,000 + 15,000 = 30,000`. No rule is broken (no negative balance, no magically created or vanished taka!).
3. **The "Privacy Curtain" Promise (`Isolation`):** Suppose an auditor runs a "total balance check" at the exact millisecond between Step 1 and Step 2. Without a privacy curtain, the auditor would see `A = 15,000` and `B = 10,000` (`25,000` — missing `5,000`!). The bank closes a curtain until the transfer finishes so concurrent clerks never see half-baked numbers!
4. **The "Carved in Stone" Promise (`Durability`):** The moment the teller stamps **"TRANSFER COMPLETE"** and hands you a receipt, even if the bank building loses electricity 1 second later, your completed transfer is safely written in permanent ink inside the fireproof vault ledger and will NEVER disappear!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact DBMS Term & What It Does |
|---|---|
| Two bundled ledger steps treated as one indivisible money transfer | **Database Transaction:** Logical unit of database work (`BEGIN ... COMMIT / ROLLBACK`) |
| "Both steps finish or erase Step 1 back to 20,000" | **Atomicity (`A`):** All-or-nothing execution guaranteed by **UNDO/REDO Recovery Manager** |
| Total `A + B = 30,000` & all balance rules preserved | **Consistency (`C`):** Moves DB from one valid state to another valid state honoring all constraints/triggers |
| Closing the privacy curtain while two clerks work simultaneously | **Isolation (`I`):** Concurrent transactions execute as if serial; enforced by **Concurrency Control (2PL Locks / MVCC)** |
| Stamped receipt saved permanently in the fireproof vault | **Durability (`D`):** Once `COMMIT` succeeds, changes persist permanently despite crashes via **Write-Ahead Logging (WAL)** on non-volatile disk |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of a Database Transaction

A **Database Transaction** is a sequence of one or more database operations (`READ`, `WRITE`, `INSERT`, `UPDATE`, `DELETE`) executed as a **single logical unit of work**. A transaction ends either by **`COMMIT`** (making all changes permanent) or by **`ROLLBACK` / `ABORT`** (undoing all partial changes cleanly).

### Concrete Banking Transfer Transaction Walkthrough

Initial state: `Account A = 20,000`, `Account B = 10,000` (Invariant: `A + B = 30,000`).

```sql
BEGIN TRANSACTION;
    UPDATE Accounts SET balance = balance - 5000 WHERE acc_id = 'A';  -- A becomes 15,000
    UPDATE Accounts SET balance = balance + 5000 WHERE acc_id = 'B';  -- B becomes 15,000
COMMIT;
```

### Detailed Breakdown of the Four ACID Properties

| Property | Full Meaning | Failure Prevented in Our Example | Enforced By (DBMS Component) |
|---|---|---|---|
| **A -- Atomicity** | **"All or Nothing":** Every operation inside the transaction completes successfully, or NONE of them takes effect. | If server crashes after debiting `A` (`15,000`) but before crediting `B`, DBMS automatically rolls `A` back to `20,000`. | **Transaction Recovery Manager** (UNDO log) |
| **C -- Consistency** | Every transaction transforms the database from one **consistent (valid) state** to another, satisfying all keys, foreign keys, `CHECK` constraints, and business invariants. | Ensures total money stays `A + B = 30,000` and no account violates `balance >= 0`. | **DBMS Integrity Constraints** + Correct Application Logic |
| **I -- Isolation** | Concurrent transactions execute independently without interfering or exposing uncommitted intermediate states to each other (**Serializability**). | Another transaction `T2` reading `A + B` mid-transfer sees either `30,000` (before) or `30,000` (after) — NEVER the broken intermediate `25,000` (**Dirty Read** prevented!). | **Concurrency Control Manager** (Strict 2-Phase Locking / Timestamps / MVCC) |
| **D -- Durability** | Once a transaction has successfully **`COMMIT`ted**, its updates are permanently saved and will survive subsequent power outages, OS crashes, or restarts. | If the database crashes 2 milliseconds after printing `"Transfer Successful"`, `A = 15,000` and `B = 15,000` remain intact on reboot. | **Recovery Manager** via **Write-Ahead Logging (WAL)** flushed to non-volatile disk |

### Transaction State Lifecycle (Quick Bonus Diagram)

```text
  [ Active ] ---> [ Partially Committed ] ---> [ Committed ]  (Durable!)
      |                     |
      +---> [ Failed ] <----+
                |
                v
           [ Aborted ]  (Rolled back -> Atomicity preserved!)
```

### Why This Works & Why Not

- **Why Atomicity alone is NOT enough without Isolation:** Even if `T1` eventually commits both steps cleanly (**Atomic**), if `T2` sneaks in *between* Step 1 and Step 2 and reads `A = 15,000, B = 10,000`, `T2` calculates wrong interest or rejects a valid withdrawal! **Isolation** protects concurrent readers/writers from seeing half-finished work.
- **Why DBMSes flush the sequential WAL Log instead of flushing random giant data pages on every `COMMIT`:** Writing scattered 8 KB table pages across a disk on every `COMMIT` would be terribly slow. Writing a tiny append-only **Write-Ahead Log (WAL)** record sequentially to disk guarantees **Durability** at blazing speed — if power cuts out before dirty RAM pages flush, the DBMS simply replays the WAL log (**REDO**) on startup!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (5 Marks)
1. **Define Database Transaction (1 Mark):** Single logical unit of work ending in `COMMIT` or `ROLLBACK`.
2. **Explain all 4 ACID properties (3 Marks):** **A**tomicity, **C**onsistency, **I**solation, **D**urability — clearly naming what each guarantees AND which DBMS component enforces it!
3. **Trace the concrete `A -> B` bank transfer (`5,000` debit + credit) (1 Mark):** Show in 1 crisp sentence per letter how each ACID property protects that exact transfer!

### High-Yield Exam Traps
1. **Confusing Consistency in ACID vs. Consistency in CAP Theorem:** In **ACID**, Consistency means obeying database integrity rules & invariants (`balance >= 0`, `A + B = 30,000`). In distributed **CAP Theorem**, Consistency means all replicas return the same latest value!
2. **Confusing Atomicity and Durability:** **Atomicity** protects against crashes **BEFORE** `COMMIT` (rolls back partial work so nothing half-finished survives); **Durability** protects against crashes **AFTER** `COMMIT` (ensures finished work NEVER vanishes)!
3. **Omitting the Concrete Banking Example:** Explaining ACID abstractly without the `A -> B` transfer example is dry and easy to lose marks on — the 2-step transfer makes every single letter unmistakable!
