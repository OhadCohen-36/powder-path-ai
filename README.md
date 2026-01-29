### Project Architecture
```mermaid
graph TD
    A[User Input] --> B[Orchestrator Agent]
    B --> C{Decision Engine}
    C --> D[Logistics Agent: Flights/Cars]
    C --> E[Mountain Agent: Resorts/Slopes]
    C --> F[Budget Agent: Total Cost]
    D & E & F --> G[Unified Ski Itinerary]
    G --> H[User Approval/Refinement]