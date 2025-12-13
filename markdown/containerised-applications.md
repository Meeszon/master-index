A container is a division of hardware resources enabling isolation. It separates permanent resources (disk) from temporary resources (CPU/Memory).

- **Evolution:**
  - **UNIX Chroot (1982):** Filesystem isolation only.
  - **Solaris Containers (2005):** Added private networking and OS emulation.
  - **Modern Era:** Docker (2015) introduced portability through images, making containers accessible to developers, not just sysadmins.
- **Performance:** Containers sit between bare metal (fastest) and Virtual Machines (slower boot/overhead). They offer better isolation than simple processes but slightly less than VMs.
  - _Trend:_ Convergence is happening (e.g., "Micro-VMs" like Firecracker offer container speed with VM isolation).

## Container Technologies Comparison

Here is the breakdown of the major engines discussed in the slides, converted from the table format:

- **LXC (Linux Containers)**
  - **Type:** OS-level virtualization.
  - **Architecture:** Runs without a central daemon.
  - **Boot Source:** Boots directly from directories or RootFS.
  - **Key Trait:** Behaves more like a lightweight Virtual Machine than a modern application container.
- **Rocket (rkt)**
  - **Type:** Application container.
  - **Architecture:** Daemonless architecture.
  - **Boot Source:** Uses AppC or Docker images.
  - **Key Trait:** Known for integrating tightly with `systemd`.
- **Docker**
  - **Type:** Application container.
  - **Architecture:** Relies on a **Central Daemon** to manage processes.
  - **Boot Source:** Uses Docker Images.
  - **Key Trait:** Famous for its layered file system and robust tooling ecosystem.
- **Podman**
  - **Type:** Application container.
  - **Architecture:** Daemonless architecture (similar to Rocket).
  - **Boot Source:** Uses Docker Images.
  - **Key Trait:** Designed to be a drop-in replacement for Docker, compatible with the Docker CLI.
- **OCI (Open Container Initiative):** The industry standard specification for container images and runtimes, supported by Docker, Podman, and Rocket.

## Docker Mechanics & Commands

This is likely the most "testable" technical section. Focus on the distinction between _building_ and _running_.

### The Lifecycle

1. **Image:** The static, read-only template (built from a Dockerfile).
2. **Container (Instance):** The running process created from an image.

### Key Commands

- **Build:** `docker build -t name .` (creates image from Dockerfile).
- **Run:** `docker run` (creates and starts a container).
  - `-d`: Detached mode (runs in background).
  - `--rm`: Automatically remove the container when it exits.
  - `-p hostPort:containerPort`: Maps network ports.
  - `-v hostDir:containerDir`: Mounts a volume (essential for data persistence).
- **Debug:** `docker ps` (list running), `docker logs` (view output), `docker exec` (run command inside running container).

### Volumes

Volumes are directories made available to the container. They are critical because container storage is ephemeral (lost when the container dies).

- **Bind Mount:** Maps a specific path on the host to the container (e.g., `/var/www/html`).

## Dockerfiles (Configuration)

A `Dockerfile` is a script containing instructions to build an image.

- **Syntax:**
  - `FROM`: Sets the base image (e.g., `python:3`).
  - `RUN`: Executes a command _during the build process_ (e.g., `pip install`).
  - `COPY/ADD`: Copies files from your local machine into the image.
  - `EXPOSE`: Documents which network port the app uses.
  - `CMD`: The command that runs when the _container starts_.
  - `ENTRYPOINT`: Configures the container to run as an executable.
- **Multi-Stage Builds:**
  - _Concept:_ Using multiple `FROM` instructions in one Dockerfile.
  - _Goal:_ Create leaner, smaller images by discarding build tools and intermediate files. You copy only the compiled artifact to the final image.

## Orchestration & Composition

How to manage multiple containers that work together (e.g., a web server + a database).

- **Docker Compose:**
  - Uses a YAML file (`docker-compose.yaml`) to define services, networks, and volumes.
  - Command: `docker-compose up` starts the entire stack.
  - **Service Dependency:** You often need tools (like scripts) to ensure one service (Database) is fully ready before the other (Web App) starts.
- **Architectural Patterns:**
  - **Microservices:** The standard approach; one process per container.
  - **Sidecar/Proxy:** Placing a proxy (like Nginx) in a container alongside your application container to handle routing or logging.
  - **Master-Slave:** Coordination as peers.

## Production & Ecosystem

- **Kubernetes (K8s):** The dominant system for automating deployment, scaling, and management of containerized applications.
- **OpenShift:** Essentially Enterprise Kubernetes with added developer tooling (built by RedHat).
- **Registries/Hubs:**
  - **Docker Hub:** Public registry for images.
  - **Quay:** Supports private repositories.
