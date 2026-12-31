---
id: bb-ame-2023-q5
title: Cloud Computing Service Models — IaaS, PaaS, and SaaS Explained
track: ict
trackLabel: ICT & Computer
subject: cloud-computing
subjectLabel: Cloud Computing
topic: Cloud Service Models (IaaS, PaaS, SaaS)
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. IaaS (Infrastructure as a Service) rents raw virtual hardware (servers, storage, networks) — you manage the OS, runtime, and apps (e.g., AWS EC2, Azure VMs).\n2. PaaS (Platform as a Service) rents a ready-to-code app platform (OS + runtime + DB managed for you) — you only write and deploy code/data (e.g., Google App Engine, Heroku).\n3. SaaS (Software as a Service) delivers complete ready-to-use software in a browser — the vendor manages everything (e.g., Gmail, Microsoft 365, Salesforce)."
memoryHook: "Think of Pizza-as-a-Service: IaaS is renting a bare kitchen & oven (you bring dough, toppings, and bake), PaaS is getting a hot pizza delivery (you just set the table), and SaaS is dining out at a restaurant where everything is served!"
version: 1
tags:
  - cloud-computing
  - iaas
  - paas
  - saas
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Explain **IaaS**, **PaaS**, and **SaaS** with respect to **cloud computing**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Ways to Eat Pizza Without Building a Brick Oven:** Imagine Rahim wants pizza tonight, and buying his own wood-fired brick oven from scratch (owning a private data center) is way too expensive. Instead, he has three convenient "rent-what-you-need" choices:
1. **Renting a Commercial Kitchen & Oven (Maximum Control):** A kitchen owner provides the building, electricity, gas line, and hot brick oven. Rahim still buys his own flour, sauce, cheese, mixes the dough, chooses the temperature, and bakes the pizza himself. Great if he wants total control over every secret ingredient!
2. **Ordering a Ready-to-Bake / Take-and-Bake Pizza Kit (Fast Building):** Someone else already maintains the kitchen, mixed the dough, and prepped the oven—Rahim only chooses his own custom toppings and serves it on his own table. Much faster, zero kitchen maintenance!
3. **Walking Into a Restaurant & Eating (Zero Setup):** The restaurant owns the kitchen, chefs, ingredients, tables, and waiters. Rahim just sits down, eats immediately, and pays for what he eats! Zero setup, zero cleanup—though he can only pick dishes from the restaurant's menu.

Cloud computing works the exact same way: every step up the ladder hands more heavy maintenance work to the cloud provider while trading away low-level control for speed and convenience!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Owning your own house & wood-fired brick oven | **On-Premises Infrastructure** — organization buys and manages every layer from hardware to apps. |
| Renting a bare commercial kitchen & oven | **IaaS (Infrastructure as a Service)** — provider manages physical servers, storage, networking & virtualization; user manages OS, middleware, runtime, data & apps. |
| Pre-built dough & oven; you add custom toppings | **PaaS (Platform as a Service)** — provider also manages OS, runtime & middleware; developer only builds/deploys application code & data. |
| Walking into a restaurant and eating immediately | **SaaS (Software as a Service)** — provider manages the entire stack; end users just log in via browser/app. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Shared Responsibility Stack (Who Manages What?)

```text
Layer              On-Premises       IaaS            PaaS            SaaS
-----------------------------------------------------------------------------
Applications         [YOU]          [YOU]           [YOU]         (Provider)
Data                 [YOU]          [YOU]           [YOU]         (Provider)
Runtime              [YOU]          [YOU]         (Provider)      (Provider)
Middleware           [YOU]          [YOU]         (Provider)      (Provider)
Operating System     [YOU]          [YOU]         (Provider)      (Provider)
Virtualization       [YOU]        (Provider)      (Provider)      (Provider)
Servers              [YOU]        (Provider)      (Provider)      (Provider)
Storage              [YOU]        (Provider)      (Provider)      (Provider)
Networking           [YOU]        (Provider)      (Provider)      (Provider)
```

### Detailed Comparison Table

| Dimension | IaaS (Infrastructure as a Service) | PaaS (Platform as a Service) | SaaS (Software as a Service) |
|---|---|---|---|
| **Core Offering** | Virtualized compute, storage, firewalls, and networks on demand | Complete development, runtime, database, and deployment platform | Turnkey end-user software accessed over the web/mobile |
| **Primary Users** | System administrators, network & infrastructure engineers | Software developers & DevOps teams | Everyday business end users & employees |
| **Control vs. Simplicity** | Highest control & flexibility; higher admin effort (OS patching) | Balanced: fast coding/scaling; less OS-level control | Simplest & fastest launch; least customization |
| **Real-World Examples** | AWS EC2, Google Compute Engine (GCE), Microsoft Azure VMs | Google App Engine, Azure App Service, Heroku, AWS Elastic Beanstalk | Gmail, Google Workspace, Microsoft 365, Salesforce, Zoom |
| **Best Use Case** | Migrating legacy servers, custom OS/network architectures | Rapid web/API/mobile app development without managing servers | Email, CRM, HR, payroll, collaboration tools |

### Why This Works & Why Not

- **Why organizations pick IaaS over PaaS/SaaS:** When a bank or enterprise runs custom security agents, specialized OS kernels, or legacy software that needs full root access and fine-tuned networking, only IaaS offers that depth of control.
- **Why developers prefer PaaS for new web apps:** Developers don't waste hours patching Linux kernels, sizing load balancers, or configuring web servers—they push code and the platform handles auto-scaling and OS updates automatically.
- **Why SaaS is NOT ideal for building proprietary core software:** You cannot rewrite the underlying architecture of Gmail or Salesforce to invent a completely unique core banking engine—SaaS solves common business needs, while custom differentiation lives on PaaS or IaaS.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Expand all three acronyms accurately: **IaaS** (Infrastructure as a Service), **PaaS** (Platform as a Service), **SaaS** (Software as a Service).
2. Draw the clean **Shared Responsibility Layer Stack** (`Networking -> Storage -> Servers -> Virtualization -> OS -> Middleware -> Runtime -> Data -> Apps`) showing the exact boundary line moving up for IaaS, PaaS, and SaaS!
3. Give 2 crisp real-world examples and the target user group for each model (`SysAdmins -> IaaS`, `Developers -> PaaS`, `End Users -> SaaS`).

### High-Yield Exam Traps
1. **Confusing AWS EC2 (IaaS) With Google App Engine / Heroku (PaaS):** If *you* pick and patch the Linux/Windows OS, it is **IaaS**; if the cloud hides the OS and just runs your code, it is **PaaS**.
2. **Saying "SaaS Means Zero User Responsibility":** Even in SaaS, the customer is still responsible for **user access management, strong passwords/MFA, and the sensitivity of their own data**!
3. **Mixing Up Acronyms:** Double-check spelling: **Infrastructure** (IaaS), **Platform** (PaaS), **Software** (SaaS).
