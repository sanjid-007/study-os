---
id: titas-2024-q9
title: Polynomial-Time Reduction (A <=_p B) -- Which Problem Is Harder, Easier, or Better & Why?
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Computational Complexity & Polynomial-Time Reductions
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 11
hasErrata: false
inMistakeVault: true
quickSummary: "1. 'Problem A reduces to Problem B in polynomial time' (written A <=_p B) means any instance x of A can be transformed in polynomial time f(x) into an instance of B with the exact same YES/NO answer -- so a solver for B can immediately solve A.\n2. Complexity Direction Rule (CRITICAL!): B is AT LEAST AS HARD AS A (equivalently, A is NO HARDER than B). Therefore: (a) Easiness flows BACKWARD (B in P => A in P); (b) Hardness flows FORWARD (A is NP-hard => B is NP-hard).\n3. Which is 'better'? Depends on your goal: If you want an EASIER problem to solve, A is better (at least as easy as B); if you want a MORE POWERFUL / GENERAL solver (one algorithm solving both!), B is better because solving B in polynomial time automatically solves A too!"
memoryHook: "Think of the '<=' symbol literally as 'easier than or equal to' (A <=_p B): if you can quickly translate a Bangla exam (A) into an English exam (B) and pass B, then B is at least as hard/powerful as A -- easiness flows backward (B easy -> A easy) and hardness flows forward (A hard -> B hard)!"
version: 1
tags:
  - polynomial-reduction
  - complexity-theory
  - np-completeness
  - p-vs-np
  - algorithms
  - titas-gas
  - buet
  - written
---

## Problem Statement

Problem **$A$ reduces to Problem $B$ in polynomial time** ($A \le_p B$). Between $A$ and $B$, **which problem is harder / easier ("better") and why?** Explain all complexity implications carefully.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Using a Smart Calculator for Problem $B$ to Solve Problem $A$.**
Suppose **Problem $A$** is *"Find the area of a square"* and **Problem $B$** is *"Find the area of any rectangle."*
Can you quickly convert ANY square problem ($A$, side `s`) into a rectangle problem ($B$, length `s`, width `s`) in 1 second, feed it to a Rectangle Solver, and read back the exact right answer? **YES!** That means **Square ($A$) reduces to Rectangle ($B$)** ($A \le_p B$)!

**Scene 2: Now Ask "Which Problem Is Harder, and Which Is Better?"**
Look closely at our Square ($A$) $\le_p$ Rectangle ($B$) example — the direction becomes crystal clear in one second:
- **Which problem is HARDER (more general / more powerful)?** **Problem $B$ (Rectangle)** is *at least as hard* as Problem $A$ (Square), because anything that solves $B$ automatically solves $A$ as a tiny special case!
- **Which problem is EASIER?** **Problem $A$ (Square)** is *no harder* than Problem $B$!
- **Watch how knowledge flows in TWO strict one-way streets:**
  1. **Easiness Flows BACKWARD ($B \to A$):** If we discover a fast algorithm for $B$ (Rectangles), we *automatically* get a fast algorithm for $A$ (Squares)!
  2. **Hardness Flows FORWARD ($A \to B$):** If $A$ is famously impossible/hard to solve fast, then $B$ MUST be **at least as hard** too — because if $B$ were easy, we could cheat and solve the hard problem $A$ easily via $B$! (Contradiction!)

**Scene 3: Watch Out for the Classic Backward Trap!**
What if we know $B$ is a super-hard NP-Complete problem, and $A \le_p B$? Does that mean $A$ is hard too? **NO!!** Remember $A$ could be as trivial as *"Check if a number is even"* — you can trivially translate an even-number check into a giant SAT puzzle ($B$), yet checking evenness is STILL super easy! Hardness **NEVER** flows backward from $B$ to $A$!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Complexity Theory Term & What It Does |
|---|---|
| Quick 1-second translator turning any $A$-input into a $B$-input | **Polynomial-Time Reduction ($A \le_p B$):** A polynomial-time computable function $f$ such that $x \in A \iff f(x) \in B$ |
| Calling the $B$-machine after translating $x \mapsto f(x)$ | **Reduction Oracle Composition:** Total time for $A$ = $\text{Poly}(\text{translate } f) + \text{Time}(B)$ |
| $B$ can solve everything $A$ can (and possibly more) | **Relative Hardness ($A \le_p B$):** $B$ is **at least as hard as** $A$ ($A$ is no harder than $B$) |
| Fast $B$ $\implies$ fast $A$ | **Closure Under Polynomial Reduction (`B in P => A in P`):** Easiness flows **backward** |
| Hard $A$ $\implies$ hard $B$ | **NP-Hardness Proof Rule (`A is NP-hard and A <=_p B => B is NP-hard`):** Hardness flows **forward** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Definition of Polynomial-Time Reduction ($A \le_p B$)

A decision problem $A$ is **polynomial-time Karp-reducible** to problem $B$, denoted **$A \le_p B$**, if there exists a deterministic polynomial-time computable transformation function $f: \Sigma^* \to \Sigma^*$ such that for every input string $x$:

$$x \in A \iff f(x) \in B$$

```text
   Input x (for A) ---> [ Poly-Time Transformer f ] ---> f(x) ---> [ Solver for B ] ---> YES / NO
                                                                                         (Exact answer for A!)
```

Because running $f$ takes polynomial time $O(|x|^k)$, the size of $f(x)$ is also polynomial ($|f(x)| \le O(|x|^k)$). Therefore:
- If $B$ has a polynomial-time algorithm running in $O(m^c)$, then composing $f$ with $B$'s solver solves $A$ in $O((|x|^k)^c) = O(|x|^{kc})$ — still **polynomial time**!

---

### Exact Complexity Implications (Both Valid Ways to Answer "Which Is Better?")

Because the word **"better"** depends on the engineering/theoretical context, a complete, airtight answer states **both perspectives** cleanly:

| Criterion / Context | Winner ("Better") | Rigorous Reason |
|---|---|---|
| **1. Which is EASIER to solve (lower computational difficulty)?** | **$A$ is better (easier / no harder)** | Since $A \le_p B$, $A$ is **at most as hard as $B$**. If $B \in P$, then $A \in P$ is guaranteed; even if $B$ is NP-Complete, $A$ might still be easy ($A \in P$)! |
| **2. Which solver is MORE POWERFUL / GENERAL (reusable tool)?** | **$B$ is better (more general solver)** | Solving **$B$** efficiently automatically gives you a polynomial-time solver for **$A$** (for free via $f$), whereas solving $A$ alone does **NOT** tell you how to solve $B$! |
| **3. Relative Hardness Ranking** | **$B$ is at least as hard as $A$** | By contrapositive: if $A$ has no polynomial-time algorithm (e.g., $A$ is **NP-Hard**), then $B$ CANNOT have a polynomial-time algorithm either (**$B$ is also NP-Hard**). |

---

### The 4 Ironclad Rules of $A \le_p B$ (Memorize This Table!)

| Known Fact | Valid Conclusion Under $A \le_p B$? | Direction |
|---|---|---|
| **$B \in P$** (easy) | **$A \in P$** (Guaranteed **TRUE!**) | Easiness flows **Backward** ($B \to A$) |
| **$A$ is NP-Hard** (hard) | **$B$ is NP-Hard** (Guaranteed **TRUE!**) | Hardness flows **Forward** ($A \to B$) |
| **$A \in P$** (easy) | Tells us **NOTHING** about $B$ ($B$ could be in $P$ OR NP-Hard!) | Easiness does **NOT** flow forward |
| **$B$ is NP-Complete** (hard) | Tells us $A \in NP$, **NOT** that $A$ is NP-Hard ($A$ could still be trivial in $P$!) | Hardness does **NOT** flow backward |

### Why This Works & Why Not

- **Why the notation uses `<=` (`A <=_p B`) on purpose:** Complexity theorists specifically chose the less-than-or-equal sign **`<=`** to mean **"difficulty($A$) $\le$ difficulty($B$)"** (up to polynomial overhead)! Just like $3 \le 10$ means $10$ is at least as big as $3$, **$A \le_p B$ literally reads "$A$ is no harder than $B$"**!
- **Why you MUST NEVER reduce the wrong way when proving a new problem $X$ is NP-Hard:** To prove a new problem $X$ is **NP-Hard**, you MUST reduce a **KNOWN NP-Complete problem (like `3-SAT`) TO $X$** (`3-SAT <=_p X`), NEVER `X <=_p 3-SAT`! Reducing `X <=_p 3-SAT` only proves $X \in NP$ — even sorting an array reduces to `3-SAT`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Define $A \le_p B$ formally** ($x \in A \iff f(x) \in B$ in polynomial time) and draw the tiny 2-box reduction pipeline (`x -> [f] -> f(x) -> [Solver B] -> Answer for A`).
2. **State the fundamental hardness inequality unmistakably:** **$B$ is at least as hard as $A$** ($A$ is no harder than $B$).
3. **Answer "Which is better?" from BOTH clear perspectives:**
   - **Easier to solve:** **$A$** (if $B \in P$, then $A \in P$).
   - **More powerful/general solver to invest in:** **$B$** (an efficient solver for $B$ solves BOTH $B$ and $A$!).
4. **State BOTH valid inference rules clearly** (**$B \in P \implies A \in P$** and **$A \text{ NP-Hard} \implies B \text{ NP-Hard}$**) and explicitly warn against the false converse (**$B \text{ NP-Complete} \not\implies A \text{ NP-Hard}$**)!

### High-Yield Exam Traps
1. **Reversing the Hardness Direction (The #1 Exam Trap!):** Students frequently read *"A reduces to B"* and mistakenly think *"A is bigger/harder than B"*! **WRONG!** Always read **`<=_p`** literally as **"A is easier than or equal to B"** — **$B$ is the harder, more general problem!**
2. **Claiming "$B$ is NP-Complete and $A \le_p B \implies A$ is NP-Hard":** **MATHEMATICALLY FALSE!** Any trivial problem in $P$ (like checking if $x$ is even) reduces in polynomial time to `3-SAT` (an NP-Complete problem), yet remains trivially solvable in $O(1)$ time! Hardness flows **ONLY forward ($A \to B$)**, never backward!
3. **Forgetting the Polynomial-Time Requirement on $f$:** If the reduction $f$ itself took exponential time $O(2^n)$, reducing $A$ to $B$ would prove nothing — $f$ could just brute-force solve $A$ by itself! That is why $f$ MUST run in **polynomial time**.
