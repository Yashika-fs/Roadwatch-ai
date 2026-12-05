from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import json

from app.core.database import get_db
from app.models.assessment import Assessment
from app.schemas.assessment import AssessmentResponse
from app.services.pothole_detector import pothole_detector

router = APIRouter()

@router.post("/assessments", response_model=AssessmentResponse)
async def create_assessment(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"code": "INVALID_FILE", "message": "The uploaded file is not a supported image."}
        )
    
    try:
        contents = await file.read()
        results = pothole_detector.detect(contents)
        
        # Calculate derived fields from mock results
        damage_count = len(results)
        
        # Build damage summary
        summary = {}
        for r in results:
            dtype = r["type"]
            summary[dtype] = summary.get(dtype, 0) + 1
            
        # Mock health score based on damage count (just a dummy logic for now)
        health_score = max(0, 100 - (damage_count * 15))
        
        if health_score >= 81:
            health_category = "Excellent"
        elif health_score >= 61:
            health_category = "Good"
        elif health_score >= 41:
            health_category = "Moderate"
        elif health_score >= 21:
            health_category = "Poor"
        else:
            health_category = "Critical"
            
        # Overall severity
        severity_levels = ["Low", "Medium", "High", "Critical"]
        # find max severity from bounding boxes
        max_sev = "Low"
        for r in results:
            if severity_levels.index(r["severity"]) > severity_levels.index(max_sev):
                max_sev = r["severity"]
        
        overall_severity = max_sev if damage_count > 0 else "Low"
        
        overall_confidence = sum(r["confidence"] for r in results) / damage_count if damage_count > 0 else 100.0

        # Create Assessment
        db_assessment = Assessment(
            image_url=file.filename, # Normally this would be a path or S3 URL
            health_score=health_score,
            health_category=health_category,
            severity=overall_severity,
            confidence=overall_confidence,
            damage_count=damage_count,
            damage_summary=summary,
            damages=results,
            is_saved=False
        )
        
        db.add(db_assessment)
        db.commit()
        db.refresh(db_assessment)
        
        return db_assessment

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"code": "INTERNAL_ERROR", "message": "An unexpected error occurred during processing."}
        )

@router.get("/assessments/{assessment_id}", response_model=AssessmentResponse)
def get_assessment(assessment_id: str, db: Session = Depends(get_db)):
    assessment = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")
    return assessment
