---
id: bitac-ap-2023-q5
title: Regular Expression for Binary Strings Containing Both 00 and 11
track: ict
trackLabel: ICT & Computer
subject: theory-of-computation
subjectLabel: Theory of Computation
topic: Regular Expressions
category: previous-year
itemType: written
difficulty: medium
examSlug: bitac-ap-2023
examInstitute: BITAC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-10-27"
examAuthority: BUTEX
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  The regular expression for all binary strings containing BOTH "00" and "11" as substrings is: (0+1)*(00(0+1)*11 + 11(0+1)*00)(0+1)*.
  Because either "00" can appear before "11" OR "11" can appear before "00", you MUST include both orderings separated by union (+).
memoryHook: "Need both 00 and 11 in any order -> either (...00...11...) OR (...11...00...), padded with (0+1)* everywhere!"
tags:
  - regular-expression
  - automata
  - theory-of-computation
  - formal-languages
---

## Problem Statement

Write and explain the regular expression that represents the language of all binary strings containing **two consecutive 0's (`00`) AND two consecutive 1's (`11`)**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a treasure-hunt game where Rahim walks along a path picking up blue coins (`0`) and red coins (`1`). To win the prize, his pocket record MUST contain **a pair of blue coins back-to-back (`00`)** AND **a pair of red coins back-to-back (`11`)** anywhere along his walk.

Wait — which pair has to show up first? **Neither!**
- **Winning Route A:** Rahim finds two blue coins in a row (`00`) first, maybe walks past any mix of coins in between, and later finds two red coins in a row (`11`).
- **Winning Route B:** Rahim finds two red coins in a row (`11`) first, maybe walks past any mix of coins in between, and later finds two blue coins in a row (`00`).

Because the rule only says "you must have both pairs somewhere," a complete rulebook has to allow **Route A OR Route B**, with any extra coins allowed before, between, and after!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Any sequence of zero or more blue/red coins (`0` or `1`) | **`(0 + 1)*`** (Kleene star over $\Sigma = \{0, 1\}$) |
| Two blue coins back-to-back / two red coins back-to-back | Substrings **`00`** and **`11`** |
| Route A (`00` appears before `11`) | **`(0+1)* 00 (0+1)* 11 (0+1)*`** |
| Route B (`11` appears before `00`) | **`(0+1)* 11 (0+1)* 00 (0+1)*`** |
| Allowing Route A OR Route B | **Union operator (`+` or `|`)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Regular Expression
$$R = (0+1)^*\bigl(00(0+1)^*11 + 11(0+1)^*00\bigr)(0+1)^*$$
*(Equivalently expanded: $(0+1)^*00(0+1)^*11(0+1)^* + (0+1)^*11(0+1)^*00(0+1)^*$.)*

### Verification on Test Strings
| String | Should Match? | Why |
| --- | --- | --- |
| `0011` | **Yes** | Matches Branch 1 with empty `(0+1)*` parts |
| `1100` | **Yes** | Matches Branch 2 with empty `(0+1)*` parts |
| `10010110` | **Yes** | `1` + `00` + `10` + `11` + `0` (Branch 1) |
| `01101001` | **Yes** | `0` + `11` + `01` + `00` + `1` (Branch 2) |
| `001010` | **No** | Has `00`, missing `11` |
| `110101` | **No** | Has `11`, missing `00` |

### Why This Works & Why Not
- **Why `00` and `11` can never overlap:** They use completely disjoint symbols (`0` vs `1`), so in every valid string one strictly finishes before the other starts — meaning Branch 1 and Branch 2 cover **100% of all possible valid strings**!
- **Why `(0+1)*00(0+1)*11(0+1)*` alone is WRONG:** It rejects valid strings like `1100` where `11` appears before `00`.
- **Why `(0+1)*(00+11)(0+1)*` is WRONG:** That matches strings having `00` **OR** `11` (accepting `00` alone), NOT **AND**!

## 4. Written Exam Blueprint & Common Traps

1. **Write the clean factored regex:** `(0+1)*(00(0+1)*11 + 11(0+1)*00)(0+1)*`.
2. **Explain both branches** (`00` before `11` vs. `11` before `00`) and prove with 2 accepted + 2 rejected examples.
3. **Classic Trap:** Writing `(0+1)*0011(0+1)*` — forgets that arbitrary bits `(0+1)*` can appear *between* `00` and `11` (like `001011`)!
