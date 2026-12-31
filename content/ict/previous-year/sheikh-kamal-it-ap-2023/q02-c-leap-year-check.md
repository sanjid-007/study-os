---
id: skit-ap-2023-q2
title: C/C++ Program to Check Whether a Year Is a Leap Year
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Conditional Logic & Gregorian Leap Year Rule
category: previous-year
itemType: written
difficulty: easy
examSlug: sheikh-kamal-it-ap-2023
examInstitute: Sheikh Kamal IT Training Center
examPost: Assistant Programmer / Instructor
examYear: 2023
examDate: "2023-08-04"
examAuthority: ICT Division
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  A Gregorian year is a Leap Year if and only if: (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0).
  Never check ONLY (year % 4 == 0) — century years like 1900 and 2100 are divisible by 4, yet they are NOT leap years (only 400-multiples like 2000 and 2400 are!).
memoryHook: "Leap Year = divisible by 400 (2000 YES!), OR divisible by 4 AND NOT by 100 (1900 NO, 2024 YES)!"
tags:
  - c-programming
  - leap-year
  - conditionals
---

## Problem Statement

Write a C/C++ program to check whether a given year is a **Leap Year** or not.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Why does the calendar even have a weird 3-part rule for Leap Years?

Earth actually takes **`365.2422` days** — slightly *less* than `365.25` days — to orbit the Sun!
1. Adding 1 extra day every **4 years** (`2024, 2028`) fixes the `.25` part — **but** over-corrects slightly by 11 minutes per year!
2. After **100 years**, those extra 11 minutes add up to almost a whole extra day, so we **SKIP** the leap year on century marks (`1900, 2100` are **NOT** leap years)!
3. Skipping every 100 years under-corrects slightly, so every **400 years** (`2000, 2400`), we **PUT IT BACK**!

That simple astronomy tune-up gives the exact one-line rule: **divisible by 400, OR (divisible by 4 AND NOT by 100)!**

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Every 400th century year is a leap year | `(year % 400 == 0)` |
| Every 4th year EXCEPT plain 100th centuries | `(year % 4 == 0 && year % 100 != 0)` |
| Combined exact C/C++ Boolean expression | `if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

```c
#include <stdio.h>

int main(void) {
    int year;

    printf("Enter a year: ");
    if (scanf("%d", &year) != 1 || year <= 0) {
        printf("Invalid year.\n");
        return 1;
    }

    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
        printf("%d is a Leap Year.\n", year);
    } else {
        printf("%d is NOT a Leap Year.\n", year);
    }

    return 0;
}
```

### Edge-Case Verification Table
| Year | `% 400 == 0` | `% 4 == 0` | `% 100 != 0` | Result |
| :---: | :---: | :---: | :---: | --- |
| **`2024`** | False | True | True | **Leap Year** |
| **`2023`** | False | False | True | **Not a Leap Year** |
| **`1900`** | False | True | **False** | **Not a Leap Year** (Century trap!) |
| **`2000`** | **True** | True | False | **Leap Year** (400-year rule!) |

### Why This Works & Why Not
- **Why `if (year % 4 == 0)` alone fails exam rubrics:** It wrongly labels `1900`, `2100`, and `2200` as leap years — every government IT examiner specifically checks for the `100` and `400` century clauses!

## 4. Written Exam Blueprint & Common Traps

1. **Write the exact one-line condition:** `(year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)`.
2. **Show all 4 test cases (`2024, 2023, 1900, 2000`)** to prove complete mastery.
3. **Classic Trap:** Writing `&&` instead of `||` between `year % 400 == 0` and `year % 100 != 0` — impossible for any number to be both divisible by 400 AND not divisible by 100!
