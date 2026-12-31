---
id: blri-2023-q8
title: Baseband Frequency vs. Passband Frequency in Telecommunications
track: ict
trackLabel: ICT & Computer
subject: computer-networks
subjectLabel: Computer Networks
topic: Signals, Modulation & Transmission
itemType: written
category: previous-year
difficulty: medium
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Baseband frequency spans from 0 Hz (DC) up to a maximum cutoff frequency (low-pass channel), transmitting the original digital signal directly without carrier modulation (e.g., Ethernet LAN, USB).\n2. Passband (Broadband) frequency occupies a shifted band between f1 and f2 (f1 > 0, band-pass channel) by modulating the signal onto a high-frequency carrier wave (e.g., Wi-Fi, 4G/5G, FM radio, Cable TV).\n3. Baseband sends one signal at a time over short cables cheaply; Passband lets many channels share one medium simultaneously via FDM and travels over wireless airwaves."
memoryHook: "Baseband = talking directly through a private tin-can string starting at 0 Hz (1 voice per wire); Passband = shifting each radio station onto its own carrier frequency lane (88.0, 96.4, 102.0 MHz) so dozens fly through the air together!"
tags:
  - baseband
  - passband
  - modulation
  - data-communication
  - computer-networks
  - blri
  - written
---

## Problem Statement

What are **Baseband frequency** and **Passband frequency** in telecommunications and data communication? Differentiate between baseband and passband transmission with examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Private One-Lane Office Intercom (Baseband):** Imagine two desks connected by a single private wire. Rahim speaks straight into the microphone, and his raw voice goes directly down the wire—no tuning dial, no channel selector. It is cheap, simple, and crystal clear over short distances. The catch? While Rahim is using that wire, **nobody else** can speak on it at the same time, and you can't beam a raw low-pitched voice miles through open air!

**Scene 2 -- A Multi-Lane Radio Highway (Passband):** Now imagine ten different FM radio stations across Dhaka broadcasting music through the exact same open sky at the same moment! If all ten stations shouted at raw human-voice pitch, the sky would turn into unlistenable noise. Instead, each station rides on its own dedicated high-frequency lane—Station A at `88.0 MHz`, Station B at `92.8 MHz`, Station C at `96.4 MHz`. Your car radio simply tunes a filter to pass **only** the band around `96.4 MHz` and ignores all the other lanes!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Raw voice traveling directly from `0` up to top pitch | **Baseband Signal / Baseband Frequency** — spectrum starts near **`0 Hz` (DC)** up to $f_{\max}$ (low-pass channel). |
| Dedicated high-frequency radio lane (e.g., `96.4 MHz +/- 0.1 MHz`) | **Passband Frequency** — shifted spectrum between $f_1$ and $f_2$ where $f_1 > 0$ (band-pass channel). |
| Riding a raw voice onto a high-frequency lane | **Carrier Modulation** (ASK, FSK, PSK, QAM, AM, FM). |
| Ten stations flying through the air simultaneously without colliding | **Frequency Division Multiplexing (FDM)** enabled by passband channels. |
| Private desk-to-desk wire carrying one digital stream | **Baseband Transmission** (e.g., Ethernet over twisted-pair UTP, USB, PCIe). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Frequency Spectrum Visualization

```text
BASEBAND (Low-Pass: 0 Hz to f_max)        PASSBAND (Band-Pass: f1 to f2, centered at fc)

Power                                     Power
 ^                                         ^
 |#########                                |            ###########
 |#########                                |            ###########
 +---------+-------------> Freq (Hz)       +------+-----+-----+-----+----> Freq (Hz)
 0       f_max                             0      f1    fc    f2
```

### 1. Baseband Frequency & Transmission
- **Definition:** The frequency range occupied by the **original, unmodulated signal**, extending from **`0 Hz` (DC)** (or near `0 Hz`) up to an upper cutoff frequency $f_{\max}$.
- **How It Works:** Digital bits (`0`s and `1`s) are converted directly into discrete voltage pulses using **line coding** (NRZ, Manchester, 4B/5B) and sent across a **low-pass channel**.
- **Multiplexing:** Uses the **entire bandwidth** of the medium for a single signal at any instant (multiple users can only share via **TDM — Time Division Multiplexing**).
- **Examples:** Wired **Ethernet LAN** (`100BASE-TX`, `1000BASE-T` — notice the `BASE` in the name!), USB, SATA, HDMI, short-range serial links.

### 2. Passband Frequency & Transmission
- **Definition:** A range of frequencies bounded strictly above zero—between lower cutoff $f_1 > 0$ and upper cutoff $f_2$—centered around a high-frequency **carrier wave ($f_c$)**, passing through a **band-pass channel**.
- **How It Works:** A **modulator** shifts the original baseband signal up onto carrier frequency $f_c$ (using **ASK, FSK, PSK, QAM**, AM, or FM), and a **demodulator** at the receiver shifts it back down to baseband!
- **Multiplexing:** Enables **FDM (Frequency Division Multiplexing)**—dozens of independent channels occupy non-overlapping frequency bands on the same wire or wireless spectrum simultaneously.
- **Examples:** **Wi-Fi (2.4 GHz / 5 GHz)**, **4G/5G cellular**, **AM/FM radio**, **Satellite TV**, **Cable broadband (DOCSIS)**, **DSL**.

### Key Differences Table

| Feature | Baseband | Passband (Broadband) |
|---|---|---|
| **Frequency Range** | Starts at/near **`0 Hz`** to $f_{\max}$ (low-pass) | Non-zero band **$f_1$ to $f_2$** around carrier $f_c$ (band-pass) |
| **Signal Type** | Original digital/analog signal (line-coded) | Modulated analog carrier wave (ASK/FSK/PSK/QAM) |
| **Modem / Modulator Needed?** | **No** (simple transceiver / line coder) | **Yes** (modulator & demodulator required) |
| **Simultaneous Channels** | One channel at a time (shares only via TDM) | Multiple simultaneous channels via **FDM** |
| **Transmission Distance** | Short to medium (suffers attenuation/distortion) | Long distance & wireless propagation |
| **Cost & Complexity** | Simple and low-cost | More complex and expensive hardware |
| **Examples** | Ethernet (`1000BASE-T`), USB, RS-232 | Wi-Fi, 4G/5G, FM/AM Radio, Cable TV, DSL |

### Why This Works & Why Not

- **Why wireless communication MUST use Passband (never Baseband):** An efficient antenna needs a physical length roughly around a quarter wavelength ($\lambda / 4$). Sending a `3 kHz` baseband voice directly through the air would require an antenna **25 kilometers tall**! Modulating it up to a `2.4 GHz` passband carrier shrinks the antenna down to just **`3 centimeters`**—fitting right inside your smartphone!
- **Why wired LANs (Ethernet) prefer Baseband:** Inside an office building over a dedicated copper cable, you don't need antennas or multiple TV channels—skipping carrier modulation keeps NICs cheap, low-latency, and ultra-fast (1 Gbps / 10 Gbps).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Baseband frequency** (`0 Hz` to $f_{\max}$, unmodulated low-pass signal) and **Passband frequency** ($f_1$ to $f_2$ with $f_1 > 0$, carrier-modulated band-pass signal).
2. Sketch the two simple frequency-spectrum blocks (`0` to `f_max` vs. `f1` to `f2` centered at `fc`).
3. Present a crisp **6-row Comparison Table** including multiplexing (**TDM** vs. **FDM**), modulation requirement, distance, and concrete examples (`Ethernet` vs. `Wi-Fi / 4G / Radio`).

### High-Yield Exam Traps
1. **Saying Baseband Cannot Be Shared by Multiple Users:** Baseband cannot use *FDM* (frequency sharing), **but it CAN use TDM** (Time Division Multiplexing—taking turns in tiny time slices)!
2. **Forgetting What `BASE` Means in `1000BASE-T`:** The `BASE` literally stands for **Baseband**! (`1000` Mbps, `BASE`band, `T`wisted-pair).
3. **Confusing Passband with "Wide Bandwidth":** A passband channel can actually be quite narrow (like a `200 kHz` FM channel); what defines **passband** is that its lower frequency $f_1$ is strictly **above `0 Hz`**.
