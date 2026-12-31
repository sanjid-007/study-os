---
id: bpsc-ap-ict-2023-q7b
title: Deadlock-Free Minimum Resource Condition — Proof of r >= p(m - 1) + 1
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Deadlock-Free Resource Allocation Theorem (Pigeonhole Principle)
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 15
hasErrata: false
inMistakeVault: true
quickSummary: "1. In the worst-case deadlock scenario, every one of the p processes holds (m - 1) resources — just 1 short of its maximum need m — tying up p(m - 1) resources with nobody able to finish.\n2. Adding just ONE extra resource guarantees (by the Pigeonhole Principle) that at least one process acquires its m-th resource, completes, and releases all m resources to unblock the rest.\n3. Therefore, the exact condition making the system guaranteed deadlock-free is: r >= p(m - 1) + 1 (equivalently r > p(m - 1), for p >= 1, m >= 1)."
memoryHook: "If 3 painters each need 4 paintbrushes to finish, the worst deadlock happens when each painter hoards 3 brushes (3 x 3 = 9 brushes stuck!) — throw just ONE extra 10th brush onto the table (3*(4-1) + 1 = 10) and one painter finishes, drops all 4 brushes, and saves everyone!"
version: 1
tags:
  - deadlock-free
  - minimum-resources
  - pigeonhole-principle
  - operating-systems
  - resource-allocation
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

A system has **$p$ processes** each needing a **maximum of $m$ resources** and a total of **$r$ resources** available. Which **condition(s) must hold** to make the system **deadlock free**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Worst Possible Brush-Hoarding Gridlock:** Imagine **$p = 3$ painters** working in a studio, and each painter needs **at most $m = 4$ identical paintbrushes** at the same time to finish their painting and return all their brushes cleanly to the central table.

Ask yourself: *What is the absolute MAXIMUM number of brushes that can still end up completely stuck in deadlock?*
- Painter 1 grabs **3 brushes** (1 short of 4) and waits.
- Painter 2 grabs **3 brushes** (1 short of 4) and waits.
- Painter 3 grabs **3 brushes** (1 short of 4) and waits.

Count the brushes currently clutched in their hands: $3 + 3 + 3 = 3 \times (4 - 1) = \mathbf{9}$ brushes! If the studio only owns $9$ brushes, all three painters can freeze forever — each holding 3 brushes and waiting hopelessly for 1 more!

**Scene 2 — The Magic "+1" Tie-Breaker Brush:** Now put **just ONE extra brush** on the table, making **$r = 9 + 1 = 10$ brushes total**! Can deadlock EVER happen now? **Mathematically IMPOSSIBLE!** Even if all three painters try their absolute hardest to hoard $3$ brushes each (using 9 brushes), there is STILL **1 spare brush** left on the table! Whichever painter grabs that 10th brush immediately reaches **4 brushes**, finishes their painting, and returns **all 4 brushes** back to the table! Now Painter 2 grabs one of those 4 brushes, finishes, and returns 4 more — and Painter 3 finishes effortlessly!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| $p = 3$ painters competing for identical brushes | **$p$ concurrent processes** sharing one identical multi-instance resource type. |
| Each painter needs at most $m = 4$ brushes to complete | **Maximum resource demand $m$** per process. |
| Every painter hoarding $(m - 1) = 3$ brushes simultaneously | **Maximum deadlock allocation:** $p(m - 1)$ total resources held with zero completions. |
| Adding 1 spare brush so someone MUST reach $m$ | **Pigeonhole Principle:** $r \ge p(m - 1) + 1$ guarantees at least one process reaches $m$ and finishes! |
| Painter finishing and returning all $m$ brushes to unlock everyone | **Safe Termination Sequence** (no circular wait can permanently lock the system). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Necessary & Sufficient Condition for Guaranteed Deadlock Freedom

Assuming $p \ge 1$ processes, each requiring at most $m \ge 1$ identical (non-preemptible, mutually exclusive) resource instances, and $r$ total instances available, the system is **guaranteed to be deadlock-free** if and only if:

$$r \ge p(m - 1) + 1$$

*(Equivalently written as a strict inequality over integers: $r > p(m - 1)$, or rearranged as $r \ge pm - p + 1$.)*

### Formal Proof (Worst-Case Construction + Pigeonhole Principle)

1. **Maximum Resources That Can Still Deadlock (Necessity):**
   - Suppose we allocate $(m - 1)$ resources to each of the $p$ processes (strictly 1 less than each process's maximum requirement $m$).
   - Total resources allocated = $p(m - 1)$.
   - If $r \le p(m - 1)$, there can be **0 free resources remaining** while every single process still needs at least $1$ more resource to finish and refuses to release its $(m - 1)$ held resources $\implies$ **Deadlock IS possible!**

2. **Adding One More Resource Guarantees Completion (Sufficiency via Pigeonhole Principle):**
   - Now suppose $r \ge p(m - 1) + 1$.
   - Even if every process attempts to hoard as many resources as possible without completing, at most $p(m - 1)$ resources can be held while all processes remain incomplete.
   - Therefore, at least:
     $$r - p(m - 1) \ge 1$$
     resource **must remain free** (or one process must already hold $m$ resources!).
   - That extra resource lets at least one process $P_i$ reach its full maximum need $m$, run to completion, and **release all $m$ resources** back to the system pool.
   - Now at least $m \ge 1$ resources are free for the remaining $(p - 1)$ processes (and clearly $r \ge (p - 1)(m - 1) + 1$ holds even more strongly!). By induction, **every process is guaranteed to finish — deadlock is impossible!**

### Generalization for Unequal Process Demands *(High-Yield Exam Extension!)*

If $p$ processes have **different** maximum needs $m_1, m_2, \dots, m_p$, the exact same Pigeonhole Proof gives:

$$r \ge \sum_{i=1}^{p} (m_i - 1) + 1$$

### Worked Numerical Verification Examples

| Scenario | Given | Worst-Case Deadlock Resources | Minimum Deadlock-Free $r$ |
|---|---|---|---|
| **Example 1** | $p = 3$ processes, max $m = 4$ tape drives each | $3 \times (4 - 1) = 9$ | $r \ge 9 + 1 = \mathbf{10}$ |
| **Example 2** | $p = 5$ processes, max $m = 2$ printers each | $5 \times (2 - 1) = 5$ | $r \ge 5 + 1 = \mathbf{6}$ |
| **Edge Case ($m = 1$)** | $p = 10$ processes, max $m = 1$ resource each | $10 \times (1 - 1) = 0$ | $r \ge 0 + 1 = \mathbf{1}$ *(only 1 needed!)* |
| **Inverse Question** | $r = 12$ resources, each needs max $m = 4$: find max safe $p$ | $12 \ge p(3) + 1 \implies 3p \le 11$ | $p \le \lfloor 11/3 \rfloor = \mathbf{3}$ processes! |

### Why This Works & Why Not

- **Why $r = p \cdot m$ is wasteful overkill:** Giving every process its full max $m$ simultaneously ($r = 3 \times 4 = 12$) also avoids deadlock, *but* it wastes $(p - 1)$ expensive resources! Because processes can finish sequentially one after another, $r = p(m - 1) + 1 = 10$ is the **tight exact minimum**!
- **Why $r = p(m - 1)$ is NOT safe:** Even though deadlock might not occur *every* run (if one process finishes early), an unlucky interleaving CAN hand $(m - 1)$ to every process simultaneously — so $r = p(m - 1)$ **cannot guarantee** deadlock freedom!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the exact worst-case deadlock allocation clearly: allocate $(m - 1)$ resources to each of the $p$ processes $\implies p(m - 1)$ resources tied up in deadlock.
2. Explain the **+1 Pigeonhole step**: adding 1 more resource guarantees at least one process reaches $m$, finishes, and releases all $m$ resources back to unblock the rest.
3. Box the final inequality cleanly:
   $$r \ge p(m - 1) + 1$$
4. Add one tiny concrete numeric check ($p = 3, m = 4 \implies r \ge 10$) and note the general unequal-needs formula $r \ge \sum (m_i - 1) + 1$.

### High-Yield Exam Traps
- **Trap 1 — Writing $r \ge p \cdot m$ instead of $r \ge p(m - 1) + 1$:** $r \ge p \cdot m$ is *sufficient* but far too loose (not the tight boundary condition)! Always derive and state **$r \ge p(m - 1) + 1$**!
- **Trap 2 — Dropping the `+ 1` or writing `>` with `+ 1`:**
  - Correct: **$r \ge p(m - 1) + 1$** OR **$r > p(m - 1)$** (for integers).
  - Wrong: $r \ge p(m - 1)$ (allows deadlock!) or $r > p(m - 1) + 1$ (misses the exact valid minimum $r = p(m - 1) + 1$!).
- **Trap 3 — Reversing $p$ and $m$:** Double-check with $p = 10, m = 1$: if each process needs only $1$ resource, you only need $1$ total resource! Plugging into $p(m - 1) + 1$ gives $10(0) + 1 = 1$ (CORRECT!), whereas accidentally flipping to $m(p - 1) + 1$ would give $1(9) + 1 = 10$ (WRONG!).
