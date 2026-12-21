---
id: ict-concept-multi-tenant-saas
title: SaaS & Multi-Tenant Architecture (Pool vs. Bridge vs. Silo Databases)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Cloud Computing
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "SaaS is renting a ready-to-live-in apartment instead of building a house, while Multi-Tenancy is the smart apartment building design where ONE running software instance serves thousands of companies (tenants) with locked logical doors between their data.\nMulti-tenant databases choose between Pool (one shared DB with tenant_id -- cheapest & best for cross-vendor marketplaces), Bridge (shared DB, separate schemas), and Silo (separate DB per tenant -- max isolation, highest cost)."
memoryHook: "SaaS = what you rent (ready cloud app); Multi-Tenancy = how one app tower serves 1,000 families cheaply. Watch out for the 'Noisy Neighbor' and pick Pool (shared DB + RLS) vs. Silo (own DB) by isolation need!"
version: 1
tags:
  - concepts
  - cloud-computing
  - saas
  - multi-tenancy
  - database-architecture
---

## The Real-Life Story

Think of **SaaS** and **Multi-Tenancy** like a **modern luxury apartment tower**:
- **SaaS (Software as a Service)** is the **rental service**: you pay monthly rent and immediately get working electricity, security, elevators, and maintenance (like Gmail, Shopify, or Salesforce) without ever buying land or hiring plumbers.
- **Multi-Tenant Architecture** is the **building blueprint**: instead of constructing 500 separate tiny cottages (Single-Tenant = massive cost & 500 roofs to repair!), the provider builds **one shared tower** with **500 locked apartments**. Upgrading the building's water filter instantly upgrades all 500 families in one afternoon!
- **The Catch -- "Noisy Neighbor" & Locked Doors:** If Apartment #4B throws a deafening 3 AM party (one vendor runs a massive unindexed flash-sale query), the shared walls shake for Apartment #4A (**Noisy Neighbor**). And if the locksmith makes a mistake (missing `WHERE tenant_id = ?`), Family A might accidentally open Family B's closet (**Data Leakage / Blast Radius**)!

### The Three Multi-Tenant Database Models

| Model | Layout | Isolation | Cost & Ops Effort | Best For |
|---|---|---|---|---|
| **Pool (Shared DB, Shared Schema)** | All tenants share tables with a `tenant_id` column + Row-Level Security (RLS) | Logical | **Lowest** (easiest upgrades & cross-vendor search) | Multi-vendor marketplaces (Amazon/Daraz), high-volume SMB SaaS |
| **Bridge (Shared DB, Separate Schemas)** | One DB cluster, separate schema per tenant (`tenant_a.orders`) | Medium | Moderate | Mid-market B2B SaaS needing mild schema tweaks |
| **Silo (Separate DB per Tenant)** | Dedicated database instance per customer | **Highest (Physical)** | **Highest** (migrations & pooling scale poorly) | Regulated banks, healthcare, premium enterprise tiers |

## Quick Real-Life Traps

- **SaaS Does Not *Automatically* Mean Multi-Tenant:** Most SaaS platforms are multi-tenant for profit and scale, *but* a vendor can still sell **Single-Tenant SaaS** (managed dedicated instances per VIP bank client) at a much higher subscription price!
- **Row-Level Security (RLS) Saves Pool DBs:** Always mention **PostgreSQL RLS** or database-enforced tenant policies when advocating a Single Shared Database -- it stops an accidental missing `WHERE tenant_id` in application code from leaking another vendor's rows.
- **Hybrid Model Wins in Practice:** Put 99% of standard tenants in a **Pool DB** and offer dedicated **Silo DBs** only as a paid Enterprise tier!
