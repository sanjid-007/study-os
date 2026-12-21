---
id: ict-concept-digital-signature-bios
title: Digital Signature Key Rules & BIOS vs. CMOS Boot Roles
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Cybersecurity
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Digital Signatures flip the encryption key order: the sender hashes the file and SIGNS with the SENDER'S PRIVATE KEY, while anyone verifies with the SENDER'S PUBLIC KEY -- guaranteeing Authentication, Integrity, and Non-Repudiation (NOT Confidentiality!).\nAt power-on, BIOS (permanent firmware in Flash ROM/EEPROM) runs POST hardware checks, reads changeable boot settings & RTC clock from coin-battery-backed CMOS, and executes the Bootstrap Loader to launch the OS."
memoryHook: "Encrypt = Receiver's Public Key (secret envelope); Sign = Sender's Private Key (tamper-proof wax seal). BIOS = permanent Flash ROM checklist; CMOS = battery-backed sticky-note settings!"
version: 1
tags:
  - concepts
  - cybersecurity
  - digital-signature
  - cryptography
  - bios
  - cmos
  - post
---

## The Real-Life Story

Two pairs of terms get mixed up in almost every ICT exam — here is how to never confuse them again:

1. **Digital Signature vs. Encryption (Wax Seal vs. Padlocked Box):**
   - When you want **secrecy (Confidentiality)**, you lock a box with the **Receiver's Public Key** so only the receiver's private key can open it.
   - When you want a **Digital Signature**, you do the **exact opposite**: you hash your contract (like creating a DNA fingerprint of every character) and stamp it with **YOUR OWN Private Key**. Everyone on Earth can check your stamp with **YOUR Public Key** — proving *you* signed it (**Authentication**), nobody changed even 1 comma (**Integrity**), and you can't deny it later (**Non-Repudiation**). Note: the contract itself stays readable unless you *also* encrypt it!
2. **BIOS vs. CMOS (Dashboard Manual vs. Coin-Battery Clock):**
   - When you press Power, RAM is blank. **BIOS** is the permanent pre-flight firmware burned into motherboard **Flash ROM/EEPROM** that wakes up first, runs **POST** (Power-On Self-Test, beeping if RAM/GPU is missing), and loads the OS (**Bootstrapping**).
   - **CMOS** is the tiny coin-battery-powered memory (`CR2032`) storing your **changeable preferences** (boot drive order, USB enable/disable, and the Real-Time Clock). Pulling the CMOS battery resets your *settings*, NOT the BIOS firmware itself!

## Classic Exam Traps

- **Key-Direction Trap:** Never write *"Digital Signature uses the Receiver's Public Key"* — it strictly signs with the **Sender's Private Key** and verifies with the **Sender's Public Key**!
- **CIA Triad Trap:** A plain Digital Signature does **NOT** provide **Confidentiality** — only **Authentication, Integrity, and Non-Repudiation**.
- **BIOS Storage Trap:** Modern BIOS/UEFI firmware lives in non-volatile **EEPROM / Flash ROM**, NOT volatile RAM — while the **CMOS** settings chip relies on the motherboard coin battery.
