---
id: bpdb-2023-q12
title: Greedy Activity Selection Algorithm — Maximum Non-Overlapping Customers Served by BPDB
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Greedy Algorithms & Interval Scheduling
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 12
hasErrata: false
inMistakeVault: true
quickSummary: "1. This is the classic Activity Selection (Interval Scheduling) problem: sort all customer requests by EARLIEST ENDING TIME (end), NOT starting time!\n2. Greedily pick the first customer, then scan the sorted list and accept each next customer whose start >= last_selected_end (no overlap).\n3. Provably optimal in O(n log n) time (dominated by sorting); sorting by earliest start time or shortest duration FAILS with simple 3-customer counterexamples!"
memoryHook: "At the Single-Counter BPDB Service Desk, always serve the customer who FINISHES FIRST—freeing the counter as early as possible leaves the biggest chunk of the day open for everyone else!"
version: 1
tags:
  - greedy-algorithms
  - activity-selection
  - interval-scheduling
  - sorting
  - algorithms
  - bpdb
  - buet
  - written
---

## Problem Statement

BPDB can provide service to **one customer at a time**. BPDB wants to serve the **maximum number of customers**. Suppose $n$ customers request service with time slots `[start, end]`, and when two customers request overlapping time slots, only one can receive service.

Write an **algorithm** such that BPDB can serve the **maximum number of customers**, and analyze its time complexity.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- One Busy Service Counter, Too Many Appointments:** Imagine a BPDB customer service booth with just **one** engineer who can help only one customer at a time. Today, several customers submitted fixed time-slot requests `[start, end]`. The manager wants to help as **many customers as possible** without double-booking the booth.

**Scene 2 -- Testing Three Instincts (Two Fail, One Always Wins!):**
- **Instinct 1: Pick whoever starts earliest!**
  - *Disaster!* Suppose Customer A asks for `[9:00 AM, 5:00 PM]` (the entire workday!), while Customer B wants `[9:15 AM, 9:30 AM]` and Customer C wants `[9:45 AM, 10:00 AM]`. Picking Customer A because they showed up at 9:00 AM clogs the booth all day—you only serve **`1`** customer instead of **`2`**!
- **Instinct 2: Pick the shortest appointment first!**
  - *Still fails!* Suppose Customer A wants `[9:00, 10:00]`, Customer B wants `[9:50, 10:10]` (only 20 minutes!), and Customer C wants `[10:00, 11:00]`. Picking short Customer B blocks *both* A and C—serving only **`1`** customer instead of **`2`** (`A` and `C`)!
- **Instinct 3: Pick whoever FINISHES EARLIEST!**
  - *Always wins!* Whichever customer finishes earliest frees the service booth at the earliest possible clock time, leaving the **maximum remaining hours in the day** for future customers! Once you pick them, throw away anyone who starts before they finish, and repeat—pick the next remaining customer who finishes earliest!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Customer time-slot requests `[start_i, end_i]` | **Interval Scheduling / Activity Selection Problem** (classic Greedy optimization). |
| Sorting appointments by who frees the booth first | **Sort by Earliest Finish Time (`end_i` ascending)**. |
| Checking `next.start >= last_end` | **Non-Overlapping Compatibility Condition**. |
| Freeing the booth as early as possible always leaves room for an optimal rest-of-day schedule | **Greedy Choice Property + Optimal Substructure** (proven via Exchange Argument). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Optimal Greedy Algorithm (Earliest Finish Time First)

1. **Sort** all $n$ customer requests `(start_i, end_i)` in **ascending order of finish time `end_i`** (tie-breaking by `start_i`).
2. Initialize `selected = []` and `last_end = -infinity`.
3. **Iterate** through each sorted request `(start, end)`:
   - If `start >= last_end` (strictly non-overlapping with the previous served customer):
     - Add `(start, end)` to `selected`.
     - Update `last_end = end`.
4. Return `selected` (and `len(selected)` as the maximum number of customers served).

### Clean Implementation (Python & C++)

```python
def max_customers_served(requests):
    """
    requests: list of (start, end) tuples
    Returns: (max_count, chosen_slots)
    """
    if not requests:
        return 0, []

    # CRITICAL: Sort by EARLIEST FINISH TIME (x[1])
    sorted_reqs = sorted(requests, key=lambda x: (x[1], x[0]))

    chosen = []
    last_end = float('-inf')

    for start, end in sorted_reqs:
        if start >= last_end:          # Compatible (non-overlapping)
            chosen.append((start, end))
            last_end = end

    return len(chosen), chosen
```

### Concrete Step-by-Step Walkthrough

Suppose $n = 6$ customers request:
`C1: [1, 4]`, `C2: [3, 5]`, `C3: [0, 6]`, `C4: [5, 7]`, `C5: [5, 9]`, `C6: [8, 9]`

1. **Already sorted by finish time `end`:**
   `[1, 4], [3, 5], [0, 6], [5, 7], [5, 9], [8, 9]`
2. **Greedy Scan:**
   - Check `[1, 4]`: `1 >= -inf` -> **ACCEPT!** `last_end = 4`.
   - Check `[3, 5]`: `3 < 4` (overlaps!) -> skip.
   - Check `[0, 6]`: `0 < 4` (overlaps!) -> skip.
   - Check `[5, 7]`: `5 >= 4` -> **ACCEPT!** `last_end = 7`.
   - Check `[5, 9]`: `5 < 7` (overlaps!) -> skip.
   - Check `[8, 9]`: `8 >= 7` -> **ACCEPT!** `last_end = 9`.
3. **Result:** Maximum customers served = **`3`** (`[1, 4]`, `[5, 7]`, `[8, 9]`).

### Optimality Proof (Exchange Argument — 3 Lines)

Let $g_1$ be the activity with the earliest finish time overall, and let $O = \{o_1, o_2, \dots, o_k\}$ be *any* optimal schedule sorted by finish time. Since $g_1$ finishes earliest among all requests, $\text{end}(g_1) \le \text{end}(o_1) \le \text{start}(o_2)$. Therefore, replacing $o_1$ with $g_1$ gives a valid schedule $\{g_1, o_2, \dots, o_k\}$ of the **exact same optimal size $k$**! Applying the same exchange inductively to the remaining subproblem proves Greedy Earliest-Finish-Time is **always 100% optimal**.

### Complexity Analysis

- **Time Complexity:** **$O(n \log n)$** for sorting by finish time + $O(n)$ for the single linear pass = **$O(n \log n)$** overall (or $O(n)$ if input is already sorted by `end`).
- **Space Complexity:** **$O(n)$** to store the selected schedule (or $O(1)$ extra space if sorting in-place and returning only the count).

### Why This Works & Why Not

- **Why sorting by STARTING TIME FAILS (Critical Trap!):** On requests `{[0, 10], [1, 2], [3, 4]}`, sorting by start time picks `[0, 10]` first and skips both `[1, 2]` and `[3, 4]`, returning **`1`** instead of the optimal **`2`**!
- **Why sorting by SHORTEST DURATION FAILS:** On `{[0, 5], [4, 6], [5, 10]}`, sorting by length picks `[4, 6]` (length 2) and blocks both `[0, 5]` and `[5, 10]`, returning **`1`** instead of **`2`**!
- **Why Earliest Finish Time ONLY works for unweighted counts:** If different customers pay different *profits/weights* (Weighted Interval Scheduling), greedy no longer guarantees maximum profit—you need **Dynamic Programming ($O(n \log n)$)** instead!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Identify the problem explicitly as **Activity Selection / Interval Scheduling** solved by a **Greedy Algorithm**.
2. Emphasize Step 1 boldly: **Sort all customer intervals in ascending order of ENDING TIME (`end`)**.
3. Write the clean $O(n \log n)$ pseudocode/Python/C++ algorithm checking `start >= last_end`.
4. Include a tiny 3-interval counterexample showing why sorting by start time fails + state the exact **$O(n \log n)$** time complexity.

### High-Yield Exam Traps
1. **Sorting by Start Time (`start`) Instead of Finish Time (`end`):** The #1 classic mistake on Activity Selection! Always sort by **`end`** (`finish time`)!
2. **Checking Against Every Previously Chosen Slot in a Nested Loop:** Once sorted by `end`, you only need to compare against the **single most recently accepted slot's `last_end`** (`O(n)` scan, NOT `O(n^2)`!).
3. **Strict `<` vs. `<=` Boundary Convention:** Clarify whether back-to-back slots `[1, 4]` and `[4, 7]` are compatible (`start >= last_end` for half-open intervals `[start, end)` — standard in algorithms; if closed endpoints conflict, use `start > last_end`).
