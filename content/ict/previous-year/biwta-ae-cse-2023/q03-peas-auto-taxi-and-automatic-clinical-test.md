---
id: biwta-2023-q3
title: PEAS Description for (a) Automated Taxi and (b) Automatic Clinical Test
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: Artificial Intelligence & ML
topic: Intelligent Agents & PEAS
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. PEAS defines an intelligent agent's task environment using four parts: Performance measure (how success is scored), Environment (world around it), Actuators (how it acts), and Sensors (how it perceives).\n2. Auto Taxi: P = safe, fast, legal, comfortable, profitable trips; E = roads, traffic, pedestrians, weather, customers; A = steering, accelerator, brake, horn, signals, display; S = cameras, LiDAR/radar, GPS, speedometer, microphone.\n3. Automatic Clinical Test: P = high accuracy, fast turnaround, low cost, patient safety; E = lab room, blood/tissue samples, reagents, technicians; A = robotic pipettes/analyzers, screen/printer report, alerts; S = chemical/optical biosensors, temperature/humidity sensors, barcode scanner."
memoryHook: "Before hiring any robot worker, write its 4-line job card: How do we grade it (P), Where does it work (E), What hands does it move (A), and What eyes/ears does it read with (S)!"
version: 1
tags:
  - ai
  - intelligent-agents
  - peas
  - auto-taxi
  - clinical-test
  - biwta
  - buet
  - written
---

## Problem Statement

Write the **PEAS** description for:
- **(a) Auto taxi** (Automated taxi driver)
- **(b) Automatic clinical test** (Automated medical diagnostic system)

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Hiring Two Smart Assistants:** Imagine a hospital director and a ride-sharing company boss both want to build a fully automatic machine—one to drive a yellow cab through Dhaka traffic, and the other to run blood tests inside a clinic lab. Before building either machine, an engineer sits down and asks the exact same four plain-English questions for both:
1. **How will we judge if it did a great job?** (Its report card!)
2. **Where does it operate, and what messy real-world things surround it?** (Its workplace!)
3. **What physical "hands and voice" does it have to take action?** (Its muscles!)
4. **What "eyes and ears" does it use to see what is happening?** (Its senses!)

**Scene 2 -- The Self-Driving Cab:**
- Its **report card** checks whether the passenger reached the right stop safely, quickly, legally, comfortably, and without wasting fuel.
- Its **workplace** is chaotic city streets packed with rickshaws, traffic lights, potholes, rain, pedestrians, and passengers.
- Its **muscles** are the steering wheel, gas pedal, brake, turn indicators, horn, and the dashboard screen that talks to the passenger.
- Its **senses** are cameras watching lanes, distance scanners spotting nearby cars, GPS tracking location, speedometer reading speed, and a microphone hearing the destination.

**Scene 3 -- The Automatic Lab Machine:**
- Its **report card** checks whether the test result is accurate (no false alarms or missed diseases), fast, low-cost, and safe for samples.
- Its **workplace** is a clinical laboratory filled with blood or tissue tubes, chemical reagents, lab technicians, and patient records.
- Its **muscles** are robotic arms/pipettes that mix samples, incubators/analyzers that run reactions, and a monitor/printer that outputs the final medical report or sounds an urgent alert.
- Its **senses** are optical/chemical detectors measuring blood markers, barcode scanners reading patient labels, and temperature/humidity probes keeping lab conditions steady.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Smart self-running machine (cab or lab tester) | **Intelligent Agent** — perceives its world and acts rationally to achieve goals. |
| The 4-question design checklist | **PEAS Framework** (**P**erformance, **E**nvironment, **A**ctuators, **S**ensors). |
| The machine's report card (how success is graded) | **Performance Measure (P)** — objective criteria evaluating agent behavior. |
| The workplace and external world around it | **Environment (E)** — external objects, people, and conditions the agent interacts with. |
| The machine's hands, pedals, screens, and speakers | **Actuators (A)** — mechanisms that execute actions on the environment. |
| The machine's eyes, ears, cameras, and probes | **Sensors (S)** — hardware/inputs that perceive state information from the environment. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (a) PEAS Description for an Automated Taxi (Auto Taxi)

| PEAS Component | Specific Elements for Auto Taxi |
|---|---|
| **P — Performance Measure** | Safety (zero accidents), reaching the correct destination, fast travel time, obeying traffic laws, passenger comfort, fuel/energy efficiency, maximizing fare profit. |
| **E — Environment** | City roads, highways, lanes, traffic signals, other vehicles, pedestrians, cyclists, weather/lighting conditions, passengers, and payment systems. |
| **A — Actuators** | Steering wheel, accelerator, brake, gear/transmission control, turn signals, headlights, horn, cabin display/speaker (for route and fare info), digital payment interface. |
| **S — Sensors** | Cameras (lane/sign detection), LiDAR & radar/sonar (obstacle distance), GPS (navigation), speedometer, odometer, accelerometer, engine sensors, passenger microphone/touchscreen. |

### (b) PEAS Description for an Automatic Clinical Test System

| PEAS Component | Specific Elements for Automatic Clinical Test |
|---|---|
| **P — Performance Measure** | High diagnostic accuracy (minimal false positives and false negatives), fast turnaround time, cost-effectiveness, sample integrity/hygiene, and clear reporting. |
| **E — Environment** | Clinical laboratory setting, patient biological samples (blood, urine, tissue), chemical reagents, testing trays, lab technicians, and hospital information system (HIS). |
| **A — Actuators** | Robotic sample-handling arms/pipettes, centrifuge/mixer/incubator controls, reagent dispensers, display monitor/printer for test results, alert/alarm system for critical values. |
| **S — Sensors** | Optical/chemical biosensors (detecting biomarkers, glucose, cells, etc.), barcode/RFID reader (patient sample ID), temperature and humidity sensors, liquid-level and pressure sensors. |

### Why This Works & Why Not

- **Why PEAS must be designed BEFORE writing AI algorithms:** The agent's algorithm depends heavily on its PEAS environment. An Auto Taxi operates in a **partially observable, dynamic, stochastic, continuous** world (requiring real-time vision and planning), whereas an Automatic Clinical Test operates in a much more **controlled, structured** lab environment.
- **Why mixing up Sensors and Actuators loses marks:** A **Sensor** brings information *into* the agent (e.g., camera, GPS, chemical probe). An **Actuator** pushes an action *out* into the world (e.g., brake, robotic pipette, display screen). A touchscreen acts as both (touch input = sensor; visual screen = actuator), so name the direction clearly!
- **Why "Agent" is NOT part of PEAS:** PEAS stands strictly for **P**erformance, **E**nvironment, **A**ctuators, **S**ensors—the four letters describe the *task environment* of the agent.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Briefly expand the acronym **PEAS** (`Performance measure`, `Environment`, `Actuators`, `Sensors`).
2. Draw two clean 4-row tables (or clearly bulleted P/E/A/S lists): one for **(a) Auto Taxi** and one for **(b) Automatic Clinical Test**.
3. Give **3 to 5 concrete, domain-specific points** in every single cell—avoid vague filler like "good performance" or "various sensors".

### High-Yield Exam Traps
1. **Confusing Actuators with Sensors:** Putting `GPS` or `Camera` under Actuators (they only *read* data—they are Sensors!) or putting `Brake` / `Display screen` under Sensors (they *act/output*—they are Actuators!).
2. **Forgetting Trade-Offs in Performance Measure:** Mentioning only "speed" for Auto Taxi or only "low cost" for Clinical Test misses safety and accuracy, which are the primary criteria examiners check.
3. **Leaving Out Human/External Actors from Environment:** In an Auto Taxi, *passengers, pedestrians, and other drivers* belong in the Environment; in a Clinical Test, *samples, reagents, and lab staff* belong in the Environment.
