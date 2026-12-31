---
id: c2b-oit-2024-q10
title: Circle Class Design (Data & Methods), C++ Code & Translation Data Flow
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Class Design, Encapsulation & Method Data Flow
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "1. Data requirements (private attributes): center coordinates x and y (double) plus positive radius (double).\n2. Method requirements (public): Constructor, translate(dx, dy) to shift center to (x+dx, y+dy), getPerimeter() returning 2*pi*r, getArea() returning pi*r^2, and safe getters/setters.\n3. Data flow of translate(dx, dy): Inputs (dx, dy) + Current State (x, y) -> Process (x = x + dx; y = y + dy) -> Updated State (x', y') while radius stays unchanged."
memoryHook: "A coin resting on graph paper: it remembers three numbers (x, y, radius); sliding it 3 squares right and 4 squares up moves its center without changing its size!"
version: 1
tags:
  - oop
  - cpp
  - class-design
  - data-flow
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Suppose we want to develop software for a **graphics package** and we are given the task to implement a **`Circle` class**. The `Circle` class has to be **translatable from its origin**, and it should also be able to give the **perimeter** and **area** of the circle. Identify the **data and method requirements** for the class and give the **data flow of the translation method**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Drawing a Coin on Graph Paper.** Imagine a graphic designer named Tariq placing a round sticker on a sheet of graph paper. If he wants to describe that exact circle to a colleague over the phone, what are the **only three numbers** he needs to read aloud?
1. How far right its center sits (`x`),
2. How far up its center sits (`y`), and
3. How wide it reaches from center to edge (`radius`).

With just those three numbers, anyone can draw the exact same circle!

**Scene 2: The Three Everyday Jobs the Sticker Must Do.** Tariq's graphics app needs three clean buttons for any circle:
- **Slide it (`translate`):** Tell the sticker *"Move 3 squares right and 4 squares up."* Notice that its center shifts from `(0, 0)` to `(3, 4)`, while its size (`radius`) stays completely untouched!
- **Measure the rim (`perimeter`):** Wrap a measuring tape around the edge (`2 * pi * radius`).
- **Measure the paint needed (`area`):** Calculate how much surface sits inside (`pi * radius * radius`).

**Scene 3: Tracing the Slide Step by Step.** Look at what flows into and out of the **Slide** button:
- **In goes:** the horizontal nudge (`dx = 3`), the vertical nudge (`dy = 4`), plus the circle's saved current center `(0, 0)`.
- **Inside the box:** add `dx` to `x` (`0 + 3 = 3`) and add `dy` to `y` (`0 + 4 = 4`).
- **Out comes:** the circle's updated center `(3, 4)` stored back inside the sticker's memory card!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & Role in `Circle` Class |
|---|---|
| Three saved numbers (`x`, `y`, `radius`) | **Private Data Members / Attributes** (`double x, y, radius`) |
| Creating a new circle at a starting spot | **Parameterized Constructor** (`Circle(double x, double y, double r)`) |
| "Slide right by `dx`, up by `dy`" button | **Mutator Method** `void translate(double dx, double dy)` |
| "Measure rim" and "Measure paint" buttons | **Const Accessor / Query Methods** `getPerimeter() const`, `getArea() const` |
| Input nudges $\to$ Addition $\to$ Updated `(x, y)` | **Data Flow of `translate()`** (Input $\to$ Process $\to$ Updated State) |
| Blocking negative or zero radius | **Encapsulation & Input Validation** (keeping class invariants safe) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Data Requirements (Private Attributes)

| Attribute | Data Type | Visibility | Purpose / Constraint |
|---|---|---|---|
| `x` | `double` | `private` | X-coordinate of the circle's center (default `0.0`, origin) |
| `y` | `double` | `private` | Y-coordinate of the circle's center (default `0.0`, origin) |
| `radius` | `double` | `private` | Radius $r$ of the circle (must satisfy $r > 0$) |

### Part 2: Method Requirements (Public Interface)

| Method Signature | Category | Behavior / Formula |
|---|---|---|
| `Circle(double x = 0.0, double y = 0.0, double r = 1.0)` | Constructor | Initializes center `(x, y)` and validates `radius > 0` |
| `void translate(double dx, double dy)` | Mutator | Shifts center: $x \leftarrow x + dx,\ y \leftarrow y + dy$ |
| `double getPerimeter() const` | Query | Returns circumference $C = 2\pi r$ |
| `double getArea() const` | Query | Returns area $A = \pi r^2$ |
| `double getX() const`, `getY() const`, `getRadius() const` | Getters | Read-only access to encapsulated attributes |
| `void setRadius(double r)` | Setter | Safely updates `radius` only if `r > 0` |

### Part 3: Clean, Portable C++ Implementation

```cpp
#include <iostream>
using namespace std;

class Circle {
private:
    static constexpr double PI = 3.14159265358979323846;
    double x;
    double y;
    double radius;

public:
    // Constructor with validation
    Circle(double x = 0.0, double y = 0.0, double r = 1.0)
        : x(x), y(y), radius(r > 0.0 ? r : 1.0) {}

    // Translates the circle by (dx, dy)
    void translate(double dx, double dy) {
        x += dx;
        y += dy;
    }

    // Perimeter = 2 * pi * r
    double getPerimeter() const {
        return 2.0 * PI * radius;
    }

    // Area = pi * r^2
    double getArea() const {
        return PI * radius * radius;
    }

    void printCircle() const {
        cout << "Circle at (" << x << ", " << y
             << ") with radius " << radius << "\n";
    }
};

int main() {
    Circle c(0.0, 0.0, 5.0);
    c.printCircle();
    cout << "Perimeter: " << c.getPerimeter() << "\n"; // 31.4159
    cout << "Area: "      << c.getArea()      << "\n"; // 78.5398

    c.translate(3.0, 4.0);
    cout << "After translation:\n";
    c.printCircle();                                   // (3, 4), radius 5
    return 0;
}
```

### Part 4: Data Flow of the `translate(dx, dy)` Method

```text
  External Inputs                 Internal Process                 Updated Object State
+------------------+         +-------------------------+         +----------------------+
| dx (x-shift)     |-------->|  x_new = x_old + dx     |-------->| Circle.x = x_new     |
| dy (y-shift)     |-------->|  y_new = y_old + dy     |-------->| Circle.y = y_new     |
+------------------+         +-------------------------+         +----------------------+
                                          ^                                 |
+------------------+                      |                      (radius, perimeter, and
| Current State    |----------------------+                       area remain unchanged!)
| (x_old, y_old)   |
+------------------+
```

**Concrete Dry-Run Trace:**
1. Initial circle state: `x = 0.0`, `y = 0.0`, `radius = 5.0`.
2. Call `c.translate(3.0, 4.0)` $\implies$ inputs `dx = 3.0`, `dy = 4.0`.
3. Processing: `x = 0.0 + 3.0 = 3.0`, `y = 0.0 + 4.0 = 4.0`.
4. Output / Updated state: Center is now `(3.0, 4.0)`; `radius` stays `5.0`, Perimeter stays $10\pi \approx 31.416$, Area stays $25\pi \approx 78.540$.

### Why This Works & Why Not

- **Why `x`, `y`, and `radius` are `private`:** Making them `private` protects the circle from corrupt state (like `c.radius = -10`), while `const` on `getPerimeter()` and `getArea()` guarantees those query methods never accidentally mutate the object.
- **Why perimeter and area are computed via methods instead of stored as fields:** Storing `area` as an attribute creates stale-data bugs if `radius` ever changes! Computing $2\pi r$ and $\pi r^2$ on demand guarantees single-source-of-truth accuracy in $O(1)$ time.
- **Why `constexpr double PI` is safer than `M_PI`:** `M_PI` is a POSIX extension, NOT part of strict ISO C++ (`<cmath>`), so defining `PI` explicitly guarantees compilation on every C++ compiler.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Explicitly list **Data Requirements** (`x`, `y`, `radius` as `private double`) in a clean bullet list or table.
2. Explicitly list **Method Requirements** (Constructor, `translate(dx, dy)`, `getPerimeter()`, `getArea()`, getters/setters).
3. Write the clean **C++ (or Java) `Circle` class** with a short `main()` driver.
4. Draw the **Data Flow Diagram (Input $\to$ Process $\to$ Output/State)** of `translate(dx, dy)` AND trace a concrete numeric example like `(0, 0)` + `translate(3, 4)` $\to$ `(3, 4)`.

### High-Yield Traps to Avoid
1. **Forgetting the Data Flow Part:** Many students only write the C++ class and skip the **data flow of the translation method** -- losing up to a third of the marks!
2. **Omitting Center Coordinates `(x, y)`:** A circle with only `radius` cannot be *translated from its origin* -- you MUST include `(x, y)` attributes!
3. **Mutating `radius` During Translation:** Translation is a rigid geometric shift -- `x` and `y` change, while `radius`, perimeter, and area stay invariant.
