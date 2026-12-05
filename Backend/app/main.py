from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api import assessment_endpoints, report_endpoints, dashboard_endpoints
from app.core.database import Base, engine
from app.models import assessment, report # Import to ensure table creation

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Roadwatch API",
    description="Backend API for Roadwatch Application",
    version="1.0.0"
)

# CORS configuration
if settings.FRONTEND_URL:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[settings.FRONTEND_URL, "*"], # allow all temporarily if frontend URL isn't configured
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

app.include_router(assessment_endpoints.router, prefix="/api")
app.include_router(report_endpoints.router, prefix="/api")
app.include_router(dashboard_endpoints.router, prefix="/api")
