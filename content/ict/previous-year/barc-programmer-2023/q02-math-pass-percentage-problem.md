---
id: barc-prog-2023-q2
title: Pass Percentage Word Problem (30% Fails by 15 vs. 40% Exceeds by 35)
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: Percentages & Linear Equations
category: previous-year
itemType: written
difficulty: easy
examSlug: barc-programmer-2023
examInstitute: BARC
examPost: Programmer
examYear: 2023
examDate: "2023-08-04"
examAuthority: BARC
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  The gap between Student A (30%, 15 marks below pass) and Student B (40%, 35 marks above pass) is 40% - 30% = 10% of Total Marks, which equals 15 + 35 = 50 marks!
  Therefore 10% = 50 -> Total Marks = 500, Pass Marks = 30% of 500 + 15 = 165, and Pass Percentage = (165 / 500) * 100% = 33%!
memoryHook: "10% score gap = 15 below + 35 above = 50 marks -> 1% = 5 marks -> 15 marks = 3% -> Pass % = 30% + 3% = 33% in 5 seconds!"
tags:
  - math
  - percentage
  - linear-equations
  - arithmetic
---

## Problem Statement

Student **A** scored **$30\%$** marks and **failed by $15$ marks**. Student **B** scored **$40\%$** marks and obtained **$35$ marks more** than required to pass. What is the **pass percentage**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine the exam's **Pass Line** painted right across a racetrack:
- Student A stopped at **`30%`**, falling **15 marks SHORT** of the Pass Line.
- Student B crossed the Pass Line and stopped at **`40%`**, landing **35 marks PAST** the Pass Line!

How far apart are Student A and Student B?
- In **percentages:** `40% - 30% = 10%`.
- In **actual marks:** `15` marks up to the Pass Line + `35` marks past it = **`50` marks**!

Aha!! **`10%` of the exam = `50` marks**, which means every **`1%` = `5` marks**!
So how many percent was Student A short by? `15 marks ÷ 5 = 3%`! Add that `3%` to Student A's `30%`, and the Pass Percentage is **`33%`** — solved in 5 seconds!

## 2. Connecting the Story to Real Math Terms

| In Our Real-Life Story | Real Math / Exam Term |
| --- | --- |
| Total full marks of the exam | $T$ |
| Pass marks expressed via Student A | $0.30T + 15$ |
| Pass marks expressed via Student B | $0.40T - 35$ |
| Equating both expressions for Pass Marks | $0.30T + 15 = 0.40T - 35 \implies T = 500$ |
| Pass percentage | $\frac{165}{500} \times 100\% = \mathbf{33\%}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Algebraic Written Solution
Let the total marks of the exam be $T$.
- From Student A: $\text{Pass Marks} = 30\%\text{ of }T + 15 = 0.30T + 15$
- From Student B: $\text{Pass Marks} = 40\%\text{ of }T - 35 = 0.40T - 35$

Equating the two expressions for Pass Marks:
$$0.30T + 15 = 0.40T - 35$$
$$0.10T = 15 + 35 = 50 \implies T = \frac{50}{0.10} = \mathbf{500\text{ marks}}$$

Now compute Pass Marks and Pass Percentage:
$$\text{Pass Marks} = 0.30(500) + 15 = 150 + 15 = \mathbf{165}$$
$$\text{Pass Percentage} = \frac{165}{500} \times 100\% = \mathbf{33\%}$$

### Verification Using Student B
- Student B's score: $40\%\text{ of }500 = 200\text{ marks}$.
- $200 - 35 = \mathbf{165\text{ marks}}$ ($= 33\%$ of $500$). Exact match!

### Why This Works & Why Not
- **Why we ADD `15 + 35 = 50` (not subtract):** One student is **below** the pass line (`-15`) and the other is **above** it (`+35`), so the distance between them is `(+35) - (-15) = 50`! (Only subtract if *both* students failed or *both* passed!)

## 4. Written Exam Blueprint & Common Traps

1. **Write the clean equation `0.30T + 15 = 0.40T - 35`**, solve `T = 500`, `Pass Marks = 165`, and box **`33%`**.
2. **Classic Trap:** Stopping at `165` (Pass Marks) when the question explicitly asks for the **Pass Percentage (`33%`)**!
