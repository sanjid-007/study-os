---
id: nwpgcl-2024-q5
title: Bit Error Rate (BER) vs. SNR Curve of BPSK and QPSK
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communications
topic: Digital Modulation & AWGN BER Performance
itemType: written
category: previous-year
examSlug: nwpgcl-am-ict-2024
examInstitute: NWPGCL
examPost: Assistant Manager (ICT)
examYear: 2024
examDate: "2024-01-12"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. Coherent BPSK (1 bit/symbol) and QPSK (2 bits/symbol) share the EXACT same waterfall BER curve vs. Eb/N0: Pb = Q(sqrt(2*Eb/N0)) = 0.5*erfc(sqrt(Eb/N0)).\n2. Why they overlap: QPSK is two orthogonal (90-degree) non-interfering BPSK channels (Left/Right + Up/Down), doubling speed (2 bps/Hz) with zero per-bit BER penalty.\n3. Trap: Against symbol SNR (Es/N0), QPSK shifts +3 dB right because Es = 2*Eb."
memoryHook: "BPSK sends 1 bit (Left/Right) and QPSK sends 2 bits (Left/Right + Up/Down) -- since horizontal and vertical never interfere, they share the exact same BER vs. Eb/N0 waterfall curve, giving QPSK 2x speed for the same error rate."
version: 3
tags:
  - data-comm
  - modulation
  - bpsk
  - qpsk
  - ber-snr
  - nwpgcl
  - buet
  - written
---

## Problem Statement

Draw and explain the Bit Error Rate (BER) vs. Signal-to-Noise Ratio (SNR) curve for **BPSK** and **QPSK** modulation over an AWGN channel.

## Plain-English Intuition (Zero Prerequisites)

Imagine you are trying to pass a secret message to a friend across a **noisy coffee shop**. Every technical term in this question maps directly to a simple part of that scene:

- **AWGN Channel (Additive White Gaussian Noise):** The steady, random background noise in the cafe (espresso machine hum + crowd chatter) that gets *added* to your signal.
- **SNR (Signal-to-Noise Ratio, written per bit as $E_b/N_0$):** How loud your voice (Signal) is compared to the cafe chatter (Noise). **Low SNR** = whispering in a loud room. **High SNR** = speaking clearly in a quiet room.
- **BER (Bit Error Rate):** The fraction of bits your friend mishears. A BER of $10^{-2}$ means 1 mistake in 100 bits; $10^{-6}$ means only 1 mistake in 1,000,000 bits. **Lower is better.**

### What "Phase Shift Keying" Means (Clock-Hand Analogy)

To send `0`s and `1`s over the air (like Wi-Fi or 4G), a transmitter sends a continuous radio wave:

- **Phase** = the **starting angle** of the wave (just like where a **clock hand** points).
- **Shift Keying** = switching that angle to represent digital bits (`0` and `1`).

Suppose you and your friend signal each other with a giant clock hand at **1 flash per second**:

- **BPSK (Binary Phase Shift Keying = 2 angles -> 1 bit per flash):**
  You only use **2 opposite positions** ($180^\circ$ apart):
  - **Right (3 o'clock / $0^\circ$)** = `1`
  - **Left (9 o'clock / $180^\circ$)** = `0`
  - To send the 4-bit message `1011`, you need **4 flashes (4 seconds)**: `Right -> Left -> Right -> Right`.

- **QPSK (Quadrature Phase Shift Keying = 4 angles -> 2 bits per flash):**
  You use **4 corner positions** ($90^\circ$ apart, like four compass corners):
  - **Top-Right ($45^\circ$)** = `00`
  - **Top-Left ($135^\circ$)** = `01`
  - **Bottom-Left ($225^\circ$)** = `11`
  - **Bottom-Right ($315^\circ$)** = `10`
  - To send the exact same 4-bit message `1011`, you group it into pairs (`10` and `11`) and only need **2 flashes (2 seconds)**: `Bottom-Right -> Bottom-Left`.

**Takeaway:** QPSK packs **2 bits into every single flash**, sending data **twice as fast** as BPSK in the same bandwidth.

## Why BPSK and QPSK Share the Exact Same Curve

This is the single most common point of confusion: *"If QPSK has 4 positions instead of 2, shouldn't it make more mistakes?"*

**No -- and here is why:**

- In **BPSK**, your friend answers **1 simple question** per flash: *"Is the hand pointing **Left or Right**?"* (1 bit).
- In **QPSK**, looking at the 4 corners is just **2 completely separate questions asked at the same time**:
  - **Bit 1 (In-phase $I$):** Is it **Left or Right**? (Horizontal)
  - **Bit 2 (Quadrature $Q$):** Is it **Up or Down**? (Vertical)

Because **Left/Right** and **Up/Down** are at $90^\circ$ (orthogonal), they **never interfere with each other**.

- When plotted against **$E_b/N_0$ (energy per bit)**, every individual bit in QPSK gets the **exact same energy** and faces the **exact same 2-way choice** as a bit in BPSK.
- Therefore, the chance of misreading a single bit is **100% identical** -- BPSK and QPSK ride the **exact same waterfall curve**, giving QPSK a free **2x speed upgrade** with zero BER penalty!

## Understanding & Sketching the Waterfall Curve

Read the graph in 3 quick steps:

1. **Axes:**
   - **Horizontal axis ($E_b/N_0$ in dB):** Signal-to-noise ratio per bit. Moving right means a cleaner, stronger signal.
   - **Vertical axis (BER, logarithmic scale):** Error rate ($10^0$ down to $10^{-6}$). Moving down means dramatically fewer mistakes.
2. **Waterfall Shape:** At $0\text{ dB}$ (very noisy), errors are high ($\approx 8 \times 10^{-2}$, nearly 1 in 10 bits wrong). By $10\text{ dB}$, the curve plunges steeply downward like a waterfall to $\approx 3.9 \times 10^{-6}$.
3. **Overlap vs. Shift:** Against **$E_b/N_0$**, BPSK and QPSK **overlap completely**. Against **symbol SNR ($E_s/N_0$)**, QPSK shifts **$3\text{ dB}$ to the right** because each QPSK symbol carries 2 bits ($E_s = 2E_b$, and $10\log_{10}2 \approx 3\text{ dB}$).

```
BER (log scale)
10^0  | *
      |  \  *  (vs Eb/N0: BPSK and QPSK overlap identically;
10^-1 |   \  \  vs Es/N0: QPSK shifts +3 dB to the right)
      |    \  \
10^-2 |     *  \
      |      \  *
10^-3 |       \  \
      |        *  \  <-- BPSK / QPSK (vs Eb/N0)
10^-4 |         \  * <-- QPSK vs Es/N0 (+3 dB) or 8-PSK
      |          \  \
10^-5 |           *  \
      +----+----+----+----+----+----+----> SNR (dB)
      0    2    4    6    8   10   12
```

### Core Formulas (AWGN Channel with Gray Coding)

Per-bit error probability (identical for coherent BPSK and QPSK):

$$P_{b,\text{BPSK}} = P_{b,\text{QPSK}} = Q\!\left(\sqrt{\frac{2 E_b}{N_0}}\right) = \frac{1}{2}\operatorname{erfc}\!\left(\sqrt{\frac{E_b}{N_0}}\right)$$

In terms of total **symbol SNR** ($\gamma_s = E_s / N_0$):

$$P_{b,\text{BPSK}} = Q\!\left(\sqrt{2\gamma_s}\right), \qquad P_{b,\text{QPSK}} = Q\!\left(\sqrt{\gamma_s}\right)$$

### Reference Anchor Points (For Accurate Sketching)

| $E_b/N_0$ (dB) | Linear $E_b/N_0$ | Coherent BPSK & QPSK BER ($P_b$) | Equivalent QPSK $E_s/N_0$ (dB) |
|---|---|---|---|
| `0 dB` | `1.00` | $7.86 \times 10^{-2}$ | `3 dB` |
| `2 dB` | `1.58` | $3.75 \times 10^{-2}$ | `5 dB` |
| `4 dB` | `2.51` | $1.25 \times 10^{-2}$ | `7 dB` |
| `6 dB` | `3.98` | $2.39 \times 10^{-3}$ | `9 dB` |
| `8 dB` | `6.31` | $1.91 \times 10^{-4}$ | `11 dB` |
| `10 dB` | `10.00` | $3.87 \times 10^{-6}$ | `13 dB` |

## BPSK vs. QPSK Comparison Table

| Feature | BPSK | QPSK |
|---|---|---|
| **Full Form** | Binary Phase Shift Keying | Quadrature Phase Shift Keying |
| **Number of Phases ($M$)** | 2 ($0^\circ, 180^\circ$) | 4 ($45^\circ, 135^\circ, 225^\circ, 315^\circ$) |
| **Bits per Symbol ($\log_2 M$)** | **1 bit** | **2 bits** |
| **Spectral Efficiency** | $1\text{ bps/Hz}$ | **$2\text{ bps/Hz}$ (2x faster)** |
| **BER vs. $E_b/N_0$** | $Q\!\left(\sqrt{2E_b/N_0}\right)$ | **Identical:** $Q\!\left(\sqrt{2E_b/N_0}\right)$ |
| **BER vs. $E_s/N_0$** | Reference curve | Shifted **$+3\text{ dB}$ right** ($E_s = 2E_b$) |

## Written Exam Structure (How to Score Full Marks)

1. **Draw the Waterfall Graph:** Label X-axis as $E_b/N_0\text{ (dB)}$ ($0$ to $12\text{ dB}$) and Y-axis as $\text{BER}$ (log scale: $10^0$ down to $10^{-6}$). Draw one steep downward curve labeled **BPSK / QPSK** (crossing $10^{-4}$ near $8.4\text{ dB}$ and $10^{-5}$ near $9.6\text{ dB}$). Optionally note the $+3\text{ dB}$ right shift if plotting vs. $E_s/N_0$.
2. **Write the Formula:** State $P_b = Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right) = \frac{1}{2}\operatorname{erfc}\!\left(\sqrt{\frac{E_b}{N_0}}\right)$ for both BPSK and QPSK in AWGN.
3. **Give 3 Crisp Explanation Bullets:**
   - BER decreases exponentially as SNR increases (waterfall drop).
   - QPSK decomposes into two independent, orthogonal ($90^\circ$) BPSK channels ($I$ and $Q$), so each bit sees the exact same noise margin and decision boundary as BPSK.
   - QPSK doubles spectral efficiency ($2\text{ bps/Hz}$ vs. $1\text{ bps/Hz}$) with zero penalty in per-bit error rate.

## Exam Tips & Common MCQ Traps

- **Trap #1 ("Which has better BER vs. $E_b/N_0$: BPSK or QPSK?"):** **Neither -- they are identical!** Do not fall for "BPSK is better" when the axis is per-bit $E_b/N_0$.
- **Trap #2 ($E_b/N_0$ vs. $E_s/N_0$):** They coincide on an $E_b/N_0$ plot, but QPSK sits **$3\text{ dB}$ to the right** on an $E_s/N_0$ plot because 1 QPSK symbol carries 2 bits.
- **Trap #3 (BER vs. SER):** Bit Error Rate (BER) is identical, but **Symbol Error Rate (SER)** is slightly higher for QPSK because a 2-bit symbol fails if *either* Bit 1 or Bit 2 flips.
- **Trap #4 (Higher-Order PSK):** Packing more than 4 points onto the phase circle (8-PSK, 16-PSK) squeezes angles closer together, shifting their BER curves right (requiring higher SNR for the same BER).
