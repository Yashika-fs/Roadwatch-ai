from sqlalchemy import Column, Integer, String, DateTime, JSON, Float, Boolean
from app.core.database import Base
from datetime import datetime
import uuid

class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    image_url = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    health_score = Column(Integer)
    health_category = Column(String)
    severity = Column(String)
    confidence = Column(Float)
    damage_count = Column(Integer)
    damage_summary = Column(JSON)
    damages = Column(JSON)
    is_saved = Column(Boolean, default=False)
