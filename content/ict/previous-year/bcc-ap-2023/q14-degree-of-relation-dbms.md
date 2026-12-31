---
id: bcc-ap-2023-q14
title: "Degree of a Relation in DBMS (Columns/Attributes vs. ER Relationship Degree)"
track: ict
trackLabel: ICT & Computer
subject: database
subjectLabel: Database & SQL
topic: Relational Model Terminology
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 14
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. In the Relational Database Model, the Degree (arity) of a Relation (table) is the total number of ATTRIBUTES (columns) in that table.\n2. Contrast with Cardinality: Cardinality of a relation is the total number of TUPLES (rows) in that table.\n3. Watch the subtle wording distinction: Degree of a RELATION = number of columns in a table, whereas Degree of a RELATIONSHIP (in an ER diagram) = number of participating entity sets (unary = 1, binary = 2, ternary = 3)."
memoryHook: "Degree = Doors across the top (Columns/Attributes); Cardinality = Crowd standing in lines (Rows/Tuples) -- and in ER diagrams, degree of a Relationship counts how many Entities shake hands!"
tags:
  - degree-of-relation
  - cardinality
  - relational-model
  - er-diagram
  - dbms
  - database
  - bcc
  - written
---

## Problem Statement

What is the **degree of a relation** in **DBMS**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Counting Columns Across the Top of an Attendance Sheet:** Imagine a school teacher holding an attendance table titled `Students`. Across the top header row, there are `4` column headings: `Roll_No`, `Name`, `Department`, and `Phone`. Down the page, `60` students have written their details (one row per student).
- How wide is the sheet? **`4` columns** -- that fixed horizontal width of the table schema is its **Degree**. Even if `500` new students enroll tomorrow, the width stays `4`!
- How tall is the sheet? **`60` rows** -- that changing count of entries is its **Cardinality**.

*(Meanwhile, on the wall diagram mapping how departments connect to each other, if `Student` and `Course` connect via `Enrolls`, `2` groups participate in that link -- called the degree of that **relationship**.)*

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `4` fixed column headings across the top of the table | **Degree (Arity) of a Relation** = number of **attributes (columns)**. |
| `60` student rows down the page | **Cardinality of a Relation** = number of **tuples (rows)**. |
| Number of groups connected by one link on a wall chart | **Degree of a Relationship** (ER model: unary = 1, binary = 2, ternary = 3). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
In the **Relational Database Model**, the **degree** (also called **arity**) of a **relation (table)** is the **total number of attributes (columns)** present in that relation.

### Concrete Example
Consider the relation `Employee(Emp_ID, Name, Dept, Salary)`:

| `Emp_ID` | `Name` | `Dept` | `Salary` |
|---:|---|---|---:|
| `101` | Rahim | IT | `65000` |
| `102` | Nadia | HR | `58000` |
| `103` | Karim | IT | `72000` |

- **Degree of `Employee`** = **`4`** (there are 4 columns/attributes: `Emp_ID`, `Name`, `Dept`, `Salary`).
- **Cardinality of `Employee`** = **`3`** (there are 3 rows/tuples).

### Critical Distinction: Relation vs. Relationship

| Term | Context | Exact Definition |
|---|---|---|
| **Degree of a Relation** | Relational Model (Tables) | Total number of **attributes (columns)** in a table |
| **Cardinality of a Relation** | Relational Model (Tables) | Total number of **tuples (rows)** in a table |
| **Degree of a Relationship** | ER Diagram (Conceptual Model) | Total number of **entity sets** participating in a relationship (Unary = 1, Binary = 2, Ternary = 3) |

### Why This Works & Why Not
- **Why confusing "relation" and "relationship" loses marks in DBMS exams:** In relational theory (E. F. Codd), a **Relation** strictly means a **Table**, so its degree is the number of **columns (attributes)** -- a schema property that rarely changes. A **Relationship** belongs to ER modeling, where degree counts participating **entity types**. Stating the exact Relational Model definition first and adding a 1-line note on ER Relationships ensures 100% precision under every examiner!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Primary bold definition:** The **degree of a relation** is the **number of attributes (columns)** in a table (relation).
2. **1-line concrete example:** `Employee(Emp_ID, Name, Dept, Salary)` has degree `4`.
3. **1-line safety note:** Contrast briefly with **Cardinality** (number of rows/tuples) and **Degree of a Relationship** in ER modeling (number of participating entity sets).

### Common Exam Traps
- **Swapping Degree and Cardinality:** **Degree = Columns** (schema width); **Cardinality = Rows** (record count).
- **Answering only ER Relationship when asked "degree of relation":** Always lead with **number of attributes (columns) in a relation**!
