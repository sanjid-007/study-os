---
id: bb-ap-2023-q1
title: Hash Table Linear Probing Insertion (Size 13, h(k) = k mod 13)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Hashing & Collision Resolution
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Compute home slot h(k) = k mod 13 for each key; if that slot is full, step forward one slot at a time (wrapping around mod 13) until finding an empty slot.\n2. Keys 10, 3, and 6 land directly in slots 10, 3, and 6; key 16 hashes to 3 (taken) so it moves to 4, then key 17 hashes to 4 (now taken by 16!) so it shifts to 5.\n3. Key 19 hashes to 6 (taken) and lands in 7, giving final positions: 10->10, 3->3, 6->6, 16->4, 17->5, 19->7."
memoryHook: "In the 13-Locker Gym Hall, when key 16 steals locker 4 next door, poor key 17 arrives at its own home locker 4 only to find 16 already inside and has to walk one step further to locker 5!"
version: 1
tags:
  - hashing
  - linear-probing
  - collision-resolution
  - data-structures
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Consider a hash table of size $13$ storing entries with integer keys. Suppose the hash function is:

$$h(k) = k \bmod 13$$

Insert the entries with keys `10, 3, 6, 16, 17, 19` in the given order into the hash table using **linear probing** to resolve collisions. Show all the work.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The 13-Locker Community Gym:** Imagine a small neighborhood gym with $13$ lockers numbered `0` through `12`. To avoid handing out locker keys manually, the gym manager invents a super simple rule: divide your membership number by `13` and take the remainder. That remainder is your home locker. If somebody else is already using your home locker, you simply check the very next locker to the right (`+1`), then the next (`+2`), and if you hit locker `12`, you loop back around to locker `0` until you find an empty one.

**Scene 2 -- The First Three Members Walk Right In:**
- Member `10` divides `10` by `13`, gets remainder `10`, sees locker `10` is empty, and puts their bag in locker `10`.
- Member `3` gets remainder `3`, sees locker `3` is free, and takes locker `3`.
- Member `6` gets remainder `6`, sees locker `6` is free, and takes locker `6`.

**Scene 3 -- The Domino Chain Reaction:** Now the real drama begins!
- Member `16` divides `16` by `13`, getting remainder `3`. Locker `3` is already taken by Member `3`! Following the rule, Member `16` steps one locker forward to locker `4`. It is empty, so Member `16` moves into locker `4`.
- Next comes Member `17`. Dividing `17` by `13` gives remainder `4`. Even though nobody else had remainder `4`, Member `17` opens locker `4` and bumps right into Member `16`'s bag! So Member `17` has to step one locker forward to locker `5`, which is empty.
- Finally, Member `19` divides `19` by `13`, getting remainder `6`. Locker `6` is already taken by Member `6`, so Member `19` walks one step right and settles into empty locker `7`.

Notice how lockers `3, 4, 5, 6, 7` turned into one solid packed block of occupied lockers! Every new person landing anywhere near that block has to march all the way past the end of the crowd.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Row of `13` numbered lockers (`0` to `12`) | **Hash Table** of size $m = 13$ (an array indexed `0..12`). |
| Remainder after dividing membership number by `13` | **Division Hash Function** $h(k) = k \bmod 13$. |
| Two members assigned to the same locker | **Hash Collision** (e.g., `3` and `16` both map to slot `3`). |
| Stepping `+1, +2, +3...` to the next empty locker | **Linear Probing** (an **Open Addressing** strategy): $h(k, i) = (h(k) + i) \bmod m$. |
| Member `16` spilling into locker `4` and blocking Member `17` | **Primary Clustering** — consecutive filled slots grow into long runs that slow down future insertions and lookups. |
| Looping from locker `12` back to locker `0` | **Wrap-Around Modulo Arithmetic** (`% 13`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Linear Probing Formula

For a table of size $m = 13$ and base hash $h(k) = k \bmod 13$, the probe sequence for key $k$ on attempt $i = 0, 1, 2, \dots, m - 1$ is:

$$h(k, i) = \big((k \bmod 13) + i\big) \bmod 13$$

We test $i = 0, 1, 2, \dots$ until we find the first empty (`NULL`) slot.

### Step-by-Step Insertion Trace

| Order | Key $k$ | Home Hash $h(k) = k \bmod 13$ | Probe Sequence Checked | Collision? | Final Slot |
|---|---|---|---|---|---|
| 1 | `10` | $10 \bmod 13 = 10$ | Slot `10` (empty) | No | **`10`** |
| 2 | `3` | $3 \bmod 13 = 3$ | Slot `3` (empty) | No | **`3`** |
| 3 | `6` | $6 \bmod 13 = 6$ | Slot `6` (empty) | No | **`6`** |
| 4 | `16` | $16 \bmod 13 = 3$ | Slot `3` (occupied by `3`) -> Slot `4` (empty) | Yes (1 probe) | **`4`** |
| 5 | `17` | $17 \bmod 13 = 4$ | Slot `4` (occupied by `16`) -> Slot `5` (empty) | Yes (1 probe) | **`5`** |
| 6 | `19` | $19 \bmod 13 = 6$ | Slot `6` (occupied by `6`) -> Slot `7` (empty) | Yes (1 probe) | **`7`** |

### Final Hash Table State (Size 13)

```text
Index: |  0  |  1  |  2  |  3  |  4  |  5  |  6  |  7  |  8  |  9  | 10  | 11  | 12  |
Key:   |  -  |  -  |  -  |  3  | 16  | 17  |  6  | 19  |  -  |  -  | 10  |  -  |  -  |
```

- **Load Factor:** $\alpha = \frac{n}{m} = \frac{6}{13} \approx 0.46$ (healthy; under $0.7$).
- **Total Probes:** $1 + 1 + 1 + 2 + 2 + 2 = 9$ probes across $6$ insertions.

### Why This Works & Why Not

- **Why Linear Probing works well at low load factors:** It uses zero extra pointer memory (unlike separate chaining) and enjoys great **CPU cache locality** because checking adjacent slots hits the same cache line.
- **Why Linear Probing suffers from Primary Clustering:** Look at slots `3, 4, 5, 6, 7` above—they fused into a 5-slot contiguous cluster. Even key `17`, whose hash `4` never collided with any earlier key's *original* hash, still collided because `16` spilled into `4`.
- **Why Quadratic Probing or Double Hashing avoids primary clustering:** Quadratic probing jumps by $+1^2, +2^2, +3^2$ and double hashing uses a second hash step $i \cdot h_2(k)$, spreading displaced keys apart instead of piling them into one solid wall.
- **Why you cannot just wipe a slot to `NULL` on deletion:** If you deleted `16` from slot `4` and left it empty, searching for `17` (which starts at `4`) would stop early at `4` and falsely say "`17` not found!" Instead, deleted slots need a special **tombstone (`DELETED`)** marker.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the probe formula explicitly: $h(k, i) = ((k \bmod 13) + i) \bmod 13$.
2. Draw the step-by-step trace table showing `Key`, `k mod 13`, `Probes / Collision Check`, and `Final Index` for all 6 keys in exact insertion order.
3. Draw the final 13-slot array (`0` through `12`) showing all occupied slots (`3->3, 4->16, 5->17, 6->6, 7->19, 10->10`) and empty slots clearly.

### High-Yield Exam Traps
1. **Forgetting Earlier Spillovers (The Key-17 Trap!):** Many students compute $17 \bmod 13 = 4$, glance only at the original hashes `{10, 3, 6, 3}`, think slot `4` is free, and wrongly put `17` in slot `4`. Always check the **live updated table**—slot `4` was already filled by `16`!
2. **Wrong Index Bounds:** A hash table of size $13$ has indices `0` to `12`, never `1` to `13`.
3. **Forgetting Wrap-Around:** If a collision happens at slot `12`, linear probing wraps around to `(12 + 1) mod 13 = 0`—it never goes out of bounds.
