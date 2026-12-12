---
id: cb-ame-2024-q10
title: Tools & Technologies to Secure an E-Banking Web Server in a Data Center
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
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
sourcePage: Compact IT p.309
hasErrata: false
inMistakeVault: false
memoryHook: "Place the e-banking web server inside a DMZ behind 7 core controls: NGFW/Firewall, TLS 1.3, WAF (SQLi/XSS/CSRF), IDS/IPS, SIEM, MFA, and strict Network ACLs + OS hardening."
version: 1
tags:
  - cybersecurity
  - web-security
  - waf
  - siem
  - dmz
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Your bank wants to secure an e-banking online system and configure a production web server in its data center. What tools and technologies should you deploy?

## Layered Perimeter & Web Server Security Architecture

```
Internet ---> [ DDoS / Perimeter Firewall ] ---> [ WAF + Reverse Proxy (TLS 1.3) ]
                                                            |
                                                      (DMZ Network)
                                                            v
                                                   [ Hardened Web Server ]
                                                            |
                                                  [ Internal Firewall / ACLs ]
                                                            v
                                              [ App Server -> Core Banking DB ]
                         (All layers streaming telemetry to SIEM + IDS/IPS)
```

## Core Security Tools & Technologies

| Control / Tool | Primary Function in E-Banking Data Center |
|---|---|
| **1. Network & Next-Gen Firewalls (NGFW)** | Enforces DMZ isolation, blocks all unneeded ports (allowing only `443/TCP` inbound to web tier), and performs stateful + L7 packet inspection. |
| **2. SSL/TLS (TLS 1.3 + HSTS)** | Encrypts all browser-to-server traffic with CA-signed certificates, disabling legacy TLS 1.0/1.1 and weak ciphers to prevent eavesdropping and tampering. |
| **3. Web Application Firewall (WAF)** | Filters Layer-7 HTTP/HTTPS payloads to block OWASP Top 10 attacks including **SQL Injection (SQLi)**, **Cross-Site Scripting (XSS)**, and **CSRF**. |
| **4. IDS / IPS** | Continuously inspects traffic for known exploit signatures and anomalous patterns, alerting SOC analysts (IDS) or automatically dropping malicious flows (IPS). |
| **5. SIEM (Security Information & Event Management)** | Aggregates and correlates logs from web servers, firewalls, WAF, and databases in real time for threat detection, forensic audit trails, and compliance reporting. |
| **6. Multi-Factor Authentication (MFA)** | Enforces strong MFA for both e-banking customers and privileged data center administrators (SSH/console access via bastion jump host). |
| **7. Network ACLs & OS Hardening** | Restricts management/database subnets to allow-listed internal IPs only, disables unused OS daemons, enforces automated patching, and runs regular vulnerability scans. |
