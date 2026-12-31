---
id: bcc-ap-2023-q17
title: "Non-Malicious Software Downloaded From the Internet (Legitimate / Benign Software)"
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Software Trust & Malware Classification
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 17
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Software downloaded from the Internet and installed that is NOT malicious is called Legitimate Software (or Benign / Trusted Software).\n2. Depending on licensing, legitimate downloadable software is commonly distributed as Freeware, Open-Source Software (OSS), Shareware, or Commercial Software.\n3. It stands in direct contrast to Malware (viruses, Trojans, spyware, ransomware) and PUPs (Potentially Unwanted Programs) -- and is typically verified via digital signatures and SHA-256 checksums."
memoryHook: "Malicious download = Malware; Safe, honest download that does only what it promises = Legitimate (Benign) Software!"
tags:
  - legitimate-software
  - benign-software
  - malware-vs-benign
  - freeware
  - cybersecurity
  - bcc
  - written
---

## Problem Statement

Software downloaded from the Internet and installed that is **not malicious** is called what?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Certified Medicine vs. Counterfeit Pills:** Imagine buying a bottle of vitamins online. A **genuine, sealed bottle** from a trusted pharmacy contains exactly the helpful ingredients printed on the label and has an authentic manufacturer seal -- it does its job honestly without sneaking poison inside. By contrast, a fake bottle disguised with a copied label secretly harms you once opened. In the software world, safe downloaded programs with honest behavior and genuine publisher seals are separated cleanly from harmful programs.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Honest, genuine downloaded medicine doing what it claims | **Legitimate Software (Benign / Trusted Software)**. |
| Authentic manufacturer tamper seal on the bottle | **Digital Code Signature & SHA-256 Checksum** verifying software integrity. |
| Poisonous counterfeit bottle pretending to be helpful | **Malware** (Trojan Horse, Virus, Spyware, Ransomware). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
Software downloaded from the Internet and installed that is not malicious is called **Legitimate Software** (also called **Benign Software** or **Trusted Software**).

### Common Licensing Categories of Legitimate Downloadable Software
- **Freeware:** Legitimate proprietary software available to download and use free of charge (e.g., VLC or Adobe Acrobat Reader).
- **Open-Source Software (OSS):** Legitimate software whose source code is publicly auditable and freely licensed (e.g., Linux, Firefox, VS Code OSS, PostgreSQL).
- **Shareware / Trialware:** Legitimate software offered free for a trial period before requiring a paid license.
- **Commercial Software:** Legitimate paid software downloaded directly from verified vendors.

### Why This Works & Why Not
- **How security tools distinguish Legitimate Software from Malware:** Antivirus and OS SmartScreen/Gatekeeper checks verify the vendor's **code-signing certificate**, file **cryptographic hash**, reputation, and runtime behavior (checking that it does not inject hidden payloads or exfiltrate data).
- **Warning about "Grayware / PUPs":** Even non-destructive downloads can bundle unwanted adware toolbars (Potentially Unwanted Programs) if fetched from unofficial mirror sites -- always download from official vendor sources!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Legitimate Software** *(also called **Benign** or **Trusted Software**)*.
2. **2-line elaboration:** Performs its intended lawful functions without harmful code (unlike malware), distributed as freeware, open-source, shareware, or commercial software, ideally verified via digital signatures.

### Common Exam Traps
- **Confusing Freeware with Malware:** "Free to download" does NOT mean malicious -- legitimate freeware and open-source software are completely benign when downloaded from official sources.
