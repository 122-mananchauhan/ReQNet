from pydantic import BaseModel, Field
from typing import List, Optional, Literal

class IncidentReportRequest(BaseModel):
    text: str
    image_url: Optional[str] = None
    input_method: Literal['text', 'voice', 'image'] = 'text'

class IncidentAnalysisResult(BaseModel):
    incident_id: str
    type: str
    severity: Literal['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']
    location: str
    coordinates: List[float]
    affected_count: int
    hazards: List[str]
    required_resources: List[Literal['AMBULANCE', 'POLICE', 'RESCUE']]
    confidence_score: int

class DispatchRequest(BaseModel):
    incident_id: str
    ambulance_id: str
    police_id: str
    rescue_id: str
    hospital_id: str

class TrafficSimulationRequest(BaseModel):
    incident_id: str
    route_id: str
    congestion_level: Literal['MODERATE', 'HEAVY', 'STANDSTILL'] = 'HEAVY'

class HospitalStatusUpdate(BaseModel):
    hospital_id: str
    status: Literal['AVAILABLE', 'HIGH_LOAD', 'UNAVAILABLE']
    divert_reason: Optional[str] = None
