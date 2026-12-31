---
id: bb-ap-2023-q12
title: "Arithmetic: Basketball Team Season Win-Percentage Target (75%)"
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: Percentages & Fractions
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "1. Games played so far = 15 wins + 9 losses = 24 games, which equals 16 2/3% = 1/6 of the total season.\n2. Total season games = 24 x 6 = 144 games; target total wins for a 75% (3/4) average = 3/4 x 144 = 108 wins.\n3. Additional wins needed = 108 - 15 = 93 more games (easily possible out of the 120 remaining games)."
memoryHook: "Convert 16 2/3% straight to 1/6! One slice of a 6-slice season pizza is 24 games, so the whole season is 144 games, three-quarters is 108 wins, minus the 15 already won leaves 93!"
version: 1
tags:
  - percentage
  - fractions
  - word-problem
  - arithmetic
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

A basketball team has won $15$ games and lost $9$. If these games represent $16\frac{2}{3}\%$ of the games to be played, then how many **more** games must the team win to average $75\%$ for the season?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Season Cut Into Six Equal Slices:** Picture a basketball season as a big pizza cut into `6` equal slices. Why `6` slices? Because $16\frac{2}{3}\%$ is simply **one-sixth** ($\frac{1}{6}$) of $100\%$! So far, the team has played `15` wins plus `9` losses = **`24` games**, which fills up **1 slice** of the 6-slice season.

**Scene 2 -- Sizing the Whole Season:** If 1 slice holds `24` games, then all `6` slices of the full season hold:
$$24 \times 6 = 144 \text{ total games}$$

**Scene 3 -- Hitting the 75% Season Goal:** The coach wants the team to finish the entire season winning $75\%$ (three-quarters, $\frac{3}{4}$) of all `144` games. One-quarter of `144` is `36`, so three-quarters is `3 x 36 = 108` total wins needed by season's end. Since the team already has `15` wins in the bag, they need `108 - 15 = 93` **more** wins! (Let's sanity-check: there are `144 - 24 = 120` games left to play, so winning `93` of those `120` is completely doable!)

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| `1` slice of a `6`-slice pizza | **Percent-to-Fraction Conversion:** $16\frac{2}{3}\% = \frac{50}{3}\% = \frac{50}{300} = \frac{1}{6}$. |
| Total games across all `6` slices | **Base / Whole Quantity ($T$):** $\frac{1}{6}T = 24 \implies T = 144$. |
| Winning three-quarters of the season | **Target Percentage:** $75\% = \frac{3}{4}$, so Target Wins $= \frac{3}{4} \times 144 = 108$. |
| Subtracting wins already earned | **Incremental Requirement:** $\text{Additional Wins} = \text{Target Wins} - \text{Current Wins} = 108 - 15 = 93$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Mathematical Solution

1. **Total games played so far:**
   $$\text{Games played} = 15 + 9 = 24$$

2. **Convert $16\frac{2}{3}\%$ into a clean fraction:**
   $$16\frac{2}{3}\% = \frac{50}{3}\% = \frac{50}{3 \times 100} = \frac{1}{6}$$

3. **Find the total number of games in the season ($T$):**
   $$\frac{1}{6} T = 24 \implies T = 24 \times 6 = 144$$

4. **Compute total wins required for a $75\%$ season average:**
   $$\text{Total wins needed} = 75\% \text{ of } 144 = \frac{3}{4} \times 144 = 3 \times 36 = 108$$

5. **Find how many MORE wins are required:**
   $$\text{Additional wins needed} = 108 - 15 = \mathbf{93}$$

### Independent Verification

- Remaining games in the season $= 144 - 24 = 120$.
- If the team wins `93` more games and loses `120 - 93 = 27` more games:
  - Total wins $= 15 + 93 = 108$.
  - Total losses $= 9 + 27 = 36$.
  - Total games $= 108 + 36 = 144$.
  - Final season win average $= \frac{108}{144} \times 100\% = \frac{3}{4} \times 100\% = \mathbf{75\%}$. Exact match!

### Why This Works & Why Not

- **Why memorizing fraction equivalents ($16\frac{2}{3}\% = \frac{1}{6}$, $75\% = \frac{3}{4}$) saves huge exam time:** Multiplying by $6$ and $\frac{3}{4}$ takes 10 seconds in your head with zero ugly decimal rounding errors (whereas writing `0.1667` produces `24 / 0.1667 = 143.97`!).
- **Why you MUST subtract `15` at the end:** The question asks *"how many **more** games must the team win,"* not *"how many total games must the team win."* Stopping at `108` is the single most common error!
- **Why "games to be played" means the full season total (`144`):** In standard bank-exam wording, *"the games to be played [in the season]"* refers to the entire scheduled season (`T = 144`), matching the very next phrase *"for the season."*

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Show `Games played = 15 + 9 = 24`.
2. Show the exact fraction conversion: $16\frac{2}{3}\% = \frac{50}{300} = \frac{1}{6}$.
3. Solve for total season games: $T = 24 \times 6 = 144$.
4. Compute $75\%$ of $144 = 108$, then subtract existing wins: $108 - 15 = \mathbf{93}$ more games.

### High-Yield Exam Traps
1. **Forgetting to Subtract the `15` Existing Wins:** Answering `108` instead of `93` misses the word **"more"**.
2. **Using `15` Instead of `24` for Played Games:** *"These games"* means ALL games played so far (`15 wins + 9 losses = 24`), NOT just the `15` wins!
3. **Rounding $16\frac{2}{3}\%$ to `16.7%`:** Always convert mixed percentages into exact fractions ($\frac{1}{6}$) to get exact integers.
