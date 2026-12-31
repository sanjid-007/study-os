---
id: dmtcl-2023-q6
title: Cloud Computing Service Models — IaaS, PaaS, and SaaS
track: ict
trackLabel: ICT & Computer
subject: cloud-computing
subjectLabel: Cloud Computing
topic: Cloud Service Models (IaaS, PaaS, SaaS)
itemType: written
category: previous-year
examSlug: dmtcl-ae-ict-2023
examInstitute: DMTCL
examPost: Assistant Engineer (ICT)
examYear: 2023
examDate: "2023-01-27"
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. IaaS (Infrastructure as a Service) rents raw virtual hardware—VMs, storage, networks—while you manage the OS, runtime, and apps (e.g., AWS EC2, Azure VMs, Google Compute Engine).\n2. PaaS (Platform as a Service) gives developers a ready-to-deploy platform (OS, runtime, scaling managed by provider) so you focus ONLY on your code and data (e.g., Google App Engine, Heroku, Azure App Service).\n3. SaaS (Software as a Service) delivers complete ready-to-use applications directly in a browser/app with zero server or code management (e.g., Gmail, Microsoft 365, Salesforce, Google Docs)."
memoryHook: "Think of eating pizza: renting an empty kitchen & oven to cook yourself is IaaS, ordering hot pizza delivered to your own dining table is PaaS, and walking into a restaurant to just sit and eat is SaaS!"
version: 1
tags:
  - cloud-computing
  - iaas
  - paas
  - saas
  - service-models
  - dmtcl
  - written
---

## Problem Statement

Describe **SaaS**, **IaaS**, and **PaaS** in cloud computing, highlighting who manages what and giving real-world examples of each.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Four Ways to Enjoy a Hot Pizza Tonight:** Suppose you want to eat pizza tonight. Depending on how much work you want to do yourself versus hand off to a service provider, you have four choices—from doing everything yourself all the way to sitting down and eating immediately!
1. **Cooking 100% at Home (Traditional On-Premises):** You buy the house, buy the oven, pay the electricity bill, knead the dough, bake the pizza, set the table, and wash every dish yourself!
2. **Renting a Fully Equipped Kitchen Room (IaaS):** Someone else owns the building, gas line, electricity, and commercial oven—you simply rent the raw kitchen equipment by the hour! You still choose the recipe, cook the pizza, and manage your own kitchen staff.
3. **Hot Pizza Delivered to Your Door (PaaS):** The pizzeria owns the building, oven, dough, AND bakes the pizza for you! You don't touch an oven—you just bring your own toppings/drinks, set your dining table, and enjoy!
4. **Dining Out at a Pizza Restaurant (SaaS):** You literally walk in, sit down, and eat! The restaurant handles the building, ovens, chefs, recipes, tables, and dishwashing—you just use the finished meal immediately!

Notice the smooth slider: as you move from **IaaS $\rightarrow$ PaaS $\rightarrow$ SaaS**, you give up low-level hardware control in exchange for **dramatically less management work and faster speed**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Cooking 100% at home (own oven + kitchen + ingredients) | **On-Premises Data Center** — organization manages every single layer from physical servers to apps. |
| Renting raw kitchen equipment & ovens by the hour | **IaaS (Infrastructure as a Service)** — provider manages physical hardware & virtualization; user manages OS, middleware, runtime, data, and apps. |
| Ready-baked pizza delivered so you focus only on serving | **PaaS (Platform as a Service)** — provider manages hardware, OS, and runtime; developers manage ONLY application code and data. |
| Walking into a restaurant and eating immediately | **SaaS (Software as a Service)** — provider manages everything; end users simply log in and use the software via browser/app. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Shared Responsibility Stack (Who Manages What?)

```text
Layer               On-Premises     IaaS           PaaS           SaaS
---------------------------------------------------------------------------
Applications        [  You   ]   [  You   ]     [  You   ]     (Provider)
Data                [  You   ]   [  You   ]     [  You   ]     (Provider)*
Runtime             [  You   ]   [  You   ]     (Provider)     (Provider)
Middleware          [  You   ]   [  You   ]     (Provider)     (Provider)
Operating System    [  You   ]   [  You   ]     (Provider)     (Provider)
Virtualization      [  You   ]   (Provider)     (Provider)     (Provider)
Servers / Storage   [  You   ]   (Provider)     (Provider)     (Provider)
Networking          [  You   ]   (Provider)     (Provider)     (Provider)

*In SaaS, the provider hosts/manages the database & platform, while you still own your account data.
```

### Detailed Comparison Table

| Dimension | **IaaS** (Infrastructure as a Service) | **PaaS** (Platform as a Service) | **SaaS** (Software as a Service) |
|---|---|---|---|
| **What Is Delivered** | Virtualized computing resources: Virtual Machines (VMs), block storage, virtual networks, load balancers. | Complete development & deployment environment: OS, language runtimes, databases, auto-scaling tools. | Complete, ready-to-use end-user software accessed over the Internet (web browser or mobile app). |
| **Primary Users** | System administrators, network & cloud infrastructure engineers. | Software developers & DevOps engineers building custom apps. | Everyday end users and business teams. |
| **Control vs. Ease** | Highest control & flexibility; highest admin workload (OS patching, security config). | Balanced—developers code & deploy fast without patching OS/servers. | Easiest to adopt (instant sign-up, zero maintenance); least low-level customization. |
| **Pricing Model** | Pay-as-you-go per vCPU, RAM, storage GB, bandwidth. | Pay per app instance/usage/runtime hours. | Per-user monthly/annual subscription (or freemium). |
| **Real-World Examples** | **AWS EC2**, **Google Compute Engine (GCE)**, **Microsoft Azure VMs**, DigitalOcean Droplets. | **Google App Engine**, **Heroku**, **AWS Elastic Beanstalk**, **Azure App Service**, Vercel. | **Gmail**, **Google Workspace**, **Microsoft 365**, **Salesforce**, **Slack**, **Zoom**, **Dropbox**. |

### Why This Works & Why Not

- **Why a startup picks PaaS or SaaS over IaaS:** A 3-person startup building an e-commerce app should NEVER waste weeks manually patching Linux servers or running their own email server! Using **SaaS** (`Gmail`) for email and **PaaS** (`App Engine / Vercel`) for deploying their app lets them ship features in days.
- **Why banks or large telecoms still need IaaS:** Legacy enterprise software requiring a custom OS kernel, strict custom firewall appliances, or specialized GPU clusters cannot fit inside rigid PaaS sandboxes—**IaaS** gives full OS-level control without buying physical data center racks!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Expand all three acronyms clearly:
   - **IaaS:** Infrastructure as a Service
   - **PaaS:** Platform as a Service
   - **SaaS:** Software as a Service
2. Draw the compact **Responsibility Stack** (showing the staircase dividing *User-Managed* vs. *Provider-Managed* layers—examiners LOVE this visual!).
3. Provide **2–3 accurate real-world examples** for every model (IaaS: `AWS EC2, Azure VMs`; PaaS: `Google App Engine, Heroku`; SaaS: `Gmail, Microsoft 365, Salesforce`) and note the target user group (SysAdmins / Developers / End Users).

### High-Yield Exam Traps
1. **Calling AWS (the whole cloud) "Only IaaS":** Amazon Web Services offers ALL three—**AWS EC2** is IaaS, **AWS Elastic Beanstalk** is PaaS, and **Amazon WorkMail / Chime** is SaaS! Always name the *specific service* (e.g., `AWS EC2`, `Google App Engine`, `Gmail`)!
2. **Mixing Up Who Manages the OS in IaaS vs. PaaS:** In **IaaS**, **YOU** choose and patch the OS (Ubuntu, Windows Server); in **PaaS**, the **Cloud Provider** manages the OS and runtime for you!
3. **Forgetting to Contrast Control vs. Management Overhead:** Mentioning the trade-off (`IaaS = max control`, `SaaS = zero maintenance`) turns a flat definition list into an analytical A+ answer.
