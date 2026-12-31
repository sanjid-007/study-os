---
id: bcc-ap-2023-q9
title: "Cyber Attacks From Downloading Malicious Emails or Attachments"
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Email-Borne Threats & Social Engineering
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Downloading or opening a suspicious email or its attachment primarily exposes you to Malware/Virus/Trojan infection, Ransomware, and Phishing (social engineering) attacks.\n2. Malicious attachments (infected PDFs, Office macros, disguised `.exe`/`.zip` files) execute hidden payloads on your system, while phishing links steal login credentials or trigger drive-by downloads.\n3. Defenses include email filtering, scanning attachments in a sandbox, disabling Office macros, verifying sender domains, and enabling MFA."
memoryHook: "A shady email attachment is a wooden Trojan Horse delivered to your front door -- open it and out jump Phishing thieves, Viruses, or Ransomware locks!"
tags:
  - phishing
  - malware
  - ransomware
  - email-security
  - social-engineering
  - cybersecurity
  - bcc
  - written
---

## Problem Statement

If you **download a suspicious email or email attachment**, which **cyber attack(s)** can you face?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Disguised Parcel on Your Office Desk:** Imagine an official-looking envelope drops onto your desk stamped "URGENT: Your Bank Account Will Close Today! Open Enclosed Form Immediately." Because it looks real, you rip it open. Inside, one of three traps springs:
1. **The Fake Form Trap:** It asks you to write down your ATM PIN and password and mail it back to a look-alike fake address.
2. **The Hidden Saboteur Trap:** A hidden bug jumps out onto your desk, quietly copies every file in your cabinet, and spreads to your coworkers' desks.
3. **The Padlock Trap:** A thief snaps heavy padlocks onto every drawer in your office and leaves a note demanding money for the key!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Fake "Urgent Bank Notice" tricking you into giving your PIN | **Phishing / Social Engineering Attack** (steals credentials/financial info). |
| Hidden saboteur spreading to coworkers' desks | **Malware / Virus / Trojan / Spyware Attack** (via infected attachments/macros). |
| Thief padlocking every file cabinet and demanding money | **Ransomware Attack** (encrypts local/network files and demands ransom). |
| Clicking an infected flyer that silently installs a bug | **Drive-By Download Attack** (malicious link exploiting browser vulnerabilities). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Main Attacks Faced From Downloading Malicious Emails/Attachments
1. **Malware / Virus / Trojan Infection:** Opening disguised attachments (`.exe`, `.docm` with macros, malicious `.pdf`, `.zip`) executes hidden malicious code that damages files, steals data (spyware/keylogger), or opens a backdoor.
2. **Phishing & Spear-Phishing:** Fraudulent emails impersonate banks, HR, or government agencies to trick users into entering passwords, OTPs, or card details on spoofed websites.
3. **Ransomware Attack:** A downloaded attachment encrypts the victim's hard drive and shared network folders, demanding payment for the decryption key.
4. **Drive-By Download:** Embedded links or malicious HTML/scripts silently download and run exploit payloads when opened in unpatched email clients or browsers.
5. **Social Engineering / Business Email Compromise (BEC):** Manipulates human trust (urgency, authority, fear) to trigger unauthorized wire transfers or data leaks.

### Why This Works & Why Not
- **Why email remains the #1 initial attack vector:** Firewalls block direct external network probes, yet organizations *must* let email through to do business -- so attackers target the human user inside the perimeter instead.
- **Why simply downloading vs. executing matters:** Merely receiving an email is rarely harmful on patched clients, whereas **opening/executing** an infected attachment, enabling macros, or clicking phishing links triggers the attack.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. Lead with the top three primary attacks: **Malware/Virus/Trojan**, **Phishing (Social Engineering)**, and **Ransomware** (plus **Drive-By Download**).
2. Write 1 crisp sentence explaining *how* each attack works via email attachments or links.
3. Add a 1-line prevention tip (email antivirus/sandbox, disable macros, verify sender, use MFA).

### Common Exam Traps
- **Naming only "Virus":** Modern email attacks overwhelmingly combine **Phishing** + **Ransomware/Trojans** -- naming all major categories secures full credit regardless of which single term the grading key emphasizes!
