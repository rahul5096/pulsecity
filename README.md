# PulseCity

**Real-time environmental and smart-city monitoring dashboard for Sasaram, Bihar.**

PulseCity brings flood levels, air quality, temperature, grid load, weather, interactive GIS mapping, live charts, and incident alerts into one responsive monitoring interface.

## Live Demo

**[Open PulseCity](https://pulsecity-rahul5096.vercel.app/)**

[Report an Issue](https://github.com/rahul5096/pulsecity/issues)

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Overview

PulseCity is a browser-based IoT monitoring experience that visualizes simulated sensor activity without requiring a paid backend or database. It is designed for environmental operations, smart-city dashboards, and real-time status monitoring.

```mermaid
flowchart LR
    Sensor[Sensor Simulation] --> Context[Browser Telemetry Context]
    Context --> Map[Leaflet GIS Map]
    Context --> Charts[Realtime Charts]
    Context --> Alerts[Incident Feed]
    Weather[Open-Meteo API] --> Panel[Weather Panel]
```

## Features

- Interactive Leaflet map with six smart-city sensor nodes
- Pulsating normal, warning, and critical hazard markers
- Sliding-window telemetry charts for each sensor
- Live browser simulation with automatic status updates
- Critical and advisory incident feed
- Public weather information powered by Open-Meteo
- Responsive layout for desktop and mobile screens
- Static deployment with no backend server required

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS |
| Maps | Leaflet, React Leaflet |
| Charts | Recharts |
| Icons | Lucide React |
| Weather API | Open-Meteo |
| Deployment | Vercel |

## Project Structure

```text
pulsecity/
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── MapView.tsx
    │   │   ├── TelemetryCharts.tsx
    │   │   ├── AlertFeed.tsx
    │   │   └── WeatherPanel.tsx
    │   ├── context/
    │   │   └── WebSocketContext.tsx
    │   ├── App.tsx
    │   └── main.tsx
    ├── vercel.json
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Run Locally

```powershell
git clone https://github.com/rahul5096/pulsecity.git
cd pulsecity/frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```powershell
npm run build
npm run preview
```

## Deployment

The application is automatically deployed by Vercel whenever changes are pushed to the `master` branch.

- Root directory: `frontend`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

## How It Works

1. The browser context creates six simulated sensor nodes.
2. Sensor values update automatically every two seconds.
3. Threshold checks convert readings into normal, warning, or critical states.
4. Leaflet, charts, alerts, and metric cards consume the shared sensor state.
5. Data resets on refresh because the project uses browser memory only.

## Resume Highlight

```text
PulseCity — Real-Time Environmental Monitoring Dashboard | React, TypeScript, Leaflet
- Built a responsive smart-city monitoring dashboard with interactive GIS mapping.
- Implemented real-time browser simulation, sliding-window telemetry charts, and incident alerts.
- Integrated public Open-Meteo weather data and deployed a static Vite app on Vercel.
```

## Built By

**Rahul** — built and deployed PulseCity.
