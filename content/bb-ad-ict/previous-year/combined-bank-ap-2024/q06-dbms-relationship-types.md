---
id: cb-ap-2024-q6
title: Types of Relationships (Cardinality) in DBMS
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: dbms
subjectLabel: DBMS & SQL
topic: ER Modeling & Cardinality Mapping
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 6
hasErrata: false
inMistakeVault: false
memoryHook: "In relational SQL: 1:1 puts a UNIQUE FK on either side, 1:N puts the FK on the 'Many' side, and M:N ALWAYS requires a separate junction (bridge) table."
version: 1
tags:
  - dbms
  - er-diagram
  - cardinality
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Discuss the **different types of relationships (cardinality)** in a Database Management System (DBMS) with examples and relational mapping rules.

## Overview

In an Entity-Relationship (ER) model, a **relationship** describes an association between entity sets, characterized by its **mapping cardinality** -- the maximum number of entity instances on one side that can relate to an instance on the other side.

## The Four Primary Relationship Types

| Relationship Type | Notation | Definition | Banking Example | Relational Table Mapping |
|---|---|---|---|---|
| **One-to-One** | `1 : 1` | Each row in A matches at most one row in B, and vice versa | `Customer` <-> `KYC_Profile` | Place `UNIQUE` Foreign Key on one table (preferably the total-participation side) |
| **One-to-Many** | `1 : N` | One row in A links to zero or more rows in B, while each B belongs to at most one A | `Branch` -> `Account` | Place Foreign Key (`branch_id`) on the **Many (`N`)** side (`Account`) |
| **Many-to-One** | `N : 1` | Multiple rows in A link to a single row in B (mirror view of `1:N`) | `Employee` -> `Department` | Place Foreign Key (`dept_id`) on the **Many (`N`)** side (`Employee`) |
| **Many-to-Many** | `M : N` | Multiple rows in A link to multiple rows in B | `Customer` <-> `Joint_Account` | Create a **junction / associative table** holding `(customer_id, account_id)` as a composite PK + two FKs |

## Unary (Recursive) & Ternary Relationships

- **Unary (Self-Referencing):** An entity relates to itself, e.g., `Employee.manager_id -> Employee.emp_id` (`1:N` hierarchy).
- **Ternary:** Three entity sets participate simultaneously in a single relationship (e.g., `Supplier`, `Part`, `Project`), implemented via a 3-FK associative table.
