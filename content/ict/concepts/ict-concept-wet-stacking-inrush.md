---
id: ict-concept-wet-stacking-inrush
title: Generator Inrush Step-Load, Wet Stacking, ATS & N+1
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Infrastructure
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "During a data-center blackout, heavy cooling motors demand a huge startup jolt (Inrush Step-Load) like pushing a stalled truck uphill, while a diesel generator takes 10-15s to start -- so an ATS wakes it and a UPS/Rectifier bridges DC loads.\nRun diesel at 70-80% load: running below 30% causes Wet Stacking (unburned fuel gumming up the engine), and N+1 adds 1 spare unit."
memoryHook: "Inrush = heavy motor startup jolt (diesel handles 100% step-load); ATS + UPS bridge the 10-15s gap; size at 70-80% to avoid <30% Wet Stacking; N+1 = always keep 1 spare."
version: 1
tags:
  - concepts
  - infrastructure
  - data-center
  - wet-stacking
  - redundancy
---

## The Real-Life Story

Picture a giant **ice-cream factory (Data Center)** when city electricity cuts out:
- **Inrush / Step-Load Current:** Heavy AC chillers and pumps are inductive motors that yank a massive surge of power the instant they turn on -- like pushing a dead truck from standstill. Diesel engines have huge torque to absorb that 100% step load without choking.
- **ATS + UPS Bridge (The 10-15s Gap):** A diesel generator takes **10-15 seconds** to crank up, whereas servers crash in 1 millisecond. The **ATS (Automatic Transfer Switch)** detects the blackout automatically, while **UPS + Batteries** carry the load seamlessly for those 15 seconds.
- **Wet Stacking (Why Oversizing Backfires):** Buying a gigantic diesel generator and running it below **30% load** is like driving a sports truck at 5 km/h forever -- the engine stays too cool, unburned diesel oil gums up the exhaust (**Wet Stacking**), and ruins the engine. Ideal sweet spot: **70%-80% rated load**.
- **N+1 Redundancy:** If your facility needs 2 generators to run, install **3 generators (2 + 1 spare)** so maintenance or a single breakdown never melts the ice cream.
