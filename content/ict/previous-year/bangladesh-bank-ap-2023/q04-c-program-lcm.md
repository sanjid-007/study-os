---
id: bb-ap-2023-q4
title: Program to Compute the Least Common Multiple (LCM) of Two Integers A and B
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Number Theory & Loops in C
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. LCM(A, B) is the smallest positive integer divisible by both A and B, computed cleanly via GCD: LCM(A, B) = (|A| / GCD(|A|, |B|)) * |B|.\n2. Using Euclid's algorithm finds GCD in O(log min(A, B)) steps, making LCM blazingly fast even for huge numbers.\n3. Dividing by GCD BEFORE multiplying avoids integer overflow, and if either A or B is 0, LCM is 0."
memoryHook: "Two buses leaving Dhaka every 12 and 18 minutes meet again at minute 36—divide out their shared rhythm (GCD = 6) first, then multiply (12/6) * 18 = 36 so the numbers never blow up!"
version: 1
tags:
  - lcm
  - gcd
  - euclidean-algorithm
  - c-programming
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Given two integers $A$ and $B$ as input, write a program to compute the **Least Common Multiple (LCM)** of $A$ and $B$.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two City Buses at the Same Terminal:** Imagine two buses leaving Motijheel bus stand together at 8:00 AM. Bus A returns to the stand every `12` minutes (at `12, 24, 36, 48, ...`), while Bus B returns every `18` minutes (at `18, 36, 54, ...`). The station master wants to know: *after how many minutes will both buses arrive at the stand together for the very first time?*

**Scene 2 -- The Slow Way vs. The Smart Shortcut:**
- **The Slow Way (Counting One Minute at a Time):** Start at the bigger cycle (`18` minutes) and check `18, 19, 20, 21, ...` one by one until you hit a minute divisible by both `12` and `18`. For `12` and `18`, you wait until `36`—only 19 checks. But what if Bus A returns every `1,000,000` seconds and Bus B every `999,999` seconds? Counting one by one would take nearly a **trillion** steps!
- **The Smart Shortcut (Remove the Overlap Once):** Notice that both `12` and `18` share a common building block of `6` (`12 = 6 x 2` and `18 = 6 x 3`). If you multiply `12 x 18 = 216`, you counted that shared `6` *twice*! Divide out one copy of that biggest shared block (`6`), and you instantly get `(12 / 6) x 18 = 2 x 18 = 36`!

**Scene 3 -- Finding the Shared Block Fast:** How do you find that biggest shared block (`6`) quickly? Just repeatedly replace the larger number with the remainder of dividing the larger by the smaller:
- `18` divided by `12` leaves remainder `6`.
- `12` divided by `6` leaves remainder `0`.
As soon as the remainder hits `0`, the last divisor (`6`) is your biggest shared block!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| First minute both buses meet again | **Least Common Multiple (`LCM`)** of $A$ and $B$. |
| Biggest shared building block (`6`) | **Greatest Common Divisor (`GCD`)** of $A$ and $B$. |
| Repeatedly taking remainders until `0` | **Euclidean Algorithm** — runs in $O(\log(\min(|A|, |B|)))$ time. |
| Dividing by `6` before multiplying | **Overflow-Safe Formula:** `(|A| / gcd) * |B|` instead of `(|A| * |B|) / gcd`. |
| Counting one minute at a time from `max(A, B)` | **Brute-Force Linear Search** — $O(\text{LCM}(A, B))$ worst-case time. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Relationship

For any two non-zero integers $A$ and $B$:

$$\text{LCM}(A, B) \times \text{GCD}(|A|, |B|) = |A| \times |B|$$

Rearranging safely to prevent intermediate multiplication overflow:

$$\text{LCM}(A, B) = \left(\frac{|A|}{\text{GCD}(|A|, |B|)}\right) \times |B|$$

If either $A = 0$ or $B = 0$, then $\text{LCM}(A, B) = 0$.

### Clean, Optimal C Implementation (Euclidean GCD Method)

```c
#include <stdio.h>
#include <stdlib.h>

long long gcd(long long a, long long b) {
    while (b != 0) {
        long long rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}

long long lcm(long long a, long long b) {
    if (a == 0 || b == 0) {
        return 0;
    }
    a = llabs(a);
    b = llabs(b);
    return (a / gcd(a, b)) * b;
}

int main(void) {
    long long A, B;
    printf("Enter two integers A and B: ");
    if (scanf("%lld %lld", &A, &B) != 2) {
        return 1;
    }
    printf("LCM of %lld and %lld is %lld\n", A, B, lcm(A, B));
    return 0;
}
```

### Step-by-Step Dry Run (`A = 72`, `B = 120`)

1. **Compute `gcd(72, 120)`:**
   - Iteration 1: `rem = 72 % 120 = 72` -> `a = 120, b = 72`
   - Iteration 2: `rem = 120 % 72 = 48` -> `a = 72, b = 48`
   - Iteration 3: `rem = 72 % 48 = 24` -> `a = 48, b = 24`
   - Iteration 4: `rem = 48 % 24 = 0` -> `a = 24, b = 0` -> loop ends, returns **`24`**.
2. **Compute `lcm(72, 120)`:**
   - `(72 / 24) * 120 = 3 * 120 = 360`.
3. **Output:** `LCM of 72 and 120 is 360`.
4. **Verification:** $360 / 72 = 5$ and $360 / 120 = 3$; $\gcd(5, 3) = 1$, so $360$ is indeed the *least* common multiple!

### Comparison: Euclidean GCD Method vs. Brute-Force Loop

| Aspect | Euclidean GCD Formula | Brute-Force Increment Loop (`++max`) |
|---|---|---|
| **Time Complexity** | $O(\log(\min(|A|, |B|)))$ | $O(\text{LCM}(A, B))$ — can be $O(|A| \cdot |B|)$ |
| **Space Complexity** | $O(1)$ | $O(1)$ |
| **Handles Negative / Zero Inputs** | Yes (via `llabs` and `0` check) | Crashes (divide-by-zero / infinite loop) without guards |
| **Large Inputs (e.g., `1000000, 999999`)** | ~30 loop iterations (instant) | ~1 trillion iterations (hangs!) |

### Why This Works & Why Not

- **Why `(a / gcd(a, b)) * b` beats `(a * b) / gcd(a, b)`:** Since `gcd(a, b)` always divides `a` evenly, doing the division *first* keeps intermediate values smaller and avoids signed integer overflow when `a * b` exceeds the integer limit even though the final LCM fits!
- **Why taking `llabs()` matters:** The prompt says "two integers A and B" (not just positive integers). Standard LCM is non-negative, and negative inputs could break naive `%` loops or print a negative LCM if you skip taking absolute values.
- **Why the brute-force `while(1)` loop is risky in large-scale code:** Incrementing `max` by `1` works on tiny inputs like `72` and `120`, yet even stepping by `max(a, b)` takes $O(\min(a, b))$ steps—far slower than Euclid's logarithmic algorithm.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the key identity right at the top: $\text{LCM}(A, B) = (|A| / \text{GCD}(|A|, |B|)) \times |B|$.
2. Implement the clean iterative Euclidean `gcd()` function and `lcm()` wrapper using `long long`, handling `0` and negative integers safely.
3. Show a brief dry run (e.g., `A = 72, B = 120 -> GCD = 24 -> LCM = 360`) and state time complexity $O(\log(\min(|A|, |B|)))$.

### High-Yield Exam Traps
1. **Integer Overflow Trap:** Writing `(a * b) / gcd(a, b)` overflows `int` for large values like `A = 60000, B = 60000`; always write `(a / gcd(a, b)) * b` and use `long long`.
2. **Zero Input Crash:** If `A = 0` or `B = 0`, evaluating `max % 0` crashes with a floating-point/division-by-zero exception—always return `0` upfront.
3. **Forgetting Negative Integers:** If the question says "two integers" rather than "two positive integers," apply `abs()` / `llabs()` first.
