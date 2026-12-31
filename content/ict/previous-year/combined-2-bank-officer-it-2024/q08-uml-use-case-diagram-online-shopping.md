---
id: c2b-oit-2024-q8
title: UML Use Case Diagram for an Online Shopping & Checkout System
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: UML Behavioral Modeling -- Use Case Diagrams
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. A UML Use Case Diagram shows WHO interacts with a system (Actors outside the box) and WHAT goals the system performs (Use Cases as ovals inside the system boundary).\n2. Primary Actor (left): Customer. External/Secondary Actors (right): Credit Card Authorization Service (Payment Gateway) and Email Service.\n3. Core Use Cases: Browse Catalog, Select Items, Checkout -- where Checkout uses <<include>> arrows to mandatory steps: Enter Shipping Info, View Full Pricing, Enter Credit Card Info, Authorize Purchase, Confirm Sale, and Send Confirmation Email."
memoryHook: "Stage-play poster of an online shop: actors stand outside the stage curtain (Customer on the left, Bank & Mailman on the right), while every big action sits inside an oval on stage!"
version: 1
tags:
  - software-engineering
  - uml
  - use-case-diagram
  - online-shopping
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Consider the following buy-a-product description:

> Customer browses catalog, selects items to buy and then goes to check out. Customer fills in shipping information (address, receive time). System presents full pricing information and customer fills in credit card information. System authorizes purchase, confirms sale and sends confirming email to customer.

Draw a **UML Use Case Diagram** for the above system.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Drawing the Big Picture Before Writing Any Code.** Imagine a small bookstore owner hiring a software team to build an online shop. Before anyone writes a single line of code, the owner grabs a whiteboard and says, "Let's NOT worry about database tables yet -- just draw **who** uses our shop and **what tasks** they do!"

**Scene 2: Placing People Outside the Storefront Window.** The owner draws a big rectangle representing the **Online Shopping Store**.
- On the **left side** stands the **Customer** -- the main person who walks up and starts shopping.
- On the **right side** stand two outside helpers the store calls behind the scenes: the **Card Authorization Bank** (which checks whether the customer's credit card has money) and the **Email Delivery Service** (which mails the receipt).

**Scene 3: Listing Every Task Inside Bubbles.** Inside the store rectangle, the owner draws clean ovals for every task from the story:
- **Browse Catalog** (looking at products)
- **Select Items** (adding items to the cart)
- **Checkout** (the big checkout process!)

Notice that whenever a customer clicks **Checkout**, certain sub-steps MUST happen every single time -- filling in the shipping address and preferred receive time, seeing the full price, typing the credit card info, getting bank authorization, confirming the sale, and firing off the confirmation email. Drawing dotted "always includes" arrows from **Checkout** to those mandatory steps makes the entire shopping journey crystal clear in one glance!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & UML Notation |
|---|---|
| Big rectangle representing the Online Store | **System Boundary** (named rectangle enclosing all in-scope use cases) |
| Customer standing on the left starting actions | **Primary Actor** (stick figure on the left who initiates system goals) |
| Card Bank & Email Service standing on the right | **Secondary / Supporting Actors** (external systems on the right) |
| Every task bubble inside the store | **Use Case** (oval with an active verb-noun label like *Browse Catalog*) |
| Solid line from Customer to an oval | **Association** (direct interaction between an actor and a use case) |
| Dotted arrow for steps Checkout always runs | **`<<include>>` Relationship** (dashed arrow pointing FROM base use case TO mandatory included use case) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete UML Use Case Diagram (ASCII Blueprint)

```text
                        +------------------------------------------------------+
                        |            <<System>> Online Shopping System         |
                        |                                                      |
                        |        ( Browse Catalog )                            |
                        |             ^                                        |
                        |            /                                         |
                        |           /        ( Select Items )                  |
                        |          /            ^                              |
       O                |         /            /                               |
      /|\  -------------+--------+------------+                                |
      / \               |                     |                                |
    Customer            |                     v                                |
 (Primary Actor)        |              (  Checkout  )                          |
                        |               /  |  |  |  \                          |
                        |     <<include>>  |  |  |   <<include>>               |
                        |       /          |  |  |        \                    |
                        |      v           |  |  |         v                   |
                        | (Fill Shipping   |  |  |  (View Full Pricing)        |
                        |  Info: Address,  |  |  |                             |
                        |  Receive Time)   |  |  |                             |
                        |                  |  |  |                             |
                        |        <<include>>  |  <<include>>                   |
                        |            /        |        \                       |
                        |           v         |         v                      |
                        | (Enter Credit       |   (Authorize Purchase) --------+----  O  <<Service>>
                        |  Card Info)         |                                |     /|\ Credit Card
                        |                     | <<include>>                    |     / \ Payment
                        |                     v                                |         Service
                        |           (Confirm Sale & Send                       |
                        |            Confirmation Email) ----------------------+----  O  <<Service>>
                        |                                                      |     /|\ Email
                        +------------------------------------------------------+     / \ Service
```

### Breakdown of Every Element From the Prompt

| Prompt Sentence | Actors Involved | Use Case(s) |
|---|---|---|
| "Customer browses catalog" | Customer | `Browse Catalog` |
| "selects items to buy" | Customer | `Select Items` |
| "and then goes to check out" | Customer | `Checkout` (base use case) |
| "Customer fills in shipping information (address, receive time)" | Customer | `Fill Shipping Info` (`<<include>>` by `Checkout`) |
| "System presents full pricing information" | System $\to$ Customer | `View Full Pricing` (`<<include>>` by `Checkout`) |
| "customer fills in credit card information" | Customer | `Enter Credit Card Info` (`<<include>>` by `Checkout`) |
| "System authorizes purchase" | Credit Card Payment Service | `Authorize Purchase` (`<<include>>` by `Checkout`) |
| "confirms sale and sends confirming email to customer" | Email Service | `Confirm Sale & Send Confirmation Email` (`<<include>>` by `Checkout`) |

*(Optional Refinement: If you show customer subtypes such as `Registered Customer` and `New Customer` inheriting from `Web Customer` with hollow-triangle generalization arrows plus a `Register Account` use case, keep them consistent with the prompt and always include the exact shipping, pricing, credit card, authorization, and email use cases requested!)*

### Why This Works & Why Not

- **Why arrow direction on `<<include>>` matters:** In UML, `Checkout - - <<include>> - -> Authorize Purchase` ALWAYS points **from the main (base) use case to the sub-use case it requires**. Reversing the arrow flips the meaning backwards!
- **Why `<<include>>` is used here instead of `<<extend>>`:** Every step listed in the prompt (shipping info, full pricing, credit card entry, authorization, confirmation email) is **mandatory** during checkout. Use **`<<extend>>`** ONLY for *optional* behavior (like `Apply Promo Coupon` or `Cancel Order`), where the dashed arrow points from the optional extension *back* to the base use case.
- **Why the System itself is NEVER drawn as a stick-figure actor:** The system being built is the **rectangle boundary**, never a stick figure outside it! Only external users (`Customer`) and external third-party services (`Credit Card Payment Service`, `Email Service`) appear as actors.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Draw a clean labeled **System Boundary rectangle** (`Online Shopping System`).
2. Place **Primary Actor (`Customer`)** on the **left** and **External Services (`Credit Card Payment Service`, `Email Service`)** on the **right** outside the boundary.
3. Map **every single phrase** in the prompt to a verb-noun oval inside the box (`Browse Catalog`, `Select Items`, `Checkout`, `Fill Shipping Info`, `View Full Pricing`, `Enter Credit Card Info`, `Authorize Purchase`, `Confirm Sale & Send Email`).
4. Connect `Customer` with **solid lines** and connect mandatory checkout sub-steps with **dashed `<<include>>` arrows** pointing outward from `Checkout`.

### High-Yield Traps to Avoid
1. **Drawing "System" as an Actor:** Never draw a stick figure labeled "System" -- the system is the rectangular boundary box itself!
2. **Flipping `<<include>>` and `<<extend>>` Arrow Directions:** Remember: `Base --<<include>>--> RequiredPart`, whereas `OptionalFeature --<<extend>>--> Base`.
3. **Turning a Use Case Diagram Into a Flowchart:** Do NOT put `if/else` diamonds or numbered arrows (`1 -> 2 -> 3`) between ovals -- Use Case diagrams show *functional scope*, not step-by-step control flow (that's what Activity or Sequence diagrams do!).
