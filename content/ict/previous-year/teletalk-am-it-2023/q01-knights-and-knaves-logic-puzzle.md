---
id: teletalk-2023-q1
title: Explaining and Solving the Classic Knights-and-Knaves Logic Puzzle
track: math
trackLabel: Mathematics
subject: discrete-math
subjectLabel: Discrete Mathematics
topic: Propositional Logic & Knights-and-Knaves
itemType: written
category: previous-year
examSlug: teletalk-am-it-2023
examInstitute: Teletalk
examPost: Assistant Manager (IT)
examYear: 2023
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. In Knights-and-Knaves puzzles, an island has only two types of inhabitants: Knights (who ALWAYS tell the truth) and Knaves (who ALWAYS lie).\n2. Every speaker's claim P must satisfy the biconditional rule: (Speaker is a Knight) <-> (Claim P is True).\n3. Classic worked example: A says 'At least one of us is a knave' — A cannot be a knave (otherwise the claim would be true, contradiction!), so A MUST be a Knight and B MUST be a Knave."
memoryHook: "A Knight's sentence must be TRUE and a Knave's sentence must be FALSE—so NOBODY on the island can ever honestly say 'I am a Knave' without creating an instant contradiction!"
version: 1
tags:
  - discrete-math
  - propositional-logic
  - knights-and-knaves
  - truth-table
  - teletalk
  - written
---

## Problem Statement

Explain the **Knight-Knave problem** with a clear worked example and logical solution.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Island of Two Strict Rules:** Imagine visiting a mysterious island where every single person belongs to one of just two groups:
- **Knights** are physically incapable of lying—every sentence they speak is **100% True**.
- **Knaves** are physically incapable of telling the truth—every sentence they speak is **100% False**.

You cannot tell who is who by their clothes; you can ONLY figure out who they are by listening carefully to what they say and checking which possibilities make logical sense without contradicting themselves!

**Scene 2 -- Testing a Classic Encounter:** You meet two islanders, **A** and **B**. Person **A** looks at you and says:
> *"At least one of us is a knave."*

Let's play detective by testing both possibilities for **A**:
- **Guess 1: Suppose A is a Knave.** If A is a knave, then "at least one of us is a knave" would actually be **TRUE** (because A himself is a knave!). Wait—a knave is NOT allowed to speak a true sentence! That is a **contradiction**, so Guess 1 is impossible.
- **Guess 2: Therefore, A MUST be a Knight!** Since A is a knight, his sentence ("at least one of us is a knave") MUST be **TRUE**. Because A is a knight (not a knave), the ONLY way at least one of them can be a knave is if **B is a Knave**!

Everything fits together with zero contradiction: **A is a Knight, and B is a Knave!**

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Person $X$ is a Knight (`True`) vs. Knave (`False`) | **Boolean Propositional Variable** ($p$: "$A$ is a Knight", $q$: "$B$ is a Knight"). |
| Knight speaks True; Knave speaks False | **Biconditional Constraint**: $p \leftrightarrow S$ (speaker's truth value equals the truth value of their statement $S$). |
| "At least one of us is a knave" | **Logical Disjunction (OR)**: $\neg p \lor \neg q$. |
| Ruling out Guess 1 because a Knave spoke a True claim | **Proof by Contradiction** (reductio ad absurdum). |
| Checking all 4 `(A, B)` pairs systematically | **Truth Table Exhaustion** ($2^n$ rows for $n$ islanders). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Definition of the Knights-and-Knaves Problem

A **Knights-and-Knaves problem** is a classic puzzle in **propositional logic** and **discrete mathematics** used to teach logical deduction, satisfiability (SAT), and proof by contradiction.
- Every inhabitant $X$ is modeled as a Boolean variable $x \in \{\text{T}, \text{F}\}$, where $\text{T}$ = Knight and $\text{F}$ = Knave.
- If inhabitant $X$ makes statement $S$, that puzzle imposes the strict logical equivalence:
  $$x \leftrightarrow S$$
  - If $x = \text{T}$ (Knight), $S$ must evaluate to $\text{T}$.
  - If $x = \text{F}$ (Knave), $S$ must evaluate to $\text{F}$.

### Complete Truth-Table Proof for the Classic Example

**Statement by A:** *"At least one of us is a knave."* $\implies S \equiv (\neg p \lor \neg q)$  
**Constraint to satisfy:** $p \leftrightarrow (\neg p \lor \neg q)$

| $p$ (A) | $q$ (B) | $\neg p$ | $\neg q$ | $S = \neg p \lor \neg q$ | Valid? ($p \leftrightarrow S$) | Verdict |
|---|---|---|---|---|---|---|
| **T** (Knight) | **T** (Knight) | F | F | F | $\text{T} \leftrightarrow \text{F} = \mathbf{F}$ | Contradiction (Knight lied) |
| **T** (Knight) | **F** (Knave) | F | T | T | $\text{T} \leftrightarrow \text{T} = \mathbf{T}$ | **UNIQUE VALID SOLUTION!** |
| **F** (Knave) | **T** (Knight) | T | F | T | $\text{F} \leftrightarrow \text{T} = \mathbf{F}$ | Contradiction (Knave told truth) |
| **F** (Knave) | **F** (Knave) | T | T | T | $\text{F} \leftrightarrow \text{T} = \mathbf{F}$ | Contradiction (Knave told truth) |

**Unique Solution:** **$A$ is a Knight ($p = \text{T}$)** and **$B$ is a Knave ($q = \text{F}$)**.

### Real-World Computer Science Connection

Knights-and-Knaves puzzles are miniature **Boolean Satisfiability (SAT)** problems—the exact foundation behind formal hardware verification, automated theorem provers, and AI constraint solvers!

### Why This Works & Why Not

- **Why a tiny wording change completely changes the solution:** Be super careful when inventing your own example! For instance, if A said *"I am a knight **or** B is a knave"* ($p \lor \neg q$), then:
  - `(T, T)` gives $S = \text{T}$ (valid!),
  - `(T, F)` gives $S = \text{T}$ (valid!), AND
  - `(F, T)` gives $S = \text{F}$ (also valid, since Knave A speaks a False statement!).
  That statement has **3 different valid solutions**, NOT a unique one! By contrast, *"At least one of us is a knave"* ($\neg p \lor \neg q$) forces a **single, airtight unique solution**: `A = Knight, B = Knave`!
- **Why nobody can ever say "I am a knave":** That would require $p \leftrightarrow \neg p$, which is **unsatisfiable** (always false for both `T` and `F`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define the problem clearly: Knights always tell the truth, Knaves always lie, and we deduce each person's identity from their statements.
2. State the formal propositional rule: $x \leftrightarrow S$.
3. Present a clean **unique-solution** worked example (e.g., A says *"At least one of us is a knave"*), solve it via **Case Analysis** (showing the contradiction when A is a Knave) AND confirm with a 4-row **Truth Table**.
4. Conclude clearly: **A is a Knight and B is a Knave** (and mention its relevance to propositional logic & SAT solving).

### High-Yield Exam Traps
1. **Using a Broken Example Statement:** Accidentally writing *"I am a knight or B is a knave"* instead of *"At least one of us is a knave"* breaks the proof because `(Knight, Knight)` and `(Knave, Knight)` also satisfy it! Always test all 4 rows of your own truth table.
2. **Forgetting That `OR` Is True When Even ONE Side Is True:** If A is a Knight, `"A is a knight OR anything"` is automatically True—even if the second half is False!
3. **Forgetting That a Knave's Lie Must Negate the ENTIRE Sentence:** To negate `"P OR Q"`, De Morgan's Law gives `"NOT P AND NOT Q"`—both parts must be false!
