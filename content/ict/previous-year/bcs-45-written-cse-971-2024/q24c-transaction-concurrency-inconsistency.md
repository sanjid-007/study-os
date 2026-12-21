---
id: bcs45-cse-q24c
title: Transaction Concurrency Inconsistency Analysis (T1 & T2 Interleaved Schedule)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Concurrency Control & Transaction Schedules
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 26
hasErrata: false
inMistakeVault: true
quickSummary: "1. In the given interleaved schedule of T1 and T2 on accounts A and B, FOUR distinct inconsistency risks occur: (a) Dirty Read / Non-Cascadeless schedule (T2 reads A right after T1's Write(A) BEFORE T1 commits), (b) Lost Update on B (T2 executes Write(B) BEFORE reading B or computing B := B + temp, overwriting T1's committed B), (c) Consistency Invariant Violation inside T1 (subtracts 5 from A but adds 50 to B, creating +45), and (d) Lost Update + Conflict Cycle on A if T2's read(A) executes before T1's Write(A).\n2. Even if T2's first Write(B) is corrected to read(B) and T1's Write(A) strictly precedes T2's read(A), the schedule is Conflict-Serializable (T1 -> T2) and Recoverable, yet STILL NOT Cascadeless and NOT Strict.\n3. Fix: Enforce Strict Two-Phase Locking (Strict 2PL) -- hold exclusive locks X(A) and X(B) until commit."
memoryHook: "T2 peeking at T1's uncommitted Write(A) is a Dirty Read (non-cascadeless); T2 calling Write(B) without read(B) clobbers B (Lost Update); and T1 doing A-5 / B+50 leaks +45 -- Strict 2PL fixes concurrency anomalies."
version: 1
tags:
  - dbms
  - transactions
  - concurrency-control
  - dirty-read
  - lost-update
  - serializability
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Describe the **inconsistency state** from the following concurrent transaction schedule (if any):

| Step | $T_1$ | $T_2$ |
|---|---|---|
| 1 | `read(A)` | |
| 2 | `A := A - 5` | |
| 3 | `Write(A)` | `read(A)` |
| 4 | `read(B)` | `temp := A * 0.12` |
| 5 | `B := B + 50` | `A := A - temp` |
| 6 | `Write(B)` | `Write(A)` |
| 7 | `commit` | `Write(B)` |
| 8 | | `B := B + temp` |
| 9 | | `Write(B)` |
| 10 | | `commit` |

## Real-Life Story Analogy (Zero Prerequisites)

Imagine a bank clerk (**$T_1$**) and an automated interest-transfer bot (**$T_2$**) both editing the same two paper account ledgers, **Account $A$** and **Account $B$**, at the same desk with **no folder locks**:

1. **Peeking at Wet Ink (Dirty Read):** Clerk $T_1$ erases Account $A$ and writes a temporary pencil draft (`A - 5`), **without finishing or stamping "COMMIT"** on the transfer. Bot $T_2$ immediately peeks at that wet pencil number and calculates 12% of it. If Clerk $T_1$'s transfer gets cancelled halfway, Bot $T_2$'s math is now poisoned by phantom money!
2. **Writing Without Reading (Lost Update on $B$):** Right after Clerk $T_1$ carefully updates Account $B$ and commits, Bot $T_2$ blindly slams `Write(B)` onto the ledger **without ever calling `read(B)` first** -- overwriting Clerk $T_1$'s committed balance with garbage/uninitialized data!
3. **Broken Transfer Math Inside $T_1$:** Clerk $T_1$ takes only **5** out of Account $A$ (`A - 5`) yet deposits **50** into Account $B$ (`B + 50`), conjuring **+45 Taka out of thin air** and breaking the bank's conservation rule ($A + B = \text{constant}$)!

## Step-by-Step Concrete Trace (Initial State: $A = 1000,\; B = 2000$)

Initial total balance: $A + B = 1000 + 2000 = 3000$.

Let's trace the exact database state step by step (assuming `Write(A)` in $T_1$ occurs just before `read(A)` in $T_2$, and also checking the reverse race condition right after):

| Timeline | Transaction | Operation | Local Registers | Database `(A, B)` | Inconsistency / Anomaly Observed |
|---|---|---|---|---|---|
| $t_1$ | $T_1$ | `read(A)` | $T_1.A = 1000$ | `(1000, 2000)` | Clean read |
| $t_2$ | $T_1$ | `A := A - 5` | $T_1.A = 995$ | `(1000, 2000)` | Deducts `5` instead of `50` |
| $t_3$ | $T_1$ | `Write(A)` | $T_1.A = 995$ | **`(995, 2000)`** | **Temporary Inconsistent DB State** ($A+B = 2995$; $T_1$ uncommitted) |
| $t_4$ | $T_2$ | `read(A)` | $T_2.A = 995$ | `(995, 2000)` | **DIRTY READ (WR Anomaly):** $T_2$ reads $T_1$'s uncommitted `A`! |
| $t_5$ | $T_1$ | `read(B)` | $T_1.B = 2000$ | `(995, 2000)` | Reads `B` |
| $t_6$ | $T_2$ | `temp := A * 0.12` | $\text{temp} = 119.4$ | `(995, 2000)` | Computed using uncommitted dirty value of `A` |
| $t_7$ | $T_1$ | `B := B + 50` | $T_1.B = 2050$ | `(995, 2000)` | Adds `50` while only `5` was deducted from `A` |
| $t_8$ | $T_2$ | `A := A - temp` | $T_2.A = 875.6$ | `(995, 2000)` | $995 - 119.4 = 875.6$ |
| $t_9$ | $T_1$ | `Write(B)` | $T_1.B = 2050$ | `(995, 2050)` | **$A+B = 3045 \neq 3000$** (Consistency Violation!) |
| $t_{10}$ | $T_2$ | `Write(A)` | $T_2.A = 875.6$ | `(875.6, 2050)` | Overwrites $T_1$'s uncommitted `A` (Blind/Dirty Write risk before $T_1$ commits!) |
| $t_{11}$ | $T_1$ | `commit` | -- | `(875.6, 2050)` | $T_1$ commits |
| $t_{12}$ | $T_2$ | `Write(B)` | $T_2.B = \text{undef}$ | **`(875.6, undef)`** | **LOST UPDATE / CORRUPT WRITE:** $T_2$ writes `B` without ever calling `read(B)`, wiping out $T_1$'s committed `2050`! |
| $t_{13}$ | $T_2$ | `B := B + temp` | $\text{undef} + 119.4$ | `(875.6, undef)` | Operates on uninitialized local variable `B` |
| $t_{14}$ | $T_2$ | `Write(B)` | -- | **`(875.6, corrupt)`** | Corrupt value persisted to DB |
| $t_{15}$ | $T_2$ | `commit` | -- | **INCONSISTENT** | Final DB state is corrupted |

## Complete Analysis of All Four Inconsistencies

### 1. Dirty Read & Dirty Write (Non-Cascadeless / Non-Strict Schedule)
- **Where:** At $t_4$, $T_2$ executes `read(A)` after $T_1$'s `Write(A)` ($t_3$) and **before** $T_1$'s `commit` ($t_{11}$). Even worse, at $t_{10}$, $T_2$ executes `Write(A)` *before* $T_1$ commits!
- **Why Inconsistent:**
  - If $T_1$ fails/aborts anywhere between $t_4$ and $t_{10}$, $T_2$ has already used a rolled-back value of $A$, forcing a **Cascading Rollback** (so the schedule is **NOT Cascadeless / NOT ACA**).
  - Because $T_2$ writes $A$ ($t_{10}$) before $T_1$ commits ($t_{11}$), rolling back $T_1$ would restore the old value of $A$ and accidentally **erase $T_2$'s update** (violates **Strictness**).
  - *(Note: Because $T_1$ commits at $t_{11}$ before $T_2$ commits at $t_{15}$, the schedule is technically **Recoverable**, yet NOT Cascadeless and NOT Strict.)*

### 2. Lost Update / Uninitialized Write on Account $B$
- **Where:** At Step 7 ($t_{12}$), $T_2$ executes **`Write(B)`** without ever executing **`read(B)`** first, followed by `B := B + temp` and a second `Write(B)`.
- **Why Inconsistent:** $T_2$ never reads $T_1$'s committed value ($B = 2050$), so executing `Write(B)` destroys $T_1$'s update (**Lost Update**) and corrupts Account $B$.

### 3. Lost Update & Non-Serializability on Account $A$ (Concurrent Row-3 Race)
- Notice that in the given table, $T_1$'s `Write(A)` and $T_2$'s `read(A)` appear on the **same horizontal row (Step 3)**.
- If $T_2$'s `read(A)` happens **before** $T_1$'s `Write(A)`:
  - $T_2$ reads the old value $A = 1000$, computes $\text{temp} = 120$, and writes $A = 880$.
  - $T_1$ writes $A = 995$, which $T_2$ immediately **overwrites with `880`** -- $T_1$'s deduction of `5` from $A$ is completely **lost**!
  - **Precedence Graph Cycle:** $T_2:\text{read}(A) \prec T_1:\text{Write}(A) \implies T_2 \rightarrow T_1$ (RW conflict), AND $T_1:\text{Write}(A) \prec T_2:\text{Write}(A) \implies T_1 \rightarrow T_2$ (WW conflict).

```text
Case 1 (T1 Write(A) before T2 read(A), fixing T2's line 7 to read(B)):
   [T1] ----(WR, WW on A; WR, WW on B)----> [T2]   (Acyclic -> Conflict-Serializable,
                                                     but STILL Dirty Read / Non-Strict!)

Case 2 (T2 read(A) before T1 Write(A)):
   [T1] <-----------(RW on A)------------ [T2]
   [T1] ------------(WW on A)-----------> [T2]     (CYCLE -> NOT Conflict-Serializable!)
```

### 4. Intra-Transaction Integrity Invariant Violation in $T_1$
- Even if $T_1$ runs completely alone (serially), $T_1$ executes `A := A - 5` and `B := B + 50`, changing the combined sum $A + B$ by **$+45$** ($3000 \to 3045$). If $T_1$ models a fund transfer (where $A + B$ must stay invariant), $T_1$ itself violates the **C (Consistency)** property of ACID!

## Verification: What If $T_2$'s First `Write(B)` Was Intended As `read(B)`?

For completeness in an exam answer, always check the intended serial execution ($T_1 \to T_2$) assuming `read(B)` at Step 7 and `Write(A)` strictly before `read(A)`:
- **Serial $T_1 \to T_2$:**
  - After $T_1$: $A = 1000 - 5 = 995$, $B = 2000 + 50 = 2050$.
  - After $T_2$: $\text{temp} = 995 \times 0.12 = 119.4$, $A = 995 - 119.4 = 875.6$, $B = 2050 + 119.4 = 2169.4$.
- **Interleaved Result (if `Write(A)` before `read(A)` and `read(B)` at Step 7):** $A = 875.6, B = 2169.4$ -- matches serial $T_1 \to T_2$ (conflict-serializable), **HOWEVER** it **still suffers from Dirty Read + Dirty Write (Non-Cascadeless & Non-Strict)** and $T_1$'s `A - 5 / B + 50` imbalance!

## How to Prevent These Inconsistencies (DBMS Solution)

Enforce **Strict Two-Phase Locking (Strict 2PL)**:
- $T_1$ acquires Exclusive Locks `X(A)` and `X(B)` and holds **all** write locks until `commit`.
- $T_2$ is blocked on `read(A)` until $T_1$ commits and releases `X(A)` and `X(B)`, guaranteeing **Conflict Serializability, Recoverability, Cascadelessness, and Strictness** simultaneously.

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Pick clean initial values ($A = 1000, B = 2000$), (2) walk through the interleaved trace showing exact DB values at each step, (3) clearly highlight **Dirty Read / Non-Cascadeless**, **Lost Update on `B` (missing `read(B)`)**, **Row-3 Lost Update/Cycle on `A`**, and **$T_1$'s conservation violation (`-5` vs `+50`)**, (4) draw the Precedence Graph, and (5) conclude with **Strict 2PL** as the cure.
- **MCQ Trap 1 (Serializable != Strict):** A schedule can be **Conflict-Serializable** and STILL suffer from **Dirty Reads** and **Cascading Rollbacks**! Serializability guarantees equivalence to a serial order *if no transaction aborts*; **Strictness / ACA** handles failure & abort safety.
- **MCQ Trap 2 (Recoverable vs. Cascadeless vs. Strict Hierarchy):**
  $$\text{Strict} \subset \text{Cascadeless (ACA)} \subset \text{Recoverable}$$
  Every Strict schedule is Cascadeless and Recoverable, and **Strict 2PL** guarantees BOTH Conflict Serializability AND Strictness.
