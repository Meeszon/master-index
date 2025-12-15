This slideset defines workflows in a serverless context and distinguishes them from simple function compositions.

- **Definition & Purpose:** Workflows are processes that connect two or more steps in a logical way. They handle the orchestration of atomic functions into composite actions.
- **Workflow vs. Composition:**
  - **Compositions:** These are typically bundles of code and configuration (e.g., varying permissions or backend resources) implying orchestration during deployment.
  - **Workflows:** These imply multiple functions interacting on the interface level (microservice invocation).
- **Common Patterns:**
  - **Sequential:** Chaining steps one after another.
  - **Parallelism:** Using split and join steps to run tasks simultaneously.
  - **Control Flow:** Implementing conditions, loops, and branching.
- **Data Handling:** Data is passed between steps using a "pipeline principle". This often involves data transformation and filtering:
  - **Within Engine:** Proven code, lower latency, and lower cost.
  - **Glue Functions:** Separate functions for transformation are more portable and scalable, but more costly.

## Workflow Architectures

An analysis of how workflows are technically executed and the different architectural models available.

### Control Flow Methods

The lecture compares four distinct methods for managing the flow of a serverless application:

1. **Client Orchestration:** The client (e.g., an EC2 instance or user device) coordinates the calls.
   - _Characteristics:_ High cost.
2. **Microservice Controller:** A dedicated function acts as a controller calling other functions.
   - _Characteristics:_ Lowest latency but high cost (often due to double billing while waiting).
3. **Event-Based Triggers:** A decentralized chain where one event triggers the next (Event-Driven Architecture).
   - _Characteristics:_ Asynchronous and decentralized, but incurs a performance penalty.
4. **State Machines (Workflow Engines):** A dedicated service (e.g., AWS Step Functions) manages state and execution.
   - _Characteristics:_ Offered as-a-service (WMS) and provides the second-lowest latency.

### Construction Models

Different ways to structurally arrange the execution infrastructure:

- **Traditional/Queue Model:** Uses queues to buffer messages between engines and workers.
- **Direct Executor Model:** The engine calls functions directly.
- **Decentralized Model:** Uses engines like HyperFlow to distribute logic, potentially closer to storage or edges.

## Systems and Languages

A comparison of the tools available to build serverless workflows.

- **Major Platforms:**
  - **AWS Step Functions:** A commercial service using a declarative JSON-based language (Amazon States Language).
  - **Azure Durable Functions:** An open-source enabler that allows writing stateful workflows in code (e.g., C# async/await).
  - **IBM Composer:** A programmatic approach (JavaScript) where compositions are treated as functions.
  - **Google Cloud Workflows:** Uses YAML-based definitions.
- **Key Comparisons:**
  - **Declarative vs. Imperative:** Platforms differ on whether they use configuration files (JSON/YAML) or standard code (Java/Node.js).
  - **Substitution Principle:** In systems like IBM Composer, the composition of functions is itself a function, whereas in AWS Step Functions, compositions are not functions.
- **Standardization:** The "Serverless Workflow Specification" (CNCF) aims to create a vendor-neutral standard for defining workflows.

## Workflow Optimization

Strategies to improve Non-Functional Properties (NFPs) like Performance, Reliability, and Sustainability.

### Execution & Resource Optimization

- **Function Reuse:** To mitigate cold starts, platforms keep function containers alive for a period.
  - _Examples:_ AWS ~6 hours, Google ~6 hours, Azure 1-4 days.
- **Pooling:** Platforms maintain pools of initialized runtimes (e.g., generic Node.js containers) to handle high concurrency.
- **Prefetching:** Proactively fetching function sources and placing them near resources to reduce transfer latency, especially in edge cases.
- **Prewarming:** Anticipating function execution to start instances before they are needed.
  - _Approaches:_ Optimistic (low threshold, higher risk of wasted resources) vs. Pessimistic (high threshold, saves cost).

### Structural & Placement Optimization

- **Workflow Rewriting:** Transforming complex DAGs (Directed Acyclic Graphs) into simpler Series-Parallel (SP) structures to achieve polynomial execution time.
- **Placement:** Algorithms decide where to deploy functions based on constraints (e.g., memory, latency).

### Sustainability (Green Computing)

- **Liquid Functions (LFRM):** Resource management algorithms that optimize placement based on power consumption and energy efficiency rather than just speed.
- **SADP (Sustainable Application Design Process):** Annotating microservices with metadata (power consumption, QoS) to allow orchestrators to make eco-friendly execution decisions.

## Practical Examples

Real-world scenarios illustrating these concepts:

- **Scientific Processing:**
  - **"Montage":** An astronomy workflow for creating sky mosaics. It features parallel processing stages and reduction operations.
  - **Debris Detection:** A map-reduce workflow for the Swiss "CleanSpaceOne" satellite.
- **Business Logic:**
  - **Personal TODO Manager:** A workflow demonstrating branching logic (Add, Delete, Update) implemented via IBM Composer.
