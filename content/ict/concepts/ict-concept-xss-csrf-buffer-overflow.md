---
id: ict-concept-xss-csrf-buffer-overflow
title: XSS vs. CSRF vs. SQL Injection & Buffer Overflow
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Cybersecurity
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  SQLi injects malicious SQL to hijack the server's DATABASE (fix: Prepared Statements); XSS injects malicious JavaScript into a site to run inside the VICTIM'S BROWSER (fix: output encoding + CSP); CSRF tricks a logged-in user's browser into sending an unwanted forged request using auto-attached cookies (fix: Anti-CSRF tokens + SameSite cookies).
  Buffer Overflow spills excess bytes past a fixed C array (like gets()) onto adjacent stack memory to overwrite the saved return address and hijack execution (fix: fgets + ASLR/DEP/Stack Canaries).
memoryHook: "SQLi hacks the DB; XSS hacks the Browser; CSRF abuses your Logged-In Cookie; Buffer Overflow spills past the cup onto the Return Address!"
version: 1
tags:
  - concepts
  - cybersecurity
  - xss
  - csrf
  - sql-injection
  - buffer-overflow
---

## The Real-Life Story

Picture four completely different burglary tricks targeting a bank:
- **SQL Injection (Hijacking the Filing Robot):** A thief writes hidden commands inside a paper form so the back-office filing robot obeys the thief and opens every customer drawer!
- **XSS (Planting a Booby-Trapped Notice):** A thief sticks a malicious JavaScript note onto the bank's public comment wall — every innocent customer who views that page accidentally runs the thief's script inside their own browser!
- **CSRF (Forging an Action With Your Open Badge):** Rahim is still logged into his bank in Tab 1. In Tab 2, he clicks a shady prize banner that secretly submits a "Transfer ৳50,000" form to Tab 1's bank — and his browser helpfully attaches Rahim's active session cookie automatically!
- **Buffer Overflow (Spilling Into the Next Tray):** A careless C clerk (`gets()`) pours 50 bytes into a 10-byte name tray; the extra 40 bytes overflow straight onto the adjacent Return-Address tray, steering the CPU into attacker code!

## Exam-Ready Contrast

| Attack | Target Hijacked | Primary Root Cause | #1 Defense |
|---|---|---|---|
| **SQL Injection** | Server Database | Raw string concatenation in SQL | **Parameterized Queries / Prepared Statements** |
| **XSS** | Victim's Browser | Unescaped user input rendered as HTML/JS | **Output Encoding, CSP, `HttpOnly` cookies** |
| **CSRF** | Logged-In User Session | Browser auto-sends cookies on cross-site requests | **Anti-CSRF Tokens + `SameSite` cookies** |
| **Buffer Overflow** | Process Stack / Heap | Unbounded C writes (`gets`, `strcpy`) | **Bounded `fgets`/`snprintf`, ASLR, DEP/NX, Canaries** |
