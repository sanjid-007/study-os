---
id: shniyd-2023-q5
title: Primary Key, Super Key, and Candidate Key in DBMS with Example
track: ict
trackLabel: ICT & Computer
subject: dbms-sql
subjectLabel: DBMS & SQL
topic: Relational Database Keys
itemType: written
category: previous-year
difficulty: easy
examSlug: shniyd-instructor-ict-2023
examInstitute: SHNIYD
examPost: Instructor (ICT)
examYear: 2023
examDate: "2023-05-20"
examAuthority: SHNIYD
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Super Key: ANY column or set of columns that uniquely identifies every row in a table (may include extra unnecessary columns like {StudentID, Name}).\n2. Candidate Key: A MINIMAL Super Key—removing even a single column destroys its uniqueness (e.g., {StudentID}, {NID}, {Email}).\n3. Primary Key: The ONE Candidate Key officially chosen by the database designer to uniquely identify rows (strictly UNIQUE and NOT NULL); the remaining candidate keys become Alternate Keys (Primary Key subset of Candidate Keys subset of Super Keys)."
memoryHook: "Super Key = any bag of IDs that identifies you (even carrying your Passport + Hair Color!); Candidate Key = trimmed down to the smallest essential ID alone (just Passport, or just NID); Primary Key = the ONE official ID the bank chooses to print on your file!"
tags:
  - primary-key
  - super-key
  - candidate-key
  - relational-keys
  - dbms
  - shniyd
  - written
---

## Problem Statement

Define **Super Key**, **Candidate Key**, and **Primary Key** in a Relational Database Management System (DBMS), and show how they relate using a concrete table example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Identifying One Student Out of 5,000:** Imagine a university registrar needs a reliable way to pinpoint **exact individual students** in a 5,000-student table storing `(StudentID, NID, Email, Name, Dept)`. Notice `Name` alone (`"Rahim"`) fails because 40 students are named Rahim!

**Scene 2 -- Shrinking from Big Bundles Down to One Official Pick:**
1. **Every Combination That Works (Super Key):** Obviously `{StudentID}` uniquely pinpoints one student. What about `{StudentID, Name}`? That STILL pinpoints one exact student—even though `Name` is dead weight! What about `{StudentID, NID, Email, Dept}`? Still unique! Every single combination that uniquely identifies a row—even bloated ones with extra unnecessary columns—is a **Super Key**.
2. **Trimming Off All Extra Dead Weight (Candidate Key):** Now throw away every redundant column until removing even ONE more column breaks uniqueness! You are left with the leanest minimal choices: **`{StudentID}`**, **`{NID}`**, and **`{Email}`**. Each of these is a finalist competing for the top job—a **Candidate Key**!
3. **Crowning the Single Official Winner (Primary Key):** A table can only crown **ONE** official main key! The registrar picks **`StudentID`** as the **Primary Key** (short, stable, never blank!), while the runner-up finalists (`NID`, `Email`) stay on standby as **Alternate Keys**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Any column combination that uniquely identifies rows (including bloated extras) | **Super Key** — superset of at least one candidate key. |
| Leanest unique combinations with zero redundant columns | **Candidate Key** — **minimal Super Key** (no proper subset is a super key). |
| The single chosen finalist crowned for the table | **Primary Key (PK)** — chosen Candidate Key (`UNIQUE` + `NOT NULL`, max `1` per table). |
| Unchosen finalist keys (`NID`, `Email`) | **Alternate Keys** (Candidate Keys minus the Primary Key). |
| Nesting relationship: Winner inside Finalists inside All Valid Combos | Strict set hierarchy: $\text{Primary Key} \subset \text{Candidate Keys} \subset \text{Super Keys}$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Set-Hierarchy Diagram

```text
+---------------------------------------------------------------+
|  SUPER KEYS  (All unique attribute combinations)              |
|  e.g. {StudentID, Name}, {NID, Dept}, {StudentID, NID}, ...   |
|                                                               |
|   +-------------------------------------------------------+   |
|   |  CANDIDATE KEYS  (Minimal Super Keys - no extras!)    |   |
|   |  {StudentID},  {NID},  {Email}                        |   |
|   |                                                       |   |
|   |   +---------------------+                             |   |
|   |   |  PRIMARY KEY (1)    |   Alternate Keys:           |   |
|   |   |  {StudentID}        |   {NID}, {Email}            |   |
|   |   +---------------------+                             |   |
|   +-------------------------------------------------------+   |
+---------------------------------------------------------------+
```

### Concrete Table Walkthrough: `Student`

| `StudentID` | `NID` | `Email` | `Name` | `Dept` |
|---|---|---|---|---|
| `S101` | `19991234` | `rahim@uni.edu` | Rahim | CSE |
| `S102` | `19985678` | `karim@uni.edu` | Karim | EEE |
| `S103` | `20004321` | `rahim2@uni.edu` | Rahim | CSE |

1. **Super Keys:** Any subset containing at least one of `StudentID`, `NID`, or `Email`:
   - Single-attribute: `{StudentID}`, `{NID}`, `{Email}`
   - Multi-attribute (with redundant columns): `{StudentID, Name}`, `{StudentID, Dept}`, `{NID, Email}`, `{StudentID, NID, Email, Name, Dept}`
   - *(NOT a Super Key: `{Name, Dept}` — because both `S101` and `S103` share `('Rahim', 'CSE')`!)*
2. **Candidate Keys (Minimal Super Keys):**
   - **`{StudentID}`**, **`{NID}`**, **`{Email}`**
   - Why is `{StudentID, Name}` NOT a Candidate Key? Because removing `Name` leaves `{StudentID}`, which is *still* unique—so `{StudentID, Name}` is NOT minimal!
3. **Primary Key:**
   - Designer selects **`{StudentID}`** (short, integer/fixed-length, never changes, guaranteed `NOT NULL`).
   - Unchosen Candidate Keys **`{NID}`** and **`{Email}`** become **Alternate Keys**.

### Side-by-Side Comparison Table

| Property | Super Key | Candidate Key | Primary Key |
|---|---|---|---|
| **Uniquely identifies rows?** | Yes | Yes | Yes |
| **Must be Minimal (no extra cols)?** | **No** (can have redundant cols) | **Yes** (strictly minimal) | **Yes** (strictly minimal) |
| **Allowed `NULL` values?** | Possible (unless constrained) | Possible in non-PK candidate keys | **Never (`NOT NULL`)** |
| **How many per table?** | Many (at least 1, up to $2^n - 1$) | One or more ($\ge 1$) | **Exactly 1** |
| **Relationship** | Largest set | Minimal subset of Super Keys | 1 chosen Candidate Key |

### Why This Works & Why Not

- **Why a "Minimal" Candidate Key can STILL have 2+ columns (Composite Key!):** "Minimal" does **NOT** mean "only 1 column"! For example, in `Enrollment(StudentID, CourseID, Grade)`, neither `StudentID` alone nor `CourseID` alone is unique, yet **`{StudentID, CourseID}`** together IS unique—and removing either column breaks uniqueness. So `{StudentID, CourseID}` is a valid **2-column Candidate Key**!
- **Why designers pick `StudentID` over `Email` or `NID` as Primary Key:** An email address can change if a student renames their account, and a new international student might not yet have a local NID. A compact, immutable, system-generated `StudentID` makes indexes smaller and Foreign Key joins faster and cleaner!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define all three keys clearly in logical order: **Super Key** -> **Candidate Key (minimal Super Key)** -> **Primary Key (chosen Candidate Key, `UNIQUE` + `NOT NULL`)**.
2. Draw the clean **nested Venn/Box hierarchy diagram** ($\text{PK} \subset \text{CK} \subset \text{SK}$).
3. Include a 3-row sample **`Student(StudentID, NID, Email, Name, Dept)`** table explicitly listing examples of Super Keys, Candidate Keys, the Primary Key, and a non-key (`{Name, Dept}`).
4. Close with a compact **4-row Comparison Table**.

### High-Yield Exam Traps
1. **Thinking "Minimal" Means "Fewest Columns":** Wrong! Suppose a table has Candidate Keys `{A}` (1 column) and `{B, C}` (2 columns, where neither `B` nor `C` alone is unique). BOTH `{A}` and `{B, C}` are Candidate Keys! "Minimal" means **irreducible** (no proper subset is a super key), NOT "smallest cardinality"!
2. **Claiming Every Super Key Is a Candidate Key:** Reversed! **Every Primary Key is a Candidate Key, and every Candidate Key is a Super Key**—the reverse is FALSE!
3. **Forgetting the `NOT NULL` Rule for Primary Key:** A Primary Key enforces BOTH `UNIQUE` AND `NOT NULL` (**Entity Integrity**).
