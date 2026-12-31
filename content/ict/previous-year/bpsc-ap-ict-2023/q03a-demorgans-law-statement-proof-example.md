---
id: bpsc-ap-ict-2023-q3a
title: De Morgan's Laws — Statement, Truth Table Proof, and Worked Examples
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra & De Morgan's Theorems
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. De Morgan's First Law states that the complement of an AND equals the OR of the complements: (A . B)' = A' + B' (NAND gate = Bubbled-OR gate).\n2. De Morgan's Second Law states that the complement of an OR equals the AND of the complements: (A + B)' = A' . B' (NOR gate = Bubbled-AND gate).\n3. Remember the universal mechanical rule: 'Break the line, change the sign' — splitting an overbar flips AND (.) to OR (+) and OR (+) to AND (.)."
memoryHook: "Break the bar, flip the sign! Saying 'I did NOT buy BOTH milk AND bread' means 'I missed milk OR I missed bread'; saying 'I did NOT eat pizza OR pasta' means 'I ate NO pizza AND NO pasta'!"
version: 1
tags:
  - demorgans-law
  - boolean-algebra
  - digital-logic
  - truth-table
  - nand-nor
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

State **De Morgan's law** with an **appropriate example**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Scholarship Eligibility Rule (Negating an AND):** Imagine a scholarship office announces: *"To win the prize, a student must have **BOTH** high grades **AND** 90% attendance."* Now suppose Tariq did **NOT** win the prize. What must be true about Tariq? He did NOT meet both conditions — meaning **either** he did NOT get high grades, **OR** he did NOT have 90% attendance (or missed both!). Notice how putting "NOT" outside an **AND** turned it into an **OR** of two "NOT"s!

**Scene 2 — The Allergy Warning (Negating an OR):** Next, imagine a restaurant chef asks: *"Are you allergic to **peanuts OR shellfish**?"* You reply: *"I am **NOT** allergic to peanuts OR shellfish!"* What does that guarantee for the chef? You have **NO** peanut allergy **AND** you have **NO** shellfish allergy! Notice how putting "NOT" outside an **OR** turned it into an **AND** of two "NOT"s!

Those two everyday logic flips are literally **De Morgan's Two Laws** — and engineers use them every day to simplify digital circuits and write bug-free `if` conditions in code!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| NOT (High Grades AND Attendance) $\equiv$ (NOT High Grades) OR (NOT Attendance) | **De Morgan's First Law:** $\overline{A \cdot B} = \overline{A} + \overline{B}$ (NAND $\equiv$ Negative-OR) |
| NOT (Peanuts OR Shellfish) $\equiv$ (NOT Peanuts) AND (NOT Shellfish) | **De Morgan's Second Law:** $\overline{A + B} = \overline{A} \cdot \overline{B}$ (NOR $\equiv$ Negative-AND) |
| Checking all 4 yes/no combinations to be 100% certain | **Truth Table Proof** verifying LHS $=$ RHS across every input row `(00, 01, 10, 11)`. |
| Flipping `&&` to `\|\|` and `\|\|` to `&&` when pushing `!` inside | **Boolean Simplification & Universal NAND/NOR Gate Conversion**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Statement of De Morgan's Laws

Proposed by mathematician **Augustus De Morgan**, these two fundamental theorems of Boolean algebra relate logical **AND** ($\cdot$), **OR** ($+$), and **NOT** (complement, $\overline{X}$ or $X'$):

1. **De Morgan's First Theorem (Complement of a Product):**
   The complement of the AND of two (or more) variables is equal to the OR of their individual complements:
   $$\overline{A \cdot B} = \overline{A} + \overline{B}$$
   *(In digital hardware: a **NAND gate** is logically equivalent to a **Negative-OR / Bubbled-OR gate**.)*

2. **De Morgan's Second Theorem (Complement of a Sum):**
   The complement of the OR of two (or more) variables is equal to the AND of their individual complements:
   $$\overline{A + B} = \overline{A} \cdot \overline{B}$$
   *(In digital hardware: a **NOR gate** is logically equivalent to a **Negative-AND / Bubbled-AND gate**.)*

*(General $n$-variable form: $\overline{A_1 \cdot A_2 \cdots A_n} = \overline{A_1} + \overline{A_2} + \dots + \overline{A_n}$ and $\overline{A_1 + A_2 + \dots + A_n} = \overline{A_1} \cdot \overline{A_2} \cdots \overline{A_n}$.)*

### Truth Table Proofs

#### Proof of First Theorem: $\overline{A \cdot B} = \overline{A} + \overline{B}$

| $A$ | $B$ | $A \cdot B$ | **LHS: $\overline{A \cdot B}$** | $\overline{A}$ | $\overline{B}$ | **RHS: $\overline{A} + \overline{B}$** |
|---|---|---|---|---|---|---|
| `0` | `0` | `0` | **`1`** | `1` | `1` | **`1`** |
| `0` | `1` | `0` | **`1`** | `1` | `0` | **`1`** |
| `1` | `0` | `0` | **`1`** | `0` | `1` | **`1`** |
| `1` | `1` | `1` | **`0`** | `0` | `0` | **`0`** |

Since the columns for **$\overline{A \cdot B}$** and **$\overline{A} + \overline{B}$** are identical (`1, 1, 1, 0`) across all 4 input combinations, the first theorem is proved!

#### Proof of Second Theorem: $\overline{A + B} = \overline{A} \cdot \overline{B}$

| $A$ | $B$ | $A + B$ | **LHS: $\overline{A + B}$** | $\overline{A}$ | $\overline{B}$ | **RHS: $\overline{A} \cdot \overline{B}$** |
|---|---|---|---|---|---|---|
| `0` | `0` | `0` | **`1`** | `1` | `1` | **`1`** |
| `0` | `1` | `1` | **`0`** | `1` | `0` | **`0`** |
| `1` | `0` | `1` | **`0`** | `0` | `1` | **`0`** |
| `1` | `1` | `1` | **`0`** | `0` | `0` | **`0`** |

Since the columns for **$\overline{A + B}$** and **$\overline{A} \cdot \overline{B}$** are identical (`1, 0, 0, 0`) across all 4 input combinations, the second theorem is proved!

### Appropriate Worked Examples

#### Example 1: Boolean Circuit Expression Simplification
Simplify $F = \overline{(\overline{A} + B) \cdot C}$:
1. Apply **First Law** (break outer bar over $\cdot$, flipping $\cdot$ to $+$):
   $$F = \overline{(\overline{A} + B)} + \overline{C}$$
2. Apply **Second Law** (break bar over $+$, flipping $+$ to $\cdot$):
   $$F = \overline{\overline{A}} \cdot \overline{B} + \overline{C}$$
3. Apply Double Involution ($\overline{\overline{A}} = A$):
   $$F = A\overline{B} + \overline{C}$$

#### Example 2: Everyday C/C++ Programming Condition
```c
// Original negated condition:
if (!(age >= 18 && hasTicket)) { ... }

// Equivalent simplified form via De Morgan's First Law:
if (age < 18 || !hasTicket) { ... }
```

### Why This Works & Why Not

- **Why De Morgan's Laws are indispensable in Digital Logic:** They let chip designers convert any mixed `AND/OR/NOT` circuit into **pure NAND-only** or **pure NOR-only** implementations (universal gates), cutting silicon manufacturing cost and gate propagation delay!
- **Why simply distributing the bar WITHOUT flipping the sign fails:** $\overline{A \cdot B} \ne \overline{A} \cdot \overline{B}$! Check $A = 0, B = 1$: $\overline{0 \cdot 1} = \overline{0} = 1$, whereas $\overline{0} \cdot \overline{1} = 1 \cdot 0 = 0$. You **must** flip `.` $\leftrightarrow$ `+` whenever you break an overbar!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State both theorems clearly in **words AND equations**: (1) $\overline{A \cdot B} = \overline{A} + \overline{B}$ and (2) $\overline{A + B} = \overline{A} \cdot \overline{B}$.
2. Draw **both 4-row Truth Tables** verifying LHS $=$ RHS cleanly column by column.
3. Provide **at least one worked example** (Boolean expression simplification like $\overline{(\overline{A} + B) \cdot C} = A\overline{B} + \overline{C}$ and/or a C `if` statement) since the prompt specifically asks *"with an appropriate example"*.

### High-Yield Exam Traps
- **Trap 1 — Distributing NOT without flipping the operator:** Writing $\overline{A + B} = \overline{A} + \overline{B}$ or `!(x && y)` $\to$ `!x && !y` is a fatal Boolean bug — ALWAYS remember: **"Break the line, change the sign!"**
- **Trap 2 — Messy column headers in truth tables:** Double-check that your RHS column header cleanly reads `A' + B'` (Law 1) and `A' . B'` (Law 2) and matches the LHS column bit-for-bit.
