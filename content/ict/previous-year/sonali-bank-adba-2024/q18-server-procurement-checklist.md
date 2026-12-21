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
quickSummary: "1. Performance & Scalability: Size CPU cores/clock speed, ECC RAM, NVMe/SSD IOPS, and 10/25/40GbE NICs for peak load PLUS 3-5 year growth (spare DIMM slots, drive bays, PCIe lanes).\n2. Reliability & Manageability: Mandate ECC memory, hardware RAID, dual hot-swap PSUs/fans/drives, verified OS/hypervisor HCL compatibility, and Out-of-Band Management (iDRAC / iLO / IPMI).\n3. Space, Power, TCO & Compliance: Match form factor (Tower/1U-2U Rack/Blade), power/cooling budgets, 5-year TCO (including per-core DB licensing + 24x7x4 vendor SLA), and security standards (TPM 2.0, Secure Boot, Bangladesh Bank/PCI-DSS)."
memoryHook: "Buying a 24/7 commercial medicine truck, not a weekend car -- check P-S-R-M-T: Performance, Scalability (spare slots), Reliability (ECC + RAID + Dual PSU), Manageability (iDRAC/iLO + Rack/Power), and Total Cost & Compliance (TCO + per-core licenses + 24x7 SLA)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Tariq**, the fleet manager of a national hospital supply company, tasked with buying heavy-duty **24/7 refrigerated medicine-delivery trucks** that carry life-saving vaccines across the country day and night.

**Scene 1: Why Buying a Commercial Truck Is Nothing Like Buying a Home Car**
If Tariq buys a shiny cheap family car just because its showroom price tag looks nice, catastrophe hits in the very first week: its tiny trunk overflows during peak season, one flat tire strands urgent vaccines on the highway for eight hours, it doesn't fit inside the hospital's loading bay, and replacement parts have to be flown in from overseas next month!

**Scene 2: Tariq's Nine-Point Commercial Fleet Checklist**
Before signing a single check, Tariq inspects every truck against **nine practical real-world standards**:
1. **Real Hauling Muscle & Road Speed:** Does the engine pull peak monsoon cargo up steep hills smoothly, with ultra-fast loading doors and wide highway tires so deliveries never bottleneck?
2. **Room to Grow Over the Next 3 to 5 Years:** Are there extra cargo racks, spare hitch brackets, and stronger axles already built in so when hospital orders triple next year, Tariq upgrades parts instead of scrapping the whole truck?
3. **Backup Systems & Replace-While-Running Parts:** Does the truck carry twin independent fuel lines, self-checking cargo tallies that automatically spot and fix counting glitches, and spare wheels/cooling fans that mechanics can swap **while the engine stays running**? One minor broken part must NEVER shut down a delivery!
4. **Guaranteed Fit With Existing Docks & Dispatch Tools:** Is this exact model officially certified to connect seamlessly with the hospital's existing loading docks, cranes, and route software?
5. **Independent Remote Cockpit Dashboard:** Even if the main driver's screen freezes completely in the middle of the night, can headquarters dial into a dedicated backup panel to check engine temperature, unlock the hood, or restart the engine from fifty miles away?
6. **Physical Garage Shape & Space:** Measure the depot first! Should you buy a standalone tall van (for a tiny village clinic), slim stackable flatbeds (for a standard multi-shelf city garage), or ultra-dense modular pods (for a massive central hub)?
7. **Fuel Consumption & Heat Exhaust:** How much fuel does it burn every hour, and how much heat does its engine pump into the garage? Overloading your depot's backup generator or air conditioning shuts down EVERY truck in the building!
8. **True 5-Year Lifetime Cost & Rapid Roadside Rescue:** Never judge by showroom sticker price alone! Add upfront purchase price + 5 years of fuel + **road taxes charged per engine cylinder** + a guaranteed **24/7 four-hour roadside replacement contract** backed by local spare parts!
9. **Factory Anti-Tamper Locks & Government Safety Approval:** Does the ignition verify genuine tamper-proof engine controls at startup, and does it pass all national health and banking safety regulations?

Only when a truck clears ALL nine checks does Tariq sign the purchase order!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Hauling muscle, self-checking manifests, fast loading ramps & wide lanes** | **Workload Sizing & Performance** -- CPU cores/clock speed, **ECC RAM**, high-IOPS **NVMe/SSD** storage, and `10/25/40 GbE` NICs. |
| **Extra cargo racks & spare brackets for 3--5 year growth** | **Scalability & Expandability** -- Empty RAM DIMM slots, unused drive bays, open PCIe Gen4/Gen5 lanes, and second CPU socket headroom. |
| **Twin fuel lines & swap-while-running parts** | **Reliability & Hardware Redundancy** -- **ECC RAM**, hardware **RAID** controller (with BBU), **Dual Hot-Swap PSUs**, hot-swap drives & fans. |
| **Certified fit with existing docks & dispatch software** | **Hardware Compatibility List (HCL)** -- Official certification for target OS/hypervisors (Linux, Windows Server, VMware ESXi, KVM) and existing SAN/switches. |
| **Independent remote cockpit panel working even when main screen freezes** | **Out-of-Band Management (OOBM)** -- Dedicated management processor (**Dell iDRAC**, **HPE iLO**, **Lenovo XClarity**, **IPMI**) for remote power, console, and health alerts. |
| **Standalone van vs. stackable flatbeds vs. dense pods** | **Physical Form Factor** -- **Tower** (branch), **Rack-Mount (`1U / 2U / 4U`)** (standard data center), or **Blade / Modular** (ultra-high density). |
| **Hourly fuel burn & garage air-conditioning load** | **Power & Cooling Efficiency** -- Rated Watts, **80 PLUS Platinum/Titanium** PSU rating, thermal **BTU/hr** output, UPS & CRAC headroom. |
| **5-year total bill + per-cylinder road tax + 4-hour roadside rescue** | **TCO (Total Cost of Ownership) & Vendor SLA** -- CAPEX + 5-year OPEX + **Per-Core DB Software Licensing** + **24x7x4-hour NBD/on-site warranty**. |
| **Factory anti-tamper ignition lock & national safety compliance** | **Hardware Security & Regulatory Compliance** -- **TPM 2.0**, UEFI **Secure Boot**, signed firmware, **Bangladesh Bank ICT Guidelines**, **PCI-DSS**, **ISO 27001**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Nine-Point Enterprise Server Procurement Checklist

| # | Evaluation Factor | Exact Technical Specifications a DBA / Engineer Must Verify |
|---|---|---|
| **1** | **Workload & Performance Sizing** | Match workload profile: OLTP databases demand **high single-thread clock speed**, large **ECC RAM** (for buffer pools), high random **IOPS (NVMe / Enterprise SSD)**, and `10/25/40 GbE` or Fibre Channel HBA throughput; archival nodes prioritize capacity. |
| **2** | **Scalability (3--5 Year Headroom)** | Verify unfilled **RAM DIMM channels**, spare **2.5"/3.5" drive bays**, available **PCIe slots**, and dual-socket upgrade paths so growth does not trigger premature forklift replacement. |
| **3** | **Reliability & Redundancy** | Mandate **ECC (Error-Correcting Code) RAM** (fixes silent 1-bit memory corruption automatically), enterprise hardware **RAID** (e.g., RAID 10 for DBs) with battery/flash write cache, **Dual Hot-Swap PSUs** on separate power feeds (A+B), and redundant hot-swap fans/disks. |
| **4** | **OS, Hypervisor & Ecosystem Compatibility** | Cross-check the vendor's **HCL** for Red Hat Enterprise Linux, Windows Server, VMware ESXi, Proxmox/KVM, plus SAN/NAS fabric and backup appliance drivers. |
| **5** | **Out-of-Band Management (OOBM)** | Require **Dell iDRAC Enterprise**, **HPE iLO Advanced**, or **IPMI/Redfish** on an isolated management VLAN so admins can power-cycle hung hosts, mount OS ISOs remotely, and receive SNMP/email hardware failure alerts. |
| **6** | **Form Factor & Rack Density** | Choose **Tower** (small remote branch, no rack), **Rack-Mount (`1U` compute / `2U` storage+DB / `4U` heavy)** (standard 19-inch data center racks), or **Blade** (extreme density with shared power/cooling chassis). |
| **7** | **Power & Thermal Efficiency** | Check maximum/idle wattage, **80 PLUS Platinum/Titanium** PSU efficiency (92--96%), airflow direction (front-to-back for hot-aisle/cold-aisle containment), and BTU/hr fit within existing **UPS / Generator / CRAC** capacity. |
| **8** | **Total Cost of Ownership (TCO) & Vendor SLA** | Calculate 5-year **TCO = Hardware CAPEX + OS/DB Licenses + 5-yr Electricity/Cooling + Support Renewals**. Require **24x7x4-hour mission-critical on-site SLA** and verified in-country spare-parts depots. |
| **9** | **Security & Compliance** | Verify **TPM 2.0** chip, **UEFI Secure Boot**, silicon root-of-trust, cryptographically signed firmware, physical bezel locks, and alignment with **Bangladesh Bank ICT Guidelines**, **PCI-DSS**, and **ISO/IEC 27001**. |

---

### B. Real-World DBA Walkthrough: The Hidden "Per-Core Database Licensing" Trap!

Suppose a bank needs a database server capable of handling `64,000` transactions per minute, and two vendors submit bids:

| Specification | Bid A (Cheap Many-Core CPU) | Bid B (Faster Fewer-Core CPU) |
|---|---|---|
| **CPU Configuration** | `32 cores` @ `2.1 GHz` | `16 cores` @ `3.6 GHz` |
| **Hardware Price (CAPEX)** | `12,000 USD` (looks cheaper!) | `15,000 USD` (`3,000 USD` higher) |
| **Enterprise DB License** (e.g., `2,000 USD` per core) | $32 \times 2{,}000 = \mathbf{64{,}000\text{ USD}}$ | $16 \times 2{,}000 = \mathbf{32{,}000\text{ USD}}$ |
| **Total Day-1 Cost (Hardware + DB License)** | **`76,000 USD`** | **`47,000 USD`** (**Saves `29,000 USD`!**) |

**Key Lesson:** Buying hardware with twice as many slower cores to save `3,000 USD` on hardware **blows up your total TCO by `29,000 USD`** because Oracle and Microsoft SQL Server charge per CPU core -- AND databases often run *faster* on fewer high-clock-speed cores!

---

### C. Quick Form-Factor Decision Matrix

| Form Factor | Physical Footprint | Strengths | Best Fit |
|---|---|---|---|
| **Tower Server** | Standalone desktop-like case | Quiet, no rack needed, cheap entry | Small branch office (1--2 servers) |
| **Rack Server (`1U/2U/4U`)** | Standard 19-inch rack cabinets | Modular, flexible storage/PCIe, easy cabling | **Most enterprise & banking data centers** |
| **Blade Server** | Ultra-thin slides inside shared chassis | Highest density, shared power/networking | Massive hyperscale or large virtualization clusters |

---

### D. Why This Works & Why Not Other Approaches

- **Why NOT buy high-end desktop/gaming PCs as cheap "servers"?**
  Consumer desktops lack **ECC RAM** (a single cosmic-ray bit flip silently corrupts a bank balance in memory!), have only **1 non-redundant power supply**, lack **hot-swap drives/fans**, have no **iDRAC/iLO** remote management (forcing a 2:00 AM physical drive to the data center to press a reset button!), and use consumer SSDs that wear out rapidly under 24/7 database WAL writes.
- **Why NOT evaluate servers on upfront purchase price alone?**
  Over a 5-year server lifespan, **electricity + cooling + software licenses + downtime losses** routinely exceed the original hardware purchase price by `3x to 5x`. Evaluating full **5-year TCO** prevents "cheap-to-buy, ruinous-to-run" mistakes.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Use the `P-S-R-M-T` Memory Structure** expanded into **8--9 crisp bulleted factors**:
   - Workload & Performance Sizing (CPU, ECC RAM, NVMe IOPS, NIC)
   - Scalability & Future Expansion (3--5 years)
   - Reliability & Hardware Redundancy (ECC, RAID, Dual Hot-Swap PSU/Fans)
   - OS/Hypervisor Compatibility (HCL)
   - Out-of-Band Management (iDRAC / iLO / IPMI)
   - Form Factor (Tower / 1U-2U Rack / Blade) & Power/Cooling Efficiency (80 PLUS, BTU, UPS)
   - Total Cost of Ownership (TCO + Per-Core Licensing) & 24x7 Vendor SLA Warranty
   - Security & Compliance (TPM 2.0, Secure Boot, Bangladesh Bank / PCI-DSS)
2. **Add a 2-line DBA Tip:** Highlight **per-core database licensing** and **ECC RAM + RAID 10** for database servers.

### Common Exam Traps to Avoid
- **Forgetting ECC RAM:** In a database administrator exam, failing to specify **ECC (Error-Correcting Code) RAM** misses one of the #1 hardware differentiators between a real server and a regular PC.
- **Ignoring Out-of-Band Management:** Always mention **iDRAC / iLO / IPMI** -- remote hardware control when the OS hangs is essential in enterprise data centers.
- **Confusing Purchase Price with TCO:** Explicitly distinguish **CAPEX** (upfront server purchase) from **OPEX + Licensing** (5-year electricity, cooling, vendor support, and per-core DB licenses).
