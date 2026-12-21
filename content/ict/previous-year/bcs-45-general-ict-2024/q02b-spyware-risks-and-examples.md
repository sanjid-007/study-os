---
id: bcs45-gen-ict-q02b
title: Spyware -- How It Works, Risks & Examples
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Information Security
topic: Malware & Endpoint Security
itemType: written
category: previous-year
examSlug: bcs-45-general-ict-2024
examInstitute: 45th BCS General (BPSC)
examPost: Written ICT
examYear: 2024
examAuthority: BPSC
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "Spyware is stealthy malicious software (malware) installed without a user's informed consent to secretly monitor activity, record keystrokes/passwords, track browsing or GPS location, and exfiltrate sensitive data to a third party.\nMajor categories include Keyloggers, Info-Stealer Trojans (e.g., Fareit/Pony), Adware/Browser Hijackers (CoolWebSearch, Zlob), and Mobile Stalkerware/Pegasus."
memoryHook: "Spyware is a hidden CCTV camera and microphone planted inside your pocket -- it doesn't smash your furniture like a virus; it quietly watches your passwords and bank PINs and mails them out."
version: 1
tags:
  - cybersecurity
  - malware
  - spyware
  - keylogger
  - trojan
  - bcs-45-general
  - bpsc
  - written
---

## Problem Statement

What is **Spyware**? Explain how it operates, its security risks, and give notable **examples**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine a burglar breaking into your house. A noisy vandal (**Ransomware** or destructive **Virus**) locks your doors and paints a ransom demand across the living room wall — you know immediately something is wrong.

**Spyware** is the opposite: it is a **silent secret agent** who slips into your ceiling vent disguised inside a "free gift lamp" (`cracked software or phishing attachment`). It changes nothing visibly so you stay completely unsuspecting — while quietly photographing your bank PINs, recording every keyboard tap, logging every website you visit, and beaming the intelligence back to an attacker!

## Definition & How Spyware Works

**Spyware** is a category of **malicious software (malware)** secretly installed on a computer, smartphone, or tablet **without the user's knowledge or informed consent** in order to silently gather sensitive information and transmit it to an external third party.

### Typical Infection & Exfiltration Lifecycle
1. **Delivery / Infiltration:** Bundled inside pirated software, deceptive browser toolbars, phishing email attachments, malicious ads (malvertising), or unpatched browser/OS vulnerabilities (drive-by downloads).
2. **Persistence & Stealth:** Hides inside background system processes, startup registries, or browser extensions while evading detection.
3. **Surveillance:** Captures keystrokes, clipboard text, screenshots, browser cookies, saved credentials, webcam/mic feeds, or GPS coordinates.
4. **Exfiltration:** Periodically transmits stolen logs to a remote Command-and-Control (C2) server over the internet.

## Major Types & Concrete Examples of Spyware

| Category | How It Operates | Notable Examples |
|---|---|---|
| **Keyloggers** | Silently logs every key pressed to steal usernames, passwords, credit card numbers, and private chats. | **Elite Keylogger**, **Agent Tesla**, **HawkEye** |
| **Password / Info-Stealer Trojans** | Disguises as a legitimate utility, then harvests stored browser passwords, FTP logins, and crypto wallets. | **Fareit (Pony)**, **RedLine Stealer** |
| **Adware & Browser Hijackers** | Alters browser homepages/search settings, injects pop-up ads, and tracks browsing profiles across sites. | **CoolWebSearch**, **Zlob**, **Gator** |
| **Mobile Surveillance / Stalkerware** | Targets smartphones to read encrypted chat notifications, call logs, SMS, camera, and real-time GPS location. | **Pegasus** (zero-click mobile spyware), **FlexiSPY** |

## Major Risks & Prevention

- **Security Risks:** Identity theft, unauthorized banking/financial transfers, corporate espionage, device slowdown, battery drain, and unauthorized browser redirection.
- **Defense Measures:** Keep OS and browsers patched, avoid cracked/untrusted downloads, enable **Multi-Factor Authentication (MFA)** (limits stolen password damage), review mobile app permissions, and use reputable anti-malware/endpoint protection.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Define Spyware cleanly (*stealthy malware + no user consent + collects & exfiltrates sensitive info*), classify 3–4 types with named examples (**Keyloggers / Elite Keylogger, CoolWebSearch, Zlob, Fareit, Pegasus**), and briefly list 2–3 prevention controls.
- **Classic MCQ Trap:** Unlike a **Worm** (which self-replicates aggressively across networks) or **Ransomware** (which encrypts files loudly for extortion), **Spyware's defining objective is covert surveillance and data theft**.
