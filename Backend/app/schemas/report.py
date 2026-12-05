from pydantic import BaseModel, Field
from typing import List, Optional, Any, Dict
from datetime import datetime
import uuid

class ReportBase(BaseModel):
    road_name: str
    location: str
    description: str

class ReportCreate(BaseModel):
    assessmentId: str
    roadName: str
    location: str
    description: str

class ReportUpdateStatus(BaseModel):
    status: str

class ReportResponse(BaseModel):
    id: str
    assessment_id: str
    road_name: str
    location: str
    description: str
    status: str
    
    # We may want to merge Assessment fields here for the frontend
    health_score: Optional[int] = None
    health_category: Optional[str] = None
    severity: Optional[str] = None
    damage_count: Optional[int] = None
    confidence: Optional[float] = None
    image: Optional[str] = None
    damages: Optional[List[Dict[str, Any]]] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class DashboardStats(BaseModel):
    totalAssessments: int
    averageRoadHealth: int
    criticalRoads: int
    moderateRoads: int
    pendingReports: int

class ChartDataPoint(BaseModel):
    name: str
    value: int
    fill: Optional[str] = None
    color: Optional[str] = None

class SeverityTrendPoint(BaseModel):
    name: str
    Critical: int
    High: int
    Moderate: int
    Low: int

class ReviewStatusPoint(BaseModel):
    status: str
    count: int
    color: str
