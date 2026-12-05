import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.core.database import Base, engine
import os
import numpy as np
import cv2

client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_database():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "message": "Pothole Detection API is running"}

def test_detect_image_invalid_type():
    response = client.post(
        "/api/detect/image",
        files={"file": ("test.txt", b"dummy content", "text/plain")}
    )
    assert response.status_code == 400
    assert "INVALID_FILE" in response.json()["detail"]["code"]

def test_detect_image_valid():
    # Create a dummy image
    img = np.zeros((100, 100, 3), dtype=np.uint8)
    _, img_encoded = cv2.imencode('.jpg', img)
    img_bytes = img_encoded.tobytes()

    response = client.post(
        "/api/detect/image",
        files={"file": ("test.jpg", img_bytes, "image/jpeg")}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "detection_id" in data
    assert "detections" in data

def test_statistics():
    response = client.get("/api/statistics")
    assert response.status_code == 200
    assert "total_requests" in response.json()
