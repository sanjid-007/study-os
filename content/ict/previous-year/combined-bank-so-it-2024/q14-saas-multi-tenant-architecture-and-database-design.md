---
id: cb-so-it-2024-q14
title: SaaS, Multi-Tenant Architecture & Database Strategy for Multi-Vendor E-Commerce
track: ict
trackLabel: ICT & Computer
subject: cloud-computing
subjectLabel: Cloud Computing
topic: Cloud Service Models, Multi-Tenancy & Multi-Tenant Data Isolation
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 14
hasErrata: false
inMistakeVault: true
quickSummary: "1. SaaS (Software as a Service) delivers cloud-hosted software over a browser/API on subscription (e.g., Shopify, Gmail); Multi-Tenancy is the underlying architecture letting ONE single running software instance serve thousands of customers (tenants) with strict logical isolation.\n2. Multi-tenancy slashes hardware/operational costs and enables instant global upgrades, but creates Noisy Neighbor contention, larger security blast radius, and limited per-tenant customization.\n3. For a multi-vendor e-commerce marketplace (unified search & single cart across sellers), choose a Single Shared Database (Pool) hardened with vendor_id partitioning + Row-Level Security (RLS), evolving to a Hybrid (Pool + Silo) model only for mega-enterprise vendors needing physical isolation."
memoryHook: "Renting a ready-to-live apartment = SaaS; one smart tower sharing plumbing and elevators across 500 locked flats = Multi-Tenancy. One giant unified mall directory beats 5,000 separate locked warehouses -> Single Shared DB (+ vendor_id & RLS) wins for multi-vendor marketplaces!"
version: 2
tags:
  - cloud-computing
  - saas
  - multi-tenancy
  - database-architecture
  - e-commerce
  - combined-bank
  - written
---

## Problem Statement

**What is SaaS and multi-tenant architecture? How are they related? What are the advantages and disadvantages of multi-tenancy? For a multi-vendor e-commerce application, you can choose a database architecture where you can put all the vendors in a single database or each vendor in a separate database. Which architecture will you follow and why?**

---

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Buying Land vs. Renting an Apartment in One Shared Smart Tower**

Suppose 500 families move to a busy city and need a place to live. In the old days, every single family had to buy its own separate plot of land, hire bricklayers, dig its own water well, install its own backup generator, and fix its own leaking roof. That took months of setup, wasted enormous money, and forced every family to become a part-time plumber and electrician!

Then a clever property company launches a modern service: **ready-to-move-in furnished apartments rented for a flat monthly fee**. You just sign up, receive your key, and walk in -- electricity, water pumps, security guards, elevator maintenance, and roof repairs are 100% handled by the landlord.

Now ask yourself: *how can the landlord afford to rent apartments so cheaply to all 500 families?* Because of how the building is engineered! Instead of building 500 separate little bungalows with 500 roofs and 500 generators, the landlord builds **one single tall apartment tower** where all 500 families share the same foundation, main water pipes, elevators, and maintenance crew -- while **strong locked apartment doors and private flat numbers** ensure that Family #204 can never wander into Family #309's bedroom or read their mail!

Notice both sides of living in a shared tower:
- **What is amazing:** Monthly rent is tiny, adding Family #501 takes five minutes (just hand them a key), and if the landlord upgrades the building's fire alarms or rooftop solar panels, **all 500 families get the upgrade on the exact same afternoon**!
- **What can go wrong:**
  1. **The Loud Neighbor:** If Family #204 throws a massive 300-guest wedding party and leaves every tap running, water pressure drops and the elevator jams for Family #309!
  2. **Master-Key Slip-Up:** If a careless maintenance worker accidentally mis-cuts a door lock or forgets to check a flat number, one resident might peek into another family's locker.
  3. **No Knocking Down Walls:** Family #204 cannot demand to rebuild the concrete pillars or move the elevator shaft just for themselves -- everyone must live within the building's standard layout.
  4. **Tricky Individual Repairs:** Rewinding a pipe leak inside one shared stack without disturbing neighboring flats takes extra care.

**Scene 2: Designing a 5,000-Shop Mega-Mall -- One Unified Catalog vs. 5,000 Separate Locked Warehouses**

Now imagine you are building a huge **multi-shop marketplace** (like a grand shopping mall with 5,000 independent shopkeepers). Picture how a real shopper behaves: she walks in looking for *"black running shoes"*, wants to compare prices across **all 5,000 shops in one instant glance**, drops a pair of shoes from **Shop #12** and a backpack from **Shop #488** into **one single shopping trolley**, and pays **once** at a single checkout counter!

You now face a massive layout choice for storing every shop's inventory ledger:
- **Option A (5,000 Completely Separate Locked Warehouses):** Every shop gets its own separate brick warehouse across town with its own ledger book and its own security guard. Isolation is absolute -- Shop #12's ledger can never touch Shop #488's! *However*, imagine what happens when a shopper asks *"Show me all running shoes under 2,000 taka!"* Your staff must sprint to **all 5,000 separate warehouses**, open 5,000 separate ledgers, copy down every shoe, and merge them by hand! Worse, whenever the mall introduces a new rule (like adding a *"Warranty Period"* column to every product tag), your maintenance crew has to drive to 5,000 separate buildings and edit 5,000 separate books!
- **Option B (One Giant Shared Central Ledger with Strict Shop-ID Stamps & Automated Guardrails):** All 5,000 shops record their items inside **one well-organized central warehouse ledger**, where every single line is permanently stamped with its exact **Shop Number**, and an ironclad automatic clerk refuses to hand Shop #12 any line that does not carry stamp `#12`. Now a shopper searching *"black running shoes"* gets a complete cross-shop answer in **one blink**, pays for items from 4 different shops in one clean receipt, onboarding Shop #5,001 takes two seconds, and updating the catalog format happens once in one place! And if one gigantic flagship supermarket chain later joins and pays extra for its own private wing so its massive Black Friday rush never slows small shops down, you can give *just that giant VIP* a private side warehouse while keeping the other 4,999 shops smoothly inside the shared central warehouse!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Renting a furnished apartment on monthly subscription** | **SaaS (Software as a Service)** -- cloud delivery model providing ready-to-use applications over a browser/API (e.g., Gmail, Salesforce, Shopify) with provider-managed infrastructure. |
| **One tall tower sharing roof, plumbing & crew across 500 locked flats** | **Multi-Tenant Architecture** -- a single running software instance and shared infrastructure serving multiple independent customer organizations (**tenants**) with strict logical isolation. |
| **Locked doors & flat numbers separating families** | **Tenant Isolation (`tenant_id` / `vendor_id` + Row-Level Security / RLS)** -- enforces that Tenant A can only ever read or mutate Tenant A's rows. |
| **Family #204's wedding party hogging the elevator & water** | **Noisy Neighbor Problem** -- one heavy tenant consuming disproportionate shared CPU, RAM, or disk IOPS and slowing down co-located tenants. |
| **One mis-cut master key exposing another flat** | **Security Blast Radius / Cross-Tenant Data Leakage** -- a missing `WHERE vendor_id = ?` bug or misconfigured policy exposing another tenant's records. |
| **One giant shared central ledger stamped with Shop Numbers** | **Single Shared Database (Pool Model)** -- all vendors share one database and schema, distinguished by a mandatory `vendor_id` partition/foreign key. |
| **5,000 completely separate locked brick warehouses** | **Separate Database per Vendor (Silo Model)** -- every tenant gets its own dedicated physical/logical database instance (maximum isolation, maximum ops overhead). |
| **Shared warehouse for 4,999 shops + private wing for 1 mega VIP** | **Hybrid Multi-Tenant Model (Pool + Silo)** -- standard tenants share a Pooled DB while massive or heavily regulated enterprise tenants pay for isolated Silo DBs. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Definitions & How SaaS and Multi-Tenancy Relate

- **SaaS (Software as a Service):** A cloud computing delivery model where a vendor hosts, operates, secures, patches, and scales an application in the cloud and delivers it to end-users over the internet (web browser or API) on a subscription or pay-as-you-go basis. Users never purchase servers, install patches, or manage databases.
- **Multi-Tenant Architecture:** A software architecture in which a **single shared software instance** (and often shared compute/storage tiers) serves **multiple distinct customer organizations ("tenants")**, logically isolating each tenant's data, authentication, and settings so each feels as though it has its own private app.
- **How They Are Related:** **SaaS is the business/delivery model ("how software is delivered and sold")**, whereas **Multi-Tenancy is the core engineering architecture ("how SaaS scales profitably")**. While a SaaS product *could* technically spin up a separate single-tenant server per customer, almost every scalable SaaS platform uses multi-tenancy to keep marginal hosting costs near zero and roll out updates to thousands of subscribers simultaneously.

```
              [ SaaS Web App (Single Shared Codebase & App Tier) ]
                 /                     |                     \
         (Tenant A: TechShop)   (Tenant B: FashionHub)   (Tenant C: BookMart)
                   \                   |                   /
            +-------------------------------------------------------+
            |  Data Isolation Layer (vendor_id + RLS / Silo DBs)    |
            +-------------------------------------------------------+
```

### Part 2: Advantages & Disadvantages of Multi-Tenancy

| Advantages of Multi-Tenancy | Disadvantages of Multi-Tenancy |
|---|---|
| **1. Lower Cost & High Utilization:** Pooling servers, RAM, licenses, and DBA labor across hundreds/thousands of tenants slashes infrastructure cost and subscription prices. | **1. Security & Data Leakage Risk (Blast Radius):** A single authorization flaw or omitted `WHERE tenant_id = ?` clause can accidentally expose one tenant's confidential data to another. |
| **2. Instant Global Updates & Easy Maintenance:** Deploying a security patch or new feature updates **one** codebase once, instantly protecting and upgrading every tenant. | **2. "Noisy Neighbor" Performance Contention:** A traffic spike, flash sale, or unoptimized bulk query by one tenant can exhaust shared CPU, memory, or IOPS and degrade performance for all co-located tenants. |
| **3. Rapid Onboarding & Elasticity:** Onboarding a new vendor takes milliseconds (inserting a metadata row) instead of provisioning servers and databases manually. | **3. Limited Per-Tenant Customization:** Tenants share one core codebase and release cadence, making bespoke schema edits or custom upgrade freeze windows difficult. |
| **4. Unified Monitoring & Cross-Tenant Analytics:** Aggregating platform health, fraud patterns, and usage analytics is simple from one central platform. | **4. Complex Per-Tenant Restore & Strict Compliance:** Point-in-time recovery for just *one* tenant without rolling back neighbors is tricky in a shared DB; strict banks/regulators sometimes mandate physical isolation. |

### Part 3: Database Architecture Choice for a Multi-Vendor E-Commerce Platform

In multi-tenant database design, there are three classic patterns: **Pool** (Single Shared DB, Shared Schema with `vendor_id`), **Bridge** (Single Shared DB, Separate Schemas per vendor), and **Silo** (Separate Database per vendor). The prompt asks us to decide between **Single Shared Database (Pool)** and **Separate Database per Vendor (Silo)**.

| Evaluation Criterion | Single Shared Database (Pool: `vendor_id`) | Separate Database per Vendor (Silo) |
|---|---|---|
| **Unified Marketplace Search & Multi-Vendor Cart** | **Native & Fast!** Single SQL query searches across all vendors, combines items from multiple vendors in one cart, and commits checkout atomically (**ACID**). | **Very Difficult!** Searching or checking out across 5,000 DBs requires distributed cross-DB orchestration, external search engines, and two-phase/saga transactions. |
| **Operational & Migration Overhead** | **Low:** One DB cluster to back up, patch, tune, pool connections for, and migrate (`ALTER TABLE` runs once!). | **Extreme:** Running schema migrations, connection pools, and backup monitoring across 10,000 separate databases becomes unmanageable and costly. |
| **Cost & Fast Seller Onboarding** | **Lowest cost:** Adding a new seller is just `INSERT INTO vendors (...)`. | **Highest cost:** Each new seller incurs dedicated DB memory, storage, and provisioning overhead. |
| **Data Isolation & Blast Radius** | **Logical isolation** (requires disciplined query scoping + database-enforced **Row-Level Security / RLS**). | **Physical isolation** (strongest blast-radius barrier; trivial single-vendor backup/restore). |
| **Handling Mega-Vendors (Noisy Neighbor)** | Needs composite indexing `(vendor_id, ...)`, Redis caching, read replicas, and eventually horizontal sharding. | Trivially place a massive vendor on its own larger hardware tier without affecting small sellers. |

#### Clear Recommendation & Engineering Blueprint

For a **multi-vendor e-commerce marketplace** (like Amazon or Daraz), I will choose the **Single Shared Database (Pool) Architecture** as the primary architecture -- **hardened with strict `vendor_id` scoping, PostgreSQL Row-Level Security (RLS), and composite indexing** -- with an evolutionary **Hybrid (Pool + Silo)** tier if massive enterprise vendors emerge:

1. **Core Marketplace Fit:** Shoppers browse across *all* vendors simultaneously, filter/sort globally, and pay for multi-vendor carts in a single ACID transaction (order + split vendor payouts + inventory deduction). A shared database makes these foundational e-commerce workflows fast, simple, and consistent.
2. **Operational Scalability:** Supporting 50,000+ small and medium sellers is financially and operationally viable only when they share connection pools, schema migrations, and monitoring inside a single (or sharded) database cluster.
3. **Mitigating Shared-DB Risks:**
   - **Preventing Data Leaks:** Enforce **Row-Level Security (RLS)** at the database engine level (`CREATE POLICY vendor_isolation ON orders USING (vendor_id = current_setting('app.current_vendor_id')::int);`) so even a buggy application query can never leak another vendor's rows.
   - **Preventing Noisy Neighbors:** Create composite indexes leading with `vendor_id` (e.g., `(vendor_id, created_at)`), apply API rate limiting per vendor, offload product search/reads to **Redis + Read Replicas**, and partition/shard horizontally as total traffic grows.
4. **Hybrid Upgrade Path:** If the business later signs a top-1% enterprise brand demanding contractual physical isolation or massive dedicated IOPS (or if the app is instead a **Shopify-style independent-storefront SaaS** where stores never share carts), isolate *only* those premium tenants into dedicated **Silo** databases while keeping the remaining 99% in the shared **Pool**.

### Why This Works & Why Not Other Approaches

- **Why NOT Separate Databases per Vendor for a Marketplace?** Maintaining 10,000 separate database connection pools exhausts server RAM even when 9,500 small shops are completely idle! Worse, a customer checking out with 3 items from 3 different vendors cannot use a standard local ACID transaction across 3 separate databases, risking partial payments or oversold stock.
- **Why NOT blindly dump everyone in a Single Shared DB without RLS and Rate Limits?** Relying purely on developers never forgetting `WHERE vendor_id = ?` is a ticking security time bomb -- database-enforced **RLS** plus per-tenant rate quotas close both the security gap and the Noisy Neighbor risk!

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Definitions + Relationship (2-3 marks):** Define **SaaS** and **Multi-Tenant Architecture** crisply, then state their link in 2 lines (*SaaS = cloud delivery/subscription model; Multi-Tenancy = underlying engineering pattern making SaaS scalable & economical*).
2. **Multi-Tenancy Pros & Cons (3 marks):** List **4 Advantages** (Cost efficiency, Instant updates, Fast onboarding, Analytics) and **4 Disadvantages** (Security blast radius, **Noisy Neighbor**, Limited customization, Complex single-tenant restore/compliance).
3. **Database Choice & Justification (4-5 marks):** Compare **Single Shared DB (Pool)** vs. **Separate DB per Vendor (Silo)** in a 4-row table -> give a decisive verdict (**Single Shared DB** with `vendor_id` + **RLS** for unified search/cart/ACID/ops efficiency) -> add 2 bonus lines showing seniority by mentioning **Hybrid (Pool + Silo)** for massive/regulated enterprise vendors.

### High-Yield Exam Traps
- **Three Multi-Tenant DB Models (MCQ Favorite):** **Pool** = Shared DB, Shared Schema (`tenant_id` column); **Bridge** = Shared DB, Separate Schema per tenant; **Silo** = Separate DB per tenant (highest isolation, highest cost).
- **SaaS vs. PaaS vs. IaaS:** **IaaS** = raw virtual servers/networking (AWS EC2); **PaaS** = managed runtime/platform to deploy your own code (Heroku, Cloud Run); **SaaS** = complete end-user software (Gmail, Salesforce).
- **Noisy Neighbor Term:** Always name-drop **"Noisy Neighbor"** when listing multi-tenancy disadvantages -- graders specifically scan for that exact industry term!
