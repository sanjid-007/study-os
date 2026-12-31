---
id: c2b-oit-2024-q14
title: C Function to Print All Numbers Divisible by 3 in an Integer Array
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: Programming in C
topic: C Arrays, Functions & Modulo Operator (%)
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. Pass BOTH the array (const int arr[]) and its length (int size) into the C function, because an array decays into a pointer inside function parameters and loses its length.\n2. Loop i from 0 to size - 1 and check divisibility using the modulo operator: if (arr[i] % 3 == 0), print arr[i].\n3. Runs in O(n) time and O(1) extra space; works cleanly for positive multiples, 0 (0 % 3 == 0), and negative multiples like -6 (-6 % 3 == 0)."
memoryHook: "Inspecting boxes on a conveyor belt: hand the inspector both the belt AND the box count, check if dividing each box's tag by 3 leaves zero leftover coins (arr[i] % 3 == 0), and call out every winner!"
version: 1
tags:
  - programming-c
  - arrays
  - functions
  - modulo
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Write a **C function** that receives an **array of integers as a parameter** and **prints the numbers divisible by 3** in the array.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Ticket Inspector at the Gate.** Imagine a line of `8` visitors standing outside a hall, each wearing a numbered badge: `1, 3, 4, 6, 9, 12, 15, 17`. The manager hires a helper named Sajib with one simple rule: *"Walk down the line from the first visitor to the last. Whenever a visitor's badge number can be split into exact groups of 3 with zero leftovers, shout their badge number out loud!"*

**Scene 2: Why the Manager Must Tell Sajib How Long the Line Is.** When the manager points to the first person in line, Sajib can see where the line *starts*, but there is no stop sign painted on the floor after the 8th visitor! If the manager doesn't ALSO tell Sajib *"There are `8` people in line,"* Sajib would keep walking right out into the street reading random passersby!

**Scene 3: Walking the Line One by One.** Sajib starts at position `0` and checks each badge by dividing by `3` and looking at the remainder:
- `1` $\to$ remainder `1` (skip)
- `3` $\to$ remainder `0` $\to$ **Shout `3`!**
- `4` $\to$ remainder `1` (skip)
- `6` $\to$ remainder `0` $\to$ **Shout `6`!**
- `9` $\to$ remainder `0` $\to$ **Shout `9`!**
- `12` $\to$ remainder `0` $\to$ **Shout `12`!**
- `15` $\to$ remainder `0` $\to$ **Shout `15`!**
- `17` $\to$ remainder `2` (skip)

Done in one single walk down the line!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & C Syntax |
|---|---|
| Line of numbered badges | **1-D Integer Array** (`int numbers[] = {1, 3, 4, ...}`) |
| Pointing to the first visitor + giving total count | **Array Parameter + Size Parameter** (`void printDivisibleBy3(const int arr[], int size)`) |
| Checking if splitting by 3 leaves zero leftovers | **Modulo Operator (`%`)**: `arr[i] % 3 == 0` |
| Walking from position `0` to `size - 1` | **Linear Traversal `for` Loop** ($O(n)$ time complexity) |
| Shouting out matching badge numbers | **Formatted Output** via `printf("%d\n", arr[i]);` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete, Runnable C Program

```c
#include <stdio.h>

// Function that receives an integer array and its size,
// and prints all elements divisible by 3.
void printDivisibleBy3(const int arr[], int size) {
    for (int i = 0; i < size; i++) {
        if (arr[i] % 3 == 0) {
            printf("%d\n", arr[i]);
        }
    }
}

int main(void) {
    int numbers[] = {1, 3, 4, 6, 9, 12, 15, 17};
    int size = sizeof(numbers) / sizeof(numbers[0]);

    printf("Numbers divisible by 3:\n");
    printDivisibleBy3(numbers, size);

    return 0;
}
```

### Concrete Dry-Run Trace (`numbers = {1, 3, 4, 6, 9, 12, 15, 17}`, `size = 8`)

| Loop Index `i` | `arr[i]` | `arr[i] % 3` | Condition `arr[i] % 3 == 0` | Printed Output |
|---|---|---|---|---|
| `0` | `1` | `1` | False | *(none)* |
| `1` | `3` | `0` | **True** | `3` |
| `2` | `4` | `1` | False | *(none)* |
| `3` | `6` | `0` | **True** | `6` |
| `4` | `9` | `0` | **True** | `9` |
| `5` | `12` | `0` | **True** | `12` |
| `6` | `15` | `0` | **True** | `15` |
| `7` | `17` | `2` | False | *(none)* |

**Console Output:**
```text
Numbers divisible by 3:
3
6
9
12
15
```

### Complexity Analysis
- **Time Complexity:** **$O(n)$** -- inspects each of the $n$ array elements exactly once.
- **Auxiliary Space Complexity:** **$O(1)$** -- only uses a single loop counter variable `i`.

### Why This Works & Why Not

- **Why you MUST pass `int size` as a second parameter in C:** In C, when you pass an array `numbers` to a function, it **decays into a pointer** (`const int *`) to its first element. If you tried writing `sizeof(arr) / sizeof(arr[0])` *inside* `printDivisibleBy3`, `sizeof(arr)` would return the byte size of a pointer (`8` bytes on 64-bit, `4` bytes on 32-bit) instead of the whole array -- silently skipping most of the array! Always compute `sizeof(numbers) / sizeof(numbers[0])` in `main()` and pass `size` explicitly.
- **Why `const int arr[]` is good engineering practice:** Marking the parameter `const` guarantees the function only *reads* the array and cannot accidentally overwrite elements.
- **Edge cases handled automatically:** `0 % 3 == 0` (mathematically `0 = 3 * 0`, so 0 is divisible by 3), negative multiples like `-6 % 3 == 0` evaluate to `0` in C, and an empty array (`size == 0`) exits the loop immediately without out-of-bounds access.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Define the reusable function `void printDivisibleBy3(const int arr[], int size)` cleanly with proper `for (int i = 0; i < size; i++)` and `if (arr[i] % 3 == 0)`.
2. Include a short `main()` demonstrating how `size = sizeof(numbers) / sizeof(numbers[0])` is computed and passed to the function.
3. Show the exact sample output (`3, 6, 9, 12, 15`) and mention $O(n)$ time / $O(1)$ space.

### High-Yield Traps to Avoid
1. **Computing `sizeof(arr)` Inside the Called Function:** Because `arr` decays to a pointer in C function parameters, `sizeof(arr) / sizeof(arr[0])` inside the function gives the **wrong length** (`2` on 64-bit or `1` on 32-bit!). Always pass `size` as a parameter.
2. **Off-by-One Loop Bound (`i <= size`):** Valid indices are `0` through `size - 1`. Writing `i <= size` reads past the end of the array (Undefined Behavior!).
3. **Confusing Division (`/`) With Modulo (`%`):** `arr[i] / 3 == 0` checks whether `arr[i]` is between `-2` and `2`, NOT divisibility by 3! Always use `arr[i] % 3 == 0`.
