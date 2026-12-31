---
id: ntrca18-at-2024-q6
title: Algorithm & Flowchart to Find the GCD (Greatest Common Divisor) of Two Numbers
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: GCD Algorithm & Flowchart
itemType: written
category: previous-year
examSlug: ntrca-18-asst-teacher-ict-2024
examInstitute: 18th NTRCA
examPost: Assistant Teacher (ICT)
examYear: 2024
examDate: "2024-07-12"
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. GCD (Greatest Common Divisor) is the largest positive integer that divides both numbers a and b with zero remainder (e.g., GCD(12, 18) = 6).\n2. Method A (Simple Countdown): Set s = min(a, b); while (a mod s != 0 OR b mod s != 0), decrement s = s - 1; print s. Time complexity O(min(a, b)).\n3. Method B (Euclidean Algorithm -- optimal): Repeat r = a mod b, a = b, b = r while b != 0; when b == 0, print a. Time complexity O(log(min(a, b)))."
memoryHook: "Tiling a 12m x 18m room with the largest possible square tiles: either test square sizes shrinking down from 12m (Countdown), or keep slicing off 12x12 squares until the leftover 6x6 fits cleanly (Euclid)!"
version: 1
tags:
  - gcd
  - algorithm
  - flowchart
  - euclidean-algorithm
  - ntrca
  - written
---

## Problem Statement

Write an **algorithm** and draw a **flowchart** to find the **GCD (Greatest Common Divisor)** of two positive integers $a$ and $b$.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Cutting Two Wooden Planks Into Equal Longest Pieces.**
Imagine a carpenter has two wooden planks: one is **12 feet** long and the other is **18 feet** long. He wants to saw BOTH planks into identical, equal-length fence posts with **zero leftover scrap**, and he wants each post to be as **long as possible**.

**Scene 2: Two Clever Ways the Carpenter Can Find the Answer.**
- **Way 1 (The Careful Trial-and-Error Ruler):** Obviously no post can be longer than the shorter plank (`12 ft`). So he tests `12 ft`: fits `12`, doesn't fit `18` cleanly. He steps down to `11`, `10`, `9`, `8`, `7` — none fit both. Then he tries **`6 ft`**: `12 / 6 = 2` posts with zero scrap, and `18 / 6 = 3` posts with zero scrap! The very first size that fits both evenly is the largest possible — **`6 ft`**!
- **Way 2 (The Lightning-Fast Remainder Shortcut):** Instead of checking 11, 10, 9, 8, 7 one by one, a master carpenter lays the `12 ft` plank beside the `18 ft` plank and marks the leftover stub: `18 - 12 = 6 ft`. Now he lays that `6 ft` stub along the `12 ft` plank: it fits TWICE with **0 ft leftover**! Done in just 2 steps: **`6 ft`**!

**Scene 3: Both Recipes Give the Exact Same Answer.**
Way 1 is the **Simple Countdown Algorithm** (super easy to remember and trace on small exam numbers). Way 2 is **Euclid's Remainder Algorithm** (works in milliseconds even on 100-digit numbers!).

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Algorithm Term & What It Does |
|---|---|
| Longest post length dividing both planks with zero scrap | **GCD (Greatest Common Divisor / HCF):** Largest positive integer $g$ such that $a \bmod g = 0$ and $b \bmod g = 0$ |
| Starting ruler length at the shorter plank (`min(a, b)`) | **Initial Candidate `s = min(a, b)`:** Upper bound on GCD (a divisor cannot exceed the smaller number) |
| Testing whether a post length leaves zero scrap | **Modulo Divisibility Check:** `(a mod s == 0) AND (b mod s == 0)` |
| Shrinking the test length by 1 (`12 -> 11 -> ... -> 6`) | **Countdown Loop (`s = s - 1`):** Decrements candidate until first common divisor is found |
| Measuring the leftover stub (`18 mod 12 = 6`) | **Euclidean Algorithm (`r = a mod b; a = b; b = r`):** Rapidly reduces the problem using $\gcd(a, b) = \gcd(b, a \bmod b)$ |
| Visual boxes & arrows showing decisions and loops | **Flowchart:** Standard graphic symbols (Oval = Start/Stop, Parallelogram = Input/Output, Rectangle = Process, Diamond = Decision) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Simple Countdown Algorithm (Classic Exam Approach)

#### Algorithm (Step-by-Step)
- **Step 1:** Start.
- **Step 2:** Input two positive integers `a` and `b`.
- **Step 3:** If `a < b`, then set `s = a`; otherwise, set `s = b`. *(Initialize `s` to the smaller number.)*
- **Step 4:** Check if `(a mod s == 0) AND (b mod s == 0)`.
  - If **YES**, go to **Step 5**.
  - If **NO**, go to **Step 6**.
- **Step 5:** Print `s` as the GCD and go to **Step 7**.
- **Step 6:** Set `s = s - 1` and repeat from **Step 4**.
- **Step 7:** Stop.

#### Flowchart (Method 1 -- Countdown)

```text
                +------------------+
                |      START       |   (Oval)
                +--------+---------+
                         |
                         v
              /  Input a and b  /      (Parallelogram)
                         |
                         v
                    /  a < b ?  \      (Diamond)
                   /             \
               YES/               \NO
                 v                 v
          +-----------+       +-----------+
          |   s = a   |       |   s = b   |   (Rectangles)
          +-----+-----+       +-----+-----+
                |                   |
                +---------+---------+
                          |
                          v
           +------------->+
           |              v
           |    / (a mod s == 0) AND \
           |   /    (b mod s == 0) ?  \     (Diamond)
           |   \                      /
           |    \                    /
           |     +--------+---------+
           |         NO   |   YES
           |    +---------+   |
           |    v             v
           | +-------+   / Print s /        (Parallelogram)
           +-| s=s-1 |        |
             +-------+        v
                       +------------+
                       |    STOP    |       (Oval)
                       +------------+
```

#### Dry-Run Trace (Method 1: `a = 12`, `b = 18`)
1. `a = 12 < b = 18` -> `s = 12`.
2. `s = 12`: `12 % 12 = 0`, `18 % 12 = 6 != 0` -> `s = 11`.
3. `s = 11, 10, 9, 8, 7`: at least one remainder is non-zero -> keep decrementing.
4. `s = 6`: `12 % 6 = 0` AND `18 % 6 = 0` -> **YES!** Print **`6`** and Stop!

---

### Method 2: Euclidean Algorithm (Optimal Fast Approach)

#### Algorithm (Euclidean)
- **Step 1:** Start.
- **Step 2:** Input two positive integers `a` and `b`.
- **Step 3:** While `b != 0`, repeat:
  - Compute remainder `r = a mod b`.
  - Set `a = b`.
  - Set `b = r`.
- **Step 4:** Print `a` as the GCD.
- **Step 5:** Stop.

#### Flowchart (Method 2 -- Euclidean)

```text
                +------------------+
                |      START       |
                +--------+---------+
                         |
                         v
              /  Input a and b  /
                         |
           +------------>+
           |             v
           |        /  b == 0 ?  \
           |       /              \
           |   NO /                \ YES
           |     v                  v
           | +-----------+     / Print a /
           | | r = a % b |          |
           | | a = b     |          v
           | | b = r     |   +------------+
           | +-----+-----+   |    STOP    |
           +-------+         +------------+
```

#### Dry-Run Trace (Method 2: `a = 12`, `b = 18`)
| Iteration | `a` | `b` | `r = a % b` | Next `(a, b)` |
|---|---|---|---|---|
| **1** | `12` | `18` | `12 % 18 = 12` | `(18, 12)` |
| **2** | `18` | `12` | `18 % 12 = 6` | `(12, 6)` |
| **3** | `12` | `6` | `12 % 6 = 0` | `(6, 0)` |
| **End** | `6` | `0` | `b == 0` -> STOP! | **Output = `6`** |

### Why This Works & Why Not

- **Why the Countdown Method always terminates cleanly:** Because `1` divides every positive integer (`a % 1 == 0` and `b % 1 == 0`), `s` is guaranteed to stop at or before `s = 1` (never reaching `0` and never causing division-by-zero!).
- **Why Euclid's Algorithm is vastly faster:** If $a = 10^9$ and $b = 10^9 - 1$ (coprime), Countdown takes **1 billion steps** ($O(\min(a, b))$), whereas Euclid's Algorithm finishes in just **2 steps** (`r = 1`, then `r = 0`) — worst-case $O(\log(\min(a, b)))$!
- **Why Euclid's identity $\gcd(a, b) = \gcd(b, a \bmod b)$ is mathematically true:** Write $a = q \cdot b + r$. Any common divisor $d$ of $a$ and $b$ also divides $r = a - q \cdot b$, and any common divisor of $b$ and $r$ also divides $a = q \cdot b + r$. Hence the pairs $(a, b)$ and $(b, r)$ share the exact same set of common divisors and therefore the exact same greatest common divisor!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (5 + 5 = 10 Marks)
1. **Define GCD in 1 crisp line** (plus a tiny example like $\gcd(12, 18) = 6$).
2. **Write the numbered step-by-step Algorithm (5 Marks)** cleanly (either Countdown or Euclidean — Euclidean is even shorter and works even if $a < b$ automatically!).
3. **Draw the matching Flowchart (5 Marks)** using exact standard shapes: **Oval** (Start/Stop), **Parallelogram** (Input/Output), **Rectangle** (Process), **Diamond** (Decision with explicit **YES / NO** arrow labels!).
4. **Include a 3-line dry-run trace** on `a = 12, b = 18` to prove your flowchart has zero logic errors.

### High-Yield Exam Traps
1. **Forgetting `YES` / `NO` Labels on Diamond Branches:** Every decision diamond MUST have both outgoing arrows clearly labeled `YES` (True) and `NO` (False), or examiners deduct marks immediately.
2. **Wrong Flowchart Shapes:** Never put `Input a, b` or `Print s` in a rectangle — I/O must use a **Parallelogram**, and Start/Stop must use an **Oval (rounded capsule)**.
3. **Using `OR` Instead of `AND` in Countdown Divisibility:** `s` must divide **BOTH** `a` **AND** `b` (`a mod s == 0 AND b mod s == 0`). Using `OR` would wrongly stop at `s = 12` for `(12, 18)`!
