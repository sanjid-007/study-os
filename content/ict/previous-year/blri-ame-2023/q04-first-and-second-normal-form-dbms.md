---
id: blri-2023-q4
title: First Normal Form (1NF) and Second Normal Form (2NF) in DBMS
track: ict
trackLabel: ICT & Computer
subject: dbms-sql
subjectLabel: DBMS & SQL
topic: Database Normalization
itemType: written
category: previous-year
difficulty: easy
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. First Normal Form (1NF) requires every cell to hold a single atomic (indivisible) value—no comma-separated lists, nested arrays, or repeating column groups.\n2. Second Normal Form (2NF) requires the table to already be in 1NF AND have zero partial dependencies—every non-key column must depend on the ENTIRE primary key, never just part of a composite key.\n3. Shortcut check: any 1NF table with a single-column primary key is automatically in 2NF; partial dependency can only happen with a multi-column (composite) primary key!"
memoryHook: "1NF = One single value per box (no comma-stuffed cells); 2NF = Every non-key fact must need the WHOLE composite key, never freeloading off just half of it!"
tags:
  - normalization
  - 1nf
  - 2nf
  - partial-dependency
  - dbms
  - blri
  - written
---

## Problem Statement

What are **First Normal Form (1NF)** and **Second Normal Form (2NF)** in a Database Management System (DBMS)? Explain both with clear table examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Messy College Registration Sheet (Breaking 1NF):** Imagine a college clerk keeps one giant notebook for student course enrollments. Under Rahim's row, the clerk squeezes two courses into the same cramped box: `"DBMS, OS"`. Later, when the principal asks *"How many students are taking OS?"*, the clerk cannot simply filter the column because `"OS"` is glued together inside `"DBMS, OS"`! Rule #1 to fix the mess: **only ONE single item per box**—give each student-course pair its own clean row!

**Scene 2 -- Repeating Rahim's Name Ten Times (Breaking 2NF):** Now each box holds one neat value, and each row is identified by the **pair** `(StudentID + CourseID)`. Look at the table:
- `(S1, C101) -> Rahim, DBMS, Grade A`
- `(S1, C102) -> Rahim, OS, Grade B+`
- `(S1, C103) -> Rahim, AI, Grade A-`

Notice a subtle problem! Does `StudentName` (`Rahim`) really depend on *both* `StudentID` AND `CourseID`? **No!** It depends ONLY on `StudentID`! And does `CourseTitle` (`DBMS`) depend on *both*? **No!** It depends ONLY on `CourseID`! Only `Grade` genuinely depends on **both** together. Because `StudentName` and `CourseTitle` hang off just *half* of the row label, changing Rahim's spelling forces edits in 3 places (Update Anomaly), and deleting his last course erases Rahim from the college completely (Deletion Anomaly)!

**Scene 3 -- Cleanly Splitting Into 3 Mini-Notebooks (Achieving 2NF):** Pull `StudentName` into its own `Student` sheet (labeled by `StudentID`), pull `CourseTitle` into a `Course` sheet (labeled by `CourseID`), and leave ONLY `Grade` in the `Enrollment` sheet (labeled by `(StudentID, CourseID)`). Now every single fact lives in **one** clean place!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Squeezing `"DBMS, OS"` into one cramped box | **Non-Atomic / Multi-Valued Attribute** — violates **1NF**. |
| One clean value per box, one row per `(StudentID, CourseID)` | **First Normal Form (1NF)** — atomic domain values, no repeating groups. |
| Row uniquely identified by `(StudentID + CourseID)` together | **Composite Primary Key**. |
| `StudentName` depending only on `StudentID` (half the key) | **Partial Functional Dependency** — violates **2NF**. |
| `Grade` depending on BOTH `StudentID` and `CourseID` together | **Full Functional Dependency** — satisfies **2NF**. |
| Splitting into `Student`, `Course`, and `Enrollment` tables | **Lossless Decomposition into 2NF** — eliminates partial-dependency redundancy and anomalies. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. First Normal Form (1NF)
A relation is in **1NF** if and only if:
1. Every column contains only **atomic (indivisible)** values (no lists, sets, or nested tables inside a cell).
2. Each column holds values of a single consistent data type.
3. There are no repeating column groups (like `Course1, Course2, Course3`) and every row is uniquely identifiable.

**Before 1NF (Unnormalized — multi-valued `Courses` cell):**

| StudentID | StudentName | Courses |
|---|---|---|
| `S1` | Rahim | `C101, C102` |
| `S2` | Karim | `C101` |

**After Converting to 1NF (Atomic values, Composite PK = `(StudentID, CourseID)`):**

| StudentID (PK) | CourseID (PK) | StudentName | CourseTitle | Grade |
|---|---|---|---|---|
| `S1` | `C101` | Rahim | DBMS | A |
| `S1` | `C102` | Rahim | OS | B+ |
| `S2` | `C101` | Karim | DBMS | A- |

### 2. Second Normal Form (2NF)
A relation is in **2NF** if and only if:
1. It is already in **1NF**, AND
2. **No Partial Dependency exists:** Every non-prime attribute (any attribute not part of any candidate key) is **fully functionally dependent** on the **entire** candidate key—never on a proper subset of it.

#### Checking Functional Dependencies in the 1NF Table Above
Composite Primary Key $= \{\text{StudentID}, \text{CourseID}\}$:
- $\text{StudentID} \rightarrow \text{StudentName}$ (**Partial Dependency!** Depends only on `StudentID`.)
- $\text{CourseID} \rightarrow \text{CourseTitle}$ (**Partial Dependency!** Depends only on `CourseID`.)
- $\{\text{StudentID}, \text{CourseID}\} \rightarrow \text{Grade}$ (**Full Dependency!** Needs both.)

#### Decomposition into 2NF (Three Clean Tables)

**1. `Student` (PK: `StudentID`):**
| StudentID | StudentName |
|---|---|
| `S1` | Rahim |
| `S2` | Karim |

**2. `Course` (PK: `CourseID`):**
| CourseID | CourseTitle |
|---|---|
| `C101` | DBMS |
| `C102` | OS |

**3. `Enrollment` (PK: `StudentID, CourseID`):**
| StudentID | CourseID | Grade |
|---|---|---|
| `S1` | `C101` | A |
| `S1` | `C102` | B+ |
| `S2` | `C101` | A- |

Now every non-key attribute in all three tables depends on the **entire** primary key—the schema is strictly in **2NF**!

### Why This Works & Why Not

- **Why 2NF eliminates three real database bugs (Anomalies):**
  - *Insertion Anomaly fixed:* You can now add a new course `C105 (Networking)` to `Course` even before any student enrolls!
  - *Update Anomaly fixed:* Renaming `DBMS` to `Database Systems` edits **one** row in `Course`, never thousands of enrollment rows!
  - *Deletion Anomaly fixed:* Dropping Karim from `C101` does not erase Karim from `Student`!
- **Why 2NF alone is NOT always enough:** 2NF only removes *partial* dependencies (key-part -> non-key). It does NOT remove **transitive dependencies** (non-key -> non-key, e.g., `StudentID -> DeptID -> DeptHead`), which require **Third Normal Form (3NF)**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the exact rules of **1NF** (atomic values, no repeating groups) with a small 2-row Before -> After table.
2. State the exact rules of **2NF** (`1NF` + no **partial dependency** on a composite key).
3. Explicitly write the functional dependencies (`StudentID -> StudentName` is partial; `(StudentID, CourseID) -> Grade` is full) and show the clean 2NF split into `Student`, `Course`, and `Enrollment`.

### High-Yield Exam Traps
1. **Thinking Every Table Can Violate 2NF:** A 1NF table with a **single-attribute primary key** (and no composite candidate keys) has *no proper subset* of its key—so it is **automatically in 2NF**!
2. **Confusing Partial Dependency (2NF) with Transitive Dependency (3NF):**
   - **2NF kills Partial:** `Part-of-Key -> Non-Key`
   - **3NF kills Transitive:** `Non-Key -> Non-Key`
3. **Forgetting "Already in 1NF" When Defining 2NF:** Always write *"A table is in 2NF if it is in 1NF AND has no partial dependencies."*
