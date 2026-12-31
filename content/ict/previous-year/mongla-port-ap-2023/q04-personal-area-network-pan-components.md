---
id: mongla-ap-2023-q4
title: Personal Area Network (PAN) and Its Essential Components
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network Types (PAN, LAN, MAN, WAN)
category: previous-year
itemType: written
difficulty: easy
examSlug: mongla-port-ap-2023
examInstitute: Mongla Port Authority
examPost: Assistant Programmer
examYear: 2023
examAuthority: Mongla Port Authority
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A PAN (Personal Area Network) is the smallest computer network type, connecting personal devices within one person's immediate workspace (~1 to 10 meters) — such as a phone, smartwatch, Bluetooth earbuds, and laptop.
  Its core components: Personal Devices, Short-Range Communication Links (Bluetooth, Zigbee, NFC, USB), Protocol Stack/Drivers, Security (pairing/encryption), and Power Supply.
memoryHook: "PAN = your personal bubble (~10 meters around your body): phone + earbuds + smartwatch talking via Bluetooth, NFC, or USB!"
tags:
  - pan
  - bluetooth
  - zigbee
  - usb
  - networking
---

## Problem Statement

What is a Personal Area Network (PAN)? What are the needed components of a PAN? Explain.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim sits at his study desk wearing wireless earbuds and a fitness smartwatch, with his smartphone next to his laptop and a small printer plugged in via cable.

Notice that ALL of these gadgets belong to **one person** and sit within arm's reach — barely 1 to 10 meters apart! They don't need a city-wide telecom tower or an office server room just to send music from Rahim's phone to his earbuds or copy photos from his phone to his laptop.

Instead, they form a **tiny private personal bubble** around Rahim using short-range wireless waves (like Bluetooth) or short desk cables (like USB), secured with a quick pairing code so the stranger sitting across the street cannot hijack his speaker!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The ~10-meter private device bubble around one person | **PAN** (Personal Area Network — Wired PAN or **WPAN**) |
| Phone, laptop, smartwatch, wireless earbuds | **Personal Endpoint Devices** |
| Short-range invisible waves / desk cables | **Bluetooth (IEEE 802.15.1)**, **Zigbee (802.15.4)**, **NFC**, **Infrared**, **USB** |
| Pairing PIN keeping nearby strangers out | **PAN Security** (Pairing, Authentication, AES Encryption) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

A **Personal Area Network (PAN)** is an ultra-short-range network (typically **1–10 meters**) centered around an individual person's workspace to connect personal computing and wearable devices directly with minimal power and setup.

### Essential Components of a PAN
1. **Personal Devices (Nodes):** Smartphones, laptops, tablets, smartwatches, wireless earbuds, keyboards, mice, fitness trackers, and portable printers.
2. **Communication Technologies (Wired & Wireless):**
   - **Bluetooth (IEEE 802.15.1):** 2.4 GHz short-range WPAN (~10 m) for audio, peripherals, and file sharing.
   - **Zigbee (IEEE 802.15.4):** Ultra-low-power mesh WPAN for smart-home sensors and IoT bulbs.
   - **NFC / Infrared (IrDA):** Ultra-close contact/line-of-sight links (mobile payments, TV remotes).
   - **USB / Thunderbolt:** High-speed **wired PAN** connections for storage, printers, and tethering.
3. **Protocol Stack & Device Drivers:** OS drivers and PAN protocol layers (physical, link, application profiles like Bluetooth A2DP/HID) so devices understand each other.
4. **Security Controls:** Device pairing, PIN/passkey authentication, and link-layer encryption to prevent eavesdropping or bluejacking.
5. **Power Supply:** Built-in rechargeable batteries (optimized for low power like BLE) or bus power (USB).

### Quick Network Scale Comparison
`PAN (~10 m)` < `LAN (1 building)` < `MAN (1 city)` < `WAN (countries / Internet)`

### Why This Works & Why Not
- **Why PAN uses Bluetooth/Zigbee instead of cellular or high-power Wi-Fi:** Tiny earbuds and smartwatches have tiny batteries — PAN protocols trade long distance for ultra-low energy consumption.

## 4. Written Exam Blueprint & Common Traps

1. **Define PAN cleanly** (~1–10 meters around one individual; both Wired PAN and Wireless WPAN).
2. **List 5 clear components:** Devices, Communication Tech (Bluetooth, Zigbee, USB), Drivers/Protocol Stack, Security, Power Supply.
3. **Common Trap:** Mixing up **IEEE 802.15 (WPAN: Bluetooth/Zigbee)** with **IEEE 802.11 (WLAN: Wi-Fi)**!
