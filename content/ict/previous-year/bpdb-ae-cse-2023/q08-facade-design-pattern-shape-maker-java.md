---
id: bpdb-2023-q8
title: Facade Design Pattern in Java (Shape Interface, ShapeMaker Facade & FacadePatternDemo)
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Structural Design Patterns — Facade Pattern
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. The Facade Pattern provides a single, simple front-desk class (ShapeMaker) that hides the complexity of instantiating and calling multiple subsystem classes (Circle, Rectangle, Square).\n2. Implementation: define Shape interface with draw(), implement Circle/Rectangle/Square, create ShapeMaker holding private Shape fields with drawCircle()/drawRectangle()/drawSquare(), and call only ShapeMaker from FacadePatternDemo.\n3. Output: Circle::draw(), Rectangle::draw(), Square::draw() — achieving loose coupling between client code and internal shape classes."
memoryHook: "A Facade is a Hotel Receptionist: instead of the guest running into the kitchen, laundry room, and garage separately, the guest calls ONE front-desk number (ShapeMaker) who quietly delegates to Circle, Rectangle, and Square behind the scenes!"
version: 1
tags:
  - facade-pattern
  - design-patterns
  - java
  - uml
  - oop
  - software-engineering
  - bpdb
  - buet
  - written
---

## Problem Statement

We are going to create a `Shape` interface and concrete classes (`Circle`, `Rectangle`, `Square`) implementing the `Shape` interface. A facade class `ShapeMaker` is defined as a next step. The `ShapeMaker` class uses the concrete classes to delegate user calls to these classes. `FacadePatternDemo`, our demo class, will use the `ShapeMaker` class to show the results.

Draw the **UML class diagram** and write the complete **Java implementation** along with its expected output.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Ordering at a Busy Restaurant Without vs. With a Waiter:** Imagine walking into a huge restaurant with separate stations in the back: a **Pizza Chef** (`Circle`), a **Grill Chef** (`Rectangle`), and a **Dessert Chef** (`Square`).
- **Without a Waiter (Messy):** Every customer has to march straight into the hot kitchen, learn where each chef stands, check which ovens are on, and give orders directly to all three chefs! If the restaurant later rearranges the kitchen or replaces the Grill Chef, every single customer gets totally confused!
- **With a Friendly Waiter (The Facade):** Customers never step into the kitchen! They simply sit at their table and talk to **one single waiter** (`ShapeMaker`) using a tiny, clean menu (`orderPizza()`, `orderGrill()`, `orderDessert()`). Behind the swinging kitchen door, the waiter knows all three chefs and passes each request straight to the right chef!

That friendly front-desk waiter is the **Facade Pattern**—one simple front door hiding a complex set of workers behind it!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Common job description: "every chef knows how to cook" | **Interface `Shape`** declaring `void draw();`. |
| Three specialized kitchen chefs | **Concrete Subsystem Classes** (`Circle`, `Rectangle`, `Square`) implementing `Shape`. |
| Single friendly waiter hiding the messy kitchen | **Facade Class `ShapeMaker`** — owns `circle`, `rectangle`, `square` instances and exposes simple wrapper methods (`drawCircle()`, `drawRectangle()`, `drawSquare()`). |
| Seated customer ordering only through the waiter | **Client Class `FacadePatternDemo`** — calls `ShapeMaker` without ever instantiating `Circle`, `Rectangle`, or `Square` directly! |
| Rearranging the kitchen without confusing customers | **Loose Coupling** between client code and internal subsystem classes. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### UML Class Diagram

```text
                       +----------------------+              +-----------------------+
                       |    <<interface>>     |              |   FacadePatternDemo   |
                       |        Shape         |              +-----------------------+
                       +----------------------+              | + main(args) : void   |
                       | + draw() : void      |              +-----------------------+
                       +----------------------+                          |
                                  ^                                      | uses / asks
                                  | (implements)                         v
              +-------------------+-------------------+      +--------------------------+
              |                   |                   |      |        ShapeMaker        |
     +----------------+  +-----------------+  +-------------+  (Facade)                 |
     |     Circle     |  |    Rectangle    |  |   Square    |+--------------------------+
     +----------------+  +-----------------+  +-------------+| - circle : Shape         |
     | + draw(): void |  | + draw(): void  |  |+draw(): void|| - rectangle : Shape      |
     +----------------+  +-----------------+  +-------------+| - square : Shape         |
              ^                   ^                   ^      +--------------------------+
              |                   |                   |      | + ShapeMaker()           |
              +-------------------+-------------------+------| + drawCircle() : void    |
                             creates / delegates             | + drawRectangle() : void |
                                                             | + drawSquare() : void    |
                                                             +--------------------------+
```

### Complete Java Implementation

#### Step 1: Create the `Shape` Interface (`Shape.java`)
```java
public interface Shape {
    void draw();
}
```

#### Step 2: Create Concrete Classes Implementing `Shape`
```java
// Circle.java
public class Circle implements Shape {
    @Override
    public void draw() {
        System.out.println("Circle::draw()");
    }
}

// Rectangle.java
public class Rectangle implements Shape {
    @Override
    public void draw() {
        System.out.println("Rectangle::draw()");
    }
}

// Square.java
public class Square implements Shape {
    @Override
    public void draw() {
        System.out.println("Square::draw()");
    }
}
```

#### Step 3: Create the Facade Class (`ShapeMaker.java`)
```java
public class ShapeMaker {
    private Shape circle;
    private Shape rectangle;
    private Shape square;

    public ShapeMaker() {
        circle = new Circle();
        rectangle = new Rectangle();
        square = new Square();
    }

    public void drawCircle() {
        circle.draw();
    }

    public void drawRectangle() {
        rectangle.draw();
    }

    public void drawSquare() {
        square.draw();
    }
}
```

#### Step 4: Use the Facade From the Client (`FacadePatternDemo.java`)
```java
public class FacadePatternDemo {
    public static void main(String[] args) {
        ShapeMaker shapeMaker = new ShapeMaker();

        shapeMaker.drawCircle();
        shapeMaker.drawRectangle();
        shapeMaker.drawSquare();
    }
}
```

#### Step 5: Verified Output
```text
Circle::draw()
Rectangle::draw()
Square::draw()
```

### Why This Works & Why Not

- **Why the Facade Pattern improves large systems:** It reduces **client-to-subsystem coupling**—`FacadePatternDemo` depends on **only 1 class (`ShapeMaker`)** instead of importing, constructing, and coordinating `Circle`, `Rectangle`, and `Square` directly.
- **Why Facade is NOT the same as Factory or Adapter:**
  - **Facade (Structural):** Simplifies a *complex subsystem* behind one clean, unified interface (`drawCircle()`, `drawRectangle()`).
  - **Factory (Creational):** Focuses strictly on *creating and returning* an object (`getShape("CIRCLE")`) without exposing instantiation logic.
  - **Adapter (Structural):** Converts one *incompatible interface* into another interface a client expects.
- **Why `ShapeMaker` stores fields typed as `Shape` (interface) rather than concrete types:** Programming to the interface (`private Shape circle;`) makes it effortless to swap `new Circle()` with `new SmoothCircle()` later without modifying callers!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw the clean UML diagram (`<<interface>> Shape` implemented by `Circle`, `Rectangle`, `Square`; `ShapeMaker` creating/delegating to them; `FacadePatternDemo` calling `ShapeMaker`).
2. Write all 4 clean Java steps in order:
   - `interface Shape` (`void draw();`)
   - `Circle`, `Rectangle`, `Square` (`implements Shape`, `@Override public void draw()`)
   - `ShapeMaker` (private `Shape` fields initialized in constructor + `drawCircle()`, `drawRectangle()`, `drawSquare()`)
   - `FacadePatternDemo` (`main` creating `ShapeMaker` and calling the three methods)
3. Write the exact verified 3-line console output.

### High-Yield Exam Traps
1. **Making `ShapeMaker` Implement `Shape`:** A Facade does NOT need to implement `Shape`—it **wraps and delegates** to `Shape` implementations!
2. **Calling `new Circle()` Inside `FacadePatternDemo`:** That defeats the entire purpose of the Facade Pattern—the client (`main`) must interact ONLY with `ShapeMaker`!
3. **Forgetting `public` on Interface Implementations:** All methods in a Java `interface` are implicitly `public abstract`, so `Circle.draw()`, `Rectangle.draw()`, and `Square.draw()` MUST be declared **`public void draw()`** (omitting `public` causes a compile-time error!).
