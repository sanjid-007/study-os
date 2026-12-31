---
id: sgfl-2023-q3
title: Network Address Translation (NAT) Explained with Topology Diagram
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: NAT & Private-to-Public IP Translation
category: previous-year
itemType: written
difficulty: easy
examSlug: sgfl-ae-it-2023
examInstitute: SGFL
examPost: Assistant Engineer (IT)
examYear: 2023
examDate: "2023-03-18"
examAuthority: BUET
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  NAT (Network Address Translation) runs on a border router/firewall to translate internal private LAN IP addresses (like 192.168.0.2, 192.168.0.3) into one (or a few) routable public IP address(es) assigned by the ISP so many home/office devices can share a single public IPv4 address.
  PAT (Port Address Translation / NAT Overload) tracks unique source TCP/UDP port numbers in a NAT translation table so returning Internet packets route back to the exact internal PC.
memoryHook: "NAT = one office receptionist phone number shared by 100 internal desk extensions — rewriting the return address on outgoing mail and routing replies back inside!"
tags:
  - nat
  - pat
  - ipv4
  - private-ip
  - networking
---

## Problem Statement

What is NAT (Network Address Translation)? Explain how it works with a clear network topology diagram.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an apartment building with **50 families** inside (`Flat 101`, `Flat 102`, ..., `Flat 150`), but the city postal service only gave the whole building **ONE single official street address** (`172.122.42.41`)!

Private flat numbers like `"Flat 102"` cannot be mailed across the global city because every building has a `"Flat 102"`. So the building's **front gatekeeper (the Router)** handles every letter smartly:
1. When Rahim in `Flat 102` sends a letter to Google, the gatekeeper writes down in a quick notebook: **`"Return Tag #5001 -> Flat 102"`**, erases `"Flat 102"` from the envelope, and stamps the building's official public address + `Tag #5001` before dropping it into the city mail!
2. When Google replies to the building's public address with `Tag #5001`, the gatekeeper checks the notebook, sees `Tag #5001 = Flat 102`, swaps the address back to `Flat 102`, and slides the reply right under Rahim's door!

All 50 families browse the world simultaneously using just **one** public IPv4 address — and strangers outside cannot even see the private flat numbers inside!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Private apartment flat numbers (`192.168.0.2`, `192.168.0.3`) | **Private IPv4 Addresses (RFC 1918)** (not routable on the Internet) |
| Building's single official street address (`172.122.42.41`) | **Public IPv4 Address** (assigned by the ISP on WAN port) |
| Front gatekeeper swapping addresses & keeping a notebook | **NAT / PAT Router** + **NAT Translation Table** |
| Unique Return Tag (`#5001`) distinguishing each device/tab | **Source Port Number** (PAT / NAT Overload) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

**NAT (Network Address Translation)** modifies IP address (and typically TCP/UDP port) fields in packet headers as traffic crosses a border router or firewall between a private LAN and the public Internet.

### Network Topology Diagram
```text
   [ PC 1: 192.168.0.2 ] --\        LAN: 192.168.0.1    WAN: 172.122.42.41
                            +-----> [ NAT Router / Modem ] ==============> ( Internet )
   [ PC 2: 192.168.0.3 ] --/          (NAT Table maps       Public IP
                                     Private IP:Port <->   assigned by ISP
                                     Public IP:Port)
```

### Step-by-Step Packet Walkthrough (PAT / NAT Overload)
1. **Outbound Request:** PC 1 (`192.168.0.2:51000`) sends an HTTPS packet to `142.250.190.46:443`.
2. **NAT Translation & Table Entry:** The NAT router replaces source `192.168.0.2:51000` with its WAN public IP `172.122.42.41:40001` and records the mapping `(192.168.0.2:51000 <-> 172.122.42.41:40001)`.
3. **Internet Delivery:** Public Internet routers route the packet cleanly because `172.122.42.41` is globally routable.
4. **Inbound Reply:** When the reply returns to `172.122.42.41:40001`, the NAT router looks up port `40001` in its table, rewrites the destination back to `192.168.0.2:51000`, and delivers it to PC 1.

### Three Types of NAT
- **Static NAT:** Permanent 1-to-1 private-to-public mapping (used for public web/mail servers).
- **Dynamic NAT:** Maps private IPs to a pool of public IPs on first-come basis.
- **PAT (NAT Overload):** Many-to-1 mapping using unique TCP/UDP ports (used by 99% of home & office routers!).

### Why This Works & Why Not
- **Why NAT saved IPv4 from running out decades ago:** Billions of phones and laptops live behind RFC 1918 private IPs (`10.x`, `172.16–31.x`, `192.168.x`) while sharing a tiny pool of public IPv4 addresses.

## 4. Written Exam Blueprint & Common Traps

1. **Draw the LAN -> NAT Router (Private IP | Public IP) -> Internet diagram** clearly.
2. **Explain both outbound rewrite and inbound NAT-table reverse lookup**, and name Static NAT, Dynamic NAT, and PAT.
3. **Common Trap:** Thinking NAT alone replaces a firewall — while NAT hides internal IPs from unsolicited inbound traffic, it does NOT inspect malware or outbound attacks; you still need a stateful firewall!
