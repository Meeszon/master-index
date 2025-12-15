This slideset is about the practical engineering side of building serverless applications.

## FaaS Characteristics & Constraints

_Before developing, one must understand the specific limitations of FaaS platforms._

- **CPU & Memory Relationship:**
  - **AWS Lambda:** CPU power is allocated proportionally to memory.
    - 1 vCPU is allocated for every **1,769 MB** of memory.
    - _Takeaway:_ If your code is compute-intensive, you should increase the memory allocation (> 1 GB) even if you don't need the RAM, just to get more CPU.
  - **Google Cloud Functions (GCF):** 1 vCPU is roughly 2.4 GHz.
- **Platform Limitations:**
  - **Azure:** Historically had static function configurations (e.g., 1 Core + ~2GB RAM) and strict execution timeouts.
  - **File Systems:** GCF uses `tmpfs`, meaning temporary files are stored in RAM, reducing available memory for the application.
  - **Environment Variables:** AWS has a 4 KB limit size for environment variables.
- **Idle Timeouts (Cold Starts):**
  - Platforms kill idle containers to save resources.
  - **AWS/IBM:** Historically ~10 minutes idle timeout.
  - **Azure:** Historically ~20 minutes.
  - _Note:_ Using "keep-alive" pings can extend this duration significantly.

## Development Lifecycle & Tooling

_Moving from "GitOps" toward "NoOps" (fully automated operations)._

- **Tool Categories:**
  - **Transformation:** Tools that convert existing monolithic code into cloud functions automatically (e.g., Lambada, Node2FaaS).
  - **Deployment:** Tools that package and ship code to the provider (e.g., Serverless Framework, AWS SAM).
  - **Emulation:** Tools that run a fake cloud environment locally on your computer (e.g., LocalStack).
  - **Debugging/Monitoring:** Tools to trace and fix issues in production (e.g., AWS X-Ray, Dashbird).

## **Local Runtimes & Emulation**

_Testing in the cloud is slow; developers need local environments to iterate quickly._

- **Open Source Engines (Private Cloud):**
  - **OpenWhisk:** A solid open-source FaaS platform, but setting it up locally can be difficult (SystemD integration issues).
  - **Fn Project:** Easy to use, portable FaaS engine (creates `func.yaml` and `func.py` files).
- **Commercial Emulators:**
  - **AWS SAM Local:** Official local runner for AWS Lambda functions.
  - **Azure Functions Core Tools:** Official local runner for Azure.
- **Mocking with LocalStack:**
  - Emulates AWS services (Lambda, S3, DynamoDB) locally on your machine.
  - Allows complex testing (e.g., Lambda interacting with S3) without an internet connection or cloud bill.

## **FaaSification**

_The process of decomposing standard applications into serverless functions._

- **Definition:** The automated decomposition of software into deployed and composed function-level services.
- **Types of Decomposition:**
  - **Shallow:** Converting a whole file into a function.
  - **Deep:** Breaking specific lines of code or methods into separate distributed functions.
- **Key Transformation Tools:**
  - **PyWren (Overlay Approach):** Allows writing standard Python code and mapping execution across thousands of Lambda functions (MapReduce style). It serializes code/data to S3, executes remotely, and reads results back.
  - **Lambada (Python):** Uses decorators (e.g., `@tune.dancer`) to mark methods that should run in the cloud. It automatically rewires local calls to remote cloud invocations.
  - **Termite (Java):** Uses `@Lambda` annotations and AspectJ to intercept local method calls and execute them in the cloud.
  - **FaaS Fusion (JavaScript):** Uses Babel transpilation to convert annotated JS code into deployment packages. This approach can drastically reduce overhead costs.
  - **Lithops:** An evolution of PyWren supporting multiple clouds (IBM, AWS, K8s). Excellent for heavy parallel tasks like geospatial processing.
  - **Zappa (Practical):** Wraps standard Python web apps (Flask, Django) into a single Lambda function + API Gateway.

## **Deployment**

_How to get the code to the provider._

- **Approaches:**
  - **Implicit:** Using Web IDEs provided by the cloud vendor (good for testing, bad for production).
  - **Explicit:** Using CLI tools (e.g., `aws lambda create-function`).
- **Abstraction (Best Practice):**
  - **Serverless Framework:** Uses a provider-agnostic configuration (`serverless.yml`) to deploy to AWS, Azure, Google, etc. It defines functions, events (triggers), and resources in a single file.

## **Debugging & Monitoring**

_Debugging is difficult due to the distributed, stateless nature of FaaS._

- **Common Issues:** Missing dependencies, timeouts (slowness), non-deterministic behavior, crashes.
- **Debugging Methods:**
  - **Provider Tools:** AWS X-Ray, Google Stackdriver (often limited insights).
  - **Local Debugging:** Tools like **wskdebug** (OpenWhisk) allow forwarding remote requests to a local container. This enables you to use breakpoints in your local IDE while the event originates in the cloud.
- **Memory Autotuning:**
  - Monitoring memory usage over time to find the "sweet spot" where cost is minimized without hitting memory limits.
  - Visualizing memory consumption per micro-billing period helps optimize configuration.
