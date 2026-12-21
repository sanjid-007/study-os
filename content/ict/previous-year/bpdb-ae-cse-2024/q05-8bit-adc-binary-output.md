---
id: bpdb-2024-q5
title: 8-Bit ADC Binary Output Calculation for 1.7V Input (Vref = 2.56V)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Analog-to-Digital Conversion (ADC)
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. An 8-bit ADC has 2^8 = 256 discrete levels, giving step size (1 LSB) = (Vref - Vmin) / 2^8 = 2.56 V / 256 = 0.01 V (10 mV).\n2. For Vin = 1.7 V, the decimal output code is D = 1.7 / 0.01 = 170.\n3. Converting 170_10 into 8-bit binary (128 + 32 + 8 + 2) gives 10101010_2 (0xAA)."
memoryHook: "Paint 256 marks along a 2.56-meter rainwater tank so each mark is exactly 0.01 m: 1.70 m lands on mark #170, which lights the 8 harbor lamps (128+32+8+2) in the neat alternating stripe 10101010!"
version: 2
tags:
  - adc
  - digital-logic
  - quantization
  - binary-conversion
  - bpdb
  - buet
  - written
---

## Problem Statement

An **8-bit Analog-to-Digital Converter (ADC)** has a reference voltage $V_{\text{ref}} = 2.56\text{ V}$ and a minimum analog voltage $V_{\min} = 0\text{ V}$. Calculate the **8-bit binary digital output** for an analog input voltage of $V_{\text{in}} = 1.7\text{ V}$.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Smooth Rainwater Tank:** Imagine a coastal lighthouse measuring rainwater inside a glass cylinder that fills smoothly from `0` meters (empty) up to `2.56` meters (full). Smooth water can stop at any hairline height in between, which is hard to signal cleanly across a foggy harbor.

**Scene 2 -- Painting `256` Identical Rungs:** To convert that smooth height into a crisp whole number, the keeper paints a ruler divided into **`256` identical steps** from `0` to `2.56` meters. Dividing `2.56` meters evenly across `256` steps makes every step exactly **`0.01` meters** (`1` centimeter) tall—zero messy fractions! When tonight's rain settles at **`1.70` meters**, dividing `1.70` by `0.01` gives the exact rung immediately: **Step `#170`**.

**Scene 3 -- Flashing Eight Harbor Lamps:** Next, she flashes `170` across the dark bay using a rack of **8 oil lamps**, each strictly **ON** or **OFF**, where each lamp carries double the weight of the lamp on its right (`128, 64, 32, 16, 8, 4, 2, 1`). To build `170`, she lights `128` (`42` left), skips `64`, lights `32` (`10` left), skips `16`, lights `8` (`2` left), skips `4`, lights `2` (`0` left), and leaves `1` dark—glowing in the unmistakable alternating stripe **`ON-OFF-ON-OFF-ON-OFF-ON-OFF`**!

**Scene 4 -- Why Every Stepped Ruler Rounds Slightly:** If the water stopped halfway between rung `170` and rung `171`, the 8-lamp rack has no half-lit bulb and must pick the closest rung. Only adding more lamps to paint finer steps shrinks that tiny gap.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Smoothly varying rainwater height (`1.70 m`) | **Analog Input Voltage ($V_{\text{in}} = 1.7\text{ V}$)** — continuous real-world electrical signal. |
| Empty (`0 m`) to full (`2.56 m`) cylinder | **ADC Input Range ($V_{\min} = 0\text{ V}$ to $V_{\text{ref}} = 2.56\text{ V}$)** — full-scale reference span. |
| Rack of `8` ON/OFF harbor lamps | **8-Bit Resolution ($n = 8$)** — yields $2^8 = 256$ unique binary output codes (`00000000` to `11111111`). |
| Height of one single painted rung (`0.01 m`) | **Step Size / Resolution (`1 LSB`)** — $\text{LSB} = \frac{V_{\text{ref}} - V_{\min}}{2^n} = 0.01\text{ V} = 10\text{ mV}$. |
| Counting rung number (`#170`) | **Quantized Decimal Code ($D = 170_{10}$)** — integer index of the matching voltage step. |
| Alternating lamp stripe (`ON-OFF-ON-OFF-ON-OFF-ON-OFF`) | **8-Bit Binary Output (`10101010_2` = `0xAA`)** — digital representation read by a processor or microcontroller. |
| Half-step gap between painted rungs | **Quantization Error** — irreducible rounding error bounded by $\pm \frac{1}{2}\text{ LSB}$ ($\pm 5\text{ mV}$ here). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal ADC Transfer Formulas

For an ideal unipolar $n$-bit ADC spanning $[V_{\min}, V_{\text{ref}}]$:

1. **Number of discrete output states:** $N = 2^n$ (codes $0, 1, \dots, 2^n - 1$).
2. **Quantization step size (`1 LSB`):**
   $$\Delta = 1\text{ LSB} = \frac{V_{\text{ref}} - V_{\min}}{2^n}$$
3. **Decimal digital output code:**
   $$D = \frac{V_{\text{in}} - V_{\min}}{\Delta} = \frac{V_{\text{in}} - V_{\min}}{V_{\text{ref}} - V_{\min}} \times 2^n$$
4. **Maximum ideal quantization error (with midpoint rounding):**
   $$E_{q,\max} = \pm \frac{1}{2}\text{ LSB} = \pm \frac{\Delta}{2}$$

### Step-by-Step Verified Calculation

#### Step 1: Total Number of Discrete Levels
For $n = 8$ bits:

$$2^n = 2^8 = 256 \text{ levels } (\text{decimal codes } 0 \text{ through } 255)$$

#### Step 2: Step Size (`1 LSB`)

$$\text{Step Size (1 LSB)} = \frac{V_{\text{ref}} - V_{\min}}{2^8} = \frac{2.56\text{ V} - 0\text{ V}}{256} = 0.01\text{ V} = 10\text{ mV}$$

#### Step 3: Decimal Output Code ($D$)

$$D = \frac{V_{\text{in}} - V_{\min}}{\text{LSB}} = \frac{1.7\text{ V} - 0\text{ V}}{0.01\text{ V}} = 170_{10}$$

#### Step 4: Convert $(170)_{10}$ to Exact 8-Bit Binary

Decompose `170` into powers of `2` (or divide repeatedly by `2`):

$$170 = 128 + 32 + 8 + 2 = 2^7 + 2^5 + 2^3 + 2^1$$

| Bit Weight | $2^7$ (`128`) | $2^6$ (`64`) | $2^5$ (`32`) | $2^4$ (`16`) | $2^3$ (`8`) | $2^2$ (`4`) | $2^1$ (`2`) | $2^0$ (`1`) |
|---|---|---|---|---|---|---|---|---|
| **Remaining Value Before Bit** | `170` | `42` | `42` | `10` | `10` | `2` | `2` | `0` |
| **8-Bit Binary Output** | **`1`** | **`0`** | **`1`** | **`0`** | **`1`** | **`0`** | **`1`** | **`0`** |

**Reverse Verification:**
- Binary -> Decimal: $128 + 32 + 8 + 2 = 170$.
- Decimal -> Voltage: $170 \times 0.01\text{ V} = 1.70\text{ V} = V_{\text{in}}$. Exact!

**Final Answer:** **`(10101010)_2`** (equivalently `0xAA` in hexadecimal).

### Why This Works & Why Not

- **Why `2^n` (`256`) vs. `2^n - 1` (`255`) matters:** Industry ADC datasheets and modern microcontrollers define $1\text{ LSB} = \frac{V_{\text{ref}}}{2^n}$, dividing the full range $[0, V_{\text{ref}})$ into $2^n$ equal quantization bins (so max code `255` represents $V_{\text{ref}} - 1\text{ LSB} = 2.55\text{ V}$). Notice the exam specifically chose $V_{\text{ref}} = 2.56\text{ V}$ because $2.56 / 256 = 0.01\text{ V}$ cleanly, whereas dividing by $255$ produces a repeating decimal ($0.0100392\dots\text{ V}$ and $D \approx 169.34$). Whenever $V_{\text{ref}}$ is an exact clean multiple of $2^n$ (such as `2.56 V`, `5.12 V`, or `10.24 V`), the $2^n$ convention is unmistakably intended.
- **Why you cannot increase accuracy without more bits (or lowering $V_{\text{ref}}$):** Because an $n$-bit register only holds $2^n$ distinct integers, any analog voltage change smaller than `1 LSB` (`10 mV` here) cannot flip the output code. Doubling precision requires adding `1` extra bit (halving the step size to `5 mV`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present four clean numbered lines: **(1)** $2^8 = 256$ levels, **(2)** $\text{LSB} = \frac{2.56}{256} = 0.01\text{ V} = 10\text{ mV}$, **(3)** $D = \frac{1.7}{0.01} = 170$, **(4)** $(170)_{10} = (10101010)_2$.
2. Show either the powers-of-2 decomposition table (`128 + 32 + 8 + 2`) or the repeated-division-by-2 ladder so the binary conversion earns full method credit.
3. Box the final 8-bit binary string clearly: **`10101010`**.

### High-Yield Exam Traps
1. **Dropping Leading Zeros Trap:** An 8-bit ADC output MUST always contain **all 8 bits** (e.g., decimal `42` must be written `00101010`, never `101010`).
2. **Reversed Bit-Order Trap:** Always write binary from **MSB (left, $2^7$)** down to **LSB (right, $2^0$)**. Notice `10101010` alternates cleanly (`1010 1010` = `AA` in hex), making a quick mental check effortless!
3. **Quantization Error Factor-of-2 Trap:** Maximum ideal quantization error with rounding is $\pm\frac{1}{2}\text{ LSB}$ ($\pm 5\text{ mV}$ here), NOT $\pm 1\text{ LSB}$ (truncating ADCs have error $0$ to $-1\text{ LSB}$).
