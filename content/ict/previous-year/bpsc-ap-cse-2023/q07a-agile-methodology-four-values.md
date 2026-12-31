---
id: bpsc-ap-cse-2023-q7a
title: Agile Software Development Methodology and Its Four Core Values
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Agile Methodology & Agile Manifesto
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 13
hasErrata: false
inMistakeVault: false
quickSummary: "1. Agile is an iterative, incremental software development methodology that delivers working software in short time-boxed cycles (sprints) with continuous customer feedback and rapid adaptation to change.\n2. The four Agile Manifesto values are: (1) Individuals and interactions over processes and tools, (2) Working software over comprehensive documentation, (3) Customer collaboration over contract negotiation, and (4) Responding to change over following a plan.\n3. Agile does not ignore the items on the right (docs, tools, contracts, plans) — it simply prioritizes the items on the left more highly (implemented via frameworks like Scrum, Kanban, and XP)."
memoryHook: "Building a house Agile-style means inviting the homeowner to walk through each finished room every 2 weeks so you can move a window early — instead of locking yourself away for 2 years with a 400-page contract and handing over a house they no longer like!"
version: 1
tags:
  - agile
  - agile-manifesto
  - scrum
  - sdlc
  - software-engineering
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

What do you understand by **Agile**? Mention its **four values**. *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Rigid Two-Year Tailoring Contract:** Imagine ordering a custom wedding suit from a rigid old tailor. On Day 1, you sign a 50-page specification contract locking in every single button, collar angle, and measurement. The tailor locks his workshop doors for a full year without showing you a single stitch. On the wedding morning, he unveils the suit — only to discover you lost weight and the venue color changed completely! Because everything was frozen on Day 1, fixing it now costs a fortune.

**Scene 2 — The Adaptive Two-Week Fitting Approach:** Now imagine a modern tailor who works in short two-week fittings. Every two weeks, you try on a real wearable version of the jacket, chat face-to-face instead of exchanging thick legal memos, adjust the sleeves immediately when your needs change, and keep testing until the fit is effortless. You still keep basic measurement notes and a fair agreement — you just care *more* about real conversations, a wearable fit, ongoing teamwork, and adapting cleanly when life changes!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Locking a 50-page spec on Day 1 and revealing the finished suit a year later | **Traditional Waterfall Model** — rigid sequential phases, late customer visibility. |
| Short 2-week fittings producing a real wearable jacket every round | **Agile Iterative & Incremental Delivery** (e.g., 1–4 week **Sprints** in Scrum). |
| Chatting face-to-face rather than hiding behind thick forms | **Value 1:** Individuals and interactions over processes and tools. |
| Trying on a real jacket rather than reading 50 pages of sketches | **Value 2:** Working software over comprehensive documentation. |
| Ongoing teamwork with the customer at every fitting | **Value 3:** Customer collaboration over contract negotiation. |
| Adjusting the sleeves immediately when needs shift | **Value 4:** Responding to change over following a plan. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### What Is Agile?

**Agile** is an **iterative and incremental software development philosophy** (formalized in the *2001 Agile Manifesto*) designed to handle fast-changing user requirements by delivering **small, tested, working increments of software** in short cycles (typically 1–4 weeks, called **iterations** or **sprints**). Cross-functional teams collaborate closely with customers throughout the project, gathering real feedback early and continuously refining the product.

Popular Agile frameworks include **Scrum**, **Kanban**, and **Extreme Programming (XP)**.

### The Four Core Values of the Agile Manifesto

| # | Agile Core Value | What It Means in Practice |
|---|---|---|
| **1** | **Individuals and interactions** *over* processes and tools | Clear human communication and empowered teammates solve problems faster than rigid bureaucracy or heavy tools alone. |
| **2** | **Working software** *over* comprehensive documentation | Delivering real, tested, runnable features is the primary measure of progress; documentation stays concise and useful rather than bloated. |
| **3** | **Customer collaboration** *over* contract negotiation | Customers stay continuously engaged (reviewing demos, reprioritizing features) as partners rather than arguing over rigid upfront contracts. |
| **4** | **Responding to change** *over* following a plan | Welcoming late requirement shifts gives the customer a competitive edge instead of stubbornly building an outdated Day-1 plan. |

> **Crucial Clarification from the Agile Manifesto:** *"While there is value in the items on the right, we value the items on the left more."* Agile still uses plans, tools, contracts, and documentation — it simply refuses to let them choke delivery of real working software.

### Quick Agile vs. Waterfall Comparison

| Aspect | Waterfall Model | Agile Methodology |
|---|---|---|
| **Workflow** | Linear, sequential (Requirements $\to$ Design $\to$ Code $\to$ Test) | Iterative, incremental short cycles (Sprints) |
| **Handling Changes** | Expensive and discouraged once requirements freeze | Welcomed at any stage via backlog reprioritization |
| **Customer Feedback** | Mainly at the very beginning and very end | Continuous after every 1–4 week sprint |
| **Delivery** | Single big-bang release at project end | Frequent working releases delivering highest-value features first |

### Why This Works & Why Not

- **Why Agile works for modern web/mobile/business software:** Requirements almost *always* evolve once users see an actual screen. Delivering working increments every two weeks catches misunderstandings early when changes are cheap, reducing project failure risk dramatically.
- **Why Agile is NOT ideal for every single project:** In safety-critical, hardware-locked, or strictly regulated fixed-scope projects (like aerospace flight firmware or fixed-price government hardware builds where every spec is immovable upfront), a more plan-driven or hybrid approach is often required.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a crisp 3-line definition of **Agile** (iterative, incremental, adaptive, short sprints, continuous customer feedback) and name 2–3 frameworks (**Scrum, Kanban, XP**).
2. State all **four exact Agile Manifesto values** word-for-word (`X over Y` format) and add a 1-sentence explanation under each value.
3. Add the 1-line note explaining that Agile still values the right-hand items (documentation, plans, tools, contracts) — just prioritizes the left-hand items more.

### High-Yield Exam Traps
- **Trap 1 — Claiming "Agile means ZERO documentation and ZERO planning":** That is the #1 misconception examiners love to penalize! Agile explicitly writes *just-enough* documentation and continuously re-plans each sprint — it simply prioritizes *working software* and *adapting to change* higher.
- **Trap 2 — Mixing up the 4 Values with the 12 Principles or Scrum ceremonies:** The prompt specifically asks for the **four values** — always quote the exact four `X over Y` pairs!
