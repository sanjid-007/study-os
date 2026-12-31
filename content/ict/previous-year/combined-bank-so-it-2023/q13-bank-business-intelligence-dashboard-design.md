---
id: cb-so-it-2023-q13
title: Developing a Bank Business Intelligence (BI) Dashboard -- Tools, Techniques & Data Aggregation
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: Database Management Systems
topic: Business Intelligence (BI), ETL Pipelines & Banking KPIs
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 13
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Bank BI Dashboard turns scattered operational data into live visual KPIs (deposits, loan defaults/NPL, ATM uptime, branch growth) for fast executive decision-making.\n2. Data is captured from Core Banking, CRM, ATM/POS, Risk, and Market systems, cleaned and combined via Batch ETL (NiFi/Talend/SSIS) or Real-Time Streaming (Kafka), stored in a Data Warehouse using Star/Snowflake dimensional modeling, and visualized via Power BI, Tableau, or Qlik Sense.\n3. Production dashboards require Drill-Down analytics, Role-Based Access Control (RBAC), data masking, automated refreshes, and user feedback."
memoryHook: "Car dashboard for the Bank CEO: sensors (CBS/ATM/CRM) -> wiring & filter (ETL/Kafka) -> central engine computer (Data Warehouse) -> clear gauges on the windshield (Power BI/Tableau)."
tags:
  - business-intelligence
  - bi-dashboard
  - etl
  - data-warehouse
  - power-bi
  - tableau
  - banking-ict
  - combined-bank
  - written
---

## Problem Statement

Discuss different **tools and techniques** to develop a **Business Intelligence (BI) Dashboard** for a bank. How can **data be captured and aggregated from various sources** within the bank to monitor business performance?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine flying a modern passenger airplane without a cockpit instrument panel! Imagine if the pilot had to call the left engine room by radio to ask its temperature, open a paper binder to calculate fuel left, and text the airport tower to check altitude. By the time the pilot put all those numbers together, the plane would be in serious danger!

Instead, an airplane has **one crystal-clear cockpit dashboard**:
- Tiny **sensors** all over the plane (engines, fuel tanks, wings, radar) constantly collect raw readings.
- Neat **wiring harnesses and filters** translate all those messy signals into clean, matching units (liters, knots, degrees) and bring them to one central onboard brain.
- On the **cockpit glass screen**, the pilot sees just the vital gauges at a glance — speed, altitude, fuel, warnings — and can tap any warning light to zoom into the exact wing or engine causing trouble!

Running a bank with 200 branches, 500 ATMs, a mobile app, and thousands of loans works the **exact same way**:
- The Managing Director cannot read 50 separate spreadsheets every morning to see whether deposits are growing, which branches have overdue loans, or which ATMs are out of cash!
- So the bank builds a **Management Cockpit Screen** that automatically collects data from every branch counter, ATM, loan desk, and mobile app, cleans and combines it into one trustworthy central store, and turns it into clean charts and warning lights — while making sure a Dhaka branch manager only sees Dhaka's numbers and never secretly peeks at Chittagong's private customer records!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Sensors in engines, wings, and fuel tanks** | **Heterogeneous Bank Data Sources** -- Core Banking System (CBS), ATM/POS switches, CRM, Loan/Risk systems, Treasury/Market feeds. |
| **Wiring harnesses cleaning & matching units** | **ETL / ELT & Streaming Ingestion (NiFi, SSIS, Talend, Apache Kafka)** -- Extracts, cleans, deduplicates, and integrates raw multi-source data. |
| **Central onboard brain organizing metrics** | **Enterprise Data Warehouse + Dimensional Modeling (Star/Snowflake Schema)** -- Unified analytical store optimized for fast aggregation. |
| **Vital gauges (fuel, speed, altitude)** | **Banking KPIs (Key Performance Indicators)** -- CASA deposit growth, NPL (Non-Performing Loan) ratio, Net Interest Margin, ATM uptime. |
| **Cockpit glass screen & tapping to zoom in** | **BI Visualization Tools (Power BI, Tableau, Qlik) + Drill-Down** -- Interactive charts letting users click from national total -> region -> branch -> account. |
| **Branch manager seeing only their own branch** | **RBAC (Role-Based Access Control) & Row-Level Security** -- Enforces strict banking privacy and regulatory compliance. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### End-to-End Bank BI Capture, Aggregation & Visualization Pipeline

```text
  [ DATA SOURCES ]            [ CAPTURE & AGGREGATION ]         [ STORAGE & MODEL ]       [ BI DASHBOARD LAYER ]
  +-----------------+
  | Core Banking    |---\     Batch ETL (Nightly/Hourly):       +-----------------+      +-----------------------+
  | (Deposits/Loans)|    |    - Apache NiFi / SSIS / Talend     | Enterprise Data |      | Power BI / Tableau /  |
  +-----------------+    |                                      | Warehouse       |      | Qlik Sense / Superset |
  | ATM/POS/Mobile  |----+--> Cleanse, Deduplicate, Join -----> | (Star/Snowflake | ---> | - Executive KPIs      |
  +-----------------+    |    Standardize Currency/Dates        |  Fact & Dim     |      | - Branch Drill-Down   |
  | CRM & Support   |    |                                      |  Tables / OLAP) |      | - Real-Time Alerts    |
  +-----------------+    |    Real-Time Streaming (CDC):        +-----------------+      | - RBAC & Mobile View  |
  | Risk / Market   |---/     - Apache Kafka / Debezium                                  +-----------------------+
  +-----------------+
```

### Part 1: How Data Is Captured and Aggregated From Multiple Bank Sources

1. **Identify Core Banking Data Sources:**
   - **Core Banking System (CBS):** Account balances, deposits, fund transfers, interest accruals, loan schedules.
   - **Digital Channels & Payment Switches:** Mobile banking app events, Internet banking logs, ATM/POS/NPSB/RTGS transaction switches.
   - **CRM Systems:** Customer onboarding, complaints, cross-selling campaigns, customer demographics.
   - **Credit & Risk Management Systems:** Credit scores, collateral values, overdue/NPL classifications.
   - **External / Treasury Feeds:** Central bank policy rates, FX exchange rates, inflation/market benchmarks.

2. **Data Capture Mechanisms (Batch + Real-Time):**
   - **Batch Extraction (Scheduled ETL/ELT):** Tools like **Microsoft SSIS**, **Talend**, **Informatica**, or **Apache NiFi** pull nightly/hourly snapshots via database connectors or REST APIs.
   - **Real-Time Streaming & Change Data Capture (CDC):** Tools like **Apache Kafka**, **Debezium**, or **Amazon Kinesis** stream live events (e.g., ATM cash-low alerts or instant fraud spikes) within seconds.

3. **Data Cleaning, Transformation & Aggregation:**
   - **Data Quality Checks:** Remove duplicate customer records, resolve missing fields, standardize date/currency formats (e.g., BDT conversion), and reconcile totals against the General Ledger (GL).
   - **Aggregation & Dimensional Modeling:** Load cleaned records into an **Enterprise Data Warehouse** (e.g., **Oracle Exadata**, **Snowflake**, **Google BigQuery**, **PostgreSQL/SQL Server**) structured as a **Star Schema**:
     - *Fact Tables:* Quantitative metrics (`Fact_Transactions`, `Fact_LoanBalances`).
     - *Dimension Tables:* Business context (`Dim_Branch`, `Dim_Date`, `Dim_Customer`, `Dim_Product`).
   - Pre-aggregated summary tables and OLAP cubes ensure executive queries return in seconds instead of scanning billions of raw rows.

### Part 2: Tools and Techniques to Develop the Bank BI Dashboard

| Development Phase | Key Techniques | Popular Industry Tools |
|---|---|---|
| **1. KPI & Requirement Design** | Align visuals with decision goals: CASA growth, Loan-to-Deposit Ratio (LDR), NPL %, Cost-to-Income Ratio, Channel Uptime | Workshops with Executive, Treasury, Retail & Risk heads |
| **2. ETL & Streaming Integration** | Incremental loads, CDC streaming, automated reconciliation | Apache NiFi, SSIS, Talend, Informatica, Apache Kafka, dbt |
| **3. Data Warehousing & Modeling** | Star/Snowflake Schema, Semantic Layer, Partitioning/Indexing | Snowflake, BigQuery, Redshift, Oracle Exadata, SQL Server |
| **4. Visualization & UX Design** | Clean executive KPI cards, trend lines, heatmaps, **Drill-Down** (Bank -> Zone -> Branch), **Slice-and-Dice** filters, mobile responsiveness | **Microsoft Power BI**, **Tableau**, **Qlik Sense**, **Apache Superset**, Looker |
| **5. Security & Governance** | **RBAC** & **Row-Level Security (RLS)**, PII masking, encryption, audit logging, Bangladesh Bank / GDPR compliance | Active Directory / SSO, Vault / KMS, BI Governance Policies |
| **6. Performance & Adoption** | Query caching, scheduled refreshes, automated anomaly alerts, staff training, and continuous feedback loops | BI monitoring logs, automated alert webhooks/email |

### Why This Works & Why Not

- **Why combine Batch ETL + Real-Time Streaming?** Month-end profitability reports are best aggregated cleanly via nightly Batch ETL (reconciled with General Ledger), whereas ATM cash-outage or cyber-fraud monitoring requires second-by-second Kafka streaming!
- **Why NOT point Power BI / Tableau directly at the live Core Banking Database?** Direct ad-hoc BI queries on the live CBS cause heavy table locks and slow down real customer transactions — AND raw normalized CBS tables are messy, uncleaned, and fragmented across separate systems.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **End-to-End Pipeline Diagram (1.5 marks):** Draw `Bank Sources -> ETL/Kafka -> Data Warehouse (Star Schema) -> BI Dashboard`.
2. **Data Capture & Aggregation Strategy (4 marks):** List 4–5 concrete bank sources (CBS, ATM/Mobile, CRM, Risk, External), explain Batch ETL + Real-Time Streaming (Kafka/CDC), cleansing/GL reconciliation, and Star Schema aggregation.
3. **Tools & Development Techniques (4.5 marks):** Cover KPI definition (name real banking KPIs like NPL ratio & CASA!), BI tools (Power BI, Tableau, Qlik), Visualization techniques (Drill-down, filters, mobile view), Security (RBAC/RLS, PII masking), and Adoption (training & feedback loop).

### Common Exam Traps
- **Trap 1:** Jumping straight to "Install Tableau/Power BI" without explaining **how data is captured, cleaned, and aggregated** — that ignores half the question!
- **Trap 2:** Listing generic KPIs ("website clicks") instead of real **banking KPIs** (NPL ratio, deposit growth, loan disbursement, ATM uptime, transaction success rate).
- **Trap 3:** Forgetting **Security & Row-Level Access Control (RBAC)** — in a bank exam, mentioning that branch managers must only see authorized branch data and masked PII earns big examiner credit!
