---
id: ict-concept-cloud-migration-terms
title: Cloud Landing Zone, CDC, Blue-Green & FinOps
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Cloud Computing
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Think of moving a 24/7 bank jewelry shop into a new cloud building: Landing Zone = steel gates, CCTV & alarms installed BEFORE moving a single box; CDC = live mirror copying every new transaction while migrating.\nBlue-Green runs old + new shops side-by-side for instant rollback, and FinOps stops paying rent for idle cloud servers."
memoryHook: "Landing Zone = pre-secured empty cloud skeleton; CDC = real-time DB mirror; Blue-Green = zero-downtime instant rollback; FinOps = stopping wasted cloud bills."
version: 1
tags:
  - concepts
  - cloud-computing
  - landing-zone
  - cdc
  - finops
---

## The Real-Life Story

Imagine moving a **24/7 jewelry shop** into a brand-new cloud building without closing for a single second:
- **Landing Zone:** You never dump gold onto an open construction site. You build the steel gates, guards, CCTV, firewalls, IAM rules, and backup vault **first** -- that pre-secured empty skeleton is the **Landing Zone**.
- **Pilot First, Core Banking Last:** Practice moving one boring back-office room (Dev/HR) before touching the gold vault (**Core Banking System** moves dead last!).
- **CDC (Change Data Capture):** While copying the main vault, customers are still depositing and withdrawing money! **CDC** acts like a live twin camera that instantly mirrors every new transaction from the old DB into the cloud DB in real time.
- **Blue-Green / Parallel Run:** Both the old shop (Blue) and new cloud shop (Green) stay open side-by-side. If anything glitches at cutover, you flip traffic back to Blue in seconds.
- **FinOps:** Cloud is pay-as-you-go (like metered electricity). **FinOps** turns off forgotten idle servers so your monthly cloud bill never explodes.
