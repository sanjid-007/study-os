---
id: pubali-sqa-2023-q4
title: Defect Report and Test Harness in Software Testing
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Defect Reporting & Test Automation
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-sqa-2023
examInstitute: Pubali Bank PLC
examPost: Software Quality Assurance
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A Defect Report (Bug Report) is a structured document recording a mismatch between expected and actual software behavior — including steps to reproduce, environment, severity, priority, and evidence — so developers can fix and verify it.
  A Test Harness is an automated scaffolding framework of test scripts, drivers, stubs, and test data that executes tests, simulates missing components, and logs pass/fail reports automatically.
memoryHook: "Defect Report = the doctor's exact X-ray & symptom chart handed to the surgeon; Test Harness = the automated crash-test rig that runs engines and records measurements nonstop."
tags:
  - defect-report
  - bug-report
  - test-harness
  - sqa
  - software-testing
---

## Problem Statement

What is a Defect Report? Define Test Harness.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a car factory testing a brand-new engine before putting it into cars:

1. **The Problem Ticket (Defect Report):** A test engineer notices that whenever the engine hits 80 km/h on a cold morning, the dashboard light flickers. Instead of casually shouting *"Hey, the engine is broken!"*, the engineer fills out a crisp **Problem Ticket**: Ticket #104, exact speed (`80 km/h`), weather (`12°C`), exact steps to repeat the flicker, a video clip, and how dangerous it is (**Severity: High**). Now the mechanic fixes it in 10 minutes instead of guessing for 3 days!
2. **The Automated Engine Test Rig (Test Harness):** How do you test an engine *before* the rest of the car (steering wheel, wheels, dashboard) is even built? You bolt the engine onto a **steel lab rig** wired with fake fuel pumps, fake gas pedals, automated switches that rev the engine 1,000 times automatically, and sensors that print out an automatic pass/fail chart! That complete automated testing rig is a **Test Harness**.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Detailed problem ticket with steps, conditions, video, and urgency | **Defect Report (Bug Report)** (tracked in Jira, Bugzilla, GitHub Issues) |
| Steel lab rig with fake pedals, fuel pumps, and auto-recorders | **Test Harness** (Test Execution Engine + Test Data + Stubs/Drivers) |
| Fake gas pedal calling the engine under test | **Test Driver** (bottom-up caller) |
| Fake fuel tank simulating a missing connected module | **Test Stub / Mock** (top-down substitute) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Defect Report (Bug Report)
A **Defect Report** is a formal record logged by QA whenever the actual output of an application deviates from expected requirements.

**Essential Fields in a Good Defect Report:**
- **Defect ID & Summary Title:** Unique tracking ID + concise one-line description.
- **Steps to Reproduce:** Exact numbered actions so the developer can trigger the bug 100% reliably.
- **Expected vs. Actual Result:** Clear contrast proving why it is a defect.
- **Environment:** OS, browser/app version, build number, device.
- **Severity vs. Priority:** *Severity* = technical impact on the system (Critical/Major/Minor); *Priority* = business urgency to fix (P1/P2/P3).
- **Attachments & Status:** Screenshots, logs, stack traces; lifecycle state (`New -> Assigned -> Fixed -> Retest -> Closed`).

### 2. Test Harness
A **Test Harness** is a collection of software tools, automated test scripts, **stubs**, **drivers**, and test data repositories configured to execute test cases automatically, monitor outputs against expected results, and generate pass/fail reports.

**Two Core Building Blocks:**
1. **Test Execution Engine:** Runs tests automatically and compares actual vs. expected assertions (e.g., JUnit, PyTest, Jest, Selenium).
2. **Test Script / Stub & Driver Repository:** Provides isolated dummy components (**drivers** call the module under test; **stubs** stand in for unfinished dependencies like payment gateways).

### Why This Works & Why Not
- **Why Severity and Priority are NOT the same:** A misspelled bank logo on the homepage has **Low Severity** (zero crash) but **High Priority** (embarrasses the brand immediately!). Conversely, a rare crash on an obsolete IE6 browser has **High Severity** but **Low Priority**.

## 4. Written Exam Blueprint & Common Traps

1. **Defect Report:** Define it + list 5–6 key fields (ID, Steps to Reproduce, Expected/Actual, Environment, Severity/Priority, Evidence).
2. **Test Harness:** Define it + mention **Test Execution Engine**, **Test Scripts/Data**, and **Stubs/Drivers** for automated unit/integration/regression runs.
3. **Common Trap:** Confusing a **Test Harness** (the full automated setup/scaffolding running tests) with a single **Test Case** (just one test scenario).
