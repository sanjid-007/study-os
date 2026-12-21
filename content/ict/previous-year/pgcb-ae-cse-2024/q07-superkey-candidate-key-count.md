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
quickSummary: "1. In Employee(NID, Company_ID, Name, Mobile_Number), three single columns uniquely identify every employee: {NID}, {Company_ID}, and {Mobile_Number} (Name is non-unique) -> 3 Candidate Keys.\n2. Every subset of the 4 attributes containing at least one candidate key is a Superkey: using the complement formula 2^n - 2^(n-k) = 2^4 - 2^1 = 16 - 2 = 14 Superkeys.\n3. Inclusion-Exclusion confirms 14: (8 + 8 + 8) - (4 + 4 + 4) + 2 = 14 (only the empty set and {Name} fail to be superkeys)."
memoryHook: "Out of 16 possible pocket handfuls from 4 office items, only holding nothing or holding just your non-unique Name sticker fails the scanner -- leaving 16 - 2 = 14 Superkeys and 3 solo Candidate Keys!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Four Items in Every Worker's Pocket.**
Imagine a corporate tower where every employee carries four everyday items: a **National Identity Card**, a **Company Entry Badge**, a **Registered Mobile Phone Number**, and a **Printed Name Sticker**. No two workers share the same Identity Card, Entry Badge, or Mobile Phone Number. However, several workers share the exact same Name Sticker -- five people in the building are named "Karim."

**Scene 2: Finding the Smallest Solo Passes.**
The lobby scanner must pinpoint *one exact person*. Flash just your National Identity Card, and the gate opens. Same for just your Entry Badge, or just your Mobile Phone Number. Each works alone with zero extras -- giving exactly **3 minimal solo passes**. Showing only your Name Sticker fails, because five Karims exist.

**Scene 3: Counting Every Winning Handful.**
Now suppose the scanner accepts *any* handful drawn from your four items -- even redundant bundles like holding up your Entry Badge *plus* your Name Sticker, or all four items together! How many different handfuls out of four items open the gate?

**Scene 4: Why Naive Addition Fails -- and the Clean Subtraction Shortcut.**
A newcomer tries adding straight across: *"8 bundles include the Identity Card, 8 include the Badge, and 8 include the Phone Number, so 8 + 8 + 8 = 24!"* Impossible -- four items only have **16** total bundles! Bundles holding two or three passes were counted repeatedly. Instead, ask which handfuls *fail* to identify you: only holding **nothing at all**, or holding **only the Name Sticker** -- just **2** failing handfuls! Subtract 2 from 16, and you instantly get **14 winning handfuls**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Four everyday items in a worker's pocket | **Relation Schema Attributes ($n = 4$):** `NID`, `Company_ID`, `Name`, `Mobile_Number` |
| Identity Card, Company Badge, and Mobile Phone Number (each uniquely identifies 1 worker) | **Single-Attribute Candidate Keys ($k = 3$):** `{NID}`, `{Company_ID}`, `{Mobile_Number}` -- minimal sets with no redundant attributes |
| Printed Name Sticker shared by five Karims | **Non-Key (Non-Prime) Attribute:** `Name`, which cannot uniquely determine a tuple on its own |
| Any handful that opens the scanner (even with extra redundant items) | **Superkey:** Any subset of attributes containing at least one Candidate Key |
| Holding nothing or holding only the Name Sticker (`2` failing handfuls) | **Non-Superkey Subsets ($2^{n-k} = 2^1 = 2$):** $\emptyset$ and `{Name}` |
| Subtracting failing handfuls from all 16 bundles ($16 - 2 = 14$) | **Complement Counting Formula ($2^n - 2^{n-k}$):** Exact superkey count for $k$ disjoint single-attribute candidate keys |
| Picking one solo pass as the official office default | **Primary Key vs. Alternate Keys:** Choosing 1 Candidate Key (e.g., `Company_ID`) as Primary Key leaves the other 2 as Alternate Keys |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Key Definitions

- **Superkey:** A set of one or more attributes $S \subseteq R$ that uniquely identifies every tuple (row) in relation $R$ (i.e., $S \to R$).
- **Candidate Key:** A **minimal superkey** -- a superkey $K$ such that no proper subset of $K$ is also a superkey (removing any attribute destroys uniqueness).
- **Primary Key:** One Candidate Key chosen by the database designer to serve as the main tuple identifier (cannot contain `NULL`). The remaining Candidate Keys are called **Alternate Keys**.

### Part 1: Finding the Candidate Keys

Examine all $n = 4$ attributes of **`Employee(NID, Company_ID, Name, Mobile_Number)`**:
1. **`NID`:** Nationally unique per person $\implies$ `{NID}` uniquely identifies each row.
2. **`Company_ID`:** Unique employee identifier within the organization $\implies$ `{Company_ID}` uniquely identifies each row.
3. **`Mobile_Number`:** Explicitly assumed unique per employee $\implies$ `{Mobile_Number}` uniquely identifies each row.
4. **`Name`:** Not unique (multiple employees may share a name) $\implies$ `{Name}` is NOT a superkey.

Since `{NID}`, `{Company_ID}`, and `{Mobile_Number}` each contain only 1 attribute, none has a non-empty proper subset, so all three are strictly minimal.

- **Number of Candidate Keys:** **`3`**
- **All Candidate Keys:** `{NID}`, `{Company_ID}`, `{Mobile_Number}`
- **Two Examples of Candidate Keys:** **`{NID}`** and **`{Company_ID}`** *(or `{Mobile_Number}`)*.

### Part 2: Exact Superkey Count (Two Independent Proofs)

A subset $S \subseteq \{\text{NID}, \text{Company\_ID}, \text{Name}, \text{Mobile\_Number}\}$ is a **Superkey** if and only if $S$ contains **at least one** of `{NID}`, `{Company_ID}`, or `{Mobile_Number}`.

#### Proof 1: Complement Counting (Fastest Method)

- Total subsets of $n = 4$ attributes:
  $$2^4 = 16$$
- Subsets containing **NONE** of the $k = 3$ single-attribute candidate keys can choose only from the remaining $n - k = 1$ attribute (`Name`):
  - $\emptyset$ (empty set)
  - `{"Name"}`
  - Count of non-superkeys $= 2^{4-3} = 2^1 = 2$.
- Subtract non-superkeys from total subsets:

$$\text{Total Superkeys} = 2^n - 2^{n-k} = 2^4 - 2^1 = 16 - 2 = \mathbf{14}$$

#### Proof 2: Principle of Inclusion-Exclusion (Cross-Check)

Let $N$ = subsets containing `NID`, $C$ = subsets containing `Company_ID`, and $M$ = subsets containing `Mobile_Number`:
- Singles: $|N| = |C| = |M| = 2^{4-1} = 8$
- Pairwise intersections: $|N \cap C| = |C \cap M| = |N \cap M| = 2^{4-2} = 4$
- Triple intersection: $|N \cap C \cap M| = 2^{4-3} = 2$

$$|N \cup C \cup M| = (8 + 8 + 8) - (4 + 4 + 4) + 2 = 24 - 12 + 2 = \mathbf{14}$$

### Complete Enumeration of All 14 Superkeys

| Subset Size | Superkeys | Count |
|---|---|---|
| **1 attribute** *(Candidate Keys)* | `{NID}`, `{Company_ID}`, `{Mobile_Number}` | `3` |
| **2 attributes** | `{NID, Company_ID}`, `{NID, Name}`, `{NID, Mobile_Number}`, `{Company_ID, Name}`, `{Company_ID, Mobile_Number}`, `{Mobile_Number, Name}` | `6` |
| **3 attributes** | `{NID, Company_ID, Name}`, `{NID, Company_ID, Mobile_Number}`, `{NID, Name, Mobile_Number}`, `{Company_ID, Name, Mobile_Number}` | `4` |
| **4 attributes** | `{NID, Company_ID, Name, Mobile_Number}` | `1` |
| **Total Superkeys** | *(Excluded non-superkeys: $\emptyset$ and `{Name}` = 2)* | **`14`** |

### Why This Works & Why Not

- **Why naive addition (`8 + 8 + 8 = 24`) fails:** Adding $2^{n-1}$ for each candidate key independently counts every 2-key subset twice (e.g., `{NID, Company_ID}`) and every 3-key subset three times (e.g., `{NID, Company_ID, Mobile_Number}`), producing an impossible answer larger than the total number of subsets ($16$)!
- **Why `{NID, Name}` is a Superkey but NOT a Candidate Key:** `{NID, Name}` uniquely identifies every employee (because `NID` alone already does), so it qualifies as a Superkey -- yet it fails **minimality** because dropping `Name` leaves `{NID}`, which is still a superkey.
- **When does the shortcut $2^n - 2^{n-k}$ apply?** It applies cleanly whenever all $k$ candidate keys are **single-attribute (size 1)** keys. If a table has **composite** candidate keys (like `{A, B}` and `{B, C}`), you MUST use **Inclusion-Exclusion** instead of $2^n - 2^{n-k}$!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **State the uniqueness basis in 1 sentence:** `NID`, `Company_ID`, and `Mobile_Number` are each unique per employee; `Name` is non-unique.
2. **Answer Part 1 explicitly:** Number of Candidate Keys = **`3`** (`{NID}`, `{Company_ID}`, `{Mobile_Number}`) and clearly circle two examples (e.g., `{NID}` and `{Company_ID}`).
3. **Answer Part 2 with BOTH the Complement proof ($2^4 - 2^1 = 14$) AND the Inclusion-Exclusion cross-check ($24 - 12 + 2 = 14$)**, plus the quick 4-row enumeration table if time permits.

### High-Yield Exam Traps
1. **Double-Counting Trap (`8 + 8 + 8 = 24`):** Always sanity-check that your superkey count is strictly **less than $2^n$** (here $< 16$, because at least $\emptyset$ is never a superkey!).
2. **Variant Assumption Trap:** If a modified exam prompt says *only* `NID` and `Company_ID` are unique (treating `Mobile_Number` as shared/optional), the same formula immediately gives $2^4 - 2^{4-2} = 16 - 4 = 12$ superkeys -- always read the uniqueness wording carefully!
3. **Key Hierarchy Mix-Up:** Remember the strict containment chain: **Primary Key $\in$ Candidate Keys $\subseteq$ Superkeys**, and **Number of Alternate Keys = (Candidate Keys) $-$ 1** (here $3 - 1 = 2$).
