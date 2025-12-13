**Service Scalability:** Defined as the potential of a system to adapt to accommodate varying demand. It is distinct from the actual _action_ of scaling.

## Core Scalability Properties

To assess how scalable a service is, three specific properties are analyzed:

- **Elasticity:** Measures how responsive the system is to demand changes and at what granularity. It represents the degree to which the scaling potential is utilized.
- **Boundedness:** Defines the upper and lower limits of the system's capacity.
- **Transformativity:** Assesses whether the system maintains its structure (self-similarity) as it scales or if bottlenecks alter its behavior.

## Scaling Techniques

### Vertical Scaling (Scale Up/Down)

- **Concept:** Adding resources (CPU, RAM) to a single node or container.
- **Mechanism:** Achieved via hypervisors (e.g., memory ballooning, CPU hot-plugging).
- **Container Limitations:** While Docker supports resource limits, dynamic vertical scaling is often slow and not well-supported in public clouds. It is generally less suitable for immediate load spikes compared to horizontal scaling.

### Horizontal Scaling (Scale Out/In)

- **Concept:** Adding more instances or nodes over the network.
- **Optimization:** Involves finding the "sweet spot" between performance (makespan) and cost.
- **Limitations:** Subject to **Amdahl’s Law**, which states that the effectiveness of adding resources diminishes as the parallel portion of the task reaches its limit.

### Diagonal Scaling

- **Concept:** A hybrid approach combining both vertical and horizontal scaling.
- **Benefits:** Can yield significant cost savings (e.g., ~25% in private clouds) by optimizing resource allocation before replicating.
- **Challenges:** Difficult to implement in public clouds due to coarse granularity and flat pricing models.

## Autoscaling Methodologies

### Reactive Autoscaling

- **Trigger:** Scales based on current system metrics (e.g., CPU load > 80%).
- **Drawback:** Can lead to "chaotic" oscillation between over-provisioning and under-provisioning, increasing the risk of Service Level Agreement (SLA) violations during sudden spikes.

### Proactive Autoscaling

- **Trigger:** Scales based on predicted future demand.
- **Technique:** Uses historical data and Time Series prediction (Machine Learning).
- **Mathematical Models:** Utilizes Autoregression (AR), Moving Average (MA), ARIMA, and spline interpolation to forecast load.
- **Benefit:** Allows for controlled over-provisioning, ensuring SLAs are maintained before the load actually hits.

## Provisioning Challenges & Metrics

- **Resource Mismatches:** In containerized environments (like FaaS), there is often a mismatch between the billing cycle/memory allocation and the actual application needs.
- **Over provisioning:** Results in wasted cost but maintains performance/SLAs.
- **Under provisioning:** Saves money but risks crashing the application or violating SLAs.
- **Granularity:**
  - **Fine-grained:** Common in FaaS (small steps, e.g., 1MB).
  - **Coarse-grained:** Common in IaaS/PaaS (large steps, e.g., 512MB).
- **Performance Metrics:** Scalability is measured by **Execution Time** (processing), **Response Time** (client-side), and **Spawn Time** (how fast a new instance creates).

## Kubernetes and Container Scaling

- **Mechanisms:**
  - **HPA (Horizontal Pod Autoscaler):** Adds replicas based on utilization (CPU/RAM).
  - **VPA (Vertical Pod Autoscaler):** Adjusts resource requests/limits for containers.
  - **KEDA:** Event-driven autoscaling (e.g., based on queue length).
- **Scale-to-Zero:** A capability (prominent in Serverless/Knative) where replicas drop to zero when idle to save costs.
- **Configuration Risks:**
  - **Clashes:** You cannot easily run HPA and VPA on the same metric (e.g., CPU) simultaneously, as they will conflict.
  - **Financial Impact:** Misconfigured scaling rules are a major source of cloud waste (millions of dollars lost annually).

## Vertical Memory Elasticity (VEMoC)

**Definition:** A middleware solution designed to enable dynamic vertical scaling for containers, allowing for safe memory overcommitment on a host. **Core Mechanism:** Continuously monitors the **Memory Usage Rate** of containers to dynamically adjust resource limits based on real-time demand.

**The Three States (Traffic Light Model)** VEMoC classifies every container into one of three states to determine action:

- **STABLE:**
  - _Condition:_ Memory usage is flat or declining.
  - _Action:_ **Reclaim.** The system aggressively shrinks the container’s memory limit to free up resources.
- **RISING:**
  - _Condition:_ Memory usage is actively increasing.
  - _Action:_ **Grant.** The system instantly expands the memory limit to prevent Out-of-Memory (OOM) crashes.
- **TRANS (Transient):**
  - _Condition:_ Short-lived spikes or minor fluctuations.
  - _Action:_ **Observe.** The system buffers the request (does nothing) to avoid "thrashing" (wasting resources on constant resizing).

**Implications for Scalability**

- **Optimization:** shifts from static allocation (wasteful) to dynamic allocation, allowing higher **consolidation ratios** (more containers per server).
- **Risk:** Relies on statistical probability. If all containers enter the **RISING** state simultaneously and exceed physical RAM, the system fails (Swapping/OOM Killer).
- **Type:** A form of **Reactive** vertical scaling.
