---
id: ict-concept-reverse-proxy-dmz
title: DMZ, Reverse Proxy & 3-Tier Web Architecture
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Cybersecurity
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "In a bank data center, the Web Server (NGINX/IIS) is the Front Waiter standing in the glass Reception Lobby (DMZ) -- handing out static UI files (Angular/HTML/JS) over HTTPS and passing /api orders to the back-room Chef (App Server) and locked Vault (DB).\nA Forward Proxy hides clients from the internet; a Reverse Proxy hides backend servers from the internet."
memoryHook: "DMZ = public reception lobby holding only the Web Server/Reverse Proxy (NEVER the DB); Forward Proxy hides users, Reverse Proxy hides backend servers."
version: 1
tags:
  - concepts
  - cybersecurity
  - dmz
  - reverse-proxy
  - 3-tier
---

## The Real-Life Story

Picture a busy restaurant inside a bank:
1. **Web Server / Reverse Proxy (Front Waiter in the DMZ -- NGINX, IIS, Apache):** Stands on Port `443` facing the public street. Hands out menus/napkins (**static files** like compiled Angular/React HTML/JS/CSS), decrypts HTTPS (**SSL Termination**), and passes dynamic `/api/transfer` slips through a locked kitchen window. Even if robbers hijack the lobby, they find zero banking logic and zero database passwords.
2. **Application Server (Head Chef -- .NET Kestrel, Tomcat, Node):** Sits safely behind a second firewall in the **Internal Zone**, running business rules (balance checks, daily limits, fees).
3. **Database Server (Locked Vault -- Oracle, PostgreSQL, SQL Server):** Deepest inside -- never reachable from the internet directly.

## Classic Exam Traps

- **Forward Proxy vs. Reverse Proxy:** **Forward Proxy** sits in front of **users/clients** (e.g., office proxy blocking social media). **Reverse Proxy** sits in front of **servers** (hides internal IPs, terminates TLS, balances load).
- **Production vs. Dev/UAT:** **Production** is simply the live server handling real customer money -- Bangladesh Bank mandates strict **Environment Segregation** (`Dev != UAT != Prod`).
