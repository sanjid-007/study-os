---
id: bcc-ap-2023-q30
title: Normalization and Transitive Functional Dependency (3NF)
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
questionOrder: 30
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Database normalization uses functional dependencies to eliminate redundancy: 2NF removes partial dependencies, 3NF removes transitive dependencies, and BCNF requires every determinant to be a superkey.
  In short-answer exam prompts, transitive functional dependency specifically maps to Third Normal Form (3NF).
memoryHook: "1NF = atomic cells, 2NF = no partial chain, 3NF = no middleman (transitive) chain."
tags:
  - dbms
  - normalization
  - 3nf
  - transitive-dependency
  - functional-dependency
---

## Problem Statement

Which normalization is related to functional dependency (specifically transitive dependency)?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a school keeps a single giant notebook for students. Every row writes down: the Student's Roll Number, the Student's Name, their Classroom Number, and the Teacher's Phone Number who owns that classroom.

At first it looks convenient, because everything is on one line. But look closely at the hidden chain: Roll Number tells you the Classroom Number, and Classroom Number tells you the Teacher's Phone Number. The Teacher's Phone Number has nothing directly to do with the student — it only tags along through the middleman (Classroom Number).

If 40 students sit in Room 204 and that teacher buys a new phone, the clerk has to erase and rewrite the phone number 40 separate times! Miss even one row, and the notebook now claims the same teacher has two different phone numbers.

The fix is simple: move Classroom Number and Teacher's Phone Number into their own tiny Classroom notebook. Now every fact is stored in just one place, and there are no sneaky middleman chains left in the Student notebook.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Roll Number uniquely identifies the student row | **Primary Key** ($X$) |
| Classroom Number is a regular column that determines another regular column | **Non-Prime Attribute** ($Y$) acting as middleman |
| Roll Number -> Classroom -> Teacher Phone | **Transitive Functional Dependency** ($X \to Y$ and $Y \to Z \implies X \to Z$) |
| Splitting out the Classroom table to break the middleman chain | **Third Normal Form (3NF)** |
| Changing one teacher's phone in 40 rows | **Update Anomaly** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

A **Functional Dependency** $X \to Y$ means that if two rows share the same value for $X$, they must share the same value for $Y$. Different normal forms eliminate different problematic functional dependencies:

| Normal Form | Dependency Removed / Rule Enforced | Formal Condition |
| --- | --- | --- |
| **1NF** | Multi-valued / repeating groups | Every cell holds a single atomic value |
| **2NF** | **Partial functional dependency** | In 1NF, and no non-prime attribute depends on *part* of a composite candidate key |
| **3NF** | **Transitive functional dependency** | In 2NF, and for every non-trivial $X \to A$, either $X$ is a superkey OR $A$ is a prime attribute |
| **BCNF** | Any remaining non-superkey determinant | For every non-trivial $X \to A$, $X$ MUST be a superkey |

### Concrete Example (Removing Transitive Dependency for 3NF)
- **Before (2NF, violates 3NF):** `Student(Roll_No, Name, Room_No, Teacher_Phone)` where `Roll_No -> Room_No` and `Room_No -> Teacher_Phone`.
- **After (3NF):**
  - `Student(Roll_No, Name, Room_No)`
  - `Room(Room_No, Teacher_Phone)`

### Why This Works & Why Not
- **Why 3NF stops transitive dependencies:** Non-key facts should depend on *"the key, the whole key (2NF), and nothing but the key (3NF)."*
- **Why not stop at 2NF:** 2NF only removes partial dependencies on composite keys. A table with a single-column primary key is automatically in 2NF, yet it can still suffer severe redundancy from transitive dependencies until normalized to 3NF.

## 4. Written Exam Blueprint & Common Traps

1. **Direct Answer:** **Third Normal Form (3NF)** eliminates **transitive functional dependencies** (while **2NF**, **3NF**, and **BCNF** are all built on functional dependencies).
2. **Classic Trap:** Confusing **2NF (partial dependency)** with **3NF (transitive dependency)**, or **4NF (multi-valued dependency)**.
3. **One-Line Memory Test:** "2NF = no half-key shortcut; 3NF = no non-key middleman."
