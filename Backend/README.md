# Pothole Detection Backend

This is the backend service for the Pothole Detection Application. It provides REST APIs for image and video analysis using a mocked pothole detection model (ready to be replaced with a real ML model).

## Architecture
Built with FastAPI, SQLAlchemy, and SQLite.

## Installation

1. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Configure environment:
   ```bash
   cp .env.example .env
   ```
   Modify `.env` to match your `FRONTEND_URL`.

## Running the Server

```bash
python run.py
```

The server will start at `http://127.0.0.1:8000`.
API documentation is available at `http://127.0.0.1:8000/docs`.

## Integration with Real Model

Update `app/services/pothole_detector.py` to load your trained model in `load_model()` and perform actual inference in `detect()`.
