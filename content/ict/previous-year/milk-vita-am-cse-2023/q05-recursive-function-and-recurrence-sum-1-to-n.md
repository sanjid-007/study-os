---
id: milkvita-2023-q5
title: Recursive Function and Recurrence Relation for Sum F(n) = 1 + 2 + ... + n
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Recursion & Recurrence Relations
itemType: written
category: previous-year
examSlug: milk-vita-am-cse-2023
examInstitute: Milk Vita
examPost: Assistant Manager (CSE/MIS)
examYear: 2023
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. The sum F(n) = 1 + 2 + ... + (n - 1) + n breaks naturally into the last term n plus the sum of the first (n - 1) terms: F(n) = F(n - 1) + n, with base case F(1) = 1 (or F(0) = 0).\n2. Recursive code: if (n <= 1) return n; return n + F(n - 1); — unrolling confirms the closed form F(n) = n(n + 1) / 2.\n3. Its time-complexity recurrence is T(n) = T(n - 1) + c with T(1) = c, solving to O(n) time and O(n) recursive call-stack space."
memoryHook: "To count the total coins in a 5-step staircase (1+2+3+4+5), just count the bottom step (5 coins) and add the smaller 4-step staircase above it: F(n) = n + F(n - 1)!"
version: 1
tags:
  - algorithms
  - recursion
  - recurrence-relation
  - sum-of-n
  - milk-vita
  - written
---

## Problem Statement

Write the **recursive function** for the problem below and find the **recurrence relation** of the function:

$$F(n) = 1 + 2 + 3 + \dots + (n - 1) + n$$

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Counting Bricks in a Growing Staircase:** Imagine building a brick staircase where Step `1` has `1` brick, Step `2` has `2` bricks, Step `3` has `3` bricks, ..., and Step `n` has `n` bricks. You want the total number of bricks in an `n`-step staircase!

**Scene 2 -- Seeing a Smaller Staircase Hidden Inside:** Look at a `5`-step staircase:
- The bottom row alone has **`5`** bricks.
- Everything sitting above the bottom row (`1 + 2 + 3 + 4`) is literally an exact **`4`-step staircase**!
- So `Total bricks for 5 steps = 5 + (Total bricks for 4 steps)`!
- And `Total bricks for 4 steps = 4 + (Total bricks for 3 steps)`, all the way down until a **`1`-step staircase** simply has **`1` brick** (no smaller staircase left!).

**Scene 3 -- Writing That Rule as One Clean Formula:** That single visual insight gives us BOTH the recursive program AND the recurrence relation immediately:
$$\text{Staircase}(n) = n + \text{Staircase}(n - 1), \quad \text{with } \text{Staircase}(1) = 1$$

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Total bricks in an $n$-step staircase | **Function $F(n) = \sum_{i=1}^{n} i$**. |
| `Total(n) = n + Total(n - 1)` | **Value Recurrence Relation**: $F(n) = F(n - 1) + n$ for $n > 1$. |
| A 1-step staircase has exactly 1 brick | **Base Case**: $F(1) = 1$ (or $F(0) = 0$). |
| Each step doing 1 addition + 1 smaller call | **Time Complexity Recurrence**: $T(n) = T(n - 1) + O(1) \implies T(n) = O(n)$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Recursive Function Implementations (C and Python)

#### In C:
```c
int sumN(int n) {
    if (n <= 0) {
        return 0;           // Guard for 0 or negative n
    }
    if (n == 1) {
        return 1;           // Base case: F(1) = 1
    }
    return n + sumN(n - 1); // Recursive step: F(n) = n + F(n - 1)
}
```

#### In Python:
```python
def F(n):
    if n <= 1:
        return max(0, n)
    return n + F(n - 1)
```

### 2. Deriving the Recurrence Relation (Value & Time Complexity)

#### (a) Value Recurrence Relation for $F(n)$
Notice that:
$$F(n) = \underbrace{1 + 2 + 3 + \dots + (n - 1)}_{F(n - 1)} + n$$

Therefore, the exact **recurrence relation** of the function is:

$$F(n) = \begin{cases} 1, & n = 1 \\ F(n - 1) + n, & n > 1 \end{cases}$$

**Solving by Repeated Substitution (Unrolling) to Verify Closed Form:**
$$F(n) = n + F(n - 1)$$
$$= n + (n - 1) + F(n - 2)$$
$$= n + (n - 1) + (n - 2) + \dots + 2 + F(1)$$
$$= n + (n - 1) + \dots + 2 + 1 = \frac{n(n + 1)}{2}$$

*(Check for $n = 5$: $F(5) = 5 + 4 + 3 + 2 + 1 = 15$, and $\frac{5 \times 6}{2} = 15$ ✓!)*

#### (b) Time Complexity Recurrence Relation for `sumN(n)`
Each call performs one comparison and one addition ($O(1)$ constant work, $c$) plus one recursive call on size $n - 1$:

$$T(n) = \begin{cases} c, & n = 1 \\ T(n - 1) + c, & n > 1 \end{cases}$$

Unrolling $n - 1$ times:
$$T(n) = T(1) + (n - 1)c = c \cdot n = \mathbf{\Theta(n)}$$

- **Time Complexity:** $O(n)$
- **Auxiliary Space Complexity:** $O(n)$ (recursion call stack depth $= n$).

### Why This Works & Why Not

- **Why the recurrence relation is $F(n) = n + F(n - 1)$ (and NOT $F(n) = n + (n-1) + F(n-2)$):** The **recurrence relation** defines $F(n)$ in terms of its immediately preceding call $F(n - 1)$. Substituting $F(n - 1) = (n - 1) + F(n - 2)$ is simply the first *unrolling step* used to solve the recurrence!
- **Why in real production code you would use $\frac{n(n+1)}{2}$ instead of recursion:** Recursion takes $O(n)$ time and $O(n)$ stack space (and crashes with a stack overflow around $n \approx 10^5$), whereas Gauss's direct formula `n * (n + 1) / 2` computes the exact same answer in **$O(1)$ time and $O(1)$ space**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the clean recursive function (C or Python) with explicit base case (`n == 1 -> return 1`) and recursive call (`return n + F(n - 1)`).
2. Box the **Value Recurrence Relation** clearly:
   $$F(n) = F(n - 1) + n \quad (n > 1), \quad F(1) = 1$$
3. Also write the **Time Complexity Recurrence** $T(n) = T(n - 1) + O(1) \implies O(n)$ and closed-form check $\frac{n(n+1)}{2}$ so you cover BOTH interpretations of "recurrence relation" an examiner might grade for!

### High-Yield Exam Traps
1. **Omitting the Base Case ($F(1) = 1$):** A recurrence relation without its base case is incomplete—always state $F(1) = 1$ (or $F(0) = 0$) alongside $F(n) = F(n-1) + n$!
2. **Writing Only Value Recurrence or Only Time Recurrence:** Some examiners look for $F(n) = F(n-1) + n$ while others look for $T(n) = T(n-1) + O(1) = O(n)$. Giving both cleanly guarantees 100% full marks!
3. **Confusing Addition with Multiplication:** Check carefully—this is the sum $1 + 2 + \dots + n$ (`n + F(n - 1)`), NOT factorial (`n * F(n - 1)`).
