---
id: mongla-ap-2023-q3
title: How WiMAX Technology Works (IEEE 802.16)
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communications
topic: Wireless Broadband (WiMAX / IEEE 802.16)
category: previous-year
itemType: written
difficulty: easy
examSlug: mongla-port-ap-2023
examInstitute: Mongla Port Authority
examPost: Assistant Programmer
examYear: 2023
examAuthority: Mongla Port Authority
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  WiMAX (Worldwide Interoperability for Microwave Access, IEEE 802.16) is a wide-area wireless broadband (WMAN) technology that beams high-speed internet up to ~50 km from a central Base Station (BS) to Subscriber Stations (CPE) using microwave radio links.
  It achieves strong throughput and multipath resistance via OFDM/SOFDMA modulation, Point-to-Multipoint (PMP) topology, strict QoS scheduling, and mobile handover support.
memoryHook: "Wi-Fi covers one building (LAN); WiMAX is a giant city-wide Wi-Fi tower (MAN) beaming internet kilometers across neighborhoods without digging cables!"
tags:
  - wimax
  - ieee-802-16
  - ofdm
  - wireless-networking
---

## Problem Statement

How does WiMAX technology work? Explain its core mechanisms.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an entire town needs fast internet, but digging trenches to lay fiber cables to every remote farmhouse and riverbank office would cost a fortune and take years.

Instead, the ISP builds **one tall central radio tower** connected to the high-speed fiber backbone in town. Every home and office simply clips a **small rooftop receiver box** pointing toward that tower!

To keep signals crystal clear even when radio waves bounce off trees and tin roofs, the tower slices the airwaves into hundreds of neat parallel mini-channels (so echoes don't garble the data), serves dozens of homes simultaneously from that one tower, gives emergency voice/video calls express priority over big file downloads, and smoothly hands mobile users from Tower A to Tower B as they drive across town!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Tall central radio tower wired to fiber backbone | **WiMAX Base Station (BS)** |
| Small rooftop/indoor receiver box at home or office | **Subscriber Station (SS) / CPE** (Customer Premises Equipment) |
| Slicing radio waves into parallel echo-proof mini-channels | **OFDM / SOFDMA Modulation** |
| One tower serving many houses at once | **Point-to-Multipoint (PMP)** Topology |
| Giving voice/video calls express priority over downloads | **Quality of Service (QoS)** Scheduling |
| Switching seamlessly from Tower A to Tower B while driving | **Handover / Mobility Management** (Mobile WiMAX — IEEE 802.16e) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

**WiMAX (Worldwide Interoperability for Microwave Access)** is an **IEEE 802.16** Wireless Metropolitan Area Network (**WMAN**) broadband standard designed for "last-mile" wireless connectivity across wide geographical areas (up to ~50 km fixed line-of-sight; ~5–15 km non-line-of-sight).

```text
  [ Fiber Backbone ] <---> [ WiMAX Base Station (Tower) ]
                              /          |           \
                        (Microwave Radio + OFDM/SOFDMA)
                            /            |             \
                     [ Home CPE ]  [ Office CPE ]  [ Mobile Device ]
```

### How WiMAX Operates (6 Core Mechanisms)
1. **Base Station to CPE Radio Transmission:** A central **Base Station (BS)** connects to the core fiber network and transmits high-speed microwave signals to fixed or mobile **Subscriber Stations (CPEs)**.
2. **OFDM / OFDMA Modulation:** Splits the radio band into many orthogonal narrowband subcarriers transmitted in parallel — dramatically reducing multipath fading and enabling non-line-of-sight (NLOS) links.
3. **Licensed & Unlicensed Spectrum:** Operates in licensed bands (e.g., 2.3 GHz, 2.5 GHz, 3.5 GHz for interference-free carrier service) or unlicensed bands (5.8 GHz for flexible private deployments).
4. **Point-to-Multipoint (PMP) & Backhaul Topology:** Serves hundreds of subscribers from a single sector antenna, or links two towers point-to-point as wireless backhaul.
5. **Built-in Quality of Service (QoS):** Connection-oriented MAC layer guarantees strict latency and bandwidth tiers for real-time VoIP, video, and best-effort web traffic.
6. **Mobility & Handover (802.16e):** Hands active sessions between neighboring base stations as mobile devices roam.

### Why This Works & Why Not
- **WiMAX vs. Wi-Fi vs. 4G LTE:** Wi-Fi (`802.11`) covers ~30–100 m (WLAN); WiMAX (`802.16`) covers kilometers (WMAN). Historically, Bangladesh ISPs (like Banglalion/Qubee) deployed WiMAX widely before **4G LTE / 5G** won global cellular adoption due to smartphone ecosystem support.

## 4. Written Exam Blueprint & Common Traps

1. **Expand WiMAX & Standard:** **Worldwide Interoperability for Microwave Access (IEEE 802.16)**.
2. **Cover 5 crisp points:** BS-to-CPE radio links, **OFDM**, Licensed/Unlicensed bands, **Point-to-Multipoint**, **QoS**, and **Handover**.
3. **Common Trap:** Confusing IEEE **802.16 (WiMAX)** with **802.11 (Wi-Fi)** or **802.15 (Bluetooth/Zigbee PAN)**!
