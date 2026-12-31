---
id: barc-prog-2023-q1
title: Boat Speed in Still Water from Upstream and Downstream Times
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: Boats & Streams (Relative Speed)
category: previous-year
itemType: written
difficulty: easy
examSlug: barc-programmer-2023
examInstitute: BARC
examPost: Programmer
examYear: 2023
examDate: "2023-08-04"
examAuthority: BARC
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Upstream speed (against current): B - S = 143 / 13 = 11 km/h; Downstream speed (with current): B + S = 143 / 11 = 13 km/h.
  Boat speed in still water B = (Downstream + Upstream) / 2 = (13 + 11) / 2 = 12 km/h (and stream speed S = (13 - 11) / 2 = 1 km/h).
memoryHook: "Still-water boat = AVERAGE of downstream & upstream speeds: (13 + 11) / 2 = 12 km/h!"
tags:
  - math
  - boats-and-streams
  - relative-speed
  - arithmetic
---

## Problem Statement

A boat covers **$143\text{ km}$ upstream** in **$13\text{ hours}$** and the same distance **$143\text{ km}$ downstream** in **$11\text{ hours}$**. What is the **speed (in km/hr)** of the boat in **still (without stream) water**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine walking along a moving airport walkway:
- Walking **against** the belt slows you down to `11 km/h` (`143 km ÷ 13 hours`).
- Walking **with** the belt speeds you up to `13 km/h` (`143 km ÷ 11 hours`).

Notice the belt subtracted its exact speed on the way up and added its exact same speed on the way down! So your own true walking speed on normal still ground sits **smack in the exact middle** of `11` and `13` — **`12 km/h`** (and the belt is moving at `1 km/h`)!

## 2. Connecting the Story to Real Math Terms

| In Our Real-Life Story | Real Math / Exam Term |
| --- | --- |
| Speed of boat on calm lake | **$B$** (Boat speed in still water) |
| Speed of river current | **$S$** (Stream speed) |
| Against current (`143 / 13 = 11`) | **Upstream Speed:** $U = B - S = 11\text{ km/h}$ |
| With current (`143 / 11 = 13`) | **Downstream Speed:** $D = B + S = 13\text{ km/h}$ |
| Exact midpoint of $D$ and $U$ | $B = \frac{D + U}{2} = \frac{13 + 11}{2} = \mathbf{12\text{ km/h}}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Solution
Let $B$ = speed of the boat in still water (km/h) and $S$ = speed of the stream (km/h).

1. **Upstream Speed (against the stream):**
   $$B - S = \frac{\text{Distance}}{\text{Time}} = \frac{143}{13} = 11\text{ km/h} \qquad \text{--- (Equation 1)}$$
2. **Downstream Speed (with the stream):**
   $$B + S = \frac{\text{Distance}}{\text{Time}} = \frac{143}{11} = 13\text{ km/h} \qquad \text{--- (Equation 2)}$$
3. **Add Equation 1 and Equation 2 to eliminate $S$:**
   $$(B - S) + (B + S) = 11 + 13$$
   $$2B = 24 \implies \mathbf{B = 12\text{ km/h}}$$
4. *(Bonus check for stream speed: $12 + S = 13 \implies S = 1\text{ km/h}$; upstream $12 - 1 = 11$, $11 \times 13 = 143$; downstream $12 + 1 = 13$, $13 \times 11 = 143$!)*

### Why This Works & Why Not
- **Remember BOTH universal Boat & Stream shortcuts:**
  - Boat in still water: $B = \frac{D + U}{2}$
  - Stream speed: $S = \frac{D - U}{2}$
- **Check `11 × 13 = 143`:** Whenever you see `143`, spot `11 × 13` instantly!

## 4. Written Exam Blueprint & Common Traps

1. **Set up $B - S = 11$ and $B + S = 13$**, add them to get $2B = 24 \implies \mathbf{12\text{ km/h}}$.
2. **Classic Trap:** Mixing up upstream (`B - S`) and downstream (`B + S`), or forgetting to divide `24` by `2`!
