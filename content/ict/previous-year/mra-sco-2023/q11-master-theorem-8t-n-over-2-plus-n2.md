---
id: mra-sco-2023-q11
title: Time Complexity via Master Theorem for T(n) = 8T(n/2) + O(n^2)
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Master Theorem & Divide-and-Conquer Recurrences
category: previous-year
itemType: written
difficulty: medium
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 11
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Dividing a problem of size n into 8 subproblems of size n/2 and combining them in O(n^2) gives the recurrence T(n) = 8T(n/2) + O(n^2) (NEVER double-count the 8 subproblems as 16!).
  Here a = 8, b = 2, f(n) = O(n^2). Since n^(log_2 8) = n^3 dominates n^2 polynomially (n^2 = O(n^(3 - 1))), Master Theorem Case 1 gives T(n) = Theta(n^3) — identical to standard divide-and-conquer matrix multiplication!
memoryHook: "8 subproblems of size n/2 = 8T(n/2) ONCE (a = 8, b = 2 -> n^(log2 8) = n^3); n^3 crushes n^2 -> Case 1 -> Theta(n^3)!"
tags:
  - master-theorem
  - recurrence-relation
  - divide-and-conquer
  - time-complexity
  - algorithms
---

## Problem Statement

Calculate the time complexity of a divide-and-conquer algorithm where a problem of size $n$ is solved by **dividing it into eight (8) subproblems, each of size $n/2$**, and the solutions are combined (accumulated) with time complexity **$O(n^2)$**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is given a giant project of size $n$. To finish it, he splits the work into **8 smaller half-size teams** (each tackling size $n/2$), and once all 8 teams report back, Rahim spends $n^2$ minutes stitching their 8 results together.

Each of those 8 teams does the **exact same trick** — splitting into 8 quarter-size teams (`64` teams total at level 2, `512` teams at level 3, and so on!).

Look at the race between **two forces**:
- At the top, stitching work costs $n^2$.
- At Level 1, the 8 teams do $8 \times (n/2)^2 = 2n^2$ stitching work — **DOUBLE** the top!
- At Level 2, the 64 teams do $64 \times (n/4)^2 = 4n^2$ — **QUADRUPLE** the top!

Every single level going down **doubles the work** because 8 teams multiply so explosively! That means the **bottom leaves of the tree completely dominate the total time** — and counting those $8^{\log_2 n} = n^3$ leaves gives the exact answer: **$\Theta(n^3)$**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Splitting into 8 sub-teams of size $n/2$ | **$a = 8, \; b = 2 \implies 8T(n/2)$** |
| Stitching the 8 results back together | **Combine Cost $f(n) = O(n^2)$** |
| Total work per recursive call | **Recurrence Relation:** $T(n) = 8T(n/2) + O(n^2)$ |
| Total number of bottom leaf subproblems | **Critical Exponent:** $n^{\log_b a} = n^{\log_2 8} = n^3$ |
| Leaves dominating the combine work ($n^3 \gg n^2$) | **Master Theorem — Case 1 -> $\Theta(n^3)$** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Write the Exact Recurrence Relation
- Number of recursive subproblems: **$a = 8$**
- Size reduction factor per subproblem: **$b = 2$** (each subproblem has size $n/2$)
- Divide + combine overhead: **$f(n) = \Theta(n^2)$** (or $O(n^2)$)

$$T(n) = 8T\!\left(\frac{n}{2}\right) + \Theta(n^2)$$
*(Note: This is the exact recurrence of classic recursive $n \times n$ block matrix multiplication!)*

### Step 2: Apply the Master Theorem
For $T(n) = aT(n/b) + f(n)$ with $a \ge 1, b > 1$, compute the watershed term $n^{\log_b a}$:
$$n^{\log_b a} = n^{\log_2 8} = n^3$$

Compare $f(n) = O(n^2)$ against $n^{\log_b a} = n^3$:
- Since $f(n) = O(n^2) = O(n^{3 - \epsilon})$ for **$\epsilon = 1 > 0$**, $f(n)$ is **polynomially smaller** than $n^{\log_2 8} = n^3$.
- Therefore, **Master Theorem Case 1** applies directly:
$$T(n) = \Theta\!\left(n^{\log_b a}\right) = \mathbf{\Theta(n^3)}$$

### Step 3: Independent Recursion-Tree Proof (Double Check!)
- **Level $0$:** $1 \times n^2 = n^2$
- **Level $1$:** $8 \times (n/2)^2 = 2n^2$
- **Level $k$:** $8^k \times (n/2^k)^2 = 2^k n^2$
- **Height of tree:** $L = \log_2 n$ (at leaves, $8^{\log_2 n} = n^{\log_2 8} = n^3$ leaves)
- **Sum over all levels:**
  $$T(n) = n^2 \sum_{k=0}^{\log_2 n} 2^k = n^2 \cdot (2^{\log_2 n + 1} - 1) = n^2 (2n - 1) = 2n^3 - n^2 = \mathbf{\Theta(n^3)}$$
Confirmed 100% by TWO independent proofs!

### Why This Works & Why Not
- **CRITICAL Trap to Avoid:** NEVER count "dividing into 8 subproblems" AND "solving 8 subproblems" separately as $8T(n/2) + 8T(n/2) = 16T(n/2)$! Splitting the indices is part of the $O(n^2)$ combine/divide work $f(n)$, while the 8 recursive calls appear **ONCE** as $8T(n/2)$ — giving $\Theta(n^3)$, NOT $\Theta(n^4)$!
- **Strassen's Matrix Multiplication Insight:** Reducing $a$ from `8` to **`7`** subproblems ($T(n) = 7T(n/2) + O(n^2)$) drops the complexity from $\Theta(n^3)$ to $\Theta(n^{\log_2 7}) \approx \Theta(n^{2.81})$!

## 4. Written Exam Blueprint & Common Traps

1. **Write the recurrence cleanly:** $T(n) = 8T(n/2) + O(n^2)$ with $a = 8, b = 2, f(n) = O(n^2)$.
2. **Compute $n^{\log_2 8} = n^3$**, verify $\epsilon = 1 > 0$ for **Case 1**, and box **$T(n) = \Theta(n^3)$**.
3. **Classic Trap:** Double-counting $8T(n/2)$ as $16T(n/2)$ -> wrong $\Theta(n^4)$!
