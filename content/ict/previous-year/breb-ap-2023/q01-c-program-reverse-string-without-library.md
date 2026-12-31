---
id: breb-2023-q1
title: C Program to Reverse a String Without Using Any Library Function
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Strings & Two-Pointer Reversal
itemType: written
category: previous-year
examSlug: breb-ap-2023
examInstitute: BREB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-18"
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. To reverse a string TRULY without string library functions (no strrev() AND no strlen() from <string.h>), first count characters manually with a while (str[len] != '\\0') len++; loop.\n2. Place two pointers at both ends (i = 0, j = len - 1) and repeatedly swap str[i] and str[j] while moving inward (i++, j--) until i >= j.\n3. This runs in O(n) time and O(1) in-place memory, turning 'Dhaka' into 'akahD' without touching the ending null byte '\\0'."
memoryHook: "Walk to the end of a row of letter tiles to count how many exist, then have two friends start at opposite ends and swap tiles inward until they meet in the middle!"
version: 1
tags:
  - c-programming
  - strings
  - two-pointers
  - in-place-reversal
  - breb
  - written
---

## Problem Statement

Write a **C program** to **reverse a string without using any string library function** (such as `strrev()` or `strlen()`).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Flipping a Row of Scrabble Tiles Without a Measuring Tape:** Imagine five wooden letter tiles laid out on a table spelling **`D - H - A - K - A`**, followed by a small blank stop-block showing where the word ends. Your job is to reverse the word in place—without using any fancy tool or extra table!

**Scene 2 -- Step 1: Counting the Tiles Yourself:** First, point your finger at slot `0` and slide right (`D`, `H`, `A`, `K`, `A`) until your finger bumps into the blank stop-block. You counted **`5` tiles** (slots `0` through `4`).

**Scene 3 -- Step 2: Two-Hand Swap Inward:** Now put your **left hand** on the first tile (slot `0`: `D`) and your **right hand** on the last tile (slot `4`: `A`):
1. **Swap `0` and `4`:** Pick up `D` in a spare tray (`temp`), move `A` into slot `0`, and drop `D` into slot `4` $\rightarrow$ **`A - H - A - K - D`**. Move left hand right (`1`) and right hand left (`3`).
2. **Swap `1` and `3`:** Swap `H` and `K` $\rightarrow$ **`A - K - A - H - D`**. Move left hand right (`2`) and right hand left (`2`).
3. **Hands Meet at the Middle (`2 == 2`):** Stop! The middle letter `A` stays right where it is, and the blank stop-block at slot `5` was never moved. Your tiles now spell **`A - K - A - H - D`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Blank stop-block marking the end of the word | **Null Terminator `'\0'`** — marks the end of every C string. |
| Sliding a finger until hitting the stop-block | **Manual Length Loop** `while (str[len] != '\0') len++;` (replaces `strlen()` from `<string.h>`). |
| Left hand (`i = 0`) and right hand (`j = len - 1`) walking inward | **Two-Pointer Technique** — stops cleanly when `i >= j`. |
| Spare tray holding one letter during a swap | **Temporary Variable `char temp`** — prevents overwriting a character mid-swap. |
| Reversing tiles on the exact same table | **In-Place Algorithm** — $O(1)$ auxiliary space, $O(n)$ time. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete C Program (Zero `<string.h>` Dependency!)

```c
#include <stdio.h>

int main(void) {
    char str[100];
    int len = 0, i, j;

    printf("Enter a string: ");
    scanf("%99s", str);

    // Step 1: Manually compute string length (no strlen()!)
    while (str[len] != '\0') {
        len++;
    }

    // Step 2: Reverse in place using two pointers
    for (i = 0, j = len - 1; i < j; i++, j--) {
        char temp = str[i];
        str[i] = str[j];
        str[j] = temp;
    }

    printf("The reversed string is: %s\n", str);
    return 0;
}
```

*(Note: If the string can contain spaces like `"Hello World"`, read with `fgets(str, sizeof(str), stdin)` and stop the length count at `str[len] != '\0' && str[len] != '\n'`, then set `str[len] = '\0';` before reversing!)*

### Step-by-Step Dry-Run Trace (`str = "Dhaka"`)

1. **Length Loop:**
   - `str[0]='D'`, `str[1]='h'`, `str[2]='a'`, `str[3]='k'`, `str[4]='a'`, `str[5]='\0'` $\implies$ `len = 5`.
2. **Swap Loop (`i = 0`, `j = 4`):**

| Iteration | `i` | `j` | `i < j`? | Swap Performed | `str` After Swap |
|---|---|---|---|---|---|
| 1 | `0` | `4` | Yes (`0 < 4`) | `'D'` $\leftrightarrow$ `'a'` | `"ahakD"` |
| 2 | `1` | `3` | Yes (`1 < 3`) | `'h'` $\leftrightarrow$ `'k'` | `"akahD"` |
| 3 | `2` | `2` | No (`2 < 2` false) | Loop terminates! | **`"akahD"`** |

- **Output:** `The reversed string is: akahD`

### Complexity Analysis
- **Time Complexity:** $O(n)$ — one pass of $n$ steps to find length + $n/2$ swaps.
- **Space Complexity:** $O(1)$ — reverses strictly in place using just one `char temp` variable!

### Why This Works & Why Not

- **Why you MUST NOT call `strlen()` here:** The prompt explicitly says *"without using a library function"*. Calling `strlen()` from `<string.h>` violates that rule—a 3-line `while (str[len] != '\0') len++;` loop is completely library-free and takes two seconds to write!
- **Why the loop stops at `i < j` (halfway) instead of going to `len`:** If you kept swapping past the midpoint (`i >= j`), you would swap every pair a **second time**, flipping the string right back to its original order!
- **Why `j` starts at `len - 1`, NOT `len`:** Index `len` holds the null terminator `'\0'`. Swapping `str[0]` with `str[len]` would put `'\0'` at index `0`, turning your entire output into an empty string `""`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Include ONLY `#include <stdio.h>` (do NOT include `<string.h>` or call `strlen()` / `strrev()`!).
2. Compute `len` manually with `while (str[len] != '\0') len++;`.
3. Reverse in place with `for (i = 0, j = len - 1; i < j; i++, j--)` using a `char temp` swap.
4. Show a 3-line dry-run example (e.g., `"Dhaka"` $\rightarrow$ `"akahD"`) and state $O(n)$ time, $O(1)$ extra space.

### High-Yield Exam Traps
1. **Using `strlen()` from `<string.h>`:** Many careless answers avoid `strrev()` yet still call `strlen()`—a strict examiner deducts marks because `strlen()` IS a string library function!
2. **Swapping `str[len]` (`'\0'`) into `str[0]`:** Starting `j = len` instead of `j = len - 1` puts `'\0'` at the start of the string, printing nothing!
3. **Forgetting `temp` During Swap:** Writing `str[i] = str[j]; str[j] = str[i];` overwrites `str[i]` permanently, producing `"akaka"` instead of `"akahD"`.
