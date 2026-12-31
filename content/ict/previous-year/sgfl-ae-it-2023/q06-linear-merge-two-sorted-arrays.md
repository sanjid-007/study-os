---
id: sgfl-2023-q6
title: Linear-Time O(m + n) Algorithm to Merge Two Sorted Arrays
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Two-Pointer Merge Algorithm & Linear Time Proof
category: previous-year
itemType: written
difficulty: easy
examSlug: sgfl-ae-it-2023
examInstitute: SGFL
examPost: Assistant Engineer (IT)
examYear: 2023
examAuthority: BUET
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Merge two sorted arrays arr1 (size m) and arr2 (size n) in strictly linear O(m + n) time using TWO pointers (i = 0, j = 0): repeatedly append the smaller of arr1[i] and arr2[j] to a result array and advance only that pointer, then copy any remaining tail.
  Why it is O(m + n) (linear): every comparison permanently places 1 element and moves either i or j forward by 1 — neither pointer ever moves backward, so total steps <= m + n! (Avoid inner shifting loops, which degrade to O(m * n)!)
memoryHook: "Two sorted queues merging into one door: always pick the smaller person at the front of either queue and step them forward — everyone crosses the door ONCE -> O(m + n)!"
tags:
  - merge-sorted-arrays
  - two-pointers
  - merge-sort
  - time-complexity
  - algorithms
---

## Problem Statement

Write a **linear-time algorithm** to merge two sorted arrays into a single sorted array, and **prove why this algorithm takes $O(n)$ (i.e., $O(m + n)$) time complexity**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine two separate school lines — **Line A** (`[1, 3, 5, 7, 9]`) and **Line B** (`[2, 4, 6, 8, 10]`) — where **both lines are ALREADY sorted from shortest to tallest**.

The teacher wants to merge them into **one single sorted line** as fast as possible!

Does the teacher dump everyone in a messy pile and re-sort from scratch? **NO!** Instead, the teacher puts one pointer finger at the front of Line A (`i = 0`) and one pointer finger at the front of Line B (`j = 0`):
- Compare just the **two front students**: `1` vs. `2` -> `1` is shorter, so `1` walks into the merged line, and Finger A steps forward to `3`!
- Next compare `3` vs. `2` -> `2` walks in, Finger B steps forward to `4`!
- Repeat until one line empties, then wave the remaining students from the other line straight into the end!

Notice the speed magic: **every single student is picked ONCE and neither finger EVER steps backward!** For $N = m + n$ total students, it takes exactly $N$ quick steps — **strictly linear time $O(N)$**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Two fingers at the front of Line A and Line B | **Two-Pointer Technique** (`i = 0`, `j = 0`) |
| Comparing front students and advancing the winner's finger | `if arr1[i] <= arr2[j]: result.append(arr1[i]); i += 1` |
| Waving leftover students straight to the end | Copying remaining tails (`while i < m`, `while j < n`) |
| Each element copied once, pointers strictly increase | **Linear Time Complexity $O(m + n) = O(N)$** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### True Linear-Time Two-Pointer Merge Algorithm (Python & C)
```python
def merge_sorted_arrays(arr1, arr2):
    i, j = 0, 0
    m, n = len(arr1), len(arr2)
    merged = []

    # Step 1: Compare front elements of both sorted arrays
    while i < m and j < n:
        if arr1[i] <= arr2[j]:
            merged.append(arr1[i])
            i += 1
        else:
            merged.append(arr2[j])
            j += 1

    # Step 2: Append any remaining elements from arr1 or arr2
    while i < m:
        merged.append(arr1[i])
        i += 1
    while j < n:
        merged.append(arr2[j])
        j += 1

    return merged

# Example:
print(merge_sorted_arrays([1, 3, 5, 7, 9], [2, 4, 6, 8, 10]))
# Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

### Rigorous Proof of $O(m + n)$ Linear Time Complexity
Let $N = m + n$ be the total number of elements across both sorted arrays:
1. Track the quantity $S = i + j$. Initially $S = 0$, and the algorithm terminates when $S = m + n = N$.
2. Every iteration of the first `while` loop performs **$O(1)$** work (1 comparison + 1 append) and increments either `i` or `j` by `1` -> $S$ increases by **exactly 1**.
3. Every iteration of the two tail `while` loops performs **$O(1)$** work and also increases $S$ by **exactly 1**.
4. Neither `i` nor `j` ever decreases. Therefore, the total number of loop iterations across all three loops is **strictly equal to $m + n = N$**, giving:
   $$T(m, n) = \Theta(m + n) = \mathbf{O(N)} \quad \text{(Linear Time!)}$$
   *(Auxiliary Space Complexity: $O(m + n)$ for the `merged` output array.)*

### Why This Works & Why Not
- **Why in-place swapping + inner insertion-sort loops are NOT linear:** If you try to merge in-place by swapping `arr1[i]` with `arr2[0]` and re-sorting `arr2` with an inner shifting loop, worst-case time explodes to **$O(m \cdot n)$ quadratic time** — completely violating the "linear algorithm" requirement!
- **Why stability is preserved:** Using `<=` (`arr1[i] <= arr2[j]`) keeps equal elements from `arr1` ahead of `arr2`, making Merge Sort **stable**.

## 4. Written Exam Blueprint & Common Traps

1. **Write the clean 3-loop two-pointer merge** (`while i < m and j < n`, plus the two tail loops).
2. **Prove $O(m + n)$ via the `i + j` invariant:** Every iteration advances `i + j` by 1 from `0` to `m + n` in $O(1)$ time -> total $O(m + n)$ linear time!
3. **Classic Trap:** Writing an inner shifting loop inside `while` (that becomes $O(mn)$ quadratic!) or explaining "Linear Search" instead of proving why the **two-pointer merge** is $O(m + n)$!
