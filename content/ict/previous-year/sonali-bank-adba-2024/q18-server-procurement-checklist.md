---
id: sb-adba-2024-q18
title: Key Factors to Check Before Purchasing Enterprise Servers
track: ict
trackLabel: ICT & Computer
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: Server Procurement, Sizing, Redundancy & TCO
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 18
hasErrata: false
inMistakeVault: false
quickSummary: "1. Performance & Scalability: Size CPU cores, ECC RAM, NVMe/SSD IOPS, and NIC speed for current load PLUS 3-5 year expansion (extra DIMM slots, drive bays, PCIe lanes).\n2. Reliability & Manageability: Require Dual Redundant PSUs, hardware RAID, ECC memory, hot-swap drives/fans, and Out-of-Band Management (iDRAC / iLO / IPMI).\n3. Space, Power, TCO & Support: Check Rack form factor (1U/2U/Blade), power/cooling watts, OS/virtualization compatibility, 24/7 NBD vendor SLA warranty, and banking compliance (TPM 2.0, Secure Boot, BB/PCI-DSS)."
memoryHook: "Buy servers using the 'P-S-R-M-T' checklist: Performance (CPU/RAM/IOPS), Scalability (spare slots), Reliability (ECC + RAID + Dual PSU), Manageability (iLO/iDRAC + Rack/Power), and Total Cost & SLA (TCO + Vendor Support + Compliance)."
version: 1
tags:
  - infrastructure
  - server-procurement
  - hardware-sizing
  - tco
  - sonali-bank
  - written
---

## Problem Statement

What key factors should be checked **before buying servers** for an enterprise or banking data center?

## Story Analogy: Buying a Fleet of Commercial Delivery Trucks

Buying a bank server is nothing like buying a home gaming PC -- it is like buying a **24/7 commercial delivery truck** that can never stall on a highway:
- You check **engine muscle (CPU/RAM/NVMe)** so it carries heavy loads without choking.
- You check **spare capacity (Scalability)** so you can haul 3x more cargo next year without throwing the truck away.
- You check **backup wheels & brakes (Redundancy)** so one flat tire (failed disk or power supply) never stops the truck.
- You check **remote GPS diagnostics (iDRAC/iLO)**, **garage clearance & fuel cost (Rack U, cooling, TCO)**, and a **24/7 roadside rescue warranty (Vendor SLA)**.

## 9 Essential Factors to Check Before Buying Servers

| # | Check Factor | What an IT/DBA Engineer Must Verify |
|---|---|---|
| **1** | **Workload & Performance** | CPU architecture/core count, **ECC RAM** capacity, storage type & IOPS (**NVMe/SSD** for databases vs. HDD for archives), and network throughput (`10/25/40 GbE` NICs). |
| **2** | **Scalability & Future Growth** | Empty RAM DIMM slots, spare drive bays, extra PCIe lanes, and CPU socket headroom to handle 3-5 years of user/data growth. |
| **3** | **Reliability & Hardware Redundancy** | **ECC (Error-Correcting Code) RAM**, hardware **RAID** controller (e.g., RAID 10 for DBs), **dual hot-swappable power supplies (PSU)**, and hot-swap cooling fans/drives. |
| **4** | **Hardware & Software Compatibility** | Verified Hardware Compatibility List (**HCL**) support for target OS/hypervisors (Linux, Windows Server, VMware ESXi, KVM) and existing SAN/network switches. |
| **5** | **Out-of-Band Management (OOBM)** | Built-in remote hardware management (**Dell iDRAC**, **HPE iLO**, **IPMI**) to reboot, mount ISOs, and monitor temperatures even when the OS hangs. |
| **6** | **Form Factor & Physical Space** | Choose **Tower** (small branch), **Rack-Mount (`1U / 2U / 4U`)** (standard data center), or **Blade** (high-density) matching existing rack depth and airflow. |
| **7** | **Power & Cooling Efficiency** | Check rated wattage, **80 PLUS Platinum/Titanium** PSU efficiency, BTU heat output, and compatibility with existing UPS/CRAC cooling capacity. |
| **8** | **Total Cost of Ownership (TCO) & SLA** | Evaluate upfront hardware + OS/DB **per-core licensing** + 5-year power/cooling + **24x7x4-hour vendor warranty/SLA** and local spare-part availability. |
| **9** | **Security & Regulatory Compliance** | Hardware **TPM 2.0**, UEFI **Secure Boot**, signed firmware updates, and compliance with **Bangladesh Bank ICT Guidelines**, **PCI-DSS**, and **ISO 27001**. |

## Exam Tips & Common Traps

- **Hidden Cost Trap (Per-Core Licensing):** For database servers (Oracle, MS SQL Server), buying more slow CPU cores can **double software licensing costs** -- DBAs often prefer fewer, higher-clock-speed cores!
- **Must-Drop Banking Hardware Buzzwords:** Mentioning **ECC RAM**, **Dual Hot-Swap PSU**, **iDRAC / iLO (Out-of-Band Management)**, and **TCO (CAPEX + OPEX + Licenses)** immediately signals production experience.
