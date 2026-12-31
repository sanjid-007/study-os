---
id: biwta-2023-q7
title: Merge Sort Walkthrough on {11, 6, 3, 24, 46, 22, 7} with Best and Worst Case Complexity
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Divide and Conquer & Merge Sort
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. Merge Sort repeatedly halves [11, 6, 3, 24, 46, 22, 7] until every piece has 1 element, then zips sorted pairs back up: [6, 11] + [3, 24] -> [3, 6, 11, 24] and [22, 46] + [7] -> [7, 22, 46].\n2. Merging the final two sorted halves gives the sorted array: [3, 6, 7, 11, 22, 24, 46].\n3. Best-case, average-case, and worst-case time complexity are ALL O(n log n); auxiliary space complexity is O(n)."
memoryHook: "Tear a messy deck of cards in half until every card sits alone, then zip two already-sorted mini-piles together by always picking the smaller top card!"
version: 1
tags:
  - algorithms
  - merge-sort
  - divide-and-conquer
  - time-complexity
  - biwta
  - buet
  - written
---

## Problem Statement

Sort the following data using **Merge Sort**:

$$A = \{11,\ 6,\ 3,\ 24,\ 46,\ 22,\ 7\}$$

Also mention the **best-case** and **worst-case** time complexity of the algorithm.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Sorting 7 Numbered Exam Scripts:** Imagine a teacher holding a messy pile of `7` numbered exam papers: `11, 6, 3, 24, 46, 22, 7`. Sorting a big messy stack all at once is tedious, so the teacher calls in helpers using a clever two-phase plan: **Split Down, then Zip Up**.

**Scene 2 -- Phase 1 (Split Until Single Sheets):**
- Split the `7` papers into two halves: left stack `[11, 6, 3, 24]` and right stack `[46, 22, 7]`.
- Split again: `[11, 6]`, `[3, 24]`, `[46, 22]`, and `[7]`.
- Split one last time until every helper holds just **one single paper**: `[11]`, `[6]`, `[3]`, `[24]`, `[46]`, `[22]`, `[7]`. A single sheet is already "sorted" with zero work!

**Scene 3 -- Phase 2 (Zip Two Sorted Stacks Together):** Now helpers hand their sorted mini-stacks back up and merge pairs by simply comparing the **top** paper of each pile and picking the smaller number:
- `[11]` + `[6]` $\rightarrow$ `[6, 11]`
- `[3]` + `[24]` $\rightarrow$ `[3, 24]`
- `[46]` + `[22]` $\rightarrow$ `[22, 46]` (and `[7]` stays `[7]`)
- Next level up:
  - Zip `[6, 11]` and `[3, 24]` $\rightarrow$ `3`, `6`, `11`, `24` $\rightarrow$ `[3, 6, 11, 24]`
  - Zip `[22, 46]` and `[7]` $\rightarrow$ `7`, `22`, `46` $\rightarrow$ `[7, 22, 46]`
- Final zip of `[3, 6, 11, 24]` and `[7, 22, 46]`: compare `3 vs 7` (take `3`), `6 vs 7` (take `6`), `11 vs 7` (take `7`), `11 vs 22` (take `11`), `24 vs 22` (take `22`), `24 vs 46` (take `24`), then drop `46` $\rightarrow$ **`[3, 6, 7, 11, 22, 24, 46]`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Cutting every stack into two roughly equal halves | **Divide Phase** — splits array at `mid = (left + right) / 2`. |
| Reaching single-sheet stacks of size `1` | **Recursion Base Case** — a 1-element subarray is trivially sorted. |
| Zipping two sorted piles by comparing their top items | **Merge (Conquer/Combine) Phase** — linear $O(n)$ two-pointer merge into a temporary array. |
| Number of split levels ($\approx \log_2 7 \approx 3$) | **Recursion Tree Depth** $= \lceil \log_2 n \rceil$. |
| Extra desk space needed to hold the zipped stack | **Auxiliary Space Complexity** $= O(n)$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Merge Sort Tree Diagram

```text
DIVIDE PHASE:
                  [11, 6, 3, 24, 46, 22, 7]
                   /                     \
           [11, 6, 3, 24]             [46, 22, 7]
            /          \               /       \
        [11, 6]      [3, 24]       [46, 22]    [7]
        /    \       /    \         /    \      |
      [11]   [6]   [3]   [24]    [46]   [22]   [7]

MERGE PHASE:
        \    /       \    /         \    /      |
        [6, 11]      [3, 24]       [22, 46]    [7]
            \          /               \       /
           [3, 6, 11, 24]             [7, 22, 46]
                   \                     /
                  [3, 6, 7, 11, 22, 24, 46]
```

### Step-by-Step Merge Comparison Trace (Final Merge)

Merging `L = [3, 6, 11, 24]` and `R = [7, 22, 46]`:
1. Compare `3` vs `7` $\rightarrow$ pick **`3`**
2. Compare `6` vs `7` $\rightarrow$ pick **`6`**
3. Compare `11` vs `7` $\rightarrow$ pick **`7`**
4. Compare `11` vs `22` $\rightarrow$ pick **`11`**
5. Compare `24` vs `22` $\rightarrow$ pick **`22`**
6. Compare `24` vs `46` $\rightarrow$ pick **`24`**
7. Left exhausted; copy remaining `R` $\rightarrow$ **`46`**

**Final Sorted Array:** `{3, 6, 7, 11, 22, 24, 46}`.

### Time & Space Complexity Proof

Merge Sort obeys the recurrence relation:

$$T(n) = 2T\!\left(\frac{n}{2}\right) + \Theta(n)$$

By the Master Theorem ($a = 2, b = 2, f(n) = \Theta(n) = \Theta(n^{\log_2 2})$), Case 2 applies:

$$T(n) = \Theta(n \log n)$$

| Metric | Complexity | Reason |
|---|---|---|
| **Best-Case Time** | $O(n \log n)$ ($\Theta(n \log n)$) | Even if the array is already sorted, Merge Sort still splits all the way down $\log_2 n$ levels and merges every level in $\Theta(n)$ time. |
| **Average-Case Time** | $O(n \log n)$ | Same balanced divide-and-merge structure regardless of element distribution. |
| **Worst-Case Time** | $O(n \log n)$ | Splits are always balanced ($n/2$ and $n/2$), so it never degrades to $O(n^2)$ like Quick Sort! |
| **Space Complexity** | $O(n)$ | Requires temporary buffer arrays during merging (not in-place). |
| **Stability** | **Stable** | Using `<=` during merge keeps equal elements in their original relative order. |

### Why This Works & Why Not

- **Why Merge Sort's Best Case is STILL $O(n \log n)$ (not $O(n)$):** Standard Merge Sort blindly divides to size 1 and merges back up without checking if the array is already sorted—unlike Insertion Sort, which finishes an already-sorted array in $O(n)$.
- **Why Merge Sort beats Quick Sort in worst-case guarantees:** Quick Sort chooses a pivot that can split an array badly (`1` vs `n-1`), hitting $O(n^2)$ in the worst case. Merge Sort always splits strictly by the midpoint index, guaranteeing $O(n \log n)$ worst-case speed.
- **Why Quick Sort is still preferred for in-memory arrays when memory is tight:** Merge Sort needs $O(n)$ extra RAM for temporary merge arrays, whereas Quick Sort sorts in-place with $O(\log n)$ stack space.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw the full **Divide & Merge Tree** clearly showing every split down to single elements and every merged subarray up to `[3, 6, 7, 11, 22, 24, 46]`.
2. Explicitly state BOTH requested complexities:
   - **Best-Case Time Complexity:** $O(n \log n)$
   - **Worst-Case Time Complexity:** $O(n \log n)$
3. Add the recurrence $T(n) = 2T(n/2) + O(n)$ and note **Auxiliary Space = $O(n)$** and **Stable = Yes** for bonus polish.

### High-Yield Exam Traps
1. **Writing Best Case as $O(n)$:** Students often confuse Merge Sort with Insertion Sort or Bubble Sort. Standard Merge Sort's best case is **$O(n \log n)$**, NOT $O(n)$!
2. **Dropping an Element on Odd-Length Arrays:** With `7` elements, the split is `4` and `3` (then `2, 2` and `2, 1`). Always recount your elements (`7` total) on every level so none vanish!
3. **Writing Space Complexity as $O(1)$:** Array-based Merge Sort requires $O(n)$ extra memory to merge two subarrays safely.
