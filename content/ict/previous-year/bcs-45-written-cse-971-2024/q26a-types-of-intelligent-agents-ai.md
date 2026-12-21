---
id: bcs45-cse-q26a
title: Types of Intelligent Agents in AI & Their Tasks
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: Artificial Intelligence & ML
topic: Intelligent Agents & Agent Architectures
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 32
hasErrata: false
inMistakeVault: false
quickSummary: "1. An Intelligent Agent perceives its environment through Sensors and acts upon it through Actuators to maximize its performance measure (defined via PEAS: Performance, Environment, Actuators, Sensors).\n2. The 5 canonical AI Agent types (in increasing order of intelligence): Simple Reflex (current percept only, if-then rules), Model-Based Reflex (adds internal world state for partial observability), Goal-Based (plans actions to reach explicit goals), Utility-Based (scores states numerically to pick the BEST/happiest outcome under trade-offs), and Learning Agent (improves via Critic, Learning Element, Performance Element & Problem Generator).\n3. Real-world autonomous systems (e.g., self-driving cars) are often Hybrid Agents combining reactive reflexes with planning and learning."
memoryHook: "Climb the 5-step AI Agent ladder (S-M-G-U-L): Simple Reflex reacts now -> Model-Based remembers hidden state -> Goal-Based plans ahead -> Utility-Based picks the happiest trade-off -> Learning Agent improves from experience."
version: 1
tags:
  - ai-ml
  - intelligent-agents
  - peas
  - agent-architectures
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What are the **types of Agents in AI**? Write their **tasks**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine upgrading a **Self-Driving Taxi** through 5 generations of intelligence:

1. **Simple Reflex Taxi:** Only obeys instant `IF-THEN` rules based on what its front camera sees *right this second* (`IF brake-light ahead THEN press brake`). Zero memory -- gets stuck if a dust cloud hides the road for 2 seconds!
2. **Model-Based Reflex Taxi:** Keeps an **internal mental map** of where nearby cars were 2 seconds ago even when momentarily blocked behind a bus (**handles partial visibility**).
3. **Goal-Based Taxi:** Knows the passenger's destination (*"Reach Shahjalal Airport"*) and uses **search/planning** to choose turns that lead to that goal.
4. **Utility-Based Taxi:** Two routes both reach the airport, so it assigns a **happiness/utility score** weighing *speed, fuel cost, toll fee, and passenger comfort* -- picking the **optimal** route, not merely *any* route!
5. **Learning Taxi:** Watches traffic patterns every week, notices *"Gulshan-2 jams at 5 PM"*, takes feedback from passenger ratings (**Critic**), and continuously upgrades its own driving strategy (**Learning Element**).

## What Is an Intelligent Agent?

An **AI Agent** is any entity that perceives its **environment** through **Sensors** and acts upon that environment through **Actuators** to achieve a target **Performance Measure** (**PEAS**: *Performance, Environment, Actuators, Sensors*).

```text
                    +---------------------------------+
    Percepts        |         INTELLIGENT AGENT       |
  ----------------->| [Sensors] -> [Agent Program] -> |---> Actions
  (Environment)     |              (Rules/Model/Goal) |    [Actuators]
  <-----------------|                                 |<---
                    +---------------------------------+
```

## The Five Canonical Types of AI Agents & Their Tasks

### 1. Simple Reflex Agent
- **Core Mechanism:** Maps the **current percept directly to an action** using hardcoded **Condition-Action (`IF-THEN`) rules**, completely ignoring percept history.
- **Tasks:** Performs fast, stateless reactive tasks in **fully observable environments** where the current sensor reading contains everything needed to act.
- **Examples:** Thermostat (`if temp < 20C -> heater ON`), automatic sliding door, basic vacuum robot (`if tile == dirty -> suck`).
- **Limitation:** Fails or enters infinite loops in **partially observable** environments.

### 2. Model-Based Reflex Agent
- **Core Mechanism:** Maintains an **internal state (world model)** tracking aspects of the environment that cannot be observed right now, updated using two pieces of knowledge:
  1. How the world evolves independently of the agent.
  2. How the agent's own actions affect the world.
- **Tasks:** Operates reliably in **partially observable environments** by combining current percepts with stored internal state before applying condition-action rules.
- **Examples:** Automated lane-change assistant remembering a car in its blind spot; Roomba tracking which rooms it already cleaned.

### 3. Goal-Based Agent
- **Core Mechanism:** Augments the internal world model with explicit **Goal information** describing desirable target states, and uses **Search & Planning** to ask *"What happens if I take action A, and will it bring me closer to my goal?"*
- **Tasks:** Solves multi-step sequential decision problems where a single reflex rule is insufficient; flexible because changing the goal immediately changes behavior without rewriting every rule.
- **Examples:** GPS navigation finding a path to a destination; chess-opening planner; warehouse robot delivering a parcel to Dock B.

### 4. Utility-Based Agent
- **Core Mechanism:** Replaces binary *Goal Met / Not Met* with a real-valued **Utility Function** $U(\text{state}) \in \mathbb{R}$ measuring **how desirable ("happy")** a state is, then chooses the action that maximizes **Expected Utility**.
- **Tasks:** Resolves **conflicting goals** (e.g., speed vs. safety vs. fuel economy) and makes optimal rational decisions under **uncertainty** (probabilistic outcomes).
- **Examples:** Ride-sharing dynamic routing balancing ETA, traffic risk, and fare; algorithmic portfolio trading; autonomous vehicles balancing safety and travel time.

### 5. Learning Agent
- **Core Mechanism:** Improves its performance over time through experience in initially unknown environments, structured into **4 conceptual components**:
  1. **Performance Element:** Chooses external actions (acts like any of the agents above).
  2. **Critic:** Evaluates how well the agent is performing against a fixed performance standard and provides feedback.
  3. **Learning Element:** Modifies the Performance Element using feedback from the Critic to improve future behavior.
  4. **Problem Generator:** Suggests exploratory actions that yield new informative experiences (exploration vs. exploitation).
- **Tasks:** Adapts autonomously to changing or unknown environments without manual reprogramming.
- **Examples:** Spam filters adapting to new phishing patterns, recommendation engines, Reinforcement Learning game bots (AlphaGo).

*(Note: **Hybrid Agents** combine multiple paradigms -- e.g., fast reactive reflex layers for emergency obstacle braking underneath deliberative goal/utility/learning layers for route planning.)*

## Summary Comparison Table

| Agent Type | Uses Percept History / State? | Uses Goals? | Uses Numeric Utility? | Adapts Over Time? | Best Environment Fit |
|---|---|---|---|---|---|
| **Simple Reflex** | No (current percept only) | No | No | No | Fully observable, static |
| **Model-Based Reflex** | **Yes** (internal world model) | No | No | No | Partially observable |
| **Goal-Based** | **Yes** | **Yes** | No | No | Sequential planning tasks |
| **Utility-Based** | **Yes** | Implicit via utility | **Yes** ($U(s)$) | No | Conflicting goals / stochastic |
| **Learning Agent** | **Yes** | Optional | Optional | **Yes** (Critic + Learner) | Unknown / dynamic environments |

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Define an Intelligent Agent with the **Sensors -> Agent Program -> Actuators** diagram (and mention **PEAS**), (2) explain all **5 Russell & Norvig agent types** in ascending order of sophistication with explicit **Tasks + 1 real-world example** each (optionally mention Hybrid Agents as #6), and (3) close with the compact summary comparison matrix.
- **MCQ Trap 1 (Which Agent Handles Partial Observability?):** The **Model-Based Reflex Agent** (because it maintains an internal state). A **Simple Reflex Agent** requires a **fully observable** environment!
- **MCQ Trap 2 (Goal-Based vs. Utility-Based):** A **Goal-Based** agent only distinguishes *"reached goal vs. not reached"* (binary); a **Utility-Based** agent ranks *how good/efficient/safe* each outcome is (continuous score) and handles trade-offs under uncertainty.
- **MCQ Trap 3 (4 Components of a Learning Agent):** Memorize all four: **Learning Element, Performance Element, Critic, Problem Generator** -- MCQs frequently ask *"Which component suggests exploratory actions?"* $\to$ **Problem Generator**!
