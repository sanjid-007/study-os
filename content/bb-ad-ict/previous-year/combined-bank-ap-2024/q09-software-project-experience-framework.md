---
id: cb-ap-2024-q9
title: Real-Life Software Project Case Study -- Architecture, Challenges & Solutions
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: software-engineering
subjectLabel: Software Engineering
topic: Applied System Design & Engineering Problem Solving
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 9
sourcePage: Compact IT p.299
hasErrata: false
inMistakeVault: false
memoryHook: "Structure any real-life project exam answer in 4 crisp blocks: Project Scope & Stack -> 3 Concrete Engineering Bottlenecks -> Measurable Fixes -> Quantified Outcome."
version: 1
tags:
  - software-engineering
  - system-design
  - written-model
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Describe a real-life software project you built, the key technical problems you faced during development, and how you solved them.

## High-Scoring BIBM Written Model Structure

### 1. Project Overview & Tech Stack
- **System:** Role-Based Online Banking & Ledger Management Portal (or University/Enterprise Resource Management System).
- **Architecture:** Modular 3-tier architecture -- responsive web frontend (Next.js / React + TypeScript), REST API layer with strict schema validation, and a normalized relational database (PostgreSQL) with ACID transactions and audit logging.

### 2. Three Concrete Engineering Problems & Resolutions

| Problem Encountered | Root Cause | Solution Implemented |
|---|---|---|
| **1. Race Condition on Concurrent Transfers** | Two simultaneous withdrawal requests read the same stale account balance before either committed (lost update). | Wrapped balance debit/credit inside `SERIALIZABLE` / row-level `SELECT ... FOR UPDATE` SQL transactions with idempotency keys. |
| **2. Slow Transaction History Queries** | Full table scans over 500k+ ledger rows when filtering by `(account_id, created_at)` caused >2s response latency. | Added a composite B+Tree index on `(account_id, created_at DESC)` and switched offset pagination to keyset (cursor) pagination, cutting p95 latency under 40ms. |
| **3. Broken Input Validation & Security Risks** | Unvalidated payloads and string-concatenated queries risked SQL injection and malformed records. | Enforced parameterized prepared statements, strict schema validation at API boundaries, RBAC middleware, and automated CI integration tests. |

### 3. Measurable Outcome
Delivered zero double-debit anomalies under concurrent load testing, >95% query latency reduction on ledger lookups, and full audit trail compliance for every state mutation.
