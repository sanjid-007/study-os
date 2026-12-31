---
id: pubali-sqa-2023-q1
title: Test Plan vs. Test Case in Software Quality Assurance
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: SQA Documentation (Test Plan & Test Case)
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-sqa-2023
examInstitute: Pubali Bank PLC
examPost: Software Quality Assurance
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A Test Plan is the high-level master blueprint that defines WHAT will be tested, WHO will test it, WHEN, and with WHICH tools, environments, and risks across the whole project.
  A Test Case is a single low-level step-by-step recipe with exact inputs, preconditions, execution steps, and expected vs. actual results to verify one specific feature.
memoryHook: "Test Plan = the wedding manager's master schedule & budget; Test Case = one chef's exact step-by-step recipe for baking the chocolate cake."
tags:
  - sqa
  - test-plan
  - test-case
  - software-testing
---

## Problem Statement

Define Test Plan and Test Case, and list the key components of each.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a new airplane is about to be safety-checked before carrying passengers. The lead safety director writes **two very different binders**:

1. **The Master Inspection Blueprint (Big Picture):** This binder sits on the manager's desk. It answers the big project questions: *Which parts of the plane are we inspecting (engines, brakes, oxygen masks)? Who is in charge of each team? What hangar and instruments do we need? What is our deadline, and what risks could delay us?*
2. **Individual Mechanic Checklists (Step-by-Step Recipes):** Each mechanic carries hundreds of tiny cards. Card #42 says: *"Start with cabin pressure normal. Press the red Emergency Oxygen button. Expected result: all 180 yellow masks drop within 2 seconds. Write down what actually happened and circle PASS or FAIL."*

The manager's master blueprint is the **Test Plan**, and each mechanic's concrete input-and-expected-result card is a **Test Case**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Master blueprint covering scope, schedule, team, hangar, and risks | **Test Plan** (Strategic / Management Document) |
| Mechanic's single card with exact button press & expected outcome | **Test Case** (Operational Execution Specification) |
| "Cabin pressure must be normal before starting" | **Preconditions** |
| "All 180 masks drop within 2 seconds" vs. what really happened | **Expected Result** vs. **Actual Result** -> **Pass / Fail Status** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Test Plan
A **Test Plan** is a formal project-level document detailing the strategy, scope, resources, schedule, environment, deliverables, and risk management of the entire testing effort.

**Core Components of a Test Plan:**
- **Objectives & Scope:** What features are *in-scope* vs. *out-of-scope*.
- **Test Strategy / Approach:** Types of testing (Unit, Integration, Regression, Security, Performance) and automation tools.
- **Test Environment:** Hardware, OS, browsers, staging servers, and test databases required.
- **Schedule & Milestones:** Start/end dates and entry/exit criteria.
- **Roles & Responsibilities:** Team members and approval sign-offs.
- **Deliverables & Risks:** Test reports, bug logs, and contingency plans.

### 2. Test Case
A **Test Case** is a concrete set of preconditions, inputs, execution steps, and expected outcomes designed to verify whether one specific requirement works properly.

**Core Fields of a Test Case (Example: ATM PIN Login):**
| Field | Example Value |
| --- | --- |
| **Test Case ID** | `TC_LOGIN_01` |
| **Title / Description** | Verify rejection after 3 wrong PIN entries |
| **Preconditions** | Active debit card exists with PIN `4821` |
| **Test Steps & Data** | Insert card -> enter `1111`, `2222`, `3333` |
| **Expected Result** | Account locks temporarily and shows security notice |
| **Actual Result** | Account locked after 3rd failure |
| **Status / Priority** | **PASS** / High |

### Why This Works & Why Not
- **Why you need both:** Without a Test Plan, testers waste time testing low-risk pages while missing payment security; without Test Cases, two testers test the same screen differently and cannot reproduce bugs reliably.

## 4. Written Exam Blueprint & Common Traps

1. **Define Test Plan** + list 5–6 key sections (Scope, Strategy, Environment, Schedule, Roles, Risks).
2. **Define Test Case** + list 6–7 key fields (ID, Preconditions, Steps, Input Data, Expected Result, Actual Result, Pass/Fail Status).
3. **Common Trap:** Mixing up **Test Plan** (high-level strategy written by QA Lead) with **Test Case** (granular pass/fail check executed by testers).
