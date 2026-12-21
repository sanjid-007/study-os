---
id: pgcb-2024-q10
title: UML Class Diagram for an E-Commerce Website (Customer, Product, Order, Card/Cash Payment)
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: UML Class Diagrams & Object Modeling
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "Model the E-Commerce system with core classes: WebUser (UserState enum), Customer, Account, ShoppingCart, Order (OrderStatus enum), LineItem, Product, and abstract Payment generalized by CardPayment and CashPayment.\nUse exact UML notation: Composition (*--) for Order -> LineItem (lifecycle bound), Aggregation (o--) for ShoppingCart -> LineItem, Inheritance (--|>) for CardPayment/CashPayment -> Payment, and explicit multiplicities (1, 0..1, 0..*, 1..*)."
memoryHook: "Solid diamond (*--) = Order owns LineItems (delete Order -> LineItems die); hollow diamond (o--) = Cart holds items temporarily; hollow triangle (--|>) = CardPayment and CashPayment IS-A Payment!"
version: 1
tags:
  - uml
  - class-diagram
  - e-commerce
  - oop-design
  - software-engineering
  - pgcb
  - buet
  - written
---

## Problem Statement

Draw a **UML Class Diagram** for an **E-Commerce website** where a customer can browse different products, add items to a shopping cart, place orders, and pay using either **Card** or **Cash**.

## Real-Life Story Analogy

Walk through an online store like Daraz or Amazon and map every real-world noun to a class box:
- You visit as a **`WebUser`** (`New / Active / Blocked`) linked to a **`Customer`** profile and billing **`Account`**.
- While browsing **`Product`** items, you drop chosen quantities (**`LineItem`**) into a temporary **`ShoppingCart`** (if you empty your cart, the products in the store still exist -- **Aggregation**).
- When you hit Checkout, your cart creates an official **`Order`** (`New / Hold / Shipped / Delivered / Closed`) whose **`LineItem`** rows belong strictly to that order receipt (if the order is purged, its line items disappear too -- **Composition**!).
- Finally, checkout triggers a **`Payment`**, which comes in two specialized flavors (**Inheritance / Generalization**): **`CardPayment`** (card number, expiry, CVV) or **`CashPayment`** (cash-on-delivery receipt/change)!

## Complete UML Class Diagram (ASCII Blueprint)

```text
+-------------------+         +------------------------+         +--------------------+
|     WebUser       | 0..1  1 |        Customer        | 1     1 |      Account       |
+-------------------+---------+------------------------+---------+--------------------+
| - loginId: String |         | - id: String           |         | - id: String       |
| - password: String|         | - name: String         |         | - billingAddr: Str |
| - state: UserState|         | - address: String      |         | - isClosed: Bool   |
+-------------------+         | - phone: String        |         | - openDate: Date   |
| + login(): Bool   |         | - email: String        |         +--------------------+
| + logout(): void  |         +------------------------+               | 1        | 1
+-------------------+         | + browseProducts()     |               |          |
        |                     +------------------------+               | 1        | 0..*
        v                                                              v          v
+-------------------+                                    +------------------+  +---------------------+
| <<enumeration>>   |                                    |   ShoppingCart   |  |        Order        |
|    UserState      |                                    +------------------+  +---------------------+
+-------------------+                                    | - created: Date  |  | - number: String    |
| New               |                                    +------------------+  | - ordered: Date     |
| Active            |                                    | + addItem()      |  | - shipped: Date     |
| Blocked           |                                    | + removeItem()   |  | - shipTo: Address   |
| Banned            |                                    | + checkout()     |  | - status:OrderStatus|
+-------------------+                                    +------------------+  | - total: Real       |
                                                                <> 1           +---------------------+
                                                                 | (Aggr)       * 1 (Composition)  | 1
                                                                 | 0..*         | 1..*             |
                                                                 +------+-------+                  | 1..*
                                                                        v                          v
+-------------------+                                    +------------------+        +-----------------------+
| <<enumeration>>   |                                    |     LineItem     |        |   <<abstract>>        |
|   OrderStatus     |                                    +------------------+        |       Payment         |
+-------------------+                                    | - quantity: Int  |        +-----------------------+
| New               |                                    | - price: Real    |        | - id: String          |
| Hold              |                                    +------------------+        | - paidDate: Date      |
| Shipped           |                                    | + subtotal():Real|        | - total: Real         |
| Delivered         |                                    +------------------+        | - details: String     |
| Closed            |                                           | 0..*               +-----------------------+
+-------------------+                                           |                    | + processPayment()    |
                                                                | 1                  +-----------------------+
                                                                v                            ^         ^
                                                         +------------------+               /_\       /_\
                                                         |     Product      |                |         |
                                                         +------------------+       +--------+         +---------+
                                                         | - id: String     |       |                            |
                                                         | - name: String   | +---------------------+ +---------------------+
                                                         | - price: Real    | |     CardPayment     | |     CashPayment     |
                                                         | - supplier: Str  | +---------------------+ +---------------------+
                                                         +------------------+ | - cardNumber: Str   | | - cashTendered:Real |
                                                         | + getDetails()   | | - cardType: Str     | | - changeDue: Real   |
                                                         +------------------+ | - expiryDate: Date  | +---------------------+
                                                                              +---------------------+ | + confirmCOD()      |
                                                                              | + authorizeCard()   | +---------------------+
                                                                              +---------------------+
```

## Key UML Relationships & Multiplicities Explained

| Relationship | UML Symbol | Example in E-Commerce Diagram | Meaning |
|---|---|---|---|
| **Association** | `---` | `Customer (1) --- (1) Account` | General structural link between two classes |
| **Aggregation** | `o--` *(hollow diamond)* | `ShoppingCart (1) o-- (0..*) LineItem` | Weak "has-a" container; items exist independently |
| **Composition** | `*--` *(filled diamond)* | `Order (1) *-- (1..*) LineItem` | Strong ownership; deleting an `Order` deletes its `LineItem` rows |
| **Generalization (Inheritance)** | `--|>` *(hollow triangle)* | `CardPayment --|> Payment`, `CashPayment --|> Payment` | "IS-A" specialization handling both Card & Cash payments cleanly |
| **Enumeration** | `<<enumeration>>` | `UserState`, `OrderStatus` | Fixed set of allowed state values |

## Written Exam Angle

- Always draw each class box with **3 compartments**: **(1) Class Name**, **(2) Attributes** (`-` private, `+` public, with data types), and **(3) Methods/Operations**.
- Explicitly include **multiplicities** (`1`, `0..1`, `0..*`, `1..*`) at BOTH ends of every line and draw the **`Payment <- CardPayment / CashPayment`** inheritance hierarchy explicitly to satisfy the Card/Cash prompt requirement!

## Exam-Ready MCQ Traps

1. **Composition vs. Aggregation Diamond Trap:** **Filled (black) diamond (`*--`)** = **Composition** (strong lifecycle ownership: `Order` -> `LineItem`); **Hollow (white) diamond (`o--`)** = **Aggregation** (weak containment: `Department` -> `Professor`). The diamond ALWAYS sits on the **Whole (Parent)** side!
2. **Inheritance Arrow Direction:** The hollow triangle (`--|>`) ALWAYS points from the **Subclass (`CardPayment`)** toward the **Superclass (`Payment`)** -- never backwards!
3. **Visibility Markers:** `-` = `private`, `+` = `public`, `#` = `protected`, `~` = `package`.
