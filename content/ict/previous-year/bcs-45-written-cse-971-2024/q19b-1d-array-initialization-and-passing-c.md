---
id: bcs45-cse-q19b
title: Initializing 1-D Arrays & Passing Arrays to Functions in C
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: 1-D Arrays, Array Decay & Pointer Parameter Passing in C
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. A 1-D array in C can be initialized at compile time (full, auto-sized, partial zero-filled, or C99 designated) or at run time using a loop.\n2. Passing an array to a C function triggers array decay: only the base address (&arr[0]) is passed as a pointer, never a full copy of all elements.\n3. All three parameter forms -- int arr[5], int arr[], and int *arr -- compile identically to int *arr, so always pass the array length as a separate parameter."
memoryHook: "Passing a C array hands the function a key card to Locker #0 (array decay) rather than hauling all 100 lockers across rooms -- so you must always shout the locker count (int n) alongside it."
version: 1
tags:
  - c-programming
  - arrays
  - pointers
  - functions
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

How can we initialize a 1-D array? How can we pass the array to a function in C?

## Story Analogy: Hallway Lockers and the Master Key Card

Picture a 1-D array in C as a **straight row of numbered school lockers** (`0, 1, 2, 3, 4`) bolted side-by-side in memory:

- **Initializing the array** is how you stock the lockers on Day 1: you can fill every locker explicitly, stock just the first two and let the caretaker auto-fill the rest with `0`, or let the school count how many lockers to install based on your list.
- **Passing the array to a function** works like sending an inspector to check the lockers. Instead of detaching all 100 heavy lockers and dragging a photocopy of them into the inspector's office, C simply hands the inspector a **key card bearing the address of Locker #0** (`&arr[0]`). Because the key card only points to the *first* locker and does not say where the hallway ends, you **must also hand over the total locker count (`int size`)**! And if the inspector edits Locker #2, the real hallway locker changes directly.

## Part 1: Ways to Initialize a 1-D Array in C

A **one-dimensional (1-D) array** stores a fixed-size sequence of elements of the **same data type** in contiguous memory locations:

```c
data_type array_name[size];
```

### 1. Compile-Time Full Initialization
Specify both the size and every element inside curly braces:
```c
int marks[5] = {80, 85, 90, 75, 95};
```

### 2. Compile-Time Initialization Without Explicit Size
Omit the size inside `[]`; the compiler automatically counts the initializer items:
```c
int marks[] = {80, 85, 90, 75, 95};   // Compiler sets size = 5
```

### 3. Partial Initialization (Automatic Zero-Padding)
If fewer values than `size` are provided, C automatically initializes all remaining elements to `0`:
```c
int a[5] = {10, 20};   // Becomes {10, 20, 0, 0, 0}
int zeros[5] = {0};    // Sets every element to 0
```

### 4. Designated Initializers (C99 and later)
Initialize specific indices directly while leaving unlisted indices as `0`:
```c
int a[5] = {[0] = 10, [3] = 40};      // Becomes {10, 0, 0, 40, 0}
```

### 5. Run-Time Initialization (Using a Loop)
Read or compute values dynamically while the program executes:
```c
int a[5];
for (int i = 0; i < 5; i++) {
    scanf("%d", &a[i]);
}
```

## Part 2: Passing a 1-D Array to a Function in C

In C, an array is **never copied element-by-element** when passed to a function. Instead, the array name automatically **decays into a pointer to its first element** (`&arr[0]`).

### Three Equivalent Parameter Syntaxes

All three declarations below are treated **identically** as `int *arr` by the C compiler:

```c
// 1. Sized array notation (the 5 is ignored by the compiler)
void printArray(int arr[5], int n);

// 2. Unsized array notation (most idiomatic & readable)
void printArray(int arr[], int n);

// 3. Explicit pointer notation (shows what C actually receives)
void printArray(int *arr, int n);
```

### Memory & Call Flow Diagram (Array Decay)

```text
main() stack frame                       printArray(int arr[], int n)
+-----------------------------------+    +-----------------------------+
| nums[0] nums[1] nums[2] nums[3]   |    | arr = 0x1000 (base pointer) |
| [  10 ] [  20 ] [  30 ] [  40 ]   |<---+ n   = 4      (explicit len) |
|  0x1000  0x1004  0x1008  0x100C   |    +-----------------------------+
+-----------------------------------+
Call site: printArray(nums, 4);   // nums decays to &nums[0] = 0x1000
```

### Complete Working C Program

```c
#include <stdio.h>

void doubleElements(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        arr[i] *= 2;   // Modifies caller's original array directly
    }
}

void printArray(const int *arr, int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main(void) {
    int nums[] = {1, 2, 3, 4, 5};
    int n = (int)(sizeof(nums) / sizeof(nums[0]));

    doubleElements(nums, n);
    printf("Updated array: ");
    printArray(nums, n);   // Output: 2 4 6 8 10
    return 0;
}
```

## Written Exam Angle (How to Score Full Marks)

- **Show at least 4 initialization patterns** (full, unsized, partial zero-fill, and loop/runtime) with exact C syntax.
- **Show all 3 function parameter forms** (`int arr[5]`, `int arr[]`, `int *arr`), explain **array decay** (passing the base address), draw the small pointer-to-`arr[0]` diagram, and explicitly explain **why passing `int size` is mandatory**.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (`sizeof` Inside a Function):** Inside `main()`, `sizeof(nums)` gives `5 * 4 = 20` bytes. Inside `void foo(int nums[])`, `sizeof(nums)` gives **pointer size** (`4` bytes on 32-bit, `8` bytes on 64-bit) — NEVER the array's total byte size!
- **MCQ Trap #2 (Uninitialized Local vs. Global Arrays):** An uninitialized **local** array (`int a[5];` inside `main`) holds **garbage values**, whereas a **global** or `static` array is automatically zero-initialized.
- **MCQ Trap #3 (Protecting Caller Data):** Because arrays are passed via pointer, functions can mutate the original array. Add `const` (`const int arr[]`) whenever a function should only read elements.
