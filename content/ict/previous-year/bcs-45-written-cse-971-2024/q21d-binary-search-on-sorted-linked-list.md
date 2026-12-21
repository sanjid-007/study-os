---
id: bcs45-cse-q21d
title: Why Binary Search Cannot Run in O(log n) on a Sorted Linked List
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Binary Search Requirements, Random Access & Geometric Series Analysis
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 13
hasErrata: false
inMistakeVault: true
quickSummary: "1. Verdict: Logically YES you can run Binary Search on a sorted linked list (locating mid with slow/fast pointers), BUT it degrades from O(log n) to O(n) -- losing its entire advantage over Linear Search.\n2. Why? Linked lists lack O(1) random access (arr[mid]); walking links to each midpoint sums the geometric series n/2 + n/4 + n/8 + ... + 1 = n - 1 = Theta(n) node visits (even though key comparisons remain O(log n)).\n3. Example (n = 8, target = 70): Array Binary Search takes 3 direct jumps; Linked List Binary Search walks 4 + 2 + 1 = 7 nodes -- identical to plain Linear Search."
memoryHook: "On a printed dictionary (Array), one thumb-flick reaches page 500 in O(1); on a rolled-up scroll (Linked List), reaching entry 500, then 750, then 875 forces unrolling n/2 + n/4 + n/8 = n entries by hand -- O(n), no better than Linear Search."
version: 2
tags:
  - algorithms
  - binary-search
  - linked-list
  - time-complexity
  - data-structures
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Is it possible to apply Binary Search in a sorted linked list? Justify your answer with a proper example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Identical Dictionaries, Two Bindings:** Suppose you need to find the word "Mango" inside an alphabetically ordered dictionary of one thousand entries. One library hands you a printed book with numbered pages; another hands you an ancient parchment scroll where all one thousand entries are glued end-to-end on one rolled strip with no page tabs.

**Scene 2 -- The Halving Shortcut on the Book:** With the printed book, finding "Mango" feels effortless. One flick of your thumb opens straight to the exact middle -- Entry Five Hundred. Seeing "Mango" comes later, you discard the entire first half and flip straight to Entry Seven Hundred Fifty in one jump. Every thumb-flick halves the remaining pages, reaching "Mango" in barely ten jumps.

**Scene 3 -- Trying the Same Trick on the Scroll:** Next you walk into the second room and say, "This scroll is also alphabetized, so I will use the exact same halving trick!" You decide to check Entry Five Hundred first. Wait -- how do you reach Entry Five Hundred on a rolled scroll? You cannot flip there! Your hands must physically unroll past the first five hundred entries one by one just to peek at the middle.

**Scene 4 -- Why the Shortcut Collapses:** Then to peek at Entry Seven Hundred Fifty, you unroll two hundred fifty more entries, then one hundred twenty-five more, and onward. Add up everything your hands unrolled -- five hundred, plus two hundred fifty, plus one hundred twenty-five -- and you crawled through nearly all one thousand entries anyway! Following the halving recipe on a scroll is mechanically possible, yet wastes just as much walking as reading straight from Entry One.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Alphabetically ordered dictionary | **Sorted Collection** (first prerequisite of Binary Search) |
| Printed book allowing instant thumb-flips to any page | **Sorted Array** supporting **$O(1)$ Random Access** (`arr[mid]`) |
| Ancient rolled-up scroll glued end-to-end | **Sorted Linked List** supporting only **$O(n)$ Sequential Access** via `next` pointers |
| Flicking straight to middle and discarding half each round | **Binary Search** ($O(\log n)$ time on an array) |
| Unrolling 500, then 250, then 125 entries just to reach each middle | **Middle-Finding Pointer Traversal** (e.g., tortoise-and-hare slow/fast pointers) totaling $\frac{n}{2} + \frac{n}{4} + \frac{n}{8} + \dots + 1 = n - 1 = \Theta(n)$ |
| Peeking at only ~10 entries while unrolling ~1,000 entries | **$O(\log n)$ Key Comparisons** overshadowed by **$\Theta(n)$ Node Traversals** -> overall **$O(n)$** time |
| Reading straight down the scroll from Entry One | **Linear Search** -- also $O(n)$, simpler, and faster in constant factors |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Verdict & The Two Prerequisites

**Short Answer:** **Yes, it is logically possible** to implement Binary Search on a sorted linked list (by finding the middle node of each active sub-list with two pointers -- `slow` moving 1 step and `fast` moving 2 steps -- and halving the range after each comparison). **However, it is practically inefficient**, because total time complexity degrades from **$O(\log n)$ to $O(n)$**, completely erasing Binary Search's advantage over plain Linear Search.

To run in **$O(\log n)$** time, Binary Search strictly requires **two** conditions:
1. **Sorted Order** -- satisfied by a sorted linked list.
2. **$O(1)$ Random Access to the Middle Element (`arr[mid]`)** -- **violated** by a linked list.

### Mathematical Proof (Geometric Series Derivation)

On a singly linked list of length $n$, finding the midpoint of a segment of length $m$ requires traversing $m/2$ links sequentially:
- **Iteration 1 (length $n$):** Traverse $\frac{n}{2}$ links to reach the midpoint.
- **Iteration 2 (length $\frac{n}{2}$):** Traverse $\frac{n}{4}$ links to reach the new midpoint.
- **Iteration 3 (length $\frac{n}{4}$):** Traverse $\frac{n}{8}$ links, continuing down to $1$ node.

Summing the finite geometric series of pointer steps (in the worst case across $\log_2 n$ halvings):

$$T(n) = \frac{n}{2} + \frac{n}{4} + \frac{n}{8} + \dots + 1 = n\!\left(1 - \frac{1}{2^{\log_2 n}}\right) = n - 1 = \mathbf{\Theta(n)}$$

Notice the exact cost split:
- **Key comparisons:** Still at most $\lfloor \log_2 n \rfloor + 1 = O(\log n)$.
- **Pointer traversals (dominant term):** $\Theta(n)$ (and using slow/fast pointers adds an extra factor since `fast` steps through $n + \frac{n}{2} + \frac{n}{4} + \dots \approx 2n$ links!).
- **Overall Time Complexity:** $O(\log n) + \Theta(n) = \mathbf{O(n)}$.

### Worked Example: Searching for `70` in $n = 8$ Sorted Elements

Consider the sorted list `10, 20, 30, 40, 50, 60, 70, 80` ($n = 8$, target = `70`):

```text
Sorted Linked List:
head -> [10] -> [20] -> [30] -> [40] -> [50] -> [60] -> [70] -> [80] -> NULL
```

**Trace 1 -- Binary Search on a Sorted Array (`arr[0..7]`):**
1. `mid = (0 + 7) / 2 = 3` -> direct index `arr[3] = 40` (`40 < 70`, search `4..7`). **1 step.**
2. `mid = (4 + 7) / 2 = 5` -> direct index `arr[5] = 60` (`60 < 70`, search `6..7`). **1 step.**
3. `mid = (6 + 7) / 2 = 6` -> direct index `arr[6] = 70` (**Found!**). **1 step.**
- **Total Array Accesses:** $1 + 1 + 1 = \mathbf{3}$ steps ($\log_2 8 = 3$).

**Trace 2 -- Binary Search on the Sorted Linked List:**
1. **Sub-list `[10..80]` (8 nodes):** Must walk `10 -> 20 -> 30 -> 40` to locate middle `40` (**4 `slow` visits**; `fast` touches 8 nodes). Since `40 < 70`, move `low` to `50`.
2. **Sub-list `[50..80]` (4 nodes):** Must walk `50 -> 60` to locate middle `60` (**2 `slow` visits**; `fast` touches 4 nodes). Since `60 < 70`, move `low` to `70`.
3. **Sub-list `[70..80]` (2 nodes):** Inspect `70` (**1 visit -- Found!**).
- **Total Linked List Midpoint-Walk Visits:** $4 + 2 + 1 = \mathbf{7}$ visits ($= n - 1$, plus `fast`-pointer overhead).
- **Compare with Plain Linear Search:** Walk `10 -> 20 -> 30 -> 40 -> 50 -> 60 -> 70` = **7 visits** with half the pointer work and simpler code!

| Search Method | Data Structure | Key Comparisons | Node/Element Visits ($n=8$, target `70`) | Overall Time Complexity |
|---|---|---|---|---|
| **Binary Search** | Sorted Array | `3` | **`3`** | **$O(\log n)$** |
| **Binary Search** | Sorted Linked List | `3` | `7` (`4 + 2 + 1`, plus fast-pointer steps) | **$O(n)$** |
| **Linear Search** | Sorted Linked List | `7` | `7` | **$O(n)$** |

### Why This Works & Why Not

- **Why It Is Logically Valid Yet Practically Worse:** Eliminating half the remaining nodes per comparison still works logically because the elements are ordered. However, the *cost of reaching each midpoint* scales linearly with sub-list length, so $\frac{n}{2} + \frac{n}{4} + \dots$ collapses right back to $O(n)$ -- and because slow/fast pointers walk roughly $2n$ links total, Linked-List Binary Search actually runs **slower** than plain Linear Search for integers!
- **The Rare Exception (Expensive Comparisons):** Because key comparisons remain **$O(\log n)$**, Binary Search on a sorted linked list would only beat Linear Search if each single *comparison* were astronomically more expensive than traversing links (for example, comparing two multi-megabyte documents or running a slow remote comparison oracle).
- **How to Restore $O(\log n)$ Search on Pointer-Based Structures:** Upgrade a plain linked list into a **Skip List** (multi-level express-lane forward pointers skipping $\frac{n}{2}, \frac{n}{4}, \dots$ nodes in $O(1)$ hops) or a **Balanced Binary Search Tree (AVL / Red-Black Tree)** -- both achieve true **$O(\log n)$** search without contiguous arrays.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Lead with the balanced two-part verdict:** *"Yes, it is logically possible, but it is NOT efficient because lack of $O(1)$ random access degrades time complexity from $O(\log n)$ to $O(n)$."*
2. **State both prerequisites of Binary Search** (sorted order + random access) and pinpoint which one fails.
3. **Write the geometric series proof** ($T(n) = n/2 + n/4 + n/8 + \dots + 1 = n - 1 = \Theta(n)$).
4. **Trace the exact 8-node example (`10..80`, target `70`)** comparing Array Binary Search (`3` steps) vs. Linked List Binary Search (`4 + 2 + 1 = 7` visits) vs. Linear Search (`7` visits), and mention **Skip Lists / Balanced BSTs** as the proper pointer-based fix.

### Common Traps to Avoid
- **Trap 1 -- Answering a blunt "No, impossible!":** Strictly speaking, you *can* code Binary Search on a linked list (using slow/fast pointers); examiners award full marks for explaining **why it is possible logically yet useless asymptotically ($O(n)$)**.
- **Trap 2 -- Confusing Key Comparisons with Total Time Complexity:** Element comparisons stay **$O(\log n)$**, while node traversals dominate at **$\Theta(n)$** -- a classic tricky MCQ distinction!
- **Trap 3 -- Forgetting Constant-Factor Overhead:** On standard numbers, Linked-List Binary Search is not just "tied" with Linear Search -- its two-pointer middle-finding loop actually performs *more* pointer dereferences than simple Linear Search.
