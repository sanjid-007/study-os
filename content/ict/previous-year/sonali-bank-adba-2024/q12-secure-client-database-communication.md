---
id: sb-adba-2024-q12
title: Securing Communication Between a Client Application and a Database Server
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Database Security, Transport Encryption & Access Control
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "1. Lock the Tunnel: Enforce TLS 1.3 (preferably Mutual TLS / mTLS) over a private VLAN/firewall so only the authorized App Server IP can even reach the DB port.\n2. Lock Identity & Queries: Use strong least-privilege DB accounts (never 'sa'/'root'), store credentials in a secret vault (never hardcoded), and mandate Parameterized Queries / Prepared Statements to kill SQL Injection.\n3. Lock Data & Watch Logs: Apply AES-256 encryption at rest (TDE), data masking, timely security patching, and real-time DB Activity Monitoring / SIEM audit logs."
memoryHook: "Secure App-to-DB links like an armored bank van: private road only (Firewall/VLAN), locked steel tunnel (TLS 1.3/mTLS), strict ID badge with minimum keys (Least Privilege + Vault), tamper-proof order forms (Parameterized Queries), and 24/7 dashcam logs (SIEM/DAM)."
version: 1
tags:
  - cybersecurity
  - database-security
  - tls
  - sql-injection
  - least-privilege
  - sonali-bank
  - written
---

## Problem Statement

How do you ensure **secure communication between a client application and a database server**?

## Story Analogy: The Armored Cash Van to the Vault

Think of your **Client / Application Server** sending requests to your **Database Server** like an armored van carrying cash to a bank's underground vault:
1. **Private Road (Network Isolation):** Do not let public street traffic near the vault entrance -- build a fenced private subnet (**VLAN + Firewall**) where *only* the authorized application server IP can knock on the database port.
2. **Armored Envelope (TLS 1.3 / mTLS):** Seal every query and response inside encrypted **TLS 1.3** so nobody wiretapping the network can read or alter account balances.
3. **Strict ID Badge & Minimum Keys (Auth & Least Privilege):** Check the van's certificate (**mTLS**) and give the app account *only* the exact permissions it needs (`SELECT/INSERT` on specific tables -- never full DBA `root/sa` power!).
4. **Tamper-Proof Order Slip (Parameterized Queries):** Separate the SQL template from user input so a sneaky customer cannot slip a hidden command (`' OR 1=1 --`) onto the order slip (**SQL Injection**).
5. **CCTV & Sealed Vault (Audit Logs & TDE):** Encrypt stored disk files (**AES-256 / TDE**), mask sensitive PII in non-prod environments, patch regularly, and stream every query log to **SIEM**.

## 8 Core Controls for App-to-Database Security

| # | Control Layer | Technical Implementation | Threat Neutralized |
|---|---|---|---|
| **1** | **Transport Encryption** | Enforce **TLS 1.3** (disable SSLv3, TLS 1.0/1.1) and verify CA certificates (**mTLS** for mutual authentication) | Wiretapping, eavesdropping, and Man-in-the-Middle (MITM) tampering |
| **2** | **Network Segmentation & Firewalls** | Place DB inside a **private internal subnet** (never public internet / DMZ); firewall allow-list only the specific App Server IP and DB port (`5432`, `1433`, `1521`) | Direct internet scans, brute-force attacks, lateral movement |
| **3** | **Strong Auth & Secret Management** | Use strong service credentials or certificate/IAM auth stored in a **Secret Vault / HSM** (never hardcoded in source code) | Credential leaks from Git repos or config files |
| **4** | **Parameterized Queries (Prepared Statements)** | Bind all user inputs as typed parameters rather than string-concatenating raw SQL | **SQL Injection (SQLi)** |
| **5** | **Least-Privilege RBAC** | Grant the app DB user strictly minimal privileges on required schemas/views; prohibit running apps as `root` / `sysadmin` / `DBA` | Blast radius if the app server is compromised |
| **6** | **Encryption at Rest & Data Masking** | Enable **TDE (Transparent Data Encryption, AES-256)** on data files/backups + dynamic data masking / tokenization for PII/PAN | Physical disk theft or unauthorized DBA snooping |
| **7** | **Patching & Hardening** | Keep DBMS engine, OS, and database drivers updated; disable unused DB features (`xp_cmdshell`, default accounts, sample DBs) | Known CVE exploitation |
| **8** | **Database Activity Monitoring (DAM) & SIEM** | Log logins, failed attempts, privilege escalations, and bulk exports into an immutable **SIEM** with real-time alerting | Insider threats, silent data exfiltration, compliance audit gaps |

## Written Exam Angle & Common MCQ Traps

- **Classic MCQ Trap (Transport vs. Storage Encryption):** **TLS/SSL** encrypts data **in transit** between client app and DB server, while **TDE / AES-256** encrypts data **at rest** on disk. Mentioning both shows deep DBA rigor.
- **SQL Injection Defense:** Remember **Parameterized Queries / Prepared Statements** are the #1 primary defense against SQL Injection (WAF is secondary defense-in-depth).
- **Zero Public DB Rule:** Never place a database server inside the public **DMZ** -- only behind an inner firewall in the restricted internal tier.
