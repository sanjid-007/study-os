---
id: brdb-ap-2023-q3
title: C Program to Count Occurrences of a Specific Character in a String
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Strings, Loops & Pointers in C
category: previous-year
itemType: written
difficulty: easy
examSlug: brdb-ap-2023
examInstitute: BRDB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-03-18"
examAuthority: BUET
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Walk through the string one character at a time until reaching the null terminator '\0', incrementing count whenever *str == targetChar.
  Use fgets() for safe string input and scanf(" %c", &ch) (with a leading space!) to skip any leftover newline; Time O(n), Space O(1).
memoryHook: "Slide a finger letter-by-letter until '\0'; every match clicks the tally counter +1!"
tags:
  - c-programming
  - strings
  - pointers
  - character-frequency
---

## Problem Statement

Write a C program (or pseudocode) to count how many times a specific character appears in a given string.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim writes the word `"BANGLADESH"` on a strip of paper ending with a tiny red stop dot (`\0`), and wants to count how many times the letter **`'A'`** appears.

He starts his tally counter at **`0`**, puts his finger on the first letter, and slides rightward one letter at a time:
- `B`? No.
- `A`? **Yes -> counter becomes `1`!**
- `N`, `G`, `L`? No.
- `A`? **Yes -> counter becomes `2`!**
- `D`, `E`, `S`, `H`? No.
- Red stop dot (`\0`)? **Stop!** Report final count: **`2`**.

Simple, linear, and never misses a single character!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Strip of letters ending in a red stop dot | **Null-terminated C string (`char str[]`, ending with `'\0'`)** |
| Sliding a finger rightward one letter at a time | **`while (*str != '\0') { ... str++; }`** (pointer/index traversal) |
| Tally counter starting at zero | **`int count = 0;`** |
| Checking if current letter matches target | **`if (*str == ch) count++;`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clean, Bug-Free C Program
```c
#include <stdio.h>

int countOccurrences(const char *str, char ch) {
    int count = 0;
    while (*str != '\0') {
        if (*str == ch) {
            count++;
        }
        str++;
    }
    return count;
}

int main(void) {
    char str[100];
    char ch;

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);

    printf("Enter the character to count: ");
    scanf(" %c", &ch); // Leading space skips leftover whitespace/newline

    int occurrences = countOccurrences(str, ch);
    printf("The character '%c' appears %d times in the string.\n", ch, occurrences);
    return 0;
}
```

### Sample Run & Complexity
```text
Enter a string: BANGLADESH
Enter the character to count: A
The character 'A' appears 2 times in the string.
```
- **Time Complexity:** $O(n)$ where $n$ is the length of the string (every character visited exactly once).
- **Auxiliary Space:** $O(1)$ (only a single integer counter and pointer).

### Why This Works & Why Not
- **Why `fgets()` instead of `gets()` or `scanf("%s")`:** `gets()` causes buffer overflows and was removed in C11; `scanf("%s")` stops at the first space; `fgets()` safely reads full lines with spaces up to `sizeof(str) - 1`.
- **Why `" %c"` (leading space) matters:** If you use `scanf("%c", &ch)` without a leading space after `scanf`, it accidentally reads the leftover `'\n'` Enter key! Putting a space (`" %c"`) makes it skip whitespace cleanly.
- **Case sensitivity:** `'A'` (ASCII 65) and `'a'` (ASCII 97) are distinct characters unless you normalize both with `tolower()`.

## 4. Written Exam Blueprint & Common Traps

1. **Write the clean modular function `countOccurrences(const char *str, char ch)`** plus `main()` and a sample input/output trace.
2. **Always loop until `'\0'`** (never hardcode array size `100`, which would scan uninitialized garbage beyond the string!).
3. **Classic Trap:** Forgetting `count = 0` or using `=` instead of `==` inside `if (*str == ch)`!
