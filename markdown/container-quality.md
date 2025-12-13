We know how to containerize applications, but there is a big difference between good quality containers and bad ones, here we go over what makes the difference.

## Dockerfile Quality

The process begins with the `Dockerfile` (source instructions), which is built into a `Docker image` (binary artifact) and pushed to a registry.

- **Common "Smells" (Anti-patterns):**
  - **Missing Version Pinning:** Using generic tags like `:latest` or unpinned package installs (`apt-get install`) causes non-repeatable builds (observed in ~29% of cases).
  - **Layer Bloat:** Excessive use of separate `RUN` commands increases the number of filesystem layers; commands should be aggregated where possible.
  - **Privilege:** Running processes as the `ROOT` user is a security risk often flagged by static analysis.
- **Best Practices:**
  - **Context:** Use `.dockerignore` files to exclude unnecessary files from the build context.
  - **Design:** Images should be designed for "cattle" operation: fast startup, statelessness, and fast shutdown.
  - **Optimization:** Use multi-stage builds and package trimming flags (e.g., `--no-install-recommends`) to minimize size.
- **Tooling:**
  - **Hadolint:** A Haskell-based linter that parses the Dockerfile Abstract Syntax Tree (AST) and integrates **ShellCheck** to verify shell scripts within `RUN` instructions.
  - **MegaLinter:** An aggregator tool that runs multiple linters (like `hadolint` and `dockerfilelint`) on configuration files.

## Container Image Quality

Once a Dockerfile is built, it becomes an **Image**. This section deals with inspecting the image's metadata (information describing the software) for compatibility and optimizing the image's physical size to reduce storage and network transfer costs.

- **Metadata:**
  - **Attributes:** Vital data includes architecture (e.g., `amd64`, `arm64`), operating system (`linux`), and usage statistics (pulls, stars).
  - **Hardware Matching:** Tools like **HDocker** utilize metadata to automatically configure runtime parameters, such as device pass-through for GPUs or SGX support.
- **Image Size Optimization:**
  - **Redundancy:** Analysis of 10k images showed that up to 80% of files across layers are duplicates.
  - **Storage Strategies:**
    - _Layer per file:_ Results in high operational costs.
    - _Single layer:_ Results in high network costs for updates.
    - _Layer per image:_ Results in high storage costs.
  - **Wale Approach:** A technique to reduce size by separating frequently changing application code from static library dependencies. In a case study, this reduced an Atom image from 802.3 MB to 527.7 MB.

## **Container Security**

Container images are often constructed hierarchically, inheriting software from "base images." This section covers the propagation of security vulnerabilities (CVEs) through this inheritance chain and the tools used to detect them.

- **Vulnerability Propagation:**
  - **Inheritance Risk:** Vulnerabilities in a base image (e.g., Debian, Node) are inherited by all child images, creating a "virus spreading effect".
  - **Source Analysis:** "Official to Community" image inheritance typically shows the highest increase in unpatched vulnerabilities.
  - **Update Lag:** Research indicates a significant time delay between an upstream package update and its inclusion in container images (e.g., in Node/Debian images).
- **Scanning Tools:**
  - **Static Scanners:** Tools like **Clair** (layer-by-layer CVE analysis), **Anchore** (policy-based validation), and **Trivy** compare image contents against CVE databases.
  - **DIVA:** A framework for "Docker Image Vulnerability Analysis" that downloads images and calculates dependency graphs to track vulnerability propagation.
- **Gatekeeping (CIPolicE):**
  - **Function:** An admission controller framework that scans images within the CI/CD pipeline.
  - **Actions:** Based on scan results, it can trigger actions to **Accept**, **Deny**, or **Quarantine** images before they are deployed to runtime environments.

## **Composite Application Quality**

Enterprise applications often consist of multiple containers interacting with each other. This section focuses on the configuration files (like Docker Compose or Kubernetes manifests) that define these relationships and the specific errors that occur at this architectural level.

- **Docker Compose:**
  - **Definition:** A tool for defining multi-container applications including services, networks, and volumes. It has evolved from Version 1 (2015) to the Compose Specification (2020+).
  - **Quality Issues:** Common defects include duplication (copy/paste errors in service names or ports), invalid remote locators, and environment mismatches (e.g., dev vs. prod paths).
  - **Tooling:** The **Docker Compose Validator** is used to detect duplicate keys, port conflicts, DNS syntax errors, and typing mistakes.
- **Helm Charts (Kubernetes):**
  - **Validation:** The command `helm lint` is used to verify that a chart is well-formed.
  - **Metrics:** Analysis of KubeApps charts revealed quality issues such as "no maintainer" (82% of sample) and name collisions.
- **General Manifest Scanning:**
  - **Skan:** A tool that analyzes Kubernetes manifests and Helm charts to detect operational risks, security hardening gaps, and secrets exposed in ConfigMaps.

## **Runtime Quality**

Static analysis of files cannot predict all failures. This section covers dynamic testing methods that observe the application while it is running, specifically focusing on fault injection to test system resilience.

- **Resource Management Limitations:** Docker relies on static memory allocation, which may not align with the dynamic memory behavior of applications (e.g., Java garbage collection), requiring external monitoring.
- **Chaos Engineering (ChaosORCA):**
  - **Objective:** To assess runtime resilience and performance by intentionally injecting faults into running containers.
  - **Mechanism:** It operates by intercepting **System Calls** (e.g., `open`, `write`, `read`) and forcing them to delay or return errors (like `EACCESS`).
  - **Architecture:** Consists of an **Orchestrator**, a **Perturbator** (injector), a **Monitor** (using cAdvisor/Prometheus), and a **Visualization** component.
  - **Metrics:** It measures the impact of faults on CPU usage, memory usage, and network I/O to determine system stability.
