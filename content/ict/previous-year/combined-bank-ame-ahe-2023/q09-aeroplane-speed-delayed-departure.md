---
id: cb-ame-2023-q9
title: Aeroplane Speed After a 30-Minute Late Departure (1500 km Journey)
track: math
trackLabel: Mathematics
subject: algebra
subjectLabel: Algebra & Word Problems
topic: Time, Speed & Distance (Quadratic Equations)
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-ame-ahe-2023
examInstitute: Combined Bank
examPost: Assistant Maintenance / Hardware Engineer
examYear: 2023
examDate: "2023-11-23"
examAuthority: BIBM
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Let the scheduled (usual) speed be v km/h; leaving 30 min (1/2 hr) late means the pilot must save 1/2 hour over 1500 km by flying at (v + 250) km/h.\n2. Equation: 1500/v - 1500/(v + 250) = 1/2  =>  v^2 + 250v - 750,000 = 0  =>  (v + 1000)(v - 750) = 0  =>  v = 750 km/h.\n3. Check: Usual speed = 750 km/h (takes 2 hr); actual increased speed during this delayed journey = 750 + 250 = 1000 km/h (takes 1.5 hr, saving exactly 30 minutes!). State BOTH clearly on the exam sheet!"
memoryHook: "Delay of 0.5 hr over 1500 km with +250 km/h boost sets up 1500/v - 1500/(v+250) = 1/2: usual speed is 750 km/h (2 hrs) and boosted journey speed is 1000 km/h (1.5 hrs)!"
tags:
  - time-speed-distance
  - quadratic-equation
  - word-problem
  - math
  - combined-bank
  - bibm
  - written
---

## Problem Statement

An aeroplane started **30 minutes later** than the scheduled time from a place **1500 km** away from its destination. To reach the destination at the scheduled time, the pilot had to **increase the speed by 250 km/h**. What was the speed of the aeroplane per hour during the journey?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Making Up Lost Time in the Sky:** Imagine a flight from Dhaka to an international city **1,500 km** away normally leaves on time and cruises at a steady regular speed. Today, bad runway traffic delays takeoff by **30 minutes (half an hour)**. The captain promises passengers they will still land on the exact scheduled clock time!

**Scene 2 -- Trading Extra Speed for Saved Minutes:** To land on schedule despite starting half an hour late, the flight must finish the 1,500 km trip in **half an hour less travel time** than usual. The captain pushes the throttle up by **250 km/h** faster than normal. Now we have a super clean riddle: *"What normal speed—when boosted by 250 km/h—cuts the 1,500 km flight time by exactly 0.5 hours?"* Let's test intuition first: at **750 km/h**, flying 1,500 km takes exactly **2 hours**; boost that by 250 km/h to **1,000 km/h**, and flying 1,500 km takes **1.5 hours**—saving *exactly* 0.5 hours (30 minutes)!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & Expression |
|---|---|
| Total flight length (`1,500 km`) | Distance $D = 1500\text{ km}$ |
| Normal scheduled speed | Unknown variable $v\text{ km/h}$ ($v > 0$) |
| Boosted speed after late departure | Increased speed $= (v + 250)\text{ km/h}$ |
| Normal flight duration vs. faster flight duration | $t_{\text{usual}} = \frac{1500}{v}$ hours and $t_{\text{actual}} = \frac{1500}{v + 250}$ hours |
| Half-hour delay made up in the air | Time difference: $t_{\text{usual}} - t_{\text{actual}} = \frac{30}{60} = \frac{1}{2}\text{ hour}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Algebraic Solution

Let the **scheduled (usual) speed** of the aeroplane be $v\text{ km/h}$ (where $v > 0$).
Then the **increased speed** during the delayed journey is $(v + 250)\text{ km/h}$.

**Step 1: Convert time delay into hours (matching km/h!)**
$$\Delta t = 30\text{ minutes} = \frac{30}{60}\text{ hour} = \frac{1}{2}\text{ hour}$$

**Step 2: Write the time-difference equation**
$$\text{Scheduled Time} - \text{Actual Time} = \frac{1}{2}$$
$$\frac{1500}{v} - \frac{1500}{v + 250} = \frac{1}{2}$$

**Step 3: Combine fractions over a common denominator**
$$1500\left(\frac{(v + 250) - v}{v(v + 250)}\right) = \frac{1}{2}$$
$$\frac{1500 \times 250}{v^2 + 250v} = \frac{1}{2}$$
$$\frac{375{,}000}{v^2 + 250v} = \frac{1}{2}$$

**Step 4: Cross-multiply into standard quadratic form**
$$v^2 + 250v = 2 \times 375{,}000 = 750{,}000$$
$$v^2 + 250v - 750{,}000 = 0$$

**Step 5: Factor the quadratic**
We need two numbers whose product is $-750{,}000$ and sum is $+250$:
$$1000 \times (-750) = -750{,}000 \quad \text{and} \quad 1000 + (-750) = +250$$
$$(v + 1000)(v - 750) = 0$$

Since speed cannot be negative ($v \neq -1000$):
$$v = \mathbf{750\text{ km/h}}$$

### Final Answer (Stating Both Clearly!)
- **Scheduled (usual) speed of the aeroplane:** $\mathbf{750\text{ km/h}}$
- **Increased (actual) speed during this delayed journey:** $750 + 250 = \mathbf{1000\text{ km/h}}$

### Independent Verification Check
- Usual travel time at $750\text{ km/h}$: $\frac{1500}{750} = 2\text{ hours}$ ($120\text{ minutes}$).
- Actual travel time at $1000\text{ km/h}$: $\frac{1500}{1000} = 1.5\text{ hours}$ ($90\text{ minutes}$).
- Time saved $= 120 - 90 = \mathbf{30\text{ minutes}}$ — exact match!

### Why This Works & Why Not

- **Why we write $\frac{1500}{v} - \frac{1500}{v+250} = \frac{1}{2}$ (and NOT the reverse order):** Higher speed means **less time**, so $\frac{1500}{v} > \frac{1500}{v+250}$. Subtracting smaller from larger guarantees a positive difference ($+\frac{1}{2}$). Reversing them gives a negative sign error!
- **Why you should write BOTH `750 km/h` (usual speed) and `1000 km/h` (actual increased speed during the delayed journey):** In bank written exams, the textbook standard answer key for this classic problem typically expects the **usual speed = 750 km/h**, while a literal reading of *"during the journey"* refers to the **actual speed = 1000 km/h**. Explicitly stating *"Usual/scheduled speed = 750 km/h; actual increased speed during the delayed journey = 1000 km/h"* ensures full marks under either rubric!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define variable clearly: *"Let the usual (scheduled) speed = $v$ km/h."*
2. Convert **30 minutes $\to \frac{1}{2}$ hour** explicitly on its own line.
3. Set up $\frac{1500}{v} - \frac{1500}{v+250} = \frac{1}{2}$, simplify cleanly to $v^2 + 250v - 750{,}000 = 0$, factor to $(v+1000)(v-750)=0$, reject $v = -1000$.
4. Conclude clearly: **Usual speed = 750 km/h** (and increased speed during the delayed flight = **1000 km/h**).

### High-Yield Exam Traps
1. **Forgetting to convert 30 minutes to 0.5 hours:** Plugging `= 30` instead of `= 1/2` mixes minutes with km/h and wrecks the entire quadratic!
2. **Writing $\frac{1500}{v+250} - \frac{1500}{v} = \frac{1}{2}$:** Faster speed takes *less* time, so the slower speed's time must always come first.
3. **Arithmetic slip on $2 \times 375{,}000$:** Always double-check your root by plugging $v = 750$ back into the original story ($1500/750 = 2\text{ h}$, $1500/1000 = 1.5\text{ h}$, difference $= 0.5\text{ h}$)!
