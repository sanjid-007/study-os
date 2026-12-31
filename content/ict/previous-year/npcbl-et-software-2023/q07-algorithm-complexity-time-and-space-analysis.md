---
id: npcbl-2023-q7
title: Algorithm Complexity (Time & Space) and How to Compute It from Code
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Time & Space Complexity Analysis
itemType: written
category: previous-year
difficulty: medium
examSlug: npcbl-et-software-2023
examInstitute: NPCBL
examPost: Executive Trainee (Software)
examYear: 2023
examDate: "2023-05-26"
examAuthority: IBA
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Algorithm Complexity measures how computational resources—Time (primitive operations) and Space (auxiliary memory)—grow as input size n increases, expressed using Big O notation.\n2. Core loop rules from code: single sequential loop -> O(n); nested dependent/independent loops up to n -> O(n^2); loop multiplying/dividing counter by 2 -> O(log n); sequential code blocks -> ADD (keep largest term); nested blocks -> MULTIPLY.\n3. Common exam trap: a loop running while (i * i <= n) runs sqrt(n) times = O(sqrt(n)), NOT O(n), and an inner loop doubling j inside an outer loop of n runs in O(n log n)!"
memoryHook: "Sequential steps ADD (biggest wins), Nested loops MULTIPLY, Halving/Doubling gives log(n), and always throw away constants and smaller powers!"
tags:
  - time-complexity
  - space-complexity
  - big-o
  - code-analysis
  - algorithms
  - npcbl
  - iba
  - written
---

## Problem Statement

What is **algorithm complexity** (Time Complexity and Space Complexity)? Explain how to determine the **time complexity directly from a piece of code**, illustrating with classic worked code snippets.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Measuring a Recipe Without Using a Stopwatch:** Imagine Rahim wants to compare two ways of finding a friend's phone number inside a paper phone directory of `n` names. Measuring in "seconds" on a stopwatch is unfair—a fast reader might beat a slow reader even with a worse strategy! Instead, Rahim counts **how many pages you flip** as the phone book grows from `100` names to `1,000,000` names:
- **Checking page 1 directly:** Always `1` flip—even if the book has a billion names!
- **Flipping one page at a time from Page 1:** If the book doubles in size, the flips double too (`n` steps).
- **Splitting the book in half every time:** Checking a million names takes only **20 flips** (`log2(1,000,000) ≈ 20`), because every flip throws away HALF the remaining book!
- **Comparing EVERY person with EVERY other person to find duplicate numbers:** For `1,000` names, that's `1,000 x 1,000 = 1,000,000` comparisons—growth explodes quadratically (`n^2`)!

**Scene 2 -- Counting Scratch Paper Too:** Along with counting **flips (time)**, Rahim also checks how much **extra scratch paper (space)** each method needs—just one sticky note (`constant space`) vs. photocopying the whole phone book (`linear space`)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Counting page flips instead of stopwatch seconds | **Time Complexity ($T(n)$)** — machine-independent count of primitive operations as a function of input size $n$. |
| Counting extra scratch paper used alongside the book | **Space Complexity ($S(n)$)** — total/auxiliary RAM used (variables, arrays, recursion stack). |
| Always 1 flip regardless of book size | **Constant Time — $O(1)$**. |
| Splitting the book in half each step | **Logarithmic Time — $O(\log n)$** (e.g., Binary Search). |
| Checking every name once in order | **Linear Time — $O(n)$**. |
| Comparing every person against every other person | **Quadratic Time — $O(n^2)$**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition
**Algorithm Complexity** evaluates the efficiency of an algorithm by expressing how its resource consumption scales with input size $n$:
1. **Time Complexity:** Number of elementary operations executed as a function of $n$ (worst-case $O$, average-case, best-case $\Omega$).
2. **Space Complexity:** Total memory required as a function of $n$ (input storage + **auxiliary space** for temporary arrays, variables, and call-stack frames).

### Core Rules for Computing Time Complexity from Code
1. **Constant Statements:** Assignments, arithmetic, comparisons, and array indexing take **$O(1)$**.
2. **Sequential Blocks (Addition Rule):** If Block A takes $O(f(n))$ and Block B takes $O(g(n))$, together they take **$O(\max(f(n), g(n)))$** (keep only the fastest-growing dominant term).
3. **Nested Loops (Multiplication Rule):** Multiply the iteration count of the outer loop by the inner loop's work.
4. **Drop Constants & Lower-Order Terms:** $3n^2 + 7n + 15 \rightarrow O(n^2)$.

### Five High-Yield Exam Code Patterns (Step-by-Step Analysis)

#### Pattern 1: Single Linear Loop -> **$O(n)$**
```c
int sum = 0;                 // O(1)
for (int i = 0; i < n; i++)  // Runs n times
    sum += arr[i];           // O(1) per iteration
```
- Total work: $1 + c \cdot n = \mathbf{O(n)}$ time, **$O(1)$** space.

#### Pattern 2: Triangular Nested Loop -> **$O(n^2)$**
```c
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        // O(1) work
    }
}
```
- Exact iteration count: $(n - 1) + (n - 2) + \dots + 1 = \frac{n(n - 1)}{2} = \frac{n^2 - n}{2} = \mathbf{O(n^2)}$.

#### Pattern 3: Multiplying / Halving Loop -> **$O(\log n)$**
```c
for (int i = 1; i < n; i = i * 2) {
    // O(1) work
}
```
- After $k$ iterations, $i = 2^k$. Loop stops when $2^k \ge n \implies k = \lceil \log_2 n \rceil = \mathbf{O(\log n)}$.

#### Pattern 4: Linear Outer Loop + Halving Inner Loop -> **$O(n \log n)$**
```c
for (int i = 0; i < n; i++) {        // n times
    for (int j = n; j > 1; j /= 2) { // log2(n) times
        // O(1) work
    }
}
```
- Nested multiplication: $n \times \log_2 n = \mathbf{O(n \log n)}$.

#### Pattern 5: Square-Root Loop -> **$O(\sqrt{n})$**
```c
for (int i = 1; i * i <= n; i++) {
    // O(1) work
}
```
- Stops when $i^2 > n \implies i > \sqrt{n}$, so exact complexity is **$\mathbf{O(\sqrt{n})}$**.

### Growth-Rate Hierarchy (Fastest to Slowest)

$$O(1) < O(\log n) < O(\sqrt{n}) < O(n) < O(n \log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$

### Why This Works & Why Not

- **Why "two nested loops = $O(n^2)$" is NOT always true!** Watch out for two famous counterexamples:
  1. If the inner loop doubles (`j *= 2`), the total is **$O(n \log n)$**, NOT $O(n^2)$!
  2. If the outer loop doubles (`i *= 2`, `i = 1, 2, 4, ..., n`) and the inner loop runs `j = 0..i`, the total work is $1 + 2 + 4 + \dots + n = 2n - 1 = \mathbf{O(n)}$ (a geometric series, NOT $O(n \log n)$!). Always sum the actual iterations mathematically!
- **Why recursive functions also consume hidden Space Complexity:** Even without allocating any array, a recursive function `fact(n)` pushes `n` stack frames onto the call stack, using **$O(n)$ auxiliary space** (whereas an iterative `for` loop uses only **$O(1)$** space!).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Time Complexity** and **Space Complexity** clearly (machine-independent asymptotic scaling with input size $n$).
2. State the 4 analysis rules (**Constant = $O(1)$**, **Sequential = Add/Max**, **Nested = Multiply**, **Drop constants/lower terms**).
3. Walk through 3–4 crisp code snippets (`O(n)`, `O(n^2)` triangular sum $\frac{n(n-1)}{2}$, `O(log n)` doubling/halving, `O(n log n)`) showing exact mathematical derivations!
4. Write the Big O hierarchy line ($O(1) < O(\log n) < O(n) < O(n\log n) < O(n^2) < O(2^n)$).

### High-Yield Exam Traps
1. **Assuming `j = i` to `n` Cuts Complexity Below $O(n^2)$:** No! $\frac{n(n-1)}{2}$ still has an $n^2$ dominant term—dropping the constant $\frac{1}{2}$ leaves **$O(n^2)$**!
2. **Multiplying Sequential Loops:** Two separate loops written one *after* the other (`for i..n` followed by `for j..n`) take $n + n = 2n = \mathbf{O(n)}$, NEVER $O(n^2)$!
3. **Ignoring Recursion Stack Space:** Always count call-stack depth toward **Space Complexity**!
