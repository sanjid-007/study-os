---
id: ict-concept-superkey-candidate-primary
title: Superkey vs. Candidate Key vs. Primary Key (And Counting Formula)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: DBMS & SQL
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Think of unlocking an office gate: ANY handful of cards in your pocket that proves your unique identity (even with redundant extras like {NID, Name}) is a Superkey; the SMALLEST set with zero redundant extras (like {NID}, {Company_ID}, or {Mobile}) is a Candidate Key; the ONE candidate key picked by the DBA is the Primary Key.\nCounting formula: for n total attributes and k disjoint single-attribute candidate keys, total Superkeys = 2^n - 2^(n - k) (e.g., n=4, k=3 -> 16 - 2 = 14)."
memoryHook: "Primary Key (1 chosen) sits inside Candidate Keys (minimal unique sets) which sit inside Superkeys (any unique set + junk); count Superkeys cleanly via 2^n - 2^(n-k)!"
version: 1
tags:
  - concepts
  - superkey
  - candidate-key
  - primary-key
  - alternate-key
  - dbms
---

## The Real-Life Story

Suppose an office gives every employee three globally unique IDs (`NID`, `Company_ID`, `Mobile`) plus a non-unique paper nametag (`Name`):
- **Superkey (Any Valid Handful):** Flashing `{NID}`, `{NID, Name}`, or even `{NID, Company_ID, Name, Mobile}` all uniquely identify you at the security gate! Even adding redundant baggage (`Name`) keeps a set a valid **Superkey**.
- **Candidate Key (Minimal -- Zero Redundant Baggage):** Drop every card you don't need. `{NID, Name}` is NOT minimal because `{NID}` alone already works! The minimal unique sets -- **`{NID}`**, **`{Company_ID}`**, **`{Mobile}`** -- are the **Candidate Keys** (all equally eligible candidates for the top job!).
- **Primary Key (The Chosen Winner):** The DBA elects **one** Candidate Key (say, `Company_ID`) as the official **Primary Key** (`NOT NULL` + `UNIQUE`).
- **Alternate Keys (The Runners-Up):** All remaining Candidate Keys not chosen as Primary Key (`{NID}` and `{Mobile}`).

```text
  +---------------------------------------------------+
  |  SUPERKEYS (all unique sets, redundant ok)        |
  |   +-------------------------------------------+   |
  |   |  CANDIDATE KEYS (minimal superkeys)       |   |
  |   |   +-----------------+  +---------------+  |   |
  |   |   | PRIMARY KEY (1) |  | ALTERNATE KEY |  |   |
  |   |   +-----------------+  +---------------+  |   |
  |   +-------------------------------------------+   |
  +---------------------------------------------------+
```

## Superkey Counting Shortcut (High-Frequency Exam Formula)

When a table has **$n$ attributes** and **$k$ disjoint single-attribute candidate keys**:
- Total attribute subsets = $2^n$.
- Non-superkey subsets (picking ONLY from the $n - k$ non-key attributes, including $\emptyset$) = $2^{n-k}$.
- **Number of Superkeys:**

$$\text{Superkeys} = 2^n - 2^{n-k}$$

*Example (`Employee(NID, Company_ID, Name, Mobile)` with $n=4, k=3$):* $2^4 - 2^{4-3} = 16 - 2 = \mathbf{14}$ Superkeys!

## Classic MCQ Traps

1. **Double-Counting Trap:** With $k=3$ candidate keys on $n=4$ attributes, NEVER add $2^3 + 2^3 + 2^3 = 24$ -- overlaps get counted multiple times! Always use **complement ($2^n - 2^{n-k}$)** or **Inclusion-Exclusion**.
2. **`NULL` Value Rule:** A **Primary Key** NEVER allows `NULL` values (Entity Integrity Constraint); SQL `UNIQUE` constraints on non-primary columns may allow `NULL` depending on the engine.
3. **Every Relation Has At Least One Superkey:** Even if no single column is unique, the set of **all attributes combined** is always a superkey (because a mathematical relation has no duplicate tuples).
