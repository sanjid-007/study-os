---
id: cb-ame-2024-q9
title: Bank Full Data Center-to-Cloud Migration Strategy & Implementation Plan
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: cloud-computing
subjectLabel: Cloud Computing
topic: Enterprise Cloud Migration Roadmap & Governance
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 9
sourcePage: Compact IT p.308-309
hasErrata: false
inMistakeVault: false
memoryHook: "Follow the 7-phase enterprise cloud migration sequence: Assess & 6R Triage -> Provider & Hybrid Model -> Landing Zone & Security -> Pilot & Wave Migration -> Compliance Audit -> Staff Training -> FinOps & DR Operations."
version: 1
tags:
  - cloud-computing
  - migration
  - data-center
  - banking-ict
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Your bank wants to transform its full on-premises data center into a cloud infrastructure. Sketch a comprehensive migration strategy and implementation plan.

## 7-Phase Cloud Transformation Roadmap

| Phase | Core Deliverables & Actions |
|---|---|
| **1. Assessment & Workload Discovery** | Inventory all servers, databases, network dependencies, licenses, and RPO/RTO targets. Classify each app using the **6R Strategy** (*Rehost, Replatform, Refactor, Repurchase, Retire, Retain*). |
| **2. Cloud Provider & Model Selection** | Evaluate tier-1 providers (AWS, Azure, GCP) or sovereign/private banking cloud on SLA uptime, data residency, latency, TCO, and exit portability. Select **Hybrid / Private Cloud** where core banking data residency mandates apply. |
| **3. Landing Zone & Network Architecture** | Design VPC/VNet segmentation, encrypted site-to-site VPN or dedicated interconnect (Direct Connect/ExpressRoute), IAM least-privilege roles, KMS/HSM key custody, and multi-AZ high availability. |
| **4. Security & Regulatory Compliance** | Enforce encryption in transit (TLS 1.3) and at rest (AES-256), SIEM/SOC integration, and banking compliance (**PCI-DSS**, **ISO 27001**, **Bangladesh Bank ICT Security Guidelines** -- note: healthcare laws like HIPAA do not apply to banking). |
| **5. Pilot & Phased Wave Migration** | Migrate low-risk non-production/stateless workloads first to validate runbooks; then migrate stateful databases via continuous replication (CDC) with strict cutover windows, smoke tests, and rollback plans. |
| **6. Training & Change Management** | Upskill infrastructure engineers on IaC (Terraform), cloud security, and SRE incident response; align business stakeholders on new operational workflows. |
| **7. FinOps Monitoring & Post-Migration Ops** | Enable centralized observability (metrics, logs, traces), auto-scaling policies, automated backups/DR drills, cost-allocation tagging, and continuous security posture management (CSPM). |
