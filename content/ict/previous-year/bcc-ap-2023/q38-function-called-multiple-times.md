---
id: bcc-ap-2023-q38
title: Calling a Function Multiple Times — Function Reuse vs. Recursion
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C & C++ Programming
topic: Functions, Reusability & Recursion
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 38
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Calling the same function repeatedly from different places in a program is simply multiple function invocation (code reusability), where each call runs independently with its own stack frame.
  If a function calls ITSELF repeatedly until a base condition stops it, that special case is called Recursion.
memoryHook: "Calling a helper 10 times = Function Reusability (independent function calls); a helper calling ITSELF = Recursion."
tags:
  - functions
  - recursion
  - code-reusability
  - programming
---

## Problem Statement

When a function is called more than one time, what is that called?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim runs a busy bakery with a dedicated **Cake Decorator** named Karim.

All morning long, the head baker calls Karim over: "Karim, decorate this chocolate cake!" Ten minutes later: "Karim, decorate this vanilla cake!" An hour later: "Karim, decorate this wedding cake!"

Calling the same skilled worker over and over again is simply **reusing a helper** — each time Karim is called, he starts fresh on the new cake, finishes it cleanly, and returns to wait for the next order.

Now picture something completely different: what if Karim tries to build a giant 5-layer cake by **calling a smaller copy of himself** to build a 4-layer cake, who calls another copy of himself to build a 3-layer cake, all the way down to a 1-layer cake? That special self-calling chain has its own famous name!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Calling Karim repeatedly for different cakes throughout the day | **Function Call / Code Reusability** (multiple invocations) |
| Each cake order getting a fresh clean table for Karim | **Independent Stack Frame** per function call |
| Karim calling a copy of himself to solve a smaller version of the same cake | **Recursion** (a function calling itself) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

Exams can mean two closely related ideas depending on whether the caller is **external code** or **the function itself**:

### Case 1: External Code Calls the Same Function Multiple Times (**Function Call / Code Reusability**)
```c
int square(int x) { return x * x; }

int main(void) {
    int a = square(3); // 1st independent function call -> 9
    int b = square(5); // 2nd independent function call -> 25
    return 0;
}
```
Each invocation creates a fresh **activation record (stack frame)** for its local variables, executes independently, returns its result, and frees its stack frame. This is the core benefit of **modularity and code reuse**.

### Case 2: A Function Calls *Itself* Repeatedly (**Recursion**)
```c
int fact(int n) {
    if (n <= 1) return 1;        // Base case stops self-calls
    return n * fact(n - 1);      // Recursive self-call
}
```

### Why This Works & Why Not
- **Why local variables don't collide across repeated calls:** Every normal local variable lives on the **call stack** and is created fresh on each call (unless declared `static`, which persists across calls).
- **Why write both distinctions on a short exam:** If the rubric expects **"Function Call / Reusability"** you get full marks, and noting *"if it calls itself, that is Recursion"* covers the alternate wording completely!

## 4. Written Exam Blueprint & Common Traps

1. **Direct Answer:** Calling a function multiple times from a program is a **Function Call / Code Reuse** (each call executes independently with its own stack frame). If a function calls **itself** more than once, it is called **Recursion**.
2. **Common Trap:** Answering "Function Overloading" — overloading means *defining* multiple functions with the same name and different parameter lists, NOT calling one function multiple times!
