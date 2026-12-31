---
id: sgfl-2023-q7
title: Recurrence Relation for Bit Strings Without Two Consecutive 0s
track: ict
trackLabel: ICT & Computer
subject: discrete-math
subjectLabel: Discrete Mathematics
topic: Recurrence Relations & Combinatorics
category: previous-year
itemType: written
difficulty: medium
examSlug: sgfl-ae-it-2023
examInstitute: SGFL
examPost: Assistant Engineer (IT)
examYear: 2023
examAuthority: BUET
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Let a_n be the number of length-n binary strings with NO two consecutive 0s.
  Split by the start (or end): a string starting with "1" leaves a_(n-1) valid suffixes, and a string starting with "0" MUST start with "01", leaving a_(n-2) valid suffixes -> Recurrence: a_n = a_(n-1) + a_(n-2) for n >= 3, with initial conditions a_1 = 2 ("0","1") and a_2 = 3 ("01","10","11").
memoryHook: "Start with '1' -> free choice of n-1 bits (a_(n-1)); start with '0' -> forced '01' leaving n-2 bits (a_(n-2)) -> Fibonacci a_n = a_(n-1) + a_(n-2) with a_1=2, a_2=3!"
tags:
  - recurrence-relation
  - discrete-math
  - fibonacci
  - combinatorics
---

## Problem Statement

Find a **recurrence relation** and give **initial conditions** for the number of bit strings of length $n$ that do **not** contain two consecutive `0`s.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is building a chain of $n$ beads using White beads (`0`) and Black beads (`1`), with one simple design rule: **two White beads (`00`) can NEVER touch each other!**

How many valid chains of length $n$ can Rahim make? Look at the **very first bead** he picks on the left — there are only **two disjoint possibilities**:
1. **First bead is Black (`1`):** A Black bead never breaks the rule! Behind it, Rahim can attach *any* valid chain of length **$n - 1$**.
2. **First bead is White (`0`):** Now the 2nd bead is **FORCED to be Black (`1`)** (otherwise you'd get forbidden `00`!). So this chain starts with **`01`**, and behind `01`, Rahim can attach *any* valid chain of length **$n - 2$**.

Since every valid chain begins with either `1...` or `01...` (never both!), the total number of valid length-$n$ chains is simply the **sum of those two counts**: $a_n = a_{n-1} + a_{n-2}$!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Number of valid chains of length $n$ | **$a_n$** |
| Chains starting with `1` + valid $(n-1)$-suffix | **$a_{n-1}$** |
| Chains starting with forced `01` + valid $(n-2)$-suffix | **$a_{n-2}$** |
| Total count = Case 1 + Case 2 | **Recurrence Relation:** $a_n = a_{n-1} + a_{n-2}$ ($n \ge 3$) |
| Smallest chain counts ($n = 1, 2$) | **Initial Conditions:** $a_1 = 2, \; a_2 = 3$ (and $a_0 = 1$) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Recurrence Derivation
Let $a_n$ denote the number of binary strings of length $n$ containing no substring `00`. Partition all valid strings of length $n \ge 3$ into two mutually exclusive, exhaustive sets:
1. **Strings starting with `1`:** Followed by any valid bit string of length $n - 1$ -> **$a_{n-1}$** strings.
2. **Strings starting with `0`:** The second bit MUST be `1` (to avoid `00`), so the string starts with `01`, followed by any valid bit string of length $n - 2$ -> **$a_{n-2}$** strings.

By the **Sum Rule**:
$$a_n = a_{n-1} + a_{n-2} \qquad \text{for } n \ge 3$$

### Initial Conditions (Verified Explicitly)
- **$a_1 = 2$:** `{0, 1}` (both valid; 2 strings)
- **$a_2 = 3$:** `{01, 10, 11}` (`00` excluded; 3 strings)
- *(Optional $a_0 = 1$ for the empty string $\varepsilon$, which also satisfies $a_2 = a_1 + a_0 = 2 + 1 = 3$!)*

### Quick Verification for $n = 3$ and $n = 4$
- **$a_3 = a_2 + a_1 = 3 + 2 = 5$:** `{010, 011, 101, 110, 111}` (exact!)
- **$a_4 = a_3 + a_2 = 5 + 3 = 8$:** `{0101, 0110, 0111, 1010, 1011, 1101, 1110, 1111}` (exact!)
- Notice $a_n = F_{n+2}$ (the Fibonacci sequence shifted by 2).

### Why This Works & Why Not
- **Why you MUST give TWO initial conditions ($a_1$ and $a_2$):** Because $a_n$ looks **two steps back** ($a_{n-1}$ and $a_{n-2}$), it is a **second-order** linear recurrence — without two starting values, you cannot compute $a_3$!

## 4. Written Exam Blueprint & Common Traps

1. **Define $a_n$ clearly**, prove both disjoint cases (`1...` -> $a_{n-1}$ and `01...` -> $a_{n-2}$), and box **$a_n = a_{n-1} + a_{n-2}$ ($n \ge 3$)**.
2. **State exact initial conditions:** **$a_1 = 2, \; a_2 = 3$** (and optionally $a_0 = 1$).
3. **Classic Trap:** Writing Fibonacci's $a_1 = 1, a_2 = 1$ instead of **$a_1 = 2, a_2 = 3$**! Always list the actual length-1 and length-2 strings to verify!
