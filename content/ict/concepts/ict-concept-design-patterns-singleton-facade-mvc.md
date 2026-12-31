---
id: ict-concept-design-patterns-singleton-facade-mvc
title: Design Patterns — Singleton, Facade, and MVC
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Software Engineering
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Singleton guarantees a class has ONLY ONE shared global instance (like one office printer spooler or DB connection pool) via a private constructor + static getInstance().
  Facade hides a messy multi-subsystem wiring closet behind ONE clean front switchboard; MVC splits an app cleanly into Model (data/rules), View (screen UI), and Controller (traffic coordinator).
memoryHook: "Singleton = 1 master key only; Facade = 1 hotel concierge hiding 10 departments; MVC = Kitchen (Model), Menu/Plate (View), Waiter (Controller)!"
version: 1
tags:
  - concepts
  - software-engineering
  - design-patterns
  - singleton
  - facade
  - mvc
---

## The Real-Life Story

Walk into a grand five-star hotel and you will see all three famous design patterns running side by side:
- **Singleton (One Single General Manager):** The hotel cannot have 5 conflicting General Managers running separate rulebooks! The constructor door is locked (`private`), and anyone who asks for the boss (`getInstance()`) always gets the **exact same single manager**.
- **Facade (The Front-Desk Concierge):** When Rahim checks in and asks for *"Airport pickup + dinner reservation + laundry"*, he does NOT call the garage, the kitchen, and the laundry basement separately. He calls **one friendly front-desk concierge**, who coordinates all 3 messy departments silently behind the scenes!
- **MVC (The Restaurant Trio):** **Model** is the kitchen holding raw ingredients & recipes (data & business logic); **View** is the neatly plated dish shown to the customer (UI); **Controller** is the waiter carrying orders from the table to the kitchen and bringing plates back!

## Exam-Ready Contrast

| Pattern | Category | Real-Life Picture | Classic Use Case |
|---|---|---|---|
| **Singleton** | Creational | Only 1 General Manager (`private` constructor) | Logger, Config Manager, DB Connection Pool |
| **Facade** | Structural | 1 Hotel Concierge hiding complex departments | `ShapeMaker` / unified API wrapper over subsystems |
| **MVC** | Architectural | Kitchen (Model) + Plate (View) + Waiter (Controller) | Web apps (Django, Spring MVC, Laravel, Rails) |
