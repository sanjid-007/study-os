---
id: bb-ap-2023-q14
title: "Geometry: Area of Square QRST Built on Hypotenuse QT of Right Triangle PQT"
track: math
trackLabel: Mathematics
subject: geometry
subjectLabel: Geometry
topic: Pythagorean Theorem & Square Area
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. In right-angled triangle PQT (right angle at P) with legs PQ = 5 and PT = 5, side QT is the hypotenuse.\n2. By the Pythagorean theorem, QT^2 = PQ^2 + PT^2 = 5^2 + 5^2 = 25 + 25 = 50.\n3. Because square QRST is constructed directly on side QT, its area is simply QT^2 = 50 square units (no need to compute sqrt(50)!)."
memoryHook: "Pythagoras ALREADY gives you the area of the square on the hypotenuse directly—skip the messy square root and just add 5^2 + 5^2 = 50!"
version: 1
tags:
  - geometry
  - pythagorean-theorem
  - right-triangle
  - square-area
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

In the given figure, $\triangle PQT$ is a right-angled triangle with $\angle QPT = 90^\circ$ and perpendicular sides $PQ = 5$ and $PT = 5$. A square $QRST$ is drawn on side $QT$. What is the **area of square $QRST$**?

```text
                R
              /   \
            Q       \
          /  \        S
       5 /    \     /
        /      \  /
       P---5----T
       (90 deg)
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Tiling a Courtyard Next to a Corner Garden:** Imagine a farmer has a small triangular flower bed tucked into a perfect square corner ($90^\circ$) of his yard. The two fences forming that corner are each `5` meters long. Along the slanted diagonal edge of the flower bed, the farmer wants to pave a square stone patio—so the patio's edge length is the exact length of that slanted diagonal!

**Scene 2 -- The Clever Area Shortcut:** A carpenter tries to measure the slanted fence with a tape measure, gets a messy decimal (`7.071...` meters), and struggles to multiply `7.071 x 7.071`. Then his clever daughter laughs and says: *"Why are you taking a square root only to square it right back?!"*

Remember what the famous right-triangle tile rule actually says visually: **the area of the square built on the slanted side equals the sum of the areas of the squares built on the two straight corner sides!**
- Square on the first corner fence $= 5 \times 5 = 25$ square meters.
- Square on the second corner fence $= 5 \times 5 = 25$ square meters.
- Patio area on the slanted edge $= 25 + 25 = \mathbf{50}$ square meters! Zero ugly decimals needed!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Perfect square corner of the flower bed | **Right Angle** $\angle QPT = 90^\circ$. |
| Two `5`-meter straight corner fences | **Perpendicular Legs** $PQ = 5$ and $PT = 5$. |
| Slanted diagonal fence | **Hypotenuse** $QT$ (opposite the $90^\circ$ angle). |
| Square stone patio built on the slanted edge | **Square $QRST$** with side length $s = QT$ and $\text{Area} = QT^2$. |
| Adding the two corner square areas directly | **Pythagorean Theorem:** $QT^2 = PQ^2 + PT^2$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Solution

1. **Identify the right triangle and its sides:**
   - $\triangle PQT$ is right-angled at $P$ ($\angle QPT = 90^\circ$).
   - The two legs are $PQ = 5$ and $PT = 5$.
   - The side $QT$ opposite the right angle is the **hypotenuse**.

2. **Apply the Pythagorean Theorem to $\triangle PQT$:**
   $$QT^2 = PQ^2 + PT^2$$
   $$QT^2 = 5^2 + 5^2 = 25 + 25 = 50$$
   *(So the side length is $QT = \sqrt{50} = 5\sqrt{2}$.)*

3. **Compute the Area of Square $QRST$:**
   Since $QRST$ is a square with side length $QT$:
   $$\text{Area}(\text{square } QRST) = (\text{side})^2 = QT^2 = \mathbf{50 \text{ square units}}$$

### General Formula (Works for ANY Given Leg Lengths $a, b$)

If a similar exam variant gives legs $PQ = a$ and $PT = b$ (with right angle at $P$):
$$\text{Area}(QRST) = a^2 + b^2$$

And if instead the right angle is at $Q$ (so $PT$ is the hypotenuse $c$ and $PQ = a$ is a leg), then the square sits on leg $QT$:
$$\text{Area}(QRST) = QT^2 = PT^2 - PQ^2 = c^2 - a^2$$

### Why This Works & Why Not

- **Why you do NOT need to approximate $\sqrt{50} \approx 7.07$:** Taking a rounded decimal (`7.07`) and squaring it gives `49.9849` instead of the exact integer `50`! Leaving it in exact squared form ($QT^2 = 50$) is both faster and 100% exact.
- **Why checking WHICH angle is $90^\circ$ is critical:** Always check which side sits opposite the $90^\circ$ mark! If $QT$ is opposite $90^\circ$ (hypotenuse), you **add** squares ($a^2 + b^2$); if $QT$ is a leg adjacent to $90^\circ$, you **subtract** squares ($c^2 - a^2$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Redraw the quick labeled sketch of right $\triangle PQT$ with attached square $QRST$.
2. State clearly: *"In right-angled $\triangle PQT$, $\angle QPT = 90^\circ$, so $QT$ is the hypotenuse."*
3. Apply Pythagoras: $QT^2 = PQ^2 + PT^2 = 5^2 + 5^2 = 50$.
4. Conclude: $\text{Area of square } QRST = QT^2 = \mathbf{50}$ square units.

### High-Yield Exam Traps
1. **Reporting the Side Length Instead of the Area:** Writing $5\sqrt{2}$ (which is the side $QT$) instead of $50$ (which is $QT^2$, the area of square $QRST$).
2. **Computing the Area of the Triangle Instead of the Square:** $\frac{1}{2} \times 5 \times 5 = 12.5$ is the area of $\triangle PQT$, NOT square $QRST$!
3. **Rounding $\sqrt{50}$ Early:** Never convert $\sqrt{50}$ to `7.07` and square it back—use $QT^2 = 50$ directly.
