from pydantic import BaseModel, Field
from typing import List, Optional, Any, Dict
from datetime import datetime
import uuid

class BoundingBox(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: str
    x: float
    y: float
    width: float
    height: float
    confidence: float
    severity: str
    notes: Optional[str] = ""

class AssessmentBase(BaseModel):
    image_url: str
    health_score: int
    health_category: str
    severity: str
    confidence: float
    damage_count: int
    damage_summary: Dict[str, Any]
    damages: List[Dict[str, Any]]
    is_saved: bool = False

class AssessmentCreate(AssessmentBase):
    pass

class AssessmentResponse(AssessmentBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True
