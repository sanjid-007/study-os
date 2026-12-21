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
quickSummary: "1. SaaS (Software as a Service) delivers cloud-hosted software over a browser/API on subscription (e.g., Shopify, Gmail); Multi-Tenancy is the architectural pattern that lets ONE single SaaS software instance serve thousands of customers (tenants) with logical data isolation.\n2. Multi-tenancy slashes hardware/maintenance costs and enables instant global updates, but introduces Noisy Neighbor contention, larger security blast radius, and limited per-tenant customization.\n3. For a multi-vendor e-commerce marketplace (like Daraz/Amazon where shoppers search across ALL vendors), a Single Shared Database with strict vendor_id isolation + Row-Level Security (or Hybrid: Shared DB for standard vendors + Separate DB for massive enterprise tenants) is the optimal choice!"
memoryHook: "SaaS = renting a ready apartment instead of building a house; Multi-Tenancy = one apartment building sharing plumbing & roof (cheap, easy upgrades) with locked doors per family. Marketplace e-commerce needs cross-vendor search -> Single Shared DB (with vendor_id + RLS), upgrading only mega-vendors to Silo DBs."
version: 1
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

## Part 1: SaaS, Multi-Tenancy & How They Relate

### Story Analogy: Renting Apartments in One Smart Tower

Suppose 500 families want to live in Dhaka:
- **Traditional On-Premise Software** = every family buys its own plot of land, hires its own bricklayers, installs its own generator, and fixes its own roof (**expensive, slow, duplicated effort**).
- **SaaS (Software as a Service)** = renting a **fully furnished, ready-to-move-in apartment** over a monthly subscription -- the landlord handles electricity, security, elevators, and plumbing repairs while you simply walk in and live!
- **Multi-Tenant Architecture** = the **blueprint of the apartment building itself**: **one** building structure, **one** water pump, and **one** maintenance crew efficiently serve all 500 families (**tenants**), while locked doors and separate unit numbers guarantee that Family #204 can never walk into Family #309's living room (**data isolation**)!

### Definitions & Relationship

- **SaaS (Software as a Service):** A cloud delivery model where a provider hosts, operates, patches, and scales an application in the cloud and delivers it to customers over the internet via a web browser or API (e.g., Gmail, Salesforce, Shopify, Microsoft 365). Customers pay a subscription instead of buying/managing servers.
- **Multi-Tenant Architecture:** A software architecture where a **single running instance** of an application (and often shared compute/database infrastructure) serves **multiple independent customer organizations ("tenants")**, keeping each tenant's data, configurations, and access strictly segregated.
- **How They Are Related:** **SaaS is the business/delivery model ("what you sell")**, while **Multi-Tenancy is the core engineering architecture ("how SaaS scales profitably")**. Almost all modern SaaS platforms rely on multi-tenancy so they can onboard thousands of customers at near-zero marginal infrastructure cost and deploy one bug fix to everyone simultaneously.

```
              [ SaaS Web App (Single Shared Codebase & App Tier) ]
                 /                     |                     \
         (Tenant A: TechShop)   (Tenant B: FashionHub)   (Tenant C: BookMart)
                   \                   |                   /
            +-------------------------------------------------------+
            |  Isolation Layer (Tenant ID / RLS / Separate DBs)     |
            +-------------------------------------------------------+
```

---

## Part 2: Advantages & Disadvantages of Multi-Tenancy

| Advantages of Multi-Tenancy | Disadvantages of Multi-Tenancy |
|---|---|
| **1. Cost Efficiency & High Resource Utilization:** Sharing servers, RAM, and DB engines drastically lowers hardware, power, licensing, and subscription costs. | **1. Security & Data Leakage Risk (Blast Radius):** A missing `WHERE tenant_id = ?` bug or misconfiguration could expose one tenant's data to another! |
| **2. Instant, Effortless Updates & Maintenance:** Patching a security bug or shipping a new feature updates **one** codebase once and benefits all tenants immediately. | **2. "Noisy Neighbor" Problem:** If Tenant A runs a massive flash sale or heavy query, it can hog shared CPU/I/O and slow down Tenant B. |
| **3. Fast Onboarding & Elastic Scalability:** Adding a new vendor takes milliseconds (inserting a metadata row) rather than provisioning brand-new servers. | **3. Limited Per-Tenant Customization:** All tenants share the same core schema/code, limiting deep structural changes or custom upgrade schedules. |
| **4. Cross-Tenant Analytics & Economies of Scale:** Providers can easily aggregate platform-wide metrics, fraud detection models, and monitoring. | **4. Complex Backup/Restore & Compliance:** Restoring just *one* tenant to yesterday without affecting others is trickier in a shared DB; strict banks/regulators may demand dedicated infrastructure. |

---

## Part 3: Database Architecture Choice for a Multi-Vendor E-Commerce Platform

### Story Analogy: One Unified Shopping Mall Catalog vs. 5,000 Locked Warehouses

Think about how a customer shops on a **multi-vendor e-commerce marketplace** (like Amazon or Daraz):
- A shopper types *"wireless mouse"* in the search bar, adds a mouse from **Vendor A** and a notebook from **Vendor B** into **one unified cart**, checks out in **one payment**, and views cross-vendor ratings!
- If every vendor's products lived in **5,000 completely separate databases**, searching *"wireless mouse"* would require querying 5,000 separate databases at once -- a performance nightmare!

### Side-by-Side Comparison: Single Shared DB (Pool) vs. Separate DB per Vendor (Silo)

| Criterion | Single Shared Database (Pool Model: `vendor_id` column) | Separate Database per Vendor (Silo Model) |
|---|---|---|
| **Cross-Vendor Marketplace Features** | **Effortless!** Single SQL query powers unified search, shared shopping cart, global checkout, and platform analytics. | **Very hard!** Requires distributed cross-DB joins, external search indexes (Elasticsearch), and complex aggregation pipelines. |
| **Operational & Cost Overhead** | **Low:** Manage, patch, monitor, and pool connections for 1 database cluster even with 50,000 vendors. | **Very High:** Running schema migrations, backups, and connection pools across thousands of DBs becomes an operational nightmare. |
| **Data Isolation & Security** | **Logical isolation** (requires disciplined `vendor_id` scoping + PostgreSQL **Row-Level Security / RLS**). | **Physical isolation** (strongest blast-radius containment; zero chance of cross-vendor SQL leaks). |
| **Noisy Neighbor & Independent Scaling** | Needs indexing, rate limiting, read replicas, or horizontal sharding to stop mega-vendors slowing small ones. | Easy to give a huge vendor a bigger dedicated DB server or custom backup/restore window. |

### Final Architectural Recommendation & Justification

For a **multi-vendor e-commerce marketplace**, I would choose the **Single Shared Database (Pool) Architecture** as the primary foundation -- **hardened with strict `vendor_id` partitioning, Row-Level Security (RLS), and indexing** -- and evolve to a **Hybrid (Pool + Silo) Model** at massive scale:

1. **Why Single Shared Database Wins for Multi-Vendor E-Commerce:**
   - **Unified Shopper Experience:** Shoppers constantly browse, filter, compare prices, and combine orders across *multiple vendors in one transaction*. A shared relational database keeps orders, payments, inventory, and customers transactionally consistent (**ACID**).
   - **Massive Vendor Scalability:** Onboarding 10,000+ small/medium sellers requires only inserting a row in the `vendors` table rather than spinning up 10,000 database instances.
   - **Simple Schema Evolution & Analytics:** Adding a new product attribute (`warranty_months`) runs one migration instead of 10,000, and platform-wide sales/fraud analytics work natively.
2. **How We Mitigate Its Weaknesses:**
   - Enforce **Row-Level Security (RLS)** at the database engine level so application bugs cannot leak Vendor A's orders to Vendor B.
   - Use **composite indexes `(vendor_id, product_id)`**, caching (Redis), read replicas, and eventually **horizontal sharding** by `vendor_id` / region if volume outgrows one cluster.
3. **When to Upgrade to Separate Databases (Hybrid Option):**
   - If the platform is instead a **Shopify-style independent-storefront SaaS** (where stores never share carts) OR serves **enterprise/regulated vendors** paying premium tiers for strict physical isolation and custom SLAs, place those top 1% enterprise tenants in **dedicated Silo databases** while keeping the 99% standard vendors in the shared Pool!

## Written Exam Angle (Full-Marks Structure)

1. **Define SaaS** (cloud-hosted subscription software over browser/API) and **Multi-Tenancy** (single instance serving multiple isolated tenants).
2. **State their relationship in 2 lines** (SaaS = delivery model; Multi-tenancy = underlying architecture that makes SaaS cost-effective).
3. **List 4 Advantages & 4 Disadvantages** of multi-tenancy (be sure to mention **Noisy Neighbor** and **Blast Radius**!).
4. **Compare Single Shared DB vs. Separate DB per Vendor** in a clean 4-row table.
5. **Give a clear, decisive verdict** (**Single Shared DB** with `vendor_id` + RLS for a multi-vendor marketplace, explaining unified catalog/cart/cost benefits + mentioning the **Hybrid** approach for enterprise tenants).

## Exam Tips & Common MCQ Traps

- **Three Multi-Tenant DB Patterns:** (1) **Pool** = Shared DB, Shared Schema (`tenant_id` column); (2) **Bridge** = Shared DB, Separate Schemas per tenant; (3) **Silo** = Separate DB per tenant (highest isolation, highest cost).
- **SaaS vs. PaaS vs. IaaS Quick Check:** **IaaS** gives you raw VMs/networks (AWS EC2); **PaaS** gives you an app runtime/DB platform to deploy your own code (Heroku, Firebase); **SaaS** gives you the finished ready-to-use app (Gmail, Salesforce).
- **Noisy Neighbor Trap:** Always remember this exact cloud term -- it refers to one heavy tenant starving co-located tenants of shared CPU, memory, or disk IOPS.
