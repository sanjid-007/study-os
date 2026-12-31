---
id: mol-ame-2023-q6
title: Algorithm and Flowchart to Find Odd Numbers Between 1 and n
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Algorithms, Flowcharts & Loops
category: previous-year
itemType: written
difficulty: easy
examSlug: ministry-of-land-ame-2023
examInstitute: Ministry of Land
examPost: Assistant Maintenance Engineer
examYear: 2023
examAuthority: Ministry of Land
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Read positive integer n, start counter i = 1, and while i <= n check if (i % 2 != 0) [i.e., i % 2 == 1]: if true, print i; then increment i = i + 1 (or jump directly by i = i + 2 starting at 1!).
  Verify every diamond in your flowchart: loop exit checks i > n (NOT hardcoded 50!) and odd test checks i % 2 == 1 (NOT == 0, which prints EVEN numbers!).
memoryHook: "Start at 1, stop when i > n, print whenever remainder i % 2 == 1 (or simply hop by +2: 1, 3, 5, ... <= n)!"
tags:
  - algorithm
  - flowchart
  - loops
  - odd-numbers
---

## Problem Statement

Write an **algorithm** and draw a **flowchart** to find and display all **odd numbers** between `1` and `n` (where `n` is a positive integer).

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is inspecting houses numbered `1` through `n` along a long street and wants to write down every **odd-numbered house** (`1, 3, 5, 7, ...`).

He grabs a notepad, walks up to House #1, and follows a tiny 3-question loop:
1. *"Did I already pass House `n`?"* If **YES**, stop and go home!
2. *"When I divide this house number by `2`, is there a leftover remainder of `1`?"* If **YES**, write down the house number!
3. Step forward to the next house (`i = i + 1`) and repeat! *(Even faster shortcut: since `1` is odd, stepping by `+2` lands directly on `1, 3, 5, 7, ...` without even needing the remainder check!)*

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Start at House `1` | Initialization: `i = 1` |
| Stop after passing House `n` | Loop Termination Condition: `if i > n then Stop` |
| Remainder `1` when dividing by `2` | **Modulo Odd Check:** `if (i % 2 == 1)` |
| Moving to the next house | Increment: `i = i + 1` (or optimized `i = i + 2`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Algorithm
- **Step 1:** Start.
- **Step 2:** Input positive integer `n`.
- **Step 3:** Set `i = 1`.
- **Step 4:** If `i > n`, go to **Step 8** (Stop).
- **Step 5:** If `(i % 2 == 1)`, display `i`.
- **Step 6:** Set `i = i + 1`.
- **Step 7:** Go to **Step 4**.
- **Step 8:** Stop.

### Verified Flowchart
```text
               ( Start )
                   |
                   v
             / Input n /
                   |
                   v
              [ i = 1 ]
                   |
        +--------->o
        |          |
        |          v
        |     /< i > n ? >\ ---Yes---> ( Stop )
        |          | No
        |          v
        |   /< i % 2 == 1 ? >\ --Yes--> / Print i /
        |          | No                     |
        |          +-----------> o <--------+
        |                        |
        |                        v
        |                  [ i = i + 1 ]
        |                        |
        +------------------------+
```

### Dry-Run Walkthrough for `n = 5`
- `i = 1`: `1 <= 5`, `1 % 2 == 1` -> prints **`1`**; `i` becomes `2`.
- `i = 2`: `2 <= 5`, `2 % 2 == 0` -> skipped; `i` becomes `3`.
- `i = 3`: `3 <= 5`, `3 % 2 == 1` -> prints **`3`**; `i` becomes `4`.
- `i = 4`: `4 <= 5`, `4 % 2 == 0` -> skipped; `i` becomes `5`.
- `i = 5`: `5 <= 5`, `5 % 2 == 1` -> prints **`5`**; `i` becomes `6`.
- `i = 6`: `6 > 5` -> **Stop!** Output: **`1, 3, 5`**.

### Why This Works & Why Not
- **Watch those two classic flowchart typos!**
  1. Never hardcode `i > 50` when the problem specifies general **`n`** — always compare `i > n`!
  2. Never write `i % 2 == 0` inside the Yes->Print diamond — `i % 2 == 0` prints **EVEN** numbers (`2, 4, ...`); odd numbers MUST check **`i % 2 == 1`** (or `i % 2 != 0`)!

## 4. Written Exam Blueprint & Common Traps

1. **Use proper flowchart shapes:** Oval (Start/Stop), Parallelogram (Input/Print), Rectangle (Process `i = 1`, `i = i + 1`), Diamond (Decision `i > n ?`, `i % 2 == 1 ?`).
2. **Double-check loop arrows and Yes/No labels** on every diamond!
