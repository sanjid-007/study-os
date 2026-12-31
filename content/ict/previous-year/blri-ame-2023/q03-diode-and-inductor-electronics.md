---
id: blri-2023-q3
title: Diode and Inductor — Working Principles, Symbols & Applications
track: ict
trackLabel: ICT & Computer
subject: electronics
subjectLabel: Electronics & Communication
topic: Basic Electronic Components
itemType: written
category: previous-year
difficulty: easy
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Diode is a two-terminal P-N junction semiconductor that acts like a one-way valve: conducts easily in forward bias (above ~0.7 V for Si) and blocks current in reverse bias.\n2. An Inductor is a passive wire-coil component that stores energy in a magnetic field (E = 0.5 * L * I^2) and opposes sudden changes in current (v = L * di/dt, impedance XL = 2*pi*f*L).\n3. Diodes power AC-to-DC rectifiers, LEDs, and surge protection; Inductors power filters, chokes, transformers, and DC-DC converters."
memoryHook: "Diode = One-way street valve for current; Inductor = Heavy spinning flywheel that hates sudden speed changes and stores energy in a magnetic field!"
tags:
  - diode
  - inductor
  - electronics
  - semiconductor
  - pn-junction
  - blri
  - written
---

## Problem Statement

What are a **Diode** and an **Inductor**? Explain their working principles, circuit symbols, key properties, and practical applications.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The One-Way Water Check Valve (Diode):** Imagine a water pump filling a rooftop tank through a pipe. To stop water from rushing backward down the pipe when the pump turns off, the plumber installs a **one-way swing valve**:
- When water pushes **forward** with enough gentle pressure, the flap swings wide open and water flows freely.
- If water tries to push **backward**, the flap slams shut and blocks the reverse flow completely!

**Scene 2 -- The Heavy Spinning Waterwheel (Inductor):** Now imagine placing a **heavy iron waterwheel** inside another water channel.
- When you first open the tap, the heavy wheel resists starting up—it takes a moment to get spinning while soaking up energy in its motion.
- Once the water flows steadily, the wheel spins smoothly with almost zero drag!
- If you suddenly slam the tap shut, the spinning wheel keeps pushing water forward for a moment, fighting any **sudden change** in flow! Fast-jiggling ripples back and forth barely move the heavy wheel at all, while steady smooth flow passes right through.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT / Electronics Term & What It Does |
|---|---|
| One-way swing flap valve in a pipe | **Diode (P-N Junction Semiconductor)** — allows current from **Anode (+)** to **Cathode (-)**, blocks reverse flow. |
| Gentle push needed to crack the valve open | **Forward Barrier / Cut-in Voltage** ($\approx 0.7\text{ V}$ for Silicon, $\approx 0.3\text{ V}$ for Germanium). |
| Heavy iron waterwheel resisting sudden flow changes | **Inductor (Coil)** — passive component storing energy in a **magnetic field** and opposing changes in current ($v = L \frac{di}{dt}$). |
| Steady water passing smoothly vs. fast ripples getting blocked | **Inductive Reactance ($X_L = 2\pi f L$)** — near-short circuit for **DC** ($f = 0$), high opposition for **high-frequency AC**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Diode

- **Definition:** A **diode** is a two-terminal **nonlinear semiconductor device** (formed by joining P-type and N-type silicon/germanium) with two terminals: **Anode (`+`, P-side)** and **Cathode (`-`, N-side)**.
- **Symbol:**
  ```text
  Anode (+)  --->|---  Cathode (-)
  ```
- **Operating Modes:**
  1. **Forward Bias (Anode > Cathode):** Depletion region narrows; once applied voltage exceeds the cut-in threshold ($\approx 0.7\text{ V}$ for Si, $\approx 0.3\text{ V}$ for Ge), current flows freely.
  2. **Reverse Bias (Cathode > Anode):** Depletion region widens; current is blocked (except tiny microamp leakage) unless reverse breakdown voltage is exceeded.
- **Key Applications:**
  - **Rectification:** Converting AC to DC in phone chargers and power supplies (Half-wave, Full-wave Bridge rectifiers).
  - **Protection:** Freewheeling/flyback diodes protecting transistors from inductive voltage spikes; reverse-polarity protection.
  - **Specialized Diodes:** **Zener diode** (voltage regulation in reverse breakdown), **LED** (light emission), **Photodiode** (optical sensors).

### 2. Inductor

- **Definition:** An **inductor** is a two-terminal **passive electronic component** (typically a coiled copper wire around an air or ferromagnetic core) that stores energy in a **magnetic field** when electric current flows through it. Inductance $L$ is measured in **Henries ($\text{H}$)**.
- **Symbol:**
  ```text
  ---( )-( )-( )-( )---   (Coil with inductance L)
  ```
- **Governing Laws:**
  - **Voltage-Current Law (Faraday / Lenz's Law):**
    $$v(t) = L \frac{di(t)}{dt}$$
    An inductor generates a back-EMF opposing any *change* in current—current through an inductor cannot change instantaneously!
  - **Energy Stored in Magnetic Field:**
    $$E = \frac{1}{2} L I^2$$
  - **Inductive Reactance (AC Opposition):**
    $$X_L = 2\pi f L$$
    - For **DC** ($f = 0$): $X_L = 0\ \Omega$ -> ideal inductor acts like a **short circuit** (passes steady DC easily).
    - For **High-Frequency AC** ($f$ large): $X_L$ is large -> blocks high-frequency noise!
- **Key Applications:**
  - **Filters & Chokes:** Low-pass LC filters, power-supply ripple smoothing, RF noise suppression.
  - **Power Conversion:** Buck/Boost DC-DC converters and Switch-Mode Power Supplies (SMPS).
  - **Energy Transfer & Tuning:** Transformers (mutually coupled inductors), LC oscillator/radio tuning circuits.

### Quick Comparison Summary

| Feature | Diode | Inductor |
|---|---|---|
| **Component Type** | Active/nonlinear semiconductor (P-N junction) | Passive electromagnetic component (coil) |
| **Core Function** | Enforces **one-way** current flow | Opposes **changes** in current; stores magnetic energy |
| **Key Parameter / Unit** | Cut-in voltage ($V_f \approx 0.7\text{ V}$ for Si) | Inductance $L$ in **Henry ($\text{H}$)** |
| **Behavior on Steady DC** | Conducts (forward) or blocks (reverse) | Passes freely (ideal short circuit, $X_L = 0$) |
| **Primary Applications** | Rectifiers, LEDs, voltage regulators, surge clamping | Filters, chokes, SMPS, transformers, RF tuning |

### Why This Works & Why Not

- **Why a diode and an inductor are often paired together in real circuits (Flyback Protection!):** When you turn off a relay coil (an inductor), $di/dt$ becomes huge and negative, causing $v = L \frac{di}{dt}$ to spike to hundreds of volts and fry your microcontroller! Placing a **flyback diode** across the inductor gives that trapped magnetic energy a safe one-way return loop to dissipate gently!
- **Why an inductor is the exact electrical dual of a capacitor:** A **capacitor** stores energy in an *electric* field ($E = \frac{1}{2} C V^2$), opposes changes in *voltage*, and blocks DC while passing high-frequency AC. An **inductor** stores energy in a *magnetic* field ($E = \frac{1}{2} L I^2$), opposes changes in *current*, and passes DC while blocking high-frequency AC!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Diode** clearly (one-way P-N junction switch, forward vs. reverse bias, $0.7\text{ V}$ Si cut-in), draw its symbol (`--->|---`), and give 2–3 applications (rectifier, LED, Zener).
2. Define **Inductor** clearly (passive coil storing energy in a magnetic field, opposes changes in current), draw its coil symbol, state its unit (**Henry, H**) + formulas ($v = L \frac{di}{dt}$, $E = \frac{1}{2}LI^2$, $X_L = 2\pi f L$), and list 2–3 applications (filters, transformers, SMPS).

### High-Yield Exam Traps
1. **Saying an Inductor Stores Energy in an "Electric Field":** Wrong! **Capacitors** store energy in an *electric* field; **Inductors** store energy in a **magnetic** field!
2. **Mixing Up DC Behavior:** An ideal **inductor** passes steady DC (short circuit, $X_L = 0$) and blocks high-frequency AC—the exact opposite of a capacitor!
3. **Forgetting Polarity on a Diode:** A diode is polarized (`Anode -> Cathode`, arrow points in the direction of conventional forward current), whereas an ordinary inductor is non-polarized.
