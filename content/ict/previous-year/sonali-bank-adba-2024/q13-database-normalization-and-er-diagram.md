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
quickSummary: "1. Normalization decomposes bloated, repetitive tables into clean linked tables to eliminate Insertion, Update, and Deletion anomalies.\n2. Remember the ladder: 1NF = single atomic value per cell (no lists); 2NF = no partial dependency (depend on the WHOLE composite key); 3NF = no transitive dependency (non-key -> non-key); BCNF = every determinant is a superkey.\n3. Pair your 3NF banking tables (Customer, Account, Branch) with a neat ER Diagram displaying entities, primary keys, attributes, relationships, and 1:N cardinalities."
memoryHook: "Clerk Kamal's messy mega-ledger splits into neat linked notebooks so every fact lives in ONE authoritative place -- obeying 'The Key (1NF), the Whole Key (2NF), and Nothing But the Key (3NF)'."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Kamal**, a hardworking clerk at a growing neighborhood bank who tries to track the entire bank inside **one giant paper ledger book**. On every single line, Kamal squeezes in the Account Number, the Customer's Name, *all* of the Customer's phone numbers crammed into one little box, the Account Balance, the Branch Code, and the Branch's City.

**Scene 1: Three Everyday Disasters Inside the Giant Ledger**
Within a single month, Kamal's giant one-book design causes three painful headaches:
1. **The Contradiction Headache (Changing One Fact Breaks Thousands of Rows):** Motijheel Branch shifts its office from Dhaka to Gazipur. Because Kamal copied `"Dhaka"` onto 5,000 customer account rows, he has to erase and rewrite `"Gazipur"` five thousand times! Exhausted, he misses 12 rows -- and now his own ledger claims the exact same branch sits in *two different cities at once*!
2. **The Empty-Branch Headache (Cannot Add New Info Alone):** Management opens a brand-new Uttara Branch (`B09`) and asks Kamal to write it down. Kamal stares at his giant ledger -- every line REQUIRES an Account Number! Until the very first customer opens an account at Uttara, Kamal literally has nowhere to record that Branch `B09` exists!
3. **The Vanishing-Branch Headache (Deleting One Customer Erases a Whole Building):** At a quiet village branch, the last remaining customer closes their account. When Kamal crosses out that single customer's row, the village branch's name and city disappear from the bank's books completely!

**Scene 2: Senior Officer Mina's Four-Step Cleanup**
Senior officer **Mina** sits beside Kamal and reorganizes his messy giant ledger into clean, single-topic filing cabinets step by step:
- **Cleanup Step 1 -- One Single Fact Per Box:** First, Mina forbids cramming `"01711, 01811"` into one box. Every box must hold **one clean single piece of information**. If a customer has two phone numbers, either give each phone its own neat line or keep a dedicated phone-list notebook linked by Customer ID.
- **Cleanup Step 2 -- Don't Hang Half-Related Facts on a Two-Part Tag:** Next, Mina checks the bank's staff training register, where every row is labeled by a **two-part tag** (`Staff ID + Course Code`). Kamal also wrote `Course Title` on every row -- repeating `"Anti-Money Laundering"` forty times! Wait: `Course Title` depends *only* on `Course Code`, NOT on which employee took it. Mina moves `Course Title` into its own `Courses` notebook so every remaining fact in the training register truly needs the **whole** two-part tag (like that specific employee's exam grade in that course).
- **Cleanup Step 3 -- Cut Out Middleman Chains:** Back in the Accounts ledger, `Account Number` tells you the `Branch Code`, and `Branch Code` tells you the `Branch City`. Why repeat `Branch City` on every account? Mina puts `Branch Code, Branch Name, Branch City` into a dedicated `Branches` notebook and leaves only the short `Branch Code` pointer inside the `Accounts` notebook. Now if Branch `B01` moves cities, Kamal updates **ONE single line** in the `Branches` notebook, and all 5,000 accounts stay 100% accurate automatically!
- **Cleanup Step 4 -- Untangle Rare Overlapping ID Rules:** Finally, Mina warns about a rare knot where two different combination IDs overlap and a non-ID column quietly dictates part of an ID (for example, each Specialist Tutor teaches *only one* specific Subject, even though multiple tutors teach the same subject). Whenever ANY note dictates another column, Mina gives that note its own clean master notebook where it serves as the main ID!

**Scene 3: Drawing the Wall Map**
Before handing out the tidy new notebooks, Mina draws a clean **visual wall map** showing the three core subjects (**Customer**, **Account**, **Branch**) as neat rectangles linked by labeled relationship lines (*"One Customer OWNS Many Accounts"*, *"One Branch HOLDS Many Accounts"*). Now any brand-new clerk can understand the entire bank's data layout in ten seconds!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **One giant messy ledger book repeating everything** | **Unnormalized Table (UNF)** -- Raw table with redundant data and repeating groups. |
| **Contradiction / Empty-Branch / Vanishing-Branch headaches** | **Update, Insertion, and Deletion Anomalies** -- Data corruption bugs caused by poor table design. |
| **Step 1: One single fact per box (no comma lists)** | **First Normal Form (1NF)** -- Every cell holds an **atomic** (indivisible) value; no repeating groups. |
| **Step 2: Move facts depending on only HALF of a two-part tag** | **Second Normal Form (2NF)** -- In 1NF + zero **Partial Dependencies** (every non-key attribute depends on the *entire* composite primary key). |
| **Step 3: Cut out middleman chains (`AccNo -> BranchID -> City`)** | **Third Normal Form (3NF)** -- In 2NF + zero **Transitive Dependencies** (no non-key attribute depends on another non-key attribute). |
| **Step 4: Every fact-dictating label must be a master ID** | **Boyce-Codd Normal Form (BCNF)** -- Stricter 3NF: for every non-trivial functional dependency $X \to Y$, $X$ must be a **Superkey**. |
| **Short `Branch Code` pointer linking Accounts to Branches** | **Foreign Key (FK)** -- Enforces referential integrity between decomposed tables. |
| **Mina's visual wall map of boxes and relationship lines** | **ER Diagram (Entity-Relationship Diagram)** -- Conceptual blueprint showing Entities, Attributes, Primary Keys, Relationships, and Cardinalities (`1:1`, `1:N`, `M:N`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Formal Definition of Database Normalization

**Database Normalization** is a systematic, mathematically grounded decomposition process (based on **Functional Dependencies**) that organizes relational tables to:
1. Minimize data redundancy,
2. Eliminate **Insertion, Update, and Deletion Anomalies**, and
3. Preserve data integrity while ensuring **lossless-join decomposition** (re-joining the split tables reproduces the exact original rows without spurious tuples).

---

### B. Progressive Step-by-Step Table Walkthrough (UNF -> 1NF -> 2NF -> 3NF -> BCNF)

#### Starting Unnormalized Table (`UNF`)

| AccNo | CustID | CustName | Phones | BranchID | BranchCity |
|---|---|---|---|---|---|
| `101` | `C1` | Rahim | `01711, 01811` | `B01` | Dhaka |
| `102` | `C2` | Karim | `01911` | `B01` | Dhaka |

*Problems:* Multi-valued cell (`01711, 01811`), repeated `BranchCity = Dhaka`.

---

#### Step 1: First Normal Form (`1NF`) -- Enforce Atomic Values
**Rule:** Every column must hold a single indivisible value; every row must be uniquely identifiable.

Fix: Remove the comma-separated `Phones` list into its own atomic table `CustomerPhone(CustID, Phone)`:

**Table: `AccountRaw` (in 1NF)**

| AccNo (PK) | CustID | CustName | BranchID | BranchCity |
|---|---|---|---|---|
| `101` | `C1` | Rahim | `B01` | Dhaka |
| `102` | `C2` | Karim | `B01` | Dhaka |

**Table: `CustomerPhone` (in 1NF)**

| CustID (PK, FK) | Phone (PK) |
|---|---|
| `C1` | `01711` |
| `C1` | `01811` |
| `C2` | `01911` |

---

#### Step 2: Second Normal Form (`2NF`) -- Eliminate Partial Dependencies
**Rule:** Must be in `1NF`, and every non-prime attribute must be **fully functionally dependent** on the **entire** primary key (relevant whenever a table has a **composite primary key**).

Consider a bank training enrollment table with composite PK `(StaffID, CourseID)`:

| StaffID (PK) | CourseID (PK) | CourseTitle | Grade |
|---|---|---|---|
| `S10` | `CS1` | SQL Security | `A` |
| `S11` | `CS1` | SQL Security | `B+` |

- Functional dependencies: `(StaffID, CourseID) -> Grade` (Full), **but** `CourseID -> CourseTitle` (**Partial Dependency!**).
- **2NF Fix:** Decompose into two tables:
  1. `Course(CourseID [PK], CourseTitle)`
  2. `StaffTraining(StaffID [PK], CourseID [PK, FK], Grade)`

*(Note: Our `AccountRaw` table above already has a single-column PK `AccNo`, so it has no partial dependency and is automatically in 2NF!)*

---

#### Step 3: Third Normal Form (`3NF`) -- Eliminate Transitive Dependencies
**Rule:** Must be in `2NF`, and no non-prime attribute may depend transitively on a candidate key through another non-prime attribute ($PK \to X \to Y$).

Inspect `AccountRaw(AccNo, CustID, CustName, BranchID, BranchCity)`:
- `AccNo -> CustID -> CustName` (**Transitive Dependency #1!**)
- `AccNo -> BranchID -> BranchCity` (**Transitive Dependency #2!**)

**3NF Fix:** Split into three clean, single-purpose tables:

**`Customer`**

| CustID (PK) | CustName |
|---|---|
| `C1` | Rahim |
| `C2` | Karim |

**`Branch`**

| BranchID (PK) | BranchCity |
|---|---|
| `B01` | Dhaka |

**`Account`**

| AccNo (PK) | CustID (FK) | BranchID (FK) | Balance |
|---|---|---|---|
| `101` | `C1` | `B01` | `85000.00` |
| `102` | `C2` | `B01` | `42000.00` |

Now updating `B01`'s city edits **1 single row**, new branches can be inserted with zero customers, and deleting an account never deletes its branch!

---

#### Step 4: Boyce-Codd Normal Form (`BCNF`) -- Every Determinant Is a Superkey
**Rule:** For **every** non-trivial functional dependency $X \to Y$, **$X$ must be a Superkey**.

*Concrete example that passes 3NF yet violates BCNF:*
Suppose a training table `Enrollment(StudentID, Subject, Instructor)` has two rules:
- Each `(StudentID, Subject)` pair has one `Instructor` -> Candidate Key = `(StudentID, Subject)`.
- Each `Instructor` teaches **only one** `Subject` -> `Instructor -> Subject`.

Why does this pass 3NF? Because `Subject` is a **prime attribute** (part of the candidate key). Why does it STILL suffer anomalies and fail BCNF? Because `Instructor` is **NOT a superkey**, yet it determines `Subject` (you cannot record a new Instructor's Subject until a student enrolls!).

**BCNF Fix:** Split into:
1. `InstructorSubject(Instructor [PK], Subject)`
2. `StudentInstructor(StudentID [PK], Instructor [PK, FK])`

---

### C. Clean Banking ER Diagram (3NF Relational Blueprint)

```text
+--------------------+                   +--------------------+                   +--------------------+
|     CUSTOMER       |                   |      ACCOUNT       |                   |       BRANCH       |
+--------------------+     1         N   +--------------------+   N         1     +--------------------+
| PK CustID          |-----< OWNS >------| PK AccNo           |----< HELD_AT >----| PK BranchID        |
|    CustName        |                   |    AccountType     |                   |    BranchName      |
|    NID             |                   |    Balance         |                   |    City            |
|    Email           |                   | FK CustID          |                   +--------------------+
+--------------------+                   | FK BranchID        |
          | 1                            +--------------------+
          |
       < HAS >
          | N
+--------------------+
|   CUSTOMER_PHONE   |
+--------------------+
| PK,FK CustID       |
| PK    PhoneNo      |
+--------------------+
```

**Cardinality Reading:**
- **Customer -- Account (`1:N`):** One customer may own many accounts; each individual account belongs to one primary customer (for joint accounts, convert to `M:N` via a junction table `AccountHolder(CustID, AccNo)`).
- **Branch -- Account (`1:N`):** One branch holds many accounts; each account is domiciled at one branch.
- **Customer -- Customer_Phone (`1:N`):** Cleanly handles multiple atomic phone numbers per customer in 1NF.

---

### D. Why This Works & Why Not Other Approaches

- **Why normalize OLTP banking databases to 3NF / BCNF?**
  Core banking systems process thousands of concurrent writes (`INSERT`, `UPDATE`, `DELETE`) every second. Storing every entity fact in **one authoritative row** prevents contradictory account/branch records, shrinks row width (more rows fit in RAM buffer pool), and makes locks narrower and faster.
- **Why NOT always push to 4NF/5NF or normalize analytical warehouses blindly?**
  Every decomposition splits data across more tables, forcing the query engine to execute more **`JOIN` operations** at read time. Therefore:
  - **OLTP (Core Banking / ERP):** Normalize cleanly to **3NF / BCNF** for rock-solid write integrity.
  - **OLAP (Data Warehouses / BI Reporting):** Intentionally **denormalize** into **Star / Snowflake Schemas** to minimize expensive multi-table joins across billions of historical rows!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Crisp Definition (2 lines):** Define Normalization + explicitly list the **3 anomalies** it eliminates (Insertion, Update, Deletion).
2. **Normal Forms Ladder With Mini Tables:** Show **1NF** (atomic cells), **2NF** (no partial dependency with a composite-key mini table!), **3NF** (no transitive dependency splitting `Account` & `Branch`), and **BCNF** (every determinant is a superkey).
3. **Clean ER Diagram:** Draw entities in rectangles, primary keys underlined or marked `PK`, relationships in diamonds, and clear `1:N` / `M:N` cardinalities.
4. **1-Line Trade-Off Note:** Mention that 3NF/BCNF optimizes write integrity, while read-heavy analytics sometimes selectively denormalize.

### Common Exam Traps to Avoid
- **The Golden Recall Sentence:** Memorize *"Every non-key column must depend on **the key (1NF)**, **the whole key (2NF)**, and **nothing but the key (3NF)**."*
- **Single-Column PK Trap:** If a table is in 1NF and its primary key consists of **only one column**, it is **automatically in 2NF** -- partial dependency can *only* occur with a **composite primary key**!
- **3NF vs. BCNF Trap:** Students often think 3NF and BCNF are identical. Remember **every BCNF table is in 3NF**, but **not every 3NF table is in BCNF** (BCNF closes the rare loophole where a non-superkey determines a *prime* attribute across overlapping candidate keys).
