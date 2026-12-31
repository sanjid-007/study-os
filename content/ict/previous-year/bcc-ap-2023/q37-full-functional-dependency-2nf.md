---
id: bcc-ap-2023-q37
title: Full Functional Dependency and Second Normal Form (2NF)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Normalization & Functional Dependencies
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 37
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Full functional dependency is the core requirement of Second Normal Form (2NF): every non-key attribute must depend on the ENTIRE composite primary key, never just a part of it.
  More broadly, 2NF, 3NF, and BCNF all use functional dependencies to eliminate database anomalies.
memoryHook: "2NF = Full Key or Nothing: if a column only needs half of a two-part key, split it into its own table!"
tags:
  - dbms
  - normalization
  - 2nf
  - full-functional-dependency
---

## Problem Statement

Full functional dependency is used in which normal form?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a university tracks exam grades in one big sheet where every row is identified by a **two-part ticket**: `(Student ID + Course Code)`.

On each row, the clerk writes down `Grade` AND `Student Home Address`.

Now look closely at those two facts:
- To know a **`Grade`**, you genuinely need **BOTH halves** of the ticket — knowing only the Student ID isn't enough (a student takes 5 courses), and knowing only the Course Code isn't enough (100 students take the course). It depends on the **whole** two-part ticket.
- To know the **`Student Home Address`**, you ONLY need the **Student ID** half! The Course Code has zero effect on where the student lives.

Because Home Address only depends on *half* the ticket, the clerk repeats the student's address 5 times across 5 courses. Splitting Student Details into its own table makes every remaining column truly depend on the **full** ticket!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The two-part ticket `(Student ID, Course Code)` | **Composite Primary Key** |
| `Grade` needs BOTH halves of the ticket | **Full Functional Dependency** |
| `Home Address` needs ONLY the `Student ID` half | **Partial Functional Dependency** |
| Removing partial dependencies so every non-key column needs the full key | **Second Normal Form (2NF)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

A functional dependency $X \to Y$ is a **Full Functional Dependency** if removing *any* attribute from $X$ breaks the dependency (no proper subset $X' \subset X$ determines $Y$).

### Definition of Second Normal Form (2NF)
A relation is in **2NF** if and only if:
1. It is already in **First Normal Form (1NF)** (all values are atomic), AND
2. Every non-prime attribute is **fully functionally dependent** on every candidate key (i.e., **zero partial dependencies**).

### Example Fix (1NF -> 2NF)
- **Violates 2NF:** `Enrollment(Student_ID, Course_ID, Grade, Student_Address)`
  - PK = `(Student_ID, Course_ID)`
  - `(Student_ID, Course_ID) -> Grade` *(Full dependency — OK)*
  - `Student_ID -> Student_Address` *(Partial dependency — breaks 2NF!)*
- **In 2NF:**
  - `Enrollment(Student_ID, Course_ID, Grade)`
  - `Student(Student_ID, Student_Address)`

### Why This Works & Why Not
- **Why single-key tables are automatically in 2NF:** If a table is in 1NF and its candidate keys each have only **1 column**, no partial subset of a 1-column key exists, so it is automatically in 2NF.
- **Why functional dependencies also appear in 3NF and BCNF:** 2NF handles *partial* functional dependencies, 3NF handles *transitive* functional dependencies, and BCNF handles *all* non-superkey functional dependencies.

## 4. Written Exam Blueprint & Common Traps

1. **Direct Answer:** **Second Normal Form (2NF)** (requires full functional dependency of every non-key attribute on the primary key; 3NF and BCNF also rely on functional dependencies).
2. **Classic Trap:** Saying a table with a single-column primary key can violate 2NF — partial dependency can ONLY happen with a **composite** (multi-column) key!
