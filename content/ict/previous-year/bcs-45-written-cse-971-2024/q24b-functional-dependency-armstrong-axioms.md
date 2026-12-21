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
quickSummary: "1. Functional Dependency (X -> Y) means knowing attribute(s) X uniquely determines attribute(s) Y (if two rows agree on X, they MUST agree on Y); X is the Determinant and Y is the Dependent.\n2. Armstrong's 3 Primary Axioms (Sound & Complete): Reflexivity (Y subset X => X -> Y), Augmentation (X -> Y => XZ -> YZ), Transitivity (X -> Y and Y -> Z => X -> Z).\n3. Three Secondary (Derived) Rules: Union (X -> Y, X -> Z => X -> YZ), Decomposition (X -> YZ => X -> Y, X -> Z), Pseudotransitivity (X -> Y, WY -> Z => WX -> Z)."
memoryHook: "In a university register, Roll Number locks down Name one-way; RAT (Reflexivity, Augmentation, Transitivity) are the 3 primary detective rules and UDP (Union, Decomposition, Pseudotransitivity) are the 3 derived shortcuts -- Sound (no lies) and Complete (no missed truths)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine walking into a university registrar's office and opening a massive paper ledger listing every enrolled student, with five columns on every row: **Student Roll Number**, **Full Name**, **Date of Birth**, **Department Code**, and **Department Chairperson**.

**Scene 1 -- The One-Way Lock-Down Rule:**
Look carefully at how those columns behave in real life. Suppose the registrar guarantees that every student gets a **unique Student Roll Number**. That creates an ironclad **one-way lock-down rule**: if I cover up everything on two rows except the Roll Number, and both rows show Roll Number `2024-105`, you know **without even peeking** that both rows MUST also show the exact same **Full Name**, the exact same **Date of Birth**, and the exact same **Department Code**! Knowing the Roll Number completely pins down the Name.

Now try running that arrow **backward** -- does knowing a student's **Full Name** pin down their **Student Roll Number**? **No!** Two completely different students on campus can both be named *"Rahim Uddin"*, with two different roll numbers and two different birthdays. So a lock-down rule is strictly directional: *left pins down right*, not automatically the other way around!

**Scene 2 -- The Detective's Three Golden Deduction Rules:**
Now suppose the registrar hands an auditor only a short starter list of obvious campus rules written on an index card:
- *"Roll Number pins down Department Code."*
- *"Department Code pins down Department Chairperson."*

Wait -- dozens of *other* hidden guarantees are silently true because of those two rules! How can our auditor uncover **every single hidden guarantee** using pure airtight logic, without ever accidentally inventing a false rule? Remarkably, an auditor needs **ONLY THREE simple foundation rules**:
1. **The "Inside-the-Bundle" Rule:** If someone hands you a folder containing `{Roll Number, Full Name}`, obviously you already know the `Full Name` sitting right inside that very folder! A bigger bundle always pins down any smaller part inside itself.
2. **The "Add-the-Same-Tag-to-Both-Sides" Rule:** If `Roll Number` pins down `Full Name`, then tacking the exact same extra detail (say `Semester`) onto *both* sides stays 100% true: `{Roll Number, Semester}` pins down `{Full Name, Semester}`.
3. **The "Stepping-Stone Chain" Rule:** If `Roll Number` pins down `Department Code`, and `Department Code` pins down `Department Chairperson`, then you can leap straight across the stepping stone: `Roll Number` directly pins down `Department Chairperson`!

**Scene 3 -- Three Handy Shortcuts (and One Classic Detective Blunder):**
Using just those three foundation rules, our auditor immediately builds three convenient everyday shortcuts:
- **Combining:** If one clue (`Roll Number`) pins down `Full Name` AND also pins down `Department Code`, bundle them together -- `Roll Number` pins down `{Full Name, Department Code}`.
- **Splitting the Right Side:** Conversely, if `Roll Number` pins down the bundle `{Full Name, Department Code}`, you can safely pull the right side apart -- `Roll Number` pins down `Full Name` alone, and `Roll Number` pins down `Department Code` alone.
- **Swapping Inside a Bigger Clue:** If `Roll Number` pins down `Department Code`, and `{Campus, Department Code}` together pin down `Building Floor`, you can substitute `Roll Number` in place of `Department Code` to deduce that `{Campus, Roll Number}` pins down `Building Floor`.

**Watch out for the fatal detective blunder!** While you CAN split the **right side** apart, you can **NEVER split the left side apart**! Suppose `{Course, Semester}` together pin down the `Teacher` (because `Math-101` in `Spring` is taught by one specific teacher). Splitting the left side to claim "`Course` alone pins down `Teacher`" is **false**, because different teachers teach `Math-101` in Spring vs. Fall!

Finally, our three foundation rules carry two magical courtroom guarantees: they **never produce a single lie** (everything deduced is genuinely true), and applying them repeatedly **never misses a single hidden truth** (every logically implied guarantee can eventually be found!).

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Roll Number uniquely pinning down Full Name across every row | **Functional Dependency ($X \rightarrow Y$)** -- $t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$ |
| Left-hand clue (`Roll Number`) vs. pinned-down right side (`Name`) | **Determinant ($X$)** and **Dependent ($Y$)** |
| Finding every hidden rule implied by the starter index card | **Closure of FDs ($F^+$)** -- complete set of all FDs logically implied by $F$ |
| "Inside-the-Bundle" Rule | **Reflexivity Axiom (IR1):** If $Y \subseteq X$, then $X \rightarrow Y$ (generates **Trivial FDs**) |
| "Add-the-Same-Tag-to-Both-Sides" Rule | **Augmentation Axiom (IR2):** If $X \rightarrow Y$, then $XZ \rightarrow YZ$ |
| "Stepping-Stone Chain" Rule | **Transitivity Axiom (IR3):** If $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$ |
| Combining, Splitting Right Side, and Swapping Inside a Clue | **3 Secondary (Derived) Rules:** **Union**, **Decomposition**, and **Pseudotransitivity** |
| "Never produces a lie" & "Never misses any hidden truth" | **Soundness** and **Completeness** of Armstrong's 3 primary axioms |
| Illegal splitting of `{Course, Semester} -> Teacher` into `Course -> Teacher` | **Invalid LHS Decomposition** -- right side decomposes legally, left side NEVER does |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Formal Definition of Functional Dependency (FD)

Let $R$ be a relational schema and let $X, Y \subseteq R$ be subsets of attributes. A **Functional Dependency**, denoted **$X \rightarrow Y$** (*"$X$ functionally determines $Y$"* or *"$Y$ is functionally dependent on $X$"*), holds on relation schema $R$ if and only if in **every legal relation instance** $r(R)$, for **all pairs of tuples** $t_1, t_2 \in r$:

$$t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$$

```text
     X   ----------------->   Y
(Determinant)            (Dependent)
Example: Student_Roll -> Student_Name, Dept_Code
```

**Types of Functional Dependencies:**
- **Trivial FD:** $X \rightarrow Y$ where $Y \subseteq X$ (always holds universally, e.g., `{Roll, Name} -> Name`).
- **Non-Trivial FD:** $X \rightarrow Y$ where $Y \not\subseteq X$ (captures real domain constraints, e.g., `Roll -> Dept_Code`).
- **Completely Non-Trivial FD:** $X \rightarrow Y$ where $X \cap Y = \emptyset$.

### Part B: Armstrong's Axioms (Inference Rules)

Let $F$ be a given set of functional dependencies on schema $R$. The set of all FDs logically implied by $F$ is its **closure $F^+$**. **Armstrong's Axioms** provide the exact inference mechanism to derive $F^+$.

#### 1. Three Primary (Fundamental) Axioms -- Mnemonic: **"R-A-T"**

1. **Reflexivity Rule (IR1):**
   - *Rule:* If $Y \subseteq X$, then $X \rightarrow Y$.
   - *Example:* `{Roll, Dept} -> Roll`.
2. **Augmentation Rule (IR2):**
   - *Rule:* If $X \rightarrow Y$, then $XZ \rightarrow YZ$ for any attribute set $Z \subseteq R$.
   - *Example:* From `Roll -> Name`, augmenting with `Dept` yields `{Roll, Dept} -> {Name, Dept}`.
3. **Transitivity Rule (IR3):**
   - *Rule:* If $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$.
   - *Example:* From `Roll -> Dept_Code` and `Dept_Code -> Dept_Head`, we deduce `Roll -> Dept_Head`.

#### 2. Three Secondary (Derived) Rules -- Mnemonic: **"U-D-P"**

Each secondary rule is formally **provable from the 3 primary axioms (R-A-T)**:

4. **Union (Additivity) Rule:**
   - *Rule:* If $X \rightarrow Y$ and $X \rightarrow Z$, then $X \rightarrow YZ$.
   - *Formal Proof:*
     1. $X \rightarrow Y$ (given) $\implies X \rightarrow XY$ *(Augmentation with $X$, noting $XX = X$)*.
     2. $X \rightarrow Z$ (given) $\implies XY \rightarrow YZ$ *(Augmentation with $Y$)*.
     3. $X \rightarrow XY$ and $XY \rightarrow YZ \implies X \rightarrow YZ$ *(Transitivity)*.
5. **Decomposition (Projectivity) Rule:**
   - *Rule:* If $X \rightarrow YZ$, then $X \rightarrow Y$ and $X \rightarrow Z$.
   - *Formal Proof:*
     1. $YZ \rightarrow Y$ and $YZ \rightarrow Z$ *(Reflexivity, since $Y \subseteq YZ$ and $Z \subseteq YZ$)*.
     2. Combine with given $X \rightarrow YZ$ via *Transitivity* $\implies X \rightarrow Y$ and $X \rightarrow Z$.
6. **Pseudotransitivity Rule:**
   - *Rule:* If $X \rightarrow Y$ and $WY \rightarrow Z$, then $WX \rightarrow Z$.
   - *Formal Proof:*
     1. $X \rightarrow Y$ (given) $\implies WX \rightarrow WY$ *(Augmentation with $W$)*.
     2. $WX \rightarrow WY$ and $WY \rightarrow Z \implies WX \rightarrow Z$ *(Transitivity)*.

#### 3. Two Fundamental Properties of Armstrong's Axioms

- **Soundness:** Every FD generated by applying Armstrong's axioms is guaranteed to hold in every legal instance of $R$ satisfying $F$ (never derives a false FD).
- **Completeness:** Repeated application of just the **3 primary axioms (R-A-T)** is guaranteed to generate **every** FD belonging to $F^+$ (nothing valid is ever missed).

### Worked Proof Walkthrough (Candidate Key & Closure Check)

Given relation $R(A, B, C, D, E)$ and FD set $F = \{A \rightarrow B,\; B \rightarrow C,\; AC \rightarrow D,\; D \rightarrow E\}$, prove $A \rightarrow E$ and find $A^+$:

| Step | Derived FD | Exact Axiom / Rule Applied |
|---|---|---|
| 1 | $A \rightarrow C$ | **Transitivity** on $A \rightarrow B$ and $B \rightarrow C$ |
| 2 | $A \rightarrow A$ | **Reflexivity** ($A \subseteq A$) |
| 3 | $A \rightarrow AC$ | **Union** on $A \rightarrow A$ and $A \rightarrow C$ |
| 4 | $A \rightarrow D$ | **Transitivity** on $A \rightarrow AC$ and $AC \rightarrow D$ |
| 5 | $A \rightarrow E$ | **Transitivity** on $A \rightarrow D$ and $D \rightarrow E$ |
| 6 | $A \rightarrow ABCDE$ | **Union** across steps -> $A^+ = \{A, B, C, D, E\}$ |

Since $A^+$ covers all attributes of $R$ (and no proper subset of $A$ is non-empty), **$A$ is a Candidate Key** of $R$!

### Why This Works & Why Not Other Approaches

- **Why Formal FDs & Armstrong's Axioms Are Essential in DBMS:**
  - Without formal FDs, designers blindly split tables by guesswork, causing **Update, Insertion, and Deletion Anomalies** or **lossy joins** (creating bogus rows when tables are rejoined!).
  - FDs are the mathematical foundation of **Candidate Key discovery**, **Canonical Cover (Minimal Cover)** simplification, **Lossless-Join Decomposition**, **Dependency Preservation**, and **Normalization (2NF, 3NF, BCNF)**.
- **Why NOT Infer FDs From a Sample Data Table Alone:**
  - Looking at 10 sample student rows where every student happens to have a unique name might trick you into thinking `Name -> Roll`, which explodes the moment a second `"Rahim"` enrolls! A sample instance can **disprove** a false FD (by showing a counterexample row pair), **never prove** a schema-wide FD -- FDs always come from real-world business semantics.
- **Why Computing $A^+$ Beats Computing Full $F^+$:**
  - Full closure $F^+$ can grow **exponentially** ($O(2^n)$ dependencies!), whereas testing whether a specific FD $X \rightarrow Y$ belongs to $F^+$ only requires computing the **attribute closure $X^+$** in fast polynomial time ($O(|F| \cdot |R|)$) and checking if $Y \subseteq X^+$!

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Define **Functional Dependency ($X \rightarrow Y$)** in plain English AND with the exact tuple formula $t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$, labeling **Determinant ($X$)** and **Dependent ($Y$)** + 1 concrete table example.
  2. List all **3 Primary Armstrong Axioms (R-A-T: Reflexivity, Augmentation, Transitivity)** with formal symbolic statements and examples.
  3. List all **3 Secondary Derived Rules (U-D-P: Union, Decomposition, Pseudotransitivity)** (adding 1-2 line proofs earns immediate examiner bonus trust!).
  4. Explicitly state the two meta-properties: **Soundness** and **Completeness**, plus a quick 4-line worked closure derivation.
- **Common Trap 1 (Illegal Left-Hand-Side Decomposition):** From $X \rightarrow YZ$ you **CAN** derive $X \rightarrow Y$ and $X \rightarrow Z$. From $XY \rightarrow Z$ you **CANNOT** derive $X \rightarrow Z$ or $Y \rightarrow Z$!
- **Common Trap 2 (Claiming All 6 Rules Are Required for Completeness):** Only the **3 primary axioms (R-A-T)** are needed for Soundness and Completeness; Union, Decomposition, and Pseudotransitivity are derived conveniences.
- **Common Trap 3 (Reversing Determinant and Dependent):** Always double-check arrow direction: $X \rightarrow Y$ means **$X$ determines $Y$** (NOT "$Y$ determines $X$").
