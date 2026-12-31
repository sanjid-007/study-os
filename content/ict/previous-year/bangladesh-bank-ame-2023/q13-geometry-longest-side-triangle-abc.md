---
id: bb-ame-2023-q13
title: "Geometry: Length of Longest Side of Triangle ABC Inside Right Triangle ABD"
track: math
trackLabel: Mathematics
subject: geometry
subjectLabel: Geometry
topic: Right Triangles & Pythagorean Theorem
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 13
hasErrata: false
inMistakeVault: true
quickSummary: "1. Points B, C, and D lie on a straight line, and AD is the longest side (hypotenuse) of right triangle ABD, locking the 90-degree angle at vertex B.\n2. Therefore the inner triangle ABC shares the exact same 90-degree angle at B, with perpendicular legs AB = 4 and BC = 5.\n3. The longest side of triangle ABC is its hypotenuse AC = sqrt(4^2 + 5^2) = sqrt(16 + 25) = sqrt(41) (~ 6.40)."
memoryHook: "Since AD is the longest diagonal roof of the big right-angle house ABD, the 90-degree corner sits at B—so the smaller inner room ABC also has that 90-degree corner at B, making its longest wall AC = sqrt(4^2 + 5^2) = sqrt(41)!"
version: 1
tags:
  - geometry
  - right-triangle
  - pythagorean-theorem
  - triangle-inequality
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

$AD$ is the longest side of the right-angled triangle $ABD$ shown in the figure below, where points $B$, $C$, and $D$ lie on a straight line, $\angle ABD = 90^\circ$, $AB = 4$, and $BC = 5$. What is the **length of the longest side of $\triangle ABC$**?

```text
       A
       |\
       | \  \
     4 |  \    \
       |   \      \
       |____\________\
       B  5  C        D
       (90 deg)
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Ladder Leaning Against a Straight Wall:** Imagine a vertical garden wall standing `4` meters tall from corner $B$ up to top point $A$, meeting the flat straight ground $B$–$C$–$D$ at a clean square corner ($90^\circ$). A long cable stretches from the top of the wall $A$ all the way out to a far peg $D$ on the ground—that cable $AD$ is the longest side of the big triangle $ABD$.

**Scene 2 -- Tying a Shorter Rope Halfway Along the Ground:** Now someone hammers a closer peg $C$ right on that same flat ground, `5` meters away from the bottom of the wall ($BC = 5$), and stretches a tighter rope from the top of the wall $A$ straight down to peg $C$.
- Does the corner at $B$ still form a square $90^\circ$ angle for the smaller triangle $ABC$? **Yes!** Moving from far peg $D$ to closer peg $C$ along the same flat ground doesn't tilt the ground or the wall!
- Which of the three edges of $\triangle ABC$ (`AB = 4`, `BC = 5`, or slanted rope `AC`) MUST be the longest? Always the slanted edge directly across from the $90^\circ$ corner—rope **$AC$**!
- Using Pythagoras on legs `4` and `5`, $AC^2 = 4^2 + 5^2 = 16 + 25 = 41$, so the exact length of the longest side is **$\sqrt{41}$** (about `6.40` units)!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Pegs $B, C, D$ sitting on the same flat ground | **Collinear Points** — $\angle ABC$ and $\angle ABD$ are the exact same angle! |
| Longest cable $AD$ opposite the $90^\circ$ wall corner | **Hypotenuse of $\triangle ABD$** — guarantees the largest angle is $\angle ABD = 90^\circ$. |
| Shorter slanted rope $AC$ opposite the $90^\circ$ corner | **Hypotenuse (Longest Side) of $\triangle ABC$**. |
| $4^2 + 5^2 = 41 \implies AC = \sqrt{41}$ | **Pythagorean Theorem** applied to right $\triangle ABC$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Geometric Proof

1. **Identify the right angle in $\triangle ABD$:**
   - We are given that $\triangle ABD$ is a right-angled triangle and $AD$ is its **longest side**.
   - In any triangle, the longest side lies opposite the largest angle; in a right triangle, the hypotenuse $AD$ lies opposite the $90^\circ$ angle.
   - Hence $\angle ABD = 90^\circ$.

2. **Transfer the right angle to $\triangle ABC$:**
   - Since points $B$, $C$, and $D$ are collinear (lie on the same straight line segment $BD$), the ray $\overrightarrow{BC}$ coincides with $\overrightarrow{BD}$.
   - Therefore, $\angle ABC = \angle ABD = 90^\circ$, which proves $\triangle ABC$ is also a **right-angled triangle at $B$**.

3. **Find the longest side of $\triangle ABC$:**
   - In right-angled $\triangle ABC$, the side opposite the $90^\circ$ angle ($\angle B$) is the hypotenuse **$AC$**, which is strictly the longest side of $\triangle ABC$.
   - Given legs $AB = 4$ and $BC = 5$, by the Pythagorean Theorem:
     $$AC^2 = AB^2 + BC^2 = 4^2 + 5^2 = 16 + 25 = 41$$
     $$AC = \mathbf{\sqrt{41}} \approx 6.403$$

### Independent Sanity Check

- Compare all three sides of $\triangle ABC$:
  - $AB = 4$
  - $BC = 5$
  - $AC = \sqrt{41} \approx 6.403$
- Clearly $AC > BC > AB$ ($6.403 > 5 > 4$), and Triangle Inequality holds ($4 + 5 = 9 > 6.403$). Exact!

### Why This Works & Why Not

- **Why the 3-4-5 Right Triangle Trap fools hasty test-takers:** Seeing the numbers `4` and `5` side by side makes many students reflexively blurt out **`3`** or **`5`** (thinking of the famous `3-4-5` Pythagorean triple)! **Stop and check which side is the hypotenuse!** Here `4` and `5` are BOTH perpendicular legs around $\angle B = 90^\circ$, NOT a leg and a hypotenuse—so the hypotenuse is $\sqrt{4^2 + 5^2} = \sqrt{41}$, NOT `3`!
- **Why knowing which vertex holds the right angle changes everything:**
  - If $\angle B = 90^\circ$ (here, since $AD$ is the hypotenuse of $\triangle ABD$): $AC = \sqrt{4^2 + 5^2} = \sqrt{41}$ is the longest side.
  - Only if $\angle BAC$ were $90^\circ$ would $BC = 5$ be the hypotenuse (making $AC = 3$ and longest side $= 5$). Always check which side is opposite $90^\circ$!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Redraw the clean diagram showing collinear points $B, C, D$, right angle at $B$, $AB = 4$, and $BC = 5$.
2. State clearly: *"Since $AD$ is the longest side of right $\triangle ABD$, $\angle ABD = 90^\circ$. Because $B, C, D$ lie on a straight line, $\angle ABC = 90^\circ$ as well."*
3. Identify $AC$ as the hypotenuse (longest side) of right $\triangle ABC$.
4. Apply Pythagoras: $AC = \sqrt{AB^2 + BC^2} = \sqrt{4^2 + 5^2} = \mathbf{\sqrt{41}} \approx 6.40$.

### High-Yield Exam Traps
1. **The `3-4-5` Reflex Trap:** Seeing `4` and `5` and blindly assuming the third side is `3`! `3-4-5` ONLY works when `5` is the **hypotenuse**, NEVER when `4` and `5` are the two legs!
2. **Leaving $AC^2 = 41$ Without Taking the Square Root:** Always take the square root at the end: longest side $= \mathbf{\sqrt{41}}$ (not `41`).
3. **Thinking We Need the Length of $CD$:** The length of $CD$ is completely irrelevant for $\triangle ABC$—all you need from $\triangle ABD$ is that $\angle B = 90^\circ$!
