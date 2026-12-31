---
id: bcc-ap-2023-q32
title: Declaring an Array Without Size in C/C++
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Arrays & Compile-Time Allocation
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 32
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Declaring a standalone array without a size and without an initializer (like int arr[];) causes a compile-time error because the compiler does not know how many bytes to reserve.
  Exceptions where omitting size is legal: with an initializer (int a[] = {1, 2, 3};), as a function parameter (void f(int a[])), or an extern declaration.
memoryHook: "Asking the compiler for empty lockers without saying how many makes it stop at compile time."
tags:
  - c-programming
  - arrays
  - compile-error
  - memory-allocation
---

## Problem Statement

What will occur when an array is declared without size?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim walks up to a carpenter and says, "Please build me a single solid row of connected wooden lockers right now."

The carpenter picks up his saw, pauses, and asks: "Sure — how many lockers do you want in the row? Five? Fifty? Five hundred?"

If Rahim just stares silently and refuses to give a number, **the carpenter cannot even start cutting wood**. He has to stop right on the spot and tell Rahim the order is invalid!

Now imagine a second case: Rahim walks in carrying **three backpacks** and says, "Build a row of lockers just big enough for these backpacks I brought." Now the carpenter simply counts the backpacks (`3`), builds 3 connected lockers, and finishes the job with no problem at all.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The carpenter planning and cutting wood before opening day | **The Compiler** (at compile time) |
| A solid connected row of lockers | **Contiguous Memory Array** |
| Asking for lockers without giving a count or items (`int arr[];`) | **Incomplete Array Type -> Compile-Time Error** |
| Bringing 3 backpacks so the carpenter counts them automatically (`int arr[] = {10, 20, 30};`) | **Implicit Size Deduction from Initializer List** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

In C and C++, a local or global array definition allocates a fixed, contiguous block of bytes on the stack or in static memory. The compiler MUST know the exact byte size (`element_count * sizeof(type)`) at compile time.

```c
// 1. INVALID — Compile-Time Error! (incomplete type / array size missing)
int arr[];

// 2. VALID — Compiler counts the 4 elements and allocates int arr[4]
int nums[] = {10, 20, 30, 40};

// 3. VALID — Function parameter decays to pointer (int *arr)
void printArray(int arr[], int n) { ... }

// 4. VALID — External declaration (actual size is defined in another file)
extern int sharedArr[];
```

### Why This Works & Why Not
- **Why `int arr[];` fails at compile time:** In C/C++, arrays are fixed-size value blocks — they do not automatically resize like Python lists or `std::vector`. Without either an explicit size or an initializer list, the compiler cannot compute stack frame offsets.
- **Why Java differs slightly:** In Java, `int[] arr;` is legal because `arr` is merely an unassigned **reference variable** (initialized to `null`), not an allocated array block — you still must specify size or elements when calling `new int[5]` or `{1, 2, 3}`.

## 4. Written Exam Blueprint & Common Traps

1. **Direct Answer:** A **Compile-Time Error** (specifically *"array size missing"* / *"storage size isn't known"*).
2. **High-Scoring Bonus:** Note the key exception — omitting the size IS valid when initialized immediately (`int a[] = {1, 2, 3};`) or in a function parameter (`void f(int a[])`).
3. **Classic Trap:** Answering "Runtime Error" or "Segmentation Fault" — the code never even compiles into an executable!
