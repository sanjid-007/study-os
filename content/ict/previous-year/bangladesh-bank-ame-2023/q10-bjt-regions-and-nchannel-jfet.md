---
id: bb-ame-2023-q10
title: BJT Operating Regions (Cutoff, Saturation, Active) & n-Channel JFET Working Principle
track: ict
trackLabel: ICT & Computer
subject: electronics
subjectLabel: Electronics
topic: Semiconductor Devices — BJT & JFET
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "1. A BJT has 3 operating regions set by its Emitter-Base (EB) and Collector-Base (CB) junctions: Cutoff (both reverse-biased -> open switch, I_C ~ 0), Saturation (both forward-biased -> closed switch, V_CE ~ 0.2V), and Active (EB forward, CB reverse -> linear amplifier, I_C = beta * I_B).\n2. An n-channel JFET is a voltage-controlled device where negative Gate-Source voltage V_GS widens reverse-biased p-n depletion regions to squeeze the n-channel and control drain current I_D.\n3. JFET regions by V_GS and V_DS: Ohmic/Linear (V_DS < V_GS - V_P, acts like variable resistor), Saturation/Pinch-off (V_DS >= V_GS - V_P, constant current I_D controlled by V_GS), and Cutoff (V_GS <= V_P, channel fully pinched off, I_D = 0)."
memoryHook: "A BJT is a Current-Controlled Water Tap (Cutoff = tightly shut, Saturation = wide open, Active = smoothly amplifying a trickle), while an n-Channel JFET is a Voltage-Squeezed Garden Hose where more negative Gate voltage pinches the hose tighter until Cutoff shuts water flow completely!"
version: 1
tags:
  - bjt
  - transistor
  - cutoff-saturation-active
  - jfet
  - electronics
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

1. Describe the **cut-off**, **saturation**, and **active** regions of operation of a **transistor (BJT)** with a neat diagram.
2. Explain the **working principle of an n-channel JFET** with various values of $V_{GS}$ and $V_{DS}$.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A BJT Works Like a Mechanical Water Valve:** Imagine a big water pipe (Collector to Emitter) controlled by a tiny pilot stream turning a valve wheel (Base). That valve has three clear operating modes:
1. **Tightly Shut (Cut-Off):** No water pushes the pilot wheel at all (`I_B = 0`). The main valve stays completely closed—zero water flows, and full water pressure builds up across the closed valve (`V_CE = V_CC`). Great as an **OFF switch**!
2. **Smooth Throttle Control (Active):** A gentle pilot trickle opens the valve proportionally—doubling the tiny pilot trickle doubles the huge main river (`I_C = beta * I_B`)! This smooth middle range works as a **signal amplifier** (turning weak microphone whispers into loud speaker audio).
3. **Slammed Wide Open (Saturation):** You crank the pilot wheel all the way open. The main pipe is now flowing at its absolute maximum capacity limited only by the pipe's own size (`V_CC / R_C`)—pushing the pilot wheel even harder cannot squeeze any more water through! Almost zero pressure drops across the wide-open valve (`V_CE ~ 0.2 V`). Great as an **ON switch**!

**Scene 2 -- An n-Channel JFET Works Like Stepping on a Soft Garden Hose:** Now picture water flowing through a flexible rubber garden hose from **Source** to **Drain** driven by water pressure (`V_DS`). Your foot pressing down on the hose is the **Gate voltage (`V_GS`)**:
- **Foot lifted (`V_GS = 0`):** The hose is wide open. Gently increasing water pressure (`V_DS`) increases flow steadily like a normal pipe (**Ohmic/Linear region**). Once pressure gets high enough, the fast-flowing hose narrows near the outlet end (**Pinch-off**) and flow levels out at a steady maximum rate (**Saturation region**).
- **Pressing your foot harder (`V_GS` more negative, e.g., `-1 V`, `-2 V`):** Your foot squeezes the hose narrower, shrinking the water channel so the steady flow rate drops lower and lower!
- **Stomping completely flat (`V_GS <= V_P`, e.g., `-4 V`):** The hose walls touch completely! No water can pass at all—zero flow (**Cut-off region**). Notice your foot doesn't draw any water itself (practically zero gate current)—it controls flow purely by **pressure (voltage)**!

## 2. Connecting the Story to Real IT & Electronics Terms

| In the Story | Exact Electronics Term & What It Does |
|---|---|
| Tiny pilot stream turning a huge main river | **BJT (Bipolar Junction Transistor)** — **current-controlled** device ($I_C = \beta I_B$). |
| Valve shut / smoothly throttling / slammed wide open | **BJT Cut-off** (OFF switch) / **Active** (Amplifier) / **Saturation** (ON switch). |
| Garden hose from Source to Drain | **n-Channel Semiconductor Bar** conducting majority carriers (electrons) from Source (`S`) to Drain (`D`). |
| Foot squeezing the hose without draining water | **Reverse-Biased Gate-Channel Junction (`V_GS <= 0`)** widening depletion layers with near-infinite input impedance ($I_G \approx 0$). |
| Hose squeezed completely flat (`I_D = 0`) | **Pinch-Off / Cut-Off Voltage ($V_P$ or $V_{GS(\text{off})}$)**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: BJT Operating Regions (NPN Common-Emitter)

#### Junction Biasing & Behavior Summary

| Operating Region | Emitter-Base (EB) Junction | Collector-Base (CB) Junction | Key Equations & Terminal State | Primary Application |
|---|---|---|---|---|
| **Cut-Off** | Reverse-biased | Reverse-biased | $I_B \approx 0$, $I_C \approx I_{CEO} \approx 0$, $V_{CE} \approx V_{CC}$ | **Open (OFF) Switch** in digital logic |
| **Active (Linear)** | Forward-biased | Reverse-biased | $I_C = \beta I_B$, $V_{BE} \approx 0.7\text{ V}$, $V_{CE(\text{sat})} < V_{CE} < V_{CC}$ | **Linear Amplifier** |
| **Saturation** | Forward-biased | Forward-biased | $I_{C(\text{sat})} \approx \frac{V_{CC} - V_{CE(\text{sat})}}{R_C}$, $V_{CE(\text{sat})} \approx 0.2\text{ V}$ ($I_B > I_{C(\text{sat})}/\beta$) | **Closed (ON) Switch** in digital logic |

#### BJT Output Characteristics & DC Load Line Diagram

```text
   I_C (mA)
    ^
    |  SATURATION
 Vcc/Rc * (V_CE_sat ~ 0.2V)
    |    \   _________________  I_B = I_B(sat)
    |     \ /  _______________  I_B = 40 uA
    |      \     ACTIVE
    |      |\  _______________  I_B = 30 uA   (DC Load Line:
    |      | \ _______________  I_B = 20 uA    I_C = (Vcc - V_CE) / Rc)
    |      |  \_______________  I_B = 10 uA
    |      |   \
    |      |====\=============  CUT-OFF (I_B = 0, I_C ~ 0)
    +------+-----\-------------> V_CE (V)
         0.2V     * Vcc
```

- **Cut-Off Region:** Lies along/below the $I_B = 0$ curve where the load line meets the $V_{CE}$ axis ($V_{CE} = V_{CC}$). Both junctions are reverse-biased; only tiny leakage current ($I_{CEO}$) flows, so transistor action stops.
- **Saturation Region:** Lies to the left of the knee voltage ($V_{CE} \le V_{CE(\text{sat})} \approx 0.2\text{ V}$). Both junctions are forward-biased; collector current reaches its circuit maximum $I_{C(\text{sat})} \approx V_{CC} / R_C$ and cannot increase further even if $I_B$ rises.
- **Active Region:** Lies cleanly between Cut-off and Saturation. EB is forward-biased and CB is reverse-biased, giving linear amplification $I_C = \beta I_B$.

---

### Part 2: Working Principle of an n-Channel JFET (Varying $V_{GS}$ and $V_{DS}$)

An **n-channel JFET (Junction Field-Effect Transistor)** consists of an n-type semiconductor bar with **Source (S)** and **Drain (D)** terminals at opposite ends, and two heavily doped p-type regions diffused into its sides tied together as the **Gate (G)**.

```text
               Drain (D)
                  |
              +---+---+
              |       |
          +---+  n    +---+
     Gate | p | chan  | p | (internally tied to Gate)
      (G)-+---+  nel  +---+
              |       |
              +---+---+
                  |
               Source (S)
```

In normal operation, $V_{DS} \ge 0$ (pulling electrons from Source to Drain) and $V_{GS} \le 0$ (reverse-biasing the p-n gate-channel junctions so $I_G \approx 0$).

#### Behavior Across Values of $V_{GS}$ and $V_{DS}$

1. **Case A: $V_{GS} = 0\text{ V}$, Increasing $V_{DS}$ from $0$ upward:**
   - **Small $V_{DS}$ ($0 < V_{DS} < |V_P|$) — Ohmic (Triode / Linear) Region:** The channel acts like a linear resistor; $I_D$ rises almost proportionally with $V_{DS}$. As $V_{DS}$ rises, the drain end of the channel becomes more positive than the gate, making the reverse bias stronger near the drain—so the depletion layers widen in a **wedge shape** (wider at Drain, narrower at Source).
   - **At $V_{DS} = |V_P|$ (Pinch-Off Voltage) and Above ($V_{DS} \ge |V_P|$) — Saturation (Active / Constant-Current) Region:** The two depletion regions meet ("pinch off") near the drain. Electrons still sweep rapidly through the narrow pinched-off zone, so **$I_D$ saturates at a constant maximum value $I_{DSS}$** (Drain-to-Source Saturation Current) even as $V_{DS}$ rises further (up to breakdown voltage $BV_{DS}$).

2. **Case B: More Negative $V_{GS}$ ($V_P < V_{GS} < 0$, e.g., $V_{GS} = -1\text{ V}, -2\text{ V}$):**
   - Applying negative $V_{GS}$ pre-widens the depletion regions along the entire channel, narrowing the conductive path and causing pinch-off to occur at a **lower** $V_{DS} = V_{GS} - V_P$ (where $V_P < 0$).
   - Consequently, the saturated drain current drops quadratically according to **Shockley's Equation**:
     $$I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_P}\right)^2$$

3. **Case C: Very Negative $V_{GS}$ ($V_{GS} \le V_P$, e.g., $V_{GS} = -4\text{ V}$ when $V_P = -4\text{ V}$) — Cut-Off Region:**
   - The depletion layers merge completely across the entire channel even at $V_{DS} = 0$. The conductive path vanishes, reducing drain current to **$I_D = 0$** (open circuit).

#### n-Channel JFET Drain Characteristic Curve ($I_D$ vs. $V_{DS}$)

```text
   I_D (mA)
    ^
I_DSS |     /--------------------  V_GS = 0 V   (Saturation / Pinch-off)
    |    /   Ohmic  |
    |   /   Region  |------------  V_GS = -1 V
    |  /            |
    | /             |-------       V_GS = -2 V
    |/              |---           V_GS = -3 V
    +---------------+------------> V_DS (V)
    0       |V_P|   (Pinch-off locus)    (V_GS <= V_P => Cut-Off, I_D = 0)
```

### Why This Works & Why Not

- **Why a JFET has huge input impedance compared to a BJT:** A BJT's input (EB junction) is **forward-biased** and draws continuous base current $I_B$; a JFET's gate-channel junction is **reverse-biased**, drawing practically zero gate current ($I_G \approx \text{nanoamps}$), so its input impedance reaches $10^8 - 10^{10}\,\Omega$!
- **Why pinch-off in a JFET does NOT drop $I_D$ to zero:** Students often hear "pinch-off" and assume current stops! Actually, when $V_{GS} = 0$ and $V_{DS} = |V_P|$, the depletion regions *nearly* touch only because current is already flowing and creating the voltage drop along the channel—if $I_D$ dropped to zero, the voltage drop would disappear and reopen the channel! Hence $I_D$ stabilizes at a constant current ($I_{DSS}$), whereas true zero current occurs only in **Cut-Off** ($V_{GS} \le V_P$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. **Part 1 (BJT):** Draw the clean $I_C$ vs. $V_{CE}$ output curve with DC load line clearly labeling **Cut-Off**, **Active**, and **Saturation**, and state the EB/CB junction biasing + main use (OFF switch, Amplifier, ON switch) for each region.
2. **Part 2 (n-Channel JFET):** Draw the simple n-bar + p-gate structure AND the $I_D$ vs. $V_{DS}$ curve family ($V_{GS} = 0, -1\text{ V}, -2\text{ V}, V_P$).
3. Explicitly explain all **three JFET operating regions** as $V_{GS}$ and $V_{DS}$ vary: **Ohmic/Triode**, **Saturation/Pinch-off** (with Shockley's formula $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$), and **Cut-off** ($V_{GS} \le V_P \implies I_D = 0$).

### High-Yield Exam Traps
1. **Confusing BJT Saturation vs. JFET Saturation:** In a **BJT**, Saturation is the *left* region (small $V_{CE} \approx 0.2\text{ V}$, closed switch); in a **JFET**, Saturation is the *flat constant-current* region on the *right* ($V_{DS} \ge V_{GS} - V_P$, used for amplification)!
2. **Forgetting to Cover Saturation in JFET:** Always explain all three JFET regions (`Cut-Off`, `Ohmic/Triode`, AND `Saturation/Pinch-off`)—stopping after Triode leaves the answer incomplete!
3. **Writing Positive $V_{GS}$ for an n-Channel JFET:** An n-channel JFET operates with **zero or negative $V_{GS}$** ($V_{GS} \le 0$); forward-biasing the gate ruins the high input impedance and can damage the junction.
