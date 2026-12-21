---
id: bcs45-cse-q23a
title: Merge Sort Divide-and-Conquer Algorithm & Complexity Analysis
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Divide and Conquer Sorting
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 20
hasErrata: false
inMistakeVault: false
quickSummary: "1. Merge Sort splits an n-element array into two halves recursively until size 1 (already sorted), then merges pairs of sorted halves in linear O(n) time.\n2. Recurrence T(n) = 2T(n/2) + Theta(n) gives guaranteed Theta(n log n) time in best, average, and worst cases.\n3. Key properties: Stable sort (uses <= during merge), NOT in-place (requires O(n) auxiliary space plus O(log n) recursion stack)."
memoryHook: "Split the exam scripts in half until every pile has 1 sheet, then zipper-merge sorted piles back up -- guaranteed O(n log n) always, stable, and O(n) extra space."
version: 1
tags:
  - algorithms
  - merge-sort
  - divide-and-conquer
  - sorting
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write the **Merge Sort** algorithm to sort $n$ elements using the **Divide-and-Conquer** strategy.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine you are an exam invigilator holding a messy stack of **100 answer scripts** that must be sorted by Roll Number.

- Sorting all 100 sheets at once is slow and tiring.
- Instead, you split the stack in half (50 and 50) and hand each half to two assistants.
- Each assistant splits their stack again (25 and 25) and passes them down, until every helper holds just **1 single sheet** (a 1-sheet pile is automatically sorted!).
- Now comes the magic **Merge (Zipper) step**: two helpers holding two *already-sorted* piles stand side by side, glance only at the **top sheet** of each pile, pick whichever roll number is smaller, and place it into a combined sorted pile.
- Repeat this zipper-merge all the way back to the top -- your 100 scripts come back perfectly sorted in a fraction of the effort!

## Divide-and-Conquer Strategy Breakdown

Merge Sort follows the classic three-phase **Divide-and-Conquer** paradigm on an array `arr[left..right]`:

1. **Divide:** Compute the midpoint $\text{mid} = \lfloor (\text{left} + \text{right}) / 2 \rfloor$ to split the array into two nearly equal subarrays: `arr[left..mid]` and `arr[mid+1..right]`.
2. **Conquer:** Recursively sort both subarrays using `MergeSort`. Base case: when `left >= right`, the subarray has $\le 1$ element and is trivially sorted.
3. **Combine (Merge):** Merge the two sorted subarrays into a single sorted subarray `arr[left..right]` in linear time $\Theta(n)$ using temporary buffers.

## Complete Merge Sort Algorithm (Pseudocode)

```text
Algorithm MergeSort(arr, left, right)
// Input : Array arr[0..n-1] and boundary indices left, right
// Output: Subarray arr[left..right] sorted in non-decreasing order
begin
    if left < right then
        mid = floor((left + right) / 2)
        MergeSort(arr, left, mid)           // Conquer left half
        MergeSort(arr, mid + 1, right)      // Conquer right half
        Merge(arr, left, mid, right)        // Combine two sorted halves
    end if
end

Algorithm Merge(arr, left, mid, right)
begin
    n1 = mid - left + 1                     // Size of left subarray
    n2 = right - mid                        // Size of right subarray
    Create temporary arrays L[0..n1-1] and R[0..n2-1]

    for i = 0 to n1 - 1 do
        L[i] = arr[left + i]
    for j = 0 to n2 - 1 do
        R[j] = arr[mid + 1 + j]

    i = 0; j = 0; k = left

    // Compare heads of L and R; use <= to preserve stability
    while i < n1 and j < n2 do
        if L[i] <= R[j] then
            arr[k] = L[i]
            i = i + 1
        else
            arr[k] = R[j]
            j = j + 1
        end if
        k = k + 1
    end while

    // Copy any remaining elements of L[]
    while i < n1 do
        arr[k] = L[i]
        i = i + 1
        k = k + 1
    end while

    // Copy any remaining elements of R[]
    while j < n2 do
        arr[k] = R[j]
        j = j + 1
        k = k + 1
    end while
end
```

## Worked Trace (Visual Recursion Tree)

Sorting `arr = [38, 27, 43, 3, 9, 82]`:

```text
DIVIDE PHASE (Top-Down)
                  [38, 27, 43, 3, 9, 82]
                 /                      \
         [38, 27, 43]                [3, 9, 82]
          /        \                 /        \
     [38, 27]      [43]          [3, 9]       [82]
      /    \        |            /    \        |
    [38]  [27]     [43]        [3]    [9]     [82]

COMBINE / MERGE PHASE (Bottom-Up)
    \    /          |           \    /         |
   [27, 38]       [43]         [3, 9]        [82]
        \        /                 \        /
       [27, 38, 43]               [3, 9, 82]
                 \                /
               [3, 9, 27, 38, 43, 82]
```

- Every level across the tree performs at most $n$ comparisons and copies: **$\Theta(n)$ work per level**.
- Because the array size halves at every step, the height of the recursion tree is **$\lceil \log_2 n \rceil$ levels**.
- Total work = $(\text{work per level}) \times (\text{number of levels}) = \Theta(n \log n)$.

## Complexity & Property Analysis

### Recurrence Relation (Master Theorem)

$$T(n) = \begin{cases} \Theta(1) & \text{if } n \le 1 \\ 2T\left(\dfrac{n}{2}\right) + \Theta(n) & \text{if } n > 1 \end{cases}$$

Here $a = 2$, $b = 2$, $f(n) = \Theta(n)$. Since $n^{\log_b a} = n^{\log_2 2} = n^1 = \Theta(f(n))$, **Case 2 of the Master Theorem** gives:

$$T(n) = \Theta(n \log n)$$

| Property | Merge Sort Value | Why It Matters |
|---|---|---|
| **Best-Case Time** | $\Theta(n \log n)$ | Still splits and merges even if already sorted |
| **Average-Case Time** | $\Theta(n \log n)$ | Independent of input distribution |
| **Worst-Case Time** | $\Theta(n \log n)$ | Never degrades to $O(n^2)$ (unlike Quick Sort) |
| **Auxiliary Space** | $O(n)$ | Needs temporary arrays `L[]` and `R[]` (+ $O(\log n)$ call stack) |
| **In-Place?** | **No** (standard array version) | Requires extra $O(n)$ buffer (linked-list merge needs only $O(\log n)$ stack) |
| **Stable?** | **Yes** | Using `L[i] <= R[j]` keeps equal elements in original relative order |

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) State the 3 Divide-and-Conquer steps in 3 lines, (2) write clean `MergeSort` + `Merge` pseudocode with both leftover `while` loops, (3) draw a 4-to-6 element split/merge tree, and (4) derive $T(n) = 2T(n/2) + \Theta(n) = \Theta(n \log n)$ plus $O(n)$ space.
- **MCQ Trap 1 (Stability Check):** Changing `L[i] <= R[j]` to strict `<` breaks **stability** because equal items from the right subarray get picked before the left subarray.
- **MCQ Trap 2 (Best Case Confusion):** Unlike Insertion Sort ($O(n)$ best case), standard Merge Sort is **$\Theta(n \log n)$ in ALL three cases** (best, average, and worst).
- **MCQ Trap 3 (Linked Lists & External Sorting):** Merge Sort is the preferred algorithm for **sorting linked lists** (no random access needed, $O(1)$ pointer re-linking per merge) and **external disk sorting** (large datasets exceeding RAM).
