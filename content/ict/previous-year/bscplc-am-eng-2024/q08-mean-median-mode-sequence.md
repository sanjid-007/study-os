---
id: bscplc-2024-q8
title: Compute Mean, Median, and Mode of Sequence 24, 24, 23, 25, 28, 30, 22, 12
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: Descriptive Statistics -- Mean, Median & Mode
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. Mean (Average): sum all 8 numbers (24+24+23+25+28+30+22+12 = 188) and divide by 8 -> Mean = 188 / 8 = 23.5.\n2. Median (Middle Value): ALWAYS sort ascending first -> 12, 22, 23, 24, 24, 25, 28, 30; since n = 8 (even), average the 4th and 5th values -> (24 + 24) / 2 = 24.\n3. Mode (Most Frequent Value): 24 appears twice while every other number appears once -> Mode = 24."
memoryHook: "Eight friends pooling lunch bills: Mean splits the total 188 taka evenly (23.5 each), Median lines everyone up shortest-to-tallest to grab the middle pair (24), and Mode crowns the most popular number (24)!"
version: 1
tags:
  - math
  - arithmetic
  - statistics
  - mean-median-mode
  - bscplc
  - buet
  - written
---

## Problem Statement

Find out the **mean**, **median**, and **mode** from the following sequence:

$$24,\ 24,\ 23,\ 25,\ 28,\ 30,\ 22,\ 12$$

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Eight Friends Counting Their Daily Quiz Scores.** Imagine `8` classmates comparing their daily quiz scores out of `30`: `24, 24, 23, 25, 28, 30, 22, 12`. Their teacher asks three different ways to describe a "typical" score for the group:

**Scene 2: Three Ways to Summarize the Group.**
1. **Fair-Share Average (Mean):** Dump all `8` scores into one giant pot (`188` total points) and split the pot equally among all `8` students: `188 / 8 = 23.5` points each! Notice how the single low score (`12`) pulled the average slightly down below `24`.
2. **Exact Middle Person in Line (Median):** Line all `8` students up **from lowest score to highest score**: `12, 22, 23, [24, 24], 25, 28, 30`. Because `8` is an even number, two friends stand right in the center (4th and 5th positions) -- and both scored `24`! Averaging them gives **`24`**.
3. **Most Popular Score (Mode):** Ask *"Which exact score showed up on the most papers?"* Only **`24`** appeared twice (every other score appeared just once) -- so **`24`** wins the popularity crown!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & Formula |
|---|---|
| Total points split equally among all $n = 8$ students | **Arithmetic Mean ($\bar{x}$)**: $\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i = \frac{188}{8} = 23.5$ |
| Middle value after lining up smallest-to-largest | **Median**: For even $n$, average of $\left(\frac{n}{2}\right)$-th and $\left(\frac{n}{2}+1\right)$-th sorted items |
| Most frequently occurring score | **Mode**: Value with the highest frequency count (`24`, frequency = `2`) |
| The lone low score `12` pulling the Mean down | **Outlier Sensitivity** (Mean shifts toward `12`, while Median stays rock-solid at `24`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Given Sequence
$$24,\ 24,\ 23,\ 25,\ 28,\ 30,\ 22,\ 12 \quad (n = 8)$$

### Step 1: Mean ($\bar{x}$)

Add all $8$ observations carefully:

$$\sum x_i = 24 + 24 + 23 + 25 + 28 + 30 + 22 + 12$$

Grouping into easy pairs:
$$(24 + 24) + (23 + 25) + (28 + 30) + (22 + 12) = 48 + 48 + 58 + 34 = 96 + 92 = 188$$

Divide by $n = 8$:

$$\text{Mean} = \frac{188}{8} = \mathbf{23.5}$$

### Step 2: Median

**First sort the sequence in ascending order:**

```text
Position:   1    2    3   [4]  [5]   6    7    8
Value:     12   22   23   [24] [24]  25   28   30
                           ^    ^
                   Middle two values (n = 8 is even)
```

Since $n = 8$ is **even**, the median is the average of the $\frac{8}{2} = 4\text{-th}$ and $\left(\frac{8}{2} + 1\right) = 5\text{-th}$ sorted values:

$$\text{Median} = \frac{24 + 24}{2} = \frac{48}{2} = \mathbf{24}$$

### Step 3: Mode

Count the frequency of every distinct value:

| Value | 12 | 22 | 23 | **24** | 25 | 28 | 30 |
|---|---|---|---|---|---|---|---|
| **Frequency** | 1 | 1 | 1 | **2** | 1 | 1 | 1 |

Since `24` occurs most frequently (twice), the **Mode = `24`**.

### Summary of Final Answers
- **Mean:** **`23.5`**
- **Median:** **`24`**
- **Mode:** **`24`**

### Why This Works & Why Not

- **Why the Mean (`23.5`) is lower than the Median (`24`):** Notice that `12` sits far below the tight cluster `[22..30]` -- this makes the dataset slightly **left-skewed (negatively skewed)**, pulling the Mean toward the low tail while the Median resists the outlier!
- **Why you MUST sort before finding the Median:** If you forgot to sort the raw list `24, 24, 23, [25, 28], 30, 22, 12` and averaged the 4th and 5th unsorted items (`25` and `28`), you would wrongly get `26.5` instead of `24`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Count $n = 8$ explicitly and verify your sum (`188`) twice before dividing (`188 / 8 = 23.5`).
2. Explicitly write out the **ascending sorted list** (`12, 22, 23, 24, 24, 25, 28, 30`) before computing the Median `(24 + 24)/2 = 24`.
3. State that `24` appears with the highest frequency (`2` times), so **Mode = `24`**.

### High-Yield Traps to Avoid
1. **Computing Median Without Sorting First:** Always sort ascending first -- taking the middle of the raw unsorted list (`(25 + 28)/2 = 26.5`) is the #1 exam mistake!
2. **Miscounting $n$:** Quickly recount the sorted list to make sure all 8 original numbers are still present (especially duplicates like the two `24`s!).
3. **Arithmetic Slip While Summing:** Double-check by summing in two different orders (raw order vs. sorted order: `12 + 22 + 23 + 24 + 24 + 25 + 28 + 30 = 188`).
