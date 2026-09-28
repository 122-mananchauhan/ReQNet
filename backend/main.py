import time
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any, Optional
from models import (
    IncidentReportRequest, 
    IncidentAnalysisResult, 
    DispatchRequest, 
    TrafficSimulationRequest,
    HospitalStatusUpdate
)

app = FastAPI(
    title="ResQNet AI Emergency Response Engine",
    description="Backend API orchestration layer for dynamic multi-agency emergency response and routing.",
    version="1.0.0"
)

# Enable CORS for local dev Vite server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory prototype datastore (synchronizable with PostgreSQL if connected)
INCIDENTS_DB: List[Dict[str, Any]] = [
    {
        "id": "INC-2048",
        "type": "Road Accident",
        "severity": "CRITICAL",
        "location": "NH-48 near Expressway Jn",
        "coordinates": [28.5450, 77.1200],
        "affected_count": 2,
        "hazards": ["Possible Entrapment", "Fuel Leakage Risk"],
        "status": "DISPATCHED",
        "confidence_score": 94,
        "assigned_ambulance": "A12",
        "assigned_police": "P04",
        "assigned_rescue": "R02",
        "assigned_hospital": "H02",
        "route_status": "NORMAL"
    },
    {
        "id": "INC-2047",
        "type": "Fire",
        "severity": "HIGH",
        "location": "Industrial Area Phase 2",
        "coordinates": [28.5820, 77.1650],
        "affected_count": 4,
        "hazards": ["Dense Smoke"],
        "status": "EN_ROUTE",
        "confidence_score": 91,
        "assigned_ambulance": "A08",
        "assigned_rescue": "R05",
        "assigned_police": "P09",
        "assigned_hospital": "H01",
        "route_status": "NORMAL"
    }
]

HOSPITALS_DB: List[Dict[str, Any]] = [
    {"id": "H01", "name": "City General Hospital", "status": "AVAILABLE", "icu_free": 2, "trauma": True, "eta": 9.0},
    {"id": "H02", "name": "Metro Care Super Speciality", "status": "AVAILABLE", "icu_free": 4, "trauma": True, "eta": 6.0},
    {"id": "H03", "name": "Central Trauma Center", "status": "AVAILABLE", "icu_free": 6, "trauma": True, "eta": 7.0},
    {"id": "H04", "name": "St. Jude Memorial", "status": "HIGH_LOAD", "icu_free": 1, "trauma": False, "eta": 14.0},
    {"id": "H05", "name": "Apex Emergency Hub", "status": "AVAILABLE", "icu_free": 5, "trauma": True, "eta": 11.0},
]

@app.get("/")
def get_root():
    return {
        "platform": "RESQNET",
        "tagline": "From emergency report to coordinated response.",
        "status": "OPERATIONAL",
        "version": "1.0.0",
        "ai_engine": "ResQNet-Neural-Triage-v4",
        "telemetry_rate_ms": 100
    }

@app.get("/api/health")
def get_health():
    return {
        "status": "healthy",
        "timestamp": time.time(),
        "database": "simulated_local_postgres_driver",
        "modules": {
            "nlp_entity_extractor": "online",
            "vision_deformation_scan": "online",
            "traffic_graph_routing": "online",
            "hospital_telemetry": "online"
        }
    }

@app.get("/api/incidents")
def list_incidents():
    return {"incidents": INCIDENTS_DB, "total": len(INCIDENTS_DB)}

@app.post("/api/incidents/analyze", response_model=IncidentAnalysisResult)
def analyze_incident(report: IncidentReportRequest):
    """
    Simulates AI neural understanding:
    Extracts location, estimates severity, detects hazards, recommends resource packages.
    """
    text_lower = report.text.lower()
    
    # NLP classification logic
    severity = "CRITICAL" if any(w in text_lower for w in ["trapped", "unconscious", "serious", "critical", "severe"]) else "HIGH"
    incident_type = "Road Accident"
    if "fire" in text_lower or "smoke" in text_lower:
        incident_type = "Fire"
    elif "cardiac" in text_lower or "heart" in text_lower or "collapsed" in text_lower:
        incident_type = "Medical Emergency"

    location = "NH-48 near Expressway" if "nh-48" in text_lower or "nh 48" in text_lower else "Metropolitan Central Corridor"
    
    return IncidentAnalysisResult(
        incident_id="INC-2048",
        type=incident_type,
        severity=severity,
        location=location,
        coordinates=[28.5450, 77.1200],
        affected_count=2,
        hazards=["Possible Entrapment", "Traffic Obstruction"],
        required_resources=["AMBULANCE", "POLICE", "RESCUE"],
        confidence_score=92
    )

@app.post("/api/incidents/dispatch")
def dispatch_response(payload: DispatchRequest):
    """
    Updates incident dispatch status and locks converging green corridor.
    """
    for inc in INCIDENTS_DB:
        if inc["id"] == payload.incident_id:
            inc["status"] = "EN_ROUTE"
            inc["assigned_ambulance"] = payload.ambulance_id
            inc["assigned_police"] = payload.police_id
            inc["assigned_rescue"] = payload.rescue_id
            inc["assigned_hospital"] = payload.hospital_id
            break

    return {
        "status": "DISPATCHED",
        "incident_id": payload.incident_id,
        "converging_fleet": [payload.ambulance_id, payload.police_id, payload.rescue_id],
        "destination_hospital": payload.hospital_id,
        "green_wave_active": True
    }

@app.post("/api/traffic/reroute")
def recalculate_traffic_route(req: TrafficSimulationRequest):
    """
    Dynamic routing engine: computes optimal alternative when primary route suffers congestion.
    """
    return {
        "original_route": {
            "name": "NH-48 Primary Arterial",
            "eta_minutes": 7.0,
            "status": "CONGESTED"
        },
        "optimized_route": {
            "name": "Southern Green Expressway Bypass",
            "eta_minutes": 4.0,
            "status": "CLEAR",
            "time_saved_minutes": 3.0
        },
        "action": "ROUTE_AUTOMATICALLY_UPDATED"
    }

@app.post("/api/hospitals/{hospital_id}/divert")
def trigger_hospital_divert(hospital_id: str, update: HospitalStatusUpdate):
    """
    Handles sudden hospital saturation divert and computes optimal regional alternative.
    """
    for hosp in HOSPITALS_DB:
        if hosp["id"] == hospital_id:
            hosp["status"] = update.status
            hosp["divert_reason"] = update.divert_reason or "Surge capacity reached"
            break

    return {
        "failed_hospital": hospital_id,
        "status": "UNAVAILABLE",
        "recommended_alternative": {
            "id": "H03",
            "name": "Central Trauma Center",
            "eta_minutes": 7.0,
            "icu_free": 6,
            "trauma_available": True
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
