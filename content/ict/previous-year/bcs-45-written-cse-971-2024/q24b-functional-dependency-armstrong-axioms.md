---
id: bcs45-cse-q24b
title: Functional Dependency & Armstrong's Axioms (Primary + Secondary Rules)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Relational Database Design & Normalization
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 25
hasErrata: false
inMistakeVault: false
quickSummary: "1. Functional Dependency (X -> Y) means knowing attribute(s) X uniquely determines attribute(s) Y (if two rows share the same X, they MUST share the same Y); X is the Determinant and Y is the Dependent.\n2. Armstrong's 3 Primary Axioms (Sound & Complete): Reflexivity (Y subset X => X -> Y), Augmentation (X -> Y => XZ -> YZ), Transitivity (X -> Y and Y -> Z => X -> Z).\n3. Three Secondary (Derived) Rules: Union (X -> Y, X -> Z => X -> YZ), Decomposition (X -> YZ => X -> Y, X -> Z), Pseudotransitivity (X -> Y, WY -> Z => WX -> Z)."
memoryHook: "RAT are the 3 primary Armstrong axioms (Reflexivity, Augmentation, Transitivity); UDP are the 3 derived rules (Union, Decomposition, Pseudotransitivity) -- together they are Sound and Complete."
version: 1
tags:
  - dbms
  - functional-dependency
  - armstrong-axioms
  - normalization
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define **functional dependency**. Write **Armstrong's axioms** property of it.

## Real-Life Story Analogy (Zero Prerequisites)

Think of Bangladesh's **National ID (NID)** registry table:

- If I hand you someone's `NID_Number`, you can look up their **exact** `Full_Name` and `Date_of_Birth` -- two rows with the same `NID_Number` can **never** disagree on `Date_of_Birth`. We write this rule as:
  $$\text{NID\_Number} \rightarrow \text{Full\_Name, Date\_of\_Birth}$$
- Going backwards does **NOT** work: two completely different citizens can share the name `Rahim Uddin`, so `Full_Name` does NOT functionally determine `NID_Number`.
- Now think of **Armstrong's Axioms** as the **6 legal grammar rules of detective logic**: starting from a few given clues (`NID -> Roll`, `Roll -> Dept`), Armstrong's axioms let you safely deduce *every* hidden dependency (`NID -> Dept`) without ever guessing a false one!

## Part 1: Functional Dependency (FD)

### Formal Definition

Let $R$ be a relational schema and let $X, Y \subseteq R$ be subsets of attributes. A **Functional Dependency**, denoted **$X \rightarrow Y$** (read as *"$X$ functionally determines $Y$"* or *"$Y$ is functionally dependent on $X$"*), holds on relation $R$ if and only if for **every** pair of tuples $t_1, t_2 \in R$:

$$t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$$

- **$X$ (Left-Hand Side):** Called the **Determinant**.
- **$Y$ (Right-Hand Side):** Called the **Dependent**.

```text
   X  -------------->  Y
(Determinant)      (Dependent)
Example: Student_ID -> Student_Name, Department
```

### Trivial vs. Non-Trivial FD
- **Trivial FD:** $X \rightarrow Y$ where $Y \subseteq X$ (always holds in every table, e.g., `{Student_ID, Name} -> Name`).
- **Non-Trivial FD:** $X \rightarrow Y$ where $Y \not\subseteq X$ (captures real business rules, e.g., `Student_ID -> Department`).

## Part 2: Armstrong's Axioms (Inference Rules)

Proposed by **William W. Armstrong (1974)**, these inference rules compute the **closure** $F^+$ (the complete set of all functional dependencies logically implied by a given set $F$).

### A. Three Primary (Fundamental) Axioms -- Remember **"R-A-T"**

1. **Reflexivity Rule (IR1):**
   - *Statement:* If $Y \subseteq X$, then $X \rightarrow Y$.
   - *Meaning:* Any set of attributes always determines any subset of itself (generates trivial FDs).
   - *Example:* `{Student_ID, Dept} -> Student_ID`.

2. **Augmentation Rule (IR2):**
   - *Statement:* If $X \rightarrow Y$, then $XZ \rightarrow YZ$ for any attribute set $Z$.
   - *Meaning:* Adding the same attribute(s) $Z$ to both sides preserves the dependency.
   - *Example:* Since `Student_ID -> Name`, adding `Dept` to both sides gives `{Student_ID, Dept} -> {Name, Dept}`.

3. **Transitivity Rule (IR3):**
   - *Statement:* If $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$.
   - *Meaning:* Dependencies chain together like stepping stones.
   - *Example:* If `Student_ID -> Dept_ID` and `Dept_ID -> Dept_Head`, then `Student_ID -> Dept_Head`.

### B. Three Secondary (Derived) Rules -- Remember **"U-D-P"**

These three rules are not strictly independent -- each can be **proven from R-A-T** -- and are hugely useful in normalization proofs and exams:

4. **Union / Additivity Rule:**
   - *Statement:* If $X \rightarrow Y$ and $X \rightarrow Z$, then $X \rightarrow YZ$.
   - *2-Line Proof:* Augment $X \rightarrow Y$ with $X$ to get $X \rightarrow XY$; augment $X \rightarrow Z$ with $Y$ to get $XY \rightarrow YZ$; apply Transitivity to get $X \rightarrow YZ$.

5. **Decomposition / Projectivity Rule:**
   - *Statement:* If $X \rightarrow YZ$, then $X \rightarrow Y$ and $X \rightarrow Z$.
   - *2-Line Proof:* By Reflexivity, $YZ \rightarrow Y$ and $YZ \rightarrow Z$; apply Transitivity with $X \rightarrow YZ$ to get $X \rightarrow Y$ and $X \rightarrow Z$.

6. **Pseudotransitivity Rule:**
   - *Statement:* If $X \rightarrow Y$ and $WY \rightarrow Z$, then $WX \rightarrow Z$.
   - *2-Line Proof:* Augment $X \rightarrow Y$ with $W$ to get $WX \rightarrow WY$; apply Transitivity with $WY \rightarrow Z$ to get $WX \rightarrow Z$.

### Two Mathematical Properties of Armstrong's Axioms
- **Soundness:** Every dependency derived by Armstrong's axioms is guaranteed to be **true** (never produces an invalid FD).
- **Completeness:** Repeated application of the 3 primary axioms can generate **every** valid functional dependency in the closure $F^+$ (nothing true is ever missed).

## Worked Quick Example (Finding Closure $A^+$)

Suppose relation $R(A, B, C, D)$ has FDs $F = \{A \rightarrow B,\; B \rightarrow C,\; AC \rightarrow D\}$. Let's prove $A \rightarrow D$ using Armstrong's axioms:

1. $A \rightarrow B$ and $B \rightarrow C$ $\implies$ **$A \rightarrow C$** *(Transitivity)*
2. $A \rightarrow A$ *(Reflexivity)* and $A \rightarrow C$ $\implies$ **$A \rightarrow AC$** *(Union)*
3. $A \rightarrow AC$ and $AC \rightarrow D$ $\implies$ **$A \rightarrow D$** *(Transitivity)*

Thus $A^+ = \{A, B, C, D\}$, proving **$A$ is a Candidate Key** of $R$!

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Define FD with both plain-English meaning and the tuple condition $t_1[X] = t_2[X] \Rightarrow t_1[Y] = t_2[Y]$, labeling **Determinant ($X$)** and **Dependent ($Y$)**, (2) list all **3 Primary Axioms (R-A-T)** with formal notation + examples, (3) add the **3 Secondary Rules (U-D-P)** and mention **Soundness & Completeness** for guaranteed full marks.
- **MCQ Trap 1 (LHS Decomposition Is INVALID!):** From $X \rightarrow YZ$ you **CAN** split the right-hand side ($X \rightarrow Y$ and $X \rightarrow Z$), **BUT** from $XY \rightarrow Z$ you **CANNOT** split the left-hand side into $X \rightarrow Z$ and $Y \rightarrow Z$! (Example: `{Course, Semester} -> Instructor` does NOT mean `Course -> Instructor`.)
- **MCQ Trap 2 (Minimum Complete Set):** Only the **3 primary axioms (Reflexivity, Augmentation, Transitivity)** are needed for **Soundness and Completeness**; Union, Decomposition, and Pseudotransitivity are derived conveniences.
- **MCQ Trap 3 (Checking FD From Sample Rows):** A sample table instance can **disprove** an FD (by showing two rows with same $X$ and different $Y$), but it can **never prove** an FD holds in general -- FDs come from schema semantics!
