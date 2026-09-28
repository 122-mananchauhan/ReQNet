# RESQNET
### AI Emergency Response & Coordination Platform
> *"From emergency report to coordinated response."*

---

## 🚨 Overview
**ResQNet** is a real-time, interactive emergency operations command platform designed for Mission Control, Emergency Operations Centers (EOC), and rapid incident response teams. Unlike static presentation websites or simple CRUD apps, ResQNet dynamically coordinates the entire multi-agency emergency lifecycle from multimodal report to post-incident resolution.

### The Key Differentiator: Dynamic Coordination
1. **Accident Reported**: Text, Voice transcription, or Image vision detection captures incident telemetry.
2. **AI Neural Understanding**: Classifies incident (`Road Accident`), severity (`CRITICAL`), location (`NH-48`), trapped casualties (2), and necessary resource classes.
3. **Response Plan Optimization**: Recommends closest available ALS Ambulance (`A12`), Police escort (`P04`), Heavy Rescue Squad (`R02`), and nearest ready Trauma Center (`H02 - Metro Care`).
4. **Dispatched & Live Tracked**: Converging fleet vectors animate along GPS road networks in real time.
5. **Traffic Detected & Auto-Rerouted**: Live sensor detects heavy congestion on NH-48; AI automatically recalculates route via Southern Green Expressway bypass, cutting ETA from 7m to 4m.
6. **Hospital Divert Handling**: When Metro Care suffers sudden capacity saturation, AI searches regional trauma centers and safely switches destination to Central Trauma Center (`H03`).
7. **Resolution**: Incident resolves, patient transfers to ICU, and forensic audit trail is archived to Incident History.

---

## 🛠 Tech Stack
- **Frontend**: React 19 + TypeScript (Vite 8)
- **Styling**: Tailwind CSS (Dark Operations Command Center Aesthetic)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Visualizations & Charts**: Recharts
- **Mapping & Geospatial**: React Leaflet + OpenStreetMap Dark Tiles + Custom DivIcon SVG Radar Markers
- **State Architecture**: Zustand centralized store (full synchronization across incidents, units, facilities, routes, and notifications)
- **Backend Service**: FastAPI (Python 3.13) + Uvicorn + Pydantic

---

## 🚀 Quick Start

### 1. Frontend Development Server
The frontend is already built and running on:
```bash
npm run dev
# Running at: http://localhost:5173/
```

### 2. Backend FastAPI Server
The Python FastAPI backend is running on:
```bash
python backend/main.py
# Running at: http://127.0.0.1:8000/
# API Documentation (Swagger): http://127.0.0.1:8000/docs
```

---

## 🎬 Hackathon Demo Mode (13-Step Presentation)
Click the **"DEMO MODE"** button in the top navigation bar to launch the guided interactive controller:

| Step | Stage | Description |
|:---:|:---|:---|
| **1** | Emergency Reported | Text/Voice incident captured on NH-48 with 2 casualties. |
| **2** | AI Neural Triage | Multimodal NLP and entity extraction active. |
| **3** | Critical Severity Identified | Flagged as CRITICAL with entrapment hazards. |
| **4** | Ambulance Selected | ALS Ambulance A12 chosen (3.8 km away, 5 min ETA). |
| **5** | Police Assigned | Highway Interceptor P04 assigned for green corridor. |
| **6** | Rescue Assigned | Heavy Extrication Squad R02 deployed with hydraulic cutters. |
| **7** | Hospital Selected | Metro Care (H02) selected with 4 ICU beds & trauma ready. |
| **8** | Response Dispatched | Multi-agency fleet dispatched simultaneously. |
| **9** | Traffic Detected | Bottleneck detected on primary NH-48 corridor. |
| **10** | Route Recalculated | AI reroutes A12 via Expressway bypass (ETA drops 7m → 4m). |
| **11** | Hospital Divert | H02 reaches zero trauma bay saturation. |
| **12** | Alternative Hospital | Confirms Central Trauma Center (H03) with 6 ICU beds free. |
| **13** | Emergency Resolved | Patients safely admitted; response archived to History. |

*Controls*: Use **NEXT**, **PREV**, **PAUSE**, or direct step dots to demonstrate any stage on command.

---

## 🛡️ Safety & Prototype Disclaimer
> *"ResQNet is a hackathon prototype using simulated emergency data. It is not connected to real emergency services and does not provide medical diagnosis."*
