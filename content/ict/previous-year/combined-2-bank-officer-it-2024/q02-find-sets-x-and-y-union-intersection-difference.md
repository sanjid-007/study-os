---
id: c2b-oit-2024-q2
title: Find Sets X and Y From Union, Intersection, and Set Difference
track: math
trackLabel: Mathematics
subject: discrete-math
subjectLabel: Discrete Mathematics
topic: Set Theory (Union, Intersection & Set Difference)
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. Any set Y splits cleanly into two non-overlapping pieces: items only in Y (Y - X) plus shared items (X intersect Y), so Y = {2, 6, 9, 10} U {1, 5} = {1, 2, 5, 6, 9, 10}.\n2. Remove Y from the total pool (X U Y) to get items only in X: X - Y = {3, 8}.\n3. Add the shared items {1, 5} back into X - Y to get X = {1, 3, 5, 8}."
memoryHook: "Two friends' toy boxes: shared toys {1,5} sit in the middle, Y-only toys {2,6,9,10} sit on the right, and whatever is left from the whole pile ({3,8}) must be X-only!"
version: 1
tags:
  - math
  - discrete-math
  - set-theory
  - venn-diagram
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Find the sets $X$ and $Y$ if:
- $X \cup Y = \{1, 2, 3, 5, 6, 8, 9, 10\}$
- $X \cap Y = \{1, 5\}$
- $Y - X = \{2, 6, 9, 10\}$

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Cousins Sorting Numbered Stickers.** Imagine two cousins, **Xian** and **Yusuf**, who dump all their numbered cricket stickers together on a table. Looking at the combined pile without duplicates, they see **8 unique sticker numbers**: `1, 2, 3, 5, 6, 8, 9, 10`.

**Scene 2: Spotting the Middle Pile and Yusuf's Private Pile.** They sort the table into three neat bowls:
- **Both own it (Middle Bowl):** Stickers `1` and `5` belong to both Xian and Yusuf.
- **Only Yusuf owns it (Right Bowl):** Stickers `2, 6, 9, 10` belong to Yusuf and NOT to Xian.
- **Only Xian owns it (Left Bowl):** Still mystery numbers!

**Scene 3: Rebuilding Yusuf's Complete Album.** To see every sticker Yusuf owns, he simply grabs **his private Right Bowl** (`2, 6, 9, 10`) and adds **the shared Middle Bowl** (`1, 5`). That immediately gives Yusuf's complete album: `1, 2, 5, 6, 9, 10`!

**Scene 4: Finding Xian's Mystery Stickers.** Now look back at the full pile of 8 stickers on the table (`1, 2, 3, 5, 6, 8, 9, 10`). Six of them are already sitting in Yusuf's album (`1, 2, 5, 6, 9, 10`). Which stickers from the table are still left over? Only **`3` and `8`**! Those two must be Xian's private Left Bowl. Finally, Xian combines his private Left Bowl (`3, 8`) with the shared Middle Bowl (`1, 5`) to get his complete album: **`1, 3, 5, 8`**!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & Symbol |
|---|---|
| All unique stickers across both cousins combined | **Union** ($X \cup Y = \{1, 2, 3, 5, 6, 8, 9, 10\}$) |
| Shared Middle Bowl owned by both Xian and Yusuf | **Intersection** ($X \cap Y = \{1, 5\}$) |
| Yusuf's private Right Bowl (Yusuf only, not Xian) | **Set Difference** ($Y - X = \{2, 6, 9, 10\}$) |
| Xian's private Left Bowl (Xian only, not Yusuf) | **Set Difference** ($X - Y = \{3, 8\}$) |
| Three non-overlapping bowls covering the whole pile | **Disjoint Partition** of $X \cup Y$: $(X - Y) \cup (X \cap Y) \cup (Y - X)$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Venn Diagram Partition

Every union $X \cup Y$ breaks cleanly into three **mutually disjoint** regions:

```text
          Set X                         Set Y
   +------------------+          +------------------+
   |                  |          |                  |
   |   X - Y          |  X n Y   |      Y - X       |
   |   { 3, 8 }       | { 1, 5 } |  { 2, 6, 9, 10 } |
   |                  |          |                  |
   +------------------+          +------------------+
```

### Step-by-Step Solution

**Step 1: Find Set $Y$**

Every element of $Y$ is either exclusive to $Y$ (in $Y - X$) or shared with $X$ (in $X \cap Y$):

$$Y = (Y - X) \cup (X \cap Y)$$

$$Y = \{2, 6, 9, 10\} \cup \{1, 5\} = \{1, 2, 5, 6, 9, 10\}$$

**Step 2: Find $X - Y$ (Elements Exclusively in $X$)**

Since $X \cup Y$ is the disjoint union of $(X - Y)$ and $Y$:

$$X - Y = (X \cup Y) - Y$$

$$X - Y = \{1, 2, 3, 5, 6, 8, 9, 10\} - \{1, 2, 5, 6, 9, 10\} = \{3, 8\}$$

**Step 3: Find Set $X$**

Combine the exclusive part $X - Y$ with the shared intersection $X \cap Y$:

$$X = (X - Y) \cup (X \cap Y)$$

$$X = \{3, 8\} \cup \{1, 5\} = \{1, 3, 5, 8\}$$

### Independent Verification Against All Three Given Conditions

| Condition | Computed Result | Matches Given? |
|---|---|---|
| $X \cup Y$ | $\{1, 3, 5, 8\} \cup \{1, 2, 5, 6, 9, 10\} = \{1, 2, 3, 5, 6, 8, 9, 10\}$ | Yes |
| $X \cap Y$ | $\{1, 3, 5, 8\} \cap \{1, 2, 5, 6, 9, 10\} = \{1, 5\}$ | Yes |
| $Y - X$ | $\{1, 2, 5, 6, 9, 10\} - \{1, 3, 5, 8\} = \{2, 6, 9, 10\}$ | Yes |

**Final Answer:**
- $X = \{1, 3, 5, 8\}$
- $Y = \{1, 2, 5, 6, 9, 10\}$

### Why This Works & Why Not

- **Why the solution is 100% unique:** The three disjoint zones $(X - Y)$, $(X \cap Y)$, and $(Y - X)$ completely partition $X \cup Y$. Knowing the whole union plus two of the three zones leaves zero ambiguity for the third zone.
- **Why $(X \cup Y) - (Y - X)$ directly gives $X$ too:** Notice a neat shortcut! Removing only the elements in $Y - X$ from $X \cup Y$ leaves every element of $X$:
  $$X = (X \cup Y) - (Y - X) = \{1, 2, 3, 5, 6, 8, 9, 10\} - \{2, 6, 9, 10\} = \{1, 3, 5, 8\}$$
- **Why you must NOT compute $X = (X \cup Y) - Y$:** Subtracting all of $Y$ deletes the shared intersection $\{1, 5\}$ as well, leaving only $X - Y = \{3, 8\}$ instead of $X$!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. List the three given sets clearly at the top.
2. State the identity $Y = (Y - X) \cup (X \cap Y)$ and solve for $Y = \{1, 2, 5, 6, 9, 10\}$.
3. State either $X = (X \cup Y) - (Y - X)$ or the two-step route $X - Y = (X \cup Y) - Y \implies X = (X - Y) \cup (X \cap Y)$ to find $X = \{1, 3, 5, 8\}$.
4. Draw a quick 2-circle Venn diagram and run a 10-second verification check on $X \cup Y$, $X \cap Y$, and $Y - X$.

### High-Yield Traps to Avoid
1. **Forgetting to Add Back $X \cap Y$:** The #1 mistake is stopping at $(X \cup Y) - Y = \{3, 8\}$ and calling that $X$. Remember: $\{3, 8\}$ is only $X - Y$; you MUST include $\{1, 5\}$!
2. **Reversing Set Difference Direction:** $Y - X$ means "in $Y$, NOT in $X$" -- never confuse it with $X - Y$.
3. **Dropping an Element While Subtracting:** Count elements! $|X \cup Y| = 8$, $|X \cap Y| = 2$, $|Y - X| = 4 \implies |X - Y| = 8 - 2 - 4 = 2$. Quick cardinality checks prevent silly copy mistakes.
