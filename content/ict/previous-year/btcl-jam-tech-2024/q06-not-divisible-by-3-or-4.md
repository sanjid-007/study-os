---
id: btcl-2024-q6
title: Count Numbers From 1 to 100 Not Divisible by 3 or 4 (Inclusion-Exclusion)
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Combinatorics & Inclusion-Exclusion
itemType: written
category: previous-year
examSlug: btcl-jam-tech-2024
examInstitute: BTCL
examPost: Junior Assistant Manager (Technical)
examYear: 2024
examDate: "2024-04-05"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. In 1..100: divisible by 3 = floor(100/3) = 33, divisible by 4 = floor(100/4) = 25, divisible by both (lcm(3,4)=12) = floor(100/12) = 8.\n2. By Inclusion-Exclusion: divisible by 3 OR 4 = 33 + 25 - 8 = 50 -> divisible by NEITHER 3 nor 4 = 100 - 50 = 50.\n3. Watch wording nuance: if strictly interpreted as 'not divisible by BOTH 3 and 4 simultaneously' (i.e., not a multiple of 12), the count is 100 - 8 = 92."
memoryHook: "Stand 100 jerseyed students by two overlapping chalk rings: add Red (33) + Blue (25), subtract the 8 middle-overlap kids once (50 inside), then ALWAYS subtract from 100 to count the 50 standing cleanly outside!"
version: 2
tags:
  - inclusion-exclusion
  - combinatorics
  - discrete-math
  - algorithms
  - btcl
  - buet
  - written
---

## Problem Statement

How many integers from `1` to `100` (inclusive) are **not divisible by 3 or 4**? *(Also clarify the exact count if interpreted as "not divisible by both 3 and 4 simultaneously".)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: One Hundred Jerseys and Two Chalk Rings.** Picture a sunny school sports field with `100` students standing in a single line wearing numbered jerseys from `1` through `100`. Coach Tariq draws two large overlapping chalk circles on the grass -- a Red Ring and a Blue Ring. First he calls out: *"Everyone whose jersey divides evenly by `3`, step into the Red Ring!"* Exactly `33` students jog inside (`3, 6, 9, ..., 99`). Next he shouts: *"Everyone whose jersey divides evenly by `4`, step into the Blue Ring!"* Exactly `25` students belong there (`4, 8, 12, ..., 100`).

**Scene 2: Catching the Double-Counted Middle.** Immediately, eight students -- wearing jerseys `12, 24, 36, 48, 60, 72, 84, 96` -- raise their hands because their jerseys divide evenly by **both `3` and `4`**! They stand right inside the shared middle zone where the Red and Blue rings cross. An eager helper tries counting everyone inside the chalk by adding `33 + 25 = 58`, but Coach Tariq stops him: *"You just counted those eight middle students twice -- once in Red and once in Blue!"* Subtracting those `8` students once gives the true headcount standing inside at least one ring: `33 + 25 - 8 = 50`.

**Scene 3: Counting Outside -- and Catching Two Sneaky Twists.** Coach Tariq actually wants the students standing **completely outside both rings** (not inside Red and not inside Blue). Subtracting the `50` inside from all `100` students leaves `100 - 50 = 50` standing outside! Notice why a sloppy student gets tricked here: because `50` inside and `50` outside happen to be the exact same number for `1..100`, forgetting that final subtraction still *accidentally* looks right -- until a different question uses `1..50` and breaks completely! And notice a second wording twist: if the principal walks up and asks *"How many students are NOT standing in the double-overlap middle?"* (excluding ONLY those `8` multiples of `12`), then everyone except those `8` students qualifies: `100 - 8 = 92`!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| All `100` students wearing jerseys `1..100` | **Universal Set $U = \{1, 2, \dots, 100\}$** with cardinality $|U| = 100$ |
| Red Ring (`33` multiples of `3`) and Blue Ring (`25` multiples of `4`) | **Sets $A = \{x \in U : 3 \mid x\}$ and $B = \{x \in U : 4 \mid x\}$** counted by $\lfloor N/d \rfloor$ |
| Shared middle zone (`12, 24, ..., 96` -- `8` students) | **Intersection $A \cap B$** of multiples of $\operatorname{lcm}(3, 4) = 12$ |
| Adding `33 + 25` then subtracting the double-counted `8` | **Principle of Inclusion-Exclusion (PIE):** $|A \cup B| = |A| + |B| - |A \cap B|$ |
| Students standing completely outside both rings (`50`) | **Complement of Union $(A \cup B)^c = A^c \cap B^c$** (De Morgan's Law: neither `3` nor `4`) |
| Everyone except the `8` middle-overlap students (`92`) | **Complement of Intersection $(A \cap B)^c$** (not divisible by **both** `3` and `4`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Derivation via Principle of Inclusion-Exclusion

Let the universal set be $U = \{1, 2, \dots, 100\}$, with $|U| = 100$. Define:
- $A = \{x \in U : 3 \mid x\}$ (integers divisible by `3`)
- $B = \{x \in U : 4 \mid x\}$ (integers divisible by `4`)

#### Step 1: Individual & Overlap Counts
For any positive divisor $d$, the number of multiples of $d$ in $\{1, 2, \dots, N\}$ is exactly $\left\lfloor \dfrac{N}{d} \right\rfloor$:

1. **Divisible by `3`:**
   $$|A| = \left\lfloor \frac{100}{3} \right\rfloor = 33$$
2. **Divisible by `4`:**
   $$|B| = \left\lfloor \frac{100}{4} \right\rfloor = 25$$
3. **Divisible by BOTH `3` and `4`:** An integer is divisible by both $a$ and $b$ if and only if it is divisible by $\operatorname{lcm}(a, b)$. Since $\gcd(3, 4) = 1$, $\operatorname{lcm}(3, 4) = 12$:
   $$|A \cap B| = \left\lfloor \frac{100}{12} \right\rfloor = 8 \quad (\text{namely } \{12, 24, 36, 48, 60, 72, 84, 96\})$$

#### Step 2: Divisible by `3` OR `4` (Union)
By the **Principle of Inclusion-Exclusion**:

$$|A \cup B| = |A| + |B| - |A \cap B| = 33 + 25 - 8 = 50$$

#### Step 3: Divisible by NEITHER `3` NOR `4` (Standard Exam Answer)
By **De Morgan's Law**, "not divisible by 3 or 4" means "not divisible by 3 AND not divisible by 4", i.e., $A^c \cap B^c = (A \cup B)^c$:

$$|(A \cup B)^c| = |U| - |A \cup B| = 100 - 50 = \mathbf{50}$$

### Visual Venn Diagram Partition

```text
  Universal Set U = {1 .. 100},  |U| = 100
 +---------------------------------------------------+
 |         Set A (3 | x)         Set B (4 | x)       |
 |       +---------------+---------------+           |
 |       |   Only by 3   |  Both (12|x)  | Only by 4 |
 |       |   33 - 8 = 25 |       8       | 25 - 8=17 |
 |       +---------------+---------------+           |
 |                                                   |
 |        Outside Both Rings (Neither 3 nor 4) = 50  |
 +---------------------------------------------------+
 Partition check: 25 + 8 + 17 + 50 = 100  (Exact!)
```

### Independent Mod-12 Cycle Sanity Check

Because divisibility by `3` and `4` repeats cleanly every $\operatorname{lcm}(3, 4) = 12$ consecutive integers, check one full cycle `{1..12}`:
- Divisible by neither `3` nor `4`: `{1, 2, 5, 7, 10, 11}` -> exactly **`6`** numbers per block of `12`.
- Across `8` full blocks (`1..96`): $8 \times 6 = 48$.
- Remaining tail `{97, 98, 99, 100}`:
  - `97` -> valid (`+1`)
  - `98` -> valid (`+1`)
  - `99` -> divisible by `3` (skip)
  - `100` -> divisible by `4` (skip)
- **Grand Total:** $48 + 2 = \mathbf{50}$ (100% verified!).

### Secondary Interpretation ("Not Divisible by BOTH 3 and 4 Simultaneously")

If a prompt strictly asks for integers **not divisible by both `3` and `4` together** (i.e., merely excluding common multiples of `12`, while still allowing numbers divisible by *only* `3` or *only* `4`):

$$|(A \cap B)^c| = |U| - |A \cap B| = 100 - 8 = \mathbf{92}$$

| Interpretation | Set Formula | Exact Count (`1..100`) |
|---|---|---|
| **Divisible by NEITHER 3 nor 4** *(Standard meaning of "not divisible by 3 or 4")* | $|U| - |A \cup B| = 100 - (33 + 25 - 8)$ | **`50`** |
| **NOT divisible by BOTH 3 and 4** *(Not a multiple of 12)* | $|U| - |A \cap B| = 100 - 8$ | **`92`** |

### Why This Works & Why Not

- **Why you MUST use $\operatorname{lcm}(a, b)$ instead of $a \times b$:** For `3` and `4`, $\operatorname{lcm}(3, 4) = 3 \times 4 = 12$ only because `3` and `4` are coprime ($\gcd(3, 4) = 1$). If a similar exam problem asks about divisors **`4` and `6`**, multiplying $4 \times 6 = 24$ is **WRONG** -- `12` is divisible by both `4` and `6`! You must ALWAYS divide by $\operatorname{lcm}(4, 6) = 12$.
- **Why blindly adding $|A| + |B|$ fails:** Every element of $A \cap B$ belongs to both sets, so $|A| + |B|$ counts $|A \cap B|$ twice; subtracting $|A \cap B|$ once restores exact count `1` per element.
- **Why you MUST write the final subtraction `100 - 50 = 50`:** For `1..100`, $|A \cup B|$ and $|(A \cup B)^c|$ coincidentally both equal `50`. On a range like `1..50`, $|A \cup B| = 16 + 12 - 4 = 24$, whereas "neither 3 nor 4" is $50 - 24 = \mathbf{26}$! Skipping the complement step loses method marks and fails on almost every other range.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Define $U = \{1 \dots 100\}$, $A$ (multiples of `3`), and $B$ (multiples of `4`) clearly.
2. Compute $|A| = \lfloor 100/3 \rfloor = 33$, $|B| = \lfloor 100/4 \rfloor = 25$, and $|A \cap B| = \lfloor 100/\operatorname{lcm}(3, 4) \rfloor = \lfloor 100/12 \rfloor = 8$.
3. Apply Inclusion-Exclusion: $|A \cup B| = 33 + 25 - 8 = 50$, then explicitly write the complement step: **Neither 3 nor 4 $= 100 - 50 = 50$**.
4. Add a crisp 1-line note stating the alternative wording case: *"If interpreted as not divisible by both 3 and 4 simultaneously (not divisible by 12), answer $= 100 - 8 = 92$."*

### High-Yield Traps to Avoid
1. **The `100 - 50 = 50` Coincidence Trap:** Never stop after writing `|A U B| = 50`! Always show `100 - 50 = 50` explicitly so the examiner sees you computed the complement.
2. **Non-Coprime Product Trap:** For divisors `6` and `8`, overlap is $\lfloor N / 24 \rfloor$ ($\operatorname{lcm}(6, 8) = 24$), NOT $\lfloor N / 48 \rfloor$.
3. **Zero-Inclusion Range Trap:** Always check whether the range says **`1` to `100`** (`100` integers) or **`0` to `100`** (`101` integers, where `0` is divisible by EVERY non-zero integer!).
