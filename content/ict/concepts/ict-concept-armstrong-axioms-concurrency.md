---
id: ict-concept-armstrong-axioms-concurrency
title: Armstrong's Axioms & Transaction Concurrency Anomalies (Dirty Read, Lost Update, Strict 2PL)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: DBMS & SQL
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Armstrong's Axioms are the 3 detective rules (RAT: Reflexivity, Augmentation, Transitivity) + 3 derived rules (UDP: Union, Decomposition, Pseudotransitivity) that deduce EVERY valid functional dependency without false guesses.\nWhen two bank clerks edit the same ledger without locks, peeking at wet uncommitted ink causes a Dirty Read (non-cascadeless), while overwriting each other's balance causes a Lost Update -- Strict 2PL (holding write locks until commit) prevents both."
memoryHook: "RAT + UDP deduce all Functional Dependencies (never split the LHS!); in concurrent schedules, Strict 2PL prevents both Dirty Reads and Lost Updates by locking until commit."
version: 1
tags:
  - concepts
  - dbms
  - armstrong-axioms
  - concurrency-control
  - dirty-read
  - lost-update
---

## The Real-Life Story

### Part A: Armstrong's Axioms (Database Detective Rules)
In Bangladesh's student registry, `Roll_No -> Dept_ID` and `Dept_ID -> Dept_Head`. **Armstrong's Axioms** are the exact legal deduction rules to derive every hidden dependency (`Roll_No -> Dept_Head`) safely:
- **3 Primary Axioms ("R-A-T" -- Sound & Complete):**
  1. **Reflexivity:** If $Y \subseteq X$, then $X \to Y$ (`{Roll, Name} -> Name`).
  2. **Augmentation:** If $X \to Y$, then $XZ \to YZ$.
  3. **Transitivity:** If $X \to Y$ and $Y \to Z$, then $X \to Z$.
- **3 Derived Rules ("U-D-P"):** **Union** ($X \to Y, X \to Z \Rightarrow X \to YZ$), **Decomposition** ($X \to YZ \Rightarrow X \to Y, X \to Z$), and **Pseudotransitivity** ($X \to Y, WY \to Z \Rightarrow WX \to Z$).

### Part B: Concurrency Anomalies (Two Clerks, One Ledger)
Imagine Clerk $T_1$ and Clerk $T_2$ editing the same paper Account $A$ simultaneously without locks:
- **Dirty Read (WR Anomaly):** $T_1$ writes a pencil draft `A = 950` without stamping `commit`. $T_2$ reads `950`, then $T_1$ cancels/aborts -- now $T_2$ acted on fake money! (Causes **Cascading Rollbacks**.)
- **Lost Update (WW / Read-Modify-Write Anomaly):** Both $T_1$ and $T_2$ read `A = 1000`. $T_1$ subtracts 50 and writes `950`; $T_2$ subtracts 100 from its stale `1000` and overwrites `A = 900` -- $T_1$'s deduction vanishes!
- **The Cure -- Strict 2PL:** Hold all Exclusive (`X`) write locks until `commit` or `abort`, guaranteeing **Conflict Serializability, Recoverability, Cascadelessness, and Strictness** all at once.

## Classic Exam & MCQ Traps

1. **You CANNOT Decompose the Left-Hand Side!** From $X \to YZ$ you CAN deduce $X \to Y$ and $X \to Z$, **but** from $XY \to Z$ you **CANNOT** deduce $X \to Z$!
2. **Serializable Does NOT Imply Cascadeless:** A schedule can have an acyclic precedence graph ($T_1 \to T_2$, conflict-serializable) and **still** allow a Dirty Read if $T_2$ reads $T_1$'s write before $T_1$ commits!
3. **Strictness Hierarchy:** $\text{Strict} \subset \text{Cascadeless (ACA)} \subset \text{Recoverable}$.
