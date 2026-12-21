---
id: bcs45-ict281-q28a
title: Major Domains & Applications of Artificial Intelligence (AI)
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: AI & Machine Learning
topic: AI Domains & Real-World Applications
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. Artificial Intelligence unites six major domains modeling distinct human faculties: Machine Learning (pattern learning from data), Natural Language Processing (text/speech understanding), Computer Vision (interpreting images/video), Robotics (physical sensing and actuation), Expert Systems (rule-based specialist reasoning), and Planning & Optimization (scheduling and routing).\n2. Expert Systems rely on two core components -- a Knowledge Base (facts + IF-THEN rules) and an Inference Engine (forward/backward chaining).\n3. Modern real-world applications combine these domains across medical imaging, fraud detection, voice assistants, autonomous vehicles, factory robots, and GPS logistics."
memoryHook: "Picture a monsoon emergency hospital staffed by six smart helpers: the experience learner (ML), multilingual receptionist (NLP), scan inspector (Vision), medicine cart (Robotics), checklist consultant (Expert System), and ambulance strategist (Planning)."
version: 2
tags:
  - ai-ml
  - machine-learning
  - nlp
  - computer-vision
  - robotics
  - expert-systems
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Explain the **different domains of Artificial Intelligence (AI)** with real-world examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Listening, Seeing, and Moving:** Imagine a busy regional hospital during a monsoon emergency setting up a team of smart automated helpers. No single talent can run the hospital alone, so six distinct skills are built. At the reception desk, a multilingual voice helper listens to anxious callers speaking in Bangla and English, grasps their symptoms, and writes neat intake summaries. Down the hall in radiology, a sharp-eyed optical inspector examines thousands of chest scans to flag faint suspicious shadows that fatigued staff might overlook. Along the corridors, a wheeled supply cart navigates smoothly around stretchers and uses a steady mechanical arm to deliver medicine trays safely to each ward.

**Scene 2 -- Learning, Advising, and Strategizing:** Behind the scenes, an experience tracker studies ten years of past patient charts to spot early warning patterns before a fever turns critical -- growing sharper automatically with every new case without anyone rewriting rules by hand. Beside it sits a policy consultant built from decades of strict senior-doctor checklists: whenever symptom A and lab result B appear together, it immediately deduces the exact treatment protocol and explains why. Meanwhile, a dispatch strategist coordinates twelve ambulances across flooded city roads, calculating the fastest conflict-free routes and driver shifts.

**Scene 3 -- Why One Faculty Is Never Enough:** A medicine cart that moves smoothly cannot understand a caller's spoken plea, and a rigid checklist cannot discover an unexpected disease pattern hiding inside messy raw records. Bringing all six faculties together turns isolated gadgets into a truly capable intelligent system.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Overall team of six smart hospital helpers | **Artificial Intelligence (AI)** -- the broad discipline of building systems that perceive, reason, learn, and act intelligently. |
| Experience tracker discovering patterns from 10 years of charts | **Machine Learning (ML) & Deep Learning** -- algorithms that learn statistical patterns and improve automatically from data. |
| Multilingual receptionist understanding calls and writing summaries | **Natural Language Processing (NLP)** -- enables machines to parse, translate, summarize, and generate human text and speech. |
| Sharp-eyed optical inspector scanning chest images | **Computer Vision (CV)** -- extracts meaningful objects, features, and diagnoses from digital images and video streams. |
| Wheeled corridor cart with a steady mechanical delivery arm | **Robotics** -- integrates sensors, spatial perception, control algorithms, and physical actuators to act in the real world. |
| Policy consultant applying strict clinical checklists with reasons | **Expert Systems** -- combines a **Knowledge Base** (facts + `IF-THEN` rules) with an **Inference Engine** to replicate specialist decisions. |
| Ambulance dispatch strategist coordinating routes and shifts | **Planning, Search & Optimization** -- computes optimal action sequences and schedules under real-world constraints. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Architectural Overview of AI Domains

```text
                       +---------------------------------+
                       |   ARTIFICIAL INTELLIGENCE (AI)  |
                       +----------------+----------------+
                                        |
      +-------------+------------+------+------+------------+-------------+
      |             |            |             |            |             |
      v             v            v             v            v             v
 [Machine       [Natural      [Computer    [Robotics]   [Expert       [Planning &
  Learning]      Language      Vision]      Sensors +    Systems]      Optimization]
  Sup/Unsup/RL   Processing]   CNNs / ViT   Actuators    KB + Engine   Search / CSP
```

### The Six Core Domains of Artificial Intelligence

#### 1. Machine Learning (ML) & Deep Learning
Builds mathematical models that learn patterns directly from historical data rather than relying solely on explicitly programmed `if-else` rules.
- **Three Core Learning Paradigms:**
  - **Supervised Learning:** Learns a mapping from labeled input-output pairs (e.g., spam filtering, bank loan default prediction, house-price regression).
  - **Unsupervised Learning:** Discovers hidden structure in unlabeled data (e.g., customer clustering, network anomaly detection).
  - **Reinforcement Learning (RL):** An agent learns an optimal policy through trial-and-error rewards and penalties (e.g., AlphaGo, robotic walking, dynamic pricing).
- **Deep Learning:** Uses multi-layer artificial neural networks to learn hierarchical features directly from raw audio, images, and text.

#### 2. Natural Language Processing (NLP)
Bridges the gap between human language and computer representation so machines can comprehend, translate, and produce text and speech.
- **Core Tasks:** Tokenization, sentiment analysis, named-entity recognition (NER), machine translation, speech-to-text (ASR), and generative conversation via Large Language Models (LLMs).
- **Real-World Applications:** Bangla-to-English neural translation, customer-support chatbots, automated legal/medical document summarization, and voice assistants.

#### 3. Computer Vision (CV)
Enables systems to interpret visual data from cameras, medical scanners, satellites, and LiDAR sensors.
- **Core Techniques:** Image classification, object detection, semantic segmentation, and Optical Character Recognition (OCR) using Convolutional Neural Networks (CNNs) and Vision Transformers (ViTs).
- **Real-World Applications:** Early tumor detection in MRI/X-ray imaging, facial authentication, license-plate recognition, industrial assembly-line defect inspection, and lane/pedestrian tracking in self-driving cars.

#### 4. Robotics
Combines AI perception, localization, and decision-making with electro-mechanical hardware (sensors, motors, grippers) to manipulate physical environments autonomously or semi-autonomously.
- **Core Techniques:** Simultaneous Localization and Mapping (SLAM), inverse kinematics, PID + RL motion control, and sensor fusion.
- **Real-World Applications:** Automotive welding arms, automated warehouse picking robots, precision surgical assistants, agricultural spraying drones, and planetary rovers.

#### 5. Expert Systems
Knowledge-based AI programs engineered to emulate the specialized reasoning of a human domain expert in well-defined fields.
- **Core Architecture:**
  1. **Knowledge Base:** Stores structured domain facts and heuristic `IF-THEN` production rules.
  2. **Inference Engine:** Applies logical reasoning via **forward chaining** (data-driven: facts $\to$ conclusion) or **backward chaining** (goal-driven: hypothesis $\to$ verify supporting facts).
  3. **Explanation Facility & User Interface:** Justifies *why* a recommendation was made for auditability.
- **Real-World Applications:** Clinical diagnostic rule checkers (historically MYCIN for bacterial infections), automated tax compliance, insurance underwriting, and telecom network fault isolation.

#### 6. Planning, Search & Optimization
Finds sequences of actions or resource allocations that satisfy strict constraints while minimizing cost or time.
- **Core Techniques:** Heuristic state-space search (A\*, IDA\*), Constraint Satisfaction Problems (CSP), linear/integer programming, and adversarial game search (Minimax with Alpha-Beta pruning).
- **Real-World Applications:** Real-time GPS shortest-path routing, airline crew and gate scheduling, supply-chain delivery optimization, and strategic board-game engines.

### Domain Comparison Matrix

| AI Domain | Human Parallel | Primary Mechanism | Everyday Applications |
|---|---|---|---|
| **Machine Learning** | Learning from experience | Statistical models, Neural Nets | Credit fraud detection, recommendation feeds |
| **NLP** | Ears, mouth & reading | Transformers, language models | Chatbots, translation, voice transcription |
| **Computer Vision** | Eyes & visual cortex | CNNs, Vision Transformers | Medical scan screening, Face ID, OCR |
| **Robotics** | Hands, legs & reflexes | SLAM, motion planning, actuators | Warehouse bots, surgical robots, drones |
| **Expert Systems** | Senior specialist consultant | Knowledge Base + Inference Engine | Clinical rule alerts, fault troubleshooting |
| **Planning & Optimization** | Operations strategist | A\* search, CSP, scheduling | Maps navigation, flight & delivery routing |

### Why This Works & Why Not

- **Why AI Splits Into Specialized Domains:** Perception (noisy pixels and audio waves), symbolic reasoning (strict regulatory rules), and physical actuation (real-time physics) require completely different mathematical representations. Decomposing AI into focused domains allows breakthroughs in one area (such as deep visual encoders) to plug directly into others (such as Robotics).
- **Why Rule-Based Expert Systems Alone Fail on Perception:** Hand-writing `IF-THEN` rules to recognize a cat or understand spoken Bangla across millions of lighting conditions and accents is practically impossible -- **Machine Learning** excels precisely where rules are too messy to code manually.
- **Why Pure Machine Learning Alone Is Not Always Enough:** Statistical models can hallucinate or miss hard legal/safety constraints without guarantees. When strict deterministic compliance or provably optimal schedules are required, **Expert Systems** and **Planning/Optimization** algorithms remain indispensable.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. Begin with a crisp 1-sentence umbrella definition of Artificial Intelligence.
2. Present **6 clearly numbered domains** (ML, NLP, Computer Vision, Robotics, Expert Systems, Planning & Optimization).
3. Under each domain, include: (a) a 1-sentence definition, (b) 1–2 core techniques/subtypes, and (c) 2 concrete real-world examples.
4. Close with a compact summary table so the examiner can verify completeness at a glance.

### High-Yield Exam Traps
- **Trap 1 -- Expert System Core Parts:** Always name the two mandatory components -- **Knowledge Base** and **Inference Engine** (plus forward vs. backward chaining) -- as this is frequently tested directly in written sub-questions and MCQs.
- **Trap 2 -- Equating All of AI With Machine Learning:** AI is broader than ML; Expert Systems and Heuristic Planning/Search are classic AI domains that do not necessarily learn from training data.
- **Trap 3 -- Mixing Up NLP and Speech-Only Systems:** NLP covers *both* written text understanding/generation and spoken language processing, not just voice assistants.
