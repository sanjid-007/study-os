---
id: cb-ame-2024-q10
title: Tools & Technologies to Secure an E-Banking Web Server in a Data Center
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Web Server Hardening & Perimeter Defense Architecture
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 10
hasErrata: false
inMistakeVault: true
quickSummary: "1. Perimeter & DMZ: Anti-DDoS + Outer NGFW/IPS + Load Balancer/Reverse Proxy (NGINX/IIS/F5) isolating the Production Web Server inside a DMZ away from the internal App/DB zone.\n2. Server & App Hardening: WAF (OWASP SQLi/XSS/CSRF), CIS Benchmarks (Port 443 only, non-root, HSTS/CSP), TLS 1.3, HSM keys, MFA + PAM jump host.\n3. Monitoring & Compliance: SIEM/SOC + FIM (anti-defacement) + EDR + half-yearly vulnerability scans & annual VAPT + dual-control physical DC (BB ICT Guideline v4.0)."
memoryHook: "Secure a production e-banking web server in 3 buckets: isolate it inside a DMZ reception lobby behind DDoS + NGFW + Load Balancer, harden it with WAF + CIS config + TLS 1.3 + HSM + PAM (Web Server = DMZ Waiter serving Angular/static files & reverse-proxying /api to the internal App Server Chef), and watch it 24/7 with SIEM + FIM + half-yearly/annual VAPT."
version: 2
tags:
  - cybersecurity
  - web-security
  - waf
  - siem
  - dmz
  - reverse-proxy
  - 3-tier
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Your bank wants to secure an e-banking online system and configure a production web server in its data center. What tools and technologies should you deploy?

## Story Analogy: The Bank's Public Reception Lobby (3 Buckets)

Securing an e-banking system and configuring its production web server requires **Defense-in-Depth** -- isolating the public-facing web server inside a **DMZ (Demilitarized Zone)** so it can *never* expose the internal Core Banking database directly to the internet.

Imagine a bank headquarters where millions of strangers walk in every day, while the real gold vault sits deep underground:

- **Bucket 1 -- Street Gates & Reception Lobby (*Perimeter & DMZ*):** Install anti-mob barriers (**DDoS Protection**), armed gatekeepers (**NGFW/IPS**), and a traffic director (**Load Balancer**) that ONLY let visitors into a glass-walled **Reception Lobby (DMZ)** where the **Production Web Server** sits. Even if a robber hijacks the lobby, a second steel firewall blocks them from ever reaching the underground vault (**Core Banking DB**).
- **Bucket 2 -- Bulletproof Reception Desk (*Web Server Hardening, WAF & Crypto*):** Strip the desk of any spare tools a thief could weaponize (**OS/Server Hardening**), place a specialist behind the glass who catches forged checks (**WAF**), seal every conversation in armored envelopes (**TLS 1.3**), and lock master vault keys inside a tamper-proof steel safe (**HSM**).
- **Bucket 3 -- CCTV Control Room & Backup Generator (*Monitoring, VAPT & Physical DC*):** Run a 24/7 security command center watching every camera and file change (**SIEM + FIM**), hire friendly burglars to test locks (**VAPT**), and guard server racks with **dual-person biometrics** and backup power.

## Architecture Flow (Sketch This on Your Exam Sheet)

```text
[Internet Users]
       |
       v
[ Anti-DDoS ] ---> [ Outer NGFW / IPS ] ---> [ WAF + Reverse Proxy / Load Balancer ]
                                                         |
  ================== DMZ (Isolated Public Zone) =========|==========================
                                                         v
                                       [ Hardened Production Web Servers ]
                                        (NGINX / Apache / IIS + TLS 1.3)
  =======================================================|==========================
                                                         v
                                           [ Inner Firewall (Strict ACL) ]
                                                         |
  ================== Internal Trusted Zone ==============|==========================
                                                         v
                                   [ App Server ] ---> [ Core Banking DB + HSM ]
                                                         |
                                      (Logs streamed to [ SIEM / SOC / FIM ])
```

## Essential Tools & Technologies (3-Bucket Deployment Checklist)

### Bucket 1: Perimeter & Network Isolation

| Layer / Tool | Example Technologies | Core Role in E-Banking |
|---|---|---|
| **DDoS Mitigation** | Cloudflare, Akamai, Arbor (NETSCOUT) | Absorbs volumetric traffic floods so e-banking stays online |
| **NGFW + IPS** | Palo Alto, Fortinet FortiGate, Cisco Firepower | Deep Packet Inspection (DPI); blocks malicious IPs, ports, and exploits |
| **Network Segmentation (DMZ)** | Dual Firewalls + VLANs | Places the web server in a **DMZ** -- strictly isolated from internal App/DB subnets |
| **Load Balancer & Reverse Proxy** | F5 BIG-IP, HAProxy, NGINX | Distributes traffic for High Availability, terminates SSL/TLS, hides real internal server IPs |

### Bucket 2: Production Web Server Configuration, App & Data Security

| Layer / Tool | Example Technologies | Core Role in E-Banking |
|---|---|---|
| **Web Application Firewall (WAF)** | ModSecurity, F5 ASM, Imperva, Cloudflare WAF | Inspects Layer-7 HTTP/HTTPS payloads to stop **OWASP Top 10** attacks (SQL Injection, XSS, CSRF) |
| **Web Server Hardening** | NGINX / Apache / IIS + **CIS Benchmarks** | Close unused ports (only `443` open), hide version banners, run as **least-privilege non-root**, enforce HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `HttpOnly/Secure` cookies) |
| **Transport Encryption** | **TLS 1.3**, EV SSL/TLS Certificates, PKI | Encrypts browser-to-server traffic; disables weak legacy protocols (`SSLv3`, `TLS 1.0/1.1`) |
| **Crypto Keys & Data Security** | **HSM** (Thales Luna), `AES-256`, Tokenization | Stores private SSL/signing keys inside tamper-proof FIPS-compliant hardware (**HSM**) so keys never leak from server RAM |
| **Access Control (Users & Admins)** | **MFA** (TOTP/FIDO2), **PAM** (CyberArk), Bastion Host | Mandatory MFA + auto-idle timeout for customers; admins reach servers *only* via recorded **PAM / Jump servers** (no direct root SSH/RDP) |

### Bucket 3: Continuous Monitoring, Testing & Data Center Controls

| Layer / Tool | Example Technologies | Core Role in E-Banking |
|---|---|---|
| **SIEM + SOC** | Splunk, IBM QRadar, Microsoft Sentinel, Wazuh | Collects and correlates real-time web/firewall/DB logs for attack detection and forensic audit trails |
| **FIM & EDR** | Tripwire, OSSEC, CrowdStrike, SentinelOne | **File Integrity Monitoring (FIM)** alerts instantly if anyone tampers with web files (anti-defacement); **EDR** blocks server malware/ransomware |
| **VAPT & Patching** | Nessus, Qualys, Burp Suite, OWASP ZAP | Automated vulnerability scanning, penetration testing, and rapid OS/web-server security patching |
| **HA, DR & Physical DC** | Active-Active Cluster, Biometric Dual-Control, FM-200 Fire Suppression, UPS + Diesel Gen | Guarantees Tier III/IV uptime, environmental cooling, and **two-person physical access** to server racks |

## Deep Dive #1: "Production" vs. Dev/UAT & Web Server vs. App Server

### The Live Restaurant Story

**Part A -- What Does "Production" Mean?**
Before serving a new dish to paying customers, a restaurant uses **3 strictly segregated rooms**:
- **Development (Dev) Server = Chef's Sketchpad:** Developers write code and break things. Zero real customers.
- **Testing / Staging (UAT) Server = Practice Kitchen:** Mirror copy of live setup tested with **fake money and fake accounts**.
- **Production (Prod) Server = The Live Restaurant:** Real live servers moving **real customer Taka** -- no debug logs, no direct developer SSH, strict change management.

**Part B -- Why Have BOTH a Web Server AND an App Server (3-Tier Architecture)?**
1. **Web Server = Front Waiter (NGINX, Apache, IIS -- inside DMZ):** Stands at the front door over **HTTPS**, hands out ready-made menus (**static files**: HTML, CSS, JS, images), and forwards dynamic orders through a small window (**Reverse Proxy**). Even if hacked, it holds zero banking logic and zero DB credentials.
2. **Application Server = Head Chef in the Kitchen (.NET/Kestrel, Tomcat, JBoss, WebLogic -- Internal Zone):** Sits behind the inner firewall and executes **business logic** (balance checks for a Tk 5,000 transfer, daily limits, VAT/fees, fraud checks).
3. **Database Server = Locked Ledger Vault (Oracle, PostgreSQL, SQL Server -- Deep Internal Zone):** Stores and updates permanent ACID financial records; never reachable from the internet.

| Server Role | Primary Job | Where It Lives | Examples |
|---|---|---|---|
| **Web Server** | Serves **static content** (HTML/CSS/JS/images), terminates **HTTPS/TLS**, acts as **Reverse Proxy** | **DMZ** (Public-facing isolated zone) | NGINX, Apache HTTP Server, Microsoft IIS |
| **Application Server** | Executes **dynamic business logic** (APIs, transactions, balance checks, session logic) | **Internal Trusted Zone** | ASP.NET Core / Kestrel, Apache Tomcat, JBoss/WildFly, IBM WebSphere, Oracle WebLogic |
| **Database Server** | Stores, indexes, and queries **persistent structured data** (ACID transactions) | **Deep Internal / Restricted Zone** | Oracle DB, PostgreSQL, MS SQL Server |

## Deep Dive #2: Real-World Developer Mapping (`.NET + Angular + DB` Drive-Thru)

On a developer laptop, `.NET` hides its built-in mini server (**Kestrel**) inside `app.Run()`, so you rarely see the dedicated Web Server. In production, DevOps places **NGINX or IIS** at Port `443` right in front of your stack like a **Drive-Thru Window Clerk**:

- **Angular (`ng build`)** is just a folder of static files (`index.html`, `main.js`, `styles.css`).
- When a user opens `mybank.com`, **NGINX/IIS** hands out the Angular files directly (never waking `.NET`).
- When Angular calls `POST /api/transfer`, **NGINX/IIS** reverse-proxies the call internally to your **`.NET` App Server** (`Program.cs` / Kestrel on `:5000`), which talks via Entity Framework to **PostgreSQL / SQL Server**.

```text
[User's Chrome Browser]
          |
          |  HTTPS (Port 443)
          v
+---------------------------------------------------+
|  WEB SERVER / REVERSE PROXY (NGINX / IIS / Apache)|  <-- Configured in DMZ
+---------------------------------------------------+
      |                                     |
      | (1) Requests for UI (/)             | (2) Requests for /api/...
      v                                     v
[Angular Static Files]            [Your .NET App Server]
 (index.html, .js, .css)           (Program.cs / Kestrel on :5000)
                                            |
                                            | Entity Framework (SQL)
                                            v
                                   [Database Server]
                                   (PostgreSQL / SQL Server)
```

*(Why put NGINX/IIS in front of Kestrel/Tomcat? One domain & SSL certificate for UI + API, faster HTTPS/gzip/static handling, load balancing across multiple `.NET` instances, and hiding internal backend ports from attackers.)*

## Written Exam Angle (10-15 Mark Blueprint)

1. **Draw the 3-Tier DMZ Architecture Diagram first** (`Internet -> DDoS/NGFW/WAF -> [DMZ: Hardened Web Server] -> Inner Firewall -> [Internal: App/DB/HSM]`).
2. **Organize under 4 crisp headings:** *(1) Network Perimeter & DMZ*, *(2) Production Web Server Hardening & Crypto (TLS 1.3 + HSM)*, *(3) App & Access Controls (WAF, MFA, PAM)*, and *(4) Monitoring, VAPT & Physical DC Controls (SIEM, FIM, BB ICT Guideline v4.0)*.
3. **Name real-world deployable tools** (`NGINX/IIS + CIS Benchmarks`, `F5/ModSecurity WAF`, `Thales HSM`, `Splunk/QRadar SIEM`, `Tripwire FIM`, `CyberArk PAM`, `Nessus/Burp VAPT`) and drop the keyword **Environment Segregation (`Dev != UAT != Prod`)**.

## Exam-Ready Compliance Benchmarks & MCQ Traps

- **Bangladesh Bank ICT Security Guideline v4.0 (2023) Benchmarks:**
  - **Vulnerability Scans:** At least **half-yearly** (plus annual independent scan of critical systems).
  - **Penetration Testing (Internal & External):** At least **annually** and after major infrastructure/app changes.
  - **Online Banking Auth & Segregation:** Mandatory **MFA**, **automatic idle session timeout**, and strict **Dev / UAT / Prod segregation** (no direct developer access to Production or real customer data in Dev).
  - **Physical DC & Uptime Tiers:** **Dual-control physical access** (two authorized personnel), Tier 3 (`99.982%` uptime, `N+1`, 72-hour power backup) / Tier 4 (`99.995%` uptime, `2N+1`, 96-hour power backup).
- **PCI DSS v4.0 Alignment:** Mandates strong transmission encryption (`TLS 1.2+/1.3`), network segmentation, WAF/anti-skimming, MFA, **SIEM + FIM**, and regular VAPT.
- **MCQ Trap #1 (NGFW vs. WAF):** **NGFW** protects the *entire network perimeter* across all protocols; **WAF** inspects **HTTP/HTTPS payloads** specifically to stop **SQLi, XSS, and CSRF**.
- **MCQ Trap #2 (Forward Proxy vs. Reverse Proxy):** **Forward Proxy** sits in front of **clients** (hides users); **Reverse Proxy** (`NGINX / IIS / F5`) sits in front of **servers** (hides backend App Servers, performs **SSL/TLS Termination**, caching, and load balancing).
- **MCQ Trap #3 (Where Does the Web Server vs. DB Live?):** **Web Server / Reverse Proxy** sits inside the **DMZ** (Port 80 redirected to HTTPS `443` via `HSTS`); putting the **Database** in the DMZ is *always wrong*.
- **MCQ Trap #4 (What Does FIM Detect?):** **File Integrity Monitoring (FIM)** detects unauthorized edits to web files/configs -- the primary alarm for **website defacement** and web-shell uploads.
- **MCQ Trap #5 (SPA Hosting):** Angular/React apps compile into **static files** served by a **Web Server / CDN** -- they do not require an Application Server just to load the UI.
