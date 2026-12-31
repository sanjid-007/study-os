---
id: dmtcl-2023-q2
title: C Program for Uppercase to Lowercase String Conversion (ASCII +32 Rule)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Strings & ASCII Character Conversion
itemType: written
category: previous-year
examSlug: dmtcl-ae-ict-2023
examInstitute: DMTCL
examPost: Assistant Engineer (ICT)
examYear: 2023
examDate: "2023-01-27"
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. In ASCII, uppercase letters 'A'-'Z' sit at codes 65-90, while lowercase letters 'a'-'z' sit at codes 97-122—exactly 32 positions higher ('a' - 'A' = 32).\n2. Loop through every character until '\\0': whenever str[i] >= 'A' && str[i] <= 'Z', convert it in place with str[i] = str[i] + 32 (leaving lowercase letters, digits, and spaces untouched!).\n3. Read input safely with fgets() instead of unsafe gets(), or note the standard <ctype.h> helper tolower()—runs in O(n) time and O(1) extra space."
memoryHook: "In the ASCII apartment building, capital 'A' lives on Floor 65 and lowercase 'a' lives exactly 32 floors upstairs on Floor 97—so any capital letter just takes the '+32' elevator straight to lowercase!"
version: 1
tags:
  - c-programming
  - strings
  - ascii
  - character-conversion
  - dmtcl
  - written
---

## Problem Statement

Write a **C program** to convert **uppercase** letters in a string to **lowercase**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Matching Floors in an Alphabet Apartment Building:** Inside a computer, every letter is stored as a plain number from a universal seating chart:
- Capital letters `'A'` through `'Z'` live in rooms **`65` through `90`**.
- Lowercase letters `'a'` through `'z'` live in rooms **`97` through `122`**.

Notice the super neat pattern!
- `'a' - 'A'` = `97 - 65` = **`32`**
- `'b' - 'B'` = `98 - 66` = **`32`**
- `'z' - 'Z'` = `122 - 90` = **`32`**

Every single lowercase letter sits **exactly `32` steps above** its matching uppercase letter!

**Scene 2 -- Walking Down a Banner and Shushing Only the Loud Capital Letters:** Imagine reading a banner that says `"Hello DMTCL 2023!"` character by character from left to right:
- `'H'` (`72`, capital!): add `32` $\rightarrow$ `104` (`'h'`).
- `'e'`, `'l'`, `'l'`, `'o'` (already lowercase!): leave them alone!
- `' '` (space!): leave it alone!
- `'D'`, `'M'`, `'T'`, `'C'`, `'L'` (all capitals!): add `32` to each $\rightarrow$ `'d'`, `'m'`, `'t'`, `'c'`, `'l'`.
- `'2'`, `'0'`, `'2'`, `'3'`, `'!'` (digits & punctuation!): leave them alone!
Result: **`"hello dmtcl 2023!"`** — clean, safe, and zero corruption of non-capital characters!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Universal seating chart mapping letters to integers | **ASCII Encoding** (`'A'..'Z'` = `65..90`, `'a'..'z'` = `97..122`). |
| Checking if a character is a capital letter | **Range Guard**: `if (str[i] >= 'A' && str[i] <= 'Z')`. |
| Moving `32` rooms up from capital to lowercase | **ASCII Offset Shift**: `str[i] = str[i] + 32;` (or `str[i] += ('a' - 'A');`). |
| Stopping at the end of the banner | **Null Terminator Check**: `while (str[i] != '\0')`. |
| Safely reading a full line with spaces | **`fgets(str, sizeof(str), stdin)`** (safe replacement for removed/unsafe `gets()`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete C Program (Clean, Safe, Self-Contained)

```c
#include <stdio.h>
#define MAX 100

void toLowerCase(char *str) {
    int i = 0;
    while (str[i] != '\0') {
        if (str[i] >= 'A' && str[i] <= 'Z') {
            str[i] = str[i] + 32;  // Same as str[i] += ('a' - 'A')
        }
        i++;
    }
}

int main(void) {
    char str[MAX];

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);

    toLowerCase(str);

    printf("Lowercase string: %s", str);
    return 0;
}
```

*(Note: Using the standard library `<ctype.h>`, the conversion line can also be written cleanly as `str[i] = (char)tolower((unsigned char)str[i]);`.)*

### Step-by-Step Dry-Run Trace (`Input: "Metro 2023"`)

| Index `i` | Original `str[i]` | ASCII Value | In `'A'..'Z'`? | Action | New `str[i]` |
|---|---|---|---|---|---|
| `0` | `'M'` | `77` | **Yes** | `77 + 32 = 109` | `'m'` |
| `1` | `'e'` | `101` | No | Keep unchanged | `'e'` |
| `2` | `'t'` | `116` | No | Keep unchanged | `'t'` |
| `3` | `'r'` | `114` | No | Keep unchanged | `'r'` |
| `4` | `'o'` | `111` | No | Keep unchanged | `'o'` |
| `5` | `' '` | `32` | No | Keep unchanged | `' '` |
| `6..9` | `'2','0','2','3'` | `50,48,50,51` | No | Keep unchanged | `'2','0','2','3'` |

- **Output:** `Lowercase string: metro 2023`

### Complexity Analysis
- **Time Complexity:** $O(n)$ (visits each character of length $n$ once).
- **Space Complexity:** $O(1)$ auxiliary space (modifies the string in place).

### Why This Works & Why Not

- **Why we ONLY convert `'A'..'Z'` instead of toggling `'a'..'z'` too:** The prompt specifically asks for **uppercase to lowercase** conversion (`"Hello"` $\rightarrow$ `"hello"`). Adding an `else if ('a'..'z') str[i] -= 32;` branch turns the program into a **case toggler** (`"Hello"` $\rightarrow$ `"hELLO"`), which violates an uppercase-to-lowercase specification!
- **Why you MUST check `str[i] >= 'A' && str[i] <= 'Z'` before adding `32`:** If you blindly added `32` to EVERY character, a space `' '` (`32`) would turn into `'@'` (`64`), and lowercase `'a'` (`97`) would turn into garbage ASCII `129`!
- **Why `fgets()` is strictly better than `gets()`:** `gets()` performs zero bounds checking (causing classic buffer overflow vulnerabilities) and was officially removed from the C11 standard. `fgets(str, sizeof(str), stdin)` safely reads spaces AND respects buffer size `MAX`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Mention the ASCII relationship (`'A'` = 65, `'a'` = 97, difference = **`+32`**).
2. Write the clean C program with `if (str[i] >= 'A' && str[i] <= 'Z') str[i] += 32;` inside a `while (str[i] != '\0')` loop.
3. Use `fgets()` (safely supporting multi-word input with spaces) and show a quick sample Input/Output (`"DMTCL Metro"` $\rightarrow$ `"dmtcl metro"`).

### High-Yield Exam Traps
1. **Subtracting `32` Instead of Adding `32`:** Uppercase (`65–90`) has **smaller** ASCII codes than lowercase (`97–122`)! Upper $\rightarrow$ Lower **ADDS 32**; Lower $\rightarrow$ Upper **SUBTRACTS 32**!
2. **Accidentally Writing a Toggle-Case Program:** Converting `'a'..'z'` to uppercase as well changes `"Dhaka"` into `"dHAKA"` instead of `"dhaka"`—read carefully whether the prompt asks for *uppercase-to-lowercase* or *toggle case*!
3. **Using `scanf("%s", str)` When Input Contains Spaces:** `scanf("%s")` stops at the first whitespace—`fgets()` handles full sentences safely.
