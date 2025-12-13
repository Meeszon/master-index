This slideset outlines the transition to Cloud-Native Application Development, detailing the use of Web IDEs (e.g., Eclipse Che) and Service-Oriented Architectures (OpenAPI, Quarkus) within a continuous development-operation cycle.

## Cloud-Native Development Environments

- **Current State:** Shift from local machines to **Cloud-Based Continuums** (Web IDEs).
- **Web IDEs:** Browser-based environments (e.g., **Eclipse Che**, **Eclipse Theia**, **Gitpod**) that eliminate "works on my machine" issues and standardize toolchains.
- **Architecture Example (Eclipse Che):**
  1. **Browser:** Renders the UI (Orion Editor, Panels).
  2. **Che Server (WS Master):** Manages workspaces, projects, and plugin injections.
  3. **Workspace (Machine):** A Docker container running the actual runtime, language servers (IntelliSense), and SSH access.
- **Pros/Cons:** Reduced bootstrapping time (minutes vs. days) vs. dependency on internet connectivity and potential vendor lock-in.

## Service-Oriented Architecture (SOA) Models

- **PEPE Definition:** Cloud is defined by **P**rogramming, **E**nactment, **P**ricing, and **E**xecution models.

- **XaaS (Everything-as-a-Service):** The modern stack includes **IaaS** (Infra), **PaaS** (Platform), **CaaS** (Containers), **FaaS** (Functions), and **BaaS** (Backend).

- **Cloud Application Model:**

  - **Artefacts:** Code, container images, build files.
  - **Glue:** Orchestration and workflows.
  - **Config:** Resources, secrets, and deployment policies.

- **Service Characteristics:**

  - **Interaction Point:** The endpoint (e.g., HTTP/REST).
  - **Automation:** Full shift to remote, automated provisioning and execution.

## Service Description (OpenAPI)

- **Standard:** **OpenAPI** (formerly Swagger) is the de-facto standard for RESTful service description.

- **Structure (v3.1+):**

  - **Info:** API metadata (Title, Version)13.
  - **Paths:** Define endpoints (e.g., `/users`) and methods (`GET`, `POST`).
  - **Responses:** Map HTTP status codes (200, 404) to data schemas.

- **Practical Issues:** Inconsistent error bodies (e.g., XML errors in JSON APIs), "chaotic" resource naming (non-hierarchical URIs), and outdated documentation.

## Implementation Approaches

### Conventional Languages

- **Approach:** General-purpose languages requiring external libraries for HTTP/Service logic.
- **Java:** Uses `ServerSocket` or libraries like **Restlet** to bind to ports manually. Heavy boilerplate.
- **Go:** Uses the `net/http` package. Low-level handling of `ResponseWriter` and `Request` objects.

### Service-Oriented Languages

- **Jolie:**
  - **Philosophy:** **API-First** (Contract-first). Services are language primitives.
  - **Structure:** Separates **Behavior** (logic) from **Deployment** (transport protocols defined in `.iol` files).
  - **Syntax:** `include "console.iol"` for I/O; explicit input/output ports.
- **Ballerina:**
  - **Philosophy:** "Sequence diagrams are the code." Visual programming aligned with text.
  - **Key Features:**
    - **Workers:** Native concurrency primitives.
    - **Observability:** Built-in tracing compatible with Jaeger/Zipkin.
    - **Network Aware:** structural typing for network data.

### Micro-Frameworks

- **Go-Micro:**
  - **Focus:** Pluggable RPC framework abstracting infrastructure.
  - **Features:** Built-in service discovery, async messaging (Kafka), and gateways. Developer-first SDKs.
- **Quarkus (Java):**
  - **Focus:** "Kubernetes Native Java".
  - **Features:** Super-fast boot times and low memory (ideal for **FaaS**/Serverless).
  - **Integration:** Extensions for Google Cloud Functions (`RawBackgroundFunction`), AWS Lambda, and Docker.

## Deployment & API Management

- **Deployment Tools:**
  - **Push Model:** `docker push` (Registries), `cf push` (CloudFoundry), `kubectl` (Kubernetes).
  - **Promotion:** Moving artefacts through environments: Dev > UAT > Production.
- **API Gateways (e.g., Kong):**
  - **Role:** Unified entry point masking upstream URLs (internal microservices).
  - **Functions:** Rate-limiting, CORS, authentication (OAuth2), and transforming requests.
- **Pricing:**
  - **Provider-Managed:** Pay-per-use models (e.g., cost per 100k API calls + data transfer).

## Sustainable Development

- **The Challenge:** ICT emissions are significant; training large AI models consumes massive energy.
- **Strategies:**
  - **Carbon Intensity:** Schedule workloads when the energy mix is renewable.
  - **Efficiency:** Compiled languages (C/Rust) generally consume less energy than interpreted ones (Python)32.
- **SADP (Sustainable Application Design Process):**
  1. **Awareness:** Annotate services with power/throughput metadata.
  2. **Classification:** Rank components by relevance/criticality.
  3. **Enrichment:** Define adaptive execution (e.g., _if power usage > 5kW, switch to low-fidelity mode_).
- **TIRA:** An OpenAPI extension (`x-tira`) to declare data retention, legal basis, and sustainability metrics for transparency.
