---
id: cb-ame-2023-q11
title: Area of a Quadrilateral Plot With One Right Angle (32m, 24m, 25m, 25m)
track: math
trackLabel: Mathematics
subject: geometry
subjectLabel: Geometry
topic: Area of Polygons & Pythagorean Theorem
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-ame-ahe-2023
examInstitute: Combined Bank
examPost: Assistant Maintenance / Hardware Engineer
examYear: 2023
examDate: "2023-11-23"
examAuthority: BIBM
questionOrder: 11
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Split the quadrilateral plot along the diagonal AC opposite the 90-degree corner D into two triangles: right triangle ADC (legs 24 m and 32 m) and isosceles triangle ABC (sides 25 m, 25 m, and base AC).\n2. In right triangle ADC: Area = 1/2 x 32 x 24 = 384 m^2, and hypotenuse AC = sqrt(32^2 + 24^2) = sqrt(1600) = 40 m (a scaled 3-4-5 triangle!).\n3. In isosceles triangle ABC (25, 25, 40): altitude h = sqrt(25^2 - 20^2) = sqrt(225) = 15 m, so Area = 1/2 x 40 x 15 = 300 m^2. Total Area = 384 + 300 = 684 m^2!"
memoryHook: "Slice the plot diagonally into two 3-4-5 buddies: right triangle (24, 32, 40) gives 384 m^2 and isosceles triangle (25, 25, 40 with height 15) gives 300 m^2 -> 384 + 300 = 684 m^2!"
tags:
  - geometry
  - quadrilateral-area
  - pythagorean-theorem
  - herons-formula
  - math
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Two sides of a plot measure **32 m** and **24 m**, and the angle between them is a **perfect right angle ($90^\circ$)**. The other two sides measure **25 m each**, and the other three angles are not right angles. What is the **area of the plot**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Measuring an Oddly Shaped Corner Land Plot:** Imagine a land surveyor measuring a four-sided plot of land shaped like an uneven house roof resting on a square corner. One corner (`D`) is a crisp $90^\circ$ carpenter's square with two fences measuring **24 m** and **32 m**. The remaining two fences meet at a pointed corner and measure **25 m** and **25 m**. Because the plot is *not* a rectangle, you cannot just multiply length by width!

**Scene 2 -- The Surveyor's Diagonal Rope Trick:** The smart surveyor stretches one straight measuring rope diagonally from corner `A` to corner `C` right across the middle of the land. Instantly, the awkward 4-sided shape splits into **two super easy triangles**!
- **Bottom-Left Piece:** A neat right-angled triangle (`24 m` by `32 m`). Finding its area takes two seconds (`half of 32 times 24 = 384`), and the diagonal rope turns out to be an exact whole number: **40 m**!
- **Top-Right Piece:** A symmetric tent-shaped triangle whose two sloped walls are `25 m` each and whose floor (the rope!) is `40 m`. Dropping a straight vertical tape from the peak to the exact center of the `40 m` floor cuts the floor in half (`20 m` each side), making a tiny right triangle with height **15 m**! Its area is `half of 40 times 15 = 300`.
Add the two pieces together (`384 + 300`), and the total area of the plot is **684 square meters**!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & Formula |
|---|---|
| Four-sided uneven land plot | **Quadrilateral $ABCD$** with $\angle D = 90^\circ$, $AD = 24\text{ m}$, $DC = 32\text{ m}$, $AB = BC = 25\text{ m}$. |
| Diagonal rope stretched from $A$ to $C$ | **Diagonal $AC$** — hypotenuse of $\triangle ADC$ and base of isosceles $\triangle ABC$. |
| Measuring the rope from $24\text{ m}$ and $32\text{ m}$ fences | **Pythagorean Theorem**: $AC = \sqrt{AD^2 + DC^2} = \sqrt{24^2 + 32^2} = 40\text{ m}$. |
| Tent-shaped piece with two equal $25\text{ m}$ walls | **Isosceles Triangle $\triangle ABC$** with base $40\text{ m}$ and height $h = \sqrt{25^2 - 20^2} = 15\text{ m}$. |
| Adding both triangle pieces | $\text{Total Area} = \text{Area}(\triangle ADC) + \text{Area}(\triangle ABC) = 384 + 300 = 684\text{ m}^2$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Geometric Diagram

```text
          A
          |\     25 m
          | \___________ B
          |  \          \
     24 m |   \ 40 m     \ 25 m
          |    \          \
          |_____\__________\
          D      32 m       C
         (90 deg)
```

### Step-by-Step Mathematical Proof

Draw diagonal $AC$ to divide quadrilateral $ABCD$ into two non-overlapping triangles: **$\triangle ADC$** (right-angled at $D$) and **$\triangle ABC$** (isosceles with $AB = BC = 25\text{ m}$).

#### Step 1: Area & Hypotenuse of Right Triangle $\triangle ADC$
Given $AD = 24\text{ m}$, $DC = 32\text{ m}$, and $\angle ADC = 90^\circ$:
$$\text{Area}(\triangle ADC) = \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2} \times 32 \times 24 = \mathbf{384\text{ m}^2}$$

By the Pythagorean Theorem:
$$AC = \sqrt{DC^2 + AD^2} = \sqrt{32^2 + 24^2} = \sqrt{1024 + 576} = \sqrt{1600} = \mathbf{40\text{ m}}$$
*(Shortcut recognition: $24 : 32 : 40 = 8 \times (3 : 4 : 5)$!)*

#### Step 2: Area of Isosceles Triangle $\triangle ABC$ (Two Independent Methods!)

**Method 1 — Perpendicular Altitude (Fastest!):**
Drop altitude $BM \perp AC$ from apex $B$ to midpoint $M$ of base $AC$.
Then $AM = MC = \frac{40}{2} = 20\text{ m}$. In right triangle $\triangle AMB$:
$$h = BM = \sqrt{AB^2 - AM^2} = \sqrt{25^2 - 20^2} = \sqrt{625 - 400} = \sqrt{225} = \mathbf{15\text{ m}}$$
*(Another $3\text{-}4\text{-}5$ triple scaled by $5$: $15, 20, 25$!)*

Therefore:
$$\text{Area}(\triangle ABC) = \frac{1}{2} \times AC \times h = \frac{1}{2} \times 40 \times 15 = \mathbf{300\text{ m}^2}$$

**Method 2 — Heron's Formula Cross-Check:**
Sides are $a = 25$, $b = 25$, $c = 40$. Semi-perimeter $s = \frac{25 + 25 + 40}{2} = 45\text{ m}$.
$$\text{Area}(\triangle ABC) = \sqrt{s(s - a)(s - b)(s - c)} = \sqrt{45 \times 20 \times 20 \times 5} = 20 \times \sqrt{225} = 20 \times 15 = \mathbf{300\text{ m}^2}$$
Both methods match identically!

#### Step 3: Total Area of Quadrilateral Plot $ABCD$
$$\text{Total Area} = \text{Area}(\triangle ADC) + \text{Area}(\triangle ABC) = 384 + 300 = \mathbf{684\text{ m}^2}$$

### Why This Works & Why Not

- **Why you MUST draw diagonal $AC$ (connecting the two non-right ends of the $90^\circ$ corner) and NOT diagonal $BD$:** Diagonal $AC$ keeps the $90^\circ$ angle intact inside $\triangle ADC$ so you can instantly compute its exact length ($40\text{ m}$) using the Pythagorean theorem! Drawing diagonal $BD$ would cut right through the $90^\circ$ angle into two unknown angles and leave you stuck.
- **Why you CANNOT assume $\angle B = 90^\circ$:** Let's check! If $\angle B$ were $90^\circ$, then $AC$ would equal $\sqrt{25^2 + 25^2} = 25\sqrt{2} \approx 35.36\text{ m} \neq 40\text{ m}$. Since $AC = 40 > 35.36$, $\angle B$ is obtuse—matching the prompt's statement *"the other three angles are not right angles"*!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Sketch quadrilateral $ABCD$ neatly with $\angle D = 90^\circ$, $AD = 24\text{ m}$, $DC = 32\text{ m}$, $AB = BC = 25\text{ m}$, and dashed diagonal $AC$.
2. Compute $\text{Area}(\triangle ADC) = \frac{1}{2}(32)(24) = 384\text{ m}^2$ and $AC = \sqrt{32^2 + 24^2} = 40\text{ m}$.
3. Compute $\text{Area}(\triangle ABC) = 300\text{ m}^2$ (via altitude $h = 15\text{ m}$ or Heron's formula $s = 45$).
4. Add and box the final answer with proper square units: **$684\text{ m}^2$**.

### High-Yield Exam Traps
1. **Using $40$ instead of $20$ in the altitude formula:** Dropping the altitude bisects the base $AC = 40$ into **$20$ and $20$**, so $h = \sqrt{25^2 - 20^2} = 15$ (never $\sqrt{25^2 - 40^2}$!).
2. **Assuming the quadrilateral is a trapezoid or cyclic quadrilateral:** Never use Brahmagupta's formula $\sqrt{(s-a)(s-b)(s-c)(s-d)}$ here—that formula ONLY works for *cyclic* quadrilaterals (opposite angles summing to $180^\circ$), and here $\angle B$ is NOT $90^\circ$!
3. **Forgetting the unit $\text{m}^2$:** Always include **$\text{m}^2$ (square meters)** in your final boxed answer.
