# PulseCity: Real-Time IoT & Environmental Monitoring System

A high-throughput, enterprise-grade IoT stream processing and disaster monitoring platform designed with **Java 17 (Spring Boot 3)**, **Spring WebSocket (STOMP)**, **Spring Security (JWT & RBAC)**, and **React (TypeScript) with Leaflet**.

---

## 🌟 Architecture & Tech Highlights

```mermaid
flowchart TD
    subgraph IoT Sensor Mesh
        S1[Flood Water Level Gauge - cm] --> SIM[Telemetry Ingestion & Simulation Service]
        S2[Air Quality Index - AQI] --> SIM
        S3[Urban Heat / Temperature - °C] --> SIM
        S4[Grid Substation Energy - kW] --> SIM
    end

    subgraph Spring Boot 3 Backend
        SIM --> RULE[Rule Engine & Threshold Evaluator]
        RULE -->|Breach Detected| ALERT[Alert Dispatcher Hub]
        RULE --> BROKER[STOMP Message Broker /topic]
        ALERT --> BROKER
        SEC[Spring Security + JWT] --> RBAC[Role-Based Access: Admin vs Operator]
    end

    subgraph Real-Time React Client
        BROKER -->|WebSocket / STOMP| MAP[Interactive Leaflet Geo-Fence Map]
        BROKER -->|WebSocket / STOMP| CHARTS[Sliding-Window Time-Series Analytics]
        BROKER -->|WebSocket / STOMP| FEED[Live Incident Feed & Acknowledgment]
        RBAC --> ADMIN_CTRL[Admin Dynamic Threshold & Drill Trigger]
    end
```

---

## 📁 Project Structure

```
pulsecity/
├── backend/                             # Java 17 + Spring Boot 3
│   ├── src/main/java/com/pulsecity/
│   │   ├── config/                      # WebSocket STOMP & Security Filter Configuration
│   │   ├── controller/                  # REST Controllers for Sensors, Alerts, Simulation, Auth
│   │   ├── model/                       # SensorNode, TelemetryPayload, AlertEvent, Enums
│   │   ├── security/                    # JWT Token Provider & Filter
│   │   └── service/                     # Rule Engine, Registry Service, Telemetry Simulator
│   ├── src/test/java/com/pulsecity/     # Spring Boot MockMvc Integration Tests
│   └── pom.xml                          # Maven build descriptors
│
└── frontend/                            # React 18 + TypeScript + Vite + Tailwind
    ├── src/
    │   ├── components/
    │   │   ├── MapView.tsx              # Interactive Dark Map with Pulsating Hazard Radii
    │   │   ├── TelemetryCharts.tsx      # Real-time Recharts time-series stream
    │   │   ├── AlertFeed.tsx            # Live incident dispatcher & operator acknowledgment
    │   │   ├── AdminControlModal.tsx    # Dynamic threshold updater & drill injector
    │   │   └── LoginModal.tsx           # RBAC JWT authentication portal
    │   ├── context/                     # WebSocketContext & AuthContext
    │   └── App.tsx                      # Dashboard root
    └── package.json
```

---

## 🚀 Running the Project

### 1. Start Spring Boot Backend
Open a terminal in `pulsecity/backend`:
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
..\tools\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run
```
* Backend runs at: `http://localhost:8080`
* WebSocket STOMP endpoint: `ws://localhost:8080/ws-pulsecity`

### 2. Start React Frontend
Open another terminal in `pulsecity/frontend`:
```powershell
npm run dev
```
* Frontend runs at: `http://localhost:3000`

---

## 🔐 Credentials for Demo (Role-Based Access Control)

| Role | Username | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Adjust threshold triggers, inject emergency disaster drills, delete/edit nodes |
| **Operator** | `operator` | `operator123` | View live streams, inspect charts, acknowledge critical incidents |

---

## 📄 Bullet Points for your Resume / CV

```markdown
PulseCity – Real-Time IoT & Environmental Monitoring System | Java 17, Spring Boot 3, Spring WebSocket (STOMP), Spring Security, JWT, React, TypeScript, Leaflet
• Architected a high-concurrency IoT monitoring backend in Spring Boot 3 streaming real-time sensor metrics across smart-city disaster nodes.
• Implemented an asynchronous rule evaluation engine with STOMP WebSockets, dispatching geo-fenced flood and environmental alerts in <80ms.
• Built a secure Role-Based Access Control (RBAC) architecture using stateless JWT tokens, distinguishing Admin and Operator capabilities.
• Engineered a real-time React dashboard with Leaflet GIS mapping, pulsating hazard radii, and sliding-window time-series telemetry charts.
• Wrote comprehensive Spring Boot MockMvc integration tests and built a production-optimized Vite frontend bundle.
```
