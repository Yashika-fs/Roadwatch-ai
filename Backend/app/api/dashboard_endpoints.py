from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List

from app.core.database import get_db
from app.models.report import Report
from app.models.assessment import Assessment
from app.schemas.report import DashboardStats, ChartDataPoint, SeverityTrendPoint, ReviewStatusPoint
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/dashboard/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total = db.query(Assessment).count()
    if total == 0:
        total = db.query(Report).count()
    
    avg_health = db.query(func.avg(Assessment.health_score)).scalar() or 0
    
    critical_roads = db.query(Assessment).filter(Assessment.severity.in_(["High", "Critical"])).count()
    
    moderate_roads = db.query(Assessment).filter(Assessment.severity.in_(["Medium", "Moderate"])).count()
    
    pending_reports = db.query(Report).filter(Report.status == "Pending Review").count()
    
    return DashboardStats(
        totalAssessments=total,
        averageRoadHealth=int(avg_health),
        criticalRoads=critical_roads,
        moderateRoads=moderate_roads,
        pendingReports=pending_reports
    )

@router.get("/dashboard/charts/health-distribution", response_model=List[ChartDataPoint])
def get_health_distribution(db: Session = Depends(get_db)):
    results = db.query(Assessment.health_category, func.count(Assessment.id)).group_by(Assessment.health_category).all()
    
    data = []
    colors = {
        "Excellent": "#10B981",
        "Good": "#10B981",
        "Moderate": "#F59E0B",
        "Poor": "#EF4444",
        "Critical": "#7F1D1D"
    }
    
    for category, count in results:
        cat = category if category else "Unknown"
        if cat == "Fair":
            cat = "Moderate"
        data.append(ChartDataPoint(
            name=cat,
            value=count,
            fill=colors.get(cat, "#9CA3AF")
        ))
        
    # Ensure all basic categories are present
    existing_cats = [d.name for d in data]
    for cat in ["Excellent", "Good", "Moderate", "Poor", "Critical"]:
        if cat not in existing_cats:
            data.append(ChartDataPoint(name=cat, value=0, fill=colors.get(cat, "#9CA3AF")))
            
    return data

@router.get("/dashboard/charts/severity-trend", response_model=List[SeverityTrendPoint])
def get_severity_trend(db: Session = Depends(get_db)):
    critical = db.query(Assessment).filter(Assessment.severity == "Critical").count()
    high = db.query(Assessment).filter(Assessment.severity == "High").count()
    moderate = db.query(Assessment).filter(Assessment.severity.in_(["Medium", "Moderate"])).count()
    low = db.query(Assessment).filter(Assessment.severity == "Low").count()
    
    return [
        SeverityTrendPoint(
            name="Current",
            Critical=critical,
            High=high,
            Moderate=moderate,
            Low=low
        )
    ]


@router.get("/dashboard/charts/review-status", response_model=List[ReviewStatusPoint])
def get_review_status(db: Session = Depends(get_db)):
    results = db.query(Report.status, func.count(Report.id)).group_by(Report.status).all()
    
    data = []
    colors = {
        "Pending Review": "#3B82F6",
        "Under Review": "#F59E0B",
        "Approved": "#10B981",
        "Need Inspection": "#EF4444"
    }
    
    for status, count in results:
        stat = status if status else "Unknown"
        data.append(ReviewStatusPoint(
            status=stat,
            count=count,
            color=colors.get(stat, "#9CA3AF")
        ))
        
    return data
