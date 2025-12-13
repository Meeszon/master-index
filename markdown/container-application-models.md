To build complex systems, we need more than just a single container.

- **Composition:**
  - **Definition:** Two or more units (e.g., containers) executed concurrently.
  - **Scope:** Focuses on how containers relate (networking, volumes) but mutual interaction isn't always strictly defined.
  - **Tools:** `docker-compose`, `podman-compose`.
- **Orchestration:**
  - **Definition:** Managing the lifecycle and configuration of containers and their environment.
  - **Scope:** Wider than composition. Includes resource management, user roles, namespaces, and maintaining desired states.
  - **Tools:** Kubernetes (K8s) is the dominant platform.
- **Workflow:**
  - **Definition:** Defines a chronological order of short-running containers (jobs).
  - **Use Case:** Mostly relevant for Serverless/FaaS or job engines.

## TOSCA

**TOSCA** (Topology and Orchestration Specification for Cloud Applications) is an OASIS standard for modeling portable cloud applications.

- **Goal:** To describe services and their management plans in a way that is portable across different clouds.
- **Structure (The "Blueprint"):**
  - **Topology Template:** Describes the application structure using nodes and edges (relationships).
  - **Node Types:** The components of the app. Examples include `Compute`, `DBMS`, `WebServer`, `Container.Application`.
  - **Relationship Types:** How nodes interact. Examples: `HostedOn` (container on a VM), `ConnectsTo` (app to DB), `DependsOn`.
  - **Lifecycle:** Nodes have states (initial, creating, configured, started, error).
- **Runtime:**
  - **CSAR:** Cloud Service ARchive. The package format containing the model and artifacts.
  - **OpenTOSCA:** A runtime environment that processes CSARs to deploy applications.
  - **Toskose:** A tool that converts TOSCA specifications into Docker Compose files for execution.
- **Use Cases:** TOSCA can model CaaS (Container-as-a-Service), FaaS (Functions), and Data Pipelines (connecting storage, processing, and ingestion).

## Kubernetes Applications

Kubernetes (K8s) does not have a single strict "Application" model but uses a set of YAML objects to describe the desired state.

- **Key Objects (Manifests):**
  - **Workloads:** `Deployment` (for stateless apps), `StatefulSet` (for databases), `Job`, `CronJob`.
  - **Configuration:** `ConfigMap`, `Secret`.
  - **Networking:** `Service`, `Ingress`.
- **Lifecycle (Reconciliation):**
  - K8s uses a **Control Loop**. It constantly compares the _current state_ to the _desired state_ defined in your YAML.
  - **Reconciliation:** The act of correcting the system (e.g., spinning up a new pod if one crashes) to match the desired state.
- **Distributions:**
  - **Microk8s:** Local, developer-friendly distribution.
  - **K3s:** Optimized for edge/small devices.

## Helm: The Package Manager

Managing raw Kubernetes YAML files is difficult because they are static. Helm solves this by packaging K8s resources.

- **Architecture:**
  - **Chart:** The package format. It describes a set of related Kubernetes resources.
  - **Template:** K8s manifests containing variables (e.g., `{{ .Values.image }}`) instead of hardcoded strings.
  - **Values (`values.yaml`):** A file defining the default configuration for the templates (e.g., image names, ports, replica counts).
- **Workflow:**
  1. **Repo:** You fetch charts from a repository (like Artifact Hub).
  2. **Install:** Helm merges the `templates` with the `values` to generate valid K8s YAML.
  3. **Release:** The deployed instance of a chart on the cluster.
