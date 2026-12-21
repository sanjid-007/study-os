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
quickSummary: "1. A 1-D array in C can be initialized at compile time (full, unsized/auto-counted, partial zero-padded, or C99 designated) or at run time inside a loop.\n2. Passing an array to a C function triggers array decay: only the base address (&arr[0]) is passed as a pointer, never a full copy of all elements.\n3. All three parameter forms -- int arr[5], int arr[], and int *arr -- compile identically to int *arr, so always pass the element count as a separate parameter."
memoryHook: "Passing a C array hands the function a key card pointing to Locker #0 (array decay) instead of hauling 1,000 bolted lockers into another room -- so you must always shout the locker count (int n) right beside it."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Walk down a school corridor and look at a straight row of five identical steel lockers bolted tightly side-by-side against the wall, numbered `0, 1, 2, 3, 4`. Every single locker is the exact same width and holds the exact same kind of item -- say, a student's weekly score card.

**Scene 1 -- Five Ways to Stock the Lockers on Day One:**
Before classes start, the school caretaker has five practical ways to load scores into those welded lockers:
1. **Pack every locker explicitly:** The caretaker orders exactly 5 lockers and drops all 5 score cards (`80, 85, 90, 75, 95`) straight into Lockers `#0` through `#4` before opening day.
2. **Let the carpenter count for you:** The caretaker hands over a stack of 5 score cards and says, *"Weld just enough lockers to fit these five!"* -- no need to write the number `5` twice and risk a mismatch.
3. **Stock just the first couple and blank-fill the rest:** The caretaker orders 5 lockers, slips cards into only Locker `#0` (`10`) and Locker `#1` (`20`), and the school rule automatically puts clean `0` cards into Lockers `#2, #3, #4` so no weird leftover scrap paper from last year remains inside. Even putting just one `0` card in `#0` cleanly zeroes the entire row!
4. **Pick specific numbered doors directly:** The caretaker puts `10` straight into Locker `#0` and `40` straight into Locker `#3`, letting all skipped doors fill cleanly with `0`.
5. **Fill them live as students walk in:** The caretaker installs 5 empty lockers first, then stands at the hallway entrance while students arrive one by one, placing each student's card into Locker `#0`, then `#1`, `#2`, `#3`, and `#4`.

*(Careful warning: if the caretaker installs 5 local classroom lockers and forgets to stock ANY of them, those lockers do NOT magically start clean -- they contain whatever dusty junk the previous class left behind!)*

**Scene 2 -- Sending an Inspector to Double Every Score (The Key Card Trick):**
Now suppose the Principal wants a strict Math Inspector sitting in another building to double every score inside that row of lockers. Imagine how ridiculously slow and wasteful it would be to unscrew all 1,000 bolted steel lockers from the wall, build a brand-new photocopy hallway of 1,000 duplicate lockers inside the Inspector's office, haul them across campus, double them, and drag them all back!

Instead, the school uses a brilliant shortcut. The Principal simply hands the Inspector a **tiny key card engraved with the exact corridor location of Locker #0**. Because every locker in the row is welded side-by-side at identical width, the moment the Inspector stands in front of Locker `#0`, he knows Locker `#1` is one step right, Locker `#2` is two steps right, and Locker `#4` is four steps right!

**Scene 3 -- Two Crucial Rules of the Key Card:**
That tiny key card is blazingly fast, yet it introduces two unforgettable rules:
- **You MUST hand over the locker count on a separate sticky note:** The key card ONLY tells the Inspector where Locker `#0` begins -- it has zero idea whether the row holds 5 lockers or 500! If the Inspector tries to measure the size of the key card in his hand, he only measures the thickness of a plastic card, NOT the length of the whole hallway. Without a separate note saying *"Stop after 5 lockers!"*, he will march straight past Locker `#4` into the janitor's closet!
- **Edits happen on the REAL hallway lockers:** Because the Inspector walks to the original hallway rather than a photocopy, crossing out `1` and writing `2` in Locker `#0` permanently changes the Principal's real locker. Whenever the Principal only wants the Inspector to *read and print* the scores without changing anything, the Principal locks a transparent **"Look-Only, Do Not Edit"** glass shield over the row first!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Straight row of identical welded lockers numbered `0..4` | **1-D Array (`int marks[5]`):** Fixed-size sequence of same-type elements stored in **contiguous RAM** with 0-based indexing. |
| Stocking all lockers before opening day (exact / auto-counted / partial zero-fill / specific doors) | **Compile-Time Initialization:** Full (`int a[5]={...}`), unsized (`int a[]={...}`), partial zero-padding (`int a[5]={10,20}`), and C99 designated (`{[0]=10, [3]=40}`). |
| Students walking in one-by-one to fill lockers | **Run-Time Initialization:** Populating elements dynamically via a `for` loop and `scanf()`. |
| Leftover dusty junk in unstocked local classroom lockers | **Uninitialized Local Array Garbage:** Local stack arrays hold indeterminate garbage values unless initialized (global/`static` arrays auto-zero). |
| Handing the Inspector a key card to Locker `#0` instead of hauling all lockers | **Array Decay (Pointer Passing):** In C, passing `nums` to a function automatically converts the array name into a pointer to its first element (`&nums[0]`). |
| Writing the label three different ways on the Inspector's desk | **Equivalent Parameter Syntaxes:** `int arr[5]`, `int arr[]`, and `int *arr` all compile identically to `int *arr`. |
| Sticky note saying *"Stop after 5 lockers!"* | **Explicit Length Parameter (`int n`):** Required because a decayed pointer carries no array length metadata. |
| Measuring the plastic key card instead of the hallway | **`sizeof(arr)` Pitfall Inside Functions:** Inside a callee, `sizeof(arr)` returns pointer size (4 or 8 bytes), NEVER total array bytes. |
| Transparent *"Look-Only"* glass shield | **`const` Qualifier (`const int *arr`):** Prevents a read-only function from modifying the caller's original array elements. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Ways to Initialize a 1-D Array in C

General declaration syntax for a 1-D array:
```c
data_type array_name[size];
```
Each element `arr[i]` sits at exact memory address:
$$\text{Address}(\text{arr}[i]) = \text{Base Address} + i \times \text{sizeof}(\text{data\_type})$$

#### 1. Compile-Time Full Initialization
Specify both array size and every initial element inside braces `{ ... }`:
```c
int marks[5] = {80, 85, 90, 75, 95};
```

#### 2. Compile-Time Initialization Without Explicit Size (Auto-Sized)
Omit the dimension inside `[]`; the compiler counts initializer elements automatically:
```c
int marks[] = {80, 85, 90, 75, 95};   // Compiler automatically allocates 5 ints
```

#### 3. Partial Initialization (Automatic Zero-Padding)
If fewer initializers than `size` are provided, C guarantees all remaining elements are initialized to `0`:
```c
int a[5] = {10, 20};   // Stored in memory as {10, 20, 0, 0, 0}
int z[5] = {0};        // Idiomatic C way to zero-initialize an entire array
```

#### 4. Designated Initializers (C99 Standard and Later)
Assign specific indices directly in any order; unlisted indices automatically become `0`:
```c
int a[5] = {[0] = 10, [3] = 40};      // Stored in memory as {10, 0, 0, 40, 0}
```

#### 5. Run-Time Initialization (Using a Loop)
Declare the array and populate values during program execution (e.g., from user input or computation):
```c
int a[5];
for (int i = 0; i < 5; i++) {
    scanf("%d", &a[i]);
}
```

*(Note: Providing **more** initializers than the declared size, such as `int a[2] = {1, 2, 3};`, is a compile-time error in standard C.)*

### Part 2: Passing a 1-D Array to a Function in C

In C, arrays are **never copied by value** when passed to a function. Whenever an array identifier appears as a function argument, C automatically performs **array-to-pointer decay**: the array name evaluates to the memory address of its first element (`&arr[0]`).

#### Three Equivalent Function Parameter Declarations
All three headers below are adjusted by the C compiler to the exact same type `int *arr`:

```c
// Form 1: Sized array syntax (the size 5 is ignored by the compiler!)
void printArray(int arr[5], int n);

// Form 2: Unsized array syntax (cleanest and most readable for arrays)
void printArray(int arr[], int n);

// Form 3: Explicit pointer syntax (shows the exact underlying parameter type)
void printArray(int *arr, int n);
```

#### Memory & Call Flow Diagram (Array Decay)

```text
main() Stack Frame (assuming 4-byte int)      doubleElements(int arr[], int n)
+-----------------------------------------+   +--------------------------------+
| Index:   [0]     [1]     [2]     [3]    |   | arr = 0x1000  (&nums[0])       |
| Value: [  1  ] [  2  ] [  3  ] [  4  ]  |<--+ n   = 4       (explicit count) |
| Addr:  0x1000  0x1004  0x1008  0x100C   |   +--------------------------------+
+-----------------------------------------+
Call site: doubleElements(nums, 4);   // nums decays to 0x1000
```

#### Complete Working C Program

```c
#include <stdio.h>

void doubleElements(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        arr[i] = arr[i] * 2;   // Updates caller's original array via *(arr + i)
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
    int n = (int)(sizeof(nums) / sizeof(nums[0]));  // 20 / 4 = 5

    doubleElements(nums, n);
    printf("Updated array: ");
    printArray(nums, n);
    return 0;
}
```

#### Step-by-Step Execution Dry Run (`nums = {1, 2, 3, 4, 5}`, Base Address `0x1000`)

| Step | Function / Loop State | Computed Address (`arr + i`) | Before | Action | After |
|---|---|---|---|---|---|
| Call | `doubleElements(nums, 5)` | `arr = 0x1000`, `n = 5` | `{1, 2, 3, 4, 5}` | Pass base pointer & length | -- |
| `i = 0` | `arr[0] = arr[0] * 2` | `0x1000 + 0*4 = 0x1000` | `1` | `1 * 2 = 2` | `nums[0] = 2` |
| `i = 1` | `arr[1] = arr[1] * 2` | `0x1000 + 1*4 = 0x1004` | `2` | `2 * 2 = 4` | `nums[1] = 4` |
| `i = 2` | `arr[2] = arr[2] * 2` | `0x1000 + 2*4 = 0x1008` | `3` | `3 * 2 = 6` | `nums[2] = 6` |
| `i = 3` | `arr[3] = arr[3] * 2` | `0x1000 + 3*4 = 0x100C` | `4` | `4 * 2 = 8` | `nums[3] = 8` |
| `i = 4` | `arr[4] = arr[4] * 2` | `0x1000 + 4*4 = 0x1010` | `5` | `5 * 2 = 10` | `nums[4] = 10` |
| Print | `printArray(nums, 5)` | Reads `0x1000..0x1010` (`const`) | `{2, 4, 6, 8, 10}` | Prints `2 4 6 8 10` | Unchanged |

### Why This Works & Why Not Other Approaches

- **Why C Decays Arrays to Pointers Instead of Copying by Value:** Copying a 10-million-element array on every function call would burn $O(n)$ CPU time and instantly blow out the call stack! Passing a single base address costs **$O(1)$ time and $O(1)$ stack space** (just 4 or 8 bytes), regardless of array length.
- **Why `sizeof(arr) / sizeof(arr[0])` Fails Inside the Called Function:** Inside `main()`, `nums` has true array type `int[5]`, so `sizeof(nums)` equals `5 * 4 = 20` bytes. Inside `doubleElements(int arr[], int n)`, `arr` is purely `int *`, so `sizeof(arr)` equals pointer size (`8` bytes on 64-bit, `4` bytes on 32-bit) -- dividing by `sizeof(arr[0])` yields `2` (or `1`), silently truncating the loop!
- **What If You Truly Need Pass-by-Value Copying?** Wrap the fixed-size array inside a `struct` (e.g., `struct Scores { int data[5]; };`) and pass the `struct` by value -- C copies structs wholesale.

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks
1. **Part 1 (Initialization):** Define a 1-D array briefly, then list **at least 4 clear initialization methods** (full, auto-sized, partial zero-fill, and runtime `for`-loop) with exact C syntax.
2. **Part 2 (Passing to a Function):** Explain **array decay** (`&arr[0]`), show **all three equivalent parameter syntaxes** (`int arr[5]`, `int arr[]`, `int *arr`), draw the 4-line stack/pointer diagram, explain **why passing `int n` is mandatory**, and include a clean compilable C example.

### High-Yield Exam Traps to Avoid
- **Trap #1 (`sizeof` Inside a Callee):** Never write `int n = sizeof(arr) / sizeof(arr[0]);` inside a function receiving an array parameter -- always compute `n` in the caller and pass it in.
- **Trap #2 (Uninitialized Local vs. Global Arrays):** `int a[5];` inside `main()` holds random **garbage values**; outside functions (global) or marked `static`, C automatically zero-initializes all elements.
- **Trap #3 (Forgetting `const` on Read-Only Functions):** Because array passing shares the caller's live memory, mark read-only parameters `const int arr[]` so accidental writes are caught at compile time.
