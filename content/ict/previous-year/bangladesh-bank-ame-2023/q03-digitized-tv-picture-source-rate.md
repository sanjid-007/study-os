---
id: bb-ame-2023-q3
title: Digitized TV Picture Source Bit Rate Calculation (480 x 500 Pixels, 32 Levels, 30 fps)
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Digital Video Bit Rate & Quantization
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Pixels per picture (frame) = 480 x 500 = 240,000 pixels.\n2. Each pixel takes 1 of 32 intensity levels, requiring log2(32) = 5 bits per pixel (NOT 32 bits!).\n3. Source rate R = 240,000 pixels/frame x 5 bits/pixel x 30 frames/sec = 36,000,000 bps = 36 Mbps."
memoryHook: "Multiply three simple numbers: Dots per Photo (480 x 500 = 240,000) x Switches per Dot (log2(32) = 5 bits) x Photos per Second (30) = 36 Million bits per second (36 Mbps)!"
version: 1
tags:
  - bit-rate
  - source-rate
  - digital-video
  - quantization
  - data-communication
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Suppose that a digitized TV picture is to be transmitted from a source that uses a matrix of $480 \times 500$ picture elements (pixels), where each pixel can take on one of $32$ intensity values. Assume that $30$ pictures are sent per second. (This digital source is roughly equivalent to broadcast TV standards that have been adopted.)

Find the **source rate $R$ (in bps)**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Flipbook Made of Tiny Lightbulbs:** Think of a digital TV screen as a giant grid of tiny lightbulbs arranged in `480` rows and `500` columns. Multiply `480 x 500`, and you get **`240,000` tiny bulbs** lighting up to form a single still photo.

**Scene 2 -- How Many On/Off Switches Control One Bulb?** Each bulb doesn't just turn on or off—it can glow at **`32` different brightness levels** (from pitch dark level `0` to full bright level `31`). How many simple yes/no switches do you need to pick one of `32` levels?
- `1` switch gives `2` levels.
- `2` switches give `4` levels.
- `3` switches give `8` levels.
- `4` switches give `16` levels.
- **`5` switches give `32` levels** ($2^5 = 32$)!

So describing a single complete still photo takes `240,000 bulbs x 5 switches = 1,200,000` switch settings!

**Scene 3 -- Turning Still Photos Into Smooth Video:** To make the picture move smoothly like real TV, the broadcaster flashes **`30` full photos every single second** like a fast flipbook! Multiply `1,200,000` bits per photo by `30` photos per second, and the cable must carry **`36,000,000` bits every second** (`36 Mbps`)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `480 x 500` grid of tiny lightbulbs | **Spatial Resolution / Pixel Matrix** ($240,000$ pixels per frame). |
| `32` brightness levels per bulb | **Quantization Levels ($L = 32$)**. |
| `5` yes/no switches per bulb ($2^5 = 32$) | **Bit Depth / Bits per Pixel ($n = \log_2 L = 5\text{ bits/pixel}$)**. |
| `30` still photos flashed every second | **Frame Rate ($f = 30\text{ fps}$)**. |
| `36,000,000` switches sent every second | **Uncompressed Source Bit Rate ($R = 36\text{ Mbps}$)**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formula

The uncompressed digital video source bit rate $R$ (in bits per second, bps) is:

$$R = (\text{Pixels per frame}) \times (\text{Bits per pixel}) \times (\text{Frames per second})$$

where for $L$ intensity (quantization) levels:

$$\text{Bits per pixel} = \lceil \log_2(L) \rceil$$

### Step-by-Step Calculation

1. **Number of pixels per picture (frame):**
   $$N_{\text{pixels}} = 480 \times 500 = 240,000 \text{ pixels/frame}$$

2. **Number of bits required per pixel for $32$ intensity levels:**
   $$b = \log_2(32) = \log_2(2^5) = 5 \text{ bits/pixel}$$

3. **Bits per complete picture (frame):**
   $$B_{\text{frame}} = 240,000 \times 5 = 1,200,000 \text{ bits/frame} \quad (= 1.2 \text{ Mbits/frame})$$

4. **Source bit rate $R$ at $30$ pictures per second:**
   $$R = 1,200,000 \text{ bits/frame} \times 30 \text{ frames/s} = \mathbf{36,000,000 \text{ bps}} = \mathbf{36 \text{ Mbps}}$$

### Independent Check

$$480 \times 500 \times 5 \times 30 = (480 \times 500) \times 150 = 240,000 \times 150 = 36,000,000 \text{ bps}$$
Exact match!

### Why This Works & Why Not

- **Why you take $\log_2(32) = 5$ instead of multiplying by $32$:** A pixel only takes **one** of the $32$ intensity levels at a time—not all 32 simultaneously! A 5-bit binary code (`00000` to `11111`) uniquely represents all $2^5 = 32$ levels. Multiplying by `32` would waste over 6x more bandwidth (one-hot encoding).
- **Why real broadcast TV uses far less than 36 Mbps over the air:** This calculation gives the **raw uncompressed source rate**. In real life, video codecs like H.264/MPEG-4 exploit huge spatial similarity (blue sky pixels look alike) and temporal similarity (consecutive frames at 30 fps barely change) to compress `36 Mbps` down to ~`2–5 Mbps`!
- **Why `1 Mbps = 1,000,000 bps` (not $2^{20}$) in data communication:** Transmission bit rates ALWAYS use decimal SI prefixes (`1 kbps = 10^3 bps`, `1 Mbps = 10^6 bps`), whereas RAM/storage capacities use binary prefixes (`1 KB = 2^{10} B`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. List all given values cleanly: Matrix $= 480 \times 500$, Intensity levels $L = 32$, Frame rate $= 30\text{ frames/s}$.
2. Show explicitly: $\text{Bits per pixel} = \log_2(32) = 5\text{ bits}$.
3. Write the master formula $R = \text{Pixels} \times \text{Bits/pixel} \times \text{Frames/sec}$.
4. Compute and box the final answer in both forms: **$36,000,000\text{ bps}$ ($36\text{ Mbps}$)**.

### High-Yield Exam Traps
1. **Multiplying by `32` Instead of `5`:** Always convert "number of intensity levels ($L$)" to bits using $\log_2(L)$!
2. **Confusing Bits (`bps`) With Bytes (`Bps`):** The question asks for **bps** (bits per second); do NOT divide by `8`!
3. **Dropping a Zero in Mental Multiplication:** Check place values carefully: $480 \times 500 = 240,000$ (four zeros), times $5 = 1,200,000$, times $30 = 36,000,000$ (six zeros = $36\text{ Mbps}$).
