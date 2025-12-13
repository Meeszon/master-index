These slides go over deployment for cloud applications: the requirements, the tools used, and how to monitor applications post-deployment.

## The 5 Requirements <a href="#slide-4" class="slide-link" title="Slide 4"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

### Expressivity

- **Definition:** The ability to accurately describe the full **intent** of a deployment (topology, dependencies, and logic) rather than just a list of commands.
- **Key Concept:** Tools like **TOSCA** (focus on Topology/Relationships) and **Helm** (focus on Templating/Variability).
- **Example:** "Start DB _before_ Web Server; use 3 replicas in Prod but 1 in Test."

### Transactionality

- **Definition:** Deployment is **atomic** ("All-or-Nothing"). It never leaves the system in a broken or half-finished state.
- **Key Features:** Automatic **Rollbacks**, Versioning, and Dry-runs.
- **Example (Kubernetes):** Seamless Rolling Updates. New containers are started next to old ones; traffic only switches if the new ones are "Healthy." No downtime.

### Immutability

- **Definition:** Servers are never modified after deployment. No SSH, no patching.
- **Analogy:** Treat servers like **Cattle** (disposable/replaceable), not **Pets** (precious/repairable).
- **Benefit:** Security (intrusion resilience) and consistency.

### Reproducibility

- **Definition:** Recreating the exact same system behavior regardless of time, region, or cloud provider. Solves _"It works on my machine."_
- **Key Nuance:** Includes reproducing **Performance & Cost**, not just code (e.g., same hardware specs, same pricing model).
- **Mechanism:** Uses **Controlled Deviation** (e.g., explicitly injecting different configs for Dev vs. Prod while keeping the core image identical).

### Optimality

- **Definition:** Efficiently matching **Application Requirements** (what you need) with **Infrastructure Capabilities** (what you buy).
- **Two Levels:**
  1. **Global:** Selecting the right Cloud Provider/Region (Criteria-based).
  2. **Local:** Assigning specific containers to specific nodes (Resource-based "Bin Packing").

## Deployment Architecture <a href="#slide-4" class="slide-link" title="Slide 4"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

### The Tools

- **Application Modelling (The Architect)**
  - _Goal:_ Describe the _entire_ system abstractly (Topology & Relationships).
  - _Scope:_ **"Extensibly Polytech"** (Can mix VMs, Containers, proprietary services).
  - _Example:_ **TOSCA** (Standard for modelling complex apps).
- **Encapsulated Deployment (The Package)**
  - _Goal:_ Bundle an app into a single deployable unit.
  - _Scope:_ **"Mostly Monotech"** (Focuses on one tech stack).
  - _Examples:_ **Helm** (for Containers), **SAM** (for Serverless).
- **Scripted Deployment (The Worker)**
  - _Imperative:_ A "Recipe" of steps (_"Do A, then B"_). **Example:** Ansible, Chef.
  - _Declarative:_ A "Blueprint" of the result (_"I want 3 servers"_). **Example:** Terraform, CloudFormation.

### The Targets

- **Locations:**

  - **Single/Multi-Cloud:** AWS, Azure, etc.
  - **Hybrid:** Cloud + On-Premise.
  - **Cloud-Fog Continuum:** From massive cloud servers down to tiny Edge/IoT devices.

- **Matching (Optimality):** How do we decide where to put the code?
  - **Static:** Fixed rules (Manual).
  - **Dynamic/Intelligent:** Software decides based on cost/latency in real-time.

### The Methods

- **Push-Based (Interactive)**
  - _Mechanism:_ Central server connects to target and uploads code.
  - _Best For:_ Standard Web App development.
  - _Pros/Cons:_ Fast, but requires opening firewall ports (Security risk).
- **Pull-Based (IoT/Edge)**
  - _Mechanism:_ Target device wakes up, checks central storage, and downloads updates.
  - _Best For:_ **IoT/Edge** devices with unstable internet.
  - _Pros/Cons:_ Very secure (no incoming ports needed), but updates aren't instant.
- **Combined (Modern Standard)**
  - _Mechanism:_ Dev **Pushes** code to a Repository $\rightarrow$ Server **Pulls** code from Repository.
  - _Example:_ Kubernetes (Helm push to registry $\rightarrow$ K8s pulls image).

## Examples <a href="#slide-4" class="slide-link" title="Slide 4"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

### TOSCA

This is an **OASIS standard language** used to describe the components of your application and how they relate to each other.

- **The "What":** It focuses on the **topology**—defining nodes (e.g., a database, a web server) and relationships (e.g., "hosted on," "connects to").
- **The Benefit:** It makes applications **portable**. You write a TOSCA blueprint once, and a TOSCA-compliant orchestrator can deploy it to AWS, Azure, or OpenStack without changing the code.
- **Key Concept:** "Declare what the app looks like, not just the script to install it."

### Weight-Based

This refers to **Placement Optimization** using algorithms like **Kuhn's Hungarian Method**.

- **The "What":** A method to decide _which_ software component (Artifact) goes onto _which_ server (Resource).
- **The Logic:** It uses a **Cost Matrix** (or Qualification Matrix).
  - Rows = Software Artifacts ($A$)
  - Columns = Infrastructure Resources ($R$)
  - Values = "Weights" or "Costs" (e.g., latency, price, or developer preference).
- **The Goal:** It solves the "Assignment Problem" to find the mathematically optimal matching that minimizes total cost or maximizes preference.
- **Complexity:** It is computationally heavy, making it powerful but slower for massive systems.

### Rule-Based

This is an automated "Matchmaking" process. It extends Weight-Based deployment by adding logical constraints to the decision.

- **The Core Concept:** You have Software Artifacts ($A$) and Infrastructure Resources ($R$). You need a **Matchmaker** to decide where $A$ goes, based on Constraints and Preferences ($C+P$).
- **Formula:** The system maps Artifacts to a subset of Resources using defined rules.

### Edge-Cloud Deployment

This refers to the architectural environment and the specific strategies used to manage it.

- **The Environment:** A hierarchical "Continuum" spanning from Central Cloud to Telco-Edge to On-Premise/Local Hosts.
- **Kubernetes Approaches:** Two main ways to handle this using K8s:
  1. **Adaptation:** Shrinking Kubernetes to fit on small devices (e.g., **K3s**, **Microk8s**).
  2. **Extension:** Stretching the central control cluster out to the edge (e.g., **KubeEdge**, **OpenYurt**, **SuperEdge**).
- **Key Drawback:** These approaches are currently "far from PaaS semantics and DevOps support," meaning they are still complex to manage manually.

## Post-Deployment Analysis<a href="#slide-4" class="slide-link" title="Slide 4"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

### Autonomic Approach

- **Goal:** Move from sporadic checks to continuous **systematic monitoring** (logs, metrics, traces).
- **The Model (MAPE-K):** A control loop for self-managing systems (like Kubernetes).
  - **M**onitor: Collect data.
  - **A**nalyze: Check against rules/SLAs.
  - **P**lan: Decide on fix (e.g., scale up).
  - **E**xecute: Perform action (add VM).
  - _(Backed by **K**nowledge base)._

### The Observability Stack

Tools are layered by how deep they look into the system:

- **Host/Network Level:** Basic diagnostics.
  - _Tools:_ `ping`, `netstat`, `traceroute`, `iptables`.
- **Application Level:** Health status of processes.
  - _Tools:_ `kubectl get all` (Kubernetes), `systemd` (Linux).
- **Service Level:** Heavy-lifting monitoring frameworks.
  - _Tools:_ **Prometheus** (metrics), **Loki** (logs), Icinga.
- **DevOps Level:** Visualization and Alerting.
  - _Tools:_ **Grafana** & **Kibana** (Dashboards), Email/SMS (Notifications).

**Key Takeaway:** You need automated loops (MAPE-K) to manage cloud scale, and a specific stack of tools (Prometheus/Grafana) to visualize it.
