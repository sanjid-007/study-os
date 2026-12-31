---
id: blri-2023-q2
title: Abstraction and Polymorphism in OOP with Code Examples
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Four Pillars of OOP
itemType: written
category: previous-year
difficulty: easy
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Abstraction hides complex internal implementation details and exposes ONLY the essential interface ('what' an object does, not 'how') — achieved via abstract classes and interfaces.\n2. Polymorphism ('many forms') lets one common method name behave differently depending on arguments (compile-time overloading) or actual object type (runtime overriding).\n3. Do NOT confuse Abstraction (hiding complexity via abstract/interface contracts) with Encapsulation (bundling private data + getters/setters to protect state)."
memoryHook: "Abstraction is the car's simple brake pedal hiding hydraulic pipes; Polymorphism is pressing one 'Play' button that plays a song on Spotify, a movie on YouTube, or a game on PlayStation!"
tags:
  - abstraction
  - polymorphism
  - oop
  - java
  - overloading-overriding
  - blri
  - written
---

## Problem Statement

What are **Abstraction** and **Polymorphism** in Object-Oriented Programming (OOP)? Explain both concepts with clear code examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Driving a Car Without Being a Mechanic (Abstraction):** When Rahim sits in a car, he sees only a steering wheel, a gas pedal, and a brake pedal. When he presses the brake pedal, the car stops smoothly. Does Rahim need to know how brake fluid pressure squeezes brake pads against steel rotors—or whether the car uses electric regenerative braking instead? **Not at all!** The car hides all that messy inner machinery and exposes ONLY the simple, essential controls needed to drive.

**Scene 2 -- One Command, Many Smart Reactions (Polymorphism):** Now imagine Rahim is an office manager who says one simple command to three different staff members: *"Deliver this document!"*
- The **Bike Courier** starts his motorcycle and rides across town.
- The **Email Clerk** attaches the PDF and sends it online.
- The **Post-Office Clerk** stamps an envelope and drops it in the mailbox.

Rahim used the **exact same single command** (`Deliver()`), yet each person carried it out in their own specialized way! Even better, if the manager hands *one* letter vs. *five* letters (`Deliver(letter)` vs. `Deliver(letter, urgent)`), the clerk adjusts automatically!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Showing only steering wheel & brake pedal while hiding engine guts | **Abstraction** — exposing essential operations while hiding internal implementation details (`abstract class` / `interface`). |
| One command `Deliver()` working differently for Bike, Email, and Post clerks | **Runtime Polymorphism (Method Overriding / Dynamic Dispatch)** — same method signature executed differently by each subclass. |
| Same command `Deliver()` accepting either 1 item or (item + urgency) | **Compile-Time Polymorphism (Method Overloading)** — same method name with different parameter lists. |
| Locking the engine hood with a latch so nobody pours water into the fuel tank | **Encapsulation** (distinct from Abstraction!) — keeping fields `private` and controlling access via getters/setters. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Abstraction
- **Definition:** Abstraction is the OOP principle of **showing only essential features/behavior** to the user while **hiding internal implementation complexity**. It focuses on **what** an object does rather than **how** it does it.
- **How Achieved:**
  - In **Java:** `abstract class` (partial or full abstraction) and `interface` (100% behavioral contract).
  - In **C++:** Abstract classes containing **pure virtual functions** (`virtual double area() = 0;`).

### 2. Polymorphism
- **Definition:** Derived from Greek (*poly* = many, *morph* = forms), Polymorphism allows a **single interface, method name, or reference** to take **multiple forms** depending on context:
  1. **Compile-Time (Static) Polymorphism:** Resolved at compile time via **Method Overloading** (same method name, different parameter count/types) or Operator Overloading (in C++).
  2. **Runtime (Dynamic) Polymorphism:** Resolved at runtime via **Method Overriding** (a subclass redefines a parent's method, invoked through a parent-class reference).

### Combined Clean Java Example (Both Abstraction & Polymorphism)

```java
// ABSTRACTION: Defines WHAT every payment method must do, hiding HOW
abstract class Payment {
    abstract void pay(double amount); // Abstract method (no body)
}

// Concrete subclasses implement HOW each payment works
class BkashPayment extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("Paid BDT " + amount + " via bKash mobile wallet.");
    }
}

class CardPayment extends Payment {
    @Override
    void pay(double amount) {
        System.out.println("Paid BDT " + amount + " via Visa/Mastercard.");
    }
}

// COMPILE-TIME POLYMORPHISM (Method Overloading)
class Calculator {
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
}

public class Main {
    public static void main(String[] args) {
        // RUNTIME POLYMORPHISM (Method Overriding via parent reference)
        Payment p1 = new BkashPayment();
        Payment p2 = new CardPayment();
        p1.pay(500);  // Calls BkashPayment.pay()
        p2.pay(1200); // Calls CardPayment.pay()

        // COMPILE-TIME POLYMORPHISM
        Calculator calc = new Calculator();
        System.out.println(calc.add(2, 3));    // Output: 5
        System.out.println(calc.add(2, 3, 4)); // Output: 9
    }
}
```

**Output:**
```text
Paid BDT 500.0 via bKash mobile wallet.
Paid BDT 1200.0 via Visa/Mastercard.
5
9
```

### Why This Works & Why Not

- **Why Abstraction + Polymorphism work together seamlessly:** Abstraction defines the clean contract (`Payment.pay()`), and Polymorphism lets your checkout code loop over a list of `Payment` objects (`p.pay(amount)`) without ugly `if (type == "bkash") ... else if (type == "card") ...` chains! Adding `NagadPayment` later requires **zero changes** to checkout logic!
- **Why Abstraction is NOT Encapsulation (Huge Exam Distinction!):**
  - **Abstraction** works at the **design/interface level**: hides *complexity* ("what" vs "how") using `abstract` classes and `interface`s.
  - **Encapsulation** works at the **implementation/data-protection level**: hides *internal state* by bundling `private` fields with validated public getters/setters.
  - Showing a `private int age` + `getAge()/setAge()` class is an example of **Encapsulation**, NOT Abstraction!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Abstraction** ("what" vs "how", achieved via `abstract class` / `interface`) + show a short `abstract class` example.
2. Define **Polymorphism** ("many forms") and split cleanly into its **2 types**: **Compile-Time (Method Overloading)** and **Runtime (Method Overriding)**.
3. Write a concise, bug-free Java or C++ example demonstrating both concepts with exact output.
4. Add a 2-line distinction between **Abstraction** and **Encapsulation**.

### High-Yield Exam Traps
1. **Writing an Encapsulation Example (`private` + getter/setter) for Abstraction:** One of the most frequent exam errors! Always use `abstract class` / `interface` (or pure virtual function in C++) when illustrating Abstraction.
2. **Forgetting Compile-Time vs. Runtime Polymorphism:** Showing only overloading *or* only overriding leaves half the marks on the table—always mention both!
3. **Instantiating an Abstract Class:** Writing `Payment p = new Payment();` is a compile error; you can only declare a *reference* of an abstract class pointing to a concrete subclass (`Payment p = new BkashPayment();`).
