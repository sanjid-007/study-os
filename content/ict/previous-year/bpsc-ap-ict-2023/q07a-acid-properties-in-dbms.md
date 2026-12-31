---
id: bpsc-ap-ict-2023-q7a
title: ACID Properties in Database Management Systems (Atomicity, Consistency, Isolation, Durability)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: Database Management Systems
topic: Transaction Management & ACID Properties
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. ACID is an acronym for four fundamental properties — Atomicity, Consistency, Isolation, and Durability — that guarantee database transactions remain reliable even during crashes, power outages, or heavy concurrent access.\n2. Atomicity ensures 'all-or-nothing' execution (rollback on partial failure), Consistency keeps all integrity rules/totals valid before and after, Isolation prevents concurrent transactions from corrupting each other, and Durability guarantees committed changes survive system crashes.\n3. In a $500 bank transfer from Account A to B: both debit and credit happen or neither does (A), total A+B stays constant (C), other queries never see money mid-flight (I), and once confirmed the transfer survives a server reboot (D)."
memoryHook: "A Bank Transfer under ACID: All-or-nothing (Atomicity), Conservation of total money (Consistency), Invisible to nosy neighbors mid-transfer (Isolation), and Carved permanently in stone once confirmed (Durability)!"
version: 1
tags:
  - acid
  - transactions
  - atomicity
  - consistency
  - isolation
  - durability
  - dbms
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

What does **ACID** mean in a **database system**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Moving `500 BDT` Between Two Cash Boxes:** Imagine a trustworthy bank teller transferring **$500\text{ BDT}$** from **Alice's Box** (which holds $2{,}000\text{ BDT}$) into **Bob's Box** (which holds $1{,}000\text{ BDT}$). Together, the bank holds exactly $3{,}000\text{ BDT}$. To make sure nobody ever loses a single taka — even if the building's lights cut out or ten other tellers walk up at once — the bank enforces **four ironclad golden rules**:

1. **All-or-Nothing Rule:** The teller must take $500$ out of Alice's box AND drop $500$ into Bob's box as **one indivisible job**. If the teller takes $500$ out of Alice's box and the power suddenly fails before putting it into Bob's box, the teller *immediately puts the $500$ right back into Alice's box*! Money can never vanish mid-air.
2. **Valid-Total Rule:** Before the transfer, Alice + Bob = $3{,}000$, and neither box is negative. After the transfer ($1{,}500 + 1{,}500$), Alice + Bob STILL equals $3{,}000$ and all bank rules still hold!
3. **Private-Curtain Rule:** While the teller is halfway between Alice's box and Bob's box (holding the $500$ in mid-air), an auditor who walks in to add up the bank's total cash is **not allowed** to peek behind the curtain and miscount the bank as short by $500$! Every other clerk sees either the clean "before" state or the clean "after" state — never the messy halfway moment.
4. **Permanent-Ink Receipt Rule:** The second the teller hands Alice a signed **"Transfer Complete!"** receipt, the record is carved safely onto a fireproof vault ledger. Even if the front desk computer explodes 1 second later, Bob's new $1{,}500$ balance is **never lost**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Complete transfer of $500$ from Alice to Bob as one logical unit | **Database Transaction** (`BEGIN ... COMMIT / ROLLBACK`). |
| All-or-Nothing Rule (putting $500$ back if power fails halfway) | **A — Atomicity** (enforced by Transaction / Undo Log Manager). |
| Valid-Total Rule (`A + B = 3000`, `balance >= 0`) | **C — Consistency** (constraints, primary/foreign keys, business invariants). |
| Private-Curtain Rule (auditor never sees half-finished transfer) | **I — Isolation** (enforced by Concurrency Control: Locks / 2PL / MVCC). |
| Permanent-Ink Receipt surviving a crash 1 second later | **D — Durability** (enforced by Recovery Manager & **Write-Ahead Logging — WAL**). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of ACID

In a Database Management System (DBMS), **ACID** is an acronym standing for **Atomicity, Consistency, Isolation, and Durability** — the four standard properties that guarantee reliable, error-free processing of **database transactions** even in the presence of hardware crashes, power failures, and simultaneous multi-user execution.

### Detailed Breakdown of All Four ACID Properties

| Letter | Property | Formal Meaning | Concrete Bank Transfer Example (`A=2000, B=1000`, send `500`) | DBMS Component Ensuring It |
|---|---|---|---|---|
| **A** | **Atomicity** | *"All or nothing"* — either **every** operation in the transaction executes completely, or **none** of its effects remain in the database. | If `A = A - 500` succeeds and the server crashes before `B = B + 500`, the DBMS executes **ROLLBACK** to restore `A = 2000`. | Transaction Manager (Undo Log) |
| **C** | **Consistency** | A transaction takes the database strictly from one **valid state** to another **valid state**, preserving all integrity constraints (PK, FK, `CHECK`, domain rules). | Before: $2000 + 1000 = 3000$. After: $1500 + 1500 = 3000$. Total money is preserved and no `balance < 0` rule is violated. | DBMS Integrity Constraints + Application Logic |
| **I** | **Isolation** | Concurrent transactions execute as if they ran **serially (one after another)**; intermediate uncommitted changes of one transaction remain invisible to others. | A concurrent balance-audit query reading `A + B` sees either `3000` (before) or `3000` (after) — never `2500` (dirty read mid-transfer!). | Concurrency Control Manager (2PL Locking, MVCC) |
| **D** | **Durability** | Once a transaction executes **`COMMIT`**, its updates are **permanently saved** in non-volatile storage and survive power loss or crashes. | Even if the database server crashes 1 millisecond after `COMMIT`, reloading from **Write-Ahead Logs (WAL)** restores `A = 1500, B = 1500`. | Recovery Manager (WAL / Redo Log) |

### Concrete SQL Walkthrough

```sql
BEGIN TRANSACTION;
    UPDATE Accounts SET balance = balance - 500 WHERE acc_id = 'A';  -- Step 1
    -- If crash happens RIGHT HERE -> Atomicity rolls back Step 1!
    UPDATE Accounts SET balance = balance + 500 WHERE acc_id = 'B';  -- Step 2
COMMIT; -- Once COMMIT returns OK -> Durability guarantees persistence forever!
```

### Why This Works & Why Not

- **Why all four properties are essential together:**
  - Without **Atomicity**, a mid-transfer crash destroys money permanently.
  - Without **Consistency**, negative balances or orphaned foreign keys corrupt data silently.
  - Without **Isolation**, two simultaneous withdrawals read the same stale `$2000` balance and allow **double-spending** (Lost Update anomaly!).
  - Without **Durability**, a bank could tell a customer *"Deposit successful!"* and then lose their deposit on a reboot!
- **Why some NoSQL databases trade strict ACID for BASE:** In massive globally distributed social feeds (like counting video likes), strict cross-continent locking (Isolation) hurts latency, so some NoSQL systems relax consistency to *Eventual Consistency (BASE)* — whereas banking, e-commerce payments, and inventory strictly require **ACID**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Expand the acronym clearly right on Line 1: **A**tomicity, **C**onsistency, **I**solation, **D**urability.
2. Define each of the four properties crisply in 2–3 lines **AND** tie every single one to one unified **Bank Fund Transfer example** (`A -> B` transfer of `500`), showing exactly what breaks without that property.
3. Name the DBMS subsystem/mechanism behind each (`Rollback / Undo log`, `Constraints`, `Concurrency Control / Locks`, `WAL / Redo log`) for standout completeness.

### High-Yield Exam Traps
- **Trap 1 — Mixing up Atomicity and Isolation:** **Atomicity** is about *one transaction* succeeding all-or-nothing across failures/crashes; **Isolation** is about *multiple concurrent transactions* not interfering with each other!
- **Trap 2 — Skipping a concrete example:** Explaining ACID abstractly without walking through a bank transfer (`A - 500` followed by `B + 500`) makes answers feel generic — the 2-step bank transfer makes all 4 letters crystal clear!
