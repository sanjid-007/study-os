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
quickSummary: "1. Merge Sort splits an n-element array into two halves recursively until size 1 (already sorted), then zipper-merges pairs of sorted halves in linear O(n) time.\n2. Recurrence T(n) = 2T(n/2) + Theta(n) gives guaranteed Theta(n log n) time in best, average, and worst cases.\n3. Key properties: Stable sort (uses <= during merge), NOT in-place for arrays (requires O(n) extra space plus O(log n) recursion stack)."
memoryHook: "Split the messy stack of exam scripts in half until every helper holds 1 sheet, then zipper-merge sorted piles back up using extra desk space -- guaranteed O(n log n) always, stable, and O(n) auxiliary space."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine you are the head invigilator at the end of a huge written exam, standing over a messy stack of **100 student answer scripts** that must be arranged in rising order of Roll Number before the courier arrives.

**Scene 1 -- Why Sorting the Whole Stack Alone Hurts:**
Suppose you try the obvious manual method: thumb through all 100 sheets to find the smallest roll number, pull it out, then thumb through the remaining 99 sheets to find the next smallest, then 98, and so on. Your fingers will ache! Comparing almost every sheet against almost every other sheet takes nearly 5,000 comparisons for just 100 scripts, and if the exam had 1,000 scripts, your workload would explode by 100 times rather than 10 times.

**Scene 2 -- Splitting Until the Work Vanishes:**
Instead of wrestling all 100 scripts at once, you split the messy stack right down the middle into two piles of **50 sheets** and hand one pile each to two helpers. Those two helpers immediately split their piles in half (25 and 25) and hand them to four more helpers. The splitting keeps going down the chain -- 25 to 12 and 13, then 6 and 6, then 3 and 3, then 2 and 1 -- until every helper at the bottom is holding **just 1 single answer script**. Pause and smile: how much effort does it take to sort a pile containing only 1 sheet? **Zero!** A 1-sheet pile is already perfectly sorted by itself.

**Scene 3 -- The Zipper-Merge Secret:**
Now comes the clever part as the helpers hand their sorted piles back upward in pairs. Picture two helpers standing side by side at a wide table: the left helper holds a neatly sorted pile of 4 scripts (`27, 38, 43, 55`) and the right helper holds a neatly sorted pile of 4 scripts (`3, 9, 61, 82`). They clear an empty spot on the table beside them and simply look at the **two top sheets only** -- never digging underneath! Between `27` and `3`, `3` is smaller, so `3` drops onto the new combined pile. Next, compare the newly exposed tops `27` and `9` -> `9` wins. Compare `27` and `61` -> `27` wins. If both top sheets ever tie with the exact same number (say two supplementary booklets with the same roll number), they always pick the **left helper's sheet first** so whichever booklet sat earlier in the original stack stays earlier! Once one helper runs out of sheets, the other helper simply dumps the rest of their already-sorted pile straight on top. Every single sheet gets touched only once per round.

**Scene 4 -- Why It Finishes So Fast (and Its One Catch):**
Because every split cuts the pile size in half, even 100 scripts only split about 7 rounds deep (and 1,000 scripts only 10 rounds deep!). Coming back up, each round zippers all 100 sheets smoothly in one quick sweep. Even if the original pile arrived upside-down in the nastiest possible reverse order, the splitting-and-zippering rhythm never panics or slows down -- it always finishes in the exact same calm number of rounds. The **only catch**? You need an empty stretch of desk space beside you big enough to lay out the merged pile as you zipper sheets together, because trying to shuffle sheets in place inside one tight pile is clumsy and slow.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Splitting the stack in half again and again | **Divide Phase (`mid = floor((left + right) / 2)`)** -- partitions `arr[left..right]` into two balanced subarrays |
| Helpers recursively handing smaller halves down | **Conquer Phase (Recursive `MergeSort` calls)** -- solves smaller instances of the exact same sorting problem |
| A helper holding 1 single sheet (already sorted!) | **Base Case (`left >= right`)** -- a subarray of length 0 or 1 terminates recursion trivially |
| Two helpers comparing only top sheets to build a combined pile | **Combine Phase (`Merge` procedure)** -- merges two sorted subarrays in linear $\Theta(n)$ time |
| Always picking the left helper's sheet on a tie | **Stability (`L[i] <= R[j]`)** -- preserves the original relative order of equal keys |
| Empty stretch of desk needed while zippering piles | **Auxiliary Space ($O(n)$ temporary buffers `L[]` and `R[]`)** -- makes standard array Merge Sort **not in-place** |
| About 7 rounds of halving for 100 sheets | **Recursion Tree Height ($\lceil \log_2 n \rceil$)** -- halving $n$ repeatedly takes logarithmic levels |
| Never panicking even on reverse-sorted scripts | **Guaranteed Worst-Case $\Theta(n \log n)$** -- runtime is independent of input order |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Divide-and-Conquer Strategy Breakdown

Merge Sort sorts an array `arr[left..right]` of $n$ elements using the three classic **Divide-and-Conquer** phases:

1. **Divide:** Compute the midpoint $\text{mid} = \lfloor (\text{left} + \text{right}) / 2 \rfloor$, splitting `arr[left..right]` into two subarrays of size $\lceil n/2 \rceil$ and $\lfloor n/2 \rfloor$: `arr[left..mid]` and `arr[mid+1..right]`. This step takes $\Theta(1)$ time.
2. **Conquer:** Recursively sort both halves via `MergeSort(arr, left, mid)` and `MergeSort(arr, mid + 1, right)`. When `left >= right`, the subarray has $\le 1$ element (base case) and returns immediately.
3. **Combine (Merge):** Merge the two sorted subarrays back into `arr[left..right]` in sorted order using two temporary buffers `L[]` and `R[]` in $\Theta(n)$ linear time.

### Complete Merge Sort Algorithm (Pseudocode)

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
    n1 = mid - left + 1                     // Length of left subarray
    n2 = right - mid                        // Length of right subarray
    Create temporary arrays L[0..n1-1] and R[0..n2-1]

    for i = 0 to n1 - 1 do
        L[i] = arr[left + i]
    for j = 0 to n2 - 1 do
        R[j] = arr[mid + 1 + j]

    i = 0; j = 0; k = left

    // Compare front elements of L and R; <= ensures stability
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

### Step-by-Step Concrete Dry Run & Recursion Tree

Let's trace `MergeSort` on `arr = [38, 27, 43, 3, 9, 82]` ($n = 6$):

```text
DIVIDE PHASE (Top-Down Recursive Splits)
                  [38, 27, 43, 3, 9, 82]          (left=0, right=5, mid=2)
                 /                      \
         [38, 27, 43]                [3, 9, 82]   (mid=1 and mid=4)
          /        \                 /        \
     [38, 27]      [43]          [3, 9]       [82]
      /    \        |            /    \        |
    [38]  [27]     [43]        [3]    [9]     [82]   <-- Base cases (size 1)

COMBINE / MERGE PHASE (Bottom-Up Linear Zipper Merges)
    \    /          |           \    /         |
   [27, 38]       [43]         [3, 9]        [82]    (27<38 -> [27,38]; 3<9 -> [3,9])
        \        /                 \        /
       [27, 38, 43]               [3, 9, 82]         (27<43, 38<43, copy 43; 3<82, 9<82, copy 82)
                 \                /
               [3, 9, 27, 38, 43, 82]
```

**Tracing the Final Merge (`L = [27, 38, 43]`, `R = [3, 9, 82]`):**

| Step | `L[i]` | `R[j]` | Comparison (`L[i] <= R[j]`) | Written to `arr[k]` | Output Built So Far |
|---|---|---|---|---|---|
| 1 | `27` | `3` | `27 <= 3` (False) | `3` | `[3]` |
| 2 | `27` | `9` | `27 <= 9` (False) | `9` | `[3, 9]` |
| 3 | `27` | `82` | `27 <= 82` (True) | `27` | `[3, 9, 27]` |
| 4 | `38` | `82` | `38 <= 82` (True) | `38` | `[3, 9, 27, 38]` |
| 5 | `43` | `82` | `43 <= 82` (True) | `43` | `[3, 9, 27, 38, 43]` |
| 6 | *empty* | `82` | Copy remaining `R[]` | `82` | **`[3, 9, 27, 38, 43, 82]`** |

### Recurrence Relation & Formal Time/Space Complexity Proof

Let $T(n)$ be the running time on an array of size $n$:

$$T(n) = \begin{cases} \Theta(1) & \text{if } n \le 1 \\ 2T\left(\dfrac{n}{2}\right) + \Theta(n) & \text{if } n > 1 \end{cases}$$

**Proof via Master Theorem:**
Here $a = 2$ (two recursive subproblems), $b = 2$ (each of size $n/2$), and combine cost $f(n) = \Theta(n)$.
Compute the critical exponent:
$$n^{\log_b a} = n^{\log_2 2} = n^1 = n$$
Since $f(n) = \Theta(n^{\log_2 2})$, **Case 2 of the Master Theorem** applies:
$$T(n) = \Theta(n^{\log_2 2} \log n) = \Theta(n \log n)$$

**Proof via Recursion Tree Intuition:**
- At depth $d$ ($0 \le d \le \log_2 n$), there are $2^d$ subproblems, each of size $n / 2^d$.
- Work across level $d$ = $2^d \cdot c \cdot (n / 2^d) = c \cdot n$ (same $\Theta(n)$ work on *every* level!).
- Number of levels = $\log_2 n + 1$.
- Total work = $c \cdot n \cdot (\log_2 n + 1) = \Theta(n \log n)$.

**Space Complexity:**
- Temporary arrays `L[]` and `R[]` hold at most $n$ elements combined at the top merge -> **$O(n)$ auxiliary heap space**.
- Recursive call stack reaches depth $\lceil \log_2 n \rceil$ -> **$O(\log n)$ stack space**.
- Total auxiliary space = $O(n) + O(\log n) = O(n)$.

| Property | Merge Sort | Quick Sort | Heap Sort | Insertion Sort |
|---|---|---|---|---|
| **Best-Case Time** | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n)$ |
| **Average-Case Time** | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n^2)$ |
| **Worst-Case Time** | **$\Theta(n \log n)$** | $O(n^2)$ | $\Theta(n \log n)$ | $\Theta(n^2)$ |
| **Auxiliary Space** | $O(n)$ | $O(\log n)$ avg | $O(1)$ | $O(1)$ |
| **Stable?** | **Yes** | No (standard) | No | Yes |
| **In-Place?** | No (array) | Yes | Yes | Yes |

### Why This Works & Why Not Other Approaches

- **Why Merge Sort Shines:**
  1. **Ironclad $\Theta(n \log n)$ guarantee:** Unlike Quick Sort, which can collapse to $O(n^2)$ on bad pivots (e.g., already-sorted data with naive first/last pivot), Merge Sort splits strictly by index midpoint, guaranteeing balanced halves every single time.
  2. **Stability matters in real databases:** When sorting records first by `Name` and then by `Department`, Merge Sort's `L[i] <= R[j]` keeps students inside the same department alphabetically sorted -- Heap Sort and standard Quick Sort scramble ties.
  3. **King of Linked Lists & External Disk Sorting:** Linked lists lack $O(1)$ random indexing, which cripples Heap Sort and complicates Quick Sort. Merge Sort only scans sequentially and relinks pointers in $O(1)$ extra node space! For 100 GB files that do not fit in RAM, **External K-Way Merge Sort** sorts RAM-sized chunks and streams-merges them sequentially off disk.
- **Why NOT Always Choose Merge Sort:**
  1. **Extra $O(n)$ memory cost:** In memory-constrained embedded systems or massive in-RAM array sorting, Quick Sort ($O(\log n)$ stack, better CPU cache locality) or Heap Sort ($O(1)$ space) beats Merge Sort's memory footprint.
  2. **Tiny or nearly sorted arrays:** For $n \le 16$ or nearly sorted inputs, **Insertion Sort** runs in near-$O(n)$ time with tiny constant overhead (which is why production sorts like **Timsort** hybridize Merge Sort + Insertion Sort!).

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Open with a 3-bullet breakdown of **Divide, Conquer, Combine** on `arr[left..right]`.
  2. Write complete, clean pseudocode for both `MergeSort(arr, left, right)` and `Merge(arr, left, mid, right)` -- **do not forget the two cleanup `while` loops** for leftover elements in `L[]` and `R[]`!
  3. Draw a labeled **6-element split-and-merge recursion tree** (`[38, 27, 43, 3, 9, 82]`).
  4. Write the recurrence $T(n) = 2T(n/2) + \Theta(n)$, derive $\Theta(n \log n)$ via Master Theorem, and summarize **Space $O(n)$**, **Stable = Yes**, **In-Place = No**.
- **Common Trap 1 (Breaking Stability With Strict `<`):** Writing `if L[i] < R[j]` instead of `if L[i] <= R[j]` destroys stability because equal elements from `R[]` jump ahead of `L[]`.
- **Common Trap 2 (Best-Case Illusion):** Never claim Merge Sort's best-case time is $O(n)$! Standard Merge Sort always divides all the way down to size 1 and merges every level, so **Best = Average = Worst = $\Theta(n \log n)$**.
- **Common Trap 3 (Off-by-One Midpoint & Lengths):** Always check `n1 = mid - left + 1` and `n2 = right - mid`, and guard recursion with `if left < right` (never `left <= right`, which causes infinite recursion!).
