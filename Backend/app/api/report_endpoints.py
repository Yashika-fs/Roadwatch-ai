from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, desc, asc
from typing import List, Optional
import uuid

from app.core.database import get_db
from app.models.report import Report
from app.models.assessment import Assessment
from app.schemas.report import ReportCreate, ReportResponse, ReportUpdateStatus

router = APIRouter()

@router.get("/reports", response_model=List[ReportResponse])
def get_reports(
    db: Session = Depends(get_db),
    search: Optional[str] = None,
    healthCategory: Optional[str] = None,
    severity: Optional[str] = None,
    status: Optional[str] = None,
    sortBy: Optional[str] = None
):
    query = db.query(Report).join(Assessment, Report.assessment_id == Assessment.id)

    if search:
        query = query.filter(
            or_(
                Report.road_name.ilike(f"%{search}%"),
                Report.location.ilike(f"%{search}%")
            )
        )
    
    if healthCategory:
        query = query.filter(Assessment.health_category == healthCategory)
        
    if severity:
        query = query.filter(Assessment.severity == severity)
        
    if status:
        query = query.filter(Report.status == status)

    if sortBy:
        if sortBy == "date-desc":
            query = query.order_by(desc(Assessment.created_at))
        elif sortBy == "date-asc":
            query = query.order_by(asc(Assessment.created_at))
        elif sortBy == "health-asc":
            query = query.order_by(asc(Assessment.health_score))
        elif sortBy == "health-desc":
            query = query.order_by(desc(Assessment.health_score))
        elif sortBy == "damage-desc":
            query = query.order_by(desc(Assessment.damage_count))
    else:
        # Default sort
        query = query.order_by(desc(Assessment.created_at))

    reports = query.all()
    
    # We need to map the combined data for ReportResponse
    response_data = []
    for report in reports:
        assessment = report.assessment
        response_data.append(ReportResponse(
            id=report.id,
            assessment_id=report.assessment_id,
            road_name=report.road_name,
            location=report.location,
            description=report.description,
            status=report.status,
            health_score=assessment.health_score if assessment else None,
            health_category=assessment.health_category if assessment else None,
            severity=assessment.severity if assessment else None,
            damage_count=assessment.damage_count if assessment else None,
            confidence=assessment.confidence if assessment else None,
            image=assessment.image_url if assessment else None,
            damages=assessment.damages if assessment else None,
            created_at=assessment.created_at if assessment else None,
        ))
        
    return response_data

@router.get("/reports/{report_id}", response_model=ReportResponse)
def get_report(report_id: str, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    assessment = report.assessment
    return ReportResponse(
        id=report.id,
        assessment_id=report.assessment_id,
        road_name=report.road_name,
        location=report.location,
        description=report.description,
        status=report.status,
        health_score=assessment.health_score if assessment else None,
        health_category=assessment.health_category if assessment else None,
        severity=assessment.severity if assessment else None,
        damage_count=assessment.damage_count if assessment else None,
        confidence=assessment.confidence if assessment else None,
        image=assessment.image_url if assessment else None,
        damages=assessment.damages if assessment else None,
        created_at=assessment.created_at if assessment else None,
    )

@router.post("/reports", response_model=ReportResponse)
def create_report(report_in: ReportCreate, db: Session = Depends(get_db)):
    assessment_id = report_in.assessmentId
    
    # Verify assessment exists
    assessment = db.query(Assessment).filter(Assessment.id == assessment_id).first()
    if not assessment:
        # If it doesn't exist, we can't link it. But maybe it was passed as asm-XXX?
        if assessment_id.startswith('asm-'):
            actual_id = assessment_id.replace('asm-', '')
            assessment = db.query(Assessment).filter(Assessment.id == actual_id).first()
            if assessment:
                assessment_id = actual_id
    
    if not assessment:
        raise HTTPException(status_code=404, detail=f"Assessment {assessment_id} not found")

    report_id = f"RW-2026-{str(uuid.uuid4())[:8].upper()}"

    db_report = Report(
        id=report_id,
        assessment_id=assessment_id,
        road_name=report_in.roadName,
        location=report_in.location,
        description=report_in.description,
        status="Pending Review"
    )
    db.add(db_report)
    
    # Mark assessment as saved
    assessment.is_saved = True
    
    db.commit()
    db.refresh(db_report)
    
    return ReportResponse(
        id=db_report.id,
        assessment_id=db_report.assessment_id,
        road_name=db_report.road_name,
        location=db_report.location,
        description=db_report.description,
        status=db_report.status,
        health_score=assessment.health_score,
        health_category=assessment.health_category,
        severity=assessment.severity,
        damage_count=assessment.damage_count,
        confidence=assessment.confidence,
        image=assessment.image_url,
        damages=assessment.damages,
        created_at=assessment.created_at,
    )

@router.patch("/reports/{report_id}/status", response_model=ReportResponse)
def update_report_status(report_id: str, status_update: ReportUpdateStatus, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    report.status = status_update.status
    db.commit()
    db.refresh(report)
    
    assessment = report.assessment
    return ReportResponse(
        id=report.id,
        assessment_id=report.assessment_id,
        road_name=report.road_name,
        location=report.location,
        description=report.description,
        status=report.status,
        health_score=assessment.health_score if assessment else None,
        health_category=assessment.health_category if assessment else None,
        severity=assessment.severity if assessment else None,
        damage_count=assessment.damage_count if assessment else None,
        confidence=assessment.confidence if assessment else None,
        image=assessment.image_url if assessment else None,
        damages=assessment.damages if assessment else None,
        created_at=assessment.created_at if assessment else None,
    )

@router.delete("/reports/{report_id}")
def delete_report(report_id: str, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    db.delete(report)
    db.commit()
    return {"success": True, "message": "Report deleted"}
