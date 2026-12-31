---
id: bricm-2024-q5
title: Which Transformer Is Used in a Computer Power Supply (Step-Down Transformer)
track: ict
trackLabel: ICT & Computer
subject: electronics
subjectLabel: Electronics & Power
topic: Computer Power Supply Unit (PSU)
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. Computers use a Step-Down Transformer inside their Power Supply Unit (PSU) to lower high mains wall voltage (220V–240V AC or 110V–120V AC) to safe low-voltage rails (+12V, +5V, +3.3V).\n2. A step-down transformer has MORE turns on its primary coil (Np) than on its secondary coil (Ns), following Vs / Vp = Ns / Np < 1.\n3. In modern SMPS (Switched-Mode Power Supplies), high-frequency switching lets a compact, lightweight ferrite-core step-down transformer deliver high current efficiently with electrical isolation."
memoryHook: "A giant city water main (220V) would burst your kitchen glass (3.3V chip), so a pressure reducer (Step-Down Transformer) steps the force down gently before filling the glass."
version: 1
tags:
  - step-down-transformer
  - psu
  - smps
  - power-electronics
  - bricm
  - written
---

## Problem Statement

Which type of **transformer** is used in a computer, and why is it needed inside a computer's power supply unit (PSU)?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Filling a Tiny Teacup from a Fire Hydrant.**
Imagine you are thirsty and want to fill a delicate glass teacup with water. Outside on the street stands a roaring high-pressure fire hydrant that blasts water with enough force to knock down a wall. If you hold your teacup straight in front of that hydrant, the cup will shatter into a hundred pieces in one instant!

**Scene 2: The Pressure-Reducing Valve.**
Between the street main and your home sink sits a heavy-duty **pressure reducer**. It takes the dangerous, high-force stream from the city pipe and gently lowers it into a calm, steady trickle suited for glass cups, coffee makers, and hand washing. Because the high-pressure street pipe never directly touches your glass cup, your kitchen stays safe.

**Scene 3: Your Wall Socket vs. Your Computer Chips.**
The wall outlet in your room delivers **220V AC** — a roaring electrical "fire hydrant" strong enough to run air conditioners and water pumps. Inside your desktop or laptop, microscopic silicon processor chips are delicate "teacups" that only need **3.3V, 5V, or 12V** to operate. Inside the metal box called the **Power Supply Unit (PSU)**, a **Step-Down Transformer** acts as that exact electrical pressure reducer: it steps high wall voltage down to gentle, safe low voltage while physically isolating the wall power from your delicate motherboard!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT / Electronics Term & What It Does |
|---|---|
| High-pressure city fire hydrant | **AC Mains Voltage (`220V–240V AC` at `50 Hz` in Bangladesh, or `110V–120V` at `60 Hz` in the US)** |
| Pressure-reducing valve lowering water force | **Step-Down Transformer ($N_p > N_s$):** Reduces high AC voltage to lower AC voltage via electromagnetic induction |
| Separate safe kitchen pipe isolated from street pipe | **Galvanic Isolation:** Primary and secondary coils are magnetically coupled with no direct wire connection, protecting users and components from shock |
| Delicate glass teacups needing gentle streams | **Low-Voltage DC Rails (`+12V`, `+5V`, `+3.3V`):** Safe regulated voltages powering CPU VRMs, fans, SSDs, USB ports, and motherboard logic |
| Complete pressure + filter + tap assembly | **Computer PSU / SMPS (Switched-Mode Power Supply):** Combines rectifier, high-frequency switch, step-down transformer, filter, and voltage regulator |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer

A **Step-Down Transformer** is used inside a computer's **Power Supply Unit (PSU)** (specifically, a high-frequency ferrite-core step-down transformer inside a modern **SMPS -- Switched-Mode Power Supply**).

### Transformer Voltage & Turns Ratio Principle

A transformer transfers electrical energy between two coils wound around a shared magnetic core using **Faraday's Law of Electromagnetic Induction**:

$$\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}$$

- $V_p, V_s$: Primary (input) and Secondary (output) AC voltages
- $N_p, N_s$: Number of wire turns on Primary and Secondary coils
- $I_p, I_s$: Primary and Secondary currents

For a **Step-Down Transformer**:
$$N_s < N_p \implies V_s < V_p \quad \text{and} \quad I_s > I_p$$

**Quick Numerical Check:**
If a linear step-down transformer receives $V_p = 220\text{ V AC}$ with $N_p = 1100$ turns and needs $V_s = 12\text{ V AC}$:
$$N_s = N_p \times \frac{V_s}{V_p} = 1100 \times \frac{12}{220} = 60 \text{ turns}$$
Since ideal power is conserved ($P = V_p I_p \approx V_s I_s$), lowering voltage from $220\text{ V}$ to $12\text{ V}$ simultaneously allows much higher output current to feed power-hungry GPUs and CPUs!

### Where the Step-Down Transformer Sits Inside a Computer PSU (SMPS)

```text
 220V AC    +-----------+    +---------------+    +------------------+    +------------+
 Mains  --> | EMI Filter| -> | Input Rectifier| -> | High-Frequency   | -> | Step-Down  |
 (50 Hz)    | & Fuse    |    | & Bulk Cap    |    | Switching (MOSFET)|    | Transformer|
            +-----------+    +---------------+    +------------------+    +-----+------+
                                                                                |
                                                 Galvanic Isolation             |
                                                                                v
                               +-------------+    +------------------+    +-----+------+
               +12V, +5V,  <-- | Voltage     | <- | Smoothing Filter | <- | Output     |
               +3.3V DC        | Regulation  |    | (Inductors/Caps) |    | Rectifier  |
                               +-------------+    +------------------+    +------------+
```

### Standard Computer DC Voltage Rails & Their Consumers

| DC Output Rail | Typical Computer Components Powered |
|---|---|
| **`+12V DC`** | CPU Voltage Regulator Modules (VRMs), GPU graphics card, cooling fans, HDD/optical drive motors |
| **`+5V DC`** | USB ports, SATA/SSD logic circuits, motherboard peripheral controllers |
| **`+3.3V DC`** | RAM modules, M.2 NVMe SSDs, chipset/motherboard digital logic ICs |

### Why This Works & Why Not

- **Why a Step-Up Transformer can NEVER be used here:** A step-up transformer ($N_s > N_p$) *increases* voltage (for example, from $11\text{ kV}$ to $230\text{ kV}$ for long-distance grid transmission). Sending higher than $220\text{ V}$ into a $3.3\text{ V}$ silicon motherboard would instantaneously vaporize every microchip!
- **Why transformers only work on AC (not steady DC):** Electromagnetic induction requires a **changing** magnetic flux ($e = -N \frac{d\Phi}{dt}$). Steady DC creates a constant magnetic field ($\frac{d\Phi}{dt} = 0$), inducing zero voltage on the secondary coil and acting like a dead short circuit on the primary coil.
- **Why modern computer PSUs use high-frequency SMPS step-down transformers instead of bulky 50 Hz iron-core transformers:** At $50\text{ Hz}$, a 600-watt iron-core transformer would weigh several kilograms and waste ~35% of energy as heat. By switching DC into $50\text{ kHz}$–$200\text{ kHz}$ pulses before the transformer, an SMPS achieves **80%–94% efficiency** using a palm-sized ferrite-core step-down transformer!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Lead with the exact answer in Line 1:** **"A Step-Down Transformer"** is used in a computer's Power Supply Unit (PSU).
2. **State the core purpose:** Steps down high AC mains voltage (`220V` / `110V`) to low voltages (`12V`, `5V`, `3.3V`) and provides **electrical isolation** for safety.
3. **Write the turns-ratio formula** ($V_s / V_p = N_s / N_p < 1$, where $N_p > N_s$) and list the main DC rails (`+12V`, `+5V`, `+3.3V`).
4. **Mention supporting PSU stages** briefly (rectifier, filter, voltage regulator / SMPS) to show full engineering mastery.

### High-Yield Exam Traps
1. **Writing "Transformer converts AC to DC":** **WRONG!** A transformer ONLY changes **AC voltage levels** (AC -> AC). Converting **AC to DC** is the job of the **Rectifier** (diodes). Always distinguish the two cleanly!
2. **Forgetting `3.3V` alongside `12V` and `5V`:** Modern ATX computer power supplies deliver three primary positive rails: **`+12V`, `+5V`, and `+3.3V`**.
3. **Writing $N_s > N_p$ for step-down:** Step-down means output voltage is *lower*, so the secondary coil has **fewer** turns ($N_s < N_p$).
