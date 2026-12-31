---
id: bpsc-ap-cse-2023-q1a
title: Derivation of Merge Sort Recurrence Relation T(n) = 2T(n/2) + n
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Divide and Conquer & Recurrence Relations
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Merge Sort divides an array of size n into two equal halves in O(1) time, recursively sorts both halves in 2*T(n/2) time, and merges the two sorted halves in O(n) linear time.\n2. Summing these three costs yields the recurrence T(n) = 2T(n/2) + n (with base case T(1) = O(1)).\n3. Solving this recurrence via the Recursion Tree or Master Theorem (Case 2: a=2, b=2, f(n)=n) proves Merge Sort runs in O(n log n) in best, average, and worst cases."
memoryHook: "Sorting a stack of n exam papers by splitting it in half for two helpers (2*T(n/2)) and then zipping their two neatly sorted piles together by glancing at each sheet once (+ n) gives T(n) = 2T(n/2) + n!"
version: 1
tags:
  - merge-sort
  - recurrence-relation
  - divide-and-conquer
  - master-theorem
  - algorithms
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

The complexity of merge sort is $T(n) = 2T\!\left(\frac{n}{2}\right) + n$. Explain how the above equation is derived. *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — One Massive Pile of Unsorted Exam Scripts:** Imagine you are an exam coordinator handed a towering stack of $n$ shuffled answer sheets numbered by roll number, and you must arrange them from smallest to largest. Sorting all $n$ sheets by yourself feels overwhelming.

**Scene 2 — Split, Delegate, and Zip Back Together:** Instead of struggling alone, you invent a clever three-step teamwork plan:
1. **Cut the Stack in Half (Instant Effort):** You quickly count to the middle and split the pile of $n$ sheets into two equal smaller stacks of size $n/2$. Finding the middle takes a single quick glance — virtually zero time compared to the pile size.
2. **Hand Each Half to Two Helpers:** You hand the left pile of $n/2$ sheets to Helper A and the right pile of $n/2$ sheets to Helper B, asking both of them to use the *exact same strategy* (and if their pile is still big, they split and delegate too, all the way down to single-sheet piles, which are already sorted!). Because both helpers solve the exact same problem on half the sheets, their combined effort is **two times** the effort of sorting $n/2$ sheets.
3. **Zip the Two Sorted Piles Together (One Pass Over All $n$ Sheets):** Helper A and Helper B hand back two *already sorted* piles. Now merging them into one final sorted stack is effortless: you compare only the **top sheet** of Left and the **top sheet** of Right, pick whichever roll number is smaller, lay it in the final stack, and repeat until every sheet is placed. Each of the $n$ sheets is picked up and placed down exactly once — so this zipping step takes effort directly proportional to $n$.

**Scene 3 — The Total Effort Formula:** Adding up the three pieces — instant split + two half-size recursive jobs + one clean zip across all $n$ sheets — gives the exact total-effort equation!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Total effort to sort $n$ exam sheets | **Time Complexity Function $T(n)$** |
| Single sheet already sorted on its own | **Base Case:** $T(1) = \Theta(1)$ (constant time) |
| Splitting the stack at the midpoint | **Divide Step:** $mid = \lfloor(low + high)/2\rfloor$, cost $D(n) = \Theta(1)$ |
| Two helpers sorting two half-size piles using the same rule | **Conquer Step:** two recursive calls on size $n/2$, cost $2T(n/2)$ |
| Comparing top sheets and zipping both sorted piles in one pass | **Combine (Merge) Step:** linear merge scan, cost $C(n) = \Theta(n)$ |
| Counting total work across every level of helper delegation | **Recursion Tree / Master Theorem** yielding $\Theta(n \log_2 n)$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Merge Sort Pseudocode (Showing Where Each Term Comes From)

```text
MERGE-SORT(A, low, high):
    if low >= high:                     // Base case: 0 or 1 element -> O(1)
        return
    mid = floor((low + high) / 2)       // 1. Divide step           -> O(1)
    MERGE-SORT(A, low, mid)             // 2a. Conquer left half    -> T(n/2)
    MERGE-SORT(A, mid + 1, high)        // 2b. Conquer right half   -> T(n/2)
    MERGE(A, low, mid, high)            // 3. Combine step          -> O(n)
```

### Step-by-Step Derivation of $T(n) = 2T(n/2) + n$

Let $T(n)$ denote the running time of Merge Sort on an input array of $n$ elements. For any Divide-and-Conquer algorithm, total time is the sum of its three phases:

$$T(n) = D(n) + \text{Conquer}(n) + C(n)$$

1. **Base Case ($n \le 1$):** An array with $0$ or $1$ element is already sorted; the `if` check returns immediately in constant time:
   $$T(1) = c_0 = \Theta(1)$$

2. **Divide Step — $D(n) = \Theta(1)$:** Computing the midpoint index $mid = \lfloor(low + high)/2\rfloor$ requires one addition and one division regardless of $n$:
   $$D(n) = c_1 = \Theta(1)$$

3. **Conquer Step — $2T(n/2)$:** Merge Sort makes **two** recursive calls, each operating on an independent subarray of half the size ($n/2$):
   $$\text{Conquer}(n) = T\!\left(\frac{n}{2}\right) + T\!\left(\frac{n}{2}\right) = 2T\!\left(\frac{n}{2}\right)$$

4. **Combine (Merge) Step — $C(n) = \Theta(n)$:** The `MERGE` procedure maintains two pointers (`i` on the left sorted half, `j` on the right sorted half). At every step, it compares `A[i]` and `A[j]`, copies the smaller element into a temporary array, and advances that pointer by $1$. Since each of the $n$ elements is copied into the temporary array once and copied back into `A` once (using at most $n - 1$ comparisons), the merge takes strictly linear time:
   $$C(n) = c_2 \cdot n = \Theta(n)$$

5. **Summing All Three Terms:**
   $$T(n) = 2T\!\left(\frac{n}{2}\right) + c_2 n + c_1$$
   Dropping lower-order constants ($c_1$ is absorbed into $\Theta(n)$ and normalizing $c_2 = 1$ for asymptotic analysis) produces the standard Merge Sort recurrence relation:
   $$T(n) = 2T\!\left(\frac{n}{2}\right) + n, \qquad T(1) = 1$$

### Solving the Recurrence to $\Theta(n \log n)$ (Bonus Verification)

#### Method 1: Recursion Tree
```text
Level 0:               [ n ]                     -> work = n
                      /     \
Level 1:         [n/2]       [n/2]               -> work = n/2 + n/2 = n
                 /   \       /   \
Level 2:      [n/4] [n/4] [n/4] [n/4]            -> work = 4 * (n/4) = n
                ...   ...   ...   ...
Level k:     [1] [1] [1] ... (n leaves)          -> work = n * T(1) = n
```
- The tree stops when $\frac{n}{2^k} = 1 \implies k = \log_2 n$.
- Total levels = $\log_2 n + 1$, and each level performs exactly $n$ units of work:
  $$T(n) = n \log_2 n + n = \Theta(n \log n)$$

#### Method 2: Master Theorem
Comparing $T(n) = aT(n/b) + f(n)$ with $T(n) = 2T(n/2) + n$:
- $a = 2$, $b = 2$, $f(n) = n$.
- Compute $n^{\log_b a} = n^{\log_2 2} = n^1 = n$.
- Since $f(n) = \Theta(n^{\log_b a})$, **Master Theorem Case 2** applies directly:
  $$T(n) = \Theta\!\left(n^{\log_b a} \log n\right) = \Theta(n \log n)$$

### Why This Works & Why Not

- **Why Merge Sort guarantees $\Theta(n \log n)$ even in the worst case:** Unlike Quick Sort (whose pivot can split unevenly into $1$ and $n-1$, degrading to $T(n) = T(n-1) + n = \Theta(n^2)$), Merge Sort *always* splits at the exact midpoint $n/2$, forcing the recursion tree depth to stay strictly $\log_2 n$.
- **Why Merge Sort needs $O(n)$ extra space:** Merging two halves cleanly in linear time requires an auxiliary array of size $n$ (in-place merging without extra memory becomes much slower or far more complex in practice).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the 4-line Merge Sort pseudocode (Divide, two recursive calls, Merge).
2. Break down each term explicitly: **Divide** = $\Theta(1)$, **Conquer** = $2T(n/2)$, **Combine/Merge** = $\Theta(n)$, and **Base Case** $T(1) = \Theta(1)$.
3. Combine them clearly into $T(n) = 2T(n/2) + n$, and add a quick **Recursion Tree** or **Master Theorem** check concluding $T(n) = \Theta(n \log n)$ for full polish.

### High-Yield Exam Traps
- **Trap 1 — Skipping the derivation and only solving the recurrence:** The question specifically asks *how the equation is derived*! Always explain **why** the coefficient `2`, subproblem size `n/2`, and additive `+ n` appear from the Divide, Conquer, and Merge steps first.
- **Trap 2 — Claiming Divide takes $O(n)$ time:** Finding the midpoint of an array is simple index arithmetic `mid = (low + high) / 2` — it takes **$O(1)$**, NOT $O(n)$! The $+ n$ term comes strictly from the **Merge** step.
