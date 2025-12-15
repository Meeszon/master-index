Serverless is defined as a cloud computing paradigm where the provider manages the allocation and provisioning of resources. It allows developers to deploy applications without concerning themselves with the underlying infrastructure.

- **Abstraction:** It is not the absence of servers, but the abstraction of them. The developer sees no infrastructure.
- **Responsibility Shift:** Operational aspects like fault tolerance and elastic scaling are offloaded entirely to the cloud provider.

**Key Characteristics**

- **NoOps:** Removes the need for a traditional "always-on" server component, reducing operational complexity.
- **Elasticity:** Resources scale automatically with demand, capable of scaling down to zero when not in use.
- **Billing:** Costs are utilization-based. Users are charged strictly for resources consumed (e.g., computing time, memory) rather than pre-allocated capacity.

## FaaS, BaaS, & CaaS

Serverless applications are typically constructed using a combination of these three service models:

**Function-as-a-Service (FaaS)**

- This is the compute engine of serverless. It enables developers to execute code in response to events without building a complex application app.
- **Characteristics:** Functions are stateless, short-lived, and scale elastically.
- **Billing:** True pay-per-use, often calculated as a product of memory and duration, plus per-invocation fees.

**Backend-as-a-Service (BaaS)**

- FaaS is often "glue code"; BaaS provides the heavy lifting and state management.
- It replaces custom backend components with managed services (e.g., databases, authentication, messaging queues).
- **State:** Unlike FaaS, BaaS is stateful.

**Container-as-a-Service (CaaS)**

- CaaS offers more control than FaaS by allowing developers to run containerized applications.
- FaaS engines themselves are often built on top of container technologies (like Docker) to isolate functions.

## Cloud Functions

**Anatomy of a Function**

- **Handler:** The entry point of the function (e.g., `lambda_handler` in Python or `exports.handler` in Node.js).
- **Signature:** Functions have specific signatures accepting inputs like `event` (the data triggering the function) and `context` (runtime metadata like time remaining or memory limits).
- **Configuration:** Developers must configure memory limits, timeouts, and environment variables.

**Execution Lifecycle**

- **Cold Start:** When a function is triggered for the first time (or after a period of inactivity), the platform must initialize the environment (download code, start container, bootstrap runtime). This adds latency.
- **Warm Start:** Subsequent requests reuse the existing environment, avoiding the initialization overhead.
- **Optimization Strategy:** Developers can optimize performance by placing initialization code (like database connections or loading heavy libraries) outside the function handler (in the global scope). This code runs only during the cold start and its state is preserved for warm starts.

**State Management**

- Functions are ephemeral and stateless by design. Any local state (files in `/tmp`, global variables) may persist briefly for optimization but cannot be relied upon for data durability.
- Persistent data must be offloaded to external storage (BaaS) like S3 or DynamoDB.

## Application Architecture

**Event-Driven Architecture (EDA)**

- Serverless apps rely heavily on events. An event source (e.g., HTTP request, file upload, database change) triggers a function.
- **Control Plane vs. Data Plane:** The control plane manages deployment and configuration, while the data plane executes the actual function logic.
- **Flow:** Client → Event Controller → Function Container → Result.

**Application Composition**

- **FaaS + BaaS:** The most common pattern. Functions act as the processing logic connecting various managed services.
- **Microservices:** FaaS encourages breaking applications into granular, single-purpose functions.
- **Workflows vs. Chaining:**
  - **Chaining:** Calling one function directly from another is generally discouraged due to coupling and double billing.
  - **Orchestration:** Complex logic should use workflow tools (like AWS Step Functions or IBM Composer) to manage state and sequence without keeping functions running idly.

## Ecosystem

**Providers**: Major public cloud providers include AWS (Lambda), Google (Cloud Functions), Azure (Functions), and IBM (Cloud Functions).

**Open Source Engines**: Projects like OpenWhisk, OpenFaaS, and Knative allow running serverless workloads on private infrastructure or Kubernetes.

**Frameworks**: Tools like the Serverless Framework or AWS SAM (Serverless Application Model) are used to define the application structure (functions, events, permissions) as code, simplifying deployment.

**Repositories**: Marketplaces like the AWS Serverless Application Repository allow developers to discover and deploy pre-built serverless applications for common use cases.
