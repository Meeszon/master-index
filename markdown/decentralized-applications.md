These slides cover **Peer-to-Peer / Decentralized** systems:

- **What it is**: Removes the central server entirely. The application runs on a network of connected nodes (computers) contributed by different participants.

- **Key Feature**: No single owner or central point of failure. Every "Node" communicates directly with others to share data and processing tasks. This is the model used for **Blockchains** and **DApps**.

## Blockchain <a href="#slide-4" class="slide-link" title="Slide 4"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

The idea of a blockchain is a P2P Decentralized system. There is no central server—a blockchain is **distributed** across many computers.

Every connected computer is called a **"Node"**. Every node is equal (there is no master node), and every node holds the ledger (history of transactions).

### Evolution

Blockchain evolved from a simple calculator to a complex cloud substitute:

- 1st Gen (Bitcoin): Good for tracking money (A sent 5 coins to B), but can't do anything else.

- 2nd Gen (Ethereum): Added _logic_. Now you can say "If A does X, then send 5 coins to B." This allowed the first DApps to exist.

- 3rd Gen (Hyperledger): Focused on Privacy & Enterprise. Companies wanted blockchain but didn't want their data public. So these are invitation only networks.

- 4th Gen (Internet Computer): the _Full Stack_. This generation aims to host the entire web application (both data and frontend) on the blockchain, removing the need for AWS/GC entirely.

### Cloud-Hosted Blockchains

We want decentralization, but running a blockchain node is difficult—requires huge storage and must run 24/7.

- **Problem**: If you build a DApp, you need to connect to the blockchain and run your own node (hard).

- **Solution**: **Cloud-Hosted Blockchains**—pay Google, AWS or Azure to run the node. Flat fee (500 CHF/month) to have Google manage the "RPC Node (gateway)" and "Validator Node".

So the _technology_ is decentralized, but the _infrastructure_ we use to access it is still centralized because it's easier.

## DApps <a href="#slide-7" class="slide-link" title="Slide 7"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

DApps have three key characteristics:

- **Smart contracts**: Instead of one big block of code, DApps are built with small smart contracts that talk to each other (like microservices).

- **Executed per node**: Code isn't running on a single server—it's executed on every node in the network (Decentralized).

- **Common data layer**: In a DApp, the shared storage is the blockchain itself. The blockchain records history, making the application "stateful".

### Statistics & Block Explorer

Technology has grown significantly in the last 5 years. Ethereum is the most popular blockchain ecosystem; gaming and gambling are the most common DApp categories.

The image shows everything on the blockchain is **public**—you can read source code and see every transaction ever made.

## WebAssembly <a href="#slide-12" class="slide-link" title="Slide 12"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

Think of WebAssembly as an alternative to containers. WASM started as a way to run **High-Performance code** (games / video editors) in web browsers. It is now being adopted for serverless and cloud functions because it solves **Cold Starts**.

- **VM:** Virtualizes the Hardware (Heavy, slow boot).

- **Container:** Virtualizes the Operating System (Lighter, faster boot).

- **WASM:** Virtualizes the **Instruction Set** (Tiny, instant boot).

WASM is a binary instruction format that doesn't need a full OS to run, it is incredibly lightweight.

### WASM / Containers

| Containers                                                                                                                                                      | WASM                                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Large Application Size**: A container image includes the app _plus_ a slice of an OS.                                                                         | **Small Application Size**: A WASM file is _just_ the compiled binary code. It has no file system or OS baggage.                                                                                                     |
| **Small Runtime Size**: Reuses the Linux Kernel already running on the server.                                                                                  | **Very large Runtime Size** (when not using WASM runtimes)                                                                                                                                                           |
| **Fast but noticeable Startup Time**: Has to initialize the OS slice and memory space (cold start problem).                                                     | **Extremely fast Startup Time**: No OS to boot so it's nearly instant (zero cold start)                                                                                                                              |
| **Near-native Execution Time**: Once running, containers are basically a native process, runs at 99% of the speed of the hardware.                              | **Slower Execution Time**: Virtual format must be translated into machine code by the runtime (JIT or AOT). Translation plus security checks (sandboxing) make it roughly 10-50% slower than native code (with JIT). |
| **Arch-specific Portability**: If you build a docker image on a mac (ARM chip), it often won't run on a standard server (intel x86 chip) unless you rebuild it. | **Arch-independent Portability**: WASM is 'Bytecode'. It is a universal language.                                                                                                                                    |
| **General Usage**: Databases, web servers, legacy apps, monolithic apps. If it runs on Linux, it runs in a container.                                           | **Specialized Usage**: Perfect for web workers (running heavy tasks in a browser) and serverless functions (short-lived, high-scale cloud tasks).                                                                    |
| **Fully Polyglot Development**: You can put any language in a container.                                                                                        | **Polyglot Development** (in principle): Support varies: Rust, C++ and Go have excellent support.                                                                                                                    |

### Beyond the Web & Runtimes

**From Browser to Cloud**: WASM is moving to the server. Example: Cloudflare Workers uses v8 isolates and WASM.

**WASI**: WASM cannot open files or talk to the network (designed to be safe in a browser). WASI (WebAssembly System Interface) fixes this for servers—a standardized API layer that tells WASM modules how to ask the OS to open files and network sockets.

**The Runtimes**: Just like you need "Docker Engine" to run containers, you need a Runtime to run `.wasm` files. There are many competing WASM runtimes.

**The Files**: When you build a WASM app, a `.wit` file defines the **interface** (allowing different modules to communicate). The diagram shows **components**, the modern way to package WASM—bundling code and necessary library bindings into one portable unit. Terminal commands compile using **AOT** (ahead of time), turning `.wasm` into specific machine code like `.cwasm` before you run it, making it super fast when called.

**Python support**: Running Python on WASM is hard because you can't use standard C-extensions (like NumPy) easily. The solution is tools like `componentize-py` combined with **SEDL**, which tricks WASM into letting Python and its C-libraries share memory. The cost is file size—Python WASM apps are much larger than Rust WASM apps.

## Internet Computer <a href="#slide-20" class="slide-link" title="Slide 20"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#e0002b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>

ICP is a type of serverless platform where the "server" is not a company's data center, but a public blockchain network.

### The Full Stack Canister

On the IC, code runs inside **Canisters**. You write code in Motoko or Rust, compiling down to WebAssembly.

- In AWS/Google Cloud: Frontend in storage bucket (S3), Backend in Function (Lambda).

- On IC: Both are _Canisters_. Frontend canister serves web assets directly to browser. Backend canister holds logic and data. They communicate via "Agent calls" (similar to API calls).

### Internet Identity

In a traditional serverless app, you might use Auth0 or AWS Cognito. Here, you use **Internet Identity (II)**.

- **Passkeys**: Instead of username/password, it uses the hardware chip on your device (FaceID, TouchID, YubiKey).

- **Flow**: User visits app (Frontend Canister) → Redirects to II Canister (on blockchain) → User scans fingerprint/face → II Canister authenticates.

- **Why**: Eliminates password databases and third-party auth service costs.

### Infrastructure & Cycles

- **Subnets (The "Cloud Regions")**: Network divided into subnets—groups of nodes that replicate data. Unlike AWS Regions, subnets are grouped by computing power to handle specific loads.

- **Cycles (The "Gas")**: In AWS Lambda, you pay "per millisecond." On IC, you pay in cycles—load canister with pre-paid cycles that "burn" as code runs.

- **Canister Limits**: 4 GB to 64 GB of memory (depending on subnet type), bigger than AWS Lambda (capped around 10GB).

- **Call limits**: Internal message size 2MB. External message size 10MB.

### Performance

Update vs. Query (The Speed Limits):

- **Query (Read)**: _Fast._ Only asks one node for data. Does **not** go through "Consensus" (agreement by all nodes). _Trade-off_: You cannot save changes to data here.

- **Update (Write)**: _Slow._ Every time you change a variable, all nodes in the subnet must agree ("Consensus")—takes 1-2 seconds. _Trade-off_: Guarantees security and decentralization.

You can store huge amounts of data (400GB) cheaply ($5/GB), **BUT** writes are slow (1000 docs = 30 mins) because the system must reach consensus on every single write (for sequential writes).
