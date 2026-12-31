---
id: npcbl-2023-q1
title: Program to Find All Prime Numbers Between 1 and 100
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & Programming
topic: Loops & Number Theory in C
itemType: written
category: previous-year
difficulty: easy
examSlug: npcbl-et-software-2023
examInstitute: NPCBL
examPost: Executive Trainee (Software)
examYear: 2023
examDate: "2023-05-26"
examAuthority: IBA
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A prime number is an integer greater than 1 whose ONLY positive divisors are 1 and itself—so start checking at n = 2 (NEVER include 1!).\n2. To test if n is prime, check divisors d from 2 up to d * d <= n (sqrt(n)); if any d divides n evenly (n % d == 0), n is composite—break immediately.\n3. There are exactly 25 prime numbers between 1 and 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97."
memoryHook: "Start at 2 (1 is NOT prime!), test divisors only up to sqrt(n) (because factors always come in mirrored pairs!), and count 25 primes up to 97!"
tags:
  - prime-numbers
  - loops
  - c-programming
  - number-theory
  - npcbl
  - iba
  - written
---

## Problem Statement

Write a program (in C) to find and print all **prime numbers** between `1` and `100`.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Arranging Chairs Into Neat Rectangles:** Imagine a teacher hands Rahim `12` chairs and asks him to arrange them into a neat rectangle with at least `2` rows and `2` columns. Easy! Rahim can make `2 x 6` or `3 x 4`. Now the teacher hands Rahim `13` chairs and asks the same thing. Rahim tries `2` rows—one chair sticks out! He tries `3` rows—one chair sticks out! No matter how he tries, `13` chairs can ONLY form one single straight line (`1 x 13`). That makes `13` an unbreakable number—a **prime**!

**Scene 2 -- The Smart Halfway Shortcut:** Suppose Rahim wants to test whether `97` chairs can form any rectangle. Does he need to test `2, 3, 4, ..., 96`? **No!** Notice that every rectangle has a shorter side and a longer side (like `4 x 9 = 36` or `6 x 6 = 36`). The shorter side can **never** be bigger than the square root (`10 x 10 = 100 > 97`)! So if no row count from `2` through `9` divides `97` cleanly, Rahim can stop right there and declare `97` unbreakable!

**Scene 3 -- Why `1` Gets Left Out:** What about a single `1` chair? To be prime, a number needs **exactly two** distinct divisors (`1` and itself). Since `1` only has **one** divisor (`1`), mathematicians exclude `1`, so our search always starts at **`2`**—the smallest and only even prime!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Trying every chair count from `2` to `100` | **Outer `for` Loop** (`for (int n = 2; n <= 100; n++)`). |
| Checking if `d` rows divide `n` chairs with zero leftover | **Modulo Remainder Test** (`n % d == 0`). |
| Stopping the test once `d x d > n` | **$\sqrt{n}$ Optimization** (`for (int d = 2; d * d <= n; d++)`), cutting checks from $O(n^2)$ to $O(n\sqrt{n})$. |
| Stopping immediately the moment one rectangle fits | **`break` statement** after setting flag `isPrime = 0`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Standard C Program

```c
#include <stdio.h>

int main(void) {
    int count = 0;

    printf("Prime numbers between 1 and 100:\n");

    for (int n = 2; n <= 100; n++) {
        int isPrime = 1;

        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) {
                isPrime = 0;
                break;
            }
        }

        if (isPrime) {
            printf("%d ", n);
            count++;
        }
    }

    printf("\nTotal primes = %d\n", count);
    return 0;
}
```

### Exact Verified Program Output

```text
Prime numbers between 1 and 100:
2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
Total primes = 25
```

### Dry Run on Key Edge Numbers

| Candidate `n` | Divisors Tested (`d * d <= n`) | Divisible? | Result |
|---:|---|---|---|
| `2` | None (`2 * 2 = 4 > 2`, loop doesn't run) | No | **Prime** |
| `4` | `d = 2` (`4 % 2 == 0` -> `break`) | Yes | Composite |
| `9` | `d = 2` (no), `d = 3` (`9 % 3 == 0` -> `break`) | Yes | Composite |
| `11` | `d = 2` (no), `d = 3` (no); `4*4 > 11` stops | No | **Prime** |
| `97` | `d = 2..9` (none divides `97`); `10*10 > 97` stops | No | **Prime** |

### Complexity Analysis
- **Time Complexity:** $O(N \sqrt{N})$ for $N = 100$ (less than 300 modulo operations total!).
- **Space Complexity:** $O(1)$ extra memory.
- *(For very large ranges like $N = 10^7$, the **Sieve of Eratosthenes** improves time to $O(N \log \log N)$ using an $O(N)$ boolean array.)*

### Why This Works & Why Not

- **Why testing up to `d * d <= n` is mathematically exact:** Suppose $n = a \times b$ is composite with $1 < a \le b < n$. Then $a^2 \le a \cdot b = n \implies a \le \sqrt{n}$. Therefore, EVERY composite number $n$ MUST have at least one factor $d \le \sqrt{n}$! Using integer `d * d <= n` also avoids floating-point `sqrt()` precision bugs and avoids linking `-lm`.
- **Why forgetting `d * d <= n` (writing `d * d < n` instead!) breaks perfect squares:** If you write `<` instead of `<=`, then for `n = 9`, `3 * 3 < 9` is FALSE, so `d = 3` never runs and the program falsely prints **`9, 25, 49` as primes**! Always use **`<=`**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Start the outer loop at **`n = 2`** (explicitly excluding `1`).
2. Reset `isPrime = 1` **inside** the outer loop for every new `n`.
3. Use inner loop `for (int d = 2; d * d <= n; d++)` with `if (n % d == 0) { isPrime = 0; break; }`.
4. Print the prime and list the sample output (`2 3 5 7 ... 97`, **25 primes total**).

### High-Yield Exam Traps
1. **Printing `1` as a Prime Number:** `1` is neither prime nor composite! Starting the loop at `n = 1` is the #1 exam bug.
2. **Writing `d * d < n` Instead of `d * d <= n`:** Misses perfect squares of primes (`4, 9, 25, 49`)! Always use `<=`.
3. **Forgetting to Reset `isPrime = 1` Inside the Outer Loop:** If `isPrime` is initialized outside the outer loop, the moment `n = 4` sets `isPrime = 0`, it stays `0` forever and prints nothing after `3`!
