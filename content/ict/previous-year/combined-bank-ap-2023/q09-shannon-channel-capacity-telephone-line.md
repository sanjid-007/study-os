---
id: cb-ap-2023-q9
title: Shannon Channel Capacity for a 3000 Hz Telephone Line (SNR = 3162)
track: ict
trackLabel: ICT & Computer
subject: computer-networks
subjectLabel: Computer Networks
topic: Transmission Media & Channel Capacity
itemType: written
category: previous-year
difficulty: easy
examSlug: combined-bank-ap-2023
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-06-09"
examAuthority: BIBM
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Use the Shannon-Hartley Theorem for a noisy channel: C = B x log2(1 + SNR).\n2. Plug in B = 3000 Hz and SNR = 3162: log2(1 + 3162) = log2(3163) = 11.6271 bits/Hz.\n3. Multiply by bandwidth: C = 3000 x 11.6271 = 34,881 bps (approximately 34.88 kbps — classic 35 dB telephone line limit)."
memoryHook: "Shannon = Bandwidth times log2(1 + SNR): a 3000 Hz phone wire with SNR 3162 (35 dB) tops out at ~34.9 kbps—that is why old dial-up modems struggled to pass 33.6 kbps!"
tags:
  - shannon-capacity
  - snr
  - bandwidth
  - data-communication
  - computer-networks
  - combined-bank
  - bibm
  - written
---

## Problem Statement

A telephone line normally has a bandwidth of `3000 Hz` (`300` to `3300 Hz`) assigned for data communication. The signal-to-noise ratio (**SNR**) is usually `3162`. What will be the **capacity** for this channel?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Talking Across a Crowded Tea Stall:** Imagine Karim is trying to read out a long list of numbers to Rahim across a noisy tea stall. How fast can Karim reliably pass information without Rahim mishearing?

**Scene 2 -- Two Things Control the Speed Limit:**
1. **How Wide the Talking Pipe Is (Bandwidth):** If Karim can only speak in a narrow, muffled range of sounds—like talking through a cardboard tube—he can only pronounce a limited number of syllables per second. A wider pipe lets him pack more syllables into every second.
2. **How Loud His Voice Is Compared to Background Noise:** If the tea stall is quiet and Karim's voice is `3,162` times stronger than the background clatter, Rahim can hear tiny differences in tone and pitch, letting Karim pack *many* clues into every single syllable! If the room gets super noisy, Karim has to stick to super simple "YES / NO" shouts, cutting the speed way down.

**Scene 3 -- The Hard Speed Limit of Physics:** Even with the world's cleverest secret code, physics sets an unbreakable speed ceiling determined by multiplying the **pipe width** (`3000`) by **how many distinct clues fit per second** given the `3162`-to-`1` voice-to-noise clarity (`~11.63`). Multiply `3000 x 11.627` and you hit the exact ceiling: about **`34,881` bits every second**—not a single bit faster without errors!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Width of the sound range (`300` to `3300 Hz` = `3000 Hz`) | **Channel Bandwidth ($B$)** in Hertz ($\text{Hz}$). |
| Voice power compared to background clatter (`3162`) | **Signal-to-Noise Ratio ($\text{SNR}$)** — linear power ratio $S / N$ (note: $10\log_{10}(3162) \approx 35\text{ dB}$). |
| Clues packed per Hertz of bandwidth ($\approx 11.627$) | **Spectral Efficiency** $\log_2(1 + \text{SNR})$ in $\text{bits/s/Hz}$. |
| Unbreakable error-free speed ceiling (`34,881 bps`) | **Shannon Channel Capacity ($C$)** in bits per second ($\text{bps}$). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Shannon-Hartley Channel Capacity Theorem

For a **noisy** band-limited channel with Additive White Gaussian Noise (AWGN), the maximum theoretical error-free data rate is:

$$C = B \log_2(1 + \text{SNR})$$

where:
- $C$ = Channel capacity in bits per second ($\text{bps}$)
- $B$ = Bandwidth of the channel in Hertz ($\text{Hz}$)
- $\text{SNR}$ = Linear signal-to-noise power ratio (NOT in decibels!)

### Step-by-Step Calculation

1. **Identify given values:**
   - $B = 3300 - 300 = 3000\text{ Hz}$
   - $\text{SNR} = 3162$ (already linear, not dB)
2. **Compute $1 + \text{SNR}$:**
   $$1 + \text{SNR} = 1 + 3162 = 3163$$
3. **Compute $\log_2(3163)$ using change of base:**
   $$\log_2(3163) = \frac{\log_{10}(3163)}{\log_{10}(2)} \approx \frac{3.500099}{0.301030} \approx 11.6271$$
   *(Quick mental sanity check without a calculator: $2^{11} = 2048$ and $2^{12} = 4096$. Since $3163$ sits slightly past halfway between $2048$ and $4096$, $\log_2(3163) \approx 11.63$!)*
4. **Multiply by Bandwidth $B$:**
   $$C = 3000 \times 11.6271 \approx \mathbf{34{,}881\text{ bps}} \approx \mathbf{34.88\text{ kbps}}$$

*(Note: Keeping 4 decimal places gives `34,881 bps`, whereas rounding $\log_2(3163)$ early to `11.63` gives `34,890 bps` and truncating to `11.62` gives `34,860 bps`. Keeping at least 4 decimal places before the final multiplication gives the most accurate result!)*

### Why This Works & Why Not

- **Why Shannon Capacity is used here instead of Nyquist's formula:** **Nyquist's theorem** ($C = 2B \log_2 L$) applies only to a **noiseless** channel and requires knowing the number of discrete signal levels $L$. Because a real telephone line has noise ($\text{SNR} = 3162$), **Shannon's theorem** gives the true physical upper bound!
- **Why real-world modems hit ~33.6 kbps on this exact line:** This classic problem models a real PSTN voice telephone line ($B = 3000\text{ Hz}$, $\text{SNR} = 35\text{ dB} \implies 10^{3.5} \approx 3162$). Because practical modulation/coding falls slightly below the theoretical Shannon limit of `34.88 kbps`, classic analog V.34 dial-up modems topped out right at `33.6 kbps`!
- **Why boosting signal power alone has diminishing returns:** Because $\text{SNR}$ sits inside a **logarithm** ($\log_2$), doubling the signal power adds only **1 extra bit per Hz**, whereas doubling the **bandwidth ($B$)** doubles capacity linearly!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the Shannon-Hartley formula clearly: $C = B \log_2(1 + \text{SNR})$.
2. Substitute $B = 3000\text{ Hz}$ and $\text{SNR} = 3162$.
3. Show the log conversion cleanly: $\log_2(3163) = \frac{\log_{10}(3163)}{\log_{10}(2)} \approx 11.6271$.
4. Multiply and write the final answer with proper units: **$C \approx 34{,}881\text{ bps}$ ($34.88\text{ kbps}$)**.

### High-Yield Exam Traps
1. **Using $\log_{10}$ Instead of $\log_2$:** A classic panic mistake! Always divide $\log_{10}(1 + \text{SNR})$ by $\log_{10}(2) \approx 0.30103$ to convert to base 2.
2. **Plugging Decibels (dB) Straight Into Shannon's Formula:** Here `3162` is already the **linear** ratio. If another exam gives `SNR = 35 dB`, you MUST convert first using $\text{SNR}_{\text{linear}} = 10^{\text{SNR}_{\text{dB}} / 10} = 10^{3.5} \approx 3162$!
3. **Forgetting the `+ 1` or Dropping the Units (`bps`):** Always compute $\log_2(1 + \text{SNR})$ (critical when SNR is small!) and include `bps` or `kbps` in the final answer.
