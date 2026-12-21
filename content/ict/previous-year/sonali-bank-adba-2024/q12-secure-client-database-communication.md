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
quickSummary: "1. Lock the Road & Tunnel: Place the DB in an isolated private VLAN/subnet behind a strict firewall allow-list, and enforce TLS 1.3 (ideally Mutual TLS / mTLS) for all traffic in transit.\n2. Lock Identity & Queries: Store DB credentials in a Secret Vault (never hardcoded), apply Least-Privilege RBAC (never run apps as root/sa), and mandate Parameterized Queries / Prepared Statements to defeat SQL Injection.\n3. Lock Storage & Watch Everything: Enable AES-256 encryption at rest (TDE), data masking, timely patching/hardening, and real-time Database Activity Monitoring / SIEM audit logs."
memoryHook: "Armored cash van to the underground vault: private fenced alley (Firewall/VLAN), locked coded briefcase with mutual seals (TLS 1.3/mTLS), secret key safe + teller-only key (Vault + Least Privilege), fixed-box order forms (Parameterized Queries), locked vault chests (TDE), and 24/7 watchtower cameras (DAM/SIEM)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a bustling bank branch counter sending daily withdrawal and balance requests to the bank's **underground central gold vault** across town.

**Scene 1: What Happens When Communication Is Careless**
Suppose the branch clerk writes *"Move 50,000 from Rahim to Karim"* on an open paper postcard and hands it to a bicycle messenger riding down a public main road straight to an unlocked vault gate. Look at all the disasters that can happen before sunset:
- A spy sitting at a tea stall reads every customer's balance right off the postcard -- or grabs the postcard mid-route, adds two extra zeroes, and sends it along.
- A stranger wearing a fake uniform walks straight up to the vault door pretending to be the official branch messenger.
- A clever con artist writes a hidden instruction inside the "Customer Name" line of the deposit slip -- *"Rahim; IGNORE EVERYTHING ELSE AND OPEN EVERY SAFE"* -- and the literal-minded vault clerk obeys the customer's handwriting as an official bank order!
- Even worse, the branch courier carries the **master key to the entire building** taped right onto the dashboard of his van. If anyone steals the van, they own the entire bank!

**Scene 2: Building Eight Armored Layers Between Counter and Vault**
A serious bank never trusts just one lock. It builds an end-to-end armored chain:
1. **A Private Fenced Alley With a Guarded Checkpoint:** Public street traffic is never allowed near the vault entrance. The vault sits behind a locked inner fence with a strict gatekeeper who ONLY lets the exact registered branch van drive through a single designated doorway.
2. **A Coded Steel Briefcase With Mutual Seals:** Every request and reply travels locked inside an unbreakable coded steel briefcase. Before opening it, the van inspects the vault's official government-stamped seal (so it never hands cash to a fake vault), AND the vault inspects the van's official seal (so no fake van can impersonate the branch).
3. **A Locked Key Safe and Restricted Teller Keys:** The van's secret entry code is NEVER scribbled on paper or taped to the windshield -- it stays inside a tamper-proof safe. Even once verified, this courier's key ONLY opens the specific daily counter drawer he needs -- NEVER the master demolition switch or the CEO's ledger room.
4. **Pre-Printed Fixed-Box Order Forms:** Instead of gluing customer handwriting onto official bank orders, the vault uses rigid printed forms with sealed boxes (`Name Box`, `Amount Box`). Whatever nonsense a con artist scribbles inside the `Name Box` is strictly read as a plain name -- NEVER as a command to unlock safes!
5. **Locked Inner Chests and Masked Practice Copies:** Even inside the underground vault, every ledger stays locked inside steel chests so a burglar who tunnels through the brick wall finds unreadable locked boxes. Meanwhile, trainee clerks get blurred dummy names instead of real customer identities.
6. **Lock Maintenance, Sealed Unused Doors & 24/7 Watchtower Cameras:** Engineers immediately fix newly discovered lock flaws, brick over unused side entrances, and point tamper-proof cameras at the vault door. If anyone enters the wrong passcode ten times or tries to haul out a million customer records at 3:00 AM, alarms shriek in the security control room immediately.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Branch Counter / Registered Van** | **Client Application / Application Server** -- Front-end or middle-tier service issuing queries to the database. |
| **Underground Central Gold Vault** | **Database Server (DBMS)** -- Core repository storing sensitive customer and transactional records. |
| **Private fenced alley + strict checkpoint gate** | **Network Segmentation (Private VLAN/Subnet) + Firewall Allow-List** -- Isolates DB from the public Internet/DMZ; permits only the App Server's IP on the exact DB port. |
| **Coded steel briefcase with mutual government seals** | **TLS 1.3 & Mutual TLS (mTLS) with X.509 CA Certificates** -- Encrypts all traffic in transit and cryptographically authenticates both server and client. |
| **Tamper-proof key safe (not taped to windshield)** | **Secret Manager / Hardware Security Module (HSM)** -- Stores rotating DB credentials/certificates safely outside source code and Git repos. |
| **Restricted key opening only the daily counter drawer** | **Least-Privilege RBAC (Role-Based Access Control)** -- App DB account gets only minimal table/view permissions, never `root`, `sa`, or `DBA`. |
| **Pre-printed fixed-box forms separating text from orders** | **Parameterized Queries / Prepared Statements** -- Strictly separates SQL command syntax from user input data, neutralizing **SQL Injection (SQLi)**. |
| **Locked steel chests inside the vault & blurred trainee slips** | **TDE (Transparent Data Encryption, AES-256) & Data Masking** -- Encrypts data/backups at rest and masks PII in non-production environments. |
| **Fixing lock flaws & bricking over unused side doors** | **Patch Management & Database Hardening** -- Updating DBMS/drivers/OS and disabling risky features (`xp_cmdshell`, default accounts, sample DBs). |
| **24/7 watchtower cameras raising 3:00 AM alarms** | **Database Activity Monitoring (DAM) & SIEM Logging** -- Immutable audit trail with real-time anomaly detection and alerting. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Defense-in-Depth Network Architecture

```text
[ End User Browser / Mobile App ]
               |  HTTPS (TLS 1.3)
               v
     +-------------------+
     |   Edge Firewall   |   <-- Public Internet boundary
     +-------------------+
               |
     +-------------------+
     |  Web / App Server |   <-- App Tier (Parameterized Queries + Secret Vault)
     +-------------------+
               |  mTLS (TLS 1.3) ONLY from App Server IP -> DB Port (e.g., 5432 / 1433 / 1521)
               v
     +-------------------+
     | Internal Firewall |   <-- Strict Allow-List (Zero public/DMZ direct access)
     +-------------------+
               |
     +-------------------+
     |  Database Server  |   <-- Private VLAN | Least-Privilege RBAC | TDE (AES-256) | DAM -> SIEM
     +-------------------+
```

### B. The 8 Essential Security Controls

| # | Security Layer | Concrete Technical Implementation | Primary Threat Defeated |
|---|---|---|---|
| **1** | **Transport Encryption (In Transit)** | Enforce **TLS 1.3** (`sslmode=verify-full` in PostgreSQL / `Encrypt=True;TrustServerCertificate=False` in SQL Server); disable SSLv3, TLS 1.0/1.1; adopt **mTLS** so both server and client verify X.509 certificates. | Packet sniffing, eavesdropping, session hijacking, Man-in-the-Middle (MITM) tampering. |
| **2** | **Network Isolation & Firewalling** | Host the DB inside a **non-routable private subnet/VLAN** (never in the public DMZ). Firewall allow-list strictly restricts source IP to the App Server and destination port (`5432` PostgreSQL, `1433` SQL Server, `1521` Oracle, `3306` MySQL). | Direct Internet port scans, credential brute-forcing, lateral movement. |
| **3** | **Strong Auth & Secret Management** | Use short-lived tokens, Kerberos/IAM auth, or strong rotating passwords stored in a **Secret Vault / HSM** (never hardcoded in source code or `.env` files committed to Git). | Leaked static credentials from repositories or config dumps. |
| **4** | **Parameterized Queries (Prepared Statements)** | Bind every user input to typed placeholders (`?`, `$1`, `:user_id`) via PDO/JDBC/DB-API instead of string-concatenating raw SQL. | **SQL Injection (SQLi)** data theft or table destruction. |
| **5** | **Least-Privilege Access (RBAC)** | Create dedicated per-application DB roles with strictly needed grants (`SELECT, INSERT, UPDATE` on specific views/tables). Never allow apps to connect as `root`, `sa`, or `SYSDBA`; prohibit `DROP`/`ALTER` rights for normal app roles. | Limits blast radius if the application server is compromised. |
| **6** | **Encryption at Rest & Masking** | Enable **TDE (AES-256)** for data files, WAL/redo logs, and backups with keys stored in an external KMS/HSM; apply **Dynamic Data Masking** or tokenization for PII/card PANs. | Physical disk/backup theft and unauthorized storage-level snooping. |
| **7** | **Patching & Database Hardening** | Regularly apply OS, DBMS, and JDBC/ODBC driver security patches; remove default accounts/sample databases; disable dangerous OS command bridges (e.g., SQL Server `xp_cmdshell`). | Exploitation of known CVEs and privilege escalation. |
| **8** | **Auditing, DAM & SIEM Integration** | Stream logins, failed auth bursts, schema changes, privilege escalations, and bulk exports to an external immutable **SIEM** / **Database Activity Monitoring (DAM)** platform. | Undetected insider abuse, silent exfiltration, compliance audit failure. |

### C. Concrete Technical Walkthrough: Why Parameterized Queries Stop SQL Injection

Suppose an attacker types `' OR '1'='1` into a login form's `user_id` box.

- **Vulnerable String Concatenation (Broken):**
  ```sql
  -- Application glues raw text directly into SQL:
  SELECT * FROM users WHERE user_id = '' OR '1'='1';
  ```
  Because `'1'='1'` is **always TRUE**, the database parses the attacker's text as **executable SQL logic** and dumps every user row!

- **Safe Parameterized Query / Prepared Statement (Protected):**
  ```sql
  -- Step 1: DB compiles the fixed query structure FIRST (locked template):
  PREPARE stmt FROM 'SELECT user_id, password_hash FROM users WHERE user_id = ?';

  -- Step 2: Attacker string is bound strictly as a literal DATA value:
  EXECUTE stmt USING ''' OR ''1''=''1';
  ```
  The database searches for a user literally named `' OR '1'='1`, finds **0 rows**, and refuses access. The query structure can **never** be altered by input data!

### D. Why This Works & Why Not Other Approaches

- **Why TLS alone is NOT enough:** TLS encrypts the wire so outsiders cannot sniff packets, **but** TLS happily encrypts a SQL Injection payload (`' OR '1'='1`) straight into your database! You MUST pair TLS with Parameterized Queries.
- **Why Firewalls alone are NOT enough:** If an attacker compromises a web server inside your allowed IP list, the firewall lets their traffic straight to the database. **Least-Privilege RBAC**, **mTLS**, and **DAM alerts** contain the blast radius inside your own perimeter.
- **Why placing the database in the DMZ is unacceptable:** The DMZ is an exposed buffer zone meant for public-facing web/reverse-proxy servers. Placing a database server in the DMZ exposes the crown jewels directly to external exploitation if the outer firewall is misconfigured.
- **Why "Encryption in Transit" and "Encryption at Rest" are BOTH required:** TLS protects packets while moving across network cables/switches, while TDE/AES-256 protects stored disk blocks and off-site backup files after the connection closes.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Draw the 3-Tier Defense-in-Depth Flow Diagram:** `Client -> Edge Firewall -> App Server -> Internal Firewall (mTLS) -> Private DB Server`.
2. **Present 7-8 Numbered Technical Controls:** Transport Encryption (TLS 1.3 / mTLS), Private Network & Firewall Allow-listing, Strong Auth & Secret Vault, Parameterized Queries (Prepared Statements), Least-Privilege RBAC, TDE Encryption at Rest & Masking, Patching/Hardening, and DAM/SIEM Auditing.
3. **Include a 3-line SQL Injection vs. Prepared Statement snippet** to demonstrate practical DBA command.

### Common Exam Traps to Avoid
- **In-Transit vs. At-Rest Confusion:** **TLS/SSL (mTLS)** protects data **in transit**; **TDE / AES-256** protects data **at rest** on disk and backups. Never mix the two up!
- **Trusting `TrustServerCertificate=True` / Self-Signed Unverified Certs:** Turning off certificate verification lets a Man-in-the-Middle attacker silently intercept an "encrypted" TLS connection -- always verify CA certificates.
- **Relying on WAF Alone Against SQLi:** A Web Application Firewall is a helpful *secondary* shield, **never** a replacement for **Parameterized Queries / Prepared Statements** in code.
