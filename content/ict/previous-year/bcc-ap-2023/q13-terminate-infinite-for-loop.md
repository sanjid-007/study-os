---
id: bcc-ap-2023-q13
title: "How to Terminate an Infinite `for(;;)` Loop in C / C++ / Java"
track: ict
trackLabel: ICT & Computer
subject: programming
subjectLabel: Programming & Control Flow
topic: Loops & Loop Termination
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 13
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. `for(;;)` is an unconditional infinite loop because omitting the middle condition defaults to true forever.\n2. The standard statement used to terminate `for(;;)` cleanly is `break;` (exits only the loop and continues after it).\n3. Other valid ways to exit include `return;` (exits the entire function), `goto label;` (in C/C++), throwing an exception (`throw`), or `exit(0)` / external interrupt (`Ctrl+C`) to terminate the program."
memoryHook: "`for(;;)` is a merry-go-round with no timer -- pull the `break;` lever to step off cleanly, `return;` to leave the whole building, or `exit()` to close the entire park!"
tags:
  - for-loop
  - infinite-loop
  - break-statement
  - control-flow
  - programming
  - bcc
  - written
---

## Problem Statement

What can be used to **terminate `for(;;)`**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Stepping Off a Non-Stop Carousel:** Imagine a carousel at a fairground that has no automatic 3-minute timer -- once switched on, it spins forever. How do you get off safely?
- **Normal Stop Lever (`break`):** Pull the ride's stop brake so you step off the carousel and keep walking through the fairground.
- **Leave the Fairground Gate (`return`):** Walk straight out of the current hall back to the main entrance immediately.
- **Emergency Power Cut (`exit` / External Kill):** Shut down the entire fairground power switch if an emergency happens!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Non-stop carousel with no timer | **`for(;;)`** (omitted condition evaluates to `true`, creating an infinite loop). |
| Pull stop brake to step off the ride only | **`break;`** (immediately exits the innermost loop; execution resumes right after the loop). |
| Walk straight out of the current hall | **`return;`** (exits the loop AND the entire enclosing function immediately). |
| Emergency power switch / alarm | **`throw` (Exception)**, **`goto` (C/C++)**, **`exit(0)`**, or external signal (`Ctrl+C`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
An infinite `for(;;)` loop can be terminated using:
1. **`break;` statement** *(primary, cleanest way to exit just the loop)*
2. **`return;` statement** *(exits both the loop and the enclosing function)*
3. **Throwing an exception (`throw`)** *(jumps to an enclosing `catch` block in C++/Java)*
4. **`goto label;`** *(in C/C++, jumps out of nested loops to a label outside)*
5. **Program termination / external interrupt** *(calling `exit(0)` / `System.exit(0)` or OS signal like `Ctrl+C` / `SIGINT`)*

### Concrete Example Using `break;`
```c
#include <stdio.h>
int main() {
    int count = 1;
    for (;;) {               // Infinite loop
        printf("%d ", count);
        if (count == 5) {
            break;           // Cleanly terminates the loop!
        }
        count++;
    }
    // Output: 1 2 3 4 5
    return 0;
}
```

### Why This Works & Why Not
- **Why `continue;` does NOT terminate `for(;;)`:** `continue;` merely skips the rest of the *current* iteration and jumps straight back to the top of the infinite loop -- it never stops the loop!
- **Why `for(;;)` is valid syntax in C, C++, and Java:** All three expressions in `for (init; condition; update)` are optional; an empty condition is defined by the language standard as always `true` (just like `while (1)` or `while (true)`).

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. Lead with **`break;` statement** as the primary answer.
2. List the other valid termination mechanisms clearly: **`return;`**, **throwing an exception**, **`goto` (C/C++)**, and **`exit()` / external termination (`Ctrl+C`)**.
3. Include a 4-line `for(;;)` code snippet showing `if (cond) break;`.

### Common Exam Traps
- **Listing `continue` as a terminator:** `continue` skips ONE iteration -- it **never** terminates the loop!
- **Thinking `for(;;)` causes a syntax error:** It is 100% legal standard syntax in C, C++, Java, and JavaScript.
