---
id: desco-ae-2023-q1b
title: C Program to Store and Print an Array of Five Fruits
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Arrays of Strings in C
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-ae-2023
examInstitute: DESCO
examPost: Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  In C, store 5 fruit names in an array of constant string pointers (const char *fruits[5] = {"Apple", "Banana", "Orange", "Grape", "Mango"};) and loop i = 0..4 printing each element with %s.
  Using const char * avoids wasting fixed 2D buffer space and satisfies modern C/C++ string-literal safety rules.
memoryHook: "An array of 5 fruit labels = const char *fruits[5]; walk indices 0 to 4 and print i + 1 with %s!"
tags:
  - c-programming
  - arrays
  - strings
---

## Problem Statement

Write a C or C++ program to store and print an array of five fruits.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim sets up **5 numbered wooden baskets** on a market shelf labeled Slot `0` through Slot `4`, placing a name tag on each basket: `"Apple"`, `"Banana"`, `"Orange"`, `"Grape"`, `"Mango"`.

To announce all five fruits to customers, Rahim walks from Basket `0` to Basket `4`, calls out the human-friendly item number (`1` to `5`) plus the name written on that tag, and moves neatly to the next line!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Five baskets holding text name tags | **Array of String Pointers** (`const char *fruits[5]`) |
| Walking from slot `0` to slot `4` | **`for (int i = 0; i < 5; i++)`** |
| Printing the word on tag `i` | **`printf("%d. %s\n", i + 1, fruits[i]);`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```c
#include <stdio.h>

int main(void) {
    const char *fruits[5] = {"Apple", "Banana", "Orange", "Grape", "Mango"};

    printf("Array of fruits:\n");
    for (int i = 0; i < 5; i++) {
        printf("%d. %s\n", i + 1, fruits[i]);
    }

    return 0;
}
```

### Exact Output
```text
Array of fruits:
1. Apple
2. Banana
3. Orange
4. Grape
5. Mango
```

### Why This Works & Why Not
- **Why `const char *fruits[5]` (not `char fruits[5]`):** `char fruits[5]` only holds **5 single characters** (like `'A'`), NOT 5 words! To store 5 strings, you need either an array of string pointers (`const char *fruits[5]`) or a 2D char array (`char fruits[5][20]`).
- **Why `const` matters in C++:** String literals live in read-only memory; modern C++ rejects assigning `"Apple"` to non-`const` `char *`, so `const char *` compiles cleanly in **both** C and C++!

## 4. Written Exam Blueprint & Common Traps

1. **Declare `const char *fruits[5]`** (or `string fruits[5]` in C++) and loop `0..4`.
2. **Classic Trap:** Writing `char fruits[5] = {"Apple", ...}` without the `*` pointer — compile error!
