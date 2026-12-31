---
id: mongla-ap-2023-q1
title: Internet of Things (IoT) and Its Key Components
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Internet of Things (IoT)
category: previous-year
itemType: written
difficulty: easy
examSlug: mongla-port-ap-2023
examInstitute: Mongla Port Authority
examPost: Assistant Programmer
examYear: 2023
examAuthority: Mongla Port Authority
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  IoT (Internet of Things) is a network of physical objects ("things") embedded with sensors, actuators, software, and network connectivity so they collect real-world data and take automated actions over the internet.
  Its 4 core components: 1. Sensors/Devices -> 2. Connectivity (Wi-Fi/BLE/Zigbee/5G/LoRaWAN) -> 3. Data Processing (Edge/Cloud) -> 4. User Interface / Applications.
memoryHook: "IoT = Sense (thermometer) -> Send (Wi-Fi) -> Think (cloud brain) -> Act (turn on AC automatically)!"
tags:
  - iot
  - sensors
  - networking
  - embedded-systems
---

## Problem Statement

What is IoT (Internet of Things)? Briefly explain its key components.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim leaves home for work on a hot Dhaka afternoon and forgets to turn on his garden sprinkler. In an ordinary house, the plants dry out until he returns at night.

Now imagine his garden has a tiny **soil moisture probe** stuck in the dirt. Every 10 minutes, the probe feels that the soil is bone dry, whispers that reading over home Wi-Fi to a smart cloud helper, the helper sees *"Soil is below 20% and no rain is forecast!"*, and sends a signal back to a motorized water valve that opens for 5 minutes and pings Rahim's phone: *"Garden watered!"*

No human clicked a switch — everyday physical objects sensed the world, talked over the internet, made a decision, and acted automatically. That is **IoT**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Soil moisture probe & motorized water valve | **Devices / Things** (**Sensors** & **Actuators**) |
| Whispering readings over Wi-Fi / mobile signal | **Connectivity** (Wi-Fi, Bluetooth, Zigbee, LoRaWAN, 4G/5G, MQTT) |
| Cloud helper checking rules & weather forecast | **Data Processing / Cloud & Edge Analytics** |
| Notification & dashboard on Rahim's phone | **User Interface / Applications** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

**IoT (Internet of Things)** is a global ecosystem of interrelated physical devices embedded with sensors, microcontrollers, software, and network interfaces that collect, exchange, and act upon real-world data autonomously over the internet.

```text
[1. Sensors/Actuators] --(Wi-Fi/BLE/5G/MQTT)--> [2. Gateway/Connectivity]
         --> [3. Cloud / Edge Processing] --> [4. Dashboard / Automated Action]
```

### Four Core Components of an IoT Architecture
1. **Sensors / Devices ("Things"):** Collect physical measurements (temperature, GPS, heart rate, vibration) and use **actuators** (motors, relays, alarms) to act on the physical world.
2. **Connectivity:** Transfers sensor readings to gateways/cloud via low-power or high-speed links (**Bluetooth/BLE**, **Zigbee**, **Wi-Fi**, **LoRaWAN**, **Cellular 4G/5G/NB-IoT**) using lightweight protocols like **MQTT** and **CoAP**.
3. **Data Processing (Edge & Cloud):** Cleans, stores, and analyzes raw streams (from simple threshold alerts to AI anomaly detection).
4. **User Interface & Applications:** Mobile apps, web dashboards, alerts, and automated control loops (Smart Homes, Smart Port cargo tracking, Healthcare wearables, Precision Agriculture).

### Why This Works & Why Not
- **Why IoT devices often use MQTT instead of heavy HTTP:** Tiny battery-powered sensors need ultra-low bandwidth and publish/subscribe messaging to last months or years on a coin battery.
- **Biggest IoT Risk:** Weak default passwords and unpatched firmware turn millions of cameras/routers into **DDoS botnets** (like Mirai).

## 4. Written Exam Blueprint & Common Traps

1. **Define IoT cleanly** (network of sensor-equipped physical objects collecting and exchanging data over the internet).
2. **Explain the 4 pillars** (Devices/Sensors, Connectivity, Data Processing, User Applications) + give 2 real examples (Smart Ports, Smart Agriculture, Smart Health).
3. **Common Trap:** Forgetting **Actuators** — sensors only *read* the world, while actuators *change* it (opening valves, locking doors)!
