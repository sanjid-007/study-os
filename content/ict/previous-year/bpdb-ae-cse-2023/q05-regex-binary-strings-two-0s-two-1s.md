---
id: bpdb-2023-q5
title: Regular Expression for All Binary Strings Containing Both "00" and "11"
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Automata Theory & Regular Expressions
itemType: mcq
options:
  - "(a) (0 + 1)* 0011 (0 + 1)* + (0 + 1)* 1100 (0 + 1)*"
  - "(b) (0 + 1)* (00 (0 + 1)* 11 + 11 (0 + 1)* 00) (0 + 1)*"
  - "(c) (0 + 1)* 00 (0 + 1)* + (0 + 1)* 11 (0 + 1)*"
  - "(d) 00 (0 + 1)* 11 + 11 (0 + 1)* 00"
verifiedAnswer: "(b) (0 + 1)* (00 (0 + 1)* 11 + 11 (0 + 1)* 00) (0 + 1)*"
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. A binary string containing BOTH two consecutive 0s ('00') AND two consecutive 1s ('11') must have either '00' appearing before '11', OR '11' appearing before '00' — with arbitrary binary filler (0+1)* allowed before, between, and after.\n2. Combining both orders with union '+' gives: (0 + 1)* (00 (0 + 1)* 11 + 11 (0 + 1)* 00) (0 + 1)* -> Option (b).\n3. Counterexamples kill the traps: (a) fails '001011' (no gap allowed), (c) wrongly accepts '00' (OR instead of AND), and (d) fails '100110' (no prefix/suffix allowed)."
memoryHook: "In the Twin-Stamp Passport Check, you need BOTH the '00' stamp AND the '11' stamp in either order, with any number of random pages (0+1)* before, between, and after them—that's Option (b)!"
version: 1
tags:
  - regular-expressions
  - automata-theory
  - formal-languages
  - algorithms
  - mcq
  - bpdb
  - buet
---

## Problem Statement

Which one of the following regular expressions represents the language: **the set of all binary strings having two consecutive `0`s and two consecutive `1`s**?

- **(a)** `(0 + 1)* 0011 (0 + 1)* + (0 + 1)* 1100 (0 + 1)*`
- **(b)** `(0 + 1)* (00 (0 + 1)* 11 + 11 (0 + 1)* 00) (0 + 1)*`
- **(c)** `(0 + 1)* 00 (0 + 1)* + (0 + 1)* 11 (0 + 1)*`
- **(d)** `00 (0 + 1)* 11 + 11 (0 + 1)* 00`

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Two-Stamp Treasure Passport:** Imagine a border guard who only lets travelers through if their passport contains **both** a double-zero stamp (`00`) **and** a double-one stamp (`11`) somewhere inside the booklet.
- Does it matter which stamp came first? **No!** Maybe you got `00` on page 3 and `11` on page 10, OR maybe you got `11` first and `00` later!
- Can there be random travel stamps (`0`s and `1`s) *before* the first stamp, *between* the two stamps, and *after* the second stamp? **Yes!**

**Scene 2 -- Testing Three Bad Guard Rules Against the Right One:**
- **Bad Rule (a):** Forces `00` and `11` to touch back-to-back (`0011` or `1100`) with nothing between them—so a valid passport `001011` gets unfairly rejected!
- **Bad Rule (c):** Uses "either OR"—letting someone sneak through with ONLY `00` and zero `11`s!
- **Bad Rule (d):** Forces `00` to sit on the very first page and `11` on the very last page—rejecting a totally valid passport like `100110`!
- **Right Rule (b):** Allows any random filler `(0+1)*` at the start, then **either** `00` -> any filler -> `11` **or** `11` -> any filler -> `00`, then any random filler `(0+1)*` at the end! Every valid passport gets in, and every invalid one stays out!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Any sequence of `0`s and `1`s (including empty) | **Kleene Star Over Binary Alphabet:** `(0 + 1)*` $= \Sigma^*$. |
| Either Case 1 OR Case 2 | **Union Operator (`+`)** in regular expressions. |
| Requiring BOTH `00` AND `11` (disjoint substrings) | **Order Case Split:** `(00 Σ* 11) + (11 Σ* 00)` wrapped in `Σ* ... Σ*`. |
| String proving a wrong regex fails | **Counterexample String** (either a false negative or a false positive). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Correct Answer

**`(b) (0 + 1)* (00 (0 + 1)* 11 + 11 (0 + 1)* 00) (0 + 1)*`**

### Proof of Equivalence

Let $\Sigma = \{0, 1\}$, so $\Sigma^* = (0 + 1)^*$. A string $w \in \Sigma^*$ contains both `00` and `11` as substrings if and only if:
- Since `00` consists purely of `0`s and `11` consists purely of `1`s, an occurrence of `00` and an occurrence of `11` can **never overlap**!
- Therefore, in every valid string $w$, either some `00` finishes completely before some `11` starts:
  $$w \in \Sigma^* \, 00 \, \Sigma^* \, 11 \, \Sigma^*$$
  **or** some `11` finishes completely before some `00` starts:
  $$w \in \Sigma^* \, 11 \, \Sigma^* \, 00 \, \Sigma^*$$
- Factoring out the common leading and trailing $\Sigma^*$:
  $$L = \Sigma^* (00 \, \Sigma^* \, 11 + 11 \, \Sigma^* \, 00) \Sigma^* = (0 + 1)^* (00 (0 + 1)^* 11 + 11 (0 + 1)^* 00) (0 + 1)^*$$

### Option-by-Option Elimination With Concrete Counterexamples

| Option | Expression | Verdict | Exact Counterexample Proving Why |
|---|---|---|---|
| **(a)** | `(0+1)* 0011 (0+1)* + (0+1)* 1100 (0+1)*` | **Wrong** | **Misses `"001011"`** (valid string, yet `00` and `11` are separated by `10`). |
| **(b)** | `(0+1)* (00(0+1)*11 + 11(0+1)*00) (0+1)*` | **CORRECT** | Matches `"0011"`, `"1100"`, `"001011"`, `"100110"` and rejects `"00"`, `"11"`, `"0101"`. |
| **(c)** | `(0+1)* 00 (0+1)* + (0+1)* 11 (0+1)*` | **Wrong** | **Falsely accepts `"00"` and `"11"`** (represents `00` **OR** `11`, not **AND**!). |
| **(d)** | `00 (0+1)* 11 + 11 (0+1)* 00` | **Wrong** | **Misses `"100110"`** (valid string, yet does not start with `00`/`11` or end with `11`/`00`). |

### Why This Works & Why Not

- **Why the non-overlapping observation matters:** Because `00` and `11` share zero characters in common, they cannot overlap! (Contrast that with *"contains `01` AND `10`"*, where `"010"` satisfies both by **overlapping** on the middle `1`—for overlapping patterns you'd also have to include `010` and `101` in the union!)
- **Why regular expressions have no direct `AND` (`∩`) operator in standard exam syntax:** Basic regex operators are only Union (`+`), Concatenation, and Kleene Star (`*`), so "contains $X$ AND contains $Y$" must be built by listing all possible relative orders ($X \dots Y$ or $Y \dots X$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the correct option clearly: **`(b)`**.
2. Explain the three structural parts of `(b)`:
   - Leading & trailing `(0 + 1)*` allow arbitrary prefixes and suffixes.
   - `00 (0 + 1)* 11` covers `00` appearing anywhere before `11`.
   - `11 (0 + 1)* 00` covers `11` appearing anywhere before `00`.
3. Give 1-line counterexamples eliminating `(a)`, `(c)`, and `(d)` if justification is requested.

### High-Yield Exam Traps
1. **Confusing `+` (Union / OR) With Logical AND:** Option `(c)` looks tempting because both `00` and `11` appear in it—but `+` means **OR**, so `(c)` matches strings with ONLY `00`!
2. **Forgetting the Middle `(0 + 1)*`:** Dropping the middle `(0 + 1)*` turns the expression into Option `(a)`, which forces `00` and `11` to be adjacent.
3. **Forgetting the Outer `(0 + 1)*` Padding:** Dropping the outer stars turns it into Option `(d)`, locking `00` and `11` to the very start and very end of the string!
