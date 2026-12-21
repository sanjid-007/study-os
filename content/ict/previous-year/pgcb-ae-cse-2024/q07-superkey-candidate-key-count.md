---
id: pgcb-2024-q7
title: Counting Superkeys & Candidate Keys for Employee(NID, Company_ID, Name, Mobile_Number)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Relational Keys & Superkey Counting
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: true
quickSummary: "In Employee(NID, Company_ID, Name, Mobile_Number), three individual attributes uniquely identify every employee: {NID}, {Company_ID}, and {Mobile_Number} (Name is NOT unique) -> 3 Candidate Keys.\nEvery subset of the 4 attributes containing at least one candidate key is a Superkey: Total subsets (2^4 = 16) minus non-superkeys using only {Name} (2^1 = 2: empty set and {Name}) = 14 Superkeys!"
memoryHook: "With n total columns and k disjoint single-column candidate keys, Superkeys = 2^n - 2^(n-k): here 2^4 - 2^(4-3) = 16 - 2 = 14 superkeys and 3 candidate keys!"
version: 1
tags:
  - superkey
  - candidate-key
  - primary-key
  - inclusion-exclusion
  - dbms
  - pgcb
  - buet
  - written
---

## Problem Statement

Consider the relational table **`Employee(NID, Company_ID, Name, Mobile_Number)`**. Assume every employee record has a unique `Mobile_Number` (in addition to unique `NID` and `Company_ID`).
1. Find the **number of Candidate Keys** and give **two examples** of Candidate Keys.
2. Find the **exact number of Superkeys** for this table.

## Real-Life Story Analogy

Suppose a high-security office gives every employee **three unique VIP passcards** (`NID`, `Company_ID`, and `Mobile_Number`) plus a plain paper nametag (`Name` -- multiple Rahims work here, so `Name` alone CANNOT identify who you are!).
- **Candidate Key:** The **smallest** single passcard (or minimal card combo) that unlocks the gate without any extra useless cards. Here, any ONE of `{NID}`, `{Company_ID}`, or `{Mobile_Number}` opens the gate cleanly $\Rightarrow$ **3 Candidate Keys**!
- **Superkey:** **ANY** handful of cards from your pocket that opens the gate (even if you wave extra redundant items like `{NID, Name}` or all four cards together!).
- How many possible handfuls from `4` items open the gate? Total possible handfuls = $2^4 = 16$. Which handfuls FAIL to open the gate? Only holding **nothing (`{}`)** or holding **only your nametag (`{Name}`)** -- just `2` failing subsets! So **`16 - 2 = 14`** handfuls open the gate (**14 Superkeys**)!

## Step 1: Identify Candidate Keys (`3` Candidate Keys)

Analyze uniqueness of all $n = 4$ attributes:
- **`NID`:** Nationally unique per individual $\Rightarrow$ uniquely identifies every row.
- **`Company_ID`:** Unique employee ID assigned by the company $\Rightarrow$ uniquely identifies every row.
- **`Mobile_Number`:** Explicitly given as unique for every record $\Rightarrow$ uniquely identifies every row.
- **`Name`:** Not unique (two employees can share the same name).

Because each of `{NID}`, `{Company_ID}`, and `{Mobile_Number}` is already a single attribute (1-column minimal set -- no proper subset can identify a tuple), the **Candidate Keys** are:

1. `{NID}`
2. `{Company_ID}`
3. `{Mobile_Number}`

- **Total Number of Candidate Keys = `3`**
- **Examples of two Candidate Keys:** `{NID}` and `{Company_ID}` *(or `{Mobile_Number}`)*.
- *(One of these -- typically `Company_ID` -- is chosen by the DBA as the **Primary Key**, leaving the other two as **Alternate Keys**.)*

## Step 2: Count Total Superkeys (`14` Superkeys)

A subset $S \subseteq \{\text{NID}, \text{Company\_ID}, \text{Name}, \text{Mobile\_Number}\}$ is a **Superkey** if and only if $S$ contains **at least one** Candidate Key.

### Method 1: Complement Counting Shortcut (Fastest & Cleanest!)

- Total subsets of $n = 4$ attributes: $2^4 = 16$.
- Subsets containing **NONE** of the $k = 3$ single-attribute candidate keys can ONLY pick from the remaining $n - k = 1$ non-key attribute (`{Name}`):
  - $\emptyset$ (empty set)
  - `{"Name"}`
  - Count of non-superkeys = $2^{4 - 3} = 2^1 = 2$.
- Therefore:

$$\text{Number of Superkeys} = 2^n - 2^{n-k} = 2^4 - 2^1 = 16 - 2 = \mathbf{14}$$

### Method 2: Inclusion-Exclusion Principle Verification

Let $N$ = subsets containing `NID`, $C$ = containing `Company_ID`, $M$ = containing `Mobile_Number`:
- $|N| = |C| = |M| = 2^3 = 8$
- $|N \cap C| = |C \cap M| = |N \cap M| = 2^2 = 4$
- $|N \cap C \cap M| = 2^1 = 2$

$$|N \cup C \cup M| = (8 + 8 + 8) - (4 + 4 + 4) + 2 = 24 - 12 + 2 = \mathbf{14}$$

### Complete Enumeration of All 14 Superkeys

| Size | Superkeys | Count |
|---|---|---|
| **1 attribute** *(Candidate Keys)* | `{NID}`, `{Company_ID}`, `{Mobile_Number}` | `3` |
| **2 attributes** | `{NID, Company_ID}`, `{NID, Name}`, `{NID, Mobile_Number}`, `{Company_ID, Name}`, `{Company_ID, Mobile_Number}`, `{Mobile_Number, Name}` | `6` |
| **3 attributes** | `{NID, Company_ID, Name}`, `{NID, Company_ID, Mobile_Number}`, `{NID, Name, Mobile_Number}`, `{Company_ID, Name, Mobile_Number}` | `4` |
| **4 attributes** | `{NID, Company_ID, Name, Mobile_Number}` | `1` |
| **Total** | | **`14`** |

## Written Exam Angle

- Always state your uniqueness assumptions explicitly in 1 line (*"`NID`, `Company_ID`, and `Mobile_Number` are each unique; `Name` is non-unique"*), list the **3 Candidate Keys**, and show the exact formula **$2^4 - 2^1 = 14$** (plus the Inclusion-Exclusion cross-check!).
- Note cleanly: if an exam ever states only **2** attributes are unique (e.g., `Company_ID` and `Mobile_Number`), the exact same formula gives $2^4 - 2^{4-2} = 16 - 4 = 12$ superkeys.

## Exam-Ready MCQ Traps

1. **Double-Counting Trap (`8 + 8 + 8 = 24`):** NEVER simply add $2^3 + 2^3 + 2^3 = 24$ (that exceeds the total `16` subsets!). Subsets containing two or three candidate keys get double/triple-counted -- ALWAYS use complement ($2^n - 2^{n-k}$) or Inclusion-Exclusion!
2. **Candidate Key vs. Primary Key:** Every **Primary Key** is a **Candidate Key**, and every **Candidate Key** is a **Minimal Superkey** (`Primary Key subset of Candidate Keys subset of Superkeys`).
3. **Alternate Keys Count:** With `3` Candidate Keys and `1` chosen as Primary Key, there are **`3 - 1 = 2` Alternate Keys**.
