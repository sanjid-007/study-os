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
quickSummary: "1. ACID protects every banking transfer: Atomicity (all-or-nothing via Undo Log rollback), Consistency (constraints & total money preserved), Isolation (concurrent users cannot double-spend via 2PL Locks / MVCC), and Durability (committed transfers survive crashes via Write-Ahead Logging flushed to disk).\n2. In a Tk 50,000 transfer from A (100,000) to B (40,000): mid-transfer crash rolls back A to 100,000 (Atomicity); simultaneous Tk 80,000 ATM withdrawal waits until A becomes 50,000 and cleanly rejects (Isolation); post-commit crash replays the WAL so A=50,000 & B=90,000 stay safe (Durability).\n3. Core invariant: A + B stays 140,000 and Balance >= 0 at all times (Consistency)."
memoryHook: "Land registry notary office: Atomicity = pay AND get deed or NEITHER; Consistency = total money/land never created or destroyed; Isolation = one buyer in the private booth at a time (no double-spend); Durability = stamped in permanent ink before handing the receipt."
version: 2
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
Rahim (**Account A**, Balance = **Tk 1,00,000**) initiates an online transfer of **Tk 50,000** to Karim (**Account B**, Balance = **Tk 40,000**). At the exact same moment:
- **Scenario 1:** The database server loses power right after debiting Tk 50,000 from Account A, before crediting Account B.
- **Scenario 2:** Rahim's spouse simultaneously tries to withdraw **Tk 80,000** from Account A at an ATM.
- **Scenario 3:** The bank shows *"Transfer Successful"* on Rahim's screen, and 2 seconds later the server crashes.

Explain how the **four ACID properties** resolve every scenario and preserve financial integrity, supported by SQL transaction syntax.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Rahim** transferring ownership of a house to **Karim** at a busy city **Registry Office** where strict rules stop cheating and chaos. Look at four everyday disasters that could ruin the deal -- and the four golden rules the Registrar enforces:

**Rule 1 -- The "All-or-Nothing" Deal (What if the lights go out halfway?):**
Rahim hands over his cash envelope at 11:00 AM, and the clerk crosses Rahim's name off the house title. Suddenly the city power cuts out before the clerk can write Karim's name on the title! Without a strict rule, Rahim lost his cash AND Karim has no house -- **money vanished into thin air!**
So the Registrar uses a **rough scratchpad first**. Either **both** steps finish cleanly (Rahim's cash handed over AND Karim's name written), OR if anything interrupts halfway, the clerk rips up the scratchpad so everything returns to **exactly how it started**.

**Rule 2 -- The "No Magic Money" Rule (Accounting Law):**
Before the transfer, Rahim and Karim together owned **Tk 1,40,000** (`1,00,000 + 40,000`), and nobody is allowed to hold negative cash. After any completed transfer, the combined money MUST still equal **Tk 1,40,000** (`50,000 + 90,000`) and every balance must stay $\ge 0$. If any rule breaks halfway, the entire transfer is rejected.

**Rule 3 -- The "One Customer Inside the Booth" Rule (What if two people spend the same money at once?):**
Suppose Rahim is online transferring Tk 50,000 from his Tk 1,00,000 account, while in the **exact same second**, his spouse walks up to an ATM trying to withdraw **Tk 80,000** from the same account! If two clerks look at Rahim's folder at the same instant without locking the booth door, *both* clerks see `Tk 1,00,000` and *both* approve! Together they give away **Tk 1,30,000** from a Tk 1,00,000 account!
So the Registrar locks the booth door on Rahim's folder: Clerk 1 finishes the Tk 50,000 transfer first (leaving **Tk 50,000**), unlocks the door, and ONLY THEN does Clerk 2 open the folder, see `50,000 < 80,000`, and politely decline the ATM withdrawal!

**Rule 4 -- The "Permanent Ink Before Receipt" Rule (What if a fire hits 2 seconds after confirmation?):**
The Registrar **never** hands Rahim a stamped *"SUCCESS"* receipt while the change is only written on a dry-erase whiteboard (which wipes clean if the janitor bumps it or the lights go out). First, the clerk writes the deal in **permanent ink inside a fireproof journal**, and ONLY THEN hands out the receipt. Even if a crash hits 2 seconds later, the permanent ink journal proves `A = 50,000` and `B = 90,000` forever!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Scratchpad ripped up if lights die halfway** | **Atomicity (`Undo Log` / `ROLLBACK`)** -- All operations in a transaction succeed together, or all are undone cleanly. |
| **Total money stays Tk 1,40,000 & balance $\ge 0$** | **Consistency (Constraints: `CHECK`, `PK`, `FK` + App Logic)** -- Moves the database strictly from one valid state to another. |
| **Locking the booth door so 2 clerks don't double-spend** | **Isolation (Concurrency Control: `2PL` Row Locks / `MVCC` / `SERIALIZABLE`)** -- Concurrent transactions behave as if run one by one. |
| **Permanent ink in fireproof journal BEFORE giving receipt** | **Durability (`Write-Ahead Log / WAL` / `Redo Log` flushed with `fsync`)** -- Once `COMMIT` returns OK, data survives crashes permanently. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Verified SQL Transaction Block

```sql
BEGIN TRANSACTION;

-- Step 1: Lock Account A and debit Tk 50,000 (balance guard prevents overdraft)
UPDATE accounts
SET balance = balance - 50000
WHERE account_id = 'A' AND balance >= 50000;

-- Step 2: Credit Tk 50,000 to Account B
UPDATE accounts
SET balance = balance + 50000
WHERE account_id = 'B';

-- Step 3: Record immutable transfer log
INSERT INTO transfer_ledger (from_acc, to_acc, amount, status)
VALUES ('A', 'B', 50000, 'COMPLETED');

COMMIT; -- If ANY step fails or rows_affected = 0, execute ROLLBACK;
```

### B. Step-by-Step Resolution of All 3 Case-Study Scenarios

| Scenario | What Breaks Without ACID | Exact ACID Guarantee & DBMS Engine Fix | Final Balances |
|---|---|---|---|
| **Scenario 1: Power fails after debiting A, before crediting B** | `A = 50,000`, `B = 40,000` -> **Tk 50,000 disappears!** | **Atomicity (Transaction Manager + Undo Log):** On reboot, DBMS sees no `COMMIT` record for $T_1$, reads the Undo Log, and rolls back Step 1. | `A = 100,000`, `B = 40,000` (Total `140,000` intact) |
| **Scenario 2: Simultaneous Tk 80,000 ATM withdrawal ($T_2$)** | Both $T_1$ and $T_2$ read `100,000` -> **Tk 1,30,000 spent** (**Lost Update / Double-Spend**) | **Isolation (Concurrency Control: Strict 2PL / `SELECT ... FOR UPDATE` / MVCC):** $T_1$ holds an exclusive row lock on `A` until `COMMIT`; $T_2$ waits, then reads `50,000 < 80,000` and rejects cleanly. | `A = 50,000`, `B = 90,000` ($T_2$ cleanly declined) |
| **Scenario 3: Crash 2 seconds AFTER "Transfer Successful"** | Dirty RAM cache pages lost -> confirmed transfer vanishes! | **Durability (Recovery Manager + WAL / Redo Log):** DBMS synchronously flushes the `COMMIT` WAL record to disk (`fsync`) *before* acknowledging success; on restart, Redo replays it. | `A = 50,000`, `B = 90,000` (Permanently preserved) |

*(And across all 3 scenarios, **Consistency** enforces `CHECK (balance >= 0)` and preserves the accounting invariant $A + B = 1,40,000$.)*

### C. Why Not Use "Eventual Consistency" (BASE) for Banking Ledgers?

Some massive social-media NoSQL stores use **BASE** (*Basically Available, Soft state, Eventual consistency*) because showing 101 vs. 102 Instagram likes for 2 seconds hurts nobody. In **banking**, a 2-second stale balance lets attackers drain an account twice at two ATMs -- which is why Core Banking Systems strictly require **ACID**!

## 4. Written Exam Blueprint & Common Traps

1. State the exact initial balances (`A = 100,000`, `B = 40,000`, `A + B = 140,000`) and write the clean `BEGIN TRANSACTION ... UPDATE ... UPDATE ... COMMIT / ROLLBACK` SQL.
2. Walk through **A, C, I, D** mapping each to **which failure scenario it stops** AND **which internal DBMS component enforces it** (`Undo Log`, `Constraints`, `2PL Locks / MVCC`, `WAL / Redo Log`).
3. **Classic MCQ Trap (Isolation Levels):** In standard ANSI SQL, ONLY **`SERIALIZABLE`** completely prevents all three concurrency anomalies (**Dirty Read**, **Non-Repeatable Read**, and **Phantom Read**).
4. **WAL Rule ("Log Before Data"):** The Write-Ahead Log record MUST be flushed to disk **before** `COMMIT` succeeds -- that is how Durability holds even if cached RAM data pages are still unwritten when power dies.
