---
id: sb-adba-2024-q13
title: Database Normalization (1NF, 2NF, 3NF, BCNF) & ER Diagram
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Relational Database Design, Normalization & ER Modeling
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 13
hasErrata: false
inMistakeVault: true
quickSummary: "1. Normalization splits one bloated, repetitive table into clean linked tables to eliminate Insert, Update, and Delete anomalies.\n2. Remember the 3-step rhyme: 1NF = atomic single values (no comma lists); 2NF = no partial dependency (depend on the WHOLE composite key); 3NF = no transitive dependency (non-key -> non-key); BCNF = every determinant is a superkey.\n3. Draw a clean Banking/University ER Diagram showing entities (Customer, Account, Branch), attributes, primary keys, and 1:N / M:N cardinalities."
memoryHook: "Normalization ensures every column depends on 'The Key (1NF), the Whole Key (2NF), and Nothing But the Key (3NF)' -- splitting one messy spreadsheet into clean linked tables so updating a branch address happens in ONE place."
version: 1
tags:
  - dbms
  - normalization
  - 3nf
  - bcnf
  - er-diagram
  - sonali-bank
  - written
---

## Problem Statement

What is **Database Normalization**? Explain the normal forms using tables where needed, and draw a clear **ER Diagram**.

## Story Analogy: The Messy Notebook vs. Neat Filing Cabinets

Imagine a bank clerk keeping every single record inside **one giant Excel sheet**:

| AccNo | CustomerName | Phones | BranchID | BranchCity |
|---|---|---|---|---|
| `101` | Rahim | `01711, 01811` | `B01` | Dhaka |
| `102` | Karim | `01911` | `B01` | Dhaka |

Look at the **3 disasters (Anomalies)** caused by cramming everything into one table:
- **Update Anomaly:** If Branch `B01` moves from Dhaka to Gazipur, you must edit 10,000 rows -- miss one row and your bank database contradicts itself!
- **Insertion Anomaly:** You cannot record a brand-new Branch `B02` until at least one customer opens an account there.
- **Deletion Anomaly:** If the last customer at Branch `B01` closes their account, you accidentally delete Branch `B01`'s entire existence!

**Normalization** is the systematic process of splitting that messy mega-table into clean, single-purpose tables linked by **Foreign Keys** so every piece of data lives in **one authoritative place**.

## Step-by-Step Normal Forms (1NF -> 2NF -> 3NF -> BCNF)

| Normal Form | Plain-English Rule | What Problem It Eliminates | Concrete Fix Example |
|---|---|---|---|
| **1NF (First)** | **Atomic values only** -- one single value per cell, no repeating groups/lists | Multi-valued cells like `Phones = "01711, 01811"` | Split into separate rows or a `CustomerPhone(CustID, Phone)` table |
| **2NF (Second)** | Already in 1NF + **No Partial Dependency** (every non-key column must depend on the *entire* composite primary key) | In `Enrollment(StudentID, CourseID, CourseTitle, Grade)`, `CourseTitle` depends only on `CourseID`, not `(StudentID, CourseID)` | Move `CourseTitle` into `Course(CourseID, CourseTitle)` |
| **3NF (Third)** | Already in 2NF + **No Transitive Dependency** (no non-key column depending on another non-key column: `PK -> A -> B`) | In `Account(AccNo, CustID, BranchID, BranchCity)`, `AccNo -> BranchID -> BranchCity` | Split out `Branch(BranchID, BranchCity)` and keep `BranchID` as FK in `Account` |
| **BCNF (Boyce-Codd)** | Stricter 3NF: for **every** non-trivial dependency $X \to Y$, **$X$ must be a Superkey** | Overlapping candidate keys where a non-superkey determines part of a key | Decompose the table so the determinant becomes the primary key of its own table |

## Clean Normalized Banking Schema & ER Diagram

After normalizing to **3NF**, our banking database becomes 3 crisp tables:
- `Customer(CustID [PK], Name, NID, Email)`
- `Branch(BranchID [PK], BranchName, City)`
- `Account(AccNo [PK], Balance, CustID [FK], BranchID [FK])`

```text
+--------------------+               +--------------------+               +--------------------+
|     CUSTOMER       |               |      ACCOUNT       |               |       BRANCH       |
+--------------------+      1     N  +--------------------+  N     1      +--------------------+
| PK CustID          |----< OWNS >---| PK AccNo           |---< HELD_AT >-| PK BranchID        |
|    Name            |               |    Balance         |               |    BranchName      |
|    NID             |               | FK CustID          |               |    City            |
|    Email           |               | FK BranchID        |               +--------------------+
+--------------------+               +--------------------+
```

## Written Exam Angle & Common MCQ Traps

- **Golden Recall Phrase:** *"Every non-key attribute must depend on **the key (1NF)**, **the whole key (2NF)**, and **nothing but the key (3NF)**."*
- **MCQ Trap #1 (Single-Column PK & 2NF):** If a table is in 1NF and has a **single-column primary key** (not a composite key), it is **automatically in 2NF** because partial dependency is impossible!
- **MCQ Trap #2 (Over-Normalization Trade-Off):** Higher normalization reduces redundancy and anomalies, **but** requires more `JOIN` operations during reads -- which is why analytical data warehouses intentionally **denormalize** (Star Schema) for faster reporting.
