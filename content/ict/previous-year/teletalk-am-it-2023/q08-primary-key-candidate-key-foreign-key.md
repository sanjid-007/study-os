---
id: teletalk-2023-q8
title: Primary Key, Candidate Key, and Foreign Key in Relational Databases
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Relational Database Keys
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. Candidate Key: ANY minimal set of columns that uniquely identifies every row in a table (no duplicates, no redundant columns) — a table can have multiple candidate keys (e.g., Student_ID, NID, Email).\n2. Primary Key: The ONE candidate key officially chosen by the database designer to identify rows — strictly UNIQUE and NOT NULL (every other candidate key becomes an Alternate Key).\n3. Foreign Key: A column in a child table referencing the Primary (or Unique) Key of a parent table to link tables and enforce Referential Integrity (can have duplicates and NULLs unless restricted)."
memoryHook: "In a university class, Student_ID, NID, and Email are all Candidate Keys competing for the badge; the registrar picks Student_ID as the ONE Primary Key, and the Library Borrowing sheet copies Student_ID as a Foreign Key to point back to the right student!"
version: 1
tags:
  - dbms
  - relational-keys
  - primary-key
  - candidate-key
  - foreign-key
  - referential-integrity
  - teletalk
  - written
---

## Problem Statement

Explain **Primary Key**, **Candidate Key**, and **Foreign Key** with suitable examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Registering Students at a University:** Imagine a university registrar opening a **Students** ledger with columns: `Student_ID`, `National_ID`, `University_Email`, `Full_Name`, and `Department`.
- Can `Full_Name` uniquely identify one student? No—three different students might all be named `"Tanvir Ahmed"`.
- What about `Student_ID`, `National_ID`, and `University_Email`? Every single one of those three uniquely identifies one exact student with zero mix-ups! They are all **candidates** qualified to serve as the main ID badge of the table.

**Scene 2 -- Choosing ONE Official Main Badge:** Even though all three work, the registrar picks **just one**—`Student_ID`—as the official **primary** ID printed on every transcript. The rule is strict: every student MUST have a `Student_ID` (never blank!), and no two students can ever share the same one. The other two qualified options (`National_ID`, `University_Email`) remain valid backups.

**Scene 3 -- Linking the Library Ledger Back to Students:** Down the hall, the campus library keeps a **Book_Loans** ledger with columns `Loan_ID`, `Book_Title`, and `Borrower_Student_ID`.
- Notice that `Borrower_Student_ID` is NOT invented by the library—it points straight back to `Student_ID` in the **Students** ledger!
- Can the same student borrow `5` different books? Yes! So `Borrower_Student_ID` can repeat many times in `Book_Loans`.
- Can the librarian type a fake `Borrower_Student_ID` like `S99999` that does not exist in `Students`? **NO!** The university rule blocks fake IDs so no book gets lent to a ghost!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| All minimal unique identifiers (`Student_ID`, `National_ID`, `Email`) | **Candidate Keys** — minimal superkeys that uniquely identify every tuple/row. |
| The single chosen main identifier (`Student_ID`) | **Primary Key (PK)** — chosen candidate key enforcing **Entity Integrity** (`UNIQUE` + `NOT NULL`). |
| Unchosen backup candidate keys (`National_ID`, `Email`) | **Alternate Keys** — candidate keys not selected as the Primary Key. |
| `Borrower_Student_ID` in `Book_Loans` pointing to `Students.Student_ID` | **Foreign Key (FK)** — links child table to parent table and enforces **Referential Integrity**. |
| Blocking fake student ID `S99999` in library loans | **Referential Integrity Constraint** — every non-NULL FK value must match an existing parent key. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Schema Example Showing All Three Keys Together

```text
Parent Table: STUDENT                         Child Table: BOOK_LOAN
+------------+-----------+---------------+    +---------+------------+------------+
| Student_ID | NID       | Email         |    | Loan_ID | Book_Title | Student_ID |
|   [PK]     | (Cand. K) | (Cand. Key)   |    |  [PK]   |            |   [FK]     |
+------------+-----------+---------------+    +---------+------------+------------+
| S101       | 1998001   | r@uni.edu     |<---| L01     | OS Basics  | S101       |
| S102       | 1998002   | n@uni.edu     |<---| L02     | SQL Guide  | S101       |
+------------+-----------+---------------+    | L03     | Networks   | S102       |
                                              +---------+------------+------------+
```

### Detailed Definitions & Properties

1. **Candidate Key:**
   - A **minimal superkey** — an attribute (or minimal set of attributes) that uniquely identifies every row in a relation, with **no redundant attribute** that could be removed while keeping uniqueness.
   - A table can have **one or more** candidate keys (above: `{Student_ID}`, `{NID}`, `{Email}`).
   - Note: `{Student_ID, Full_Name}` is a *Superkey* (unique), but **NOT** a Candidate Key because `Full_Name` is redundant!

2. **Primary Key (PK):**
   - The **single Candidate Key** chosen by the database designer to uniquely identify rows in a table.
   - Strictly enforces **Entity Integrity**:
     - Must contain **unique** values (no duplicates).
     - **Cannot contain `NULL`** values.
     - A table can have **at most one** Primary Key (though it may be a composite key made of multiple columns).

3. **Foreign Key (FK):**
   - An attribute (or set of attributes) in a **child (referencing)** table whose values must match the Primary Key (or a `UNIQUE` key) in a **parent (referenced)** table (or be `NULL`).
   - Enforces **Referential Integrity** across tables (preventing orphan records).
   - Unlike a Primary Key, a Foreign Key **can contain duplicate values** (many loans by student `S101`), **can contain `NULL`** (unless declared `NOT NULL`), and a single table can have **multiple** Foreign Keys!

### Side-by-Side Comparison Table

| Property | Candidate Key | Primary Key | Foreign Key |
|---|---|---|---|
| **Purpose** | Any minimal unique row identifier | Main chosen row identifier | Links two tables (parent-child) |
| **Count per Table** | One or more | Exactly one (at most one) | Zero, one, or many |
| **Duplicates Allowed?** | No | No | **Yes** (unless also unique) |
| **`NULL` Allowed?** | At most one `NULL` (DBMS-dependent) | **Never (`NOT NULL`)** | **Yes** (unless declared `NOT NULL`) |
| **Integrity Rule** | Uniqueness + Minimality | **Entity Integrity** | **Referential Integrity** |

### Why This Works & Why Not

- **Why every Primary Key is a Candidate Key, but NOT vice versa:** The Primary Key is literally picked *from* the set of Candidate Keys. Any remaining Candidate Keys are called **Alternate Keys**.
- **Why Foreign Keys allow duplicates:** Relationships like "One Student borrows Many Books" (`1:N`) or "One Department employs Many Employees" (`1:N`) *require* the parent's Primary Key to repeat in the child table for every related record!
- **Why `Student_ID` is chosen as Primary Key over `Email`:** Emails can change if a student changes their name, whereas an assigned `Student_ID` is short, numeric, immutable, and fast to index.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Candidate Key** (emphasize **uniqueness + minimality**), **Primary Key** (chosen candidate key, **UNIQUE + NOT NULL**, max 1 per table), and **Foreign Key** (references parent PK, enforces **Referential Integrity**).
2. Draw two tiny sample tables (`STUDENT` and `BOOK_LOAN` or `DEPARTMENT` and `EMPLOYEE`) with an arrow showing the FK referencing the PK.
3. Add the crisp 4-row comparison table (`Count per table`, `Duplicates`, `NULLs`, `Integrity rule`).

### High-Yield Exam Traps
1. **Confusing Superkey with Candidate Key:** A Superkey can contain extra unnecessary columns (like `{Student_ID, Name}`); a **Candidate Key** MUST be **minimal** (no proper subset is unique).
2. **Claiming a Foreign Key Cannot Have Duplicates or `NULL`:** Wrong! Foreign keys routinely allow duplicates (for `1:N` relationships) and `NULL` values (for optional relationships, e.g., an unassigned employee).
3. **Thinking a Foreign Key MUST Always Point to a Primary Key:** Usually it references a Primary Key, though SQL also allows a Foreign Key to reference any `UNIQUE` (Candidate/Alternate) key in the parent table.
