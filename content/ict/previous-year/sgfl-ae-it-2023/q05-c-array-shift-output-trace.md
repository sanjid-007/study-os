---
id: sgfl-2023-q5
title: Output Trace of C Array Shift Function (PrintArray & FunctionArray)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: C Loop Tracing & In-Place Array Manipulation
category: previous-year
itemType: written
difficulty: medium
examSlug: sgfl-ae-it-2023
examInstitute: SGFL
examPost: Assistant Engineer (IT)
examYear: 2023
examAuthority: BUET
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Starting with num[] = {11, 2, 3, 4, 5}, PrintArray prints all 5 elements without spaces (112345).
  Each iteration i = 1..4 copies num[i] backward into num[i - 1] and prints the updated array, producing 5 lines: 112345, 22345, 23345, 23445, 23455.
  Bonus comparison: in standard Insertion Sort on {11, 2, 3, 4, 5}, 11 shifts right instead of being overwritten, producing 2 11 3 4 5 -> ... -> 2 3 4 5 11.
memoryHook: "Overwriting left neighbor num[i - 1] = num[i] walks the wave 2, 3, 4, 5 one step left per line -> 112345, 22345, 23345, 23445, 23455!"
tags:
  - c-programming
  - arrays
  - output-trace
  - loops
---

## Problem Statement

Trace and find the exact output of the following C array-manipulation program (clean compilable form):

```c
#include <stdio.h>

void PrintArray(int num[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d", num[i]);
    }
    printf("\n");
}

void FunctionArray(int num[], int n) {
    for (int i = 1; i < n; i++) {
        int key = num[i];
        num[i - 1] = key;
        PrintArray(num, n);
    }
}

int main(void) {
    int num[] = {11, 2, 3, 4, 5};
    PrintArray(num, 5);
    FunctionArray(num, 5);
    return 0;
}
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine 5 lockers sitting side by side holding the numbers `[11, 2, 3, 4, 5]`. First, Rahim photographs the whole row tightly glued together with no spaces: **`112345`**.

Now Rahim walks from Locker `1` to Locker `4`. At every step `i`, he reads the number sitting in Locker `i` and **copies it straight into the locker immediately to its left (`i - 1`)**, erasing whatever used to sit there, and takes a fresh photo:
- **Step `i = 1`:** Copies `2` over `11` -> `[2, 2, 3, 4, 5]` -> photo: **`22345`**
- **Step `i = 2`:** Copies `3` over `2` -> `[2, 3, 3, 4, 5]` -> photo: **`23345`**
- **Step `i = 3`:** Copies `4` over `3` -> `[2, 3, 4, 4, 5]` -> photo: **`23445`**
- **Step `i = 4`:** Copies `5` over `4` -> `[2, 3, 4, 5, 5]` -> photo: **`23455`**

Notice how `11` disappears on Step 1, and each step slides the next number one spot to the left, leaving a duplicate `5` at the far right end!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Photographing all 5 lockers glued with no spaces | `PrintArray(num, 5)` using `printf("%d", num[i])` (no space!) |
| Walking from index `1` through `4` | `for (int i = 1; i < n; i++)` (4 iterations) |
| Overwriting left neighbor with current value | Left-shift assignment `num[i - 1] = key;` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step State Table
| Call / Iteration | `i` | `key = num[i]` | Updated Array `num[0..4]` | Printed Line |
| --- | :---: | :---: | --- | --- |
| Initial `PrintArray` | — | — | `{11, 2, 3, 4, 5}` | **`112345`** |
| Loop pass 1 | `1` | `2` | `{2, 2, 3, 4, 5}` | **`22345`** |
| Loop pass 2 | `2` | `3` | `{2, 3, 3, 4, 5}` | **`23345`** |
| Loop pass 3 | `3` | `4` | `{2, 3, 4, 4, 5}` | **`23445`** |
| Loop pass 4 | `4` | `5` | `{2, 3, 4, 5, 5}` | **`23455`** |

### Exact Output
```text
112345
22345
23345
23445
23455
```

### Why This Works & Why Not
- **Why there are NO spaces in `112345`:** `printf("%d", num[i]);` has no space after `%d`, so `11` and `2` visually run together as `112345`!
- **Watch out for Insertion Sort lookalikes:** This function looks superficially like Insertion Sort (`int i, j, key;`), **but** real Insertion Sort shifts elements **RIGHT** (`num[j + 1] = num[j]`) while `j >= 0 && num[j] > key`, then writes `num[j + 1] = key` — which would preserve `11` and end with `{2, 3, 4, 5, 11}`! Always trace the exact assignment direction (`num[j] = num[j + 1]` left-shift vs. `num[j + 1] = num[j]` right-shift)!

## 4. Written Exam Blueprint & Common Traps

1. **Draw a clean iteration-by-iteration state table** tracking `i`, `key`, and `num[0..4]`.
2. **Write the exact 5 output lines cleanly** with no extra spaces.
3. **Classic Trap:** Assuming any loop with `key = num[i]` is automatically Insertion Sort — ALWAYS trace the actual assignment lines carefully!
