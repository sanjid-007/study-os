---
id: c2b-oit-2024-q1
title: Output Voltage Resolution of a 12-Bit DAC Over 0 to 3.3V
track: ict
trackLabel: ICT & Computer
subject: electronics
subjectLabel: Electronics & Hardware
topic: Digital-to-Analog Converters (DAC) & Resolution
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. A 12-bit DAC produces 2^12 = 4096 distinct digital levels (codes 0 to 4095), which create 4095 equal voltage steps across 0V to 3.3V.\n2. Using full-scale span 3.3V / (2^12 - 1) = 3.3 / 4095 = 0.8059 mV per step; using Vref / 2^12 = 3.3 / 4096 = 0.8057 mV per step (both round to ~0.806 mV).\n3. More bits mean smaller voltage steps and a smoother analog output signal."
memoryHook: "A 12-bit dimmer dial has 4096 clicks from dark to full brightness -- divide 3.3 volts by 4095 gaps (or 4096 reference slots) to get ~0.806 millivolts per tiny click!"
version: 1
tags:
  - electronics
  - dac
  - resolution
  - digital-logic
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

You are required to convert a **12-bit digital number** to an analogue voltage over the voltage range of **0 to 3.3 V** with a **Digital-to-Analogue Converter (DAC)**. What is the **resolution** of the analogue output?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Smooth Dimmer vs. The Clicky Dial.** Imagine a ceiling light in Rahim's study room whose brightness runs from completely off (0 units of brightness) up to full glare (3.3 units of brightness). A completely smooth slide dimmer can stop anywhere in between, like 1.2345 units. Now replace that smooth slider with a **clicky dial** that only clicks into fixed notch positions.

**Scene 2: Counting the Notches and the Gaps.** Suppose Rahim's dial has **4,096 labeled notch positions**, numbered from `0` (completely off) up to `4,095` (full brightness). Think about a ladder with 4,096 rungs: how many gaps sit between the bottom rung (`0`) and the top rung (`4,095`)? Exactly **4,095 equal gaps**! Every single time Rahim turns the dial by just **one click**, the light gets brighter by the exact height of one tiny gap.

**Scene 3: Measuring One Tiny Click.** To find how much brightness a single click adds, Rahim takes the total brightness jump (3.3 units) and divides it equally across all those tiny steps. That gives roughly **0.000806 units** per click -- less than one-thousandth of a unit! Because each click is so tiny, Rahim's eyes can barely tell the difference between this clicky dial and a truly smooth slider.

**Scene 4: Why More Clicks Matter.** If Rahim had bought a cheap dial with only 4 notches (`0, 1, 2, 3`), each click would jump by a huge 1.1 units -- blindingly harsh! Packing 4,096 notches into the same 0 to 3.3 range shrinks each jump to a whisper-small 0.806 thousandths of a unit.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Clicky brightness dial turning numbers into light | **Digital-to-Analogue Converter (DAC)** translating binary numbers into real voltages |
| Number of binary switches giving 4,096 notches | **Bit Resolution ($n = 12$ bits)** giving $2^{12} = 4096$ discrete digital codes (`0` to `4095`) |
| Total brightness span from 0 to 3.3 | **Output Voltage Range / Full-Scale Voltage ($V_{\text{FS}} = 3.3\text{ V}$)** |
| Tiny jump produced by turning the dial 1 click | **Voltage Resolution / Step Size ($1\text{ LSB}$)** -- smallest change in output voltage for a 1-bit change in input |
| 4,095 gaps between rung 0 and rung 4,095 | **$2^n - 1$ intervals** when code `4095` maps exactly to $3.3\text{ V}$ |
| 4,096 equal reference slots | **$2^n$ slots** when $V_{\text{ref}} = 3.3\text{ V}$ and max output is $\frac{4095}{4096} V_{\text{ref}}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### What DAC Output Voltage Resolution Means

The **voltage resolution** (also called **step size** or **1 LSB voltage**) of a DAC is the smallest non-zero change in analogue output voltage caused by incrementing the digital input by `1` (the Least Significant Bit, LSB).

For an $n$-bit DAC:
- Total distinct digital input codes: $2^n = 2^{12} = 4096$ (ranging from `0000 0000 0000` $= 0$ to `1111 1111 1111` $= 4095$).
- Total transitions (gaps) from code $0$ to code $4095$: $2^n - 1 = 4095$.

### Step-by-Step Calculation (Both Standard Engineering Conventions)

```text
Code 0         Code 1         Code 2     ...     Code 4095
  |--- 1 LSB ---|--- 1 LSB ---|                     |
0.0000 V     0.000806 V    0.001612 V            3.3000 V (Full Scale)
  |<-------------- 4,095 equal steps -------------->|
```

#### Convention 1: Exact Output Range $0\text{ V}$ to $3.3\text{ V}$ ($V_{\text{FS}} / (2^n - 1)$)
When the minimum code (`0`) outputs $0\text{ V}$ and the maximum code (`4095`) outputs exactly $3.3\text{ V}$:

$$\text{Resolution (Step Size)} = \frac{V_{\max} - V_{\min}}{2^n - 1} = \frac{3.3 - 0}{2^{12} - 1} = \frac{3.3\text{ V}}{4095}$$

$$\text{Resolution} \approx 0.00080586\text{ V} \approx \mathbf{0.8059\text{ mV per step}}$$

#### Convention 2: Reference-Voltage Definition ($V_{\text{ref}} / 2^n$)
Many microcontroller datasheets define $V_{\text{out}} = \frac{\text{Code}}{2^n} \cdot V_{\text{ref}}$ with $V_{\text{ref}} = 3.3\text{ V}$ (here code `4095` produces $3.3 \times \frac{4095}{4096} = 3.29919\text{ V}$, one LSB below $V_{\text{ref}}$):

$$\text{Resolution (1 LSB)} = \frac{V_{\text{ref}}}{2^n} = \frac{3.3\text{ V}}{4096}$$

$$\text{Resolution} \approx 0.00080566\text{ V} \approx \mathbf{0.8057\text{ mV per step}}$$

#### Percentage Resolution (Bonus Check)
$$\text{Percentage Resolution} = \frac{1}{2^{12} - 1} \times 100\% = \frac{1}{4095} \times 100\% \approx 0.02442\%$$

### Concrete Input-to-Output Trace

| 12-Bit Binary Input | Decimal Code | Output Voltage ($V_{\text{FS}} / 4095$) |
|---|---|---|
| `0000 0000 0000` | `0` | $0.00000\text{ V}$ |
| `0000 0000 0001` | `1` | $0.00080586\text{ V}$ ($0.8059\text{ mV}$) |
| `0000 0000 0010` | `2` | $0.00161172\text{ V}$ ($1.6117\text{ mV}$) |
| `1000 0000 0000` | `2048` | $1.65040\text{ V}$ |
| `1111 1111 1111` | `4095` | $3.30000\text{ V}$ |

### Why This Works & Why Not

- **Why both formulas give almost the same answer here:** At 12 bits, $4095$ and $4096$ differ by only $0.024\%$, so both formulas round to **$0.806\text{ mV/step}$**. For a small 2-bit or 3-bit DAC, however, the difference between $2^n$ and $2^n - 1$ is huge!
- **Why you must never mix denominator and result:** Writing $\frac{3.3}{4096}$ and then reporting $0.00080586\text{ V}$ is arithmetically inconsistent because $3.3 / 4096 = 0.00080566\text{ V}$, whereas $3.3 / 4095 = 0.00080586\text{ V}$. Always match your arithmetic to the formula you state.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. State the definition of DAC resolution: smallest change in output voltage for a 1-LSB change in digital input.
2. Compute $2^{12} = 4096$ levels (and $2^{12} - 1 = 4095$ intervals).
3. Clearly write the formula, substitute $3.3\text{ V}$, and convert the final answer cleanly to both Volts ($\approx 0.000806\text{ V}$) and millivolts ($\approx \mathbf{0.806\text{ mV}}$).
4. Optionally add a 1-line note showing both $V_{\text{FS}} / (2^n - 1) = 0.8059\text{ mV}$ and $V_{\text{ref}} / 2^n = 0.8057\text{ mV}$ so any examiner's rubric awards full marks.

### High-Yield Traps to Avoid
1. **Unit Conversion Slip ($V$ vs. $\text{mV}$):** Multiply Volts by $1000$ to get millivolts: $0.00080586\text{ V} = 0.80586\text{ mV}$ (NOT $8.05\text{ mV}$ or $0.0805\text{ mV}$!).
2. **Mixing Up $4095$ and $4096$:** Double-check your division! $3.3 / 4095 = 0.00080586\text{ V}$, while $3.3 / 4096 = 0.00080566\text{ V}$.
3. **Confusing Bit Resolution With Voltage Resolution:** "12 bits" is the digital resolution, whereas the question specifically asks for the **resolution of the analogue output** (in Volts or millivolts per step).
