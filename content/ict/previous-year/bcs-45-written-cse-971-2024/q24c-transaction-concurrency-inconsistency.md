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
quickSummary: "1. In the given T1/T2 schedule on accounts A and B, FOUR inconsistency risks occur: (a) Dirty Read & Dirty Write on A (T2 reads and overwrites A right after T1's Write(A) BEFORE T1 commits -- non-cascadeless & non-strict), (b) Lost Update / Uninitialized Write on B (T2 executes Write(B) BEFORE ever calling read(B), destroying T1's committed B), (c) Row-3 Race Condition Lost Update + Conflict Cycle on A if T2 reads A before T1 writes A, and (d) Intra-transaction conservation error inside T1 (A - 5 vs B + 50 creates +45).\n2. Even if Step 7 is fixed to read(B) and T1 writes A before T2 reads A, the schedule is Conflict-Serializable (T1 -> T2) and Recoverable, yet STILL NOT Cascadeless and NOT Strict.\n3. Fix: Enforce Strict Two-Phase Locking (Strict 2PL) -- hold exclusive locks on A and B until commit."
memoryHook: "Two bank clerks sharing unlocked passbooks: Clerk Two peeking at Clerk One's wet pencil figure is a Dirty Read, slapping a number onto Passbook B without reading it first is a Lost Update, and Clerk One's A-5 / B+50 slip conjures +45 Taka -- brass padlocks held until the final stamp (Strict 2PL) stop concurrency chaos."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a busy local bank branch where **two clerks** -- **Clerk One** and **Clerk Two** -- stand side by side at the same wooden counter sharing **two open paper passbooks**: **Passbook A** (holding **1,000 Taka**) and **Passbook B** (holding **2,000 Taka**, for a combined customer balance of **3,000 Taka**). The bank manager forgot to put locks on the passbooks or enforce a *"Wait until the first clerk finishes!"* rule, so both clerks grab pencils and start editing the same two passbooks at the exact same time!

Watch **four separate disasters** unfold right before your eyes:

**Scene 1 -- Peeking at Wet Pencil Ink (and Scribbling Over It Before Approval):**
Clerk One wants to move money from Passbook A to Passbook B. First, he reads `1,000` from Passbook A, subtracts `5`, and writes **`995`** in temporary pencil inside Passbook A -- **WITHOUT** finishing Passbook B or stamping **"FINALIZED"** yet! Right at that instant, Clerk Two leans over, **peeks at that unapproved pencil number (`995`)**, calculates 12% of it (`119.4`), subtracts it (`875.6`), and even **writes `875.6` straight over Passbook A** while Clerk One still hasn't stamped "FINALIZED"! Think what happens if Clerk One's customer suddenly yells *"Wait, cancel my transfer!"* midway through: Clerk One must erase `995` and restore `1,000` -- which both turns Clerk Two's 12% calculation into phantom garbage (forcing Clerk Two to cancel too!) AND accidentally erases Clerk Two's own entry on Passbook A!

**Scene 2 -- The Split-Second Grab (Overwriting Each Other's Work):**
Look even closer at Step 3: Clerk One's writing to Passbook A and Clerk Two's reading of Passbook A happen on the **exact same line**. What if Clerk Two glanced at Passbook A a **split second BEFORE** Clerk One's pencil touched the paper? Then Clerk Two reads the old `1,000`, computes 12% (`120`), subtracts it (`880`), and writes `880` onto Passbook A right **after** Clerk One wrote `995`! Clerk One's 5-Taka withdrawal vanishes into thin air without leaving a single trace -- silently overwritten!

**Scene 3 -- Writing Blind Without Ever Reading Passbook B:**
Moments later, Clerk One finishes updating Passbook B to `2,050` and stamps **"FINALIZED"**. Now watch Clerk Two's next move on Step 7: Clerk Two **NEVER opens Passbook B to read the current balance (`2,050`)!** Instead, Clerk Two immediately slams a brand-new write straight onto Passbook B using an empty blank scrap of paper, adds `119.4` to that blank scrap, and writes again! Clerk One's finalized balance of `2,050` is completely wiped out and replaced with corrupted nonsense!

**Scene 4 -- Broken Math Inside Clerk One's Own Transfer Slip:**
Finally, even if you kicked Clerk Two out of the room so Clerk One worked completely alone in total silence, inspect Clerk One's own slip: he takes **5 Taka** out of Passbook A (`A - 5`), yet adds **50 Taka** into Passbook B (`B + 50`)! The customer walked in with `1,000 + 2,000 = 3,000 Taka` and walked out with `995 + 2,050 = 3,045 Taka` -- Clerk One's slip magically conjured **+45 Taka out of thin air**, breaking the bank's golden balance law!

**Scene 5 -- The Simple Real-World Fix:**
How do real banks prevent concurrent clerks from corrupting shared passbooks? **Put a heavy brass padlock on every passbook!** Before touching Passbook A or Passbook B, Clerk One snaps his padlock onto each passbook he edits and **keeps every key safely in his pocket until he stamps "FINALIZED"**. When Clerk Two reaches for Passbook A, the padlock says *"Busy -- wait a second!"* Clerk Two pauses briefly until Clerk One stamps "FINALIZED" and unlocks the passbooks -- guaranteeing **zero wet-ink peeking, zero blind overwrites, and clean, predictable final balances**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Clerk One & Clerk Two editing passbooks concurrently | **Concurrent Transactions $T_1$ and $T_2$** running in an **Interleaved Schedule** |
| Clerk Two peeking at Clerk One's unapproved pencil `995` | **Dirty Read (Write-Read / WR Anomaly)** -- makes the schedule **Non-Cascadeless (not ACA)** |
| Clerk Two writing `875.6` onto Passbook A before Clerk One stamps "FINALIZED" | **Dirty Write (Write-Write / WW Anomaly)** -- makes the schedule **Non-Strict** |
| Cancelling Clerk One forces Clerk Two to cancel too | **Cascading Rollback (Cascading Abort)** -- caused by reading uncommitted data |
| Clerk Two reading old `1,000` just before Clerk One writes `995`, then overwriting `995` with `880` | **Lost Update on $A$ & Conflict Cycle ($T_2 \to T_1 \to T_2$)** -- **Non-Conflict-Serializable** |
| Clerk Two writing Passbook B without ever calling `read(B)` first | **Lost Update / Uninitialized Corrupt Write on $B$** -- overwrites $T_1$'s committed value `2050` |
| Clerk One doing `A - 5` and `B + 50` (creating +45 Taka) | **Intra-Transaction Consistency Violation** -- breaks ACID **C (Consistency)** invariant $A + B = \text{const}$ |
| Putting brass padlocks on Passbooks A & B and holding keys until stamping "FINALIZED" | **Strict Two-Phase Locking (Strict 2PL)** -- holds all exclusive locks `X(A), X(B)` until `commit`/`abort` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Concrete Trace (Initial State: $A = 1000,\; B = 2000$)

Initial invariant: $A + B = 1000 + 2000 = 3000$.
First, we trace the literal schedule assuming $T_1$'s `Write(A)` executes just before $T_2$'s `read(A)` at Step 3 (then we analyze the reverse race order right below):

| Time | Txn | Operation | Local Variable State | Database `(A, B)` | Inconsistency / Anomaly Detected |
|---|---|---|---|---|---|
| $t_1$ | $T_1$ | `read(A)` | $T_1.A = 1000$ | `(1000, 2000)` | Clean read |
| $t_2$ | $T_1$ | `A := A - 5` | $T_1.A = 995$ | `(1000, 2000)` | Deducts `5` (note: later adds `50` to `B`!) |
| $t_3$ | $T_1$ | `Write(A)` | $T_1.A = 995$ | **`(995, 2000)`** | Temporary inconsistent DB ($A+B = 2995$; $T_1$ uncommitted) |
| $t_4$ | $T_2$ | `read(A)` | $T_2.A = 995$ | `(995, 2000)` | **DIRTY READ (WR Anomaly):** $T_2$ reads $T_1$'s uncommitted `A`! |
| $t_5$ | $T_1$ | `read(B)` | $T_1.B = 2000$ | `(995, 2000)` | Clean read of `B` |
| $t_6$ | $T_2$ | `temp := A * 0.12` | $\text{temp} = 119.4$ | `(995, 2000)` | Computed using uncommitted dirty value `995` |
| $t_7$ | $T_1$ | `B := B + 50` | $T_1.B = 2050$ | `(995, 2000)` | Adds `50` while only `5` left `A` |
| $t_8$ | $T_2$ | `A := A - temp` | $T_2.A = 875.6$ | `(995, 2000)` | $995 - 119.4 = 875.6$ |
| $t_9$ | $T_1$ | `Write(B)` | $T_1.B = 2050$ | `(995, 2050)` | **$A + B = 3045 \neq 3000$** (Consistency Invariant Violation!) |
| $t_{10}$ | $T_2$ | `Write(A)` | $T_2.A = 875.6$ | `(875.6, 2050)` | **DIRTY WRITE (WW Anomaly):** $T_2$ overwrites $T_1$'s uncommitted `A` before $T_1$ commits! |
| $t_{11}$ | $T_1$ | `commit` | -- | `(875.6, 2050)` | $T_1$ commits |
| $t_{12}$ | $T_2$ | `Write(B)` | $T_2.B = \text{undef}$ | **`(875.6, undef)`** | **LOST UPDATE / CORRUPT WRITE:** $T_2$ writes `B` without calling `read(B)` first, wiping out `2050`! |
| $t_{13}$ | $T_2$ | `B := B + temp` | $\text{undef} + 119.4$ | `(875.6, undef)` | Arithmetic on uninitialized local variable `B` |
| $t_{14}$ | $T_2$ | `Write(B)` | -- | **`(875.6, corrupt)`** | Corrupted `B` persisted to disk |
| $t_{15}$ | $T_2$ | `commit` | -- | **INCONSISTENT** | Final database state is corrupted |

### Complete Breakdown of All Four Inconsistencies

#### 1. Dirty Read (WR) & Dirty Write (WW) on Account $A$ (Non-Cascadeless & Non-Strict)
- **Where:** $T_2$ reads $A$ at $t_4$ after $T_1$'s `Write(A)` ($t_3$) and **before** $T_1$'s `commit` ($t_{11}$), and then writes $A$ at $t_{10}$ **before** $T_1$ commits!
- **Impact:**
  - If $T_1$ aborts anywhere between $t_4$ and $t_{10}$, $T_2$ has already used a rolled-back value of $A$, causing a **Cascading Rollback** $\implies$ the schedule is **NOT Cascadeless (NOT ACA)**.
  - Because $T_2$ overwrites $A$ ($t_{10}$) before $T_1$ commits ($t_{11}$), rolling back $T_1$ to restore pre-image $A = 1000$ would accidentally **clobber $T_2$'s write** $\implies$ the schedule is **NOT Strict**.
  - *(Recoverability Note: Because $T_1$ commits at $t_{11}$ before $T_2$ commits at $t_{15}$, the schedule is technically **Recoverable**, yet STILL NOT Cascadeless and NOT Strict!)*

#### 2. Lost Update / Uninitialized Write on Account $B$
- **Where:** At Step 7 ($t_{12}$), $T_2$ executes **`Write(B)`** without ever executing **`read(B)`** first, followed by `B := B + temp` and a second `Write(B)`.
- **Impact:** $T_2$ never loads $T_1$'s committed value (`B = 2050`). Writing an uninitialized local buffer straight to the database destroys $T_1$'s committed update (**Lost Update**) and permanently corrupts Account $B$.

#### 3. Row-3 Race Condition: Lost Update & Conflict Cycle on Account $A$
- Notice that $T_1$'s `Write(A)` and $T_2$'s `read(A)` share **Step 3** in the table.
- If the OS scheduler runs **$T_2:\text{read}(A)$ BEFORE $T_1:\text{Write}(A)$**:
  - $T_2$ reads old $A = 1000$, computes $\text{temp} = 120$, and sets $A = 880$.
  - $T_1$ writes $A = 995$, and then $T_2$'s `Write(A)` overwrites `995` with **`880`** -- $T_1$'s deduction of `5` is completely **lost**!
  - **Precedence (Serialization) Graph:**
    - $T_2:\text{read}(A) \prec T_1:\text{Write}(A)$ creates edge **$T_2 \rightarrow T_1$** (RW conflict).
    - $T_1:\text{Write}(A) \prec T_2:\text{Write}(A)$ creates edge **$T_1 \rightarrow T_2$** (WW conflict).
    - Because a **cycle** ($T_1 \leftrightarrow T_2$) exists, the schedule is **NOT Conflict-Serializable**!

```text
Case 1 (T1 Write(A) < T2 read(A), even if Step 7 were read(B)):
   [ T1 ] ----(WR & WW on A; WR & WW on B)----> [ T2 ]
   ==> Acyclic (Conflict-Serializable as T1 -> T2),
       YET STILL suffers Dirty Read + Dirty Write (Non-Cascadeless, Non-Strict)!

Case 2 (T2 read(A) < T1 Write(A) at Row 3):
   [ T1 ] <-----------(RW on A)------------ [ T2 ]
   [ T1 ] ------------(WW on A)-----------> [ T2 ]
   ==> CYCLE! NOT Conflict-Serializable + Lost Update on A!
```

#### 4. Intra-Transaction Consistency Violation Inside $T_1$
- Even running $T_1$ completely alone (serially), $T_1$ executes `A := A - 5` and `B := B + 50`, altering the combined sum $A + B$ by **$+45$** ($3000 \to 3045$). If $T_1$ models an internal transfer preserving $A + B = \text{constant}$, $T_1$ itself violates the **Consistency (C)** property of ACID!

### Completeness Check: What If Step 7 in $T_2$ Was Intended as `read(B)`?

To cover every possible examiner rubric, compare the serial execution $T_1 \to T_2$ assuming Step 7 meant `read(B)` and $T_1:\text{Write}(A)$ preceded $T_2:\text{read}(A)$:
- **Serial $T_1 \to T_2$:**
  - After $T_1$: $A = 1000 - 5 = 995$, $B = 2000 + 50 = 2050$.
  - After $T_2$: $\text{temp} = 995 \times 0.12 = 119.4$, $A = 995 - 119.4 = 875.6$, $B = 2050 + 119.4 = 2169.4$.
- **Interleaved Result (under corrected `read(B)`):** Matches $(875.6,\; 2169.4)$ -- making it Conflict-Serializable and Recoverable -- **HOWEVER**, it **still remains Non-Cascadeless (Dirty Read on `A`) and Non-Strict (Dirty Write on `A`)**, and $T_1$'s `A - 5 / B + 50` imbalance still violates conservation!

### DBMS Cure: Strict Two-Phase Locking (Strict 2PL)

To eliminate concurrency inconsistencies completely:
1. $T_1$ acquires **Exclusive Locks** `X(A)` before Step 1 and `X(B)` before Step 4, and **holds ALL exclusive locks until `commit`** (Step 7).
2. When $T_2$ requests `S(A)`/`X(A)` at Step 3, the Lock Manager **blocks $T_2$** until $T_1$ commits and releases its locks.
3. Result: Guarantees **Conflict Serializability**, **Recoverability**, **Cascadelessness (ACA)**, and **Strictness** simultaneously!

### Why This Works & Why Not Other Approaches

- **Why Strict 2PL Over Basic 2PL:** Basic 2PL releases locks as soon as a transaction enters its shrinking phase (before `commit`), which guarantees Conflict Serializability **but STILL permits Dirty Reads and Cascading Rollbacks** if a transaction aborts after releasing a write lock! **Strict 2PL** holds all `X` locks until `commit`/`abort`, preventing both Dirty Reads and Dirty Writes.
- **Why NOT Just Run Everything Strictly Serially (Zero Concurrency)?** Running transactions one-at-a-time eliminates concurrency bugs, **but starves multi-core CPUs and I/O throughput** (while $T_1$ waits on slow disk I/O for Account $B$, hundreds of unrelated transactions on Accounts $C, D, E$ sit frozen!). Lock-based concurrency control (Strict 2PL) or MVCC lets unrelated transactions overlap safely while blocking only genuine conflicts.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Pick clean concrete initial balances ($A = 1000,\; B = 2000,\; A + B = 3000$).
  2. Draw the **step-by-step execution trace table** showing exact values of `A`, `B`, and `temp` at each line.
  3. Call out all **4 distinct inconsistency points** cleanly: (i) **Dirty Read & Dirty Write on `A`** (Non-Cascadeless / Non-Strict), (ii) **Lost Update / Missing `read(B)` on `B`**, (iii) **Row-3 Race Lost Update + Cycle on `A`**, and (iv) **$T_1$'s `A - 5 / B + 50` conservation violation**.
  4. Sketch the **Precedence Graph** for both cases and conclude with **Strict 2PL** as the exact DBMS fix.
- **Common Trap 1 ("Conflict-Serializable Means Safe From All Anomalies"):** **FALSE!** A schedule can be Conflict-Serializable and STILL suffer Dirty Reads and Cascading Rollbacks on abort! Serializability handles *normal completion*; **Strictness / ACA** handles *abort/failure safety*.
- **Common Trap 2 (Forgetting the Schedule Safety Hierarchy):** Memorize the strict nesting chain:
  $$\text{Strict} \subset \text{Cascadeless (ACA)} \subset \text{Recoverable}$$
  Our schedule (even if Step 7 is corrected to `read(B)`) is Recoverable because $T_1$ commits before $T_2$, yet fails both **Cascadeless** and **Strict**!
- **Common Trap 3 (Missing the Missing `read(B)` in Step 7):** Read every line of exam schedule tables like a hawk! Spotting that $T_2$ has `Write(B)` twice and **never calls `read(B)`** immediately sets a top-scoring written answer apart from memorized template answers.
