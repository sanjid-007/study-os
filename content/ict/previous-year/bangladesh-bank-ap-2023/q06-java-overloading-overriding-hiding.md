---
id: bb-ap-2023-q6
title: Java Method Overloading, Overriding & Static Method Hiding Analysis (ClassA / ClassB)
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Inheritance, Overriding, Overloading & Hiding
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. Same name + different parameter list = Overloading (m3(String) overloads m3(int), and m1(int) overloads m1()).\n2. Same signature + both instance (non-static) = Overriding (m2(int) in ClassB overrides m2(int) in ClassA with runtime polymorphism).\n3. Same signature + both static = Method Hiding (static m4(int) in ClassB hides static m4(int) in ClassA); mixing static and instance with the EXACT same signature causes a compile-time error."
memoryHook: "In the Family Restaurant, changing the menu ingredients is Overloading, replacing Dad's personal recipe is Overriding, posting a new Restaurant Signboard over Dad's is Hiding—and mixing a personal recipe with a signboard of the exact same name breaks Java's rules!"
version: 1
tags:
  - java
  - method-overriding
  - method-overloading
  - method-hiding
  - static-methods
  - oop
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Consider the following Java code:

```java
public class ClassA {
    public void m1() {}
    public void m2(int i) {}
    public void m3(int i) {}
    public static void m4(int i) {}
}

public class ClassB extends ClassA {
    public static void m1(int i) {}
    public void m2(int i) {}
    public void m3(String s) {}
    public static void m4(int i) {}
}
```

Mention which of the methods **overload**, **override**, and **hide** superclass methods. What about the remaining method?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Father and Son Running a Bakery:** Imagine a father (`ClassA`) runs a famous bakery, and his son (`ClassB`) inherits all of his father's recipes and shop signboards. In this bakery, there are two kinds of items:
- **Personal Chef Skills** (tied to whichever chef is standing in front of you right now).
- **Shop-Wide Wall Rules** (printed on the shop's signboard—tied to the shop name itself, not to a specific person).

**Scene 2 -- Four Changes the Son Makes:**
1. **Updating a Personal Recipe (`m2`):** Father had a personal recipe called `m2` that takes `1 number`. Son writes his own personal recipe called `m2` taking `1 number`. Whenever a customer asks the son to cook `m2(5)`, the son's new recipe replaces the father's—even if the customer only knew him as "a chef from the family"!
2. **Offering a New Dish With the Same Name (`m3`):** Father's `m3` takes a *number*, while the son creates `m3` taking a *word*. There is zero clash! Both versions live side by side because the ingredients immediately tell the kitchen which one to cook.
3. **Hanging a New Shop Signboard (`m4`):** Father had a shop-wide wall rule `m4(number)`. Son hangs a new shop-wide wall rule `m4(number)` on his own branch wall. It doesn't replace father's rule dynamically—whichever shop signboard you look at decides which rule you read!
4. **The Tricky Case (`m1`):** Father had a personal skill `m1()` taking *nothing*, while the son hung a shop-wide rule `m1(number)` taking *a number*. Because one takes nothing and the other takes a number, the kitchen never gets confused—so Java allows it as a separate variant! **However**, if the son had given that shop-wide rule the *exact same empty ingredient list* `m1()`, the guild inspector would reject the bakery blueprint outright because you cannot turn a personal chef skill into a wall rule (or vice versa) with the exact same name and ingredients!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Personal chef skill (belongs to an object) | **Instance Method** (non-`static`) — dispatched at runtime via dynamic binding. |
| Shop-wide wall rule (belongs to the class) | **`static` Method** — resolved at compile time based on the reference/class type. |
| Replacing father's personal recipe with same name & ingredients (`m2`) | **Method Overriding** — subclass instance method matches superclass instance method signature. |
| Adding a dish with same name but different ingredients (`m3`, and `m1` here) | **Method Overloading** — same method name, different parameter list (`()` vs `(int)`, or `(int)` vs `(String)`). |
| Hanging a new shop signboard with same name & ingredients (`m4`) | **Method Hiding** — subclass `static` method has the exact same signature as superclass `static` method. |
| Turning a personal skill into a signboard with the exact same signature | **Compile-Time Error** — in Java, a `static` method cannot hide an instance method, and an instance method cannot override a `static` method. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method-by-Method Verdict (Exact Given Code)

| Method | In `ClassA` (Superclass) | In `ClassB` (Subclass) | Same Signature? | Classification in Java |
|---|---|---|---|---|
| **`m1`** | `public void m1()` (instance, 0 args) | `public static void m1(int i)` (`static`, 1 `int` arg) | **No** (`()` vs `(int)`) | **Method Overloading** (valid Java because parameter lists differ; see critical variant note below!) |
| **`m2`** | `public void m2(int i)` (instance) | `public void m2(int i)` (instance) | **Yes** (`(int)`) | **Method Overriding** (runtime polymorphism / dynamic dispatch) |
| **`m3`** | `public void m3(int i)` (instance) | `public void m3(String s)` (instance) | **No** (`(int)` vs `(String)`) | **Method Overloading** (compile-time polymorphism) |
| **`m4`** | `public static void m4(int i)` (`static`) | `public static void m4(int i)` (`static`) | **Yes** (`(int)`) | **Method Hiding** (compile-time binding to reference type) |

### Important Exam Variant Note on `m1` (Same-Signature Static vs. Instance Rule)

In Java's classic inheritance rule (JLS §8.4.8.2):
- If `ClassA` instead declared `public void m1(int i)` (same `(int)` parameter as `ClassB`'s `public static void m1(int i)`), the compiler **refuses to compile** with:
  `error: m1(int) in ClassB cannot override m1(int) in ClassA — overriding method is static`.
- Because the printed `ClassA` has `m1()` (zero parameters) while `ClassB` has `static m1(int i)` (one `int` parameter), their signatures **differ**, so Java treats `ClassB.m1(int)` as **overloading** the inherited `ClassA.m1()`—both `b.m1()` and `ClassB.m1(5)` compile cleanly!

### Runtime Behavior Walkthrough (Overriding vs. Hiding)

Suppose we run:

```java
ClassA ref = new ClassB();
ref.m2(10); // Calls ClassB's m2(int) -> Runtime (Dynamic) Dispatch (Overriding)
ref.m4(10); // Calls ClassA's m4(int) -> Compile-time (Static) Binding (Hiding)
```

- For **`m2` (Overriding)**, Java looks at the **actual object** (`new ClassB()`) at runtime and runs `ClassB.m2`.
- For **`m4` (Hiding)**, Java looks only at the **reference variable's declared type** (`ClassA`) at compile time and runs `ClassA.m4`.

### Why This Works & Why Not

- **Why Java forbids hiding an instance method with a `static` method of the exact same signature:** Instance methods participate in runtime polymorphism (`vtable` dispatch). Replacing an instance method with a `static` method would break the Liskov Substitution Principle—a caller holding a `ClassA` reference could no longer polymorphically invoke `ClassB`'s behavior.
- **Why Java allows `static` and instance methods with the same name when parameter lists differ:** Overload resolution happens strictly at compile time by matching argument types, so `b.m1()` unambiguously invokes `ClassA.m1()` and `b.m1(5)` unambiguously invokes `ClassB.m1(int)`.
- **Why `m3(String)` in `ClassB` does NOT override `m3(int)`:** Overriding requires an **exact match** in method name and parameter types (`int` != `String`). Changing parameter types always creates an **overload**, even across a parent-child boundary!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Build a 4-row verdict table covering `m1`, `m2`, `m3`, and `m4` clearly:
   - `m2(int)`: **Overrides** `ClassA.m2(int)` (both instance, identical signature).
   - `m4(int)`: **Hides** `ClassA.m4(int)` (both `static`, identical signature).
   - `m3(String)`: **Overloads** `ClassA.m3(int)` (different parameter type).
   - `m1(int)`: **Overloads** `ClassA.m1()` because parameter lists differ (`()` vs `(int)`). Explicitly add the 1-line rule that if both had `(int i)`, it would cause a **compile-time error** (static method cannot override/hide an instance method).
2. Show the 2-line `ClassA ref = new ClassB();` snippet illustrating the runtime difference between **overriding** (`ref.m2(10)` -> `ClassB`) and **hiding** (`ref.m4(10)` -> `ClassA`).

### High-Yield Exam Traps
1. **Calling `m4` "Overriding":** Static methods can NEVER be overridden in Java—they are only **hidden**!
2. **Missing the Exact Parameter List of `m1`:** Always check every character of the signature! `m1()` vs `static m1(int i)` compiles as an overload, whereas `m1(int i)` vs `static m1(int i)` is a compile-time error.
3. **Thinking Overloading Only Happens Inside One Class:** In Java, a subclass method with the same name and different parameters **overloads** the inherited superclass method seamlessly.
