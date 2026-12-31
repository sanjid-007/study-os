---
id: bb-ap-2023-q8
title: UML Class Diagram for a Token-Ring Based Local Area Network (LAN)
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: UML Class Diagrams & Object Modeling
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. Model the ring with six core classes: LAN, Node (with a self-association nextNode), Workstation, Server, Printer, FileServer, and Packet.\n2. Workstation and Server inherit from Node (generalization), and Printer and FileServer inherit from Server to specialize how received packets are handled.\n3. Node has a 1-to-1 self-association ('nextNode') forming the circular ring, while LAN aggregates/associates with Nodes and Nodes pass Packet objects around."
memoryHook: "In the Circular Office Desk Ring, every Desk knows the Next Desk on its right (Self-Association), Writer Desks send memos, Receiver Desks split into Printers and Filing Cabinets, and every Memo Envelope carries From, To, and Message!"
version: 1
tags:
  - uml
  - class-diagram
  - token-ring
  - software-engineering
  - oop-design
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Draw a **UML Class Diagram** for the following system description:

A token-ring based local area network (LAN) is a network consisting of nodes in which network packets are sent around. Every node has a unique name within the network and refers to its next node. Different kinds of nodes exist: Workstations are originators of messages; servers and printers are network nodes that can receive messages. Packets contain an originator, a destination, and content, and are sent around on a network. A LAN is a circular configuration of nodes.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Circular Office Floor Passing Envelopes:** Picture an office where all the desks are arranged in one closed circle (the **Office Ring**). Every desk has a unique nameplate on the front (`Desk-1`, `Desk-2`, etc.) and a sticky arrow pointing to the **exact next desk** clockwise around the circle.

**Scene 2 -- Different Kinds of Desks:** Even though every desk sits in the same circle and passes envelopes forward, different desks have special jobs:
- **Writer Desks (Workstations):** Their special job is to create and launch new message envelopes onto the ring.
- **Receiver Desks (Servers):** Their special job is to check incoming envelopes (`"Is this envelope addressed to me?"`) and act on them instead of just passing them along.
  - A **Print Desk (Printer)** is a specialized Receiver Desk that prints the envelope's contents onto paper.
  - A **Filing Desk (File Server)** is a specialized Receiver Desk that saves the envelope's contents into a storage cabinet.

**Scene 3 -- The Traveling Envelope:** Each **Envelope (Packet)** carries three labels: who sent it (`originator`), who it is for (`destination`), and the actual letter inside (`content`). When a Writer Desk drops an envelope onto the circle, each desk receives it, checks the address, and either handles it (if it is the matching Receiver Desk) or hands it to its `next` desk around the ring!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| The entire circular office floor (`LAN`) | **Class `LAN`** — aggregates/holds a collection (`1..*`) of `Node` objects. |
| Any desk in the circle (`Node`) | **Base Class `Node`** — stores `name: String` and `nextNode: Node`, with `accept(p: Packet)`. |
| Sticky arrow from a desk to the next desk | **Self-Association (`nextNode`, multiplicity `1`)** on `Node` — creates the circular linked ring. |
| Writer Desks & Receiver Desks being types of Desks | **Generalization (Inheritance)** — hollow triangle arrow pointing from `Workstation` and `Server` up to `Node`. |
| Print Desk & Filing Desk specializing Receiver Desk | **Multi-level Inheritance** — `Printer` and `FileServer` inherit from `Server` (or directly from `Node`). |
| Traveling message envelope | **Class `Packet`** — encapsulates `originator`, `destination`, `content` and query methods (`isDestination`, `getContent`). |
| Desks handling/passing envelopes | **Dependency / Usage Association** between `Node` and `Packet`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete UML Class Diagram (ASCII Blueprint)

```text
                                      +-----------------------+
                                      |   nextNode (0..1 / 1) |
                                      |                       v
+--------------------+     1     *    +----------------------------+
|        LAN         |<>--------------|            Node            |
+--------------------+   consists of  +----------------------------+
| - name : String    |                | - name : String            |
+--------------------+                | - nextNode : Node          |
                                      +----------------------------+
                                      | + accept(p: Packet) : void |
                                      | + getNextNode() : Node     |
                                      | + setNextNode(n: Node)     |
                                      +----------------------------+
                                                    ^
                                                    | (Generalization)
                             +----------------------+----------------------+
                             |                                             |
               +---------------------------+             +-----------------------------------+
               |        Workstation        |             |              Server               |
               +---------------------------+             +-----------------------------------+
               | + originate(p: Packet)    |             | + accept(p: Packet) : void        |
               +---------------------------+             | + isForMe(p: Packet) : boolean    |
                                                         +-----------------------------------+
                                                                           ^
                                                                           |
                                                      +--------------------+--------------------+
                                                      |                                         |
                                         +---------------------------+             +---------------------------+
                                         |          Printer          |             |        FileServer         |
                                         +---------------------------+             +---------------------------+
                                         | + print(p: Packet) : void |             | + save(p: Packet) : void  |
                                         +---------------------------+             +---------------------------+


+-----------------------------------------+
|                 Packet                  |
+-----------------------------------------+
| - originator : String                   |
| - destination : String                  |
| - content : String                      |
+-----------------------------------------+
| + isOriginator(n: Node) : boolean       |
| + isDestination(n: Node) : boolean      |
| + getContent() : String                 |
+-----------------------------------------+
   ^
   |  (used / passed by Node, Workstation, Server, Printer, FileServer)
```

### Summary of UML Relationships Used

| Relationship | Between Classes | UML Symbol | Purpose in the Token-Ring LAN |
|---|---|---|---|
| **Aggregation / Association** | `LAN` -> `Node` (`1` to `*`) | Hollow diamond / solid line | A LAN consists of multiple nodes connected in a ring. |
| **Self-Association** | `Node` -> `Node` (role: `nextNode`, `1`) | Solid line looping back to `Node` | Every node holds a reference to the next node in the circular topology. |
| **Generalization (Inheritance)** | `Workstation`, `Server` -> `Node` | Solid line + hollow triangle arrowhead | Workstations and Servers *are* specialized kinds of Nodes. |
| **Generalization (Inheritance)** | `Printer`, `FileServer` -> `Server` | Solid line + hollow triangle arrowhead | Printers and FileServers are specialized receiving Servers (`print()` vs `save()`). |
| **Dependency** | `Node` / subclasses `..>` `Packet` | Dashed arrow | Nodes create, inspect, forward, and consume `Packet` objects. |

### Why This Works & Why Not

- **Why a Self-Association on `Node` is essential:** The prompt specifically says *"every node refers to its next node"* and *"a LAN is a circular configuration of nodes."* Modeling `nextNode` as a self-association (`Node -> Node`) captures the exact circular ring structure cleanly in UML without inventing a separate fake "NextNode" class.
- **Why grouping `Printer` and `FileServer` under `Server` (which extends `Node`) is cleaner than duplicating logic:** Both printers and file servers share common receiving behavior (`isForMe(p)` to check if `p.destination` matches this node's `name`). Placing that shared behavior in `Server` avoids repeating the same code in every receiver class (DRY principle).
- **Why `Packet` is NOT a subclass of `Node`:** A packet is *data sent across* the network, not a network device ("is-a" fails!). It must be its own standalone class connected via a usage/dependency relationship.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw clean 3-compartment UML boxes (`Class Name`, `Attributes`, `Operations`) for `LAN`, `Node`, `Workstation`, `Server`, `Printer`, `FileServer`, and `Packet`.
2. Explicitly label the **Self-Association** (`nextNode`) looping from `Node` back to `Node`, plus the **Association/Aggregation** between `LAN` and `Node` (`1` to `1..*`).
3. Use **hollow triangle arrowheads** pointing *upward* to the parent class (`Workstation -> Node`, `Server -> Node`, `Printer -> Server`, `FileServer -> Server`) to show Generalization.
4. Include key attributes (`-name: String`, `-originator`, `-destination`, `-content`) and methods (`+accept(p: Packet)`, `+originate()`, `+print()`, `+save()`).

### High-Yield Exam Traps
1. **Reversing the Inheritance Arrow:** Always point the hollow triangle **toward the superclass (`Node`)**, never downward toward `Workstation` or `Printer`!
2. **Forgetting the Self-Association on `Node`:** Skipping the circular `nextNode` loop misses the core "token-ring" requirement of the prompt.
3. **Making `Packet` Inherit From `Node` or `LAN`:** Never use inheritance when the real relationship is *"uses / passes"*—use a dashed dependency arrow or association instead.
