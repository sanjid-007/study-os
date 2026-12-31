---
id: ict-concept-kadane-greedy-master-theorem
title: Kadane's Algorithm, Greedy Interval Scheduling & Master Theorem
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Algorithms
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Kadane's Algorithm finds the maximum-sum contiguous subarray in O(n) by carrying a running streak and resetting to the current element whenever the previous streak drags you negative.
  Greedy Activity Selection picks the meeting that FINISHES EARLIEST first (maximizing leftover room time); Master Theorem solves T(n) = aT(n/b) + f(n) by pitting bottom leaves (n^(log_b a)) against combine work f(n)!
memoryHook: "Kadane drops negative baggage in O(n); Greedy meetings sort by EARLIEST FINISH TIME; Master Theorem races n^(log_b a) vs. f(n)!"
version: 1
tags:
  - concepts
  - algorithms
  - kadane
  - greedy
  - master-theorem
---

## The Real-Life Story

Three classic exam algorithms become effortless with one everyday scene each:
- **Kadane's Algorithm (Best Profit Streak):** Imagine tracking your daily shop profit/loss (`[-2, 1, -3, 4, -1, 2, 1]`). If your past week left you `-500` taka in debt, carrying that negative baggage into today only hurts your new streak — drop it and start fresh today! Walking the array once gives the max subarray sum in **$O(n)$**.
- **Greedy Activity Selection (Packing One Conference Room):** Ten teams want to book the same meeting room. Should you pick the shortest meeting or earliest start? **Neither!** Always pick the meeting that **finishes earliest** — that frees the room as early as humanly possible for everyone else!
- **Master Theorem (Splitting a Giant Project):** You split a size-$n$ job into $a$ pieces of size $n/b$ and spend $f(n)$ stitching them together. Just compare leaf growth ($n^{\log_b a}$) against stitching work ($f(n)$): **Leaves win -> Case 1 ($\Theta(n^{\log_b a})$)**; **Tie -> Case 2 ($\Theta(n^{\log_b a} \log n)$)**; **Stitching wins -> Case 3 ($\Theta(f(n))$)**!

## Exam-Ready Contrast

| Algorithm / Theorem | Core Rule | Time Complexity / Result |
|---|---|---|
| **Kadane's Algorithm** | `curr = max(a[i], curr + a[i])`; track `best` | **$O(n)$ time, $O(1)$ space** (handles all-negative arrays!) |
| **Greedy Interval Scheduling** | Sort by **earliest finish time**, pick non-overlapping | **$O(n \log n)$** (guaranteed optimal!) |
| **Master Theorem** | Compare $f(n)$ vs. $n^{\log_b a}$ | E.g., $T(n) = 8T(n/2) + O(n^2) \implies n^3 > n^2 \implies \mathbf{\Theta(n^3)}$ |
