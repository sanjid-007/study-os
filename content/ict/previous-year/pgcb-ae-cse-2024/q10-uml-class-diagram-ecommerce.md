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
quickSummary: "1. Core E-Commerce classes: WebUser (UserState enum), Customer, Account, ShoppingCart, Order (OrderStatus enum), LineItem, Product, and abstract Payment generalized by CardPayment and CashPayment.\n2. Exact UML relationships: Composition (*--) for Order -> LineItem (lifecycle owned), Aggregation (o--) for ShoppingCart -> LineItem (loose holding), Association (---) for Customer/Account/Product links, and Inheritance (--|>) for CardPayment & CashPayment -> Payment.\n3. Draw 3-compartment class boxes (Name, -attributes, +methods) with explicit multiplicities (1, 0..1, 0..*, 1..*) at both ends of every connector."
memoryHook: "Solid diamond (*--) means Order owns its receipt lines (shred the Order -> lines vanish); hollow diamond (o--) means Cart holds items loosely; hollow triangle (--|>) means Card and Cash are specialized kinds of Payment!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Entering a Well-Organized Department Store.**
Imagine stepping into a department store that runs on clear paper forms. At the front door, a guest signs in with a **Visitor Pass** -- stamped with one of four fixed labels: *new, active, blocked,* or *banned* -- linked directly to their **Shopper Profile** (name, phone, home address) and one permanent **Billing Folder** tracking their address and order history.

**Scene 2: The Temporary Basket vs. The Sealed Sales Receipt.**
As you browse **Store Items** on the shelves, you pick quantities and drop little **Item Slips** into a wheeled **Shopping Basket**. Notice one key rule: if you abandon the basket by the door, the products on the store shelves do *not* vanish -- the basket only held them loosely! Everything changes once you check out and confirm an official **Purchase Order** (stamped *new, on hold, shipped, delivered,* or *closed*). The itemized **Order Lines** printed onto that order belong permanently to that receipt: if the manager cancels and shreds that order record, those order lines cease to exist along with it!

**Scene 3: Two Ways to Settle the Same Bill.**
Finally, the cashier creates a general **Settlement Voucher** recording the receipt number, date, and total bill. Every voucher shares the same basic checkout rules, yet shoppers settle it in two specialized forms: a **Plastic Card Slip** (card number, brand, expiry date) or a **Cash-on-Delivery Slip** (cash tendered and change due). One shared voucher blueprint with two specialized sub-forms avoids repeating common fields and makes adding mobile wallets effortless later!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Visitor Pass + fixed 4-stamp status (new/active/blocked/banned) | **`WebUser` Class & `<<enumeration>> UserState`:** Handles login credentials and restricts account state to a fixed set of values |
| Shopper Profile linked 1-to-1 with a permanent Billing Folder | **`Customer` `1 --- 1` `Account` (Association):** Structural link connecting identity details with billing/order history |
| Wheeled Shopping Basket holding Item Slips loosely | **Aggregation (`ShoppingCart 1 o-- 0..* LineItem`):** Hollow diamond (`o--`) means weak "has-a" containment; items outlive the cart |
| Official Purchase Order owning its printed Order Lines | **Composition (`Order 1 *-- 1..* LineItem`):** Filled diamond (`*--`) means strong lifecycle ownership; deleting `Order` deletes its `LineItem` rows |
| Order Lines pointing to Store Items on shelves | **Association (`LineItem 0..* --- 1 Product`):** Each line item records quantity and snapshot price for one catalog `Product` |
| General Settlement Voucher specialized into Plastic Card or Cash Slip | **Generalization / Inheritance (`CardPayment --|> Payment`, `CashPayment --|> Payment`):** Hollow triangle (`--|>`) models "IS-A" polymorphism from an `<<abstract>> Payment` superclass |
| Rules like "an Order needs at least 1 LineItem, a Cart can be empty" | **UML Multiplicities (`1`, `0..1`, `0..*`, `1..*`):** Exact numeric bounds placed at both ends of every relationship line |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete E-Commerce UML Class Diagram

```text
+--------------------+  0..1     1  +-------------------------+  1       1  +---------------------+
|      WebUser       |--------------|        Customer         |-------------|       Account       |
+--------------------+              +-------------------------+             +---------------------+
| - loginId: String  |              | - id: String            |             | - id: String        |
| - password: String |              | - name: String          |             | - billingAddr: Str  |
| - state: UserState |              | - address: String       |             | - isClosed: Boolean |
+--------------------+              | - phone: String         |             | - openDate: Date    |
| + login(): Boolean |              | - email: String         |             +---------------------+
| + logout(): void   |              +-------------------------+                | 1            | 1
+--------------------+              | + browseProducts():List |                |              |
          |                         +-------------------------+                | 1            | 0..*
          v                                                                    v              v
+--------------------+                                            +------------------+  +---------------------+
|  <<enumeration>>   |                                            |   ShoppingCart   |  |        Order        |
|     UserState      |                                            +------------------+  +---------------------+
+--------------------+                                            | - created: Date  |  | - number: String    |
| New                |                                            +------------------+  | - ordered: Date     |
| Active             |                                            | + addItem()      |  | - shipped: Date     |
| Blocked            |                                            | + removeItem()   |  | - shipTo: Address   |
| Banned             |                                            | + checkout()     |  | - status:OrderStatus|
+--------------------+                                            +------------------+  | - total: Real       |
                                                                         <> 1           +---------------------+
                                                                          | (Aggr)       * 1 (Comp)        | 1
                                                                          | 0..*         | 1..*            |
                                                                          +------+-------+                 | 1..*
                                                                                 v                         v
+--------------------+                                            +------------------+        +-----------------------+
|  <<enumeration>>   |                                            |     LineItem     |        |    <<abstract>>       |
|    OrderStatus     |                                            +------------------+        |       Payment         |
+--------------------+                                            | - quantity: Int  |        +-----------------------+
| New                |                                            | - price: Real    |        | - id: String          |
| Hold               |                                            +------------------+        | - paidDate: Date      |
| Shipped            |                                            | + subtotal():Real|        | - total: Real         |
| Delivered          |                                            +------------------+        | - details: String     |
| Closed             |                                                   | 0..*               +-----------------------+
+--------------------+                                                   |                    | + processPayment()    |
                                                                         | 1                  +-----------------------+
                                                                         v                            ^         ^
                                                                  +------------------+               /_\       /_\
                                                                  |     Product      |                |         |
                                                                  +------------------+       +--------+         +---------+
                                                                  | - id: String     |       |                            |
                                                                  | - name: String   | +---------------------+ +---------------------+
                                                                  | - price: Real    | |     CardPayment     | |     CashPayment     |
                                                                  | - stock: Int     | +---------------------+ +---------------------+
                                                                  | - supplier: Str  | | - cardNumber: Str   | | - cashTendered:Real |
                                                                  +------------------+ | - cardType: Str     | | - changeDue: Real   |
                                                                  | + getDetails()   | | - expiryDate: Date  | +---------------------+
                                                                  +------------------+ +---------------------+ | + confirmCOD():Bool |
                                                                                       | + authorizeCard()   | +---------------------+
                                                                                       +---------------------+
```

### UML Notation & Relationships Breakdown

| Relationship Type | Exact UML Symbol | Applied in Diagram | Formal Meaning & Lifecycle Rule |
|---|---|---|---|
| **Association** | Solid line `---` | `Customer (1) --- (1) Account` | General structural connection between two collaborating classes |
| **Aggregation** | Hollow diamond `o--` | `ShoppingCart (1) o-- (0..*) LineItem` | Weak "part-of" container; deleting the cart does not destroy catalog products |
| **Composition** | Filled diamond `*--` | `Order (1) *-- (1..*) LineItem` | Strong ownership; a `LineItem` inside a placed `Order` cannot exist if the `Order` is deleted |
| **Generalization (Inheritance)** | Hollow triangle `--|>` | `CardPayment --|> Payment`, `CashPayment --|> Payment` | "IS-A" hierarchy; subclasses inherit common attributes (`id, paidDate, total`) and override `processPayment()` |
| **Enumeration** | `<<enumeration>>` | `UserState`, `OrderStatus` | Restricts status fields to valid named constants instead of arbitrary error-prone strings |

### Visibility Markers & Multiplicities Quick Reference

- **Visibility Prefixes:** `-` = `private`, `+` = `public`, `#` = `protected`, `~` = `package-private`.
- **Key Multiplicities Justified:**
  - `Account (1) --- (0..*) Order`: A newly registered account can have **zero** orders initially (`0..*`).
  - `Order (1) *-- (1..*) LineItem`: Every placed order MUST contain **at least one** item (`1..*`) -- an empty order is invalid!
  - `Order (1) --- (1..*) Payment`: An order requires at least one payment (and `1..*` even allows split payments or retry records cleanly).
  - `ShoppingCart (1) o-- (0..*) LineItem`: A shopping cart starts empty (`0..*`).

### Why This Works & Why Not

- **Why a separate `LineItem` class is essential (instead of connecting `Order` directly to `Product`):** A `Product` is a catalog entry (e.g., "USB-C Cable, current price 300"), whereas an `Order` needs to record **how many** units the customer bought (`quantity`) and the **exact historical price paid at checkout** (`price`). Without `LineItem`, raising a product's catalog price tomorrow would corrupt every past customer receipt!
- **Why `Payment` is an `<<abstract>>` Superclass with `CardPayment` and `CashPayment` subclasses (instead of cramming card & cash fields into `Order`):** Putting `cardNumber`, `expiryDate`, `cashTendered`, and `changeDue` directly inside `Order` leaves half the fields `NULL` on every order and violates the **Open/Closed Principle**. With inheritance, adding `MobileWalletPayment` (bKash/Nagad) later requires adding just one new subclass without touching `Order`!
- **Why `Order -> LineItem` uses Composition (`*--`) while `ShoppingCart -> LineItem` uses Aggregation (`o--`):** An order's line items are part of an immutable financial ledger owned exclusively by that order (`*--`), whereas a cart temporarily groups items that can be moved to checkout or cleared freely (`o--`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Draw 3-compartment boxes for every class:** (1) Class Name (with `<<abstract>>` or `<<enumeration>>` stereotypes where needed), (2) Private `-` Attributes with types, (3) Public `+` Methods.
2. **Always include the 6 essential prompt classes at minimum:** `Customer`, `Product`, `ShoppingCart`, `LineItem`, `Order`, and `Payment` specialized into **`CardPayment`** and **`CashPayment`**.
3. **Label multiplicities at BOTH ends of every line** (`1`, `0..1`, `0..*`, `1..*`) and add a brief 3-line legend explaining your Composition, Aggregation, and Inheritance choices.

### High-Yield Exam Traps
1. **Diamond on the Wrong End:** In both Composition (`*--`) and Aggregation (`o--`), the diamond ALWAYS sits touching the **Whole (Parent)** class (`Order` and `ShoppingCart`), NEVER on the Part (`LineItem`)!
2. **Backwards Inheritance Arrow:** The hollow triangle (`--|>`) ALWAYS points **from the Subclass (`CardPayment`, `CashPayment`) toward the Superclass (`Payment`)** -- never downward!
3. **Allowing `0..*` LineItems in a Placed `Order`:** A cart can be empty (`0..*`), but a valid placed `Order` must have **`1..*`** line items!
