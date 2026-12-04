# PulseCity: Real-Time IoT & Environmental Monitoring System

A high-throughput, enterprise-grade IoT stream processing and disaster monitoring platform designed with **Java 25 (Spring Boot 3)**, **Spring WebSocket (STOMP)**, **Spring Security (JWT & RBAC)**, and **React (TypeScript) with Leaflet**.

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
└── frontend/                            # React 18 + TypeScript + Vite + Tailwind
    ├── src/
    │   ├── components/
    │   │   ├── MapView.tsx              # Interactive map with hazard radii
    │   │   ├── TelemetryCharts.tsx      # Sliding-window sensor charts
    │   │   ├── AlertFeed.tsx            # Simulated incident feed
    │   │   └── WeatherPanel.tsx         # Public Open-Meteo weather data
    │   ├── context/                     # Browser sensor simulation
    │   └── App.tsx                      # Dashboard root
    └── package.json
```

---

## 🚀 Running the Project

Open a terminal in `pulsecity/frontend`:
```powershell
npm run dev
```
* Frontend runs at: `http://localhost:3000`
* Sensor readings and alerts run entirely in the browser; no backend or paid server is required.

## Production Deployment

PulseCity frontend is deployed on Vercel:

* Production: https://frontend-two-navy-31.vercel.app
* Framework: React + TypeScript + Vite
* Deployment config: `frontend/vercel.json`
* The frontend runs without a backend and simulates sensor readings and alerts in the browser.
* Sensor readings and alerts are in memory and reset on refresh.
* The weather panel uses the public Open-Meteo API.

---

## 📄 Bullet Points for your Resume / CV

```markdown
PulseCity – Real-Time IoT & Environmental Monitoring System | React, TypeScript, Leaflet
• Built a real-time browser-simulated environmental monitoring dashboard.
• Engineered Leaflet GIS mapping with hazard radii and sensor status visualization.
• Implemented sliding-window telemetry charts and a live alert feed.
• Integrated public weather data from Open-Meteo.
• Built a production-optimized Vite frontend bundle for static deployment.
```
