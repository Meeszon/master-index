This is a set of study notes covering the core lessons, architectural patterns, and practical takeaways from all the serverless case studies presented.

## Feldschlösschen

**Context:** Building a session-based recommendation engine for the justDrink online shop using Machine Learning (ML) on a serverless infrastructure.

**Key Lessons & Architecture:**

- **Serverless for ML Workloads:** ML applications often have highly varying workloads (usage spikes), making serverless autoscaling ideal for managing costs and maintenance. It is a price-effective and scalable way to deploy models.
- **The Cold Start Challenge:** The primary downside of using serverless functions (like AWS Lambda) for ML models is the **Cold Start** problem. This is the long waiting time when the function is first called, caused by the execution environment spinning up and the code being downloaded.
- **Mitigation: Provisioned Concurrency:** To guarantee low latency for user-facing services, the solution is to use **Provisioned Concurrency**. This keeps instances "warm" and eliminates cold starts.
- **Deployment for Zero Downtime:** Zero downtime during model updates or deployment is achieved by **decoupling the API Gateway from the backend functions**. This allows the old version to handle traffic while the new container/function is validated.
- **General ML Takeaway:** Use existing cloud services (like managed data stores or monitoring) whenever possible, as this significantly reduces setup time and provides integrated monitoring.

## Hotelplan

**Context:** A travel booking system integrating various backend services (SAP, Web Backend) using a standard Message Broker (MB).

**Key Lessons & Architecture:**

- **The FaaS Overlay Strategy:** When a Backend-as-a-Service (BaaS) component (like a Message Broker) is too simple or restrictive, inject a FaaS layer. The flow becomes: `App` → `FaaS (Cloud Function)` → `BaaS (Message Broker)`.
- **Enforcing Security and Compliance:** The FaaS layer is used to implement business logic that the MB couldn't handle natively:
  - **Data Validation and Encryption:** A **Publisher Function** checks and encrypts data before sending it to the message broker.
  - **Auditing and Persistence:** They use **Storage/Reader Functions** to manage message persistence (e.g., to Firestore) for auditing purposes, which the broker lacked.
- **Principle of Least Privilege:** By creating specialized functions (Publisher, Pusher, Storage), they could assign specific **Service Accounts** to each one, giving them only the necessary permissions.

## Homegate

**Context:** Migration of a large, monolithic real estate portal to a serverless microservice architecture to accelerate feature delivery.

**Key Lessons & Architecture:**

- **Orchestrate Complex Workflows:** For services like the "Listings Importer," which involves multiple steps (geo-coding, translation, parallel image recognition, branching, retries), don't try to manage the state inside a single function. Use a dedicated workflow orchestrator like **AWS Step Functions**.
- **Cost Management:** While serverless typically saves money, in their final deployment, **Step Functions** proved to be the most expensive component of the architecture by a significant margin.
- **Performance Stack:** High-performance public-facing applications were achieved using **Amazon CloudFront** (CDN) for fast delivery and **DynamoDB** (a fast NoSQL database) for low-latency lookups. They reported 50% of requests with less than 70ms latency.
- **Business Impact (NoOps):** Although there is a steep learning curve initially, the benefit is "NoOps"—engineers spend less time on infrastructure maintenance and more time building innovative features.

## Further Experience Reports

### Video Encoding

- **Massive Parallelism:** Serverless is perfect for "bursty supercomputing." By splitting a 149-minute serial video encoding job into thousands of tiny, parallel chunks processed by thousands of workers, the total time was reduced to **2.6 minutes**.
- **Lesson:** Use FaaS to convert computationally intensive, serial tasks into highly concurrent, short-lived tasks.

### Chatbots

- **Serverless as Glue Code:** Chatbot development involves chaining many small actions (Speech-to-Text → Dialog Parsing → External API → Text-to-Speech).
- **Lesson:** Serverless functions are excellent at acting as the "glue" to connect various cognitive and third-party APIs (like Watson, Weather.com) into a single, cohesive workflow.

### Energy Management

- **Cost Driver Shift:** For high-volume, small-payload IoT data (e.g., 43M messages/month), the **managed database (DynamoDB)** became the most significant cost driver, dwarfing the cost of the Lambda functions themselves.
- **Lesson:** When handling millions of events, the cost focus shifts from the compute (Lambda) to the storage and I/O of the database layer.

### Multi-Cloud Management

- **Normalization Layer:** Cloud providers have different APIs and different rules (e.g., AWS allows 50 tags per resource, Azure allows 15).
- **Lesson:** A **Universal Connector Broker** implemented with FaaS can act as a governance layer, normalizing terminology (e.g., tags vs. labels) and enforcing consistent rules (like mandatory tagging) across AWS, Azure, and GCP.

### Localization as a Service

- **Tooling Evolution:** They started with a simple tool (**Claudia.js**) for quick deployment. As the project matured, they felt the need to migrate to native tools (**AWS SAM/CloudFormation**) for a more robust, long-term infrastructure-as-code solution, accepting the increased vendor lock-in.
- **Function Patterns:** They identified key patterns for functions:
  1. **Express:** Traditional RESTful APIs using the Express framework wrapped in a function.
  2. **Async:** "Fire and forget" functions triggered by other functions for non-blocking work.
  3. **S3 Event:** Purely reactive functions triggered by file storage events (e.g., calculating stats when a new log file lands).
