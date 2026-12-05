from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Report(Base):
    __tablename__ = "reports"

    id = Column(String, primary_key=True, index=True) # e.g. RW-2025-0537
    assessment_id = Column(String, ForeignKey("assessments.id"), index=True)
    road_name = Column(String)
    location = Column(String)
    description = Column(String)
    status = Column(String, default="Pending Review")

    assessment = relationship("Assessment")
