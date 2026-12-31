---
id: titas-2024-q1a
title: Circular Wait Deadlock -- Definition, Resource Allocation Cycle & Prevention by Resource Ordering
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Deadlock & Circular Wait
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Circular Wait is the 4th Coffman necessary condition for deadlock: a closed chain of waiting processes {P0, P1, ..., Pn} exists where P0 waits for a resource held by P1, P1 waits for a resource held by P2, ..., and Pn waits for a resource held by P0.\n2. Visually, Circular Wait creates a closed directed cycle in a Wait-For Graph (P0 -> P1 -> ... -> Pn -> P0) and in a Resource Allocation Graph (RAG).\n3. The cleanest, most practical Deadlock Prevention method breaks Circular Wait via Total Resource Ordering: assign every resource type a unique rank F(Ri) and require every process to acquire locks strictly in increasing order (F(R_next) > F(R_held)), making any cycle mathematically impossible!"
memoryHook: "Five philosophers sitting around a round table, each holding their LEFT chopstick and staring endlessly at their neighbor's RIGHT chopstick -- just number the chopsticks 1 to 5 and require everyone to grab the LOWER-numbered chopstick first, and the deadly circle snaps forever!"
version: 1
tags:
  - circular-wait
  - deadlock
  - resource-ordering
  - wait-for-graph
  - operating-systems
  - titas-gas
  - buet
  - written
---

## Problem Statement

Explain **Circular Wait Deadlock** with a clear diagram, concrete example, and proof of how **strict resource ordering** prevents it.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Three Friends Sitting at a Round Dinner Table.**
Imagine three hungry friends — **Ali**, **Bina**, and **Chandan** — sitting around a circular table with **three shared serving utensils** placed between them: a **Spoon**, a **Fork**, and a **Knife**. Every dish requires **2 utensils** to serve.
- Ali picks up the **Spoon** and waits for Bina to put down the **Fork**.
- Bina picks up the **Fork** and waits for Chandan to put down the **Knife**.
- Chandan picks up the **Knife** and waits for Ali to put down the **Spoon**!

Look around the table: Ali waits for Bina, Bina waits for Chandan, and Chandan waits right back for Ali! Nobody can finish eating, so nobody puts their utensil down — **all three starve forever in a closed circle!** That exact closed loop of waiting is **Circular Wait Deadlock**.

**Scene 2: The Genius One-Line Rule That Breaks the Circle Forever.**
Now the host stamps a permanent number on each utensil: **Spoon = `#1`**, **Fork = `#2`**, **Knife = `#3`**, and announces ONE simple rule: *"Whenever you need two utensils, you MUST always pick up the **smaller-numbered** utensil first!"*
Watch what happens now:
- Ali (`#1`, `#2`) asks for `#1` first.
- Bina (`#2`, `#3`) asks for `#2` first.
- Chandan (`#3`, `#1`) is **NO LONGER ALLOWED** to pick up `#3` first! He MUST ask for `#1` first!
So `#3` (the Knife) stays completely free! Bina immediately grabs `#3`, finishes her meal, puts down `#2` and `#3`, Ali grabs `#2`, finishes, and Chandan eats right after! A closed loop can **never** form again!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact OS Term & What It Does |
|---|---|
| Closed ring of friends each holding 1 utensil and waiting for the next | **Circular Wait Condition (4th Coffman Condition):** Closed chain $P_0 \to P_1 \to \dots \to P_n \to P_0$ of blocked processes |
| Drawing arrows from each waiting friend to the person blocking them | **Wait-For Graph (WFG) Cycle:** Closed directed loop proving circular dependency |
| Stamping `#1, #2, #3` on utensils & requiring low-to-high pickup | **Total Ordering of Resources ($F: R \to \mathbb{N}$):** Processes must request resources strictly in ascending order ($F(R_j) > F(R_i)$) |
| Why no closed circle can ever exist with strictly increasing numbers | **Proof by Contradiction:** A cycle would require $F(R_0) < F(R_1) < \dots < F(R_n) < F(R_0)$, which is mathematically impossible! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Definition of Circular Wait

**Circular Wait** is the fourth of the four **Coffman Necessary Conditions** for deadlock (alongside **Mutual Exclusion**, **Hold and Wait**, and **No Preemption**). Formally, Circular Wait holds when there exists a closed set of waiting processes $\{P_0, P_1, \dots, P_n\}$ ($n \ge 1$) such that:
- $P_0$ holds resource $R_0$ and waits for resource $R_1$ held by $P_1$,
- $P_1$ holds resource $R_1$ and waits for resource $R_2$ held by $P_2$,
- $\dots$
- $P_n$ holds resource $R_n$ and waits for resource $R_0$ held by $P_0$.

### Resource Allocation Graph (RAG) & Wait-For Graph (WFG) Diagrams

```text
   Resource Allocation Graph (3-Process Cycle)         Equivalent Wait-For Graph (WFG)

        Assigned              Waiting
  [ R0 ] ---------> ( P0 ) -------------> [ R1 ]            ( P0 ) -------> ( P1 )
    ^                                       |                  ^               |
    | Waiting                               | Assigned         |               |
    |                                       v                  +---- ( P2 ) <--+
  ( P2 ) <--------- [ R2 ] <------------- ( P1 )
          Assigned              Waiting                    Closed Cycle: P0 -> P1 -> P2 -> P0
```

### Concrete Code Example (Two Threads Deadlocking via Circular Wait)

```c
// Thread 1                          // Thread 2
lock(mutex_A);                       lock(mutex_B);      // Both succeed!
lock(mutex_B); // WAITS for T2!      lock(mutex_A);      // WAITS for T1! -> DEADLOCK!
```

**Fixed Version (Strict Lock Ordering: Always lock `mutex_A` (`#1`) BEFORE `mutex_B` (`#2`)):**
```c
// Thread 1                          // Thread 2
lock(mutex_A);                       lock(mutex_A);      // Only 1 acquires mutex_A; other waits!
lock(mutex_B);                       lock(mutex_B);      // Winner gets mutex_B, finishes, unlocks both!
```

### Mathematical Proof That Strict Resource Ordering Prevents Circular Wait

1. Assign every resource type $R_k$ a unique integer rank $F(R_k) \in \mathbb{N}$ (e.g., `F(Disk) = 1`, `F(Printer) = 2`, `F(Tape) = 3`).
2. **Protocol Rule:** A process holding resource $R_i$ may only request a new resource $R_j$ if **$F(R_j) > F(R_i)$**.
3. **Proof by Contradiction:** Suppose a Circular Wait cycle still occurred: $P_0$ holds $R_0$ waiting for $R_1$, $P_1$ holds $R_1$ waiting for $R_2$, ..., and $P_n$ holds $R_n$ waiting for $R_0$.
   - By the Protocol Rule, every wait step requires strictly increasing rank:
     $$F(R_0) < F(R_1) < F(R_2) < \dots < F(R_n) < F(R_0)$$
   - By transitivity of $<$, this implies **$F(R_0) < F(R_0)$** — a mathematical **contradiction**!
4. Therefore, **Circular Wait can NEVER occur**, and since all 4 Coffman conditions are required simultaneously, **Deadlock is 100% prevented!** $\blacksquare$

### Why This Works & Why Not

- **Why breaking Circular Wait is the #1 preferred prevention method in real OS kernels (Linux, databases):** Breaking **Mutual Exclusion** is impossible for printers/write-locks; breaking **Hold & Wait** wastes resources by locking everything upfront; breaking **No Preemption** risks corrupting half-written state. **Lock Ordering** (breaking Circular Wait) preserves full mutual exclusion and high concurrency with **zero runtime tracking overhead**!
- **Why Circular Wait alone does NOT automatically guarantee deadlock if resources have *multiple instances*:** If there are *two* identical printers in `R1`, and `P3` (outside the cycle) holds the second printer and soon releases it, `P0` receives that freed printer and the cycle dissolves without deadlock! A cycle is sufficient for deadlock **only when every resource in the cycle has a single instance**.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Define Circular Wait formally** ($P_0 \to P_1 \to \dots \to P_n \to P_0$) and identify it as one of the **4 Coffman Necessary Conditions** for deadlock.
2. **Draw BOTH the RAG cycle and Wait-For Graph cycle** (2 or 3 processes) + the tiny 2-thread `lock(A)/lock(B)` vs. `lock(B)/lock(A)` example!
3. **State and prove the Prevention Solution (Strict Resource Ordering):** Assign rank $F(R_i)$ -> require strictly ascending acquisition -> show the 2-line contradiction $F(R_0) < \dots < F(R_0)$!

### High-Yield Exam Traps
1. **Forgetting the Other 3 Necessary Conditions:** Circular Wait causes deadlock ONLY when **Mutual Exclusion**, **Hold & Wait**, and **No Preemption** ALSO hold simultaneously! (In fact, Circular Wait logically implies Hold & Wait!)
2. **Mixing Up RAG Edge Directions:**
   - **Process $\to$ Resource (`P -> R`)** = **Request / Waiting Edge**
   - **Resource $\to$ Process (`R -> P`)** = **Assignment / Held-By Edge**
   Reversing arrow directions ruins the graph!
3. **Forgetting That Multi-Instance Resources Can Have a Cycle Without Deadlock:** Mentioning the single-instance vs. multi-instance distinction earns instant BUET-level respect!
