---
id: biwta-2023-q2
title: C Program to Print Centered Alternating 0-1 Pyramid Pattern
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Nested Loops & Pattern Printing
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. For n = 3 rows (i = 1 to n), each row prints (n - i) leading spaces followed by (2*i - 1) digits.\n2. Inside the digit loop (k = 1 to 2*i - 1), print (k - 1) % 2 so odd positions print 0 and even positions print 1.\n3. Row 1 prints '  0', Row 2 prints ' 010', and Row 3 prints '01010', ending each row with a newline."
memoryHook: "Stacking a tile pyramid row by row: push (n - i) empty spacers on the left, then lay (2i - 1) black-and-white tiles starting with 0 on every odd step!"
version: 1
tags:
  - c-programming
  - nested-loops
  - pattern-printing
  - biwta
  - buet
  - written
---

## Problem Statement

Write a C program to print the following pattern:

```text
  0
 010
01010
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Building a 3-Row Brick Pyramid:** Imagine a mason named Kamal laying a small 3-row decorative triangle on a wall using black tiles (`0`) and white tiles (`1`). Because the triangle is centered, the top row cannot sit against the left edge—it has to be nudged to the right by empty space!

**Scene 2 -- Counting Spaces and Tiles on Each Row:** Kamal notices three simple patterns as he moves down from Row `1` to Row `3`:
- **Empty gaps on the left:** Row `1` needs `2` blank spaces, Row `2` needs `1` blank space, and Row `3` needs `0` blank spaces. The rule is always `total_rows - current_row`.
- **How many tiles in a row:** Row `1` has `1` tile, Row `2` has `3` tiles, and Row `3` has `5` tiles. Every row adds `2` more tiles than the row above it (`2 * row - 1`).
- **Which color tile goes next:** Every single row starts with a black tile (`0`) and then flips back and forth: `0`, then `1`, then `0`, then `1`, then `0`. Whenever the tile's position number in that row is odd (`1st, 3rd, 5th`), Kamal places `0`; whenever it is even (`2nd, 4th`), he places `1`.

**Scene 3 -- Stepping Down:** After finishing a row's tiles, Kamal drops his hand down to the next line and repeats the exact same recipe until all `3` rows are complete.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Moving row by row from top (`1`) to bottom (`n`) | **Outer `for` Loop** (`for (i = 1; i <= n; i++)`). |
| Placing `n - i` empty gaps on the left | **First Inner `for` Loop** printing leading spaces (`" "`). |
| Laying `2 * i - 1` tiles across the current row | **Second Inner `for` Loop** (`for (k = 1; k <= 2 * i - 1; k++)`). |
| Picking `0` for odd positions and `1` for even positions | **Modulo Operator** `(k - 1) % 2` (or `(k + 1) % 2`). |
| Moving down to the next row on the wall | **Newline Character** `printf("\n");`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete C Program

```c
#include <stdio.h>

int main(void) {
    int n = 3;

    for (int i = 1; i <= n; i++) {
        // 1. Print leading spaces to center the pyramid
        for (int j = 1; j <= n - i; j++) {
            printf(" ");
        }

        // 2. Print (2 * i - 1) alternating 0s and 1s starting with 0
        for (int k = 1; k <= 2 * i - 1; k++) {
            printf("%d", (k - 1) % 2);
        }

        // 3. Move to the next line
        printf("\n");
    }

    return 0;
}
```

*(Note: To make it work for any user-chosen height, replace `int n = 3;` with `int n; scanf("%d", &n);`.)*

### Line-by-Line Dry-Run Trace (`n = 3`)

| Row `i` | Leading Spaces (`n - i`) | Digit Count (`2*i - 1`) | `(k - 1) % 2` for `k = 1 .. 2*i - 1` | Exact Line Printed |
|---|---|---|---|---|
| `1` | `3 - 1 = 2` (`"  "`) | `1` | `k=1 -> 0` | `"  0"` |
| `2` | `3 - 2 = 1` (`" "`) | `3` | `k=1 -> 0`, `k=2 -> 1`, `k=3 -> 0` | `" 010"` |
| `3` | `3 - 3 = 0` (`""`) | `5` | `k=1 -> 0`, `k=2 -> 1`, `k=3 -> 0`, `k=4 -> 1`, `k=5 -> 0` | `"01010"` |

### Complexity Analysis
- **Time Complexity:** $O(n^2)$ because row $i$ prints $(n - i) + (2i - 1) = n + i - 1$ characters, summing to $\Theta(n^2)$ total characters.
- **Space Complexity:** $O(1)$ since only loop counters (`n, i, j, k`) are stored.

### Why This Works & Why Not

- **Why `(k - 1) % 2` (or `(k + 1) % 2`) instead of `k % 2`:** When `k` starts at `1`, `1 % 2` equals `1`, which would wrongly print `1`, `101`, `10101`. Subtracting `1` (or adding `1`, or starting `k = 0; k < 2 * i - 1`) makes the first digit `0` on every row.
- **Why two separate inner loops instead of one:** Spaces always come strictly *before* digits on every row. Separating the space loop (`j`) and the digit loop (`k`) keeps the logic clean and avoids messy `if/else` column math.
- **Why `printf("\n")` must stay inside the outer loop:** Putting it inside the inner loop would print one character per line; putting it outside the outer loop would glue all rows onto one single line (`  0 01001010`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Include `#include <stdio.h>` and `int main(void)` returning `0`.
2. Write the outer row loop (`1` to `n`), the space inner loop (`1` to `n - i`), the digit inner loop (`1` to `2 * i - 1`), and `printf("\n");`.
3. Add a brief 3-row trace showing exact space count and output so the examiner verifies your centering and alternation at a glance.

### High-Yield Exam Traps
1. **Printing `k % 2` Starting from `k = 1`:** Gives `1`, `101`, `10101` instead of `0`, `010`, `01010`. Always check the very first printed digit!
2. **Forgetting Leading Spaces:** Omitting the `j` loop produces a left-aligned triangle (`0`, `010`, `01010` all flush left) instead of the centered pyramid.
3. **Printing `i` Digits Instead of `2 * i - 1`:** Using `k <= i` prints `0`, `01`, `010` (lengths 1, 2, 3) instead of odd widths `1, 3, 5`.
